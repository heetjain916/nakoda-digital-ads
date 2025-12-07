const slots=["9–11 AM","11–1 PM","1–3 PM","3–5 PM","5–7 PM","7–9 PM"];
function renderTimeline(){const c=document.getElementById("timeline");if(!c)return;slots.forEach(s=>{let d=document.createElement("div");d.className="slot hover-lift";d.innerText=s;d.onclick=()=>alert("Selected Slot: "+s);c.appendChild(d);});}
renderTimeline();

let selectedPlan=null;
function selectPlan(n,a){selectedPlan={n,a};alert(`Selected ${n} Plan (${a})`);}
function mockPayment(){if(!selectedPlan)return alert("Select a plan first!");alert("Payment successful (demo).");}

// shop demo data chart
if(document.getElementById("earningsChart")){
new Chart(document.getElementById("earningsChart"),{
type:"line",
data:{
labels:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
datasets:[{label:"Daily Earnings (₹)",data:[450,520,610,700,820,750,900],
borderWidth:3,borderColor:"#0057FF",backgroundColor:"rgba(0,87,255,0.2)",fill:true,tension:0.4}]
}
});
}
