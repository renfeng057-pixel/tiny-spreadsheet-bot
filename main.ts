import f from'fs';
let{MAKEFUN_INPUT_DIR:D='/input',MAKEFUN_OUTPUT_DIR:U='/output'}=process.env,{min:mn,abs:ab,trunc:tr,floor:fl,sign:sg}=Math,
E=i=>{throw{e:'#'+'DIV/0!,VALUE!,REF!,NAME?,N/A,NUM!,CIRC!'.split(',')[i]}},W=x=>isFinite(x)?x:E(5),
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i,P=s=>[s.charCodeAt(0)-64,+s.slice(1)],
TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g,
N=(v,m)=>v===+v?v:v===null?0:v===!!v?+v:(m=NR.exec(v))?+m[1]/(m[2]?100:1):E(1),
S=v=>v?.big?v:v===null?'':v===+v?+v.toPrecision(15)+'':v?'TRUE':'FALSE',
B=(v,u)=>v===!!v?v:v===null?!1:v===+v?!!v:(u=v.toUpperCase())=='TRUE'||(u=='FALSE'?!1:E(1)),
K=v=>v===+v?0:v?.big?1:2,
C=(a,b)=>(a??=[0,'',!1][K(b)],b??=[0,'',!1][K(a)],K(a)-K(b)||(a?.big?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:+(a>b):+a<+b?-1:+(+a>+b))),
J=(a,b,c,o,x,y)=>a=='&'?S(b())+S(c()):'=<>'.includes(a[0])?a.includes((o=C(b(),c()))<0?'<':o>0?'>':'='):(x=N(b()),y=N(c()),a=='+'?W(x+y):a=='-'?W(x-y):a=='*'?W(x*y):a=='/'?y?W(x/y):E(0):!x&&y<=0?E(y?0:5):W(x**y)),
G=text=>{
let M=[],fs=[],A=(s,qs,ts=[...s.matchAll(TR)],i=0,o=v=>ts[i]?.[5]==v,
u=()=>{let t=ts[i++],a,b,x,y,q,w;if(t[1])return()=>+t[1];if(t[2])return a=t[2].slice(1,-1).replace(/""/g,'"'),()=>a;if(t[3])return[a,q]=t[3].replace(/\$/g,'').split(':'),[x,y]=P(a),[a,b]=q?P(q):[x,y],q=[mn(x,a),mn(y,b),ab(x-a)+1,ab(y-b)+1,!q],qs.push(q),w=()=>q[4]?V(q[0],q[1]):E(1),w.q=q,w;if(w=t[4]?.toUpperCase()){if(!o('('))return w=='TRUE'||w=='FALSE'?()=>w>'G':()=>E(3);for(i++,a=[];!o(')');o(',')&&i++)a.push(e());return i++,()=>(q=F[w])?a.length<q[0]||a.length>q[1]?E(1):q[2](a):E(3)}return a=e(),i++,a},
g=(d,z)=>o('-')||o('+')?(d=ts[i++][5],z=g(),d=='+'?()=>z():()=>-N(z())||0):u(),
p=a=>{for(a=g();o('%');i++){let z=a;a=()=>N(z())/100}return a},
e=(k=0,a=k>4?p():e(k+1))=>{for(;'=<> & +- */ ^'.split(' ')[k]?.includes(ts[i]?.[5]?.[0]);){let d=ts[i++][5],r=e(k+1),l=a;a=()=>J(d,l,r)}return a})=>e();
for(let l of text.split(/\r?\n/))if(l){let t=l.indexOf('\t'),r=l.slice(0,t),s=l.slice(t+1),[c,y]=P(r),q=[];M[y*32+c]=s[0]=='='?(t={r,c,y,q,f:A(s.slice(1),q)},fs.push(t),t):{k:1,v:s[0]=="'"?s.slice(1):s=='TRUE'||(s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s)}}
for(let x of fs)x.d=fs.filter(g=>x.q.some(([a,b,w,h])=>g.c>=a&&g.c<a+w&&g.y>=b&&g.y<b+h));
let R=(u,t,s=new Set())=>u.d.some(w=>w==t||(!s.has(w)&&s.add(w)&&R(w,t,s)));
for(let x of fs)x.o=R(x,x);
let V=(c,y,s,x=M[y*32+c])=>{if(!x)return null;if(!x.k){try{x.v=x.o?E(6):x.f()??0}catch(e){x.v=e;x.e=1}x.k=1}if(x.e&&!s)throw x.v;return x.v},
Z=([a,b,w,h],s)=>Array.from({length:w*h},(_,i)=>V(a+i%w,b+(i/w|0),!s)),
X=a=>a.flatMap(x=>x.q?Z(x.q,1).filter(v=>v===+v):N(x())),
O=(v,l,t,f=-1)=>{for(let k=0;k<l.length;k++){let x=l[k];if(typeof x!=typeof v)continue;let o=C(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f<0?E(4):f},
I=a=>tr(N(a())),L=a=>{let v=a[0]();return v===null&&E(4),a[1].q||E(1),[v,...a[1].q]},
sd=(a,d,t=S(a[0]()),n=a[1]?I(a[1]):1)=>n<0?E(1):d?t.slice(0,n):n?t.slice(-n):'',
pt=(a,i,n=fl(N(a[0]()))) =>n>=61&&n<=2958465?+new Date((n-25569)*864e5).toISOString().split(/\D/)[i]:E(5),
sm=x=>W(x.reduce((s,y)=>s+y,0)),ex=(a,h,x=X(a))=>x.reduce((m,y)=>(h?y>m:y<m)?y:m,x[0]??0),
F={__proto__:null,
SUM:[0,9e9,a=>sm(X(a))],AVERAGE:[0,9e9,(a,x=X(a))=>x.length?sm(x)/x.length:E(0)],MIN:[0,9e9,a=>ex(a)],MAX:[0,9e9,a=>ex(a,1)],
COUNT:[0,9e9,(a,n=0)=>(a.map(x=>{if(x.q)for(let v of Z(x.q))n+=v===+v;else try{let v=x();v!==null&&(N(v),n++)}catch{}}),n)],
IF:[2,3,a=>B(a[0]())?a[1]():a[2]?a[2]():!1],
VLOOKUP:[3,4,a=>{let[v,x,y,w,h]=L(a),c=I(a[2]),p=a[3]?B(a[3]()):1;return c<1?E(1):c>w?E(2):V(x+c-1,y+O(v,Z([x,y,1,h]),p?1:0))}],
INDEX:[2,3,a=>{let[x,y,w,h]=a[0].q||E(1),r=I(a[1]),[u,c]=a[2]?[r,I(a[2])]:h==1&&w>1?[1,r]:[r,1];return u<1||c<1?E(1):u>h||c>w?E(2):V(x+c-1,y+u-1)}],
MATCH:[2,3,a=>{let[v,,,w,h]=L(a),t=a[2]?sg(I(a[2])):1;return h>1&&w>1?E(4):O(v,Z(a[1].q),t)+1}],
CONCAT:[0,9e9,a=>a.flatMap(x=>x.q?Z(x.q,1):x()).map(S).join('')],
LEFT:[1,2,a=>sd(a,1)],RIGHT:[1,2,sd],LEN:[1,1,a=>S(a[0]()).length],
DATE:[3,3,a=>{let[y,m,d]=a.map(I),s=Date.UTC(y,m-1,d)/864e5+25569;return y>=1900&&y<=9999&&s>=61&&s<=2958465?s:E(5)}],
YEAR:[1,1,a=>pt(a,0)],MONTH:[1,1,a=>pt(a,1)],DAY:[1,1,a=>pt(a,2)]};
return fs.map(({r,c,y,v})=>`${r}\t${(v=V(c,y,1))?.e??(v===!!v?v?'TRUE':'FALSE':v?.big?JSON.stringify(v):v)}\n`).join('')};
for(let d of f.readdirSync(D)){let o=U+'/'+d;f.mkdirSync(o,{recursive:!0});f.writeFileSync(o+'/values.txt',G(f.readFileSync(D+'/'+d+'/workbook.txt','utf8')))}
