// Shape recogniser: resample to 64 points, fit to a unit box, compare with templates.
const N=64;
export function olcekle(p){let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);const adim=L/(N-1),o=[p[0]];let d=0,a=p[0];
 for(let i=1;i<p.length;){const b=p[i],u=Math.hypot(b[0]-a[0],b[1]-a[1]);if(d+u>=adim&&u>0){const t=(adim-d)/u;a=[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];o.push(a);d=0}else{d+=u;a=b;i++}}
 while(o.length<N)o.push(p[p.length-1]);o.length=N;const X=o.map(q=>q[0]),Y=o.map(q=>q[1]),x=Math.min(...X),y=Math.min(...Y),w=Math.max(...X)-x||1,h=Math.max(...Y)-y||1,m=Math.max(w,h)*.3;
 return o.map(q=>[(q[0]-x-w/2)/Math.max(w,m),(q[1]-y-h/2)/Math.max(h,m)])}
const yay=(f,n=60)=>Array.from({length:n+1},(_,i)=>f(i/n)),T=Math.PI*2;
export const SEKIL={lumos:[[0,1],[.5,0],[1,1]],nox:[[0,0],[.5,1],[1,0]],leviosa:yay(t=>[t,.5-.5*Math.sin(t*T)]),incendio:[[.5,0],[1,1],[0,1],[.5,0]],alohomora:yay(t=>[.5+.5*Math.sin(t*T),.5-.5*Math.cos(t*T)]),accio:[[0,0],[1,0],[0,1],[1,1]],
 reparo:yay(t=>[.5+.5*Math.sin(t*T+.35),t]),patronum:[[0,1],[.15,0],[.5,.65],[.85,0],[1,1]]};
const KAPALI={incendio:1,alohomora:1};
const S=[];for(const k in SEKIL){const p=SEKIL[k],v=[p,[...p].reverse()];if(KAPALI[k]){const y=p.length>4?p:p.flatMap((a,i)=>i<3?Array.from({length:12},(_,j)=>[a[0]+(p[i+1][0]-a[0])*j/12,a[1]+(p[i+1][1]-a[1])*j/12]):[]);for(let s=0;s<8;s++){const i=Math.floor(y.length*s/8),q=[...y.slice(i),...y.slice(0,i)];q.push(q[0]);v.push(q,[...q].reverse())}}
 for(const q of v)S.push([k,olcekle(q)])}
export function tani(p){if(p.length<6)return null;const q=olcekle(p);let e=null,m=9;for(const[k,s]of S){let d=0;for(let i=0;i<N;i++)d+=Math.hypot(q[i][0]-s[i][0],q[i][1]-s[i][1]);d/=N;if(d<m)m=d,e=k}return m<.2?{ad:e,fark:m}:null}
