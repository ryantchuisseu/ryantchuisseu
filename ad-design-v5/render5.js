const { chromium } = require('playwright'); const fs=require('fs');
const out=process.argv[2]||'frames', wa=process.argv[3]||'', FPS=30, N=45*FPS, WORKERS=4;
(async()=>{
  const A=+process.env.FROM||0, B=+process.env.TO||N; if(!process.env.FROM) fs.rmSync(out,{recursive:true,force:true}); fs.mkdirSync(out,{recursive:true});
  const b=await chromium.launch(); const t0=Date.now();
  await Promise.all([...Array(WORKERS).keys()].map(async w=>{
    const p=await b.newPage({viewport:{width:1080,height:1920}}); p.on('pageerror',e=>console.log('ERR',e.message));
    await p.goto('file://'+process.cwd()+'/index.html'+(wa?`?wa=${encodeURIComponent(wa)}`:'')); await p.waitForTimeout(1500);
    for(let i=A+((w-A)%WORKERS+WORKERS)%WORKERS;i<B;i+=WORKERS){ await p.evaluate(t=>render(t),i/FPS); await p.screenshot({path:`${out}/f_${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92}); }
    await p.close();
  }));
  console.log('rendu terminé',N,'images en',((Date.now()-t0)/1000).toFixed(0),'s'); await b.close();
})();
