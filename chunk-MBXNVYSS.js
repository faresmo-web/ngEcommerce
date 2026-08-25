import{$a as kn,$b as Vn,A as Ho,Ab as oi,B as At,Ba as En,Bb as In,C as Ue,Ca as Mn,Cb as On,D as Te,Da as S,Db as Ko,E as ie,Ea as h,Eb as Qo,F as b,Fa as g,G as l,Ga as P,H as xn,Ha as An,I as tt,Ia as Tn,J as ue,Ja as fe,Jb as Jo,K as he,M,Ma as ot,N as Q,Na as rt,Nb as er,O as we,Oa as Oe,P as ne,Pa as A,Q as R,Ra as _,S as V,Sa as ii,Sb as Rt,T as jo,Ta as me,U as Uo,Ua as qo,Ub as Ee,V as pe,Va as Ce,Vb as ri,W as Re,Wa as N,Wb as si,X as J,Xa as B,Xb as ai,Y as xe,Ya as $o,Yb as ee,Z as L,Za as Zo,Zb as li,_ as k,_a as Rn,_b as Pn,a as u,aa as Go,ab as se,ac as H,b as w,bb as q,bc as Nn,c as _n,ca as Se,cb as Pe,cc as kt,d as be,da as p,db as st,dc as Ft,e as ei,ea as ke,eb as c,ec as at,f as y,fa as De,fb as ni,fc as di,g as vn,ga as W,gc as lt,h as No,ha as Fe,hc as ve,i as Bo,ia as Ie,ib as ae,ic as ci,j as Lo,ja as z,k as Qe,l as Je,la as it,lc as tr,m as zo,ma as Sn,mc as ir,n as ti,na as Dn,nc as nr,o as K,oa as x,ob as Yo,oc as or,p as yn,pa as oe,pb as U,pc as dt,q as bn,qa as C,qb as F,qc as It,ra as Wo,s as et,sa as $,sb as ge,ta as re,tb as T,tc as Bn,ub as Tt,v as Cn,va as nt,vb as Xo,w as wn,wa as Z,wb as _e,wc as ui,x as je,xa as D,xb as Ge,xc as hi,ya as E,z as Mt,zb as Fn}from"./chunk-NHG56TZO.js";var rr=Symbol("");function sr(i){return new Proxy(i,{has(t,e){return!!this.get(t,e,void 0)},get(t,e){let n=F(t);return!na(n)||!(e in n)?(Re(t[e])&&t[e][rr]&&delete t[e],t[e]):(Re(t[e])||(Object.defineProperty(t,e,{value:U(()=>t()[e]),configurable:!0}),t[e][rr]=!0),sr(t[e]))}})}var ia=[WeakSet,WeakMap,Promise,Date,Error,RegExp,ArrayBuffer,DataView,Function];function na(i){if(i===null||typeof i!="object"||oa(i))return!1;let t=Object.getPrototypeOf(i);if(t===Object.prototype)return!0;for(;t&&t!==Object.prototype;){if(ia.includes(t.constructor))return!1;t=Object.getPrototypeOf(t)}return t===Object.prototype}function oa(i){return typeof i?.[Symbol.iterator]=="function"}function ar(i,t){let e=[],n=t?.injector??l(M),o=(r,s)=>{if(sa(r)){let a=ra(),d=s?.injector??a??n,f=pe(()=>{let m=r();F(()=>i(m))},{injector:d});return e.push(f),d.get(we).onDestroy(()=>{let m=e.indexOf(f);m!==-1&&e.splice(m,1)}),f}else return i(r),{destroy:()=>{}}};return o.destroy=()=>e.forEach(r=>r.destroy()),o}function ra(){try{return l(M)}catch{return}}function sa(i){return typeof i=="function"}var aa=new WeakMap,le=Symbol("");function X(i,...t){let e=F(()=>lr(i)),n=t.reduce((s,a)=>u(u({},s),typeof a=="function"?a(s):a),e),o=i[le],r=Reflect.ownKeys(i[le]);for(let s of Reflect.ownKeys(n))if(r.includes(s)){let a=s;e[a]!==n[a]&&o[a].set(n[a])}da(i)}function lr(i){let t=i[le];return Reflect.ownKeys(i[le]).reduce((e,n)=>{let o=t[n]();return w(u({},e),{[n]:o})},{})}function la(i){return aa.get(i[le])||[]}function da(i){let t=la(i);for(let e of t){let n=F(()=>lr(i));e(n)}}function dr(...i){let t=[...i],e=typeof t[0]=="function"?{}:t.shift(),n=t;return(()=>{class r{constructor(){let a=n.reduce((j,Et)=>Et(j),ca()),{stateSignals:d,props:f,methods:m,hooks:v}=a,I=u(u(u({},d),f),m);this[le]=a[le];for(let j of Reflect.ownKeys(I))this[j]=I[j];let{onInit:G,onDestroy:O}=v;G&&G(),O&&l(we).onDestroy(O)}static \u0275fac=function(d){return new(d||r)};static \u0275prov=Te({token:r,factory:r.\u0275fac,providedIn:e.providedIn||null})}return r})()}function ca(){return{[le]:{},stateSignals:{},props:{},methods:{},hooks:{}}}function ua(i){return t=>{let e=i(u(u(u({[le]:t[le]},t.stateSignals),t.props),t.methods));return w(u({},t),{props:u(u({},t.props),e)})}}function cr(i){return ua(t=>{let e=i(t);return Reflect.ownKeys(e).reduce((o,r)=>{let s=e[r];return w(u({},o),{[r]:Re(s)?s:U(s)})},{})})}function ur(i){return t=>{let e=i(u(u(u({[le]:t[le]},t.stateSignals),t.props),t.methods));return w(u({},t),{methods:u(u({},t.methods),e)})}}function hr(i){return t=>{let e=typeof i=="function"?i():i,n=Reflect.ownKeys(e),o=t[le],r={};for(let s of n)o[s]=V(e[s]),r[s]=sr(o[s]);return w(u({},t),{stateSignals:u(u({},t.stateSignals),r)})}}var fr=[{id:1,name:"Aurora Headphones",description:"Immersive sound with soft cushions and wireless freedom.",price:26,imageUrl:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",rating:4.3,reviewCount:18,inStock:!1,category:"Audio",reviews:[{id:"rev-1-1",productId:"1",userName:"Sarah Jenkins",userImageUrl:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Incredible sound clarity!",comment:"The noise isolation and bass response are incredible. Cushions are super comfortable for long hours.",reviewDate:"2026-02-14T10:30:00.000Z"},{id:"rev-1-2",productId:"1",userName:"Michael Brown",userImageUrl:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Great value for the price",comment:"Solid build quality and fast bluetooth connectivity. Battery lasts all day with heavy usage.",reviewDate:"2026-02-02T15:20:00.000Z"},{id:"rev-1-3",productId:"1",userName:"Emily Watson",userImageUrl:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Very sleek design",comment:"Looks premium and feels lightweight on the head. Microphone works well for online meetings.",reviewDate:"2026-01-20T08:45:00.000Z"}]},{id:2,name:"Luna Watch",description:"Smart features and a polished look for everyday wear.",price:33,imageUrl:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",rating:4.4,reviewCount:21,inStock:!0,category:"Wearables",reviews:[{id:"rev-2-1",productId:"2",userName:"David Miller",userImageUrl:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Stylish and accurate",comment:"Tracks steps and heart rate accurately. The battery lasts about 4 days per charge.",reviewDate:"2026-02-18T14:10:00.000Z"},{id:"rev-2-2",productId:"2",userName:"Sophia Davis",userImageUrl:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Comfortable strap",comment:"Very comfortable to sleep with. Notifications sync reliably with my phone.",reviewDate:"2026-01-29T11:00:00.000Z"}]},{id:3,name:"Nova Backpack",description:"A lightweight backpack built for daily commute and travel.",price:40,imageUrl:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",rating:4.5,reviewCount:24,inStock:!0,category:"Accessories",reviews:[{id:"rev-3-1",productId:"3",userName:"James Wilson",userImageUrl:"https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Perfect everyday bag",comment:"Lots of thoughtful compartments for my laptop, cables, and water bottle. Highly durable material.",reviewDate:"2026-02-10T09:15:00.000Z"},{id:"rev-3-2",productId:"3",userName:"Olivia Taylor",userImageUrl:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Sleek and weather-resistant",comment:"Kept my gear dry during a rainy walk. Padded shoulder straps make a big difference.",reviewDate:"2026-01-15T16:40:00.000Z"}]},{id:4,name:"Orbit Lamp",description:"Modern ambient lighting that brightens any room.",price:47,imageUrl:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",rating:4.6,reviewCount:27,inStock:!1,category:"Home",reviews:[{id:"rev-4-1",productId:"4",userName:"Lucas Gray",userImageUrl:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Cozy warm glow",comment:"The dimming feature is smooth and creates an amazing vibe on my desk at night.",reviewDate:"2026-02-05T19:22:00.000Z"}]},{id:5,name:"Pixel Camera",description:"Capture sharp details with a compact mirrorless setup.",price:54,imageUrl:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",rating:4.7,reviewCount:30,inStock:!0,category:"Photography",reviews:[{id:"rev-5-1",productId:"5",userName:"Daniel Evans",userImageUrl:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Fantastic picture quality",comment:"Extremely fast autofocus and crisp dynamic range. Great compact companion for travel photography.",reviewDate:"2026-02-12T12:00:00.000Z"}]},{id:6,name:"Canyon Sneakers",description:"Lightweight comfort for city walks and weekend runs.",price:61,imageUrl:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",rating:4.8,reviewCount:33,inStock:!0,category:"Fashion",reviews:[{id:"rev-6-1",productId:"6",userName:"Alex Cooper",userImageUrl:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Super comfortable sole",comment:"Fits true to size. Feels like walking on clouds all day long.",reviewDate:"2026-02-08T17:30:00.000Z"}]},{id:7,name:"Velvet Chair",description:"Soft upholstery and modern lines for a cozy workspace.",price:68,imageUrl:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",rating:4.3,reviewCount:36,inStock:!1,category:"Furniture",reviews:[{id:"rev-7-1",productId:"7",userName:"Hannah Scott",userImageUrl:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Elegant and comfortable",comment:"The velvet finish feels luxurious and the back support is great for office work.",reviewDate:"2026-01-25T13:45:00.000Z"}]},{id:8,name:"Drift Mug",description:"A ceramic mug designed for slow mornings and rich coffee.",price:75,imageUrl:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop",rating:4.4,reviewCount:39,inStock:!0,category:"Kitchen",reviews:[{id:"rev-8-1",productId:"8",userName:"Noah Harris",userImageUrl:"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=faces",rating:5,title:"My favorite morning mug",comment:"Nice weight and great earthy texture. Holds heat very well.",reviewDate:"2026-02-11T08:00:00.000Z"}]},{id:9,name:"Halo Speaker",description:"Clear sound and a premium finish for any room.",price:82,imageUrl:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop",rating:4.5,reviewCount:42,inStock:!0,category:"Audio",reviews:[{id:"rev-9-1",productId:"9",userName:"Liam Bennett",userImageUrl:"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Room-filling sound",comment:"Crisp highs and punchy bass without distortion even at high volumes.",reviewDate:"2026-02-16T21:10:00.000Z"}]},{id:10,name:"Silver Sleeve",description:"A slim sleeve to protect your laptop on the go.",price:89,imageUrl:"https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=300&fit=crop",rating:4.6,reviewCount:45,inStock:!1,category:"Workspace",reviews:[{id:"rev-10-1",productId:"10",userName:"Ava Mitchell",userImageUrl:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Slim and protective",comment:"Fits like a glove and the soft inner lining protects against any scratches.",reviewDate:"2026-01-30T10:15:00.000Z"}]},{id:11,name:"Echo Watch",description:"Smart features with a sleek daily look.",price:96,imageUrl:"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=300&fit=crop",rating:4.7,reviewCount:48,inStock:!0,category:"Wearables",reviews:[{id:"rev-11-1",productId:"11",userName:"Mason Reed",userImageUrl:"https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Smooth UI and fast charging",comment:"Display is bright under direct sunlight and fitness tracking is reliable.",reviewDate:"2026-02-17T11:45:00.000Z"}]},{id:12,name:"Summit Thermos",description:"Keeps drinks hot or cold for long days outdoors.",price:103,imageUrl:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",rating:4.8,reviewCount:51,inStock:!0,category:"Outdoors",reviews:[{id:"rev-12-1",productId:"12",userName:"Ethan Campbell",userImageUrl:"https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Kept ice cold for 24 hours!",comment:"Took it on a hiking weekend and it kept water chilled in hot conditions. Zero leaks.",reviewDate:"2026-02-13T14:20:00.000Z"}]},{id:13,name:"Atlas Mat",description:"A smooth, durable surface for focused work sessions.",price:110,imageUrl:"https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=300&fit=crop",rating:4.3,reviewCount:54,inStock:!1,category:"Fitness",reviews:[{id:"rev-13-1",productId:"13",userName:"Chloe Adams",userImageUrl:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Non-slip and easy to clean",comment:"Provides solid grip for workouts and stretches, doesn't slide on hardwood floors.",reviewDate:"2026-01-22T09:30:00.000Z"}]},{id:14,name:"Glow Light",description:"Soft lighting that makes every shot look professional.",price:117,imageUrl:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",rating:4.4,reviewCount:57,inStock:!0,category:"Home",reviews:[{id:"rev-14-1",productId:"14",userName:"Logan Price",userImageUrl:"https://images.unsplash.com/photo-1463453091185-61582044d556?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Great for video calls and streams",comment:"Color temperature controls are intuitive and light diffusion is pleasant.",reviewDate:"2026-02-09T18:00:00.000Z"}]},{id:15,name:"Metro Tote",description:"Spacious and elegant for day-to-night use.",price:124,imageUrl:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop",rating:4.5,reviewCount:20,inStock:!0,category:"Fashion",reviews:[{id:"rev-15-1",productId:"15",userName:"Mia Rivera",userImageUrl:"https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Chic and spacious",comment:"Holds all my essentials with room to spare. High quality stitching and zippers.",reviewDate:"2026-02-15T15:10:00.000Z"}]},{id:16,name:"Storm Earbuds",description:"Noise-reducing earbuds with long battery life.",price:131,imageUrl:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop",rating:4.6,reviewCount:23,inStock:!1,category:"Audio",reviews:[{id:"rev-16-1",productId:"16",userName:"Benjamin King",userImageUrl:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Best earbuds I have owned",comment:"Active noise cancellation blocks background chatter effortlessly. Case charges rapidly.",reviewDate:"2026-02-04T13:20:00.000Z"}]},{id:17,name:"Indigo Notebook",description:"Premium paper for ideas, lists, and sketches.",price:138,imageUrl:"https://images.unsplash.com/photo-1531346680769-a1d79b57de5b?w=400&h=300&fit=crop",rating:4.7,reviewCount:26,inStock:!0,category:"Stationery",reviews:[{id:"rev-17-1",productId:"17",userName:"Grace Wright",userImageUrl:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Ink does not bleed through",comment:"Thick smooth pages, perfect for fountain pens and journaling.",reviewDate:"2026-02-12T10:05:00.000Z"}]},{id:18,name:"Orbit Monitor",description:"A crisp display for work, gaming, and creative tasks.",price:145,imageUrl:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop",rating:4.8,reviewCount:29,inStock:!0,category:"Workspace",reviews:[{id:"rev-18-1",productId:"18",userName:"Oliver Ward",userImageUrl:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Vibrant colors and narrow bezels",comment:"Color accuracy is spot on for design work and refresh rate is silky smooth.",reviewDate:"2026-02-19T14:30:00.000Z"}]},{id:19,name:"Pure Purifier",description:"Quiet filtration that refreshes your space.",price:152,imageUrl:"https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop",rating:4.3,reviewCount:32,inStock:!1,category:"Home",reviews:[{id:"rev-19-1",productId:"19",userName:"Harper Torres",userImageUrl:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Whisper quiet on sleep mode",comment:"Noticed a difference in room freshness within hours. Filter replacement is easy.",reviewDate:"2026-01-26T17:15:00.000Z"}]},{id:20,name:"Flex Case",description:"A rugged case that keeps essentials neatly organized.",price:159,imageUrl:"https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=300&fit=crop",rating:4.4,reviewCount:35,inStock:!0,category:"Tech",reviews:[{id:"rev-20-1",productId:"20",userName:"Jack Flores",userImageUrl:"https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Sturdy protection",comment:"Dropped my gear once with this case and nothing was scratched. Great shock absorbing corners.",reviewDate:"2026-02-07T11:00:00.000Z"}]},{id:21,name:"Solis Coffee Maker",description:"Brew smooth coffee with a compact design.",price:166,imageUrl:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop",rating:4.5,reviewCount:38,inStock:!0,category:"Kitchen",reviews:[{id:"rev-21-1",productId:"21",userName:"Evelyn Diaz",userImageUrl:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Quick brew and great aroma",comment:"Simple to operate and cleans up quickly. Brews rich tasting espresso in under a minute.",reviewDate:"2026-02-14T07:50:00.000Z"}]},{id:22,name:"Quill Set",description:"A refined writing set for notes and gifting.",price:173,imageUrl:"https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=300&fit=crop",rating:4.6,reviewCount:41,inStock:!1,category:"Stationery",reviews:[{id:"rev-22-1",productId:"22",userName:"Henry Barnes",userImageUrl:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Classy gift presentation",comment:"Bought this as a gift and the recipient was thrilled. Beautiful metal finish and smooth nibs.",reviewDate:"2026-01-18T16:20:00.000Z"}]},{id:23,name:"Terra Pot",description:"Bring warmth and style to your favorite indoor plants.",price:180,imageUrl:"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop",rating:4.7,reviewCount:44,inStock:!0,category:"Home",reviews:[{id:"rev-23-1",productId:"23",userName:"Stella Ross",userImageUrl:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Minimalist aesthetic pot",comment:"Terracotta texture looks fantastic with green plants and drainage works as expected.",reviewDate:"2026-02-11T13:10:00.000Z"}]},{id:24,name:"Zen Mat",description:"A cushioned mat for mindful movement and recovery.",price:187,imageUrl:"https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=300&fit=crop",rating:4.8,reviewCount:47,inStock:!0,category:"Fitness",reviews:[{id:"rev-24-1",productId:"24",userName:"Aaron Foster",userImageUrl:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Extra padding for joints",comment:"Very gentle on the knees and elbows during yoga postures. Roll up easily with no curling corners.",reviewDate:"2026-02-16T08:30:00.000Z"}]},{id:25,name:"Aero Keyboard",description:"Responsive keys with a slim profile for modern setups.",price:194,imageUrl:"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",rating:4.3,reviewCount:50,inStock:!1,category:"Workspace",reviews:[{id:"rev-25-1",productId:"25",userName:"Nora Simmons",userImageUrl:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Tactile and quiet",comment:"Key travel feels natural and satisfying for coding and typing long documents.",reviewDate:"2026-02-01T15:00:00.000Z"}]},{id:26,name:"Cobalt Mouse",description:"Comfortable grip and precise tracking for all-day use.",price:201,imageUrl:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop",rating:4.4,reviewCount:53,inStock:!0,category:"Tech",reviews:[{id:"rev-26-1",productId:"26",userName:"Caleb Russell",userImageUrl:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Ergonomic fit for wrist relief",comment:"Relieved wrist fatigue right away. Scroll wheel is quiet and responsive.",reviewDate:"2026-02-18T10:40:00.000Z"}]},{id:27,name:"Vivid Cushion",description:"A plush accent piece that feels soft and modern.",price:208,imageUrl:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop",rating:4.5,reviewCount:56,inStock:!0,category:"Home",reviews:[{id:"rev-27-1",productId:"27",userName:"Maya Coleman",userImageUrl:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Soft texture and rich color",comment:"Looks just like the photos. Gives the sofa a modern pop of personality.",reviewDate:"2026-02-06T12:20:00.000Z"}]},{id:28,name:"Lumen Lamp",description:"Adjustable brightness for work and reading.",price:215,imageUrl:"https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=400&h=300&fit=crop",rating:4.6,reviewCount:19,inStock:!1,category:"Home",reviews:[{id:"rev-28-1",productId:"28",userName:"Julian Powell",userImageUrl:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Perfect reading lamp",comment:"The flexible arm stays in place and light levels are easy on the eyes.",reviewDate:"2026-01-21T20:15:00.000Z"}]},{id:29,name:"Ridge Bottle",description:"Durable hydration with a sleek insulated body.",price:222,imageUrl:"https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=400&h=300&fit=crop",rating:4.7,reviewCount:22,inStock:!0,category:"Outdoors",reviews:[{id:"rev-29-1",productId:"29",userName:"Elena Butler",userImageUrl:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Rugged and leak-proof",comment:"Carried it on bike rides and gym workouts. Keeps water ice cold for hours.",reviewDate:"2026-02-15T09:10:00.000Z"}]},{id:30,name:"Drift Grip",description:"A secure phone grip that feels great in every hand.",price:229,imageUrl:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop",rating:4.8,reviewCount:25,inStock:!0,category:"Accessories",reviews:[{id:"rev-30-1",productId:"30",userName:"Connor Hayes",userImageUrl:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Strong adhesion and slim profile",comment:"Makes one-handed phone use effortless. Doubles nicely as a kickstand.",reviewDate:"2026-02-13T16:00:00.000Z"}]},{id:31,name:"Swift Charger",description:"Fast charging with a compact travel-ready design.",price:236,imageUrl:"https://images.unsplash.com/photo-1609592424142-40512f9e0f74?w=400&h=300&fit=crop",rating:4.3,reviewCount:28,inStock:!1,category:"Tech",reviews:[{id:"rev-31-1",productId:"31",userName:"Victoria Long",userImageUrl:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Fast and portable",comment:"Charges my phone to 80% in 35 minutes. Compact enough to fit in any small pocket.",reviewDate:"2026-01-27T14:40:00.000Z"}]},{id:32,name:"Ivy Planner",description:"A minimalist planner for your weekly routine.",price:243,imageUrl:"https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop",rating:4.4,reviewCount:31,inStock:!0,category:"Stationery",reviews:[{id:"rev-32-1",productId:"32",userName:"Zoe Henderson",userImageUrl:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Clean layout, very organized",comment:"Helps me track priorities without feeling cluttered. Beautiful hardcover binding.",reviewDate:"2026-02-10T11:25:00.000Z"}]},{id:33,name:"North Hoodie",description:"A soft everyday layer made for comfort and style.",price:250,imageUrl:"https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=300&fit=crop",rating:4.5,reviewCount:34,inStock:!0,category:"Fashion",reviews:[{id:"rev-33-1",productId:"33",userName:"Dylan Price",userImageUrl:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Extremely soft inside",comment:"Heavyweight cotton with a fleece interior. Doesn't shrink in the wash.",reviewDate:"2026-02-16T18:50:00.000Z"}]},{id:34,name:"Bloom Vase",description:"A sculpted vase that elevates fresh flowers and greens.",price:257,imageUrl:"https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",rating:4.6,reviewCount:37,inStock:!1,category:"Home",reviews:[{id:"rev-34-1",productId:"34",userName:"Penelope Ward",userImageUrl:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=faces",rating:5,title:"A sculpture on its own",comment:"Looks beautiful with or without flowers. Thick glass and steady base.",reviewDate:"2026-01-24T12:00:00.000Z"}]},{id:35,name:"Flint Knife",description:"Sharp tools for everyday cooking prep.",price:264,imageUrl:"https://images.unsplash.com/photo-1593618998160-e34014e67546?w=400&h=300&fit=crop",rating:4.7,reviewCount:40,inStock:!0,category:"Kitchen",reviews:[{id:"rev-35-1",productId:"35",userName:"Samuel Hughes",userImageUrl:"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Razor sharp blade",comment:"Cuts through vegetables and meats effortlessly. Balanced weight in the hand.",reviewDate:"2026-02-12T19:10:00.000Z"}]},{id:36,name:"Sora Stand",description:"A sturdy stand that keeps your tablet at the perfect angle.",price:271,imageUrl:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",rating:4.8,reviewCount:43,inStock:!0,category:"Tech",reviews:[{id:"rev-36-1",productId:"36",userName:"Gabriel Morales",userImageUrl:"https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Sturdy aluminum build",comment:"Hinges are tight and hold an iPad Pro without sagging even when drawing.",reviewDate:"2026-02-17T09:40:00.000Z"}]},{id:37,name:"Wave Headset",description:"A comfortable headset for calls, playlists, and gaming.",price:278,imageUrl:"https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=300&fit=crop",rating:4.3,reviewCount:46,inStock:!1,category:"Audio",reviews:[{id:"rev-37-1",productId:"37",userName:"Alyssa Kelly",userImageUrl:"https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Clear microphone audio",comment:"Colleagues noticed an immediate upgrade in voice clarity on Zoom calls.",reviewDate:"2026-01-31T17:35:00.000Z"}]},{id:38,name:"Echo Mini",description:"Portable sound with a clear bass response.",price:285,imageUrl:"https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&h=300&fit=crop",rating:4.4,reviewCount:49,inStock:!0,category:"Audio",reviews:[{id:"rev-38-1",productId:"38",userName:"Thomas Wood",userImageUrl:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Surprising punch for its size",comment:"Small enough to toss in a bag, but loud enough for an outdoor gathering.",reviewDate:"2026-02-14T20:00:00.000Z"}]},{id:39,name:"Summit Runner",description:"Responsive cushioning for miles of comfort.",price:292,imageUrl:"https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=300&fit=crop",rating:4.5,reviewCount:52,inStock:!0,category:"Fashion",reviews:[{id:"rev-39-1",productId:"39",userName:"Natalie Foster",userImageUrl:"https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Great support for morning jogs",comment:"Breathable upper mesh keeps feet cool and energy return in the sole is fantastic.",reviewDate:"2026-02-18T06:50:00.000Z"}]},{id:40,name:"Aura Perfume",description:"A fresh fragrance with a clean modern feel.",price:299,imageUrl:"https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&h=300&fit=crop",rating:4.6,reviewCount:55,inStock:!1,category:"Beauty",reviews:[{id:"rev-40-1",productId:"40",userName:"Clara Simmons",userImageUrl:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Subtle, fresh and long-lasting",comment:"Gets compliments wherever I go. Not overpowering, perfect for daily wear.",reviewDate:"2026-01-28T16:00:00.000Z"}]},{id:41,name:"Glacier Cooler",description:"Keep snacks and drinks fresh on every trip.",price:306,imageUrl:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop",rating:4.7,reviewCount:18,inStock:!0,category:"Outdoors",reviews:[{id:"rev-41-1",productId:"41",userName:"Jordan Bennett",userImageUrl:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Heavy-duty insulation",comment:"Kept drinks chilled through a 3-day camping road trip. Robust latches and handles.",reviewDate:"2026-02-09T14:10:00.000Z"}]},{id:42,name:"Canvas Tote",description:"A roomy tote for everyday errands and weekend plans.",price:313,imageUrl:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&h=300&fit=crop",rating:4.8,reviewCount:21,inStock:!0,category:"Fashion",reviews:[{id:"rev-42-1",productId:"42",userName:"Leah Washington",userImageUrl:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Durable heavy canvas",comment:"Carries groceries, books, and workout gear easily without tearing.",reviewDate:"2026-02-15T11:30:00.000Z"}]},{id:43,name:"Pixel Bag",description:"Compact storage with a stylish protective silhouette.",price:320,imageUrl:"https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400&h=300&fit=crop",rating:4.3,reviewCount:24,inStock:!1,category:"Accessories",reviews:[{id:"rev-43-1",productId:"43",userName:"Adam Patterson",userImageUrl:"https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Compact cross-body bag",comment:"Perfect for keeping passport, keys, and phone safe when traveling.",reviewDate:"2026-01-29T09:20:00.000Z"}]},{id:44,name:"Hush Earbuds",description:"Lightweight earbuds with rich sound and comfort.",price:327,imageUrl:"https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop",rating:4.4,reviewCount:27,inStock:!0,category:"Audio",reviews:[{id:"rev-44-1",productId:"44",userName:"Maya Richardson",userImageUrl:"https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Deep bass and tiny case",comment:"Battery life exceeds expectations. Pairing is instant across multiple devices.",reviewDate:"2026-02-13T13:40:00.000Z"}]},{id:45,name:"Solar Bank",description:"Portable charging power that keeps your devices ready.",price:334,imageUrl:"https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=300&fit=crop",rating:4.5,reviewCount:30,inStock:!0,category:"Tech",reviews:[{id:"rev-45-1",productId:"45",userName:"Isaac Gray",userImageUrl:"https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Lifesaver during outdoor trips",comment:"High capacity 20,000mAh charges phones multiple times. Solar recharge gives extra peace of mind.",reviewDate:"2026-02-11T15:25:00.000Z"}]},{id:46,name:"Cedar Throw",description:"A soft throw blanket for cozy evenings and weekends.",price:341,imageUrl:"https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=400&h=300&fit=crop",rating:4.6,reviewCount:33,inStock:!1,category:"Home",reviews:[{id:"rev-46-1",productId:"46",userName:"Ruby Collins",userImageUrl:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Incredibly soft and warm",comment:"Doesn't shed or pill after washing. Adds great texture to the living room couch.",reviewDate:"2026-01-20T19:00:00.000Z"}]},{id:47,name:"Pacer Bottle",description:"Easy-carry hydration with a modern silhouette.",price:348,imageUrl:"https://images.unsplash.com/photo-1553531087-b0b0b0a2c9c1?w=400&h=300&fit=crop",rating:4.7,reviewCount:36,inStock:!0,category:"Outdoors",reviews:[{id:"rev-47-1",productId:"47",userName:"Leo Stewart",userImageUrl:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Comfortable handle and easy sip spout",comment:"Fits nicely into car cup holders and gym bag pockets. 100% leak proof.",reviewDate:"2026-02-14T08:15:00.000Z"}]},{id:48,name:"Slate Organizer",description:"Keep your desk tidy with smart compartments and style.",price:355,imageUrl:"https://images.unsplash.com/photo-1555421689-d68471e189f2?w=400&h=300&fit=crop",rating:4.8,reviewCount:39,inStock:!0,category:"Workspace",reviews:[{id:"rev-48-1",productId:"48",userName:"Hazel Bryant",userImageUrl:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Cleaned up my entire desk clutter",comment:"Weighted base feels solid and the felt lining protects pens and stationery.",reviewDate:"2026-02-17T13:30:00.000Z"}]},{id:49,name:"Comet Clock",description:"A modern desk clock that adds practical charm.",price:362,imageUrl:"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=400&h=300&fit=crop",rating:4.3,reviewCount:42,inStock:!1,category:"Home",reviews:[{id:"rev-49-1",productId:"49",userName:"Eli Alexander",userImageUrl:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",rating:4,title:"Silent sweeping second hand",comment:"No ticking noise at all, perfect for bedside or quiet desk setups.",reviewDate:"2026-01-25T11:45:00.000Z"}]},{id:50,name:"Velvet Runner",description:"A stylish sneaker designed for comfort and all-day wear.",price:369,imageUrl:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=300&fit=crop",rating:4.4,reviewCount:45,inStock:!0,category:"Fashion",reviews:[{id:"rev-50-1",productId:"50",userName:"Maya Sanchez",userImageUrl:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces",rating:5,title:"Extremely stylish and supportive",comment:"Get so many compliments on these sneakers. Cushioning holds up during long walking days.",reviewDate:"2026-02-18T16:50:00.000Z"}]}];var xr=Symbol.for("immer-nothing"),mr=Symbol.for("immer-draftable"),te=Symbol.for("immer-state");function ye(i,...t){throw new Error(`[Immer] minified error nr: ${i}. Full error at: https://bit.ly/3cXEKWf`)}var de=Object,ut=de.getPrototypeOf,gi="constructor",wi="prototype",Hn="configurable",_i="enumerable",mi="writable",Ot="value",Ve=i=>!!i&&!!i[te];function Ae(i){return i?Sr(i)||Si(i)||!!i[mr]||!!i[gi]?.[mr]||Di(i)||Ei(i):!1}var fa=de[wi][gi].toString(),pr=new WeakMap;function Sr(i){if(!i||!Yn(i))return!1;let t=ut(i);if(t===null||t===de[wi])return!0;let e=de.hasOwnProperty.call(t,gi)&&t[gi];if(e===Object)return!0;if(!ct(e))return!1;let n=pr.get(e);return n===void 0&&(n=Function.toString.call(e),pr.set(e,n)),n===fa}function xi(i,t,e=!0){Nt(i)===0?(e?Reflect.ownKeys(i):de.keys(i)).forEach(o=>{t(o,i[o],i)}):i.forEach((n,o)=>t(o,n,i))}function Nt(i){let t=i[te];return t?t.type_:Si(i)?1:Di(i)?2:Ei(i)?3:0}var gr=(i,t,e=Nt(i))=>e===2?i.has(t):de[wi].hasOwnProperty.call(i,t),jn=(i,t,e=Nt(i))=>e===2?i.get(t):i[t],vi=(i,t,e,n=Nt(i))=>{n===2?i.set(t,e):n===3?i.add(e):i[t]=e};function ma(i,t){return i===t?i!==0||1/i===1/t:i!==i&&t!==t}var Si=Array.isArray,Di=i=>i instanceof Map,Ei=i=>i instanceof Set,Yn=i=>typeof i=="object",ct=i=>typeof i=="function",Ln=i=>typeof i=="boolean";function pa(i){let t=+i;return Number.isInteger(t)&&String(t)===i}var Me=i=>i.copy_||i.base_;var Xn=i=>i.modified_?i.copy_:i.base_;function Un(i,t){if(Di(i))return new Map(i);if(Ei(i))return new Set(i);if(Si(i))return Array[wi].slice.call(i);let e=Sr(i);if(t===!0||t==="class_only"&&!e){let n=de.getOwnPropertyDescriptors(i);delete n[te];let o=Reflect.ownKeys(n);for(let r=0;r<o.length;r++){let s=o[r],a=n[s];a[mi]===!1&&(a[mi]=!0,a[Hn]=!0),(a.get||a.set)&&(n[s]={[Hn]:!0,[mi]:!0,[_i]:a[_i],[Ot]:i[s]})}return de.create(ut(i),n)}else{let n=ut(i);if(n!==null&&e)return u({},i);let o=de.create(n);return de.assign(o,i)}}function Kn(i,t=!1){return Mi(i)||Ve(i)||!Ae(i)||(Nt(i)>1&&de.defineProperties(i,{set:fi,add:fi,clear:fi,delete:fi}),de.freeze(i),t&&xi(i,(e,n)=>{Kn(n,!0)},!1)),i}function ga(){ye(2)}var fi={[Ot]:ga};function Mi(i){return i===null||!Yn(i)?!0:de.isFrozen(i)}var yi="MapSet",Gn="Patches",_r="ArrayMethods",Dr={};function We(i){let t=Dr[i];return t||ye(0,i),t}var vr=i=>!!Dr[i];var Pt,Er=()=>Pt,_a=(i,t)=>({drafts_:[],parent_:i,immer_:t,canAutoFreeze_:!0,unfinalizedDrafts_:0,handledSet_:new Set,processedForPatches_:new Set,mapSetPlugin_:vr(yi)?We(yi):void 0,arrayMethodsPlugin_:vr(_r)?We(_r):void 0});function yr(i,t){t&&(i.patchPlugin_=We(Gn),i.patches_=[],i.inversePatches_=[],i.patchListener_=t)}function Wn(i){qn(i),i.drafts_.forEach(va),i.drafts_=null}function qn(i){i===Pt&&(Pt=i.parent_)}var br=i=>Pt=_a(Pt,i);function va(i){let t=i[te];t.type_===0||t.type_===1?t.revoke_():t.revoked_=!0}function Cr(i,t){t.unfinalizedDrafts_=t.drafts_.length;let e=t.drafts_[0];if(i!==void 0&&i!==e){e[te].modified_&&(Wn(t),ye(4)),Ae(i)&&(i=wr(t,i));let{patchPlugin_:o}=t;o&&o.generateReplacementPatches_(e[te].base_,i,t)}else i=wr(t,e);return ya(t,i,!0),Wn(t),t.patches_&&t.patchListener_(t.patches_,t.inversePatches_),i!==xr?i:void 0}function wr(i,t){if(Mi(t))return t;let e=t[te];if(!e)return bi(t,i.handledSet_,i);if(!Ai(e,i))return t;if(!e.modified_)return e.base_;if(!e.finalized_){let{callbacks_:n}=e;if(n)for(;n.length>0;)n.pop()(i);Tr(e,i)}return e.copy_}function ya(i,t,e=!1){!i.parent_&&i.immer_.autoFreeze_&&i.canAutoFreeze_&&Kn(t,e)}function Mr(i){i.finalized_=!0,i.scope_.unfinalizedDrafts_--}var Ai=(i,t)=>i.scope_===t,ba=[];function Ar(i,t,e,n){let o=Me(i),r=i.type_;if(n!==void 0&&jn(o,n,r)===t){vi(o,n,e,r);return}if(!i.draftLocations_){let a=i.draftLocations_=new Map;xi(o,(d,f)=>{if(Ve(f)){let m=a.get(f)||[];m.push(d),a.set(f,m)}})}let s=i.draftLocations_.get(t)??ba;for(let a of s)vi(o,a,e,r)}function Ca(i,t,e){i.callbacks_.push(function(o){let r=t;if(!r||!Ai(r,o))return;o.mapSetPlugin_?.fixSetContents(r);let s=Xn(r);Ar(i,r.draft_??r,s,e),Tr(r,o)})}function Tr(i,t){if(i.modified_&&!i.finalized_&&(i.type_===3||i.type_===1&&i.allIndicesReassigned_||(i.assigned_?.size??0)>0)){let{patchPlugin_:n}=t;if(n){let o=n.getPath(i);o&&n.generatePatches_(i,o,t)}Mr(i)}}function wa(i,t,e){let{scope_:n}=i;if(Ve(e)){let o=e[te];Ai(o,n)&&o.callbacks_.push(function(){pi(i);let s=Xn(o);Ar(i,e,s,t)})}else Ae(e)&&i.callbacks_.push(function(){let r=Me(i);i.type_===3?r.has(e)&&bi(e,n.handledSet_,n):jn(r,t,i.type_)===e&&n.drafts_.length>1&&(i.assigned_.get(t)??!1)===!0&&i.copy_&&bi(jn(i.copy_,t,i.type_),n.handledSet_,n)})}function bi(i,t,e){return!e.immer_.autoFreeze_&&e.unfinalizedDrafts_<1||Ve(i)||t.has(i)||!Ae(i)||Mi(i)||(t.add(i),xi(i,(n,o)=>{if(Ve(o)){let r=o[te];if(Ai(r,e)){let s=Xn(r);vi(i,n,s,i.type_),Mr(r)}}else Ae(o)&&bi(o,t,e)})),i}function xa(i,t){let e=Si(i),n={type_:e?1:0,scope_:t?t.scope_:Er(),modified_:!1,finalized_:!1,assigned_:void 0,parent_:t,base_:i,draft_:null,copy_:null,revoke_:null,isManual_:!1,callbacks_:void 0},o=n,r=Ci;e&&(o=[n],r=Vt);let{revoke:s,proxy:a}=Proxy.revocable(o,r);return n.draft_=a,n.revoke_=s,[a,n]}var Ci={get(i,t){if(t===te)return i;let e=i.scope_.arrayMethodsPlugin_,n=i.type_===1&&typeof t=="string";if(n&&e?.isArrayOperationMethod(t))return e.createMethodInterceptor(i,t);let o=Me(i);if(!gr(o,t,i.type_))return Sa(i,o,t);let r=o[t];if(i.finalized_||!Ae(r)||n&&i.operationMethod&&e?.isMutatingArrayMethod(i.operationMethod)&&pa(t))return r;if(r===zn(i.base_,t)){pi(i);let s=i.type_===1?+t:t,a=Zn(i.scope_,r,i,s);return i.copy_[s]=a}return r},has(i,t){return t in Me(i)},ownKeys(i){return Reflect.ownKeys(Me(i))},set(i,t,e){let n=Rr(Me(i),t);if(n?.set)return n.set.call(i.draft_,e),!0;if(!i.modified_){let o=zn(Me(i),t),r=o?.[te];if(r&&r.base_===e)return i.copy_[t]=e,i.assigned_.set(t,!1),!0;if(ma(e,o)&&(e!==void 0||gr(i.base_,t,i.type_)))return!0;pi(i),$n(i)}return i.copy_[t]===e&&(e!==void 0||t in i.copy_)||Number.isNaN(e)&&Number.isNaN(i.copy_[t])||(i.copy_[t]=e,i.assigned_.set(t,!0),wa(i,t,e)),!0},deleteProperty(i,t){return pi(i),zn(i.base_,t)!==void 0||t in i.base_?(i.assigned_.set(t,!1),$n(i)):i.assigned_.delete(t),i.copy_&&delete i.copy_[t],!0},getOwnPropertyDescriptor(i,t){let e=Me(i),n=Reflect.getOwnPropertyDescriptor(e,t);return n&&{[mi]:!0,[Hn]:i.type_!==1||t!=="length",[_i]:n[_i],[Ot]:e[t]}},defineProperty(){ye(11)},getPrototypeOf(i){return ut(i.base_)},setPrototypeOf(){ye(12)}},Vt={};for(let i in Ci){let t=Ci[i];Vt[i]=function(){let e=arguments;return e[0]=e[0][0],t.apply(this,e)}}Vt.deleteProperty=function(i,t){return Vt.set.call(this,i,t,void 0)};Vt.set=function(i,t,e){return Ci.set.call(this,i[0],t,e,i[0])};function zn(i,t){let e=i[te];return(e?Me(e):i)[t]}function Sa(i,t,e){let n=Rr(t,e);return n?Ot in n?n[Ot]:n.get?.call(i.draft_):void 0}function Rr(i,t){if(!(t in i))return;let e=ut(i);for(;e;){let n=Object.getOwnPropertyDescriptor(e,t);if(n)return n;e=ut(e)}}function $n(i){i.modified_||(i.modified_=!0,i.parent_&&$n(i.parent_))}function pi(i){i.copy_||(i.assigned_=new Map,i.copy_=Un(i.base_,i.scope_.immer_.useStrictShallowCopy_))}var Da=class{constructor(i){this.autoFreeze_=!0,this.useStrictShallowCopy_=!1,this.useStrictIteration_=!1,this.produce=(t,e,n)=>{if(ct(t)&&!ct(e)){let r=e;e=t;let s=this;return function(d=r,...f){return s.produce(d,m=>e.call(this,m,...f))}}ct(e)||ye(6),n!==void 0&&!ct(n)&&ye(7);let o;if(Ae(t)){let r=br(this),s=Zn(r,t,void 0),a=!0;try{o=e(s),a=!1}finally{a?Wn(r):qn(r)}return yr(r,n),Cr(o,r)}else if(!t||!Yn(t)){if(o=e(t),o===void 0&&(o=t),o===xr&&(o=void 0),this.autoFreeze_&&Kn(o,!0),n){let r=[],s=[];We(Gn).generateReplacementPatches_(t,o,{patches_:r,inversePatches_:s}),n(r,s)}return o}else ye(1,t)},this.produceWithPatches=(t,e)=>{if(ct(t))return(s,...a)=>this.produceWithPatches(s,d=>t(d,...a));let n,o;return[this.produce(t,e,(s,a)=>{n=s,o=a}),n,o]},Ln(i?.autoFreeze)&&this.setAutoFreeze(i.autoFreeze),Ln(i?.useStrictShallowCopy)&&this.setUseStrictShallowCopy(i.useStrictShallowCopy),Ln(i?.useStrictIteration)&&this.setUseStrictIteration(i.useStrictIteration)}createDraft(i){Ae(i)||ye(8),Ve(i)&&(i=Ea(i));let t=br(this),e=Zn(t,i,void 0);return e[te].isManual_=!0,qn(t),e}finishDraft(i,t){let e=i&&i[te];(!e||!e.isManual_)&&ye(9);let{scope_:n}=e;return yr(n,t),Cr(void 0,n)}setAutoFreeze(i){this.autoFreeze_=i}setUseStrictShallowCopy(i){this.useStrictShallowCopy_=i}setUseStrictIteration(i){this.useStrictIteration_=i}shouldUseStrictIteration(){return this.useStrictIteration_}applyPatches(i,t){let e;for(e=t.length-1;e>=0;e--){let o=t[e];if(o.path.length===0&&o.op==="replace"){i=o.value;break}}e>-1&&(t=t.slice(e+1));let n=We(Gn).applyPatches_;return Ve(i)?n(i,t):this.produce(i,o=>n(o,t))}};function Zn(i,t,e,n){let[o,r]=Di(t)?We(yi).proxyMap_(t,e):Ei(t)?We(yi).proxySet_(t,e):xa(t,e);return(e?.scope_??Er()).drafts_.push(o),r.callbacks_=e?.callbacks_??[],r.key_=n,e&&n!==void 0?Ca(e,r,n):r.callbacks_.push(function(d){d.mapSetPlugin_?.fixSetContents(r);let{patchPlugin_:f}=d;r.modified_&&f&&f.generatePatches_(r,[],d)}),o}function Ea(i){return Ve(i)||ye(10,i),kr(i)}function kr(i){if(!Ae(i)||Mi(i))return i;let t=i[te],e,n=!0;if(t){if(!t.modified_)return t.base_;t.finalized_=!0,e=Un(i,t.scope_.immer_.useStrictShallowCopy_),n=t.scope_.immer_.shouldUseStrictIteration()}else e=Un(i,!0);return xi(e,(o,r)=>{vi(e,o,kr(r))},n),t&&(t.finalized_=!1),e}var Ma=new Da,ht=Ma.produce;var Qn=class{constructor(t){this.options=t,t.vcr?this.ref=t.vcr.createComponent(t.component,{index:t.vcr.length,injector:t.injector||t.vcr.injector}):(this.ref=oi(t.component,{elementInjector:t.injector,environmentInjector:t.environmentInjector}),t.appRef.attachView(this.ref.hostView))}setInput(t,e){return this.ref.setInput(t,e),this}setInputs(t){return Object.keys(t).forEach(e=>{this.ref.setInput(e,t[e])}),this}detectChanges(){return this.ref.hostView.detectChanges(),this}updateContext(t){return this.options.contextSignal?.set(t),this}appendTo(t){return t.appendChild(this.getElement()),this}removeFrom(t){return t.removeChild(this.getElement()),this}getRawContent(){return this.getElement().outerHTML}getElement(){return this.ref.location.nativeElement}destroy(){this.ref.destroy(),!this.options.vcr&&this.options.appRef.detachView(this.ref.hostView),this.ref=null}};function Bt(i){return i instanceof ke}function qe(i){return typeof i=="function"}function Fr(i){return typeof i=="string"}var Jn=class{constructor(t){this.args=t,this.args.vcr?(this.ref=this.args.vcr.createEmbeddedView(this.args.tpl,this.args.context||{},{injector:t.injector}),this.ref.detectChanges()):(this.ref=this.args.tpl.createEmbeddedView(this.args.context||{},t.injector),this.ref.detectChanges(),this.args.appRef.attachView(this.ref))}detectChanges(){return this.ref.detectChanges(),this}getElement(){let t=this.ref.rootNodes;return t.length===1&&t[0]===Node.ELEMENT_NODE?this.element=t[0]:(this.element=document.createElement("div"),this.element.append(...t)),this.element}destroy(){this.ref.rootNodes[0]!==1&&(this.element?.parentNode.removeChild(this.element),this.element=null),this.args.vcr||this.args.appRef.detachView(this.ref),this.ref.destroy(),this.ref=null}updateContext(t){return Object.assign(this.ref.context,t),this}},eo=class{constructor(t){this.value=t}getElement(){return this.value}detectChanges(){return this}updateContext(){return this}destroy(){}},to=class extends Error{constructor(){super("")}},Aa=new b(""),io=(()=>{class i{constructor(){this.injector=l(M),this.appRef=l(nt),this.environmentInjector=l(tt)}createComponent(e,n={}){return F(()=>{let o=n.injector??this.injector,r;return n.context&&(r=V(n.context),o=M.create({providers:[{provide:Aa,useValue:r.asReadonly()}],parent:o})),new Qn({component:e,vcr:n.vcr,injector:o,appRef:this.appRef,environmentInjector:n.environmentInjector||this.environmentInjector,contextSignal:r})})}createTemplate(e,n={}){return F(()=>new Jn({vcr:n.vcr,appRef:this.appRef,tpl:e,context:n.context,injector:n.injector}))}createView(e,n={}){return F(()=>{if(Bt(e))return this.createTemplate(e,n);if(qe(e))return this.createComponent(e,n);if(Fr(e))return new eo(e);throw new to})}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275prov=Te({token:i,factory:i.\u0275fac,providedIn:"root"})}}return i})();var Ta=(()=>{class i{constructor(){this.content=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["dynamic-view"]],inputs:{content:[1,"content"]},decls:1,vars:1,consts:[[3,"innerHTML"]],template:function(n,o){n&1&&fe(0,"div",0),n&2&&Oe("innerHTML",o.content(),Go)},encapsulation:2,changeDetection:1})}}return i})(),Ti=(()=>{class i{constructor(){this.view=T(void 0,{alias:"dynamicView"}),this.injector=T(void 0,{alias:"dynamicViewInjector"}),this.context=T(void 0,{alias:"dynamicViewContext"}),this.inputs=T(void 0,{alias:"dynamicViewInputs"}),this.defaultTpl=l(ke),this.vcr=l(it),this.viewService=l(io),l(we).onDestroy(()=>{this.viewRef?.destroy()})}ngOnInit(){this.resolveContentType()}ngOnChanges(e){let n=e.view&&!e.view.isFirstChange(),o=e.context&&!e.context.isFirstChange(),r=e.inputs&&!e.inputs.isFirstChange();n?this.resolveContentType():o?this.viewRef.updateContext(this.context()):qe(this.view())&&r&&this.viewRef.setInputs(this.inputs()||{})}resolveContentType(){this.viewRef?.destroy();let e=this.view(),n=this.injector(),o=this.context();if(Fr(e))(this.viewRef=this.viewService.createComponent(Ta,{vcr:this.vcr,injector:n})).setInput("content",e).detectChanges();else if(qe(e)){this.viewRef=this.viewService.createComponent(e,{vcr:this.vcr,injector:n??this.vcr.injector,context:o});let r=this.inputs();r&&this.viewRef.setInputs(r)}else this.viewRef=this.viewService.createView(e||this.defaultTpl,{vcr:this.vcr,injector:n??this.vcr.injector,context:o})}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275dir=C({type:i,selectors:[["","dynamicView",""]],inputs:{view:[1,"dynamicView","view"],injector:[1,"dynamicViewInjector","injector"],context:[1,"dynamicViewContext","context"],inputs:[1,"dynamicViewInputs","inputs"]},features:[J]})}}return i})();function Ra(i,t){if(i&1&&(c(0,`
  `),P(1,"hot-toast-loader",1),c(2,`
  `)),i&2){let e=_(2);p(),S("theme",e.theme())}}function ka(i,t){if(i&1&&(c(0,`
      `),h(1,"div"),c(2,`
        `),P(3,"hot-toast-error",1),c(4,`
      `),g(),c(5,`
      `)),i&2){let e=_(3);p(3),S("theme",e.theme())}}function Fa(i,t){if(i&1&&(c(0,`
      `),h(1,"div"),c(2,`
        `),P(3,"hot-toast-checkmark",1),c(4,`
      `),g(),c(5,`
      `)),i&2){let e=_(3);p(3),S("theme",e.theme())}}function Ia(i,t){if(i&1&&(c(0,`
      `),h(1,"div"),c(2,`
        `),P(3,"hot-toast-warning",1),c(4,`
      `),g(),c(5,`
      `)),i&2){let e=_(3);p(3),S("theme",e.theme())}}function Oa(i,t){if(i&1&&(c(0,`
      `),h(1,"div"),c(2,`
        `),P(3,"hot-toast-info",1),c(4,`
      `),g(),c(5,`
      `)),i&2){let e=_(3);p(3),S("theme",e.theme())}}function Pa(i,t){if(i&1&&(c(0,`
  `),h(1,"div",2),c(2,`
    `),h(3,"div"),c(4,`
      `),D(5,ka,6,1)(6,Fa,6,1)(7,Ia,6,1)(8,Oa,6,1),c(9,`
    `),g(),c(10,`
  `),g(),c(11,`
  `)),i&2){let e,n=_(2);p(5),E((e=n.type())==="error"?5:e==="success"?6:e==="warning"?7:e==="info"?8:-1)}}function Va(i,t){if(i&1&&(c(0,`
`),h(1,"div",0),c(2,`
  `),D(3,Ra,3,1),D(4,Pa,12,1),g(),c(5,`
`)),i&2){let e=_();p(3),E(e.type()==="loading"?3:-1),p(),E(e.type()!=="loading"?4:-1)}}function Na(i,t){i&1&&ot(0)}var Vr=["hotToastBarBase"];function Ba(i,t){if(i&1&&(c(0,`
        `),h(1,"hot-toast-animated-icon",7),c(2),g(),c(3,`
        `)),i&2){let e=_(2);p(),S("iconTheme",e.toast.iconTheme),p(),ni(e.toast.icon)}}function La(i,t){i&1&&ot(0)}function za(i,t){if(i&1&&(c(0,`
        `),h(1,"div"),c(2,`
          `),re(3,La,1,0,"ng-container",8),c(4,`
        `),g(),c(5,`
        `)),i&2){let e=_(2);p(3),S("dynamicView",e.toast.icon)}}function Ha(i,t){if(i&1&&(c(0," "),D(1,Ba,4,2)(2,za,6,1)),i&2){let e=_();p(),E(e.isIconString?1:2)}}function ja(i,t){if(i&1&&(c(0,`
        `),P(1,"hot-toast-indicator",9),c(2,`
        `)),i&2){let e=_();p(),S("theme",e.toast.iconTheme)("type",e.toast.type)}}function Ua(i,t){i&1&&ot(0)}function Ga(i,t){if(i&1){let e=rt();c(0,`
      `),h(1,"button",10),A("click",function(){ue(e);let o=_();return he(o.close())}),g(),c(2,`
      `)}if(i&2){let e=_();p(),Pe(e.toast.closeStyle)}}var Wa=(i,t)=>t.id;function qa(i,t){if(i&1&&(c(0,`
        `),P(1,"hot-toast-animated-icon",7),c(2,`
        `)),i&2){let e=_(2);p(),S("iconTheme",e.toast.iconTheme)("icon",e.toast.icon)}}function $a(i,t){i&1&&ot(0)}function Za(i,t){if(i&1&&(c(0,`
        `),h(1,"div"),c(2,`
          `),re(3,$a,1,0,"ng-container",8),c(4,`
        `),g(),c(5,`
        `)),i&2){let e=_(2);p(3),S("dynamicView",e.toast.icon)}}function Ya(i,t){if(i&1&&(c(0," "),D(1,qa,3,2)(2,Za,6,1)),i&2){let e=_();p(),E(e.isIconString?1:2)}}function Xa(i,t){if(i&1&&(c(0,`
        `),P(1,"hot-toast-indicator",9),c(2,`
        `)),i&2){let e=_();p(),S("theme",e.toast.iconTheme)("type",e.toast.type)}}function Ka(i,t){i&1&&ot(0)}function Qa(i,t){if(i&1){let e=rt();c(0,`
      `),h(1,"button",10),A("click",function(){ue(e);let o=_();return he(o.toggleToastGroup())}),g(),c(2,`
      `)}if(i&2){let e=_();p(),Pe(e.toast.group.btnStyle),q("expanded",e.isExpanded),Z("aria-label",e.isExpanded?"Collapse":"Expand")}}function Ja(i,t){if(i&1){let e=rt();c(0,`
      `),h(1,"button",11),A("click",function(){ue(e);let o=_();return he(o.close())}),g(),c(2,`
      `)}if(i&2){let e=_();p(),Pe(e.toast.closeStyle)}}function el(i,t){if(i&1){let e=rt();c(0,`
      `),h(1,"hot-toast-group-item",13),A("height",function(o){let r=ue(e).$implicit,s=_(2);return he(s.updateHeight(o,r))})("beforeClosed",function(){let o=ue(e).$implicit,r=_(2);return he(r.beforeClosedGroupItem(o))})("afterClosed",function(o){ue(e);let r=_(2);return he(r.afterClosedGroupItem(o))}),g(),c(2,`
      `)}if(i&2){let e=t.$implicit,n=t.$index,o=_(2);p(),S("toast",e)("offset",o.calculateOffset(e.id))("toastRef",o.toastRef().groupRefs[n])("toastsAfter",(e.autoClose?o.groupChildrenToasts.length:o.visibleToasts.length)-1-n)("defaultConfig",o.defaultConfig())("isShowingAllToasts",o.isShowingAllToasts())}}function tl(i,t){if(i&1&&(c(0,`
    `),h(1,"div",12),c(2,`
      `),En(3,el,3,6,null,null,Wa),g(),c(5,`
    `)),i&2){let e=_();p(),st(e.toast.group==null?null:e.toast.group.className),se("--hot-toast-group-height",e.groupHeight+"px"),p(2),Mn(e.groupChildrenToasts)}}function il(i,t){i&1&&c(0,`
        `)}function nl(i,t){if(i&1){let e=rt();c(0,`
          `),h(1,"hot-toast-component",2),A("showAllToasts",function(o){ue(e);let r=_(2);return he(r.showAllToasts(o))})("height",function(o){ue(e);let r=_().$implicit,s=_();return he(s.updateHeight(o,r))})("beforeClosed",function(){ue(e);let o=_().$implicit,r=_();return he(r.beforeClosed(o))})("afterClosed",function(o){ue(e);let r=_(2);return he(r.afterClosed(o))})("toggleGroup",function(o){ue(e);let r=_(2);return he(r.toggleGroup(o))}),g(),c(2,`
        `)}if(i&2){let e=_(),n=e.$implicit,o=e.$index,r=_();p(),S("toast",n)("offset",r.calculateOffset(n.id,n.position))("toastRef",r.toastRefs[o])("toastsAfter",(n.autoClose?r.toasts.length:r.getVisibleToasts(n.position).length)-1-o)("defaultConfig",r.defaultConfig())("isShowingAllToasts",r.isShowingAllToasts)}}function ol(i,t){if(i&1&&(c(0,`
        `),D(1,il,1,0)(2,nl,3,6)),i&2){let e=t.$implicit;p(),E(e.group!=null&&e.group.parent?1:2)}}var Ir={blank:4e3,error:4e3,success:4e3,loading:3e4,warning:4e3,info:4e3},ft=800,Ri=350,rl=8,oo=.05,sl=1,al={VALID:{type:"success"},INVALID:{type:"error"},PENDING:{type:"loading"},DISABLED:{type:"blank"}},Lt=class{constructor(t){this.toast=t,this.groupRefs=[],this.groupExpanded=!1,this._onClosed=new y,this._onGroupToggle=new y}set data(t){this.toast.data=t}get data(){return this.toast.data}set dispose(t){this._dispose=t}getToast(){return this.toast}appendTo(t,e){let{dispose:n,updateMessage:o,updateToast:r,afterClosed:s,afterGroupToggled:a,afterGroupRefsAttached:d}=t.addToast(this,e);return this.dispose=n,this.updateMessage=o,this.updateToast=r,this.afterClosed=yn(this._onClosed.asObservable(),s),this.afterGroupToggled=yn(this._onGroupToggle.asObservable(),a),this.afterGroupRefsAttached=d,this}close(t={dismissedByAction:!1}){this.groupRefs.forEach(e=>e.close()),this._dispose(),this._onClosed.next({dismissedByAction:t.dismissedByAction,id:this.toast.id}),this._onClosed.complete()}toggleGroup(t={byAction:!1}){this.groupExpanded=!this.groupExpanded,this._onGroupToggle.next({byAction:t.byAction,id:this.toast.id,event:this.groupExpanded?"expand":"collapse"})}show(){this.toast.visible=!0}},ki=(i,t,e)=>{i.setStyle(t,"animation",e)},ll=(()=>{class i{constructor(){this.theme=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-loader"]],inputs:{theme:[1,"theme"]},decls:2,vars:4,consts:[[1,"hot-toast-loader-icon"]],template:function(n,o){if(n&1&&(fe(0,"div",0),c(1,`
`)),n&2){let r,s;se("border-color",(r=o.theme())==null?null:r.primary)("border-right-color",(s=o.theme())==null?null:s.secondary)}},encapsulation:2})}}return i})(),dl=(()=>{class i{constructor(){this.theme=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-error"]],inputs:{theme:[1,"theme"]},decls:2,vars:4,consts:[[1,"hot-toast-error-icon"]],template:function(n,o){if(n&1&&(fe(0,"div",0),c(1,`
`)),n&2){let r,s;se("--error-primary",(r=o.theme())==null?null:r.primary)("--error-secondary",(s=o.theme())==null?null:s.secondary)}},encapsulation:2})}}return i})(),cl=(()=>{class i{constructor(){this.theme=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-checkmark"]],inputs:{theme:[1,"theme"]},decls:2,vars:4,consts:[[1,"hot-toast-checkmark-icon"]],template:function(n,o){if(n&1&&(fe(0,"div",0),c(1,`
`)),n&2){let r,s;se("--check-primary",(r=o.theme())==null?null:r.primary)("--check-secondary",(s=o.theme())==null?null:s.secondary)}},encapsulation:2})}}return i})(),ul=(()=>{class i{constructor(){this.theme=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-warning"]],inputs:{theme:[1,"theme"]},decls:2,vars:4,consts:[[1,"hot-toast-warning-icon"]],template:function(n,o){if(n&1&&(fe(0,"div",0),c(1,`
`)),n&2){let r,s;se("--warn-primary",(r=o.theme())==null?null:r.primary)("--warn-secondary",(s=o.theme())==null?null:s.secondary)}},encapsulation:2})}}return i})(),hl=(()=>{class i{constructor(){this.theme=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-info"]],inputs:{theme:[1,"theme"]},decls:2,vars:4,consts:[[1,"hot-toast-info-icon"]],template:function(n,o){if(n&1&&(fe(0,"div",0),c(1,`
`)),n&2){let r,s;se("--info-primary",(r=o.theme())==null?null:r.primary)("--info-secondary",(s=o.theme())==null?null:s.secondary)}},encapsulation:2})}}return i})(),Nr=(()=>{class i{constructor(){this.theme=T(),this.type=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-indicator"]],inputs:{theme:[1,"theme"],type:[1,"type"]},decls:1,vars:1,consts:[[1,"hot-toast-indicator-wrapper"],[3,"theme"],[1,"hot-toast-status-wrapper"]],template:function(n,o){n&1&&D(0,Va,6,2),n&2&&E(o.type()!=="blank"?0:-1)},dependencies:[ll,dl,cl,ul,hl],encapsulation:2})}}return i})(),Br=(()=>{class i{constructor(){this.iconTheme=T(),this.icon=T()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-animated-icon"]],inputs:{iconTheme:[1,"iconTheme"],icon:[1,"icon"]},decls:5,vars:3,consts:[[1,"hot-toast-animated-icon"],[4,"dynamicView"]],template:function(n,o){if(n&1&&(h(0,"div",0),c(1,`
  `),re(2,Na,1,0,"ng-container",1),c(3,`
`),g(),c(4,`
`)),n&2){let r;se("color",(r=o.iconTheme())==null?null:r.primary),p(2),S("dynamicView",o.icon())}},dependencies:[Ti],encapsulation:2})}}return i})(),fl=(()=>{class i{constructor(){this.offset=T(0),this.defaultConfig=T(),this.toastRef=T(),this._toastsAfter=0,this.isShowingAllToasts=T(!1),this.height=ge(),this.beforeClosed=ge(),this.afterClosed=ge(),this.showAllToasts=ge(),this.toggleGroup=ge(),this.isManualClose=!1,this.toastBarBaseStylesSignal=V({}),this.unlisteners=[],this.softClosed=!1,this.injector=l(M),this.renderer=l(W),this.ngZone=l(R),this.cdr=l(_e)}set toast(e){this._toast=e;let n=this.toastBarBaseStylesSignal(),o=u({},e.style);if(n.animation?.includes("hotToastExitAnimation"))o.animation=n.animation;else{let s=`hotToastEnterAnimation${e.position.includes("top")?"Negative":"Positive"} ${Ri}ms cubic-bezier(0.21, 1.02, 0.73, 1) forwards`;o.animation=s}this.toastBarBaseStylesSignal.set(o)}get toast(){return this._toast}get toastsAfter(){return this._toastsAfter}set toastsAfter(e){this._toastsAfter=e}get toastBarBaseHeight(){return this.toastBarBase.nativeElement.offsetHeight}get scale(){return this.defaultConfig().stacking!=="vertical"&&!this.isShowingAllToasts()?this.toastsAfter*-oo+1:1}get translateY(){return this.offset()*(this.top?1:-1)+"px"}get exitAnimationDelay(){return this.toast.duration+"ms"}get top(){return this.toast.position.includes("top")}get containerPositionStyle(){let e=this.top?{top:0}:{bottom:0},n="translateY(var(--hot-toast-translate-y)) scale(var(--hot-toast-scale))",o=this.toast.position.includes("left")?{left:0}:this.toast.position.includes("right")?{right:0}:{left:0,right:0,justifyContent:"center"};return u(u({transform:n},e),o)}get isIconString(){return typeof this.toast.icon=="string"}get groupChildrenToastRefs(){return this.toastRef().groupRefs.filter(e=>!!e)}set groupChildrenToastRefs(e){this.toastRef().groupRefs=e}get groupChildrenToasts(){return this.groupChildrenToastRefs.map(e=>e.getToast())}get groupHeight(){return this.visibleToasts.map(e=>e.height).reduce((e,n)=>e+n,0)}get isExpanded(){return this.toastRef().groupExpanded}ngOnChanges(e){e.toast&&!e.toast.firstChange&&e.toast.currentValue?.message&&requestAnimationFrame(()=>{this.height.emit(this.toastBarBase.nativeElement.offsetHeight)})}ngOnInit(){Bt(this.toast.message)&&(this.context={$implicit:this.toastRef()}),qe(this.toast.message)&&(this.toastComponentInjector=M.create({providers:[{provide:Lt,useValue:this.toastRef()}],parent:this.toast.injector||this.injector}));let e=this.toastBarBase.nativeElement;this.ngZone.runOutsideAngular(()=>{this.unlisteners.push(this.renderer.listen(e,"animationstart",n=>{this.isExitAnimation(n)&&this.ngZone.run(()=>{this.renderer.setStyle(e,"pointer-events","none"),this.renderer.setStyle(e.parentElement,"pointer-events","none"),this.beforeClosed.emit()})}),this.renderer.listen(e,"animationend",n=>{this.isEnterAnimation(n)&&this.ngZone.run(()=>{if(this.toast.autoClose){let o=`hotToastExitAnimation${this.top?"Negative":"Positive"} ${ft}ms forwards cubic-bezier(0.06, 0.71, 0.55, 1) var(--hot-toast-exit-animation-delay) var(--hot-toast-exit-animation-state)`;this.toastBarBaseStylesSignal.set(w(u({},this.toast.style),{animation:o}))}}),this.isExitAnimation(n)&&this.ngZone.run(()=>this.afterClosed.emit({dismissedByAction:this.isManualClose,id:this.toast.id}))}))})}ngAfterViewInit(){let e=this.toastBarBase.nativeElement;requestAnimationFrame(()=>{this.height.emit(e.offsetHeight)}),this.setToastAttributes()}softClose(){let e=`hotToastExitSoftAnimation${this.top?"Negative":"Positive"} ${ft}ms forwards cubic-bezier(0.06, 0.71, 0.55, 1)`,n=this.toastBarBase.nativeElement;ki(this.renderer,n,e),this.softClosed=!0}softOpen(){let e=`hotToastEnterSoftAnimation${top?"Negative":"Positive"} ${Ri}ms cubic-bezier(0.21, 1.02, 0.73, 1) forwards`,n=this.toastBarBase.nativeElement;ki(this.renderer,n,e),this.softClosed=!1}close(){this.isManualClose=!0,this.cdr.markForCheck();let e=`hotToastExitAnimation${this.top?"Negative":"Positive"} ${ft}ms forwards cubic-bezier(0.06, 0.71, 0.55, 1)`;this.toastBarBaseStylesSignal.set(w(u({},this.toast.style),{animation:e}))}handleMouseEnter(){this.showAllToasts.emit(!0)}handleMouseLeave(){this.showAllToasts.emit(!1)}ngOnDestroy(){for(this.close();this.unlisteners.length;)this.unlisteners.pop()()}isExitAnimation(e){return e.animationName.includes("hotToastExitAnimation")}isEnterAnimation(e){return e.animationName.includes("hotToastEnterAnimation")}setToastAttributes(){let e=this.toast.attributes;for(let[n,o]of Object.entries(e))this.renderer.setAttribute(this.toastBarBase.nativeElement,n,o)}get visibleToasts(){return this.groupChildrenToasts.filter(e=>e.visible)}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-group-item"]],viewQuery:function(n,o){if(n&1&&Ce(Vr,7),n&2){let r;N(r=B())&&(o.toastBarBase=r.first)}},inputs:{toast:"toast",offset:[1,"offset"],defaultConfig:[1,"defaultConfig"],toastRef:[1,"toastRef"],toastsAfter:"toastsAfter",isShowingAllToasts:[1,"isShowingAllToasts"]},outputs:{height:"height",beforeClosed:"beforeClosed",afterClosed:"afterClosed",showAllToasts:"showAllToasts",toggleGroup:"toggleGroup"},features:[J],decls:21,vars:25,consts:[["hotToastBarBase",""],[1,"hot-toast-bar-base-container"],[1,"hot-toast-bar-base-wrapper",3,"mouseenter","mouseleave"],[1,"hot-toast-bar-base"],["aria-hidden","true",1,"hot-toast-icon"],[1,"hot-toast-message"],[4,"dynamicView","dynamicViewContext","dynamicViewInjector"],[3,"iconTheme"],[4,"dynamicView"],[3,"theme","type"],["type","button","aria-label","Close",1,"hot-toast-close-btn",3,"click"]],template:function(n,o){n&1&&(h(0,"div",1),c(1,`
  `),h(2,"div",2),A("mouseenter",function(){return o.handleMouseEnter()})("mouseleave",function(){return o.handleMouseLeave()}),c(3,`
    `),h(4,"div",3,0),c(6,`
      `),h(7,"div",4),c(8,`
        `),D(9,Ha,3,1)(10,ja,3,2),g(),c(11,`
      `),h(12,"div",5),c(13,`
        `),re(14,Ua,1,0,"ng-container",6),c(15,`
      `),g(),c(16,`
      `),D(17,Ga,3,2),g(),c(18,`
  `),g(),c(19,`
`),g(),c(20,`
`)),n&2&&(Pe(o.containerPositionStyle),st("hot-toast-theme-"+o.toast.theme),se("--hot-toast-scale",o.scale)("--hot-toast-translate-y",o.translateY),p(4),Pe(o.toastBarBaseStylesSignal()),st(o.toast.className),se("--hot-toast-animation-state",o.isManualClose?"running":"paused")("--hot-toast-exit-animation-state",o.isShowingAllToasts()?"paused":"running")("--hot-toast-exit-animation-delay",o.exitAnimationDelay),Z("aria-live",o.toast.ariaLive)("role",o.toast.role),p(5),E(o.toast.icon!==void 0?9:10),p(5),S("dynamicView",o.toast.message)("dynamicViewContext",o.context)("dynamicViewInjector",o.toastComponentInjector),p(3),E(o.toast.dismissible?17:-1))},dependencies:[Br,Nr,Ti],encapsulation:2})}}return i})(),Or=(()=>{class i{constructor(){this.offset=T(0),this.defaultConfig=T(),this.toastRef=T(),this._toastsAfter=0,this.isShowingAllToasts=T(!1),this.height=ge(),this.beforeClosed=ge(),this.afterClosed=ge(),this.showAllToasts=ge(),this.toggleGroup=ge(),this.isManualClose=!1,this.isExpanded=!1,this.toastBarBaseStylesSignal=V({}),this.unlisteners=[],this.softClosed=!1,this.groupRefs=[],this.injector=l(M),this.renderer=l(W),this.ngZone=l(R),this.cdr=l(_e)}set toast(e){this._toast=e;let n=this.toastBarBaseStylesSignal(),o=u({},e.style);if(n.animation?.includes("hotToastExitAnimation"))o.animation=n.animation;else{let s=`hotToastEnterAnimation${e.position.includes("top")?"Negative":"Positive"} ${Ri}ms cubic-bezier(0.21, 1.02, 0.73, 1) forwards`;o.animation=s}this.toastBarBaseStylesSignal.set(o)}get toast(){return this._toast}get toastsAfter(){return this._toastsAfter}set toastsAfter(e){this._toastsAfter=e;let n=this.defaultConfig();n?.visibleToasts>0&&(this.toast.autoClose||(e>=n?.visibleToasts?this.softClose():this.softClosed&&this.softOpen()))}get toastBarBaseHeight(){return this.toastBarBase.nativeElement.offsetHeight}get scale(){return this.defaultConfig().stacking!=="vertical"&&!this.isShowingAllToasts()?this.toastsAfter*-oo+1:1}get translateY(){return this.offset()*(this.top?1:-1)+"px"}get exitAnimationDelay(){return this.toast.duration+"ms"}get top(){return this.toast.position.includes("top")}get containerPositionStyle(){let e=this.top?{top:0}:{bottom:0},n="translateY(var(--hot-toast-translate-y)) scale(var(--hot-toast-scale))",o=this.toast.position.includes("left")?{left:0}:this.toast.position.includes("right")?{right:0}:{left:0,right:0,justifyContent:"center"};return u(u({transform:n},e),o)}get isIconString(){return typeof this.toast.icon=="string"}get groupChildrenToastRefs(){return this.groupRefs.filter(e=>!!e)}set groupChildrenToastRefs(e){this.groupRefs=e,this.toastRef().groupRefs=e}get groupChildrenToasts(){return this.groupChildrenToastRefs.map(e=>e.getToast())}get groupHeight(){return this.visibleToasts.slice(-this.defaultConfig().visibleToasts).map(e=>e.height).reduce((e,n)=>e+n,0)}get visibleToasts(){return this.groupChildrenToasts.filter(e=>e.visible)}ngDoCheck(){let e=this.toastRef();e.groupRefs.length!==this.groupRefs.length&&(this.groupRefs=e.groupRefs.slice(),this.cdr.markForCheck(),this.emiHeightWithGroup(this.isExpanded)),e.groupExpanded!==this.isExpanded&&(this.isExpanded=e.groupExpanded,this.cdr.markForCheck(),this.emiHeightWithGroup(this.isExpanded))}ngOnChanges(e){e.toast&&!e.toast.firstChange&&e.toast.currentValue?.message&&this.emiHeightWithGroup(this.isExpanded)}ngOnInit(){Bt(this.toast.message)&&(this.context={$implicit:this.toastRef()}),qe(this.toast.message)&&(this.toastComponentInjector=M.create({providers:[{provide:Lt,useValue:this.toastRef()}],parent:this.toast.injector||this.injector}));let e=this.toastBarBase.nativeElement;this.ngZone.runOutsideAngular(()=>{this.unlisteners.push(this.renderer.listen(e,"animationstart",n=>{this.isExitAnimation(n)&&this.ngZone.run(()=>{this.renderer.setStyle(e,"pointer-events","none"),this.renderer.setStyle(e.parentElement,"pointer-events","none"),this.beforeClosed.emit()})}),this.renderer.listen(e,"animationend",n=>{this.isEnterAnimation(n)&&this.ngZone.run(()=>{if(this.toast.autoClose){let o=`hotToastExitAnimation${this.top?"Negative":"Positive"} ${ft}ms forwards cubic-bezier(0.06, 0.71, 0.55, 1) var(--hot-toast-exit-animation-delay) var(--hot-toast-exit-animation-state)`;this.toastBarBaseStylesSignal.set(w(u({},this.toast.style),{animation:o}))}}),this.isExitAnimation(n)&&this.ngZone.run(()=>this.afterClosed.emit({dismissedByAction:this.isManualClose,id:this.toast.id}))}))})}ngAfterViewInit(){let e=this.toastBarBase.nativeElement;requestAnimationFrame(()=>{this.height.emit(e.offsetHeight)}),this.setToastAttributes()}softClose(){let e=`hotToastExitSoftAnimation${this.top?"Negative":"Positive"} ${ft}ms forwards cubic-bezier(0.06, 0.71, 0.55, 1)`,n=this.toastBarBase.nativeElement;ki(this.renderer,n,e),this.softClosed=!0,this.isExpanded&&this.toggleToastGroup()}softOpen(){let e=`hotToastEnterSoftAnimation${top?"Negative":"Positive"} ${Ri}ms cubic-bezier(0.21, 1.02, 0.73, 1) forwards`,n=this.toastBarBase.nativeElement;ki(this.renderer,n,e),this.softClosed=!1}close(){this.isManualClose=!0,this.cdr.markForCheck();let e=`hotToastExitAnimation${this.top?"Negative":"Positive"} ${ft}ms forwards cubic-bezier(0.06, 0.71, 0.55, 1)`;this.toastBarBaseStylesSignal.set(w(u({},this.toast.style),{animation:e}))}handleMouseEnter(){this.showAllToasts.emit(!0)}handleMouseLeave(){this.showAllToasts.emit(!1)}ngOnDestroy(){for(this.close();this.unlisteners.length;)this.unlisteners.pop()()}isExitAnimation(e){return e.animationName.includes("hotToastExitAnimation")}isEnterAnimation(e){return e.animationName.includes("hotToastEnterAnimation")}setToastAttributes(){let e=this.toast.attributes;for(let[n,o]of Object.entries(e))this.renderer.setAttribute(this.toastBarBase.nativeElement,n,o)}calculateOffset(e){let n=this.visibleToasts,o=n.findIndex(s=>s.id===e);return o!==-1?n.slice(...this.defaultConfig().reverseOrder?[o+1]:[0,o]).reduce((s,a,d)=>{let f=this.defaultConfig();return f.visibleToasts!==0&&d<n.length-f.visibleToasts?0:s+(a.height||0)},0):0}updateHeight(e,n){n.height=e,this.cdr.markForCheck()}beforeClosedGroupItem(e){e.visible=!1,this.cdr.markForCheck(),this.visibleToasts.length===0&&this.isExpanded?this.toggleToastGroup():this.emiHeightWithGroup(this.isExpanded)}afterClosedGroupItem(e){this.groupChildrenToasts.findIndex(o=>o.id===e.id)>-1&&(this.groupChildrenToastRefs=this.groupChildrenToastRefs.filter(o=>o.getToast().id!==e.id),this.cdr.markForCheck())}toggleToastGroup(){let e=this.isExpanded?"collapse":"expand";this.toggleGroup.emit({byAction:!0,event:e,id:this.toast.id}),this.emiHeightWithGroup(e==="expand")}emiHeightWithGroup(e){requestAnimationFrame(e?()=>{this.height.emit(this.toastBarBase.nativeElement.offsetHeight+this.groupHeight)}:()=>{this.height.emit(this.toastBarBase.nativeElement.offsetHeight)})}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-component"]],viewQuery:function(n,o){if(n&1&&Ce(Vr,7),n&2){let r;N(r=B())&&(o.toastBarBase=r.first)}},inputs:{toast:"toast",offset:[1,"offset"],defaultConfig:[1,"defaultConfig"],toastRef:[1,"toastRef"],toastsAfter:"toastsAfter",isShowingAllToasts:[1,"isShowingAllToasts"]},outputs:{height:"height",beforeClosed:"beforeClosed",afterClosed:"afterClosed",showAllToasts:"showAllToasts",toggleGroup:"toggleGroup"},features:[J],decls:23,vars:29,consts:[["hotToastBarBase",""],[1,"hot-toast-bar-base-container"],[1,"hot-toast-bar-base-wrapper",3,"mouseenter","mouseleave"],[1,"hot-toast-bar-base"],["aria-hidden","true",1,"hot-toast-icon"],[1,"hot-toast-message"],[4,"dynamicView","dynamicViewContext","dynamicViewInjector"],[3,"iconTheme","icon"],[4,"dynamicView"],[3,"theme","type"],["type","button",1,"hot-toast-group-btn",3,"click"],["type","button","aria-label","Close",1,"hot-toast-close-btn",3,"click"],["role","list",1,"hot-toast-bar-base-group"],[3,"height","beforeClosed","afterClosed","toast","offset","toastRef","toastsAfter","defaultConfig","isShowingAllToasts"]],template:function(n,o){n&1&&(h(0,"div",1),c(1,`
  `),h(2,"div",2),A("mouseenter",function(){return o.handleMouseEnter()})("mouseleave",function(){return o.handleMouseLeave()}),c(3,`
    `),h(4,"div",3,0),c(6,`
      `),h(7,"div",4),c(8,`
        `),D(9,Ya,3,1)(10,Xa,3,2),g(),c(11,`

      `),h(12,"div",5),c(13,`
        `),re(14,Ka,1,0,"ng-container",6),c(15,`
      `),g(),c(16,`

      `),D(17,Qa,3,5),D(18,Ja,3,2),g(),c(19,`

    `),D(20,tl,6,4),g(),c(21,`
`),g(),c(22,`
`)),n&2&&(Pe(o.containerPositionStyle),st("hot-toast-theme-"+o.toast.theme),se("--hot-toast-scale",o.scale)("--hot-toast-translate-y",o.translateY),p(2),q("expanded",o.isExpanded),p(2),Pe(o.toastBarBaseStylesSignal()),st(o.toast.className),se("--hot-toast-animation-state",o.isManualClose?"running":"paused")("--hot-toast-exit-animation-state",o.isShowingAllToasts()?"paused":"running")("--hot-toast-exit-animation-delay",o.exitAnimationDelay),Z("aria-live",o.toast.ariaLive)("role",o.toast.role),p(5),E(o.toast.icon!==void 0?9:10),p(5),S("dynamicView",o.toast.message)("dynamicViewContext",o.context)("dynamicViewInjector",o.toastComponentInjector),p(3),E(o.toast.group!=null&&o.toast.group.expandAndCollapsible&&(o.toast.group!=null&&o.toast.group.children)&&o.visibleToasts.length>0?17:-1),p(),E(o.toast.dismissible?18:-1),p(2),E(o.toast.visible?20:-1))},dependencies:[Ti,Nr,Br,fl],encapsulation:2})}}return i})(),Pr=(()=>{class i{constructor(){this.defaultConfig=T(),this.toasts=[],this.toastRefs=[],this.isShowingAllToasts=!1,this._onClosed=new y,this._onGroupToggle=new y,this._onGroupRefAttached=new y,this.onClosed$=this._onClosed.asObservable(),this.onGroupToggle$=this._onGroupToggle.asObservable(),this.onGroupRefAttached$=this._onGroupRefAttached.asObservable(),this.cdr=l(_e),this.toastService=l(ro),this.host=l(k),Se(()=>{if(this.defaultConfig().usePopover)try{this.host.nativeElement.showPopover()}catch(e){In()&&(console.error("Error showing popover"),console.error(e))}})}trackById(e,n){return n.id}getVisibleToasts(e){return this.unGroupedToasts.filter(n=>n.visible&&n.position===e)}get unGroupedToasts(){return this.toasts.filter(e=>e.group?.parent===void 0||e.group?.children===void 0||e.group?.children.length===0)}calculateOffset(e,n){let o=this.getVisibleToasts(n),r=o.findIndex(a=>a.id===e);return r!==-1?o.slice(...this.defaultConfig().reverseOrder?[r+1]:[0,r]).reduce((a,d,f)=>{let m=o.length-1-f;return this.defaultConfig().visibleToasts!==0&&f<o.length-this.defaultConfig().visibleToasts?0:a+(this.defaultConfig().stacking==="vertical"||this.isShowingAllToasts?d.height||0:m*oo+sl)+rl},0):0}updateHeight(e,n){n.height=e,this.cdr.markForCheck()}addToast(e,n){this.toastRefs.push(e);let o=e.getToast();return this.toasts.push(e.getToast()),this.defaultConfig().visibleToasts!==0&&this.unGroupedToasts.length>this.defaultConfig().visibleToasts&&this.toasts.slice(0,this.toasts.length-this.defaultConfig().visibleToasts).forEach(s=>{s.autoClose&&this.closeToast(s.id)}),this.cdr.markForCheck(),this.attachGroupRefs(o,e,n),{dispose:()=>{this.closeToast(o.id)},updateMessage:r=>{o.message=r,this.updateToasts(o),this.cdr.markForCheck()},updateToast:r=>{o=u(u({},o),r),this.updateToasts(o,r),this.cdr.markForCheck()},afterClosed:this.getAfterClosed(o),afterGroupToggled:this.getAfterGroupToggled(o),afterGroupRefsAttached:this.getAfterGroupRefsAttached(o).pipe(Qe(r=>r.groupRefs))}}async attachGroupRefs(e,n,o){let r=[];if(e.group){if(e.group.children){r=await this.createGroupRefs(e,n);let s=this.toastRefs.findIndex(a=>a.getToast().id===e.id);s>-1&&(this.toastRefs[s].groupRefs=r,this.cdr.markForCheck(),this._onGroupRefAttached.next({groupRefs:r,id:e.id}))}else if(e.group.parent&&!o){let a=e.group.parent.getToast(),d=this.toastRefs.findIndex(m=>m.getToast().id===a.id),f=this.toasts.findIndex(m=>m.id===a.id);if(d>-1&&f>-1){this.toastRefs[d].groupRefs.push(n);let m=this.toasts[d].group??{},v=this.toasts[d].group?.children??[];v.push({options:w(u({},e),{type:e.type,message:e.message})}),m.children=v,this.toasts[d].group=u({},m),this.cdr.markForCheck(),this._onGroupRefAttached.next({groupRefs:r,id:a.id})}}}}createGroupRefs(e,n){return new Promise(r=>{let a=e.group.children.map(d=>new Promise(f=>{d.options.group={parent:n},setTimeout(()=>{try{let m=this.toastService.show(d.options.message,d.options,!0);f(m)}catch(m){console.error("Error creating toast",m),f(null)}})}));Promise.all(a).then(d=>r(d))})}closeToast(e){if(e){let n=this.hotToastComponentList.find(o=>o.toast.id===e);n&&(n.close(),this.cdr.markForCheck())}else this.hotToastComponentList.forEach(n=>n.close()),this.cdr.markForCheck()}beforeClosed(e){e.visible=!1,this.cdr.markForCheck()}afterClosed(e){this.toasts.findIndex(o=>o.id===e.id)>-1&&(this._onClosed.next(e),this.toasts=this.toasts.filter(o=>o.id!==e.id),this.toastRefs=this.toastRefs.filter(o=>o.getToast().id!==e.id),this.cdr.markForCheck())}toggleGroup(e){let n=this.toastRefs.findIndex(o=>o.getToast().id===e.id);n>-1&&(this._onGroupToggle.next(e),this.toastRefs[n].groupExpanded=e.event==="expand",this.cdr.markForCheck())}hasToast(e){return this.toasts.findIndex(n=>n.id===e)>-1}showAllToasts(e){this.isShowingAllToasts=e}ngOnDestroy(){if(this.defaultConfig().usePopover)try{this.host.nativeElement.hidePopover()}catch(e){In()&&(console.error("Error hiding popover"),console.error(e))}}getAfterClosed(e){return this.onClosed$.pipe(K(n=>n.id===e.id))}getAfterGroupToggled(e){return this.onGroupToggle$.pipe(K(n=>n.id===e.id))}getAfterGroupRefsAttached(e){return this.onGroupRefAttached$.pipe(K(n=>n.id===e.id))}updateToasts(e,n){this.toasts=this.toasts.map(o=>u(u({},o),o.id===e.id&&u(u({},e),n))),this.cdr.markForCheck()}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275cmp=x({type:i,selectors:[["hot-toast-container"]],viewQuery:function(n,o){if(n&1&&Ce(Or,5),n&2){let r;N(r=B())&&(o.hotToastComponentList=r)}},hostVars:3,hostBindings:function(n,o){n&2&&(Z("popover",o.defaultConfig().usePopover?"manual":void 0),q("hot-toast-container-overlay-popover",o.defaultConfig().usePopover))},inputs:{defaultConfig:[1,"defaultConfig"]},decls:11,vars:0,consts:[[1,"hot-toast-container-overlay"],[1,"hot-toast-container-wrapper"],[3,"showAllToasts","height","beforeClosed","afterClosed","toggleGroup","toast","offset","toastRef","toastsAfter","defaultConfig","isShowingAllToasts"]],template:function(n,o){n&1&&(h(0,"div",0),c(1,`
  `),h(2,"div",1),c(3,`
    `),h(4,"div"),c(5,`
      `),En(6,ol,3,1,null,null,o.trackById,!0),g(),c(8,`
  `),g(),c(9,`
`),g(),c(10,`
`)),n&2&&(p(6),Mn(o.toasts))},dependencies:[Or],styles:[".hot-toast-container-overlay[_ngcontent-%COMP%]{position:fixed;z-index:var(--hot-toast-container-overlay-z-index, 9999);inset:0;pointer-events:none}.hot-toast-container-wrapper[_ngcontent-%COMP%]{position:relative;height:100%}"]})}}return i})(),zt=class{constructor(){this.reverseOrder=!1,this.visibleToasts=5,this.stacking="vertical",this.ariaLive="polite",this.role="status",this.position="top-center",this.autoClose=!0,this.theme="toast",this.attributes={},this.info={content:""},this.success={content:""},this.error={content:""},this.loading={content:""},this.blank={content:""},this.warning={content:""}}},ml=i=>typeof i=="function",pl=i=>typeof i=="function"&&!!i.\u0275cmp,gl=(i,t)=>pl(i)?i:ml(i)?i(t):i,no=class{constructor(){this.storage="local",this.key="ngxpert/hototast-${id}",this.count=1,this.enabled=!1}},_l=new b("HOT_TOAST_CONTAINER_TOKEN"),vl=new b("HOT_TOAST_USE_POPOVER_TOKEN"),ro=(()=>{class i{static{this.nextId=0}constructor(){this._isInitialized=!1,this._defaultGlobalConfig=new zt,this._defaultPersistConfig=new no,this._viewService=l(io),this._platformId=l(jo),this._globalConfig=l(zt,{optional:!0}),this._container=l(_l,{optional:!0}),this._usePopover=l(vl,{optional:!0}),this._document=l(Q),this._globalConfig&&(this._defaultGlobalConfig=u(u({},this._defaultGlobalConfig),this._globalConfig))}get defaultConfig(){return this._defaultGlobalConfig}set defaultConfig(e){this._defaultGlobalConfig=u(u({},this._defaultGlobalConfig),e),this._componentRef&&this._componentRef.setInput("defaultConfig",this._defaultGlobalConfig)}show(e,n,o){return this.createToast({message:e||this._defaultGlobalConfig.blank.content,type:n?.type??"blank",options:u(u({},this._defaultGlobalConfig),n),skipAttachToParent:o})}error(e,n){return this.createToast({message:e||this._defaultGlobalConfig.error.content,type:"error",options:u(u(u({},this._defaultGlobalConfig),this._defaultGlobalConfig?.error),n)})}success(e,n){return this.createToast({message:e||this._defaultGlobalConfig.success.content,type:"success",options:u(u(u({},this._defaultGlobalConfig),this._defaultGlobalConfig?.success),n)})}loading(e,n){return this.createToast({message:e||this._defaultGlobalConfig.loading.content,type:"loading",options:u(u(u({},this._defaultGlobalConfig),this._defaultGlobalConfig?.loading),n)})}warning(e,n){return this.createToast({message:e||this._defaultGlobalConfig.warning.content,type:"warning",options:u(u(u({},this._defaultGlobalConfig),this._defaultGlobalConfig?.warning),n)})}info(e,n){return this.createToast({message:e||this._defaultGlobalConfig.info.content,type:"info",options:u(u(u({},this._defaultGlobalConfig),this._defaultGlobalConfig?.info),n)})}observe(e){return n=>{let o,r=0,s=e.loading??this._defaultGlobalConfig.loading?.content,a=e.success??this._defaultGlobalConfig.success?.content,d=e.error??this._defaultGlobalConfig.error?.content;return Je(()=>(s&&(o=this.createLoadingToast(s),r=Date.now()),n.pipe(Ho(u(u({},a&&{next:f=>{o=this.createOrUpdateToast(e,f,o,"success",r===0?r:Date.now()-r)}}),d&&{error:f=>{o=this.createOrUpdateToast(e,f,o,"error",r===0?r:Date.now()-r)}})))))}}fromForm(e,n){let o,r=async a=>{let d=n[a];if(!d){o?.close(),o=void 0;return}let j=d,{message:f,show:m}=j,v=_n(j,["message","show"]),I=typeof f=="function"?f(e):f,G=al[a],O=u(u({},G),v);if(m)if(await m(e))o?(o.updateMessage(I),o.updateToast(O)):(o=this.show(I,O),o.afterClosed.subscribe(()=>{o=void 0}));else{o?.close(),o=void 0;return}else e.dirty&&e.touched&&(o?(o.updateMessage(I),o.updateToast(O)):(o=this.show(I,O),o.afterClosed.subscribe(()=>{o=void 0})))};r(e.status);let s=new be;return s.add(e.statusChanges.subscribe(a=>r(a))),{close:()=>{s.unsubscribe(),o?.close(),o=void 0}}}close(e){this._componentRef&&this._componentRef.ref.instance.closeToast(e)}init(){if(Jo(this._platformId))return;let e=this._usePopover??!0;if("showPopover"in this._document.body?this._defaultGlobalConfig.usePopover=this._defaultGlobalConfig.usePopover??e:this._defaultGlobalConfig.usePopover=!1,this._container){let n=document.querySelector(this._container);n||(console.warn(`No container element found for selector: ${this._container}, using document.body instead as toast container.`),n=document.body),this._componentRef=this._viewService.createComponent(Pr).setInput("defaultConfig",this._defaultGlobalConfig).appendTo(n)}else this._componentRef=this._viewService.createComponent(Pr).setInput("defaultConfig",this._defaultGlobalConfig).appendTo(document.body)}createOrUpdateToast(e,n,o,r,s){try{let a=null,d={};if({content:a,options:d}=this.getContentAndOptions(r,e[r]||(this._defaultGlobalConfig[r]?this._defaultGlobalConfig[r].content:"")),a=gl(a,n),o){d.data&&(o.data=d.data),o.updateMessage(a);let f=u(u({type:r,duration:s+Ir[r]},d),d.duration&&{duration:s+d.duration});o.updateToast(f)}else this.createToast({message:a,type:r,options:d});return o}catch(a){console.error(a)}}createToast({message:e,type:n,options:o,observableMessages:r,skipAttachToParent:s}){this._isInitialized||(this._isInitialized=!0,this.init());let a=o?.id??`toast-${i.nextId++}`;if(!this.isDuplicate(a)&&(!o.persist?.enabled||o.persist?.enabled&&this.handleStorageValue(a,o))){let d=u({ariaLive:o?.ariaLive??"polite",createdAt:Date.now(),duration:o?.duration??Ir[n],id:a,message:e,role:o?.role??"status",type:n,visible:!0,observableMessages:r??void 0},o);return new Lt(d).appendTo(this._componentRef.ref.instance,s)}}isDuplicate(e){return this._componentRef.ref.instance.hasToast(e)}handleStorageValue(e,n){let o=1,r=u(u({},this._defaultPersistConfig),n.persist),s=r.storage==="local"?localStorage:sessionStorage,a=r.key.replace(/\${id}/g,e),d=s.getItem(a);return d?(d=parseInt(d,10),d>0?o=d-1:o=d):o=r.count,s.setItem(a,o.toString()),o}getContentAndOptions(e,n){var s;let o,r=u(u({},this._defaultGlobalConfig),this._defaultGlobalConfig[e]);if(typeof n=="string"||Bt(n)||qe(n))o=n;else{let a;s=n,{content:o}=s,a=_n(s,["content"]),r=u(u({},r),a)}return{content:o,options:r}}createLoadingToast(e){let n=null,o={};return{content:n,options:o}=this.getContentAndOptions("loading",e),this.loading(n,o)}static{this.\u0275fac=function(n){return new(n||i)}}static{this.\u0275prov=Te({token:i,factory:i.\u0275fac,providedIn:"root"})}}return i})();function Mc(i){return xn([{provide:zt,useValue:i}])}var Fi=class i{toaster=l(ro);success(t){this.toaster.success(t)}error(t){this.toaster.error(t)}static \u0275fac=function(e){return new(e||i)};static \u0275prov=Te({token:i,factory:i.\u0275fac,providedIn:"root"})};var yl=20,so=(()=>{class i{_ngZone=l(R);_platform=l(ee);_renderer=l(De).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new y;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let n=this.scrollContainers.get(e);n&&(n.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=yl){return this._platform.isBrowser?new ei(n=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let o=e>0?this._scrolled.pipe(bn(e)).subscribe(n):this._scrolled.subscribe(n);return this._scrolledCount++,()=>{o.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):Lo()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,n)=>this.deregister(n)),this._scrolled.complete()}ancestorScrolled(e,n){let o=this.getAncestorScrollContainers(e);return this.scrolled(n).pipe(K(r=>!r||o.indexOf(r)>-1))}getAncestorScrollContainers(e){let n=[];return this.scrollContainers.forEach((o,r)=>{this._targetContainsElement(r,e)&&n.push(r)}),n}_targetContainsElement(e,n){let o=Ft(n),r=e.getElementRef().nativeElement;do if(o==r)return!0;while(o=o.parentElement);return!1}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})(),tu=(()=>{class i{elementRef=l(k);scrollDispatcher=l(so);ngZone=l(R);dir=l(Ee,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new y;_renderer=l(W);_cleanupScroll;_elementScrolled=new y;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let n=this.elementRef.nativeElement,o=this.dir&&this.dir.value=="rtl";e.left==null&&(e.left=o?e.end:e.start),e.right==null&&(e.right=o?e.start:e.end),e.bottom!=null&&(e.top=n.scrollHeight-n.clientHeight-e.bottom),o&&lt()!=at.NORMAL?(e.left!=null&&(e.right=n.scrollWidth-n.clientWidth-e.left),lt()==at.INVERTED?e.left=e.right:lt()==at.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=n.scrollWidth-n.clientWidth-e.right),this._applyScrollToOptions(e)}_applyScrollToOptions(e){let n=this.elementRef.nativeElement;di()?n.scrollTo(e):(e.top!=null&&(n.scrollTop=e.top),e.left!=null&&(n.scrollLeft=e.left))}measureScrollOffset(e){let n="left",o="right",r=this.elementRef.nativeElement;if(e=="top")return r.scrollTop;if(e=="bottom")return r.scrollHeight-r.clientHeight-r.scrollTop;let s=this.dir&&this.dir.value=="rtl";return e=="start"?e=s?o:n:e=="end"&&(e=s?n:o),s&&lt()==at.INVERTED?e==n?r.scrollWidth-r.clientWidth-r.scrollLeft:r.scrollLeft:s&&lt()==at.NEGATED?e==n?r.scrollLeft+r.scrollWidth-r.clientWidth:-r.scrollLeft:e==n?r.scrollLeft:r.scrollWidth-r.clientWidth-r.scrollLeft}static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return i})(),bl=20,Ii=(()=>{class i{_platform=l(ee);_listeners;_viewportSize=null;_change=new y;_document=l(Q);constructor(){let e=l(R),n=l(De).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let o=r=>this._change.next(r);this._listeners=[n.listen("window","resize",o),n.listen("window","orientationchange",o)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:n,height:o}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+o,right:e.left+n,height:o,width:n}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,n=this._getWindow(),o=e.documentElement,r=o.getBoundingClientRect(),s=-r.top||e.body?.scrollTop||n.scrollY||o.scrollTop||0,a=-r.left||e.body?.scrollLeft||n.scrollX||o.scrollLeft||0;return{top:s,left:a}}change(e=bl){return e>0?this._change.pipe(bn(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})();var Ht=class{_attachedHost=null;attach(t){return this._attachedHost=t,t.attach(this)}detach(){let t=this._attachedHost;t!=null&&(this._attachedHost=null,t.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(t){this._attachedHost=t}},mt=class extends Ht{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(t,e,n,o,r,s){super(),this.component=t,this.viewContainerRef=e,this.injector=n,this.projectableNodes=o,this.bindings=r||null,this.directives=s||null}},pt=class extends Ht{templateRef;viewContainerRef;context;injector;constructor(t,e,n,o){super(),this.templateRef=t,this.viewContainerRef=e,this.context=n,this.injector=o}get origin(){return this.templateRef.elementRef}attach(t,e=this.context){return this.context=e,super.attach(t)}detach(){return this.context=void 0,super.detach()}},ao=class extends Ht{element;constructor(t){super(),this.element=t instanceof k?t.nativeElement:t}},gt=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(t){if(t instanceof mt)return this._attachedPortal=t,this.attachComponentPortal(t);if(t instanceof pt)return this._attachedPortal=t,this.attachTemplatePortal(t);if(this.attachDomPortal&&t instanceof ao)return this._attachedPortal=t,this.attachDomPortal(t)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(t){this._disposeFn=t}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},Oi=class extends gt{outletElement;_appRef;_defaultInjector;constructor(t,e,n){super(),this.outletElement=t,this._appRef=e,this._defaultInjector=n}attachComponentPortal(t){let e;if(t.viewContainerRef){let n=t.injector||t.viewContainerRef.injector,o=n.get(Dn,null,{optional:!0})||void 0;e=t.viewContainerRef.createComponent(t.component,{index:t.viewContainerRef.length,injector:n,ngModuleRef:o,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),this.setDisposeFn(()=>e.destroy())}else{let n=this._appRef,o=t.injector||this._defaultInjector||M.NULL,r=o.get(tt,n.injector);e=oi(t.component,{elementInjector:o,environmentInjector:r,projectableNodes:t.projectableNodes||void 0,bindings:t.bindings||void 0,directives:t.directives||void 0}),n.attachView(e.hostView),this.setDisposeFn(()=>{n.viewCount>0&&n.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=t,e}attachTemplatePortal(t){let e=t.viewContainerRef,n=e.createEmbeddedView(t.templateRef,t.context,{injector:t.injector});return n.rootNodes.forEach(o=>this.outletElement.appendChild(o)),n.detectChanges(),this.setDisposeFn(()=>{let o=e.indexOf(n);o!==-1&&e.remove(o)}),this._attachedPortal=t,n}attachDomPortal=t=>{let e=t.element;e.parentNode;let n=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(n,e),this.outletElement.appendChild(e),this._attachedPortal=t,super.setDisposeFn(()=>{n.parentNode&&n.parentNode.replaceChild(e,n)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(t){return t.hostView.rootNodes[0]}};var jt=(()=>{class i extends gt{_moduleRef=l(Dn,{optional:!0});_document=l(Q);_viewContainerRef=l(it);_isInitialized=!1;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new ne;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let n=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,o=n.createComponent(e.component,{index:n.length,injector:e.injector||n.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return n!==this._viewContainerRef&&this._getRootNode().appendChild(o.hostView.rootNodes[0]),super.setDisposeFn(()=>o.destroy()),this._attachedPortal=e,this._attachedRef=o,this.attached.emit(o),o}attachTemplatePortal(e){e.setAttachedHost(this);let n=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=n,this.attached.emit(n),n}attachDomPortal=e=>{let n=e.element;n.parentNode;let o=this._document.createComment("dom-portal");e.setAttachedHost(this),n.parentNode.insertBefore(o,n),this._getRootNode().appendChild(n),this._attachedPortal=e,super.setDisposeFn(()=>{o.parentNode&&o.parentNode.replaceChild(n,o)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=(()=>{let e;return function(o){return(e||(e=xe(i)))(o||i)}})();static \u0275dir=C({type:i,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[$]})}return i})();var Lr=di();function Ut(i){return new Pi(i.get(Ii),i.get(Q))}var Pi=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(t,e){this._viewportRuler=t,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let t=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=t.style.left||"",this._previousHTMLStyles.top=t.style.top||"",t.style.left=H(-this._previousScrollPosition.left),t.style.top=H(-this._previousScrollPosition.top),t.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let t=this._document.documentElement,e=this._document.body,n=t.style,o=e.style,r=n.scrollBehavior||"",s=o.scrollBehavior||"";this._isEnabled=!1,n.left=this._previousHTMLStyles.left,n.top=this._previousHTMLStyles.top,t.classList.remove("cdk-global-scrollblock"),Lr&&(n.scrollBehavior=o.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),Lr&&(n.scrollBehavior=r,o.scrollBehavior=s)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,n=this._viewportRuler.getViewportSize();return e.scrollHeight>n.height||e.scrollWidth>n.width}};var Vi=class{enable(){}disable(){}attach(){}};function lo(i,t){return t.some(e=>{let n=i.bottom<e.top,o=i.top>e.bottom,r=i.right<e.left,s=i.left>e.right;return n||o||r||s})}function zr(i,t){return t.some(e=>{let n=i.top<e.top,o=i.bottom>e.bottom,r=i.left<e.left,s=i.right>e.right;return n||o||r||s})}function Cl(i,t){return new Ni(i.get(so),i.get(Ii),i.get(R),t)}var Ni=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(t,e,n,o){this._scrollDispatcher=t,this._viewportRuler=e,this._ngZone=n,this._config=o}attach(t){this._overlayRef,this._overlayRef=t}enable(){if(!this._scrollSubscription){let t=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(t).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:n,height:o}=this._viewportRuler.getViewportSize();lo(e,[{width:n,height:o,bottom:o,right:n,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}};var _t=class{positionStrategy;scrollStrategy=new Vi;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(t){if(t){let e=Object.keys(t);for(let n of e)t[n]!==void 0&&(this[n]=t[n])}}};var Bi=class{connectionPair;scrollableViewProperties;constructor(t,e){this.connectionPair=t,this.scrollableViewProperties=e}};var $r=(()=>{class i{_attachedOverlays=[];_document=l(Q);_isAttached=!1;ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let n=this._attachedOverlays.indexOf(e);n>-1&&this._attachedOverlays.splice(n,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,n,o){return o.observers.length<1?!1:e.eventPredicate?e.eventPredicate(n):!0}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})(),Zr=(()=>{class i extends $r{_ngZone=l(R);_renderer=l(De).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let n=this._attachedOverlays;for(let o=n.length-1;o>-1;o--){let r=n[o];if(this.canReceiveEvent(r,e,r._keydownEvents)){this._ngZone.run(()=>r._keydownEvents.next(e));break}}};static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})(),Yr=(()=>{class i extends $r{_platform=l(ee);_ngZone=l(R);_renderer=l(De).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let n=this._document.body,o={capture:!0},r=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[r.listen(n,"pointerdown",this._pointerDownListener,o),r.listen(n,"click",this._clickListener,o),r.listen(n,"auxclick",this._clickListener,o),r.listen(n,"contextmenu",this._clickListener,o)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=n.style.cursor,n.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=Pn(e)};_clickListener=e=>{let n=Pn(e),o=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:n;this._pointerDownEventTarget=null;let r=this._attachedOverlays.slice();for(let s=r.length-1;s>-1;s--){let a=r[s],d=a._outsidePointerEvents;if(!(!a.hasAttached()||!this.canReceiveEvent(a,e,d))){if(Hr(a.overlayElement,n)||Hr(a.overlayElement,o))break;this._ngZone?this._ngZone.run(()=>d.next(e)):d.next(e)}}};static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})();function Hr(i,t){let e=typeof ShadowRoot<"u"&&ShadowRoot,n=t;for(;n;){if(n===i)return!0;n=e&&n instanceof ShadowRoot?n.host:n.parentNode}return!1}var Xr=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(n,o){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return i})(),Hi=(()=>{class i{_platform=l(ee);_containerElement;_document=l(Q);_styleLoader=l(Rt);ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||Vn()){let o=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let r=0;r<o.length;r++)o[r].remove()}let n=this._document.createElement("div");n.classList.add(e),Vn()?n.setAttribute("platform","test"):this._platform.isBrowser||n.setAttribute("platform","server"),this._document.body.appendChild(n),this._containerElement=n}_loadStyles(){this._styleLoader.load(Xr)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})(),co=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(t,e,n,o){this._renderer=e,this._ngZone=n,this.element=t.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",o)}detach(){this._ngZone.runOutsideAngular(()=>{let t=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(t,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),t.style.pointerEvents="none",t.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function uo(i){return i&&i.nodeType===1}var vt=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new y;_attachments=new y;_detachments=new y;_positionStrategy;_scrollStrategy;_locationChanges=be.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new y;_outsidePointerEvents=new y;_afterNextRenderRef;constructor(t,e,n,o,r,s,a,d,f,m=!1,v,I){this._portalOutlet=t,this._host=e,this._pane=n,this._config=o,this._ngZone=r,this._keyboardDispatcher=s,this._document=a,this._location=d,this._outsideClickDispatcher=f,this._animationsDisabled=m,this._injector=v,this._renderer=I,o.scrollStrategy&&(this._scrollStrategy=o.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=o.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(t){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(t);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Se(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let t=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),t}dispose(){if(this._disposed)return;let t=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,t&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(t){t!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=t,this.hasAttached()&&(t.attach(this),this.updatePosition()))}updateSize(t){this._config=u(u({},this._config),t),this._updateElementSize()}setDirection(t){this._config=w(u({},this._config),{direction:t}),this._updateElementDirection()}addPanelClass(t){this._pane&&this._toggleClasses(this._pane,t,!0)}removePanelClass(t){this._pane&&this._toggleClasses(this._pane,t,!1)}getDirection(){let t=this._config.direction;return t?typeof t=="string"?t:t.value:"ltr"}updateScrollStrategy(t){t!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=t,this.hasAttached()&&(t.attach(this),t.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let t=this._pane.style;t.width=H(this._config.width),t.height=H(this._config.height),t.minWidth=H(this._config.minWidth),t.minHeight=H(this._config.minHeight),t.maxWidth=H(this._config.maxWidth),t.maxHeight=H(this._config.maxHeight)}_togglePointerEvents(t){this._pane.style.pointerEvents=t?"":"none"}_attachHost(){if(!this._host.parentElement){let t=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;uo(t)?t.after(this._host):t?.type==="parent"?t.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch{}}_attachBackdrop(){let t="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new co(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(t))}):this._backdropRef.element.classList.add(t)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(t,e,n){let o=Nn(e||[]).filter(r=>!!r);o.length&&(n?t.classList.add(...o):t.classList.remove(...o))}_detachContentWhenEmpty(){let t=!1;try{this._detachContentAfterRenderRef=Se(()=>{t=!0,this._detachContent()},{injector:this._injector})}catch(e){if(t)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let t=this._scrollStrategy;t?.disable(),t?.detach?.()}},jr="cdk-overlay-connected-position-bounding-box",wl=/([A-Za-z%]+)$/;function xl(i,t){return new Li(t,i.get(Ii),i.get(Q),i.get(ee),i.get(Hi))}var Li=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new y;_resizeSubscription=be.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(t,e,n,o,r){this._viewportRuler=e,this._document=n,this._platform=o,this._overlayContainer=r,this.setOrigin(t)}attach(t){this._overlayRef&&this._overlayRef,this._validatePositions(),t.hostElement.classList.add(jr),this._overlayRef=t,this._boundingBox=t.hostElement,this._pane=t.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let t=this._originRect,e=this._overlayRect,n=this._viewportRect,o=this._containerRect,r=[],s;for(let a of this._preferredPositions){let d=this._getOriginPoint(t,o,a),f=this._getOverlayPoint(d,e,a),m=this._getOverlayFit(f,e,n,a);if(m.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(a,d);return}if(this._canFitWithFlexibleDimensions(m,f,n)){r.push({position:a,origin:d,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(d,a)});continue}(!s||s.overlayFit.visibleArea<m.visibleArea)&&(s={overlayFit:m,overlayPoint:f,originPoint:d,position:a,overlayRect:e})}if(r.length){let a=null,d=-1;for(let f of r){let m=f.boundingBoxRect.width*f.boundingBoxRect.height*(f.position.weight||1);m>d&&(d=m,a=f)}this._isPushed=!1,this._applyPosition(a.position,a.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(s.position,s.originPoint);return}this._applyPosition(s.position,s.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&$e(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(jr),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let t=this._lastPosition;t?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(t,this._getOriginPoint(this._originRect,this._containerRect,t))):this.apply()}withScrollableContainers(t){return this._scrollables=t,this}withPositions(t){return this._preferredPositions=t,t.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(t){return this._viewportMargin=t,this}withFlexibleDimensions(t=!0){return this._hasFlexibleDimensions=t,this}withGrowAfterOpen(t=!0){return this._growAfterOpen=t,this}withPush(t=!0){return this._canPush=t,this}withLockedPosition(t=!0){return this._positionLocked=t,this}setOrigin(t){return this._origin=t,this}withDefaultOffsetX(t){return this._offsetX=t,this}withDefaultOffsetY(t){return this._offsetY=t,this}withTransformOriginOn(t){return this._transformOriginSelector=t,this}withPopoverLocation(t){return this._popoverLocation=t,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof k?this._origin.nativeElement:uo(this._origin)?this._origin:null}_getOriginPoint(t,e,n){let o;if(n.originX=="center")o=t.left+t.width/2;else{let s=this._isRtl()?t.right:t.left,a=this._isRtl()?t.left:t.right;o=n.originX=="start"?s:a}e.left<0&&(o-=e.left);let r;return n.originY=="center"?r=t.top+t.height/2:r=n.originY=="top"?t.top:t.bottom,e.top<0&&(r-=e.top),{x:o,y:r}}_getOverlayPoint(t,e,n){let o;n.overlayX=="center"?o=-e.width/2:n.overlayX==="start"?o=this._isRtl()?-e.width:0:o=this._isRtl()?0:-e.width;let r;return n.overlayY=="center"?r=-e.height/2:r=n.overlayY=="top"?0:-e.height,{x:t.x+o,y:t.y+r}}_getOverlayFit(t,e,n,o){let r=Gr(e),{x:s,y:a}=t,d=this._getOffset(o,"x"),f=this._getOffset(o,"y");d&&(s+=d),f&&(a+=f);let m=0-s,v=s+r.width-n.width,I=0-a,G=a+r.height-n.height,O=this._subtractOverflows(r.width,m,v),j=this._subtractOverflows(r.height,I,G),Et=O*j;return{visibleArea:Et,isCompletelyWithinViewport:r.width*r.height===Et,fitsInViewportVertically:j===r.height,fitsInViewportHorizontally:O==r.width}}_canFitWithFlexibleDimensions(t,e,n){if(this._hasFlexibleDimensions){let o=n.bottom-e.y,r=n.right-e.x,s=Ur(this._overlayRef.getConfig().minHeight),a=Ur(this._overlayRef.getConfig().minWidth),d=t.fitsInViewportVertically||s!=null&&s<=o,f=t.fitsInViewportHorizontally||a!=null&&a<=r;return d&&f}return!1}_pushOverlayOnScreen(t,e,n){if(this._previousPushAmount&&this._positionLocked)return{x:t.x+this._previousPushAmount.x,y:t.y+this._previousPushAmount.y};let o=Gr(e),r=this._viewportRect,s=Math.max(t.x+o.width-r.width,0),a=Math.max(t.y+o.height-r.height,0),d=Math.max(r.top-n.top-t.y,0),f=Math.max(r.left-n.left-t.x,0),m=0,v=0;return o.width<=r.width?m=f||-s:m=t.x<this._getViewportMarginStart()?r.left-n.left-t.x:0,o.height<=r.height?v=d||-a:v=t.y<this._getViewportMarginTop()?r.top-n.top-t.y:0,this._previousPushAmount={x:m,y:v},{x:t.x+m,y:t.y+v}}_applyPosition(t,e){if(this._setTransformOrigin(t),this._setOverlayElementStyles(e,t),this._setBoundingBoxStyles(e,t),t.panelClass&&this._addPanelClasses(t.panelClass),this._positionChanges.observers.length){let n=this._getScrollVisibility();if(t!==this._lastPosition||!this._lastScrollVisibility||!Sl(this._lastScrollVisibility,n)){let o=new Bi(t,n);this._positionChanges.next(o)}this._lastScrollVisibility=n}this._lastPosition=t,this._isInitialRender=!1}_setTransformOrigin(t){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),n,o=t.overlayY;t.overlayX==="center"?n="center":this._isRtl()?n=t.overlayX==="start"?"right":"left":n=t.overlayX==="start"?"left":"right";for(let r=0;r<e.length;r++)e[r].style.transformOrigin=`${n} ${o}`}_calculateBoundingBoxRect(t,e){let n=this._viewportRect,o=this._isRtl(),r,s,a;if(e.overlayY==="top")s=t.y,r=n.height-s+this._getViewportMarginBottom();else if(e.overlayY==="bottom")a=n.height-t.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),r=n.height-a+this._getViewportMarginTop();else{let G=Math.min(n.bottom-t.y+n.top,t.y),O=this._lastBoundingBoxSize.height;r=G*2,s=t.y-G,r>O&&!this._isInitialRender&&!this._growAfterOpen&&(s=t.y-O/2)}let d=e.overlayX==="start"&&!o||e.overlayX==="end"&&o,f=e.overlayX==="end"&&!o||e.overlayX==="start"&&o,m,v,I;if(f)I=n.width-t.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),m=t.x-this._getViewportMarginStart();else if(d)v=t.x,m=n.right-t.x-this._getViewportMarginEnd();else{let G=Math.min(n.right-t.x+n.left,t.x),O=this._lastBoundingBoxSize.width;m=G*2,v=t.x-G,m>O&&!this._isInitialRender&&!this._growAfterOpen&&(v=t.x-O/2)}return{top:s,left:v,bottom:a,right:I,width:m,height:r}}_setBoundingBoxStyles(t,e){let n=this._calculateBoundingBoxRect(t,e);!this._isInitialRender&&!this._growAfterOpen&&(n.height=Math.min(n.height,this._lastBoundingBoxSize.height),n.width=Math.min(n.width,this._lastBoundingBoxSize.width));let o={};if(this._hasExactPosition())o.top=o.left="0",o.bottom=o.right="auto",o.maxHeight=o.maxWidth="",o.width=o.height="100%";else{let r=this._overlayRef.getConfig().maxHeight,s=this._overlayRef.getConfig().maxWidth;o.width=H(n.width),o.height=H(n.height),o.top=H(n.top)||"auto",o.bottom=H(n.bottom)||"auto",o.left=H(n.left)||"auto",o.right=H(n.right)||"auto",e.overlayX==="center"?o.alignItems="center":o.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?o.justifyContent="center":o.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",r&&(o.maxHeight=H(r)),s&&(o.maxWidth=H(s))}this._lastBoundingBoxSize=n,$e(this._boundingBox.style,o)}_resetBoundingBoxStyles(){$e(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){$e(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(t,e){let n={},o=this._hasExactPosition(),r=this._hasFlexibleDimensions,s=this._overlayRef.getConfig();if(o){let m=this._viewportRuler.getViewportScrollPosition();$e(n,this._getExactOverlayY(e,t,m)),$e(n,this._getExactOverlayX(e,t,m))}else n.position="static";let a="",d=this._getOffset(e,"x"),f=this._getOffset(e,"y");d&&(a+=`translateX(${d}px) `),f&&(a+=`translateY(${f}px)`),n.transform=a.trim(),s.maxHeight&&(o?n.maxHeight=H(s.maxHeight):r&&(n.maxHeight="")),s.maxWidth&&(o?n.maxWidth=H(s.maxWidth):r&&(n.maxWidth="")),$e(this._pane.style,n)}_getExactOverlayY(t,e,n){let o={top:"",bottom:""},r=this._getOverlayPoint(e,this._overlayRect,t);if(this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,n)),t.overlayY==="bottom"){let s=this._document.documentElement.clientHeight;o.bottom=`${s-(r.y+this._overlayRect.height)}px`}else o.top=H(r.y);return o}_getExactOverlayX(t,e,n){let o={left:"",right:""},r=this._getOverlayPoint(e,this._overlayRect,t);this._isPushed&&(r=this._pushOverlayOnScreen(r,this._overlayRect,n));let s;if(this._isRtl()?s=t.overlayX==="end"?"left":"right":s=t.overlayX==="end"?"right":"left",s==="right"){let a=this._document.documentElement.clientWidth;o.right=`${a-(r.x+this._overlayRect.width)}px`}else o.left=H(r.x);return o}_getScrollVisibility(){let t=this._getOriginRect(),e=this._pane.getBoundingClientRect(),n=this._scrollables.map(o=>o.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:zr(t,n),isOriginOutsideView:lo(t,n),isOverlayClipped:zr(e,n),isOverlayOutsideView:lo(e,n)}}_subtractOverflows(t,...e){return e.reduce((n,o)=>n-Math.max(o,0),t)}_getNarrowedViewportRect(){let t=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,n=this._viewportRuler.getViewportScrollPosition();return{top:n.top+this._getViewportMarginTop(),left:n.left+this._getViewportMarginStart(),right:n.left+t-this._getViewportMarginEnd(),bottom:n.top+e-this._getViewportMarginBottom(),width:t-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(t,e){return e==="x"?t.offsetX==null?this._offsetX:t.offsetX:t.offsetY==null?this._offsetY:t.offsetY}_validatePositions(){}_addPanelClasses(t){this._pane&&Nn(t).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(t=>{this._pane.classList.remove(t)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let t=this._origin;if(t instanceof k)return t.nativeElement.getBoundingClientRect();if(t instanceof Element)return t.getBoundingClientRect();let e=t.width||0,n=t.height||0;return{top:t.y,bottom:t.y+n,left:t.x,right:t.x+e,height:n,width:e}}_getContainerRect(){let t=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();t&&(e.style.display="block");let n=e.getBoundingClientRect();return t&&(e.style.display=""),n}};function $e(i,t){for(let e in t)t.hasOwnProperty(e)&&(i[e]=t[e]);return i}function Ur(i){if(typeof i!="number"&&i!=null){let[t,e]=i.split(wl);return!e||e==="px"?parseFloat(t):null}return i||null}function Gr(i){return{top:Math.floor(i.top),right:Math.floor(i.right),bottom:Math.floor(i.bottom),left:Math.floor(i.left),width:Math.floor(i.width),height:Math.floor(i.height)}}function Sl(i,t){return i===t?!0:i.isOriginClipped===t.isOriginClipped&&i.isOriginOutsideView===t.isOriginOutsideView&&i.isOverlayClipped===t.isOverlayClipped&&i.isOverlayOutsideView===t.isOverlayOutsideView}var Wr="cdk-global-overlay-wrapper";function Gt(i){return new zi}var zi=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(t){let e=t.getConfig();this._overlayRef=t,this._width&&!e.width&&t.updateSize({width:this._width}),this._height&&!e.height&&t.updateSize({height:this._height}),t.hostElement.classList.add(Wr),this._isDisposed=!1}top(t=""){return this._bottomOffset="",this._topOffset=t,this._alignItems="flex-start",this}left(t=""){return this._xOffset=t,this._xPosition="left",this}bottom(t=""){return this._topOffset="",this._bottomOffset=t,this._alignItems="flex-end",this}right(t=""){return this._xOffset=t,this._xPosition="right",this}start(t=""){return this._xOffset=t,this._xPosition="start",this}end(t=""){return this._xOffset=t,this._xPosition="end",this}width(t=""){return this._overlayRef?this._overlayRef.updateSize({width:t}):this._width=t,this}height(t=""){return this._overlayRef?this._overlayRef.updateSize({height:t}):this._height=t,this}centerHorizontally(t=""){return this.left(t),this._xPosition="center",this}centerVertically(t=""){return this.top(t),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let t=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,n=this._overlayRef.getConfig(),{width:o,height:r,maxWidth:s,maxHeight:a}=n,d=(o==="100%"||o==="100vw")&&(!s||s==="100%"||s==="100vw"),f=(r==="100%"||r==="100vh")&&(!a||a==="100%"||a==="100vh"),m=this._xPosition,v=this._xOffset,I=this._overlayRef.getConfig().direction==="rtl",G="",O="",j="";d?j="flex-start":m==="center"?(j="center",I?O=v:G=v):I?m==="left"||m==="end"?(j="flex-end",G=v):(m==="right"||m==="start")&&(j="flex-start",O=v):m==="left"||m==="start"?(j="flex-start",G=v):(m==="right"||m==="end")&&(j="flex-end",O=v),t.position=this._cssPosition,t.marginLeft=d?"0":G,t.marginTop=f?"0":this._topOffset,t.marginBottom=this._bottomOffset,t.marginRight=d?"0":O,e.justifyContent=j,e.alignItems=f?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let t=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,n=e.style;e.classList.remove(Wr),n.justifyContent=n.alignItems=t.marginTop=t.marginBottom=t.marginLeft=t.marginRight=t.position="",this._overlayRef=null,this._isDisposed=!0}};var Kr=new b("OVERLAY_DEFAULT_CONFIG");function ho(i,t){i.get(Rt).load(Xr);let e=i.get(Hi),n=i.get(Q),o=i.get(ve),r=i.get(nt),s=i.get(Ee),a=i.get(W,null,{optional:!0})||i.get(De).createRenderer(null,null),d=new _t(t),f=i.get(Kr,null,{optional:!0})?.usePopover??!0;d.direction=d.direction||s.value,!n.body||!("showPopover"in n.body)?d.usePopover=!1:d.usePopover=t?.usePopover??f;let m=n.createElement("div"),v=n.createElement("div");m.id=o.getId("cdk-overlay-"),m.classList.add("cdk-overlay-pane"),v.appendChild(m),d.usePopover&&(v.setAttribute("popover","manual"),v.classList.add("cdk-overlay-popover"));let I=d.usePopover?d.positionStrategy?.getPopoverInsertionPoint?.():null;return uo(I)?I.after(v):I?.type==="parent"?I.element.appendChild(v):e.getContainerElement().appendChild(v),new vt(new Oi(m,r,i),v,m,d,i.get(R),i.get(Zr),n,i.get(Ko),i.get(Yr),t?.disableAnimations??i.get(Uo,null,{optional:!0})==="NoopAnimations",i.get(tt),a)}function Dl(i,t){}var Ne=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext;bindings};var mo=(()=>{class i extends gt{_elementRef=l(k);_focusTrapFactory=l(or);_config;_interactivityChecker=l(nr);_ngZone=l(R);_focusMonitor=l(tr);_renderer=l(W);_changeDetectorRef=l(_e);_injector=l(M);_platform=l(ee);_document=l(Q);_portalOutlet;_focusTrapped=new y;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=l(Ne,{optional:!0})||new Ne,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let n=this._ariaLabelledByQueue.indexOf(e);n>-1&&(this._ariaLabelledByQueue.splice(n,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let n=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),n}attachTemplatePortal(e){this._portalOutlet.hasAttached();let n=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),n}attachDomPortal=e=>{this._portalOutlet.hasAttached();let n=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),n};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,n){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let o=()=>{r(),s(),e.removeAttribute("tabindex")},r=this._renderer.listen(e,"blur",o),s=this._renderer.listen(e,"mousedown",o)})),e.focus(n)}_focusByCssSelector(e,n){let o=this._elementRef.nativeElement.querySelector(e);o&&this._forceFocus(o,n)}_trapFocus(e){this._isDestroyed||Se(()=>{let n=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case"dialog":this._containsFocus()||n.focus(e);break;case!0:case"first-tabbable":this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',e);break;default:this._focusByCssSelector(this._config.autoFocus,e);break}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,n=null;if(typeof e=="string"?n=this._document.querySelector(e):typeof e=="boolean"?n=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(n=e),this._config.restoreFocus&&n&&typeof n.focus=="function"){let o=li(),r=this._elementRef.nativeElement;(!o||o===this._document.body||o===r||r.contains(o))&&(this._focusMonitor?(this._focusMonitor.focusVia(n,this._closeInteractionType),this._closeInteractionType=null):n.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,n=li();return e===n||e.contains(n)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=li()))}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["cdk-dialog-container"]],viewQuery:function(n,o){if(n&1&&Ce(jt,7),n&2){let r;N(r=B())&&(o._portalOutlet=r.first)}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(n,o){n&2&&Z("id",o._config.id||null)("role",o._config.role)("aria-modal",o._config.ariaModal)("aria-labelledby",o._config.ariaLabel?null:o._ariaLabelledByQueue[0])("aria-label",o._config.ariaLabel)("aria-describedby",o._config.ariaDescribedBy||null)},features:[$],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(n,o){n&1&&re(0,Dl,0,0,"ng-template",0)},dependencies:[jt],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})}return i})(),Wt=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new y;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(t,e){this.overlayRef=t,this.config=e,this.disableClose=e.disableClose,this.backdropClick=t.backdropClick(),this.keydownEvents=t.keydownEvents(),this.outsidePointerEvents=t.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(n=>{n.keyCode===27&&!this.disableClose&&!ci(n)&&(n.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=t.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(t,e){if(this._canClose(t)){let n=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),n.next(t),n.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(t="",e=""){return this.overlayRef.updateSize({width:t,height:e}),this}addPanelClass(t){return this.overlayRef.addPanelClass(t),this}removePanelClass(t){return this.overlayRef.removePanelClass(t),this}_canClose(t){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(t,e,this.componentInstance))}},El=new b("DialogScrollStrategy",{providedIn:"root",factory:()=>{let i=l(M);return()=>Ut(i)}}),Ml=new b("DialogData"),Al=new b("DefaultDialogConfig");function Tl(i){let t=V(i),e=new ne;return{valueSignal:t,get value(){return t()},change:e,ngOnDestroy(){e.complete()}}}var es=(()=>{class i{_injector=l(M);_defaultOptions=l(Al,{optional:!0});_parentDialog=l(i,{optional:!0,skipSelf:!0});_overlayContainer=l(Hi);_idGenerator=l(ve);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new y;_afterOpenedAtThisLevel=new y;_ariaHiddenElements=new Map;_scrollStrategy=l(El);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=Je(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(je(void 0)));open(e,n){let o=this._defaultOptions||new Ne;n=u(u({},o),n),n.id=n.id||this._idGenerator.getId("cdk-dialog-"),n.id&&this.getDialogById(n.id);let r=this._getOverlayConfig(n),s=ho(this._injector,r),a=new Wt(s,n),d=this._attachContainer(s,a,n);if(a.containerInstance=d,!this.openDialogs.length){let f=this._overlayContainer.getContainerElement();d._focusTrapped?d._focusTrapped.pipe(et(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(f)}):this._hideNonDialogContentFromAssistiveTechnology(f)}return this._attachDialogContent(e,a,d,n),this.openDialogs.push(a),a.closed.subscribe(()=>this._removeOpenDialog(a,!0)),this.afterOpened.next(a),a}closeAll(){fo(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(n=>n.id===e)}ngOnDestroy(){fo(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),fo(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let n=new _t({positionStrategy:e.positionStrategy||Gt().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(n.backdropClass=e.backdropClass),n}_attachContainer(e,n,o){let r=o.injector||o.viewContainerRef?.injector,s=[{provide:Ne,useValue:o},{provide:Wt,useValue:n},{provide:vt,useValue:e}],a;o.container?typeof o.container=="function"?a=o.container:(a=o.container.type,s.push(...o.container.providers(o))):a=mo;let d=new mt(a,o.viewContainerRef,M.create({parent:r||this._injector,providers:s}));return e.attach(d).instance}_attachDialogContent(e,n,o,r){if(e instanceof ke){let s=this._createInjector(r,n,o,void 0),a={$implicit:r.data,dialogRef:n};r.templateContext&&(a=u(u({},a),typeof r.templateContext=="function"?r.templateContext():r.templateContext)),o.attachTemplatePortal(new pt(e,null,a,s))}else{let s=this._createInjector(r,n,o,this._injector),a=o.attachComponentPortal(new mt(e,r.viewContainerRef,s,null,r.bindings));n.componentRef=a,n.componentInstance=a.instance}}_createInjector(e,n,o,r){let s=e.injector||e.viewContainerRef?.injector,a=[{provide:Ml,useValue:e.data},{provide:Wt,useValue:n}];return e.providers&&(typeof e.providers=="function"?a.push(...e.providers(n,e,o)):a.push(...e.providers)),e.direction&&(!s||!s.get(Ee,null,{optional:!0}))&&a.push({provide:Ee,useValue:Tl(e.direction)}),M.create({parent:s||r,providers:a})}_removeOpenDialog(e,n){let o=this.openDialogs.indexOf(e);o>-1&&(this.openDialogs.splice(o,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((r,s)=>{r?s.setAttribute("aria-hidden",r):s.removeAttribute("aria-hidden")}),this._ariaHiddenElements.clear(),n&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){if(e.parentElement){let n=e.parentElement.children;for(let o=n.length-1;o>-1;o--){let r=n[o];r!==e&&r.nodeName!=="SCRIPT"&&r.nodeName!=="STYLE"&&!r.hasAttribute("aria-live")&&!r.hasAttribute("popover")&&(this._ariaHiddenElements.set(r,r.getAttribute("aria-hidden")),r.setAttribute("aria-hidden","true"))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})();function fo(i,t){let e=i.length;for(;e--;)t(i[e])}function Rl(i,t){}var Ui=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration;bindings},po="mdc-dialog--open",ts="mdc-dialog--opening",is="mdc-dialog--closing",kl=150,Fl=75,Il=(()=>{class i extends mo{_animationStateChanged=new ne;_animationsEnabled=!It();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?os(this._config.enterAnimationDuration)??kl:0;_exitAnimationDuration=this._animationsEnabled?os(this._config.exitAnimationDuration)??Fl:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(ns,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(ts,po)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(po),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(po),this._animationsEnabled?(this._hostElement.style.setProperty(ns,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(is)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(ts,is)}_waitForAnimationToComplete(e,n){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(n,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let n=super.attachComponentPortal(e);return n.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),n}static \u0275fac=(()=>{let e;return function(o){return(e||(e=xe(i)))(o||i)}})();static \u0275cmp=x({type:i,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(n,o){n&2&&(Oe("id",o._config.id),Z("aria-modal",o._config.ariaModal)("role",o._config.role)("aria-labelledby",o._config.ariaLabel?null:o._ariaLabelledByQueue[0])("aria-label",o._config.ariaLabel)("aria-describedby",o._config.ariaDescribedBy||null),q("_mat-animation-noopable",!o._animationsEnabled)("mat-mdc-dialog-container-with-actions",o._actionSectionCount>0))},features:[$],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(n,o){n&1&&(h(0,"div",0)(1,"div",1),re(2,Rl,0,0,"ng-template",2),g()())},dependencies:[jt],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--mat-dialog-container-max-width, 560px);
  min-width: var(--mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--mat-dialog-container-elevation-shadow, none);
  border-radius: var(--mat-dialog-container-shape, var(--mat-sys-corner-extra-large, 4px));
  background-color: var(--mat-dialog-container-color, var(--mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--mat-dialog-subhead-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--mat-dialog-subhead-font, var(--mat-sys-headline-small-font, inherit));
  line-height: var(--mat-dialog-subhead-line-height, var(--mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--mat-dialog-subhead-size, var(--mat-sys-headline-small-size, 1rem));
  font-weight: var(--mat-dialog-subhead-weight, var(--mat-sys-headline-small-weight, 400));
  letter-spacing: var(--mat-dialog-subhead-tracking, var(--mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--mat-dialog-supporting-text-color, var(--mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--mat-dialog-supporting-text-font, var(--mat-sys-body-medium-font, inherit));
  line-height: var(--mat-dialog-supporting-text-line-height, var(--mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--mat-dialog-supporting-text-size, var(--mat-sys-body-medium-size, 1rem));
  font-weight: var(--mat-dialog-supporting-text-weight, var(--mat-sys-body-medium-weight, 400));
  letter-spacing: var(--mat-dialog-supporting-text-tracking, var(--mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})}return i})(),ns="--mat-dialog-transition-duration";function os(i){return i==null?null:typeof i=="number"?i:i.endsWith("ms")?kt(i.substring(0,i.length-2)):i.endsWith("s")?kt(i.substring(0,i.length-1))*1e3:i==="0"?0:null}var ji=(function(i){return i[i.OPEN=0]="OPEN",i[i.CLOSING=1]="CLOSING",i[i.CLOSED=2]="CLOSED",i})(ji||{}),Be=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new vn(1);_beforeClosed=new vn(1);_result;_closeFallbackTimeout;_state=ji.OPEN;_closeInteractionType;constructor(t,e,n){this._ref=t,this._config=e,this._containerInstance=n,this.disableClose=e.disableClose,this.id=t.id,t.addPanelClass("mat-mdc-dialog-panel"),n._animationStateChanged.pipe(K(o=>o.state==="opened"),et(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),n._animationStateChanged.pipe(K(o=>o.state==="closed"),et(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),t.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),ti(this.backdropClick(),this.keydownEvents().pipe(K(o=>o.keyCode===27&&!this.disableClose&&!ci(o)))).subscribe(o=>{this.disableClose||(o.preventDefault(),rs(this,o.type==="keydown"?"keyboard":"mouse"))})}close(t){let e=this._config.closePredicate;e&&!e(t,this._config,this.componentInstance)||(this._result=t,this._containerInstance._animationStateChanged.pipe(K(n=>n.state==="closing"),et(1)).subscribe(n=>{this._beforeClosed.next(t),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),n.totalTime+100)}),this._state=ji.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(t){let e=this._ref.config.positionStrategy;return t&&(t.left||t.right)?t.left?e.left(t.left):e.right(t.right):e.centerHorizontally(),t&&(t.top||t.bottom)?t.top?e.top(t.top):e.bottom(t.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(t="",e=""){return this._ref.updateSize(t,e),this}addPanelClass(t){return this._ref.addPanelClass(t),this}removePanelClass(t){return this._ref.removePanelClass(t),this}getState(){return this._state}_finishDialogClose(){this._state=ji.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function rs(i,t,e){return i._closeInteractionType=t,i.close(e)}var qt=new b("MatMdcDialogData"),Ol=new b("mat-mdc-dialog-default-options"),Pl=new b("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let i=l(M);return()=>Ut(i)}}),Ze=(()=>{class i{_defaultOptions=l(Ol,{optional:!0});_scrollStrategy=l(Pl);_parentDialog=l(i,{optional:!0,skipSelf:!0});_idGenerator=l(ve);_injector=l(M);_dialog=l(es);_animationsDisabled=It();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new y;_afterOpenedAtThisLevel=new y;dialogConfigClass=Ui;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=Je(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(je(void 0)));constructor(){this._dialogRefConstructor=Be,this._dialogContainerType=Il,this._dialogDataToken=qt}open(e,n){let o;n=u(u({},this._defaultOptions||new Ui),n),n.id=n.id||this._idGenerator.getId("mat-mdc-dialog-"),n.scrollStrategy=n.scrollStrategy||this._scrollStrategy();let r=this._dialog.open(e,w(u({},n),{positionStrategy:Gt(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||n.enterAnimationDuration?.toLocaleString()==="0"||n.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:n},{provide:Ne,useValue:n}]},templateContext:()=>({dialogRef:o}),providers:(s,a,d)=>(o=new this._dialogRefConstructor(s,n,d),o.updatePosition(n?.position),[{provide:this._dialogContainerType,useValue:d},{provide:this._dialogDataToken,useValue:a.data},{provide:this._dialogRefConstructor,useValue:o}])}));return o.componentRef=r.componentRef,o.componentInstance=r.componentInstance,this.openDialogs.push(o),this.afterOpened.next(o),o.afterClosed().subscribe(()=>{let s=this.openDialogs.indexOf(o);s>-1&&(this.openDialogs.splice(s,1),this.openDialogs.length||this._getAfterAllClosed().next())}),o}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(n=>n.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let n=e.length;for(;n--;)e[n].close()}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})(),Gi=(()=>{class i{dialogRef=l(Be,{optional:!0});_elementRef=l(k);_dialog=l(Ze);ariaLabel;type="button";dialogResult;_matDialogClose;ngOnInit(){this.dialogRef||(this.dialogRef=Vl(this._elementRef,this._dialog.openDialogs))}ngOnChanges(e){let n=e._matDialogClose;n&&(this.dialogResult=n.currentValue)}_onButtonClick(e){this._elementRef.nativeElement.getAttribute("aria-disabled")!=="true"&&rs(this.dialogRef,e.screenX===0&&e.screenY===0?"keyboard":"mouse",this.dialogResult)}static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["","mat-dialog-close",""],["","matDialogClose",""]],hostVars:2,hostBindings:function(n,o){n&1&&A("click",function(s){return o._onButtonClick(s)}),n&2&&Z("aria-label",o.ariaLabel||null)("type",o.type)},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],type:"type",dialogResult:[0,"mat-dialog-close","dialogResult"],_matDialogClose:[0,"matDialogClose","_matDialogClose"]},exportAs:["matDialogClose"],features:[J]})}return i})();function Vl(i,t){let e=i.nativeElement.parentElement;for(;e&&!e.classList.contains("mat-mdc-dialog-container");)e=e.parentElement;return e?t.find(n=>n.id===e.id):null}var fs=(()=>{class i{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,n){this._renderer=e,this._elementRef=n}setProperty(e,n){this._renderer.setProperty(this._elementRef.nativeElement,e,n)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(n){return new(n||i)(z(W),z(k))};static \u0275dir=C({type:i})}return i})(),Nl=(()=>{class i extends fs{static \u0275fac=(()=>{let e;return function(o){return(e||(e=xe(i)))(o||i)}})();static \u0275dir=C({type:i,features:[$]})}return i})(),ms=new b("");var Bl={provide:ms,useExisting:Ue(()=>xt),multi:!0};function Ll(){let i=On()?On().getUserAgent():"";return/android (\d+)/.test(i.toLowerCase())}var zl=new b(""),xt=(()=>{class i extends fs{_compositionMode;_composing=!1;constructor(e,n,o){super(e,n),this._compositionMode=o,this._compositionMode==null&&(this._compositionMode=!Ll())}writeValue(e){let n=e??"";this.setProperty("value",n)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(n){return new(n||i)(z(W),z(k),z(zl,8))};static \u0275dir=C({type:i,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(n,o){n&1&&A("input",function(s){return o._handleInput(s.target.value)})("blur",function(){return o.onTouched()})("compositionstart",function(){return o._compositionStart()})("compositionend",function(s){return o._compositionEnd(s.target.value)})},standalone:!1,features:[ae([Bl]),$]})}return i})();function bo(i){return i==null||Co(i)===0}function Co(i){return i==null?null:Array.isArray(i)||typeof i=="string"?i.length:i instanceof Set?i.size:null}var tn=new b(""),wo=new b(""),Hl=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,ce=class{static min(t){return jl(t)}static max(t){return Ul(t)}static required(t){return ps(t)}static requiredTrue(t){return Gl(t)}static email(t){return Wl(t)}static minLength(t){return ql(t)}static maxLength(t){return $l(t)}static pattern(t){return Zl(t)}static nullValidator(t){return $i()}static compose(t){return Cs(t)}static composeAsync(t){return ws(t)}};function jl(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e<i?{min:{min:i,actual:t.value}}:null}}function Ul(i){return t=>{if(t.value==null||i==null)return null;let e=parseFloat(t.value);return!isNaN(e)&&e>i?{max:{max:i,actual:t.value}}:null}}function ps(i){return bo(i.value)?{required:!0}:null}function Gl(i){return i.value===!0?null:{required:!0}}function Wl(i){return bo(i.value)||Hl.test(i.value)?null:{email:!0}}function ql(i){return t=>{let e=t.value?.length??Co(t.value);return e===null||e===0?null:e<i?{minlength:{requiredLength:i,actualLength:e}}:null}}function $l(i){return t=>{let e=t.value?.length??Co(t.value);return e!==null&&e>i?{maxlength:{requiredLength:i,actualLength:e}}:null}}function Zl(i){if(!i)return $i;let t,e;return typeof i=="string"?(e="",i.charAt(0)!=="^"&&(e+="^"),e+=i,i.charAt(i.length-1)!=="$"&&(e+="$"),t=new RegExp(e)):(e=i.toString(),t=i),n=>{if(bo(n.value))return null;let o=n.value;return t.test(o)?null:{pattern:{requiredPattern:e,actualValue:o}}}}function $i(i){return null}function gs(i){return i!=null}function _s(i){return Sn(i)?Bo(i):i}function vs(i){let t={};return i.forEach(e=>{t=e!=null?u(u({},t),e):t}),Object.keys(t).length===0?null:t}function ys(i,t){return t.map(e=>e(i))}function Yl(i){return!i.validate}function bs(i){return i.map(t=>Yl(t)?t:e=>t.validate(e))}function Cs(i){if(!i)return null;let t=i.filter(gs);return t.length==0?null:function(e){return vs(ys(e,t))}}function xo(i){return i!=null?Cs(bs(i)):null}function ws(i){if(!i)return null;let t=i.filter(gs);return t.length==0?null:function(e){let n=ys(e,t).map(_s);return zo(n).pipe(Qe(vs))}}function So(i){return i!=null?ws(bs(i)):null}function ss(i,t){return i===null?[t]:Array.isArray(i)?[...i,t]:[i,t]}function xs(i){return i._rawValidators}function Ss(i){return i._rawAsyncValidators}function go(i){return i?Array.isArray(i)?i:[i]:[]}function Zi(i,t){return Array.isArray(i)?i.includes(t):i===t}function as(i,t){let e=go(t);return go(i).forEach(o=>{Zi(e,o)||e.push(o)}),e}function ls(i,t){return go(t).filter(e=>!Zi(i,e))}var Yi=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(t){this._rawValidators=t||[],this._composedValidatorFn=xo(this._rawValidators)}_setAsyncValidators(t){this._rawAsyncValidators=t||[],this._composedAsyncValidatorFn=So(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(t){this._onDestroyCallbacks.push(t)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(t=>t()),this._onDestroyCallbacks=[]}reset(t=void 0){this.control?.reset(t)}hasError(t,e){return this.control?this.control.hasError(t,e):!1}getError(t,e){return this.control?this.control.getError(t,e):null}},Le=class extends Yi{name;get formDirective(){return null}get path(){return null}};var $t="VALID",Wi="INVALID",yt="PENDING",Zt="DISABLED",ze=class{},Xi=class extends ze{value;source;constructor(t,e){super(),this.value=t,this.source=e}},Xt=class extends ze{pristine;source;constructor(t,e){super(),this.pristine=t,this.source=e}},Kt=class extends ze{touched;source;constructor(t,e){super(),this.touched=t,this.source=e}},bt=class extends ze{status;source;constructor(t,e){super(),this.status=t,this.source=e}},Ki=class extends ze{source;constructor(t){super(),this.source=t}},Ye=class extends ze{source;constructor(t){super(),this.source=t}};function Do(i){return(nn(i)?i.validators:i)||null}function Xl(i){return Array.isArray(i)?xo(i):i||null}function Eo(i,t){return(nn(t)?t.asyncValidators:i)||null}function Kl(i){return Array.isArray(i)?So(i):i||null}function nn(i){return i!=null&&!Array.isArray(i)&&typeof i=="object"}function Ds(i,t,e){let n=i.controls;if(!(t?Object.keys(n):n).length)throw new At(1e3,"");if(!Ms(n,e))throw new At(1001,"")}function Es(i,t,e){i._forEachChild((n,o)=>{if(e[o]===void 0)throw new At(-1002,"")})}var Ct=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=V(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(t,e){this._assignValidators(t),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(t){this._rawValidators=this._composedValidatorFn=t,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(t){this._rawAsyncValidators=this._composedAsyncValidatorFn=t}get parent(){return this._parent}get status(){return F(this.statusReactive)}set status(t){F(()=>this.statusReactive.set(t))}_status=U(()=>this.statusReactive());statusReactive=V(void 0);get valid(){return this.status===$t}get invalid(){return this.status===Wi}get pending(){return this.status===yt}get disabled(){return this.status===Zt}get enabled(){return this.status!==Zt}errors;get pristine(){return F(this.pristineReactive)}set pristine(t){F(()=>this.pristineReactive.set(t))}_pristine=U(()=>this.pristineReactive());pristineReactive=V(!0);get dirty(){return!this.pristine}get touched(){return F(this.touchedReactive)}set touched(t){F(()=>this.touchedReactive.set(t))}_touched=U(()=>this.touchedReactive());touchedReactive=V(!1);get untouched(){return!this.touched}_events=new y;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(t){this._assignValidators(t)}setAsyncValidators(t){this._assignAsyncValidators(t)}addValidators(t){this.setValidators(as(t,this._rawValidators))}addAsyncValidators(t){this.setAsyncValidators(as(t,this._rawAsyncValidators))}removeValidators(t){this.setValidators(ls(t,this._rawValidators))}removeAsyncValidators(t){this.setAsyncValidators(ls(t,this._rawAsyncValidators))}hasValidator(t){return Zi(this._rawValidators,t)}hasAsyncValidator(t){return Zi(this._rawAsyncValidators,t)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(t={}){let e=this.touched===!1;this.touched=!0;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsTouched(w(u({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new Kt(!0,n))}markAllAsDirty(t={}){this.markAsDirty({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(t))}markAllAsTouched(t={}){this.markAsTouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(t))}markAsUntouched(t={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let n=t.sourceControl??this;this._forEachChild(o=>{o.markAsUntouched({onlySelf:!0,emitEvent:t.emitEvent,sourceControl:n})}),t.onlySelf||this._parent?._updateTouched(t,n),e&&t.emitEvent!==!1&&this._events.next(new Kt(!1,n))}markAsDirty(t={}){let e=this.pristine===!0;this.pristine=!1;let n=t.sourceControl??this;t.onlySelf||this._parent?.markAsDirty(w(u({},t),{sourceControl:n})),e&&t.emitEvent!==!1&&this._events.next(new Xt(!1,n))}markAsPristine(t={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let n=t.sourceControl??this;this._forEachChild(o=>{o.markAsPristine({onlySelf:!0,emitEvent:t.emitEvent})}),t.onlySelf||this._parent?._updatePristine(t,n),e&&t.emitEvent!==!1&&this._events.next(new Xt(!0,n))}markAsPending(t={}){this.status=yt;let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new bt(this.status,e)),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.markAsPending(w(u({},t),{sourceControl:e}))}disable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=Zt,this.errors=null,this._forEachChild(o=>{o.disable(w(u({},t),{onlySelf:!0}))}),this._updateValue();let n=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Xi(this.value,n)),this._events.next(new bt(this.status,n)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(w(u({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(o=>o(!0))}enable(t={}){let e=this._parentMarkedDirty(t.onlySelf);this.status=$t,this._forEachChild(n=>{n.enable(w(u({},t),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent}),this._updateAncestors(w(u({},t),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(n=>n(!1))}_updateAncestors(t,e){t.onlySelf||(this._parent?.updateValueAndValidity(t),t.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(t){this._parent=t}getRawValue(){return this.value}updateValueAndValidity(t={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let n=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===$t||this.status===yt)&&this._runAsyncValidator(n,t.emitEvent)}let e=t.sourceControl??this;t.emitEvent!==!1&&(this._events.next(new Xi(this.value,e)),this._events.next(new bt(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),t.onlySelf||this._parent?.updateValueAndValidity(w(u({},t),{sourceControl:e}))}_updateTreeValidity(t={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(t)),this.updateValueAndValidity({onlySelf:!0,emitEvent:t.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Zt:$t}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(t,e){if(this.asyncValidator){this.status=yt,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:t!==!1};let n=_s(this.asyncValidator(this));this._asyncValidationSubscription=n.subscribe(o=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(o,{emitEvent:e,shouldHaveEmitted:t})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let t=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,t}return!1}setErrors(t,e={}){this.errors=t,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(t){let e=t;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((n,o)=>n&&n._find(o),this)}getError(t,e){let n=e?this.get(e):this;return n?.errors?n.errors[t]:null}hasError(t,e){return!!this.getError(t,e)}get root(){let t=this;for(;t._parent;)t=t._parent;return t}_updateControlsErrors(t,e,n){this.status=this._calculateStatus(),t&&this.statusChanges.emit(this.status),(t||n)&&this._events.next(new bt(this.status,e)),this._parent&&this._parent._updateControlsErrors(t,e,n)}_initObservables(){this.valueChanges=new ne,this.statusChanges=new ne}_calculateStatus(){return this._allControlsDisabled()?Zt:this.errors?Wi:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(yt)?yt:this._anyControlsHaveStatus(Wi)?Wi:$t}_anyControlsHaveStatus(t){return this._anyControls(e=>e.status===t)}_anyControlsDirty(){return this._anyControls(t=>t.dirty)}_anyControlsTouched(){return this._anyControls(t=>t.touched)}_updatePristine(t,e){let n=!this._anyControlsDirty(),o=this.pristine!==n;this.pristine=n,t.onlySelf||this._parent?._updatePristine(t,e),o&&this._events.next(new Xt(this.pristine,e))}_updateTouched(t={},e){this.touched=this._anyControlsTouched(),this._events.next(new Kt(this.touched,e)),t.onlySelf||this._parent?._updateTouched(t,e)}_onDisabledChange=[];_registerOnCollectionChange(t){this._onCollectionChange=t}_setUpdateStrategy(t){nn(t)&&t.updateOn!=null&&(this._updateOn=t.updateOn)}_parentMarkedDirty(t){return!t&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(t){return null}_assignValidators(t){this._rawValidators=Array.isArray(t)?t.slice():t,this._composedValidatorFn=Xl(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(t){this._rawAsyncValidators=Array.isArray(t)?t.slice():t,this._composedAsyncValidatorFn=Kl(this._rawAsyncValidators)}_updateHasRequiredValidator(){F(()=>this._hasRequired.set(this.hasValidator(ce.required)))}};function Ms(i,t){return Object.hasOwn(i,t)}function Ql(i){return i.tagName==="INPUT"||i.tagName==="SELECT"||i.tagName==="TEXTAREA"}function Jl(i,t,e,n){switch(e){case"name":i.setAttribute(t,e,n);break;case"disabled":case"readonly":case"required":n?i.setAttribute(t,e,""):i.removeAttribute(t,e);break;case"max":case"min":case"minLength":case"maxLength":n!==void 0?i.setAttribute(t,e,n.toString()):i.removeAttribute(t,e);break}}var _o=class{kind;context;control;message;constructor({kind:t,context:e,control:n}){this.kind=t,this.context=e,this.control=n}};var ed=(()=>{class i{_validator=$i;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let n=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(n),this._validator=this._enabled?this.createValidator(n):$i,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,features:[J]})}return i})();var td={provide:tn,useExisting:Ue(()=>As),multi:!0};var As=(()=>{class i extends ed{required;inputName="required";normalizeInput=Ge;createValidator=e=>ps;enabled(e){return e}static \u0275fac=(()=>{let e;return function(o){return(e||(e=xe(i)))(o||i)}})();static \u0275dir=C({type:i,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(n,o){n&2&&Z("required",o._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[ae([td]),$]})}return i})();var id=new b(""),Mo=new b("",{factory:()=>Ao}),Ao="always";function nd(i,t){return[...t.path,i]}function od(i,t,e=Ao){To(i,t),t.valueAccessor.writeValue(i.value),(i.disabled||e==="always")&&t.valueAccessor.setDisabledState?.(i.disabled),sd(i,t),ld(i,t),ad(i,t),rd(i,t)}function ds(i,t,e=!0){let n=()=>{};t?.valueAccessor?.registerOnChange(n),t?.valueAccessor?.registerOnTouched(n),Ji(i,t),i&&(t._invokeOnDestroyCallbacks(),i._registerOnCollectionChange(()=>{}))}function Qi(i,t){i.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(t)})}function rd(i,t){if(t.valueAccessor.setDisabledState){let e=n=>{t.valueAccessor.setDisabledState(n)};i.registerOnDisabledChange(e),t._registerOnDestroy(()=>{i._unregisterOnDisabledChange(e)})}}function To(i,t){let e=xs(i);t.validator!==null?i.setValidators(ss(e,t.validator)):typeof e=="function"&&i.setValidators([e]);let n=Ss(i);t.asyncValidator!==null?i.setAsyncValidators(ss(n,t.asyncValidator)):typeof n=="function"&&i.setAsyncValidators([n]);let o=()=>i.updateValueAndValidity();Qi(t._rawValidators,o),Qi(t._rawAsyncValidators,o)}function Ji(i,t){let e=!1;if(i!==null){if(t.validator!==null){let o=xs(i);if(Array.isArray(o)&&o.length>0){let r=o.filter(s=>s!==t.validator);r.length!==o.length&&(e=!0,i.setValidators(r))}}if(t.asyncValidator!==null){let o=Ss(i);if(Array.isArray(o)&&o.length>0){let r=o.filter(s=>s!==t.asyncValidator);r.length!==o.length&&(e=!0,i.setAsyncValidators(r))}}}let n=()=>{};return Qi(t._rawValidators,n),Qi(t._rawAsyncValidators,n),e}function sd(i,t){t.valueAccessor.registerOnChange(e=>{i._pendingValue=e,i._pendingChange=!0,i._pendingDirty=!0,i.updateOn==="change"&&Ts(i,t)})}function ad(i,t){t.valueAccessor.registerOnTouched(()=>{i._pendingTouched=!0,i.updateOn==="blur"&&i._pendingChange&&Ts(i,t),i.updateOn!=="submit"&&i.markAsTouched()})}function Ts(i,t){i._pendingDirty&&i.markAsDirty(),i.setValue(i._pendingValue,{emitModelToViewChange:!1}),t.viewToModelUpdate(i._pendingValue),i._pendingChange=!1}function ld(i,t){let e=(n,o)=>{t.valueAccessor.writeValue(n),o&&t.viewToModelUpdate(n)};i.registerOnChange(e),t._registerOnDestroy(()=>{i._unregisterOnChange(e)})}function Rs(i,t){i==null,To(i,t)}function dd(i,t){return Ji(i,t)}function cd(i,t){if(!i.hasOwnProperty("model"))return!1;let e=i.model;return e.isFirstChange()?!0:!Object.is(t,e.currentValue)}function ud(i){return Object.getPrototypeOf(i.constructor)===Nl}function ks(i,t){i._syncPendingControls(),t.forEach(e=>{let n=e.control;n.updateOn==="submit"&&n._pendingChange&&(e.viewToModelUpdate(n._pendingValue),n._pendingChange=!1)})}function hd(i,t){if(!t)return null;Array.isArray(t);let e,n,o;return t.forEach(r=>{r.constructor===xt?e=r:ud(r)?n=r:o=r}),o||n||e||null}function fd(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}var md={provide:id,useFactory:()=>{let i=l(He,{self:!0});return{setParseErrors:t=>{i.setParseErrorSource(t)},set onReset(t){i.onReset=t}}}},He=class extends Yi{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;userOnReset;resetSubscription;set onReset(t){this.userOnReset=t,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof Ye&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=hd(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(t,e,n){super(),this.injector=t,this.renderer=e,this.rawValueAccessors=n,this.injector?.get(we)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let t=this.injector?.get(_e);if(!this.control||!t)return;let e=t.markForCheck.bind(t);this.subscription=new be,this.subscription.add(this.control.valueChanges.subscribe(e)),this.subscription.add(this.control.statusChanges.subscribe(e)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(n=>{n instanceof Ye&&this.control&&this.userOnReset?.(this.control.value)}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator)}ngControlCreate(t){!t.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!t.customControl||(this.isCustomControlBased=!0,t.listenToCustomControlModel(o=>{this.control?.setValue(o,{emitModelToViewChange:!1}),this.control?.markAsDirty(),this.viewToModelUpdate(o)}),t.listenToCustomControlOutput("touch",()=>{this.control?.markAsTouched()}),this.customControlBindings={},this.isNativeFormElement=Ql(t.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(o=>o instanceof As))}ngControlUpdate(t,e){if(!this.isCustomControlBased)return;let n=this.control,o=this.customControlBindings;Object.is(o.value,n.value)||(o.value=n.value,t.setCustomControlModelInput(n.value)),this.bindControlProperty(t,o,"touched",n.touched),this.bindControlProperty(t,o,"dirty",n.dirty),this.bindControlProperty(t,o,"valid",n.valid),this.bindControlProperty(t,o,"invalid",n.invalid),this.bindControlProperty(t,o,"pending",n.pending),this.bindControlProperty(t,o,"disabled",n.disabled),this.shouldBindRequired&&this.bindControlProperty(t,o,"required",this.isRequired);let r=n.errors;if(o.errors!==r){o.errors=r;let s=this._convertErrors(r);t.setInputOnDirectives("errors",s)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}get shouldBindRequired(){return!0}bindControlProperty(t,e,n,o){if(e[n]===o)return;e[n]=o;let r=t.setInputOnDirectives(n,o);this.isNativeFormElement&&!r&&(n==="disabled"||n==="required")&&this.renderer&&Jl(this.renderer,t.nativeElement,n,o)}_convertErrors(t){if(t===null)return[];let e=this.control;return Object.entries(t).map(([n,o])=>new _o({context:o,kind:n,control:e}))}setParseErrorSource(t){if(t===void 0)return;let e=null,n=U(()=>{let o=t();return o.length===0?null:o.reduce((r,s)=>(r[s.kind]=s,r),{})});this.parseErrorsValidator=(()=>e).bind(this),pe(()=>{e=n(),this.control?.updateValueAndValidity({emitEvent:!1})},{injector:this.injector})}removeParseErrorsValidator(t){this.parseErrorsValidator&&(t?.removeValidators(this.parseErrorsValidator),t?.updateValueAndValidity({emitEvent:!1}))}},en=class{_cd;constructor(t){this._cd=t}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var on=(()=>{class i extends en{constructor(e){super(e)}static \u0275fac=function(n){return new(n||i)(z(He,2))};static \u0275dir=C({type:i,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(n,o){n&2&&q("ng-untouched",o.isUntouched)("ng-touched",o.isTouched)("ng-pristine",o.isPristine)("ng-dirty",o.isDirty)("ng-valid",o.isValid)("ng-invalid",o.isInvalid)("ng-pending",o.isPending)},standalone:!1,features:[$]})}return i})(),rn=(()=>{class i extends en{constructor(e){super(e)}static \u0275fac=function(n){return new(n||i)(z(Le,10))};static \u0275dir=C({type:i,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(n,o){n&2&&q("ng-untouched",o.isUntouched)("ng-touched",o.isTouched)("ng-pristine",o.isPristine)("ng-dirty",o.isDirty)("ng-valid",o.isValid)("ng-invalid",o.isInvalid)("ng-pending",o.isPending)("ng-submitted",o.isSubmitted)},standalone:!1,features:[$]})}return i})(),wt=class extends Ct{constructor(t,e,n){super(Do(e),Eo(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(t,e){let n=this._find(t);return n||(this.controls[t]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(t,e,n={}){this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}removeControl(t,e={}){let n=this._find(t);n&&n._registerOnCollectionChange(()=>{}),delete this.controls[t],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(t,e,n={}){let o=this._find(t);o&&o._registerOnCollectionChange(()=>{}),delete this.controls[t],e&&this.registerControl(t,e),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}contains(t){return this._find(t)?.enabled===!0}setValue(t,e={}){F(()=>{Es(this,!0,t),Object.keys(t).forEach(n=>{Ds(this,!0,n),this.controls[n].setValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(Object.keys(t).forEach(n=>{let o=this._find(n);o&&o.patchValue(t[n],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t={},e={}){this._forEachChild((n,o)=>{n.reset(t?t[o]:null,w(u({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Ye(this))}getRawValue(){return this._reduceChildren({},(t,e,n)=>(t[n]=e.getRawValue(),t))}_syncPendingControls(){let t=this._reduceChildren(!1,(e,n)=>n._syncPendingControls()?!0:e);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){Object.keys(this.controls).forEach(e=>{let n=this.controls[e];n&&t(n,e)})}_setUpControls(){this._forEachChild(t=>{t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(t){for(let[e,n]of Object.entries(this.controls))if(this.contains(e)&&t(n))return!0;return!1}_reduceValue(){let t={};return this._reduceChildren(t,(e,n,o)=>((n.enabled||this.disabled)&&(e[o]=n.value),e))}_reduceChildren(t,e){let n=t;return this._forEachChild((o,r)=>{n=e(n,o,r)}),n}_allControlsDisabled(){for(let t of Object.keys(this.controls))if(this.controls[t].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(t){return Ms(this.controls,t)?this.controls[t]:null}};var vo=class extends wt{};var pd={provide:Le,useExisting:Ue(()=>Ro)},Yt=Promise.resolve(),Ro=(()=>{class i extends Le{callSetDisabledState;get submitted(){return F(this.submittedReactive)}_submitted=U(()=>this.submittedReactive());submittedReactive=V(!1);_directives=new Set;form;ngSubmit=new ne;options;constructor(e,n,o){super(),this.callSetDisabledState=o,this.form=new wt({},xo(e),So(n))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){Yt.then(()=>{let n=this._findContainer(e.path);e.control=n.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){Yt.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){Yt.then(()=>{let n=this._findContainer(e.path),o=new wt({});Rs(o,e),n.registerControl(e.name,o),o.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){Yt.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,n){Yt.then(()=>{this.form.get(e.path).setValue(n)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),ks(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Ki(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(n){return new(n||i)(z(tn,10),z(wo,10),z(Mo,8))};static \u0275dir=C({type:i,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(n,o){n&1&&A("submit",function(s){return o.onSubmit(s)})("reset",function(){return o.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ae([pd]),$]})}return i})();function cs(i,t){let e=i.indexOf(t);e>-1&&i.splice(e,1)}function us(i){return typeof i=="object"&&i!==null&&Object.keys(i).length===2&&"value"in i&&"disabled"in i}var qi=class extends Ct{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(t=null,e,n){super(Do(e),Eo(n,e)),this._applyFormState(t),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),nn(e)&&(e.nonNullable||e.initialValueIsDefault)&&(us(t)?this.defaultValue=t.value:this.defaultValue=t)}setValue(t,e={}){F(()=>{this.value=this._pendingValue=t,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(n=>n(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(t,e={}){this.setValue(t,e)}reset(t=this.defaultValue,e={}){this._applyFormState(t),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new Ye(this))}_updateValue(){}_anyControls(t){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(t){this._onChange.push(t)}_unregisterOnChange(t){cs(this._onChange,t)}registerOnDisabledChange(t){this._onDisabledChange.push(t)}_unregisterOnDisabledChange(t){cs(this._onDisabledChange,t)}_forEachChild(t){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(t){us(t)?(this.value=this._pendingValue=t.value,t.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=t}};var gd=i=>i instanceof qi;var sn=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})}return i})();var yo=class extends Ct{constructor(t,e,n){super(Do(e),Eo(n,e)),this.controls=t,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;at(t){return this.controls[this._adjustIndex(t)]}push(t,e={}){Array.isArray(t)?t.forEach(n=>{this.controls.push(n),this._registerControl(n)}):(this.controls.push(t),this._registerControl(t)),this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}insert(t,e,n={}){this.controls.splice(t,0,e),this._registerControl(e),this.updateValueAndValidity({emitEvent:n.emitEvent})}removeAt(t,e={}){let n=this._adjustIndex(t);n<0&&(n=0),this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),this.controls.splice(n,1),this.updateValueAndValidity({emitEvent:e.emitEvent})}setControl(t,e,n={}){let o=this._adjustIndex(t);o<0&&(o=0),this.controls[o]&&this.controls[o]._registerOnCollectionChange(()=>{}),this.controls.splice(o,1),e&&(this.controls.splice(o,0,e),this._registerControl(e)),this.updateValueAndValidity({emitEvent:n.emitEvent}),this._onCollectionChange()}get length(){return this.controls.length}setValue(t,e={}){F(()=>{Es(this,!1,t),t.forEach((n,o)=>{Ds(this,!1,o),this.at(o).setValue(n,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(t,e={}){t!=null&&(t.forEach((n,o)=>{this.at(o)&&this.at(o).patchValue(n,{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(t=[],e={}){this._forEachChild((n,o)=>{n.reset(t[o],w(u({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new Ye(this))}getRawValue(){return this.controls.map(t=>t.getRawValue())}clear(t={}){this.controls.length<1||(this._forEachChild(e=>e._registerOnCollectionChange(()=>{})),this.controls.splice(0),this.updateValueAndValidity({emitEvent:t.emitEvent}))}_adjustIndex(t){return t<0?t+this.length:t}_syncPendingControls(){let t=this.controls.reduce((e,n)=>n._syncPendingControls()?!0:e,!1);return t&&this.updateValueAndValidity({onlySelf:!0}),t}_forEachChild(t){this.controls.forEach((e,n)=>{t(e,n)})}_updateValue(){this.value=this.controls.filter(t=>t.enabled||this.disabled).map(t=>t.value)}_anyControls(t){return this.controls.some(e=>e.enabled&&t(e))}_setUpControls(){this._forEachChild(t=>this._registerControl(t))}_allControlsDisabled(){for(let t of this.controls)if(t.enabled)return!1;return this.controls.length>0||this.disabled}_registerControl(t){t.setParent(this),t._registerOnCollectionChange(this._onCollectionChange)}_find(t){return this.at(t)??null}};var _d=(()=>{class i extends Le{callSetDisabledState;get submitted(){return F(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=U(()=>this._submittedReactive());_submittedReactive=V(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,n,o){super(),this.callSetDisabledState=o,this._setValidators(e),this._setAsyncValidators(n)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),e.hasOwnProperty("form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Ji(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let n=this.form.get(e.path);return e._setupWithForm(n,this.callSetDisabledState),n.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),n}getControl(e){return this.form.get(e.path)}removeControl(e){ds(e.control||null,e,!1),fd(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,n){this.form.get(e.path).setValue(n)}onReset(){this.resetForm()}resetForm(e=void 0,n={}){this.form.reset(e,n),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,ks(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Ki(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let n=e.control,o=this.form.get(e.path);n!==o&&(ds(n||null,e),gd(o)&&e._setupWithForm(o,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let n=this.form.get(e.path);Rs(n,e),n.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let n=this.form?.get(e.path);n&&dd(n,e)&&n.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){To(this.form,this),this._oldForm&&Ji(this._oldForm,this)}_checkFormPresent(){this.form}static \u0275fac=function(n){return new(n||i)(z(tn,10),z(wo,10),z(Mo,8))};static \u0275dir=C({type:i,features:[$,J]})}return i})();var Fs=new b("");var vd={provide:He,useExisting:Ue(()=>Qt)},Qt=(()=>{class i extends He{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new ne;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,n,o,r,s,a,d){super(d,a,r),this._ngModelWarningConfig=s,this._parent=e,this._setValidators(n),this._setAsyncValidators(o)}_setupWithForm(e,n){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,od(e,this,n))}ngOnChanges(e){this._added||this._setUpControl(),cd(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return nd(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){this.isCustomControlBased&&(this._added||this._setUpControl(),super.ngControlUpdate(e,!0))}static \u0275fac=function(n){return new(n||i)(z(Le,13),z(tn,10),z(wo,10),z(ms,10),z(Fs,8),z(W,8),z(M,8))};static \u0275dir=C({type:i,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[ae([vd,md]),$,J,Wo(null)]})}return i})();var yd={provide:Le,useExisting:Ue(()=>Xe)},Xe=(()=>{class i extends _d{form=null;ngSubmit=new ne;get control(){return this.form}static \u0275fac=(()=>{let e;return function(o){return(e||(e=xe(i)))(o||i)}})();static \u0275dir=C({type:i,selectors:[["","formGroup",""]],hostBindings:function(n,o){n&1&&A("submit",function(s){return o.onSubmit(s)})("reset",function(){return o.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[ae([yd]),$]})}return i})();var bd=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=oe({type:i});static \u0275inj=ie({})}return i})();function hs(i){return!!i&&(i.asyncValidators!==void 0||i.validators!==void 0||i.updateOn!==void 0)}var Cd=(()=>{class i{useNonNullable=!1;get nonNullable(){let e=new i;return e.useNonNullable=!0,e}group(e,n=null){let o=this._reduceControls(e),r={};return hs(n)?r=n:n!==null&&(r.validators=n.validator,r.asyncValidators=n.asyncValidator),new wt(o,r)}record(e,n=null){let o=this._reduceControls(e);return new vo(o,n)}control(e,n,o){let r={};return this.useNonNullable?(hs(n)?r=n:(r.validators=n,r.asyncValidators=o),new qi(e,w(u({},r),{nonNullable:!0}))):new qi(e,n,o)}array(e,n,o){let r=e.map(s=>this._createControl(s));return new yo(r,n,o)}_reduceControls(e){let n={};return Object.keys(e).forEach(o=>{n[o]=this._createControl(e[o])}),n}_createControl(e){if(e instanceof qi)return e;if(e instanceof Ct)return e;if(Array.isArray(e)){let n=e[0],o=e.length>1?e[1]:null,r=e.length>2?e[2]:null;return this.control(n,o,r)}else return this.control(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})(),an=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:()=>l(Cd).nonNullable})}return i})();var ln=(()=>{class i{static withConfig(e){return{ngModule:i,providers:[{provide:Fs,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:Mo,useValue:e.callSetDisabledState??Ao}]}}static \u0275fac=function(n){return new(n||i)};static \u0275mod=oe({type:i});static \u0275inj=ie({imports:[bd]})}return i})();var ko=class{_box;_destroyed=new y;_resizeSubject=new y;_resizeObserver;_elementObservables=new Map;constructor(t){this._box=t,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(t){return this._elementObservables.has(t)||this._elementObservables.set(t,new ei(e=>{let n=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(t,{box:this._box}),()=>{this._resizeObserver?.unobserve(t),n.unsubscribe(),this._elementObservables.delete(t)}}).pipe(K(e=>e.some(n=>n.target===t)),wn({bufferSize:1,refCount:!0}),Mt(this._destroyed))),this._elementObservables.get(t)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},Os=(()=>{class i{_cleanupErrorListener;_observers=new Map;_ngZone=l(R);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,n){let o=n?.box||"content-box";return this._observers.has(o)||this._observers.set(o,new ko(o)),this._observers.get(o).observe(e)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})();var wd=["notch"],xd=["*"],Ps=["iconPrefixContainer"],Vs=["textPrefixContainer"],Ns=["iconSuffixContainer"],Bs=["textSuffixContainer"],Sd=["textField"],Dd=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],Ed=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function Md(i,t){i&1&&P(0,"span",21)}function Ad(i,t){if(i&1&&(h(0,"label",20),me(1,1),D(2,Md,1,0,"span",21),g()),i&2){let e=_(2);S("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),Z("for",e._control.disableAutomaticLabeling?null:e._control.id),p(2),E(!e.hideRequiredMarker&&e._control.required?2:-1)}}function Td(i,t){if(i&1&&D(0,Ad,3,5,"label",20),i&2){let e=_();E(e._hasFloatingLabel()?0:-1)}}function Rd(i,t){i&1&&P(0,"div",7)}function kd(i,t){}function Fd(i,t){if(i&1&&re(0,kd,0,0,"ng-template",13),i&2){_(2);let e=kn(1);S("ngTemplateOutlet",e)}}function Id(i,t){if(i&1&&(h(0,"div",9),D(1,Fd,1,1,null,13),g()),i&2){let e=_();S("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),p(),E(e._forceDisplayInfixLabel()?-1:1)}}function Od(i,t){i&1&&(h(0,"div",10,2),me(2,2),g())}function Pd(i,t){i&1&&(h(0,"div",11,3),me(2,3),g())}function Vd(i,t){}function Nd(i,t){if(i&1&&re(0,Vd,0,0,"ng-template",13),i&2){_();let e=kn(1);S("ngTemplateOutlet",e)}}function Bd(i,t){i&1&&(h(0,"div",14,4),me(2,4),g())}function Ld(i,t){i&1&&(h(0,"div",15,5),me(2,5),g())}function zd(i,t){i&1&&P(0,"div",16)}function Hd(i,t){i&1&&(h(0,"div",18),me(1,6),g())}function jd(i,t){if(i&1&&(h(0,"mat-hint",22),c(1),g()),i&2){let e=_(2);S("id",e._hintLabelId),p(),ni(e.hintLabel)}}function Ud(i,t){if(i&1&&(h(0,"div",19),D(1,jd,2,2,"mat-hint",22),me(2,7),P(3,"div",23),me(4,8),g()),i&2){let e=_();p(),E(e.hintLabel?1:-1)}}var Fo=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["mat-label"]]})}return i})(),Ws=new b("MatError");var Io=(()=>{class i{align="start";id=l(ve).getId("mat-mdc-hint-");static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(n,o){n&2&&(Oe("id",o.id),Z("align",null),q("mat-mdc-form-field-hint-end",o.align==="end"))},inputs:{align:"align",id:"id"}})}return i})(),Oo=new b("MatPrefix"),Jt=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["","matPrefix",""],["","matIconPrefix",""],["","matTextPrefix",""]],inputs:{_isTextSelector:[0,"matTextPrefix","_isTextSelector"]},features:[ae([{provide:Oo,useExisting:i}])]})}return i})(),Po=new b("MatSuffix"),Vo=(()=>{class i{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[ae([{provide:Po,useExisting:i}])]})}return i})(),qs=new b("FloatingLabelParent"),Ls=(()=>{class i{_elementRef=l(k);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=l(Os);_ngZone=l(R);_parent=l(qs);_resizeSubscription=new be;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return Gd(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(n,o){n&2&&q("mdc-floating-label--float-above",o.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return i})();function Gd(i){let t=i;if(t.offsetParent!==null)return t.scrollWidth;let e=t.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let n=e.scrollWidth;return e.remove(),n}var zs="mdc-line-ripple--active",dn="mdc-line-ripple--deactivating",Hs=(()=>{class i{_elementRef=l(k);_cleanupTransitionEnd;constructor(){let e=l(R),n=l(W);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=n.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(dn),e.add(zs)}deactivate(){this._elementRef.nativeElement.classList.add(dn)}_handleTransitionEnd=e=>{let n=this._elementRef.nativeElement.classList,o=n.contains(dn);e.propertyName==="opacity"&&o&&n.remove(zs,dn)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return i})(),js=(()=>{class i{_elementRef=l(k);_ngZone=l(R);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,n=e.querySelector(".mdc-floating-label");n?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(n.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>n.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let n=this._notch.nativeElement;!this.open||!e?n.style.width="":n.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(n,o){if(n&1&&Ce(wd,5),n&2){let r;N(r=B())&&(o._notch=r.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(n,o){n&2&&q("mdc-notched-outline--notched",o.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:xd,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(n,o){n&1&&(ii(),fe(0,"div",1),An(1,"div",2,0),me(3),Tn(),fe(4,"div",3))},encapsulation:2})}return i})(),cn=(()=>{class i{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i})}return i})();var un=new b("MatFormField"),$s=new b("MAT_FORM_FIELD_DEFAULT_OPTIONS"),Us="fill",Wd="auto",Gs="fixed",qd="translateY(-50%)",St=(()=>{class i{_elementRef=l(k);_changeDetectorRef=l(_e);_platform=l(ee);_idGenerator=l(ve);_ngZone=l(R);_defaults=l($s,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Tt("iconPrefixContainer");_textPrefixContainerSignal=Tt("textPrefixContainer");_iconSuffixContainerSignal=Tt("iconSuffixContainer");_textSuffixContainerSignal=Tt("textSuffixContainer");_prefixSuffixContainers=U(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=Xo(Fo);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=dt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||Wd}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let n=e||this._defaults?.appearance||Us;this._appearanceSignal.set(n)}_appearanceSignal=V(Us);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||Gs}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||Gs}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new y;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=It();constructor(){let e=this._defaults,n=l(Ee);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),pe(()=>this._currentDirection=n.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=U(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let n=this._control,o="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(o+e.controlType),n.controlType&&this._elementRef.nativeElement.classList.add(o+n.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=n.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=n.stateChanges.pipe(je([void 0,void 0]),Qe(()=>[n.errorState,n.userAriaDescribedBy]),Cn(),K(([[r,s],[a,d]])=>r!==a||s!==d)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),n.ngControl&&n.ngControl.valueChanges&&(this._valueChanges=n.ngControl.valueChanges.pipe(Mt(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),ti(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){Fn({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=U(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let n=this._control?this._control.ngControl:null;return n&&n[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let r=this._hintChildren?this._hintChildren.find(a=>a.align==="start"):null,s=this._hintChildren?this._hintChildren.find(a=>a.align==="end"):null;r?e.push(r.id):this._hintLabel&&e.push(this._hintLabelId),s&&e.push(s.id)}else this._errorChildren&&e.push(...this._errorChildren.map(r=>r.id));let n=this._control.describedByIds,o;if(n){let r=this._describedByIds||e;o=e.concat(n.filter(s=>s&&!r.includes(s)))}else o=e;this._control.setDescribedByIds(o),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,n=this._textPrefixContainer?.nativeElement,o=this._iconSuffixContainer?.nativeElement,r=this._textSuffixContainer?.nativeElement,s=e?.getBoundingClientRect().width??0,a=n?.getBoundingClientRect().width??0,d=o?.getBoundingClientRect().width??0,f=r?.getBoundingClientRect().width??0,m=this._currentDirection==="rtl"?"-1":"1",v=`${s+a}px`,G=`calc(${m} * (${v} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,O=`var(--mat-mdc-form-field-label-transform, ${qd} translateX(${G}))`,j=s+a+d+f;return[O,j]}_writeOutlinedLabelStyles(e){if(e!==null){let[n,o]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=n),o!==null&&this._notchedOutline?._setMaxWidth(o)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let n=e.getRootNode();return n&&n!==e}return document.documentElement.contains(e)}static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["mat-form-field"]],contentQueries:function(n,o,r){if(n&1&&($o(r,o._labelChild,Fo,5),qo(r,cn,5)(r,Oo,5)(r,Po,5)(r,Ws,5)(r,Io,5)),n&2){Rn();let s;N(s=B())&&(o._formFieldControl=s.first),N(s=B())&&(o._prefixChildren=s),N(s=B())&&(o._suffixChildren=s),N(s=B())&&(o._errorChildren=s),N(s=B())&&(o._hintChildren=s)}},viewQuery:function(n,o){if(n&1&&(Zo(o._iconPrefixContainerSignal,Ps,5)(o._textPrefixContainerSignal,Vs,5)(o._iconSuffixContainerSignal,Ns,5)(o._textSuffixContainerSignal,Bs,5),Ce(Sd,5)(Ps,5)(Vs,5)(Ns,5)(Bs,5)(Ls,5)(js,5)(Hs,5)),n&2){Rn(4);let r;N(r=B())&&(o._textField=r.first),N(r=B())&&(o._iconPrefixContainer=r.first),N(r=B())&&(o._textPrefixContainer=r.first),N(r=B())&&(o._iconSuffixContainer=r.first),N(r=B())&&(o._textSuffixContainer=r.first),N(r=B())&&(o._floatingLabel=r.first),N(r=B())&&(o._notchedOutline=r.first),N(r=B())&&(o._lineRipple=r.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(n,o){n&2&&q("mat-mdc-form-field-label-always-float",o._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",o._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",o._hasIconSuffix)("mat-form-field-invalid",o._control.errorState)("mat-form-field-disabled",o._control.disabled)("mat-form-field-autofilled",o._control.autofilled)("mat-form-field-appearance-fill",o.appearance=="fill")("mat-form-field-appearance-outline",o.appearance=="outline")("mat-form-field-hide-placeholder",o._hasFloatingLabel()&&!o._shouldLabelFloat())("mat-primary",o.color!=="accent"&&o.color!=="warn")("mat-accent",o.color==="accent")("mat-warn",o.color==="warn")("ng-untouched",o._shouldForward("untouched"))("ng-touched",o._shouldForward("touched"))("ng-pristine",o._shouldForward("pristine"))("ng-dirty",o._shouldForward("dirty"))("ng-valid",o._shouldForward("valid"))("ng-invalid",o._shouldForward("invalid"))("ng-pending",o._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[ae([{provide:un,useExisting:i},{provide:qs,useExisting:i}])],ngContentSelectors:Ed,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(n,o){if(n&1&&(ii(Dd),re(0,Td,1,1,"ng-template",null,0,Yo),h(2,"div",6,1),A("click",function(s){return o._control.onContainerClick(s)}),D(4,Rd,1,0,"div",7),h(5,"div",8),D(6,Id,2,2,"div",9),D(7,Od,3,0,"div",10),D(8,Pd,3,0,"div",11),h(9,"div",12),D(10,Nd,1,1,null,13),me(11),g(),D(12,Bd,3,0,"div",14),D(13,Ld,3,0,"div",15),g(),D(14,zd,1,0,"div",16),g(),h(15,"div",17),D(16,Hd,2,0,"div",18)(17,Ud,5,1,"div",19),g()),n&2){let r;p(2),q("mdc-text-field--filled",!o._hasOutline())("mdc-text-field--outlined",o._hasOutline())("mdc-text-field--no-label",!o._hasFloatingLabel())("mdc-text-field--disabled",o._control.disabled)("mdc-text-field--invalid",o._control.errorState),p(2),E(!o._hasOutline()&&!o._control.disabled?4:-1),p(2),E(o._hasOutline()?6:-1),p(),E(o._hasIconPrefix?7:-1),p(),E(o._hasTextPrefix?8:-1),p(2),E(!o._hasOutline()||o._forceDisplayInfixLabel()?10:-1),p(2),E(o._hasTextSuffix?12:-1),p(),E(o._hasIconSuffix?13:-1),p(),E(o._hasOutline()?-1:14),p(),q("mat-mdc-form-field-subscript-dynamic-size",o.subscriptSizing==="dynamic");let s=o._getSubscriptMessageType();p(),E((r=s)==="error"?16:r==="hint"?17:-1)}},dependencies:[Ls,js,Qo,Hs,Io],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-filled-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-filled-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-outlined-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-outlined-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-filled-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-outlined-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
  border-top-right-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) {
  background-color: var(--mat-form-field-filled-container-color, var(--mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-filled-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-hover-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-filled-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--mat-form-field-filled-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-filled-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-filled-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-filled-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-outlined-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--mat-form-field-outlined-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-outlined-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-outlined-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-outlined-label-text-tracking, var(--mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-outline-color, var(--mat-sys-outline));
  border-width: var(--mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-hover-outline-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-focus-outline-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-hover-outline-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-focus-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-active-indicator-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-hover-active-indicator-color, var(--mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-active-indicator-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-hover-active-indicator-color, var(--mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-focus-active-indicator-color, var(--mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-error-focus-active-indicator-color, var(--mat-sys-error));
}

.mdc-line-ripple--active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--mat-form-field-container-height, 56px);
  padding-top: var(--mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--mat-form-field-error-text-color, var(--mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-subscript-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-form-field-subscript-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-form-field-subscript-text-size, var(--mat-sys-body-small-size));
  letter-spacing: var(--mat-form-field-subscript-text-tracking, var(--mat-sys-body-small-tracking));
  font-weight: var(--mat-form-field-subscript-text-weight, var(--mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-form-field-state-layer-color, var(--mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--mat-form-field-select-option-text-color, var(--mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--mat-form-field-enabled-select-arrow-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-focus-select-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-container-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-form-field-container-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-form-field-container-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-form-field-container-text-tracking, var(--mat-sys-body-large-tracking));
  font-weight: var(--mat-form-field-container-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--mat-form-field-outlined-label-text-populated-size) * var(--mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-leading-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-trailing-icon-color, var(--mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-hover-trailing-icon-color, var(--mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-focus-trailing-icon-color, var(--mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})}return i})();var Ke=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=oe({type:i});static \u0275inj=ie({imports:[ir,St,ri]})}return i})();var $d=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275cmp=x({type:i,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(n,o){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return i})(),Zd={passive:!0},Ys=(()=>{class i{_platform=l(ee);_ngZone=l(R);_renderer=l(De).createRenderer(null,null);_styleLoader=l(Rt);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return No;this._styleLoader.load($d);let n=Ft(e),o=this._monitoredElements.get(n);if(o)return o.subject;let r=new y,s="cdk-text-field-autofilled",a=f=>{f.animationName==="cdk-text-field-autofill-start"&&!n.classList.contains(s)?(n.classList.add(s),this._ngZone.run(()=>r.next({target:f.target,isAutofilled:!0}))):f.animationName==="cdk-text-field-autofill-end"&&n.classList.contains(s)&&(n.classList.remove(s),this._ngZone.run(()=>r.next({target:f.target,isAutofilled:!1})))},d=this._ngZone.runOutsideAngular(()=>(n.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(n,"animationstart",a,Zd)));return this._monitoredElements.set(n,{subject:r,unlisten:d}),r}stopMonitoring(e){let n=Ft(e),o=this._monitoredElements.get(n);o&&(o.unlisten(),o.subject.complete(),n.classList.remove("cdk-text-field-autofill-monitored"),n.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(n))}ngOnDestroy(){this._monitoredElements.forEach((e,n)=>this.stopMonitoring(n))}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})();var Xs=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=oe({type:i});static \u0275inj=ie({})}return i})();var Ks=new b("");var Qs=new b("MAT_INPUT_VALUE_ACCESSOR");var Js=(()=>{class i{isErrorState(e,n){return!!(e&&e.invalid&&(e.touched||n&&n.submitted))}isSignalErrorState(e){if(!e)return!1;let n=e().invalid(),o=e().touched();return n&&o}static \u0275fac=function(n){return new(n||i)};static \u0275prov=L({token:i,factory:i.\u0275fac})}return i})();var hn=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(t,e,n,o,r){this._defaultMatcher=t,this._parentFormGroup=n,this._parentForm=o,this._stateChanges=r,e?Re(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let t=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==t&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(t){if(this.formField&&t?.isSignalErrorState)return t.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,n=this.ngControl?this.ngControl.control:null;return t?.isErrorState(n,e)??!1}};var Yd=["button","checkbox","file","hidden","image","radio","range","reset","submit"],Xd=new b("MAT_INPUT_CONFIG"),fn=(()=>{class i{_elementRef=l(k);_platform=l(ee);ngControl=l(He,{optional:!0,self:!0});_autofillMonitor=l(Ys);_ngZone=l(R);_formField=l(un,{optional:!0});_renderer=l(W);_uid=l(ve).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=l(Xd,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new y;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=dt(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(ce.required)??!1}set required(e){this._required=dt(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&Bn().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=dt(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>Bn().has(e));constructor(){let e=l(Ro,{optional:!0}),n=l(Xe,{optional:!0}),o=l(Js),r=l(Qs,{optional:!0,self:!0}),s=l(Ks,{optional:!0,self:!0}),a=this._elementRef.nativeElement,d=a.nodeName.toLowerCase();r?Re(r.value)?this._signalBasedValueAccessor=r:this._inputValueAccessor=r:this._inputValueAccessor=a,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(a,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new hn(o,s||this.ngControl,n,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=d==="select",this._isTextarea=d==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=a.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&pe(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let n=this._elementRef.nativeElement;n.type==="number"?(n.type="text",n.setSelectionRange(0,0),n.type="number"):n.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let n=this._elementRef.nativeElement;this._previousPlaceholder=e,e?n.setAttribute("placeholder",e):n.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){Yd.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,n=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&n&&n.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let n=this._elementRef.nativeElement;e.length?n.setAttribute("aria-describedby",e.join(" ")):n.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let n=e.target;!n.value&&n.selectionStart===0&&n.selectionEnd===0&&(n.setSelectionRange(1,1),n.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(n){return new(n||i)};static \u0275dir=C({type:i,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(n,o){n&1&&A("focus",function(){return o._focusChanged(!0)})("blur",function(){return o._focusChanged(!1)})("input",function(){return o._onInput()}),n&2&&(Oe("id",o.id)("disabled",o.disabled&&!o.disabledInteractive)("required",o.required),Z("name",o.name||null)("readonly",o._getReadonlyAttribute())("aria-disabled",o.disabled&&o.disabledInteractive?"true":null)("aria-invalid",o.empty&&o.required?null:o.errorState)("aria-required",o.required)("id",o.id),q("mat-input-server",o._isServer)("mat-mdc-form-field-textarea-control",o._isInFormField&&o._isTextarea)("mat-mdc-form-field-input-control",o._isInFormField)("mat-mdc-input-disabled-interactive",o.disabledInteractive)("mdc-text-field__input",o._isInFormField)("mat-mdc-native-select-inline",o._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",Ge]},exportAs:["matInput"],features:[ae([{provide:cn,useExisting:i}]),J]})}return i})(),mn=(()=>{class i{static \u0275fac=function(n){return new(n||i)};static \u0275mod=oe({type:i});static \u0275inj=ie({imports:[Ke,Ke,Xs,ri]})}return i})();var pn=class i{fb=l(an);store=l(gn);dialogRef=l(Be);data=l(qt);matDialog=l(Ze);signupForm=this.fb.group({name:["Fares",ce.required],email:["fares@test.com",ce.required],password:["123456",ce.required],confirmPassword:["123456",ce.required]});signUp(){if(!this.signupForm.valid){this.signupForm.markAllAsTouched();return}let{name:t,email:e,password:n}=this.signupForm.getRawValue();this.store.signUp({name:t,email:e,password:n,dialogId:this.dialogRef.id,checkout:this.data?.checkout})}openSignInDialog(){this.dialogRef.close(),this.matDialog.open(Dt,{disableClose:!0,data:{checkout:this.data?.checkout}})}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=x({type:i,selectors:[["app-sign-up-dialog"]],decls:33,vars:1,consts:[[1,"p-8","min-w-[400]","flex","flex-col"],[1,"flex","justify-between"],[1,"text-xl","font-medium","mb-1"],[1,"text-sm","text-gray-500"],["tabindex","-1","matIconButton","","mat-dialog-close","",1,"-my-2","-mr-2"],[1,"mt-6","flex","flex-col",3,"ngSubmit","formGroup"],[1,"mb-4"],["matInput","","formControlName","name","type","text","placeholder","Enter Your Name"],["matPrefix",""],["matInput","","formControlName","email","type","email","placeholder","Enter Your Email"],["matInput","","formControlName","password","type","password","placeholder","Enter Your Password"],["matInput","","formControlName","confirmPassword","type","password","placeholder","Confirm Your Password"],["type","submit","matButton","filled",1,"w-full"],[1,"text-sm","text-gray-500","mt-2","text-center"],[1,"text-blue-600","cursor-pointer",3,"click"]],template:function(e,n){e&1&&(h(0,"div",0)(1,"div",1)(2,"div")(3,"h2",2),c(4,"Sign Up"),g(),h(5,"p",3),c(6,"Join us and start shopping today"),g()(),h(7,"button",4)(8,"mat-icon"),c(9,"close"),g()()(),h(10,"form",5),A("ngSubmit",function(){return n.signUp()}),h(11,"mat-form-field",6),P(12,"input",7),Fe(),h(13,"mat-icon",8),c(14,"person"),g()(),h(15,"mat-form-field",6),P(16,"input",9),Fe(),h(17,"mat-icon",8),c(18,"email"),g()(),h(19,"mat-form-field",6),P(20,"input",10),Fe(),h(21,"mat-icon",8),c(22,"lock"),g()(),h(23,"mat-form-field",6),P(24,"input",11),Fe(),h(25,"mat-icon",8),c(26,"lock"),g()(),h(27,"button",12),c(28," Create Account "),g()(),h(29,"p",13),c(30," Already have an account? "),h(31,"a",14),A("click",function(){return n.openSignInDialog()}),c(32,"Sign In"),g()()()),e&2&&(p(10),S("formGroup",n.signupForm),p(2),Ie(),p(4),Ie(),p(4),Ie(),p(4),Ie())},dependencies:[hi,si,Ke,St,Jt,mn,fn,ai,ui,ln,sn,xt,on,rn,Xe,Qt,Gi],encapsulation:2,changeDetection:1})};var Dt=class i{store=l(gn);fb=l(an);matDialog=l(Ze);data=l(qt);dialogRef=l(Be);passwordVisible=V(!1);signInForm=this.fb.group({email:["Fares@test.com",ce.required],password:["123456",ce.required]});signIn(){if(!this.signInForm.valid){this.signInForm.markAllAsTouched();return}let{email:t,password:e}=this.signInForm.getRawValue();this.store.signIn({email:t,password:e,checkout:this.data?.checkout,dialogId:this.dialogRef.id})}openSignUpDialog(){this.dialogRef.close(),this.matDialog.open(pn,{disableClose:!0,data:{checkout:this.data?.checkout}})}static \u0275fac=function(e){return new(e||i)};static \u0275cmp=x({type:i,selectors:[["app-sign-in-dialog"]],decls:27,vars:3,consts:[[1,"p-8","max-w-[400px]","flex","flex-col"],[1,"flex","justify-between"],[1,"text-xl","font-medium","mb-1"],[1,"text-sm","text-gray-500"],["tabindex","-1","matIconButton","","mat-dialog-close","",1,"-my-2","-mr-2"],[1,"mb-6",3,"ngSubmit","formGroup"],[1,"w-fill","mb-4"],["matInput","","formControlName","email","type","email","placeholder","Enter Your Email"],["matPrefix",""],[1,"w-fill","mb-6"],["matInput","","formControlName","password","placeholder","Enter Yoyr Password","placeholder","Enter Your Email",3,"type"],["matSuffix","","matIconButton","","type","button",1,"mr-2",3,"click"],[3,"fontIcon"],["type","submit","matButton","filled",1,"w-full"],[1,"text-sm","text-gray-500","mt-2","text-center"],[1,"text-blue-600","cursor-pointer",3,"click"]],template:function(e,n){e&1&&(h(0,"div",0)(1,"div",1)(2,"div")(3,"h2",2),c(4,"Sign In"),g(),h(5,"p",3),c(6,"Sign in to account to continye shopping"),g()(),h(7,"button",4)(8,"mat-icon"),c(9,"close"),g()()(),h(10,"form",5),A("ngSubmit",function(){return n.signIn()}),h(11,"mat-form-field",6),P(12,"input",7),Fe(),h(13,"mat-icon",8),c(14,"email"),g()(),h(15,"mat-form-field",9),P(16,"input",10),Fe(),h(17,"mat-icon",8),c(18,"lock"),g(),h(19,"button",11),A("click",function(){return n.passwordVisible.set(!n.passwordVisible())}),P(20,"mat-icon",12),g()(),h(21,"button",13),c(22,"Sign In"),g()(),h(23,"p",14),c(24,"Don't have an account? "),h(25,"a",15),A("click",function(){return n.openSignUpDialog()}),c(26,"Sign Up"),g()()()),e&2&&(p(10),S("formGroup",n.signInForm),p(2),Ie(),p(4),S("type",n.passwordVisible()?"text":"password"),Ie(),p(4),S("fontIcon",n.passwordVisible()?"visibility":"visibility_off"))},dependencies:[hi,si,Ke,St,Jt,Vo,mn,fn,ai,ui,ln,sn,xt,on,rn,Xe,Qt,Gi],styles:[".example-form[_ngcontent-%COMP%]{min-width:150px;max-width:500px;width:100%}.example-full-width[_ngcontent-%COMP%]{width:100%}"],changeDetection:1})};var Qd={products:fr,category:"All",wishlistItems:[],cartItems:[],user:void 0,loading:!1,selectedProductId:void 0};typeof globalThis<"u"&&typeof globalThis.localStorage>"u"&&(globalThis.localStorage={getItem:()=>null,setItem:()=>{},removeItem:()=>{},clear:()=>{},key:()=>null,length:0});var gn=dr({providedIn:"root"},hr(Qd),cr(({category:i,products:t,wishlistItems:e,cartItems:n,selectedProductId:o})=>({filteredProducts:U(()=>i()==="All"?t():t().filter(r=>r.category.toLowerCase()===i().toLowerCase())),wishlistCount:U(()=>e().length),cartCount:U(()=>n().reduce((r,s)=>r+s.quantity,0)),selectedProduct:U(()=>t().find(r=>r.id===o()))})),ur((i,t=l(Fi),e=l(Ze),n=l(er))=>({setCategory(o){X(i,{category:o})},setProductId:ar(o=>{X(i,{selectedProductId:o})}),addToWishlist:o=>{let r=ht(i.wishlistItems(),s=>{s.find(a=>a.id===o.id)||s.push(o)});X(i,{wishlistItems:r}),t.success("Product added to wishlist")},removeFromWishlist:o=>{X(i,{wishlistItems:i.wishlistItems().filter(r=>r.id!==o.id)}),t.success("Product removed from wishlist")},clearWishlist:()=>{X(i,{wishlistItems:[]})},addToCart:(o,r=1)=>{let s=i.cartItems().findIndex(d=>d.product.id===o.id),a=ht(i.cartItems(),d=>{if(s!==-1){d[s].quantity+=r;return}d.push({product:o,quantity:r})});X(i,{cartItems:a}),t.success(s!==-1?"Product Added Again":"Product Added to the cart!")},setItemQuantity(o){let r=i.cartItems().findIndex(a=>a.product.id===o.productId),s=ht(i.cartItems(),a=>{a[r].quantity=o.quantity});X(i,{cartItems:s})},addAllWishlistToCart:()=>{let o=ht(i.cartItems(),r=>{i.wishlistItems().forEach(s=>{r.find(a=>a.product.id===s.id)||r.push({product:s,quantity:1})})});X(i,{cartItems:o,wishlistItems:[]})},moveToWishlist:o=>{let r=i.cartItems().filter(a=>a.product.id!==o.id),s=ht(i.wishlistItems(),a=>{a.find(d=>d.id===o.id)||a.push(o)});X(i,{cartItems:r,wishlistItems:s})},removeFromCart:o=>{X(i,{cartItems:i.cartItems().filter(r=>r.product.id!==o.id)})},proceedToCheckout:()=>{if(!i.user()){e.open(Dt,{disableClose:!0,data:{checkout:!0}});return}n.navigate(["/Checkout"])},signIn:({email:o,password:r,checkout:s,dialogId:a})=>{X(i,{user:{id:"1",email:o,name:"Fares",imageUrl:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"}}),e.getDialogById(a)?.close(),s&&n.navigate(["/Checkout"])},signUp:({email:o,password:r,name:s,checkout:a,dialogId:d})=>{X(i,{user:{id:"1",email:o,name:"Fares",imageUrl:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"}}),e.getDialogById(d)?.close(),a&&n.navigate(["/Checkout"])},signOut:()=>{X(i,{user:void 0})},placeOrder:async()=>{X(i,{loading:!0});let o=i.user();if(!o){t.error("You must be logged in to place an order"),X(i,{loading:!1});return}let r={id:crypto.randomUUID(),userId:o.id,total:Math.round(i.cartItems().reduce((s,a)=>s+a.quantity*a.product.price,0)),items:i.cartItems(),paymentStatus:"success"};await new Promise(s=>setTimeout(s,2e3)),X(i,{loading:!1,cartItems:[]}),n.navigate(["/OrderSuccess"])}})));export{Mc as a,tu as b,Ii as c,pt as d,Cl as e,_t as f,xl as g,ho as h,Ze as i,ms as j,$s as k,St as l,fn as m,pn as n,gn as o};
