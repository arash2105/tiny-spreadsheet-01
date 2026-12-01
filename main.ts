import{readFileSync as A,writeFileSync as W,mkdirSync as M,readdirSync as D}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const q=c=>({e:c}),E=v=>typeof v=="object"&&v!==null,F=x=>isFinite(x)?x:q("#NUM!");
const x=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function N(v){if(typeof v=="number"||E(v))return v;if(v===null)return 0;if(typeof v=="boolean")return v?1:0;const m=x.exec(v);return m?m[2]=="%"?+m[1]/100:+m[1]:q("#VALUE!")}
function T(v){if(typeof v=="string"||E(v))return v;if(v===null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";return String(Number(v.toPrecision(15)))}
function U(v){if(typeof v=="boolean"||E(v))return v;if(v===null)return false;if(typeof v=="number")return v!==0;const s=v.toLowerCase();return s=="true"?true:s=="false"?false:q("#VALUE!")}
const K=v=>typeof v=="number"?0:typeof v=="string"?1:2;
function C(a,b){if(a===null)a=typeof b=="number"?0:typeof b=="string"?"":false;if(b===null)b=typeof a=="number"?0:typeof a=="string"?"":false;const y=K(a),z=K(b);if(y!==z)return y<z?-1:1;if(y===2)return(a?1:0)-(b?1:0);if(y===1){const g=a.toLowerCase(),h=b.toLowerCase();return g<h?-1:g>h?1:0}return a<b?-1:a>b?1:0}
function L(A,v,o){const r=K(v);let g=-1;for(let i=0;i<A.length;i++){const c=A[i];if(c===null||E(c)||K(c)!==r)continue;const d=C(c,v);if(o===0){if(d===0)return i+1}else if(o===1){if(d<=0)g=i+1;else return g}else{if(d>=0)g=i+1;else return g}}return g}
function G(s){if(s[0]=="'")return s.slice(1);if(s=="TRUE")return true;if(s=="FALSE")return false;if(/^-?\d+(\.\d+)?$/.test(s))return+s;return s}
const S=new Set("SUM AVERAGE MIN MAX COUNT IF VLOOKUP INDEX MATCH CONCAT LEFT RIGHT LEN DATE YEAR MONTH DAY".split(" "));
const Y=/^\$?([A-Za-z])\$?(\d+)$/;
function P(s){let i=0;const w=()=>{while(s[i]===" ")i++};
function a(){let l=b();for(;;){w();let o;const t=s.substr(i,2);if(t==="<>"||t==="<="||t===">=")o=t,i+=2;else if("=<>".includes(s[i]))o=s[i++];else break;l=[6,o,l,b()]}return l}
function b(){let l=c();w();while(s[i]==="&"){i++;l=[6,"&",l,c()];w()}return l}
function c(){let l=d();w();while(s[i]==="+"||s[i]==="-"){const o=s[i++];l=[6,o,l,d()];w()}return l}
function d(){let l=f();w();while(s[i]==="*"||s[i]==="/"){const o=s[i++];l=[6,o,l,f()];w()}return l}
function f(){let l=g();w();while(s[i]==="^"){i++;l=[6,"^",l,g()];w()}return l}
function g(){w();if(s[i]==="-"){i++;return[7,"-",g()]}if(s[i]==="+"){i++;return[7,"+",g()]}return h()}
function h(){let p=j();w();while(s[i]==="%"){i++;p=[8,p];w()}return p}
function j(){w();const c=s[i];
if(c==='"'){i++;let r="";while(i<s.length){if(s[i]==='"'){if(s[i+1]==='"'){r+='"';i+=2}else{i++;break}}else r+=s[i++]}return[1,r]}
if(c>="0"&&c<="9"){let k=i;while(k<s.length&&(s[k]==="."||(s[k]>="0"&&s[k]<="9")))k++;const v=+s.slice(i,k);i=k;return[0,v]}
if(/[A-Za-z$]/.test(c)){let k=i;while(k<s.length&&/[A-Za-z0-9$]/.test(s[k]))k++;const t=s.slice(i,k),m=Y.exec(t);
if(m){const o=m[1].toUpperCase().charCodeAt(0)-64,r=+m[2];
if(s[k]===":"){let n=k+1;while(n<s.length&&/[A-Za-z0-9$]/.test(s[n]))n++;const e=Y.exec(s.slice(k+1,n));if(e){i=n;const u=e[1].toUpperCase().charCodeAt(0)-64,z=+e[2];return[4,Math.min(o,u),Math.min(r,z),Math.max(o,u),Math.max(r,z)]}}
i=k;return[3,o,r]}
if(s[k]==="("){i=k+1;const y=[];w();if(s[i]!==")")for(;;){y.push(a());w();if(s[i]===","){i++;continue}else break}if(s[i]===")")i++;const n2=t.toUpperCase();return S.has(n2)?[5,n2,y]:[9,"#NAME?"]}
i=k;const u=t.toUpperCase();if(u==="TRUE")return[2,true];if(u==="FALSE")return[2,false];return[9,"#NAME?"]}
if(c==="("){i++;const e=a();w();if(s[i]===")")i++;return e}
return[9,"#VALUE!"]}
return a()}
function R(n,o){if(!n)return;const t=n[0];if(t===3)o.push(n[1]+","+n[2]);else if(t===4){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(c+","+r)}else if(t===5)for(const a of n[2])R(a,o);else if(t===6){R(n[2],o);R(n[3],o)}else if(t===7)R(n[2],o);else if(t===8)R(n[1],o)}
const Z=v=>v===null?"0":E(v)?v.e:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="number"?String(v):JSON.stringify(v);
function u(id,txt){const a={},t={},o=[];for(const l of txt.split("\n")){if(!l)continue;const b=l.indexOf("\t"),r=l.slice(0,b),w=l.slice(b+1),m=Y.exec(r);if(!m)continue;const k=(m[1].toUpperCase().charCodeAt(0)-64)+","+ +m[2];a[k]=w;if(w[0]==="="){t[k]=P(w.slice(1));o.push([k,r])}}
const j={};for(const k in t){const e=[];R(t[k],e);j[k]=[...new Set(e)].filter(x=>x in t)}
const d={};for(const k in j){const s=[...j[k]],p={};while(s.length){const x=s.pop();if(x===k){d[k]=true;break}if(p[x])continue;p[x]=1;s.push(...j[x])}}
const m={};function v(c,r){const k=c+","+r;if(k in m)return m[k];let z;if(k in t)z=d[k]?q("#CIRC!"):n(t[k]);else z=k in a?G(a[k]):null;return m[k]=z}
function n(x){switch(x[0]){case 0:case 1:case 2:return x[1];case 3:return v(x[1],x[2]);case 4:return q("#VALUE!");case 9:return q(x[1]);case 8:{const y=N(n(x[1]));return E(y)?y:y/100}case 7:{if(x[1]==="+")return n(x[2]);const y=N(n(x[2]));return E(y)?y:y===0?0:-y}case 6:{const o=x[1],y=n(x[2]);if(E(y))return y;if(o==="&"){const z=T(y),w=n(x[3]);if(E(w))return w;return z+T(w)}if(o==="+"||o==="-"||o==="*"||o==="/"||o==="^"){const z=N(y);if(E(z))return z;const w=n(x[3]);if(E(w))return w;const A2=N(w);if(E(A2))return A2;if(o==="+")return F(z+A2);if(o==="-")return F(z-A2);if(o==="*")return F(z*A2);if(o==="/")return A2===0?q("#DIV/0!"):F(z/A2);if(z===0&&A2===0)return q("#NUM!");if(z===0&&A2<0)return q("#DIV/0!");const p=Math.pow(z,A2);return isFinite(p)?p:q("#NUM!")}const w=n(x[3]);if(E(w))return w;const A2=C(y,w);return o==="="?A2===0:o==="<>"?A2!==0:o==="<"?A2<0:o===">"?A2>0:o==="<="?A2<=0:A2>=0}case 5:return f(x[1],x[2])}}
function s(a){if(a[0]===3)return[v(a[1],a[2])];if(a[0]===4){const o=[];for(let r=a[2];r<=a[4];r++)for(let c=a[1];c<=a[3];c++)o.push(v(c,r));return o}return null}
const h=t2=>t2[0]===3?[1,1]:[t2[4]-t2[2]+1,t2[3]-t2[1]+1];
function f(g,y){const z=y.length;
if(g==="SUM"||g==="AVERAGE"||g==="MIN"||g==="MAX"){const o=[];for(const a of y){const c=s(a);if(c){for(const v2 of c){if(E(v2))return v2;if(typeof v2=="number")o.push(v2)}}else{const v2=N(n(a));if(E(v2))return v2;o.push(v2)}}
if(g==="SUM"){let t=0;for(const x of o)t+=x;return F(t)}
if(g==="AVERAGE"){if(!o.length)return q("#DIV/0!");let t=0;for(const x of o)t+=x;return F(t/o.length)}
if(!o.length)return 0;return g==="MIN"?Math.min(...o):Math.max(...o)}
if(g==="COUNT"){let c=0;for(const a of y){const w=s(a);if(w){for(const v2 of w)if(typeof v2=="number")c++}else{const v2=n(a);if(E(v2)||v2===null)continue;if(typeof v2=="number"||typeof v2=="boolean")c++;else if(!E(N(v2)))c++}}return c}
if(g==="IF"){if(z<2||z>3)return q("#VALUE!");const c=U(n(y[0]));if(E(c))return c;if(c)return n(y[1]);return z===3?n(y[2]):false}
if(g==="VLOOKUP"){if(z<3||z>4)return q("#VALUE!");const e=n(y[0]);if(E(e))return e;if(e===null)return q("#N/A");const a=y[1];if(a[0]!==3&&a[0]!==4)return q("#VALUE!");const[h2,w2]=h(a);const c=N(n(y[2]));if(E(c))return c;const p=Math.trunc(c);let r=true;if(z===4){const b=U(n(y[3]));if(E(b))return b;r=b}if(p<1)return q("#VALUE!");if(p>w2)return q("#REF!");const d=[];for(let o2=0;o2<h2;o2++)d.push(v(a[1],a[2]+o2));const k=L(d,e,r?1:0);if(k<0)return q("#N/A");return v(a[1]+p-1,a[2]+k-1)}
if(g==="INDEX"){if(z<2||z>3)return q("#VALUE!");const a=y[0];if(a[0]!==3&&a[0]!==4)return q("#VALUE!");const[h2,w2]=h(a);const c=N(n(y[1]));if(E(c))return c;let p,o2;if(z===2){if(h2===1&&w2>1){o2=Math.trunc(c);p=1}else{p=Math.trunc(c);o2=1}}else{p=Math.trunc(c);const b=N(n(y[2]));if(E(b))return b;o2=Math.trunc(b)}if(p<1||o2<1)return q("#VALUE!");if(p>h2||o2>w2)return q("#REF!");return v(a[1]+o2-1,a[2]+p-1)}
if(g==="MATCH"){if(z<2||z>3)return q("#VALUE!");const e=n(y[0]);if(E(e))return e;if(e===null)return q("#N/A");const a=y[1];if(a[0]!==3&&a[0]!==4)return q("#VALUE!");let t=1;if(z===3){const b=N(n(y[2]));if(E(b))return b;t=Math.sign(Math.trunc(b))}const[h2,w2]=h(a);if(h2>1&&w2>1)return q("#N/A");const k=L(s(a),e,t);return k<0?q("#N/A"):k}
if(g==="CONCAT"){let t="";for(const a of y){const w=s(a)||[n(a)];for(const v2 of w){if(E(v2))return v2;t+=T(v2)}}return t}
if(g==="LEFT"||g==="RIGHT"){if(z<1||z>2)return q("#VALUE!");const e=T(n(y[0]));if(E(e))return e;let c=1;if(z===2){const b=N(n(y[1]));if(E(b))return b;c=Math.trunc(b)}if(c<0)return q("#VALUE!");if(c>=e.length)return e;return g==="LEFT"?e.slice(0,c):e.slice(e.length-c)}
if(g==="LEN"){if(z!==1)return q("#VALUE!");const e=T(n(y[0]));return E(e)?e:e.length}
if(g==="DATE"){if(z!==3)return q("#VALUE!");const a=[];for(let j=0;j<3;j++){const b=N(n(y[j]));if(E(b))return b;a.push(Math.trunc(b))}let[e2,m2,d2]=a;if(e2<1900||e2>9999)return q("#NUM!");e2+=Math.floor((m2-1)/12);m2=((m2-1)%12+12)%12+1;const s2=Math.round((Date.UTC(e2,m2-1,1)-Date.UTC(1899,11,30))/864e5)+d2-1;return s2<61||s2>2958465?q("#NUM!"):s2}
if(z!==1)return q("#VALUE!");const b=N(n(y[0]));if(E(b))return b;const s2=Math.floor(b);if(s2<61||s2>2958465)return q("#NUM!");const d2=new Date(Date.UTC(1899,11,30)+s2*864e5);return g==="YEAR"?d2.getUTCFullYear():g==="MONTH"?d2.getUTCMonth()+1:d2.getUTCDate()}
let o2="";for(const[k,r]of o)o2+=r+"\t"+Z(v(+k.slice(0,k.indexOf(",")),+k.slice(k.indexOf(",")+1)))+"\n";M(O+"/"+id,{recursive:true});W(O+"/"+id+"/values.txt",o2)}
let l=[];try{l=D(I).sort()}catch{}for(const id of l){try{u(id,A(I+"/"+id+"/workbook.txt","utf8"))}catch{}}
