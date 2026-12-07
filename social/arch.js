// Draws the game's arch into <g data-arch> groups. data-key: gold | empty | gone (gone also draws the fallen stone).
const TIER='<rect class="pillar-dk tier" x="60" y="-72" width="480" height="10" rx="2"/><path class="tier" fill-rule="evenodd" d="M70,-62 H530 V20 H70 Z M88,20 V-18 A20,20 0 0 1 128,-18 V20 Z M162,20 V-18 A20,20 0 0 1 202,-18 V20 Z M236,20 V-18 A20,20 0 0 1 276,-18 V20 Z M310,20 V-18 A20,20 0 0 1 350,-18 V20 Z M384,20 V-18 A20,20 0 0 1 424,-18 V20 Z M458,20 V-18 A20,20 0 0 1 498,-18 V20 Z"/>';
const BODY='<line class="ground" x1="10" y1="420" x2="590" y2="420"/><rect class="pillar-dk" x="70" y="20" width="460" height="22" rx="2"/><rect class="pillar" x="60" y="40" width="480" height="10" rx="2"/><rect class="pillar" x="95" y="235" width="80" height="185"/><rect class="pillar" x="425" y="235" width="80" height="185"/><rect class="pillar-dk" x="95" y="235" width="80" height="10"/><rect class="pillar-dk" x="425" y="235" width="80" height="10"/>';
function stone(i){const cx=300,cy=235,r1=125,r2=193,n=9,a0=Math.PI-(i/n)*Math.PI,a1=Math.PI-((i+1)/n)*Math.PI,gap=.012,p=(r,a)=>[cx+r*Math.cos(a),cy-r*Math.sin(a)];
 const [x1,y1]=p(r1,a0-gap),[x2,y2]=p(r2,a0-gap),[x3,y3]=p(r2,a1+gap),[x4,y4]=p(r1,a1+gap);
 return `M${x1},${y1} L${x2},${y2} A${r2},${r2} 0 0 1 ${x3},${y3} L${x4},${y4} A${r1},${r1} 0 0 0 ${x1},${y1}Z`;}
document.querySelectorAll('g[data-arch]').forEach(g=>{
  const key=g.dataset.key, tier=g.dataset.tier!=='no';
  let h=(tier?TIER:'')+BODY;
  for(let i=0;i<9;i++) h+=`<path class="${i===4?'key-'+key:'v'}" d="${stone(i)}"/>`;
  if(key==='gone') h+=`<path class="fallen" d="${stone(4)}" transform="translate(28,318) rotate(28 300 76)"/>`;
  g.innerHTML=h;
});
