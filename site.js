
function fmt(n,d){d=(d===undefined)?0:d;if(!isFinite(n))return"0";return Number(n).toLocaleString("en-PK",{minimumFractionDigits:d,maximumFractionDigits:d});}
function rs(n){return"Rs. "+fmt(Math.round(n));}
function num(id){var v=parseFloat(document.getElementById(id).value);return isFinite(v)?v:0;}
var BANDS=[
 {from:0,to:600000,rate:0,fixed:0},
 {from:600000,to:1200000,rate:.01,fixed:0},
 {from:1200000,to:2200000,rate:.11,fixed:6000},
 {from:2200000,to:3200000,rate:.20,fixed:116000},
 {from:3200000,to:4100000,rate:.25,fixed:316000},
 {from:4100000,to:5600000,rate:.29,fixed:541000},
 {from:5600000,to:7000000,rate:.32,fixed:976000},
 {from:7000000,to:Infinity,rate:.35,fixed:1424000}
];
function salaryTax(a){
  if(a<=600000)return 0;
  for(var i=BANDS.length-1;i>=0;i--){var b=BANDS[i];if(a>b.from)return b.fixed+(a-b.from)*b.rate;}
  return 0;
}
