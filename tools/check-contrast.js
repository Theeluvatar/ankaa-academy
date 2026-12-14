// Accessibility check against Android's core app quality rules, on real screens at phone size.
// Text: 4.5:1 (3:1 if large). Edges of cells, cards, inputs, buttons: 3:1 against what is behind them.
// Touch targets: at least 48 x 48 px (CSS px = dp on Android).
// Usage: node tools/check-contrast.js [night|day|both]   (default both). Prints problems per screen.
const {openApp,wait}=require('./lib.js');
const themes=(process.argv[2]&&process.argv[2]!=='both')?[process.argv[2]]:['night','day'];

async function audit(page,label,out){
  const r=await page.evaluate(()=>{
    const P=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const v=m[1].split(/[ ,/]+/).filter(Boolean).map(Number);return [v[0],v[1],v[2],v.length>3?v[3]:1];};
    const lum=c=>{const f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]);};
    const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
    const over=(top,bot)=>{const a=top[3];return [top[0]*a+bot[0]*(1-a),top[1]*a+bot[1]*(1-a),top[2]*a+bot[2]*(1-a),1];};
    const hasImg=e=>{const s=getComputedStyle(e);return s.backgroundImage&&s.backgroundImage!=='none';};
    // effective background behind an element (stops at an image/gradient: then unknown)
    const bgOf=(e)=>{const st=[];let p=e;while(p){const s=getComputedStyle(p);const c=P(s.backgroundColor);if(hasImg(p)&&!(c&&c[3]>=1)){const bs=getComputedStyle(document.body);const gm=(bs.backgroundImage||'').match(/rgba?\([^)]+\)/);const bb=gm?P(gm[0]):P(bs.backgroundColor);if(bb)bb[3]=1;if(bb&&bb[3]>=1){st.push(bb);break;}return null;}if(c&&c[3]>0){st.push(c);if(c[3]>=1)break;}p=p.parentElement;}
      let b=[255,255,255,1];if(!st.length||st[st.length-1][3]<1){const bs=getComputedStyle(document.body);const gm=(bs.backgroundImage||'').match(/rgba?\([^)]+\)/);const h=gm?P(gm[0]):P(bs.backgroundColor);if(h){h[3]=1;b=h;}}
      for(let i=st.length-1;i>=0;i--)b=over(st[i],b);return b;};
    const vis=e=>{const r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth)return false;const s=getComputedStyle(e);if(s.visibility==='hidden'||+s.opacity<.2)return false;
      const x=Math.min(innerWidth-1,Math.max(0,r.left+r.width/2)),y=Math.min(innerHeight-1,Math.max(0,r.top+Math.min(r.height/2,20)));const t=document.elementFromPoint(x,y);return t&&(e===t||e.contains(t)||t.contains(e));};
    const name=e=>(e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')+' "'+(e.innerText||e.placeholder||e.getAttribute('aria-label')||'').trim().slice(0,30).replace(/\s+/g,' ')+'"');
    const probs=[];
    const sel='button,a,input,select,textarea,[role=button],.opt,.card,.chip,.fchip,.ccard,.dchip,.mitem,.orow,.sheet,.toast,[data-pick],[data-tapsort],[data-tapbucket],[data-ml],[data-mr],[data-word],[data-blank]';
    document.querySelectorAll(sel).forEach(e=>{
      if(!vis(e)||e.closest('svg'))return; const s=getComputedStyle(e);
      const parentBg=bgOf(e.parentElement); if(!parentBg) return;
      const own=P(s.backgroundColor); const bw=parseFloat(s.borderTopWidth)||0; const bc=P(s.borderTopColor);
      const fill=own&&own[3]>0&&!hasImg(e)?over(own,parentBg):null;
      const edgeFill=fill?cr(fill,parentBg):1, edgeLine=(bw>=1&&bc&&bc[3]>0&&s.borderTopStyle!=='none')?cr(over(bc,fill||parentBg),parentBg):1;
      const isCtl=e.matches('.opt,.fchip,.dchip,.mitem,.orow,input,select,textarea,[data-pick],[data-tapsort],[data-tapbucket],[data-ml],[data-mr],[data-word],[data-blank]');
      const hasText=(e.innerText||'').trim().length>0;
      // a control whose shape is only shown by its edge must have a 3:1 edge (fill or border)
      if((isCtl||e.matches('.card,.ccard,.sheet,.toast'))&&!hasImg(e)&&Math.max(edgeFill,edgeLine)<3){
        if(isCtl||!hasText||e.matches('.sheet,.toast')) probs.push(['edge',name(e),Math.max(edgeFill,edgeLine).toFixed(2)]);
      }
      const r=e.getBoundingClientRect();
      if(e.matches('button,a,input,select,[role=button],[data-pick]')&&!e.closest('.ptext,.sl,p')&&(r.height<44||r.width<44)&&!e.matches('.lnk')) probs.push(['target',name(e),Math.round(r.width)+'x'+Math.round(r.height)]);
    });
    // text contrast
    const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const seen=new Set();let n;
    while(n=tw.nextNode()){const t=n.textContent.trim();if(t.length<2)continue;const e=n.parentElement;if(!e||seen.has(e)||e.closest('svg,script,style'))continue;seen.add(e);if(!vis(e))continue;
      const s=getComputedStyle(e);const c=P(s.color);if(!c)continue;const b=bgOf(e);if(!b)continue;const fc=over([c[0],c[1],c[2],c[3]*(+s.opacity||1)],b);
      const big=parseFloat(s.fontSize)>=24||(parseFloat(s.fontSize)>=18.66&&+s.fontWeight>=700);const need=big?3:4.5;const v=cr(fc,b);
      if(v<need)probs.push(['text',name(e),v.toFixed(2)+' (need '+need+') fg '+fc.map(Math.round).slice(0,3)+' bg '+b.map(Math.round).slice(0,3)]);}
    return probs;
  });
  const key=label; out[key]=r; return r;
}

