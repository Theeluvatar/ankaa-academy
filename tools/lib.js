/* Shared helper: opens the app in headless Chrome with a clean profile and returns {browser, page}.
   Chrome path: env CHROME, else /usr/bin/google-chrome. Puppeteer-core is in tools/package.json. */
const path=require('path');
const puppeteer=require('puppeteer-core');
const ROOT=path.resolve(__dirname,'..');
const APP='file://'+path.join(ROOT,'index.html');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function openApp({width=411,height=760,lang='en',theme='night',welcomed=true,tips=true}={}){
  const browser=await puppeteer.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox']});
  const page=await browser.newPage(); page.errors=[]; page.on('pageerror',e=>page.errors.push(e.message));
  await page.setViewport({width,height}); await page.goto(APP);
  await page.evaluate((lang,welcomed,tips)=>{localStorage.clear();localStorage.setItem('ankaaAcad_lang',JSON.stringify(lang));
    if(welcomed){localStorage.setItem('ankaaAcad_welcomed','true');localStorage.setItem('ankaaAcad_introV','2');} if(tips)localStorage.setItem('ankaaAcad_tips',JSON.stringify({deck:1,mind:1,mcq:1,multi:1,sort:1,match:1,order:1,spot:1,num:1,fill:1}));},lang,welcomed,tips);
  await page.reload(); await wait(3000);
  await page.evaluate(th=>{document.querySelector('#acadAuth')?.remove(); S.theme=th;},theme);
  return {browser,page};
}
module.exports={openApp,wait,ROOT,APP};
