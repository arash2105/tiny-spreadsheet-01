import{readFileSync as A,writeFileSync as W,mkdirSync as M,readdirSync as D}from"node:fs";
const V=process.env,I=V.MAKEFUN_INPUT_DIR||"/input",O=V.MAKEFUN_OUTPUT_DIR||"/output";
const q=c=>({e:c}),E=v=>!!v?.e,F=x=>isFinite(x)?x:q(n0),v0="#VALUE!",n0="#NUM!",d0="#DIV/0!";
const N2=v=>v===+v,B2=v=>v===!!v,S2=v=>v===v+"";
const x=/^([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/;
function N(v){if(N2(v)||E(v))return v;if(v==null)return 0;if(B2(v))return v?1:0;const m=x.exec(v.trim());return m?+m[1]/(m[2]?100:1):q(v0)}
function T(v){if(S2(v)||E(v))return v;if(v==null)return"";if(B2(v))return v?"TRUE":"FALSE";return""+ +v.toPrecision(15)}
function U(v){if(B2(v)||E(v))return v;if(v==null)return false;if(N2(v))return v!==0;return{true:1,false:0}[v.toLowerCase()]??q(v0)}
const K=v=>N2(v)?0:S2(v)?1:2;
const D2=v=>N2(v)?0:S2(v)?"":false;
function C(a,b){if(a==null)a=D2(b);if(b==null)b=D2(a);const y=K(a),z=K(b);if(y!==z)return y<z?-1:1;if(y===2)return+a-+b;if(y===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function L(A,v,o){let g=-1,i=0;for(const c of A){i++;if(c==null||E(c)||K(c)!==K(v))continue;const d=C(c,v);if(o===0){if(d===0)return i}else if(o===1?d<=0:d>=0)g=i;else return g}return g}
function G(s){if(s[0]=="'")return s.slice(1);if(s==="TRUE"||s==="FALSE")return s==="TRUE";return/^-?\d+(\.\d+)?$/.test(s)?+s:s}
const S="SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(" ");
const Y=/^\$?([A-Z])\$?(\d+)$/i;
const H=c=>c.charCodeAt(0)&31;
function P(s){let i=0;const w=()=>{while(s[i]==" ")i++};
function e(b){w();let l;if(s[i]==="-"||s[i]==="+"){i++;l=[7,s[i-1],e(6)]}else{l=j();w();while(s[i]==="%"){i++;l=[8,l];w()}}
for(;;){w();let o=s.substr(i,2),p;if(o==="<>"||o==="<="||o===">=")p=1;else{o=s[i];p="=<>".includes(o)?1:o==="&"?2:"+-".includes(o)?3:"*/".includes(o)?4:o==="^"?5:0}if(!p||p<b)break;i+=o.length;l=[6,o,l,e(p+1)]}return l}
function j(){const c=s[i],z=s.slice(i);
if(c==='"'){const m=/^"((?:""|[^"])*)"/.exec(z);i+=m[0].length;return[1,m[1].replace(/""/g,'"')]}
if(c>="0"&&c<="9"){const m=/^\d+(\.\d*)?/.exec(z);i+=m[0].length;return[0,+m[0]]}
if(/[a-z$]/i.test(c)){const m=/^[a-z$][a-z0-9$]*/i.exec(z),t=m[0];i+=t.length;const r=Y.exec(t);
if(r){const o=H(r[1]),u=+r[2];
if(s[i]===":"){const n2=/^[a-z$][a-z0-9$]*/i.exec(s.slice(i+1)),e=Y.exec(n2[0]);if(e){i+=1+n2[0].length;const a=H(e[1]),d=+e[2];return[4,Math.min(o,a),Math.min(u,d),Math.max(o,a),Math.max(u,d)]}}
return[3,o,u]}
const n2=t.toUpperCase();
if(s[i]==="("){i++;const y=[];w();if(s[i]!==")")for(;;){y.push(e(0));w();if(s[i]!==",")break;i++}if(s[i]===")")i++;return S.includes(n2)?[5,n2,y]:[9,"#NAME?"]}
return n2==="TRUE"?[2,true]:n2==="FALSE"?[2,false]:[9,"#NAME?"]}
if(c==="("){i++;const r=e(0);w();if(s[i]===")")i++;return r}
return[9,"#VALUE!"]}
return e(0)}
function R(n,o){if(!n)return;const t=n[0];if(t===3)return void o.push(n[1]+","+n[2]);if(t===4){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(c+","+r);return}for(const a of t===5?n[2]:t===6?[n[2],n[3]]:t===7?[n[2]]:t===8?[n[1]]:[])R(a,o)}
const Z=v=>v==null?"0":E(v)?v.e:B2(v)?v?"TRUE":"FALSE":N2(v)?v+"":'"'+v+'"';
function u(id,txt){const a={},t={},o=[];for(const l of txt.split("\n")){if(!l)continue;const[r,w=""]=l.split("\t"),m=Y.exec(r);if(!m)continue;const c=H(m[1]),k=c+","+m[2];a[k]=w;if(w[0]==="="){t[k]=P(w.slice(1));o.push([c,+m[2],r])}}
const j={};for(const k in t){const e=[];R(t[k],e);j[k]=e.filter(x=>x in t)}
for(const k in j){const s=[...j[k]],p={};for(let i=0;i<s.length;i++){const x=s[i];if(x===k){j[k].c=1;break}if(!p[x]){p[x]=1;s.push(...j[x])}}}
const m={};function v(c,r){const k=c+","+r;return m[k]??=(k in t?j[k].c?q("#CIRC!"):n(t[k]):k in a?G(a[k]):null)}
function n(x){if(x[0]<3)return x[1];switch(x[0]){case 3:return v(x[1],x[2]);case 4:return q(v0);case 9:return q(x[1]);case 8:{const y=N(n(x[1]));return E(y)?y:y/100}case 7:{if(x[1]==="+")return n(x[2]);const y=N(n(x[2]));return E(y)?y:-y||0}case 6:{const o=x[1],y=n(x[2]);if(E(y))return y;if(o==="&"){const w=n(x[3]);if(E(w))return w;return T(y)+T(w)}if("+-*/".includes(o)){const z=N(y);if(E(z))return z;const w=n(x[3]);if(E(w))return w;const A2=N(w);if(E(A2))return A2;const r={"+":z+A2,"-":z-A2,"*":z*A2,"/":A2?z/A2:q(d0)}[o];return E(r)?r:F(r)}if(o==="^"){const z=N(y);if(E(z))return z;const w=n(x[3]);if(E(w))return w;const A2=N(w);if(E(A2))return A2;if(z===0&&A2<=0)return q(A2?d0:n0);const p=Math.pow(z,A2);return isFinite(p)?p:q(n0)}const w=n(x[3]);if(E(w))return w;const A2=C(y,w);return{"=":A2===0,"<>":A2!==0,"<":A2<0,">":A2>0,"<=":A2<=0,">=":A2>=0}[o]}case 5:return f(x[1],x[2])}}
function s(a){if(a[0]===3)return[v(a[1],a[2])];if(a[0]!==4)return null;const o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(v(c,r));return o}
const h=t2=>t2[0]===3?[1,1]:[t2[4]-t2[2]+1,t2[3]-t2[1]+1];
function f(g,y){const z=y.length,B3=Date.UTC(1899,11,30);const W2=j=>{const v=N(n(y[j]));return E(v)?v:Math.trunc(v)};
const R2="IF23VLOOKUP34INDEX23MATCH23LEFT12RIGHT12LEN11DATE33YEAR11MONTH11DAY11";const p=R2.indexOf(g);if(~p&&(z<+R2[p+g.length]||z>+R2[p+g.length+1]))return q(v0);
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(g)){const o=[];for(const a of y){const c=s(a);if(c)for(const v2 of c){if(E(v2))return v2;if(N2(v2))o.push(v2)}else{const v2=N(n(a));if(E(v2))return v2;o.push(v2)}}
if(g==="SUM"||g==="AVERAGE"){let t=0;for(const x of o)t+=x;if(g==="SUM")return F(t);return o.length?F(t/o.length):q(d0)}
if(!o.length)return 0;return Math[g==="MIN"?"min":"max"](...o)}
if(g==="COUNT"){let c=0;for(const a of y){const w=s(a);if(w){for(const v2 of w)if(N2(v2))c++}else{const v2=n(a);if(E(v2)||v2==null)continue;if(N2(v2)||B2(v2))c++;else if(!E(N(v2)))c++}}return c}
if(g==="IF"){const c=U(n(y[0]));if(E(c))return c;return c?n(y[1]):z===3?n(y[2]):false}
if(g==="VLOOKUP"){const e=n(y[0]);if(E(e))return e;if(e==null)return q("#N/A");const a=y[1];if(a[0]!==3&&a[0]!==4)return q(v0);const[h2,w2]=h(a);const p=W2(2);if(E(p))return p;const r=z===4?U(n(y[3])):true;if(E(r))return r;if(p<1||p>w2)return q(p<1?v0:"#REF!");const k=L(s([4,a[1],a[2],a[1],a[2]+h2-1]),e,r?1:0);if(k<0)return q("#N/A");return v(a[1]+p-1,a[2]+k-1)}
if(g==="INDEX"){const a=y[0];if(a[0]!==3&&a[0]!==4)return q(v0);const[h2,w2]=h(a);const c=W2(1);if(E(c))return c;const p=z===2?(h2===1&&w2>1?1:c):c,o2=z===2?(h2===1&&w2>1?c:1):W2(2);if(E(o2))return o2;if(p<1||o2<1||p>h2||o2>w2)return q(p<1||o2<1?v0:"#REF!");return v(a[1]+o2-1,a[2]+p-1)}
if(g==="MATCH"){const e=n(y[0]);if(E(e))return e;if(e==null)return q("#N/A");const a=y[1];if(a[0]!==3&&a[0]!==4)return q(v0);const b=z===3?W2(2):1;if(E(b))return b;const t=Math.sign(b);const[h2,w2]=h(a);if(h2>1&&w2>1)return q("#N/A");const k=L(s(a),e,t);return k<0?q("#N/A"):k}
if(g==="CONCAT"){let t="";for(const a of y){const w=s(a)||[n(a)];for(const v2 of w){if(E(v2))return v2;t+=T(v2)}}return t}
if(g==="LEFT"||g==="RIGHT"){const e=T(n(y[0]));if(E(e))return e;let c=1;if(z===2){const b=W2(1);if(E(b))return b;c=b}if(c<0)return q(v0);return g==="LEFT"?e.slice(0,c):c?e.slice(-c):""}
if(g==="LEN"){const e=T(n(y[0]));return E(e)?e:e.length}
if(g==="DATE"){const a=[];for(let j=0;j<3;j++){const b=W2(j);if(E(b))return b;a.push(b)}let[e2,m2,d2]=a;if(e2<1900||e2>9999)return q(n0);e2+=Math.floor((m2-1)/12);m2=((m2-1)%12+12)%12+1;const s2=(Date.UTC(e2,m2-1,d2)-B3)/864e5;return s2<61||s2>2958465?q(n0):s2}
const b=N(n(y[0]));if(E(b))return b;const s2=Math.floor(b);if(s2<61||s2>2958465)return q(n0);const d2=new Date(B3+s2*864e5);return g==="YEAR"?d2.getUTCFullYear():g==="MONTH"?d2.getUTCMonth()+1:d2.getUTCDate()}
let o2="";for(const[c,r2,f2]of o)o2+=f2+"\t"+Z(v(c,r2))+"\n";M(O+"/"+id,{recursive:!0});W(O+"/"+id+"/values.txt",o2)}
for(const id of D(I).sort()){try{u(id,A(I+"/"+id+"/workbook.txt","utf8"))}catch{}}