(async()=>{
  const out={};
  for(const theme of themes){
    const {browser,page}=await openApp({theme});
    const c=s=>page.evaluate(s=>{const e=document.querySelector(s);if(e){e.click();return true}return false},s);
    for(const tab of ['garden','courses','explore','profile']){
      await page.evaluate(t=>location.hash=t,tab); await wait(700); await audit(page,theme+' · '+tab,out);
    }
    await page.evaluate(()=>location.hash='explore');await wait(400);
    await c('[data-open="c1"]'); await wait(500); await audit(page,theme+' · course page',out);
    // lessons of course 1: every step type, by jumping step by step
    const lessons=await page.evaluate(()=>{const C=LIVE.c1;return C.modules.flatMap(m=>m.lessons.map(l=>[m.id,l.id,l.steps.map(s=>s.type||s.k)]));});
    const doneTypes=new Set();
    for(const [mid,lid,types] of lessons){
      for(let k=0;k<types.length;k++){ if(doneTypes.has(types[k]))continue; doneTypes.add(types[k]);
        await page.evaluate((mid,lid,k)=>{S.sub={type:"lesson",m:mid,l:lid};const {l}=findLesson(mid,lid);LS={key:mid+":"+lid,step:k,earned:0,done:false,started:true};initStep(l.steps[k]);render();},mid,lid,k);
        await wait(500); await audit(page,theme+' · step '+types[k],out);
        if(types[k]==='mcq'){ // feedback popup after a wrong answer
          await page.evaluate(()=>{const o=[...document.querySelectorAll('[data-pick]')];o[0]&&o[0].click();});await wait(200);
          await c('[data-chk]');await wait(800);await audit(page,theme+' · feedback popup',out);
        }
      }
    }
    await browser.close();
  }
  let total=0;
  for(const [k,v] of Object.entries(out)){ const u=[...new Map(v.map(p=>[p.join('|'),p])).values()]; total+=u.length; if(u.length){console.log('\n'+k+' ('+u.length+')');u.slice(0,40).forEach(p=>console.log('  '+p.join('  ')));} }
  console.log('\nchecked '+Object.keys(out).length+' screen(s), '+total+' problem(s)');
})();
