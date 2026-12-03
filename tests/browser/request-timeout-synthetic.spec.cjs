const {test,expect}=require('@playwright/test');
const http=require('node:http');

// Test-only streaming transport. No synthetic observations enter the public build.
async function installFixture(page,stage){
 const asOf='2026-07-31',source='SYNTHETIC request-boundary QA · not official transactions';
 const transactions=['2025','2026'].flatMap((year,i)=>[1,2,3,4,5].map(day=>({id:'qa-base',name:'동아2',area:84.908,region:'서울',district:'구로구',dong:'신도림동',date:year+'-07-0'+day,price:8+i*2,floor:day})));
 const data={asOf,source,transactions,benchmark:[{region:'서울',month:'2025-07',value:100},{region:'서울',month:'2026-07',value:110}],rates:[]};
 const districts=[{code:'11530',name:'구로구',file:'districts/11530.json'},...Array.from({length:24},(_,i)=>({code:String(11000+i),name:'QA'+i,file:'districts/'+String(11000+i)+'.json'}))];
 const state={dataRequests:0,headersSent:false,firstClosed:false,unexpected:[]};let firstResponse;
 const server=http.createServer((req,res)=>{
  const path=new URL(req.url,'http://fixture.invalid').pathname;
  const headers={'Content-Type':'application/json; charset=utf-8','Access-Control-Allow-Origin':'*','Cache-Control':'no-store'};
  if(path.endsWith('/data.json')){
   state.dataRequests++;
   if(state.dataRequests===1){
    firstResponse=res;res.on('close',()=>{state.firstClosed=true;});
    if(stage==='body'){res.writeHead(200,headers);res.flushHeaders();res.write('{');state.headersSent=true;}
    // Deliberately keep either headers or the incomplete JSON body outstanding.
    return;
   }
   res.writeHead(200,headers);res.end(JSON.stringify(data));return;
  }
  if(path.endsWith('/seoul/manifest.json')){res.writeHead(200,headers);res.end(JSON.stringify({schema:1,asOf,totalTrades:transactions.length,fromMonth:'202501',throughMonth:'202607',districts}));return;}
  if(/\/seoul\/districts\/[0-9]+\.json$/.test(path)){res.writeHead(200,headers);res.end(JSON.stringify({asOf,code:path.split('/').pop().replace('.json',''),units:[]}));return;}
  state.unexpected.push(path);res.writeHead(404,headers);res.end('{}');
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 await page.route(url=>url.pathname.endsWith('.json'),route=>{
  const u=new URL(route.request().url());return route.continue({url:origin+u.pathname+u.search});
 });
 return {state,source,lateBody(){if(firstResponse&&!firstResponse.destroyed)firstResponse.end(JSON.stringify({...data,source:'SYNTHETIC obsolete response'}));},async close(){server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}};
}

for(const [stage,screen,input,value] of [['headers','explore','#explorePrice','9.5'],['body','move','#switchSale','13.75']]){
 test('SYNTHETIC: '+stage+' timeout offers manual recovery and preserves edited '+screen+' amount',async({page},info)=>{
  const f=await installFixture(page,stage);
  try{
   await page.clock.install();
   const headersArrived=stage==='body'?page.waitForResponse(r=>new URL(r.url()).pathname.endsWith('/data.json')):null;
   await page.goto('/#/'+screen,{waitUntil:'domcontentloaded'});
   await expect.poll(()=>f.state.dataRequests).toBe(1);
   if(headersArrived){await headersArrived;expect(f.state.headersSent).toBe(true);}else expect(f.state.headersSent).toBe(false);
   await page.locator(input).fill(value);
   await expect(page.locator(screen==='move'?'#switchCalculate':'#exploreCalculate')).toBeDisabled();
   await expect(page.locator('#bootError')).toBeHidden();
   await page.clock.fastForward(20001);
   await expect(page.locator('#bootError')).toBeVisible();await expect(page.locator('#bootMessage')).toContainText('오래 걸려 중단');await expect(page.locator('#bootRetry')).toBeEnabled();
   await expect.poll(()=>f.state.firstClosed).toBe(true);
   // There is no automatic request after the deadline, even as additional time passes.
   await page.clock.fastForward(1000);expect(f.state.dataRequests).toBe(1);
   await expect(page.locator(input)).toHaveValue(value);
   await page.screenshot({path:'test-results/SYNTHETIC-request-'+stage+'-timeout-'+info.project.name+'.png',fullPage:true});
   await page.locator('#bootRetry').click();
   await expect(page.locator('#scopePanel')).toHaveAttribute('data-ready','true');await expect(page.locator('#bootError')).toBeHidden();expect(f.state.dataRequests).toBe(2);
   await expect(page.locator(input)).toHaveValue(value);await expect(page.locator(screen==='move'?'#switchCalculate':'#exploreCalculate')).toBeEnabled();
   f.lateBody();
   expect(await page.evaluate(()=>({source:data.source,ids:[...new Set(data.transactions.map(r=>r.id))]}))).toEqual({source:f.source,ids:['qa-base']});expect(f.state.unexpected).toEqual([]);
   await expect(page).toHaveURL(new RegExp('#/'+screen+'$'));
   await page.screenshot({path:'test-results/SYNTHETIC-request-'+stage+'-recovered-'+info.project.name+'.png',fullPage:true});
  }finally{await f.close();}
 });
}
