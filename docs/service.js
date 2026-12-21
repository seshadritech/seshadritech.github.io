(()=>{var w=(e,t,a=[])=>{let o=document.createElementNS("http://www.w3.org/2000/svg",e);return Object.keys(t).forEach(r=>{o.setAttribute(r,String(t[r]))}),a.length&&a.forEach(r=>{let l=w(...r);o.appendChild(l)}),o},P=([e,t,a])=>w(e,t,a);var L=e=>Array.from(e.attributes).reduce((t,a)=>(t[a.name]=a.value,t),{}),R=e=>typeof e=="string"?e:!e||!e.class?"":e.class&&typeof e.class=="string"?e.class.split(" "):e.class&&Array.isArray(e.class)?e.class:"",y=e=>e.flatMap(R).map(a=>a.trim()).filter(Boolean).filter((a,o,r)=>r.indexOf(a)===o).join(" "),q=e=>e.replace(/(\w)(\w*)(_|-|\s*)/g,(t,a,o)=>a.toUpperCase()+o.toLowerCase()),u=(e,{nameAttr:t,icons:a,attrs:o})=>{let r=e.getAttribute(t);if(r==null)return;let l=q(r),C=a[l];if(!C)return console.warn(`${e.outerHTML} icon name was not found in the provided icons object.`);let h=L(e),[B,M,F]=C,g={...M,"data-lucide":r,...o,...h},S=y(["lucide",`lucide-${r}`,h,o]);S&&Object.assign(g,{class:S});let D=P([B,g,F]);return e.parentNode?.replaceChild(D,e)};var f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var d=["svg",f,[["path",{d:"m9 18 6-6-6-6"}]]];var p=["svg",f,[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]]];var m=["svg",f,[["line",{x1:"4",x2:"20",y1:"12",y2:"12"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18"}]]];var x=["svg",f,[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"}]]];var s=["svg",f,[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]]];var i=["svg",f,[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]]];var k=({icons:e={},nameAttr:t="data-lucide",attrs:a={}}={})=>{if(!Object.values(e).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof document>"u")throw new Error("`createIcons()` only works in a browser environment.");let o=document.querySelectorAll(`[${t}]`);if(Array.from(o).forEach(r=>u(r,{nameAttr:t,icons:e,attrs:a})),t==="data-lucide"){let r=document.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(l=>u(l,{nameAttr:"icon-name",icons:e,attrs:a})))}};k({icons:{Phone:x,Menu:m,ChevronRight:d,Rotate3d:s,Maximize:p,X:i}});var n=document.querySelector("#menu"),A=document.querySelector("#nav");function c(e){A.classList.toggle("open",e),n.setAttribute("aria-expanded",String(e))}n.onclick=()=>c(!A.classList.contains("open"));document.addEventListener("keydown",e=>{e.key==="Escape"&&c(!1)});document.addEventListener("click",e=>{n.contains(e.target)||c(!1)});})();
/*! Bundled license information:

lucide/dist/esm/createElement.js:
lucide/dist/esm/replaceElement.js:
lucide/dist/esm/defaultAttributes.js:
lucide/dist/esm/icons/chevron-right.js:
lucide/dist/esm/icons/maximize.js:
lucide/dist/esm/icons/menu.js:
lucide/dist/esm/icons/phone.js:
lucide/dist/esm/icons/rotate-3d.js:
lucide/dist/esm/icons/x.js:
lucide/dist/esm/lucide.js:
  (**
   * @license lucide v0.468.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
