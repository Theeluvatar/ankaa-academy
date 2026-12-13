/* Shared helper: opens the app in headless Chrome with a clean profile and returns {browser, page}.
   Chrome path: env CHROME, else /usr/bin/google-chrome. Puppeteer-core is in tools/package.json. */
const path=require('path');
const puppeteer=require('puppeteer-core');
const ROOT=path.resolve(__dirname,'..');
const APP='file://'+path.join(ROOT,'index.html');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* The app loads its fonts from Google Fonts, which test machines often cannot reach. Without them Chrome falls back to
   narrower system fonts and fit checks pass on slides that overflow on a real phone. When the @fontsource packages are
   installed (npm install in tools/), the same fonts are embedded locally (latin and latin-ext subsets) and the remote
   request is blocked. FONTS_OK tells callers whether real fonts were used. */
const fs=require('fs');
function localFontCSS(){const base=path.join(__dirname,'node_modules','@fontsource');if(!fs.existsSync(base))return '';let css='';
  for(const fam of fs.readdirSync(base)){const dir=path.join(base,fam);for(const f of fs.readdirSync(dir)){if(!/^latin(-ext)?-\d{3}(-italic)?\.css$/.test(f))continue;
    css+=fs.readFileSync(path.join(dir,f),'utf8').replace(/url\(\.\/files\/([^)]+?\.woff2)\) format\('woff2'\)(, url\([^)]+\) format\('woff'\))?/g,(m,file)=>`url(data:font/woff2;base64,${fs.readFileSync(path.join(dir,'files',file)).toString('base64')}) format('woff2')`);}}
  return css;}
let FONT_CSS=null;
async function openApp({width=411,height=760,lang='en',theme='night',welcomed=true,tips=true}={}){
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
  const page=await browser.newPage(); page.errors=[]; page.on('pageerror',e=>page.errors.push(e.message));
  if(FONT_CSS===null)FONT_CSS=localFontCSS(); page.fontsOK=!!FONT_CSS;
  if(FONT_CSS){await page.setRequestInterception(true);page.on('request',r=>/fonts\.(googleapis|gstatic)\.com/.test(r.url())?r.abort():r.continue());
    await page.evaluateOnNewDocument(css=>{const add=()=>{if(document.getElementById('testFonts'))return;const st=document.createElement('style');st.id='testFonts';st.textContent=css;(document.head||document.documentElement).appendChild(st);};document.addEventListener('DOMContentLoaded',add);},FONT_CSS);}
  await page.setViewport({width,height}); await page.goto(APP);
  await page.evaluate((lang,welcomed,tips)=>{localStorage.clear();localStorage.setItem('ankaaAcad_lang',JSON.stringify(lang));
    if(welcomed){localStorage.setItem('ankaaAcad_welcomed','true');localStorage.setItem('ankaaAcad_introV','2');} if(tips)localStorage.setItem('ankaaAcad_tips',JSON.stringify({deck:1,mind:1,mcq:1,multi:1,sort:1,match:1,order:1,spot:1,num:1,fill:1}));},lang,welcomed,tips);
  await page.reload(); await wait(3000); try{ await page.evaluate(()=>document.fonts&&document.fonts.ready.then(()=>1)); }catch(e){ await wait(1500); }
  await page.evaluate(th=>{document.querySelector('#acadAuth')?.remove(); S.theme=th;},theme);
  return {browser,page};
}
module.exports={openApp,wait,ROOT,APP,localFontCSS};
