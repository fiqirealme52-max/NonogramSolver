import {mkdirSync,readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
const U=0,F=1,E=2;
const SW=30;
let WK=0,WKL=1e12,WKG=950000;
const B={};
let NV=0;
const fw=new Uint8Array(41*71),bw=new Uint8Array(41*71),cn=new Float64Array(41*71),eb=new Int32Array(71),fb=new Int32Array(71),mk=new Int32Array(71),cE=new Uint8Array(70);
function sL(l,c,o){
if(!NV&&++WK>WKL)throw B;
const L=l.length,k=c.length,S=L+1;
for(let i=0;i<L;i++){eb[i+1]=eb[i]+(l[i]===E?1:0);fb[i+1]=fb[i]+(l[i]===F?1:0);}
const nE=(a,b)=>eb[b]-eb[a]===0,nF=(a,b)=>fb[b]-fb[a]===0;
for(let i=0;i<=L;i++)fw[i]=nF(0,i)?1:0;
for(let j=1;j<=k;j++)fw[j*S]=0;
for(let j=1;j<=k;j++){
const n=c[j-1],b=j*S,p=(j-1)*S;
for(let i=1;i<=L;i++){
let o2=fw[b+i-1]===1&&l[i-1]!==F;
const s=i-n;
if(!o2&&s>=0&&nE(s,i)){if(j===1)o2=fw[s]===1;else o2=s>=1&&l[s-1]!==F&&fw[p+s-1]===1;}
fw[b+i]=o2?1:0;
}}
if(fw[k*S+L]!==1)return false;
for(let i=0;i<=L;i++)bw[k*S+i]=nF(i,L)?1:0;
for(let j=0;j<k;j++)bw[j*S+L]=0;
for(let j=k-1;j>=0;j--){
const n=c[j],b=j*S,x=(j+1)*S;
for(let i=L-1;i>=0;i--){
let o2=l[i]!==F&&bw[b+i+1]===1;
const e=i+n;
if(!o2&&e<=L&&nE(i,e)){if(j===k-1)o2=bw[k*S+e]===1;else o2=e<L&&l[e]!==F&&bw[x+e+1]===1;}
bw[b+i]=o2?1:0;
}}
cE.fill(0,0,L);
for(let c2=0;c2<L;c2++){
if(l[c2]===F)continue;
for(let j=0;j<=k;j++){if(fw[j*S+c2]===1&&bw[j*S+c2+1]===1){cE[c2]=1;break;}}
}
mk.fill(0,0,L+1);
for(let j=0;j<k;j++){
const n=c[j];
for(let s=0;s+n<=L;s++){
if(!nE(s,s+n))continue;
const lf=j===0?fw[s]===1:s>=1&&l[s-1]!==F&&fw[j*S+s-1]===1;
if(!lf)continue;
const e=s+n;
const rt=j===k-1?bw[k*S+e]===1:e<L&&l[e]!==F&&bw[(j+1)*S+e+1]===1;
if(!rt)continue;
mk[s]++;mk[e]--;
}}
let r=0;
for(let c2=0;c2<L;c2++){
r+=mk[c2];
const f=r>0,e2=cE[c2]===1;
if(!f&&!e2)return false;
o[c2]=f&&e2?U:f?F:E;
}
return true;
}
function cP(l,c,cp){
WK+=2;if(!NV&&WK>WKL)throw B;
const L=l.length,k=c.length,S=L+1;
for(let i=0;i<L;i++){eb[i+1]=eb[i]+(l[i]===E?1:0);fb[i+1]=fb[i]+(l[i]===F?1:0);}
const nE=(a,b)=>eb[b]-eb[a]===0,nF=(a,b)=>fb[b]-fb[a]===0;
for(let i=0;i<=L;i++)cn[i]=nF(0,i)?1:0;
for(let j=1;j<=k;j++){
const n=c[j-1],b=j*S,p=(j-1)*S;
for(let i=0;i<=L;i++){
let v=0;
if(i>0&&l[i-1]!==F)v=cn[b+i-1];
const s=i-n;
if(s>=0&&nE(s,i)){if(j===1){if(cn[s]===1)v+=1;}else if(s>=1&&l[s-1]!==F)v+=cn[p+s-1];}
cn[b+i]=v>cp?cp+1:v;
}}
return cn[k*S+L];
}
function eP(l,c,o,cp){
const L=l.length,k=c.length,cur=new Int8Array(L).fill(E);
let st=false;
const rec=(j,ps)=>{
if(st)return;
if(j===k){
for(let i=ps;i<L;i++)if(l[i]===F)return;
o.push(Int8Array.from(cur));
if(++WK>WKL&&!NV)throw B;
if(o.length>=cp)st=true;
return;
}
const n=c[j];
let rem=0;
for(let t=j+1;t<k;t++)rem+=1+c[t];
for(let s=ps;s+n+rem<=L;s++){
if(s>ps&&l[s-1]===F)break;
let bd=false;
for(let i=s;i<s+n;i++)if(l[i]===E){bd=true;break;}
if(bd){if(l[s]===F)break;continue;}
for(let i=s;i<s+n;i++)cur[i]=F;
rec(j+1,s+n+1);
for(let i=s;i<s+n;i++)cur[i]=E;
if(st)return;
if(l[s]===F)break;
}
};
rec(0,0);
}
function vf(p,g){
const rb=new Int8Array(p.W),cb=new Int8Array(p.H);
NV++;
try{
for(let y=0;y<p.H;y++){
for(let x=0;x<p.W;x++)rb[x]=g[y*p.W+x];
if(!sL(rb,p.rows[y],cb))return false;
}
for(let x=0;x<p.W;x++){
for(let y=0;y<p.H;y++)cb[y]=g[y*p.W+x];
if(!sL(cb,p.cols[x],rb))return false;
}
return true;
}finally{NV--;}
}
function pg(p,g,a,b){
const{W,H,rows,cols}=p;
const rD=a?a.slice():new Uint8Array(H).fill(1);
const cD=b?b.slice():new Uint8Array(W).fill(1);
const rB=new Int8Array(W),rO=new Int8Array(W),cB=new Int8Array(H),cO=new Int8Array(H);
for(;;){
let m=false;
for(let y=0;y<H;y++){
if(!rD[y])continue;
rD[y]=0;
let u=0;
for(let x=0;x<W;x++){rB[x]=g[y*W+x];if(rB[x]===U)u++;}
if(!u)continue;
if(!sL(rB,rows[y],rO))return 'contradiction';
for(let x=0;x<W;x++)if(rO[x]!==rB[x]){g[y*W+x]=rO[x];cD[x]=1;m=true;}
}
for(let x=0;x<W;x++){
if(!cD[x])continue;
cD[x]=0;
let u=0;
for(let y=0;y<H;y++){cB[y]=g[y*W+x];if(cB[y]===U)u++;}
if(!u)continue;
if(!sL(cB,cols[x],cO))return 'contradiction';
for(let y=0;y<H;y++)if(cO[y]!==cB[y]){g[y*W+x]=cO[y];rD[y]=1;m=true;}
}
if(!m)break;
}
for(let i=0;i<g.length;i++)if(g[i]===U)return 'stuck';
return vf(p,g)?'solved':'contradiction';
}
function tr(p,g,cl,v){
const g2=g.slice();
g2[cl]=v;
const dr=new Uint8Array(p.H),dc=new Uint8Array(p.W);
dr[(cl/p.W)|0]=1;dc[cl%p.W]=1;
return{grid:g2,status:pg(p,g2,dr,dc)};
}
function pb(p,g,mx,dl){
let t=0;
for(;;){
let mv=false;
for(let cl=0;cl<g.length;cl++){
if(g[cl]!==U)continue;
if(WK>dl)return 'stuck';
if(t+2>mx)return 'stuck';
const a=tr(p,g,cl,F);t++;
if(a.status==='solved'){g.set(a.grid);return 'solved';}
const b=tr(p,g,cl,E);t++;
if(b.status==='solved'&&a.status==='contradiction'){g.set(b.grid);return 'solved';}
if(a.status==='contradiction'&&b.status==='contradiction')return 'contradiction';
if(a.status==='contradiction'){g.set(b.grid);mv=true;}
else if(b.status==='contradiction'){g.set(a.grid);mv=true;}
else{
let ch=false;
for(let i=0;i<g.length;i++)if(g[i]===U&&a.grid[i]!==U&&a.grid[i]===b.grid[i]){g[i]=a.grid[i];ch=true;}
if(ch){const s=pg(p,g);if(s!=='stuck')return s;mv=true;}
}
}
if(!mv)return 'stuck';
}
}
const lW=new Float64Array(72),lE=new Float64Array(72),pW=new Float64Array(72),pE=new Float64Array(72),lF=new Float64Array(36*72),lB=new Float64Array(36*72);
let BL=null,LASTBL=null,RM=null,CM=null;
function lM(w,c){
WK+=6;if(WK>WKL&&!NV)throw B;
const L=w.length,k=c.length,S=L+1;
const a=lW,e=lE,f=pW,h=pE,F=lF,B=lB;
for(let i=0;i<L;i++){const q=Math.min(1-1e-6,Math.max(1e-6,w[i]));a[i]=Math.log(q);e[i]=Math.log(1-q);}
f[0]=0;h[0]=0;
for(let i=0;i<L;i++){f[i+1]=f[i]+a[i];h[i+1]=h[i]+e[i];}
const N=-1e100;
const ad=(x,y)=>{if(x<=N/2)return y;if(y<=N/2)return x;const m=x>y?x:y;return m+Math.log(Math.exp(x-m)+Math.exp(y-m));};
for(let i=0;i<=L;i++)F[i]=h[i];
for(let j=1;j<=k;j++){
const n=c[j-1],b=j*S,p=(j-1)*S;
for(let i=0;i<=L;i++){
let v=N;
if(i>0)v=ad(v,F[b+i-1]+e[i-1]);
const s=i-n;
if(s>=0){
const bw=f[i]-f[s];
let lf;
if(j===1)lf=F[s];
else if(s>=1)lf=F[p+s-1]+e[s-1];
else lf=N;
if(lf>N/2)v=ad(v,lf+bw);
}
F[b+i]=v;
}}
for(let i=0;i<=L;i++)B[k*S+i]=h[L]-h[i];
for(let j=k-1;j>=0;j--){
const n=c[j],b=j*S,x=(j+1)*S;
for(let i=L;i>=0;i--){
let v=N;
if(i<L)v=ad(v,B[b+i+1]+e[i]);
const q=i+n;
if(q<=L){
const bw=f[q]-f[i];
let rt;
if(j===k-1)rt=B[k*S+q];
else if(q<L)rt=B[x+q+1]+e[q];
else rt=N;
if(rt>N/2)v=ad(v,rt+bw);
}
B[b+i]=v;
}}
const z=F[k*S+L];
const m=new Float64Array(L);
for(let cc=0;cc<L;cc++){
let lp=N;
for(let j=0;j<k;j++){
const n=c[j];
for(let s=Math.max(0,cc-n+1);s<=cc&&s+n<=L;s++){
const q=s+n;
const bw=f[q]-f[s];
let lf,rt;
if(j===0)lf=F[s];
else if(s>=1)lf=F[j*S+s-1]+e[s-1];
else continue;
if(j===k-1)rt=B[k*S+q];
else if(q<L)rt=B[(j+1)*S+q+1]+e[q];
else continue;
if(lf>N/2&&rt>N/2)lp=ad(lp,lf+rt+bw);
}}
m[cc]=lp<=N/2?0:Math.exp(lp-z);
}
return m;
}
function bB(p,sw,fx,warm,dm,sd){
const{W,H,rows,cols}=p;
let t=0;
for(const r of rows)for(const v of r)t+=v;
const d=t/(W*H);
const l0=Math.log(d/(1-d));
const dm2=dm===undefined?0.7:dm;
const sg=z=>1/(1+Math.exp(-Math.max(-30,Math.min(30,z))));
const rM=new Float64Array(W*H),cM=new Float64Array(W*H);
if(warm&&RM&&RM.length===W*H){rM.set(RM);cM.set(CM);}
else if(sd){for(let i=0;i<W*H;i++){const q=(((i*2654435761^sd*40503)>>>0)%200-100);rM[i]=q*0.0005;cM[i]=-q*0.0005;}}
const wR=new Float64Array(W),wC=new Float64Array(H);
const cv=(ix,ms)=>{
if(fx){if(fx[ix]===F)return 1-1e-6;if(fx[ix]===E)return 1e-6;}
return sg(l0+ms);
};
for(let s=0;s<sw;s++){
for(let y=0;y<H;y++){
for(let x=0;x<W;x++)wR[x]=cv(y*W+x,cM[y*W+x]);
const m=lM(wR,rows[y]);
for(let x=0;x<W;x++){
const mm=Math.min(1-1e-6,Math.max(1e-6,m[x]));
rM[y*W+x]=dm2*rM[y*W+x]+(1-dm2)*(Math.log(mm/(1-mm))-(l0+cM[y*W+x]));
}}
for(let x=0;x<W;x++){
for(let y=0;y<H;y++)wC[y]=cv(y*W+x,rM[y*W+x]);
const m=lM(wC,cols[x]);
for(let y=0;y<H;y++){
const mm=Math.min(1-1e-6,Math.max(1e-6,m[y]));
cM[y*W+x]=dm2*cM[y*W+x]+(1-dm2)*(Math.log(mm/(1-mm))-(l0+rM[y*W+x]));
}}
}
const bl=new Float64Array(W*H);
for(let i=0;i<W*H;i++)bl[i]=sg(l0+rM[i]+cM[i]);
RM=rM;CM=cM;
return bl;
}
function uN(g){let n=0;for(let i=0;i<g.length;i++)if(g[i]===U)n++;return n;}
function dc(p,g,th,dm,sd,w0){
for(let rd=0;rd<3;rd++){
const bl=bB(p,rd===0?SW:12,g,rd>0||w0,dm,rd===0?sd:0);
LASTBL=bl;
const cd=[];
for(let i=0;i<g.length;i++){
if(g[i]!==U)continue;
if(bl[i]>th)cd.push([1-bl[i],i,F]);
else if(bl[i]<1-th)cd.push([bl[i],i,E]);
}
if(!cd.length)return 'stuck';
cd.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
const u0=uN(g);
let i=0,bs=256,set=0;
while(i<cd.length){
let n=0;const batch=[];
for(let j=i;j<cd.length&&n<bs;j++){if(g[cd[j][1]]===U){batch.push(cd[j]);n++;}}
if(!batch.length)break;
const snap=g.slice();
for(const[,ix,v]of batch)g[ix]=v;
const st=pg(p,g);
if(st==='contradiction'){
g.set(snap);
if(batch.length===1){
const[,ix,v]=batch[0];
g[ix]=v===F?E:F;
const st2=pg(p,g);
if(st2==='contradiction'){g.set(snap);return 'contradiction';}
if(st2==='solved')return 'solved';
set++;i++;bs=32;
}else{bs=Math.max(1,bs>>1);}
}else{
if(st==='solved')return 'solved';
set+=batch.length;i+=batch.length;
if(bs<256)bs=Math.min(256,bs*2);
}
if(WK>WKL)return 'budget';
}
if(set<Math.max(10,u0*0.02))break;
}
return 'stuck';
}
let nd=0,nL=50000;
function pK(p,g){
const{W,H,rows,cols}=p;
const cd=[];
const rB=new Int8Array(W),cB=new Int8Array(H);
for(let y=0;y<H;y++){
let u=0;
for(let x=0;x<W;x++){rB[x]=g[y*W+x];if(rB[x]===U)u++;}
if(u)cd.push({r:true,i:y,u});
}
for(let x=0;x<W;x++){
let u=0;
for(let y=0;y<H;y++){cB[y]=g[y*W+x];if(cB[y]===U)u++;}
if(u)cd.push({r:false,i:x,u});
}
cd.sort((a,b)=>a.u-b.u);
let bs=null,bc=Infinity;
const cp=BL?8192:64;
const n=Math.min(cd.length,BL?16:8);
for(let i=0;i<n;i++){
const q=cd[i];
let l,cl;
if(q.r){l=rB;cl=rows[q.i];for(let x=0;x<W;x++)l[x]=g[q.i*W+x];}
else{l=cB;cl=cols[q.i];for(let y=0;y<H;y++)l[y]=g[y*W+q.i];}
const c=cP(l,cl,cp);
if(c<bc){bc=c;bs={r:q.r,i:q.i,c};if(c<=2)return bs;}
}
if(bs)return bs;
return cd.length?{r:cd[0].r,i:cd[0].i,c:99}:null;
}
function sr(p,g,d){
if(++nd>nL)return null;
let st=pg(p,g);
if(st==='contradiction')return null;
if(st==='solved')return g;
let b=pK(p,g);
if(!b)return null;
if(b.c>8&&d<=4&&!BL){
const pr=pb(p,g,1500,WKL);
if(pr==='solved')return g;
if(pr==='contradiction')return null;
st=pg(p,g);
if(st==='contradiction')return null;
if(st==='solved')return g;
b=pK(p,g);
if(!b)return null;
}
if(b.c>(BL?8192:64))return null;
const{W,H}=p;
const l=b.r?new Int8Array(W):new Int8Array(H);
const cl=b.r?p.rows[b.i]:p.cols[b.i];
if(b.r)for(let x=0;x<W;x++)l[x]=g[b.i*W+x];
else for(let y=0;y<H;y++)l[y]=g[y*W+b.i];
const ps=[];
eP(l,cl,ps,BL?8192:512);
if(BL){
const sc=ps.map(pl=>{
let s=0;
for(let i=0;i<pl.length;i++){
const bb=BL[b.r?b.i*p.W+i:i*p.W+b.i];
s+=pl[i]===F?Math.log(Math.max(1e-6,bb)):Math.log(Math.max(1e-6,1-bb));
}
return[s,pl];
});
sc.sort((a,b2)=>b2[0]-a[0]);
ps.length=0;
for(const[,pl]of sc)ps.push(pl);
}
for(const pl of ps){
const g2=g.slice();
if(b.r)for(let x=0;x<W;x++)g2[b.i*W+x]=pl[x];
else for(let y=0;y<H;y++)g2[y*W+b.i]=pl[y];
const r=sr(p,g2,d+1);
if(r)return r;
if(nd>nL)return null;
}
return null;
}
function sP(p){
const cl=p.W*p.H;
const pz=WK+(cl<=900?40000:cl<=2500?120000:160000);
const g=new Int8Array(cl);
WKL=Math.min(pz,WKG);
nd=0;
try{
let st=pg(p,g);
if(st==='solved')return g;
if(st==='contradiction')return g;
if(cl<=2500){
const pr=pb(p,g,3000,Math.min(pz,WK+40000));
if(pr==='solved')return g;
if(pr==='contradiction')return g;
}
const base=g.slice();
const AT=[[0.999,0.7,0,0],[0.9999,0.7,0,1],[0.999,0.7,1,0],[0.99,0.7,0,1],[0.999,0.5,2,0],[0.99999,0.7,0,1]];
for(let ai=0;ai<AT.length;ai++){
const[th,dm,sd,w0]=AT[ai];
if(WK>=pz)break;
WKL=Math.min(pz,WKG);
const gg=base.slice();
let dr;
try{dr=dc(p,gg,th,dm,sd,w0);}catch(e){if(e!==B)throw e;dr='budget';}
if(dr==='solved')return gg;
if(dr==='contradiction')continue;
if(dr==='budget')break;
let pr;
try{pr=pb(p,gg,2000,Math.min(pz,WK+(ai===0?25000:15000)));}catch(e){if(e!==B)throw e;break;}
if(pr==='solved')return gg;
if(pr==='contradiction')continue;
BL=LASTBL;
let r=null,cut=false;
WKL=Math.min(pz,WK+(cl<=900?15000:cl<=2500?25000:35000));
try{r=sr(p,gg,0);}catch(e){if(e!==B)throw e;cut=true;}
BL=null;
if(r)return r;
nd=0;
}
WKL=Math.min(pz,WKG);
let r=null;
try{r=sr(p,base,0);}catch(e){if(e!==B)throw e;}
if(r)return r;
}catch(e){if(e!==B)throw e;}
return g;
}
function rP(t){
const ls=t.trim().split('\n');
const[W,H]=ls[0].split(' ').map(Number);
const cl=l=>l.trim()==='0'?[]:l.trim().split(/\s+/).map(Number);
return{W,H,rows:ls.slice(1,1+H).map(cl),cols:ls.slice(1+H,1+H+W).map(cl)};
}
const I=process.env.MAKEFUN_INPUT_DIR??'/input';
const O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(I).sort()){
try{
const p=rP(readFileSync(join(I,id,'puzzle.txt'),'utf8'));
const gr=sP(p);
const rs=[];
for(let y=0;y<p.H;y++){
let s='';
for(let x=0;x<p.W;x++)s+=gr[y*p.W+x]===F?'#':'.';
rs.push(s);
}
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),rs.join('\n')+'\n');
}catch{
try{
const p=rP(readFileSync(join(I,id,'puzzle.txt'),'utf8'));
mkdirSync(join(O,id),{recursive:true});
writeFileSync(join(O,id,'solution.txt'),Array.from({length:p.H},()=>'.'.repeat(p.W)).join('\n')+'\n');
}catch{}
}
}
