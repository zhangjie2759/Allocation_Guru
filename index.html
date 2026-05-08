<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>配货达人 Orange Atelier</title>
<style>
:root{
  --orange:#f37021;
  --orange-dark:#c95616;
  --cream:#fff4e2;
  --paper:#fff8ee;
  --brown:#3a2014;
  --brown-2:#5a341f;
  --tan:#c59b67;
  --gold:#d8aa58;
  --ink:#2b160d;
  --muted:#7b5a41;
}
*{box-sizing:border-box}
body{
  margin:0;
  background:radial-gradient(circle at top,#ff8a2a 0,#f37021 26%,#b94714 100%);
  color:var(--ink);
  font-family:Arial,"Microsoft YaHei",sans-serif;
}
#app{max-width:500px;margin:auto;padding:10px}
.box{
  background:linear-gradient(180deg,var(--paper),var(--cream));
  border:1px solid rgba(58,32,20,.28);
  border-radius:14px;
  padding:9px;
  margin-bottom:8px;
  box-shadow:0 5px 0 rgba(58,32,20,.18),0 12px 24px rgba(58,32,20,.18);
}
h2{margin:0;font-size:19px;color:var(--brown);letter-spacing:.2px}
p{margin:4px 0;font-size:12px;color:var(--muted);line-height:1.35}
.goods{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.card{
  background:linear-gradient(180deg,#fffaf2,#f7dfbd);
  border:1px solid rgba(58,32,20,.35);
  color:var(--brown);
  padding:7px 4px;
  text-align:center;
  border-radius:10px;
  font-size:12px;
  min-height:50px;
  display:flex;
  align-items:center;
  justify-content:center;
  flex-direction:column;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 3px 0 rgba(58,32,20,.18);
}
.card.on{
  background:linear-gradient(180deg,var(--orange),var(--orange-dark));
  color:#fff;
  border-color:var(--brown);
  box-shadow:0 0 0 2px var(--brown),0 4px 0 rgba(58,32,20,.28);
}
.price{font-size:11px;opacity:.86;margin-top:2px}
.topInfo{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;font-size:11px;text-align:center}
.infoItem{
  background:#fff7e9;
  border:1px solid rgba(58,32,20,.22);
  border-radius:10px;
  padding:6px 2px;
  color:var(--muted);
}
.infoNum{color:var(--orange-dark);font-weight:bold;font-size:14px}
button{
  width:100%;
  padding:11px;
  border:0;
  border-radius:999px;
  margin-top:6px;
  font-weight:bold;
  letter-spacing:.5px;
  box-shadow:0 4px 0 rgba(58,32,20,.25);
}
button:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(58,32,20,.25)}
.primary{
  background:linear-gradient(180deg,var(--orange),var(--orange-dark));
  color:#fff;
  border:1px solid rgba(58,32,20,.35);
}
.gray{background:linear-gradient(180deg,#6a432a,#3a2014);color:#fff}
.danger{background:#7a2d24;color:#fff}
.total{font-size:13px;color:var(--brown);text-align:center;font-weight:bold}
.total span{color:var(--orange-dark)}
#log{font-size:13px;line-height:1.45;color:var(--brown)}
.line{margin:4px 0;color:var(--brown-2);font-size:12px}
#hate{color:#8a2b20}
#like{color:#2f6b31}
#ok{color:#7b5620}
.box:first-child{border-top:5px solid var(--brown)}
.box.total{
  background:linear-gradient(180deg,#3a2014,#5a341f);
  color:#fff4e2;
  border-color:#7a4b2d;
}
.box.total span{color:#ffb56b}
</style>
</head>
<body>
<div id="app">


<div class="box total" style="letter-spacing:.5px;">
  <div style="font-size:18px;">配货达人｜Orange Atelier</div>
  <div style="font-size:11px;font-weight:normal;opacity:.85;margin-top:3px;">高级橙棕 · 马具皮革感 · 柜员挑战</div>
</div>

<div class="box">
<h2 id="name"></h2>
<p id="desc"></p>
<div class="line" id="hate"></div>
<div class="line" id="like"></div>
<div class="line" id="ok"></div>
</div>

<div class="box topInfo">
<div class="infoItem">已选<br><span class="infoNum" id="count">0</span>/4</div>
<div class="infoItem">金额<br>¥<span class="infoNum" id="money">0</span></div>
<div class="infoItem">分数<br><span class="infoNum" id="score">0</span></div>
<div class="infoItem">成功率<br><span class="infoNum" id="successRate">0%</span></div>
<div class="infoItem">试探<br><span class="infoNum" id="probeLeft">3</span>/3</div>
<div class="infoItem">投诉<br><span class="infoNum" id="complaints">3</span>/3</div>
</div>

<div class="box total">
Day <span id="dayNum">1</span> ｜ 今日目标：¥<span id="dayTarget">15000</span><br>
今日营业额：¥<span id="todayMoney">0</span> ｜ 总营业额：¥<span id="totalMoney">0</span><br>
今日加成：<span id="dailyBonus">-</span>
</div>

<div class="box goods" id="goods"></div>

<button class="primary" onclick="probe()">试探</button>
<button class="primary" onclick="submit()">成交</button>
<button class="gray" onclick="clearPick()">清空</button>

<div class="box" id="log">开始选择。每位顾客只有3次试探。</div>

</div>

<script>

var goods=[
{name:"托特包",price:3200},
{name:"腋下包",price:2600},
{name:"链条包",price:4200},
{name:"墨镜",price:1800},
{name:"香水",price:1300},
{name:"卡包",price:1200},
{name:"金蟾摆件",price:3600},
{name:"限量空气",price:5000},
{name:"大师开光鞋垫",price:2200},
{name:"前任屏蔽符",price:900},
{name:"柜台矿泉水",price:80},
{name:"会员尊贵纸袋",price:600}
];

var customers=[
{
name:"Ashley 31",
desc:"今晚见前任，嘴上说随便，其实不能输。",
like:["腋下包","墨镜","香水","前任屏蔽符"],
ok:["链条包","卡包","会员尊贵纸袋"],
hate:["托特包","柜台矿泉水"],
accept:5
},
{
name:"Kevin 29",
desc:"嘴上说随便买，其实一直偷看价格。",
like:["卡包","墨镜","香水","会员尊贵纸袋"],
ok:["大师开光鞋垫","柜台矿泉水"],
hate:["链条包","限量空气"],
accept:4,
maxPrice:6200
},
{
name:"Chloe 24",
desc:"疯狂拍照，要出片，越怪越像联名。",
like:["链条包","墨镜","金蟾摆件","限量空气"],
ok:["腋下包","香水","会员尊贵纸袋"],
hate:["托特包","柜台矿泉水"],
accept:5
},
{
name:"王大强 28",
desc:"第一次进店，很紧张，但想显得体面。",
like:["卡包","香水","墨镜"],
ok:["会员尊贵纸袋","大师开光鞋垫","柜台矿泉水"],
hate:["链条包","限量空气"],
accept:4,
maxPrice:7000
},
{
name:"Linda 41",
desc:"进门第一句：别浪费我时间。",
like:["托特包","卡包","香水"],
ok:["墨镜","大师开光鞋垫"],
hate:["限量空气","金蟾摆件"],
accept:5
},
{
name:"Jason 33",
desc:"一直问有没有更贵的，但又怕别人看出来他不懂。",
like:["限量空气","金蟾摆件","链条包","墨镜"],
ok:["香水","会员尊贵纸袋"],
hate:["柜台矿泉水","前任屏蔽符"],
accept:5
}
];

var current=null;
var selected=[];
var totalMoney=0;
var probeLeft=3;
var complaints=3;
var dayNum=1;
var todayMoney=0;
var dayTarget=15000;
var dailyBonus=null;
var gameEnded=false;


function pickDailyBonus(){
dailyBonus=goods[Math.floor(Math.random()*goods.length)].name;
}

function applyDailyBonus(baseMoney){
if(!dailyBonus)return baseMoney;
if(selected.includes(dailyBonus)){
  // 今日加成：该商品价格翻倍，相当于多赚一次该商品金额
  var item=goods.find(i=>i.name==dailyBonus);
  if(item)return baseMoney+item.price;
}
return baseMoney;
}

function addRevenue(amount){
todayMoney+=amount;
totalMoney+=amount;

if(todayMoney>=dayTarget){
  dayNum++;
  todayMoney=0;
  dayTarget+=8000;
  complaints=Math.min(3, complaints+1);
  pickDailyBonus();
  document.getElementById("log").innerHTML +=
  "<br><b>今日目标完成！进入 Day "+dayNum+"，投诉恢复1点。</b>";
}
}

function loseComplaint(reason){
complaints--;
if(complaints<=0){
  gameEnded=true;
  document.getElementById("log").innerHTML=
  "投诉爆了，被开除 ❌<br>"+
  reason+"<br>"+
  "坚持到 Day "+dayNum+"<br>"+
  "最终总营业额：¥"+totalMoney;
  update();
  return true;
}
return false;
}

function start(){
gameEnded=false;
if(!dailyBonus)pickDailyBonus();
current=customers[Math.floor(Math.random()*customers.length)];
selected=[];
probeLeft=3;
document.getElementById("log").innerHTML="开始选择。每位顾客只有3次试探。";
render();
}

function render(){
document.getElementById("name").innerText=current.name;
document.getElementById("desc").innerText=current.desc;

document.getElementById("hate").innerHTML="❌ 不要："+current.hate.join(" / ");
document.getElementById("like").innerHTML="❤️ 喜欢："+current.like.slice(0,2).join(" / ");
document.getElementById("ok").innerHTML="🤔 可接受："+current.ok.join(" / ");

var g=document.getElementById("goods");
g.innerHTML="";
goods.forEach(x=>{
var d=document.createElement("div");
d.className="card";
if(selected.includes(x.name)) d.classList.add("on");
d.innerHTML="<b>"+x.name+"</b><span class='price'>¥"+x.price+"</span>";
d.onclick=()=>toggle(x.name);
g.appendChild(d);
});

update();
}

function toggle(name){
if(gameEnded)return;
if(selected.includes(name)){
selected=selected.filter(x=>x!=name);
}else{
if(selected.length>=4)return;
selected.push(name);
}
render();
}

function calc(){
var s=0,m=0,hasHate=false,hit=0;
selected.forEach(x=>{
var g=goods.find(i=>i.name==x);
if(!g)return;
m+=g.price;
if(current.like.includes(x)){s+=2;hit++;}
else if(current.ok.includes(x)){s+=1;}
if(current.hate.includes(x)){s-=4;hasHate=true;}
});
m=applyDailyBonus(m);
return {s,m,hasHate,hit};
}

function getSuccessRate(){
var c=calc();
if(selected.length===0)return 0;
if(c.hasHate)return 8;
if(current.maxPrice && c.m>current.maxPrice)return 25;
var base=Math.round((c.s/current.accept)*70);
var fillBonus=selected.length*7;
var rate=base+fillBonus;
if(selected.length<4)rate=Math.min(rate,75);
if(selected.length===4 && c.s>=current.accept)rate=88;
if(selected.length===4 && c.s>=current.accept+2)rate=97;
if(selected.length===4 && c.s<current.accept)rate=Math.max(18,rate-22);
return Math.max(0,Math.min(99,rate));
}

function update(){
var c=calc();
document.getElementById("count").innerText=selected.length;
document.getElementById("money").innerText=c.m;
document.getElementById("score").innerText=c.s;
document.getElementById("totalMoney").innerText=totalMoney;
document.getElementById("successRate").innerText=getSuccessRate()+"%";
document.getElementById("probeLeft").innerText=probeLeft;
document.getElementById("complaints").innerText=complaints;
document.getElementById("dayNum").innerText=dayNum;
document.getElementById("todayMoney").innerText=todayMoney;
document.getElementById("dayTarget").innerText=dayTarget;
document.getElementById("dailyBonus").innerText=dailyBonus ? dailyBonus+" 收益×2" : "-";
}

function probe(){
if(gameEnded)return;
if(probeLeft<=0){
alert("试探次数用完了，只能成交或清空重选。");
return;
}
if(selected.length<4){
alert("试探也要选满4件，顾客才会认真看。");
return;
}

var c=calc();
var rate=getSuccessRate();

// 试探成功门槛更高：比普通成交更难。
// 普通成交：c.s >= current.accept
// 试探直接成交：c.s >= current.accept + 2
var probeSuccess = c.s >= current.accept + 2 && !c.hasHate;
if(current.maxPrice && c.m>current.maxPrice) probeSuccess = false;

if(probeSuccess){
  addRevenue(c.m);

  document.getElementById("log").innerHTML=
  "试探成功，顾客直接买单 ✅<br>"+
  "本单金额：¥"+c.m+"<br>"+
  "成功率："+rate+"%<br>"+
  "喜欢命中："+c.hit+"件<br>"+
  "分数："+c.s+"<br>"+
  "Day："+dayNum+"<br>"+
  "今日营业额：¥"+todayMoney+" / ¥"+dayTarget+"<br>"+
  "总营业额：¥"+totalMoney;

  selected=[];
  probeLeft=3;
  current=customers[Math.floor(Math.random()*customers.length)];
  render();
  return;
}

// 试探失败只扣次数，不代表最终成交失败
probeLeft--;
if(loseComplaint("试探失败导致顾客投诉。"))return;

var text="试探失败，机会 -1，投诉 -1 ❌<br>";
text+="试探剩余："+probeLeft+"次<br>";
text+="顾客感觉："+rate+"%<br>";
text+="喜欢命中："+c.hit+"件";
if(c.hasHate) text+="<br>顾客皱眉：这里面有东西我明确不要。";
else if(current.maxPrice && c.m>current.maxPrice) text+="<br>顾客低头看价格：有点超过心理预期。";
else if(c.s>=current.accept) text+="<br>顾客反应：还不到立刻买单，但你强推成交可能有戏。";
else if(rate>=60) text+="<br>顾客反应：方向还可以，但别太自信。";
else text+="<br>顾客反应：你是不是想清库存？";
document.getElementById("log").innerHTML=text;
update();
}

function submit(){
if(gameEnded)return;
if(selected.length<4){
alert("选满4件！");
return;
}

var c=calc();
var rate=getSuccessRate();
var ok = c.s>=current.accept && !c.hasHate;
if(current.maxPrice && c.m>current.maxPrice) ok=false;

if(ok){
  addRevenue(c.m);
}

if(!ok){
  if(loseComplaint("成交失败导致顾客投诉。"))return;
}

document.getElementById("log").innerHTML=
(ok?"成交 ✅":"失败 ❌ 投诉 -1")+"<br>"+
"本单金额：¥"+c.m+"<br>"+
"成功率："+rate+"%<br>"+
"喜欢命中："+c.hit+"件<br>"+
"分数："+c.s+"<br>"+
"Day："+dayNum+"<br>"+
"今日营业额：¥"+todayMoney+" / ¥"+dayTarget+"<br>"+
"总营业额：¥"+totalMoney;

selected=[];
probeLeft=3;
current=customers[Math.floor(Math.random()*customers.length)];
render();
}

function clearPick(){
if(gameEnded)return;
selected=[];
render();
}

start();

</script>
</body>
</html>
