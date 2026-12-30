// Writes src/data/levels.json: picks a hidden answer for each ride,
// then adds requests until only one seating satisfies them all.
import { seatsOf } from '../src/game/seats.js';
import { RULES, checkClue as check } from '../src/game/rules.js';
import { RIDES } from '../src/data/rides.js';
import fs from 'fs';
let s=7; const rnd=()=>(s=(s*48271)%2147483647)/2147483647;
const shuf=a=>a.map(x=>[rnd(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const count=(seats,names,clues,cap)=>{let n=0;const at={},used=new Set();
 const go=i=>{if(n>=cap)return;if(i===names.length){n++;return}
  for(const x of seats){if(used.has(x.id))continue;at[names[i]]=x;used.add(x.id);
   if(clues.every(c=>check(c,at)!==false))go(i+1);used.delete(x.id);delete at[names[i]]}};go(0);return n};
// Stops after `cap` solutions. Always seats the most restricted passenger next.
const solve=(seats,names,clues,cap)=>{let n=0;const at={},used=new Set();
 const fits=(name,x)=>{at[name]=x;const ok=clues.every(c=>(c.who!==name&&c.o!==name)||check(c,at)!==false);delete at[name];return ok};
 const go=()=>{if(n>=cap)return;let name,options;
  for(const m of names){if(at[m])continue;const o=seats.filter(x=>!used.has(x)&&fits(m,x));
   if(!options||o.length<options.length){name=m;options=o}if(!o.length)return}
  if(!name){n++;return}
  for(const x of options){at[name]=x;used.add(x);go();used.delete(x);delete at[name]}};
 go();return n};
const bigRide=(seats,names,all)=>{
 const strength={behind:0,next:1,sameRow:2,ahead:3,front:2,back:2,window:4,noWindow:4};
 const queue=[...all].sort((a,b)=>(strength[a.t]??5)-(strength[b.t]??5));
 const clues=[],load=w=>clues.filter(c=>c.who===w).length;
 // Stop at a single answer, or at about 1.5 requests per passenger. Any seating that meets them all wins.
 while(solve(seats,names,clues,2)>1){
  const open=queue.filter(c=>!clues.includes(c)&&load(c.who)<3);
  if(!open.length||clues.length>=Math.round(names.length*1.5))break;
  const min=Math.min(...open.map(c=>load(c.who)));
  clues.push(open.find(c=>load(c.who)===min))}
 if(solve(seats,names,clues,2)>1)return clues;
 return clues.reduce((keep,c)=>{const r=keep.filter(d=>d!==c);return solve(seats,names,r,2)===1?r:keep},clues)};
const orderings=(n,k)=>k?n*orderings(n-1,k-1):1;
const out=RIDES.map(({title,level,facing,seconds,menu,maxItems,spares,rows,names})=>{
 const seats=seatsOf(rows), pick=shuf(seats), sol=Object.fromEntries(names.map((n,i)=>[n,pick[i]]));
 const all=shuf(names.flatMap(who=>Object.keys(RULES).flatMap(t=>RULES[t].solo?[{who,t}]:names.filter(o=>o!==who).map(o=>({who,t,o}))))).filter(c=>check(c,sol));
 if(orderings(seats.length,names.length)>4e6){const clues=bigRide(seats,names,all);
  console.log(title,'solutions',solve(seats,names,clues,3),'clues',clues.length);
  return{title,level,facing,seconds,menu,maxItems,spares,rows,names,clues}}
 let left=[];const at={},used=new Set();
 const go=i=>{if(i===names.length){left.push(names.map(n=>at[n]));return}
  for(const x of seats){if(used.has(x))continue;used.add(x);at[names[i]]=x;go(i+1);used.delete(x)}};go(0);
 const holds=(c,a)=>RULES[c.t].test(a[names.indexOf(c.who)],a[names.indexOf(c.o)]);
 const weak=['notNext','notLeft','notRight','otherRow'];
 let clues=[];
 while(left.length>1){let best,bs=1e18,m0=Math.max(1,Math.floor(left.length/3000)),sample=left.filter((_,i)=>i%m0===0);
  for(const c of all.filter(c=>!clues.includes(c)&&clues.filter(d=>d.who===c.who).length<3).slice(0,150)){
   let m=0;for(const a of sample)if(holds(c,a))m++;
   if(m>=sample.length)continue;
   const score=(m+.5)*(1+clues.filter(d=>d.who===c.who).length)*(level==='Easy'||!weak.includes(c.t)?1:.7);
   if(score<bs){bs=score;best=c}}
  if(!best)break;clues.push(best);left=left.filter(a=>holds(best,a))}
 let n=count(seats,names,clues,400);
 for(const c of [...clues]){const r=clues.filter(d=>d!==c);if(count(seats,names,r,n+1)===n)clues=r}
 console.log(title,'solutions',n,'clues',clues.length);
 return{title,level,facing,seconds,menu,maxItems,spares,rows,names,clues}});
fs.writeFileSync('src/data/levels.json',JSON.stringify(out));
