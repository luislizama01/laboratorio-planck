const K=0.04799243073366221*1000; // h/k_B, GHz and mK
function logistic(x){const q=Math.exp(-x);return q/(1+q)}
function geometric(x,rng){return Math.floor(-Math.log1p(-rng())/x)}
function generator(seed){let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296}}
function bitsDraw(x,j,rng){let n=0,entries=[];for(let k=0;k<j;k++){const w=2**k,b=Number(rng()<logistic(w*x));entries.push(b);n+=w*b}return {n,entries}}
function minJ(x,e){return Math.max(0,Math.ceil(Math.log2(Math.log(1/e)/x)))}
function interval(k,n){const z=1.95996398454,p=k/n,d=1+z*z/n,center=(p+z*z/(2*n))/d,rad=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;return [center-rad,center+rad]}
function diffCI(a,b,n){const p=a/n,q=b/n,[l,u]=interval(a,n),[v,w]=interval(b,n);return [p-q-Math.hypot(p-l,w-q),p-q+Math.hypot(u-p,q-v)]}
