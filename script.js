const instruments=[
  {name:'NIFTY',symbol:'NSE:NIFTY'},
  {name:'BANKNIFTY',symbol:'NSE:BANKNIFTY'},
  {name:'SENSEX',symbol:'BSE:SENSEX'},
  {name:'FINNIFTY',symbol:'NSE:FINNIFTY'},
  {name:'MIDCPNIFTY',symbol:'NSE:MIDCPNIFTY'}
];
function randomSignal(){const list=['BUY','SELL','WAIT'];return list[Math.floor(Math.random()*list.length)]}
function renderCards(){const box=document.getElementById('cards');box.innerHTML='';instruments.forEach((x,i)=>{const s=randomSignal();const price=[25000,52000,77000,24000,12500][i]+Math.floor(Math.random()*250);const sl=s==='BUY'?price-35:s==='SELL'?price+35:'-';const t1=s==='BUY'?price+50:s==='SELL'?price-50:'-';const t2=s==='BUY'?price+90:s==='SELL'?price-90:'-';const t3=s==='BUY'?price+140:s==='SELL'?price-140:'-';const cls=s.toLowerCase();box.innerHTML+=`<div class="card"><h2>${x.name}</h2><h3 class="${cls}">${s}</h3><div class="row"><span>Confidence</span><b>${s==='WAIT'?55:70+Math.floor(Math.random()*18)}%</b></div><div class="row"><span>Entry</span><b>${price}</b></div><div class="row"><span>SL</span><b>${sl}</b></div><div class="row"><span>T1</span><b>${t1}</b></div><div class="row"><span>T2</span><b>${t2}</b></div><div class="row"><span>T3</span><b>${t3}</b></div><button onclick="loadChart('${x.symbol}')">Open Chart</button></div>`})}
function loadChart(symbol){document.getElementById('tv_chart_container').innerHTML='';new TradingView.widget({autosize:true,symbol,interval:'5',timezone:'Asia/Kolkata',theme:'dark',style:'1',locale:'en',enable_publishing:false,allow_symbol_change:true,container_id:'tv_chart_container',studies:['RSI@tv-basicstudies','MACD@tv-basicstudies','MASimple@tv-basicstudies']});}
renderCards();loadChart('NSE:NIFTY');setInterval(renderCards,60000);
