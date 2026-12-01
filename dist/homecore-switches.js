(function(){"use strict";/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var pt;const q=globalThis,le=q.ShadowRoot&&(q.ShadyCSS===void 0||q.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Se=Symbol(),Ce=new WeakMap;let ut=class{constructor(e,t,o){if(this._$cssResult$=!0,o!==Se)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(le&&e===void 0){const o=t!==void 0&&t.length===1;o&&(e=Ce.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&Ce.set(t,e))}return e}toString(){return this.cssText}};const gt=a=>new ut(typeof a=="string"?a:a+"",void 0,Se),bt=(a,e)=>{if(le)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const o=document.createElement("style"),r=q.litNonce;r!==void 0&&o.setAttribute("nonce",r),o.textContent=t.cssText,a.appendChild(o)}},Ee=le?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(const o of e.cssRules)t+=o.cssText;return gt(t)})(a):a;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:mt,defineProperty:ft,getOwnPropertyDescriptor:vt,getOwnPropertyNames:wt,getOwnPropertySymbols:xt,getPrototypeOf:yt}=Object,x=globalThis,Te=x.trustedTypes,$t=Te?Te.emptyScript:"",he=x.reactiveElementPolyfillSupport,L=(a,e)=>a,ce={toAttribute(a,e){switch(e){case Boolean:a=a?$t:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Pe=(a,e)=>!mt(a,e),He={attribute:!0,type:String,converter:ce,reflect:!1,useDefault:!1,hasChanged:Pe};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),x.litPropertyMetadata??(x.litPropertyMetadata=new WeakMap);let T=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=He){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const o=Symbol(),r=this.getPropertyDescriptor(e,o,t);r!==void 0&&ft(this.prototype,e,r)}}static getPropertyDescriptor(e,t,o){const{get:r,set:s}=vt(this.prototype,e)??{get(){return this[t]},set(i){this[t]=i}};return{get:r,set(i){const n=r==null?void 0:r.call(this);s==null||s.call(this,i),this.requestUpdate(e,n,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??He}static _$Ei(){if(this.hasOwnProperty(L("elementProperties")))return;const e=yt(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(L("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(L("properties"))){const t=this.properties,o=[...wt(t),...xt(t)];for(const r of o)this.createProperty(r,t[r])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[o,r]of t)this.elementProperties.set(o,r)}this._$Eh=new Map;for(const[t,o]of this.elementProperties){const r=this._$Eu(t,o);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const o=new Set(e.flat(1/0).reverse());for(const r of o)t.unshift(Ee(r))}else e!==void 0&&t.push(Ee(e));return t}static _$Eu(e,t){const o=t.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(t=>t(this))}addController(e){var t;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((t=e.hostConnected)==null||t.call(e))}removeController(e){var t;(t=this._$EO)==null||t.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const o of t.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return bt(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(t=>{var o;return(o=t.hostConnected)==null?void 0:o.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(t=>{var o;return(o=t.hostDisconnected)==null?void 0:o.call(t)})}attributeChangedCallback(e,t,o){this._$AK(e,o)}_$ET(e,t){var s;const o=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,o);if(r!==void 0&&o.reflect===!0){const i=(((s=o.converter)==null?void 0:s.toAttribute)!==void 0?o.converter:ce).toAttribute(t,o.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){var s,i;const o=this.constructor,r=o._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const n=o.getPropertyOptions(r),d=typeof n.converter=="function"?{fromAttribute:n.converter}:((s=n.converter)==null?void 0:s.fromAttribute)!==void 0?n.converter:ce;this._$Em=r;const h=d.fromAttribute(t,n.type);this[r]=h??((i=this._$Ej)==null?void 0:i.get(r))??h,this._$Em=null}}requestUpdate(e,t,o,r=!1,s){var i;if(e!==void 0){const n=this.constructor;if(r===!1&&(s=this[e]),o??(o=n.getPropertyOptions(e)),!((o.hasChanged??Pe)(s,t)||o.useDefault&&o.reflect&&s===((i=this._$Ej)==null?void 0:i.get(e))&&!this.hasAttribute(n._$Eu(e,o))))return;this.C(e,t,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:o,reflect:r,wrapped:s},i){o&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,i??t??this[e]),s!==!0||i!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var o;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[s,i]of this._$Ep)this[s]=i;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[s,i]of r){const{wrapped:n}=i,d=this[s];n!==!0||this._$AL.has(s)||d===void 0||this.C(s,void 0,i,d)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),(o=this._$EO)==null||o.forEach(r=>{var s;return(s=r.hostUpdate)==null?void 0:s.call(r)}),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){var t;(t=this._$EO)==null||t.forEach(o=>{var r;return(r=o.hostUpdated)==null?void 0:r.call(o)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(t=>this._$ET(t,this[t]))),this._$EM()}updated(e){}firstUpdated(e){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[L("elementProperties")]=new Map,T[L("finalized")]=new Map,he==null||he({ReactiveElement:T}),(x.reactiveElementVersions??(x.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const z=globalThis,Re=a=>a,G=z.trustedTypes,Oe=G?G.createPolicy("lit-html",{createHTML:a=>a}):void 0,Ne="$lit$",y=`lit$${Math.random().toFixed(9).slice(2)}$`,Le="?"+y,kt=`<${Le}>`,_=document,M=()=>_.createComment(""),U=a=>a===null||typeof a!="object"&&typeof a!="function",pe=Array.isArray,_t=a=>pe(a)||typeof(a==null?void 0:a[Symbol.iterator])=="function",ue=`[ 	
\f\r]`,V=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ze=/-->/g,Me=/>/g,A=RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ue=/'/g,Ve=/"/g,Fe=/^(?:script|style|textarea|title)$/i,At=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),u=At(1),P=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Ie=new WeakMap,S=_.createTreeWalker(_,129);function Be(a,e){if(!pe(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Oe!==void 0?Oe.createHTML(e):e}const St=(a,e)=>{const t=a.length-1,o=[];let r,s=e===2?"<svg>":e===3?"<math>":"",i=V;for(let n=0;n<t;n++){const d=a[n];let h,g,l=-1,m=0;for(;m<d.length&&(i.lastIndex=m,g=i.exec(d),g!==null);)m=i.lastIndex,i===V?g[1]==="!--"?i=ze:g[1]!==void 0?i=Me:g[2]!==void 0?(Fe.test(g[2])&&(r=RegExp("</"+g[2],"g")),i=A):g[3]!==void 0&&(i=A):i===A?g[0]===">"?(i=r??V,l=-1):g[1]===void 0?l=-2:(l=i.lastIndex-g[2].length,h=g[1],i=g[3]===void 0?A:g[3]==='"'?Ve:Ue):i===Ve||i===Ue?i=A:i===ze||i===Me?i=V:(i=A,r=void 0);const k=i===A&&a[n+1].startsWith("/>")?" ":"";s+=i===V?d+kt:l>=0?(o.push(h),d.slice(0,l)+Ne+d.slice(l)+y+k):d+y+(l===-2?n:k)}return[Be(a,s+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]};class F{constructor({strings:e,_$litType$:t},o){let r;this.parts=[];let s=0,i=0;const n=e.length-1,d=this.parts,[h,g]=St(e,t);if(this.el=F.createElement(h,o),S.currentNode=this.el.content,t===2||t===3){const l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=S.nextNode())!==null&&d.length<n;){if(r.nodeType===1){if(r.hasAttributes())for(const l of r.getAttributeNames())if(l.endsWith(Ne)){const m=g[i++],k=r.getAttribute(l).split(y),de=/([.?@])?(.*)/.exec(m);d.push({type:1,index:s,name:de[2],strings:k,ctor:de[1]==="."?Et:de[1]==="?"?Tt:de[1]==="@"?Pt:W}),r.removeAttribute(l)}else l.startsWith(y)&&(d.push({type:6,index:s}),r.removeAttribute(l));if(Fe.test(r.tagName)){const l=r.textContent.split(y),m=l.length-1;if(m>0){r.textContent=G?G.emptyScript:"";for(let k=0;k<m;k++)r.append(l[k],M()),S.nextNode(),d.push({type:2,index:++s});r.append(l[m],M())}}}else if(r.nodeType===8)if(r.data===Le)d.push({type:2,index:s});else{let l=-1;for(;(l=r.data.indexOf(y,l+1))!==-1;)d.push({type:7,index:s}),l+=y.length-1}s++}}static createElement(e,t){const o=_.createElement("template");return o.innerHTML=e,o}}function H(a,e,t=a,o){var i,n;if(e===P)return e;let r=o!==void 0?(i=t._$Co)==null?void 0:i[o]:t._$Cl;const s=U(e)?void 0:e._$litDirective$;return(r==null?void 0:r.constructor)!==s&&((n=r==null?void 0:r._$AO)==null||n.call(r,!1),s===void 0?r=void 0:(r=new s(a),r._$AT(a,t,o)),o!==void 0?(t._$Co??(t._$Co=[]))[o]=r:t._$Cl=r),r!==void 0&&(e=H(a,r._$AS(a,e.values),r,o)),e}class Ct{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:o}=this._$AD,r=((e==null?void 0:e.creationScope)??_).importNode(t,!0);S.currentNode=r;let s=S.nextNode(),i=0,n=0,d=o[0];for(;d!==void 0;){if(i===d.index){let h;d.type===2?h=new I(s,s.nextSibling,this,e):d.type===1?h=new d.ctor(s,d.name,d.strings,this,e):d.type===6&&(h=new Ht(s,this,e)),this._$AV.push(h),d=o[++n]}i!==(d==null?void 0:d.index)&&(s=S.nextNode(),i++)}return S.currentNode=_,r}p(e){let t=0;for(const o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,t),t+=o.strings.length-2):o._$AI(e[t])),t++}}class I{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,t,o,r){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=o,this.options=r,this._$Cv=(r==null?void 0:r.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=H(this,e,t),U(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==P&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):_t(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&U(this._$AH)?this._$AA.nextSibling.data=e:this.T(_.createTextNode(e)),this._$AH=e}$(e){var s;const{values:t,_$litType$:o}=e,r=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=F.createElement(Be(o.h,o.h[0]),this.options)),o);if(((s=this._$AH)==null?void 0:s._$AD)===r)this._$AH.p(t);else{const i=new Ct(r,this),n=i.u(this.options);i.p(t),this.T(n),this._$AH=i}}_$AC(e){let t=Ie.get(e.strings);return t===void 0&&Ie.set(e.strings,t=new F(e)),t}k(e){pe(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let o,r=0;for(const s of e)r===t.length?t.push(o=new I(this.O(M()),this.O(M()),this,this.options)):o=t[r],o._$AI(s),r++;r<t.length&&(this._$AR(o&&o._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){var o;for((o=this._$AP)==null?void 0:o.call(this,!1,!0,t);e!==this._$AB;){const r=Re(e).nextSibling;Re(e).remove(),e=r}}setConnected(e){var t;this._$AM===void 0&&(this._$Cv=e,(t=this._$AP)==null||t.call(this,e))}}class W{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,o,r,s){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=c}_$AI(e,t=this,o,r){const s=this.strings;let i=!1;if(s===void 0)e=H(this,e,t,0),i=!U(e)||e!==this._$AH&&e!==P,i&&(this._$AH=e);else{const n=e;let d,h;for(e=s[0],d=0;d<s.length-1;d++)h=H(this,n[o+d],t,d),h===P&&(h=this._$AH[d]),i||(i=!U(h)||h!==this._$AH[d]),h===c?e=c:e!==c&&(e+=(h??"")+s[d+1]),this._$AH[d]=h}i&&!r&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Et extends W{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}}class Tt extends W{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}}class Pt extends W{constructor(e,t,o,r,s){super(e,t,o,r,s),this.type=5}_$AI(e,t=this){if((e=H(this,e,t,0)??c)===P)return;const o=this._$AH,r=e===c&&o!==c||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,s=e!==c&&(o===c||r);r&&this.element.removeEventListener(this.name,this,o),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t;typeof this._$AH=="function"?this._$AH.call(((t=this.options)==null?void 0:t.host)??this.element,e):this._$AH.handleEvent(e)}}class Ht{constructor(e,t,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){H(this,e)}}const ge=z.litHtmlPolyfillSupport;ge==null||ge(F,I),(z.litHtmlVersions??(z.litHtmlVersions=[])).push("3.3.3");const be=(a,e,t)=>{const o=(t==null?void 0:t.renderBefore)??e;let r=o._$litPart$;if(r===void 0){const s=(t==null?void 0:t.renderBefore)??null;o._$litPart$=r=new I(e.insertBefore(M(),s),s,void 0,t??{})}return r._$AI(a),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const C=globalThis;class K extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=be(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return P}}K._$litElement$=!0,K.finalized=!0,(pt=C.litElementHydrateSupport)==null||pt.call(C,{LitElement:K});const me=C.litElementPolyfillSupport;me==null||me({LitElement:K}),(C.litElementVersions??(C.litElementVersions=[])).push("4.2.2");const Rt="https://github.com/home-assistant/frontend/blob/dev/",je=a=>`${Rt}${a}`,De={colours:{was:[["Page (dark)","#111111","#090909"],["Card (dark)","#1C1C1C","#222222"],["Text (dark)","#E1E1E1","#D9D9D9"],["Muted text (dark)","#9B9B9B","#969696"],["Page (light)","#FAFAFA","#EEEBE8"],["Card (light)","#FFFFFF","#FBF9F6"],["Text (light)","#212121","#26221E"],["Accent","#009AC7","#03A9F4, both modes"]]},type:{was:[["Font","Roboto","Geist"]],code:["src/html/_style_base.html.template"]},shadows:{was:[["Shadows","soft","none"]]},grid:{was:[["Row height","56","60"],["Space between cards","8","16"],["Space between sections","32 across, 24 down","16"]]},sections:{was:[["Corner","16","34"],["Padding","8","10"],["Space between cards inside","8","10"]],code:["src/panels/lovelace/sections/section-container.ts","src/panels/lovelace/sections/hui-grid-section.ts"]},cards:{was:[["Corner","12","34"],["Edge","1","0.4"]]},tiles:{was:[["Corner, one row","12","24"],["Corner, with controls","12","28"],["Icon","36","40"],["Padding, with controls","10 sides, 0 top","18 all round"],["Controls","42 tall","46 tall"],["Space between controls","12","14"]],code:["src/components/tile/ha-tile-container.ts","src/panels/lovelace/cards/hui-tile-card.ts","src/components/tile/ha-tile-icon.ts","src/panels/lovelace/card-features/hui-card-features.ts"]},icons:{was:[["Size","48","40"],["Shape","round","corner 16"],["Tile icon shape","round","corner 16"]]},controls:{was:[["Corner","12","16"]]},segments:{was:[["Height","set by the content","46"],["Corner","12","16"],["Each segment's corner","8","12"],["Selected segment","blue","card fill"]],code:["src/panels/lovelace/cards/map/hui-map-overview.ts","src/components/ha-button-toggle-group.ts"]},buttons:{was:[["Height","40","46"],["Shape","pill","corner 16"]]},switch:{was:[["Size","48 × 24","42 × 24"],["Knob","18","20"]]},inputs:{was:[["Height","56","46"],["Shape","underlined, no corners","corner 16, 0.4 hairline"],["Label","inside the field","above it, 12, 8 apart"],["Focus","blue underline","blue ring"],["Search","40, corner 10","46, corner 16"],["Space between fields","8","14"],["Empty warning area","28","0"]],code:["src/components/input/wa-input-mixin.ts","src/components/input/ha-input.ts","src/components/ha-picker-field.ts","src/components/ha-labels-picker.ts","src/panels/config/entities/entity-registry-settings-editor.ts"]},rows:{was:[["Row height","48","60"],["Padding","12 / 16","10"],["Gap","16","10"],["Corner (and hover)","4","24"],["List inside its card","0","10 in"],["Map pictures","48, corner 12","40, corner 16"]],code:["src/components/item/ha-list-item-base.ts","src/panels/lovelace/cards/map/hui-map-overview.ts"]},tables:{was:[["Row height","52 / 60 / 72","60"],["Cell padding","16","10"],["Content from the edge","16","20"],["Line between rows","1","0.4"]],code:["src/components/data-table/ha-data-table.ts"]},automationRows:{was:[["Corner","12 (34 with Cards on)","24"],["Height","48","60"],["Padding","12","10"],["Icon","bare, at the top","40 box, corner 16, centred"]],code:["src/components/automation/ha-automation-row.ts","src/panels/config/automation/styles.ts"]},calendar:{was:[["Lines","1","0.4"],["Box inside the card","edge, corner 4","none"],["Card padding","8","10"],["Add event from the card's corner","24","18"],["Buttons and views","blue","neutral"],["Arrows","32","40"],["Title","24","18"],["Top bar on its page","12 in","20 in"]],code:["src/panels/calendar/ha-full-calendar.ts","src/panels/lovelace/cards/hui-calendar-card.ts","src/panels/calendar/ha-panel-calendar.ts","src/resources/fullcalendar-theme.ts"]},popups:{was:[["Corner","20","34"],["Padding","24","20"],["Header sides","4–8","20"],["Header height","48","40"],["Map sheet corner","16","34"]],code:["src/components/ha-dialog-header.ts","src/panels/lovelace/cards/map/hui-map-overview.ts"]},stripPopups:{was:[["Cards inside popups","background and edge","none"]]},stripSettings:{was:[["Cards on settings pages","background and edge","none"]]}},fe="var(--ha-tile-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))",qe=`var(--ha-tile-border-radius-tall, ${fe})`,ve="var(--ha-automation-row-border-radius, var(--ha-card-border-radius, var(--ha-border-radius-lg)))",R=`
  ha-card {
    border-radius: ${ve};
  }
`,Z=`
  .sortable-ghost {
    border-radius: ${ve};
  }
`,Ge=`
  .section-container.has-background {
    padding: var(--ha-section-padding, var(--ha-space-2));
    --ha-section-inner-gap: var(--ha-section-background-gap);
  }
  .section-container.align-background {
    margin-top: var(--ha-section-padding, var(--ha-space-2));
    margin-bottom: var(--ha-section-padding, var(--ha-space-2));
  }
`,We=`
  .input::part(label) {
    position: var(--ha-input-label-position, absolute);
    margin-bottom: var(--ha-input-label-gap, 0);
    font-size: var(--ha-input-label-font-size, var(--ha-font-size-m));
  }
  .input::part(base) {
    border-top-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-top-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
    border-bottom-left-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border-bottom-right-radius: var(--ha-input-border-radius, var(--ha-border-radius-square));
    border: var(--ha-input-border, none);
    font-size: var(--ha-input-font-size, inherit);
  }
  .input::part(hint) {
    min-height: var(--ha-input-hint-min-height, var(--ha-space-5));
  }
`,Ot={"ha-tile-container":`
    .background {
      border-radius: ${fe};
    }
    :host([hc-tall]) .background {
      border-radius: ${qe};
    }
    .content {
      padding: var(--ha-tile-head-padding, 0 10px);
    }
    :host([hc-tall]) .content {
      padding: var(--ha-tile-head-padding-tall, var(--ha-tile-head-padding, 0 10px));
      align-items: var(--ha-tile-head-align, center);
      flex-grow: var(--ha-tile-head-grow, 1);
      min-height: var(--ha-tile-head-min-height, var(--row-height, 56px));
      /* head + gap to the controls as one box that gives way, so the padding
         round the tile stays equal when the tile is shorter */
      box-sizing: content-box;
      height: var(--ha-tile-head-height-tall, auto);
      flex-shrink: 1;
    }
    :host([hc-tall]) ::slotted([slot="features"]) {
      margin-top: auto;
    }
    ::slotted([slot="features"]) {
      padding: var(--ha-tile-features-padding, 0 var(--ha-space-3) var(--ha-space-3) var(--ha-space-3));
    }
  `,"hui-tile-card":`
    ha-card {
      border-radius: ${fe};
    }
    ha-card:has(ha-tile-container[hc-tall]) {
      border-radius: ${qe};
    }
  `,"ha-tile-icon":`
    :host {
      --tile-icon-size: var(--ha-tile-icon-size, 36px);
    }
  `,"hui-card-features":`
    :host {
      --feature-height: var(--ha-card-feature-height, 42px);
    }
  `,"ha-button-toggle-group":`
    :host([hc~="segments"]) wa-button-group {
      box-sizing: border-box;
      padding: var(--ha-segments-padding);
      border-radius: var(--ha-segments-border-radius);
      background: var(--ha-color-form-background);
      border: 0.4px solid var(--divider-color);
    }
    :host([hc~="segments"]) wa-button-group::part(base) {
      gap: var(--ha-segments-padding);
    }
    /* Figma Segments: only the selected segment has a fill (the card's) */
    :host([hc~="segments"]) ha-button {
      --wa-color-neutral-fill-normal: transparent;
      --wa-color-neutral-on-normal: var(--secondary-text-color);
      --wa-color-neutral-fill-loud: var(--card-background-color);
      --wa-color-neutral-on-loud: var(--primary-text-color);
      --ha-button-height: calc(var(--ha-segments-height) - 2 * var(--ha-segments-padding));
      --_button-start-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-start-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-start-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
      --_button-end-end-radius: calc(var(--ha-segments-border-radius) - var(--ha-segments-padding));
    }
  `,"ha-full-calendar":`
    ha-button[slot="fab"]:not(.below) {
      bottom: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      right: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
      inset-inline-end: var(--ha-fab-offset, var(--ha-fab-inset, var(--ha-space-4)));
    }
    /* only while the Calendar switch is on (the plugin marks the part) */
    :host([hc~="calendar"]) .prev,
    :host([hc~="calendar"]) .next {
      --ha-icon-button-size: 40px;
    }
    /* Figma Button: the field fill (no colour) */
    :host([hc~="calendar"]) ha-button.today {
      --wa-color-neutral-fill-normal: var(--ha-color-form-background);
      --wa-color-neutral-on-normal: var(--primary-text-color);
      --wa-color-neutral-fill-quiet: var(--ha-color-form-background);
      --wa-color-neutral-on-quiet: var(--primary-text-color);
    }
    :host([hc~="calendar"]) h1 {
      font-size: 18px;
      font-weight: 500;
      line-height: 1.1;
      letter-spacing: -0.02em;
    }
    .ha-fc-day-row,
    .ha-fc-table-header > * {
      border-bottom-width: var(--ha-calendar-line-width, 1px);
    }
    .ha-fc-day-row > *,
    .ha-fc-table-header > * > *,
    .ha-fc-table-header > * > * > * {
      border-left-width: var(--ha-calendar-line-width, 1px);
    }
    ha-button.below[slot="fab"] {
      margin-bottom: var(--ha-fab-offset, 0px);
      margin-inline-end: var(--ha-fab-offset, 0px);
    }
  `,"ha-panel-calendar":`
    ha-full-calendar {
      --calendar-header-padding: var(--ha-calendar-inset, 12px);
      --calendar-border-width: var(--ha-calendar-line-width, 1px) 0;
    }
  `,"hui-calendar-card":`
    /* no box inside the card: the grid keeps only its lines */
    ha-full-calendar {
      --calendar-border-width: var(--ha-calendar-frame-width, 1px);
    }
    ha-card {
      padding: 0 var(--ha-calendar-card-padding, 8px) var(--ha-calendar-card-padding, 8px);
    }
    ha-full-calendar {
      --ha-fab-offset: calc(var(--ha-fab-inset) - var(--ha-calendar-card-padding, 8px));
    }
  `,"hui-sections-view":Ge,"hui-view-sidebar":Ge,"hui-grid-section":`
    :host {
      --row-gap: var(--ha-section-inner-gap, var(--ha-section-grid-row-gap, 8px));
      --column-gap: var(--ha-section-inner-gap, var(--ha-section-grid-column-gap, 8px));
    }
  `,"ha-data-table":`
    :host {
      --_cell-padding-inline: var(--ha-table-cell-padding, 16px);
      --_row-height: var(--ha-table-row-height, var(--data-table-row-height, 52px));
    }
    :host([narrow]) {
      --_cell-padding-inline: var(--ha-table-cell-padding, 8px);
    }
    .mdc-data-table__row {
      height: var(--_row-height);
    }
    .group-header {
      height: var(--_row-height);
    }
    lit-virtualizer.grouped {
      scroll-padding-top: var(--_row-height);
    }
    .mdc-data-table__row,
    :host(:not([narrow])) .mdc-data-table__header-row {
      padding-left: calc(var(--_inset-left) + var(--ha-table-inset, 0px));
      padding-right: calc(var(--_inset-right) + var(--ha-table-inset, 0px));
    }
  `,"ha-dialog-header":`
    .header-bar {
      padding: var(--ha-dialog-header-padding, 0 var(--ha-space-1));
    }
    .header-content {
      padding: var(--ha-dialog-header-content-padding, 10px var(--ha-space-1));
      min-height: var(--ha-dialog-header-min-height, var(--ha-space-12));
    }
    @media all and (min-width: 450px) and (min-height: 500px) {
      .header-bar {
        padding: var(--ha-dialog-header-padding, 0 var(--ha-space-2));
      }
    }
  `,"ha-input":`
    ${We}
    :host([appearance="material"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-top, var(--ha-space-5));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label) {
      color: var(--ha-input-label-focus-color, var(--primary-color));
    }
    :host([appearance="material"]:focus-within) wa-input::part(label),
    :host([appearance="material"]) wa-input.has-value::part(label),
    :host([type="date"]) wa-input::part(label),
    :host([type="color"]) wa-input::part(label) {
      padding-top: var(--ha-input-label-raised-top, var(--ha-space-3));
      font-size: var(--ha-input-label-font-size, var(--ha-font-size-xs));
    }
    wa-input::part(base) {
      height: var(--ha-input-height, 56px);
    }
    :host([appearance="outlined"]) wa-input::part(base) {
      border: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-quiet));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-md));
    }
    :host([appearance="material"]) ::part(base)::after {
      height: var(--ha-input-underline-height, 1px);
    }
    /* a fixed prefix ("light.") lines up with the value */
    .prefix.inset {
      margin-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
    :host([appearance="material"]:focus-within) wa-input::part(base)::after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
    :host(:focus-within) wa-input::part(base) {
      border-color: var(--ha-input-focus-border-color, var(--primary-color));
      box-shadow: var(--ha-input-focus-ring, none);
    }
    wa-input.invalid:not([disabled])::part(base) {
      border-color: var(--ha-input-invalid-border-color, inherit);
    }
    wa-input::part(input) {
      padding-top: var(--ha-input-value-offset, var(--ha-space-3));
    }
  `,"ha-textarea":We,"entity-registry-settings-editor":`
    ha-input,
    ha-icon-picker,
    ha-select,
    ha-area-picker {
      margin: var(--ha-form-field-gap, var(--ha-space-2)) 0;
    }
  `,"ha-labels-picker":`
    ha-chip-set {
      background-color: var(--ha-input-background, var(--mdc-text-field-fill-color));
      border: var(--ha-input-border, none);
      border-bottom: var(--ha-input-border, 1px solid var(--ha-color-border-neutral-normal));
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm) var(--ha-border-radius-sm) 0 0);
    }
  `,"ha-picker-field":`
    .field {
      border-radius: var(--ha-input-border-radius, var(--ha-border-radius-sm));
      border-end-end-radius: var(--ha-input-border-radius, 0);
      border-end-start-radius: var(--ha-input-border-radius, 0);
      border: var(--ha-input-border, none);
      font-size: var(--ha-input-font-size, inherit);
    }
    ha-combo-box-item {
      --ha-combo-box-item-min-height: var(--ha-input-height, 56px);
      --ha-combo-box-item-two-line-min-height: var(--ha-input-height, 56px);
    }
    .field:after {
      height: var(--ha-input-underline-height, 1px);
    }
    .field:focus-within {
      border-color: var(--ha-input-focus-border-color, transparent);
    }
    .field:focus-within:after {
      height: var(--ha-input-underline-focus-height, 2px);
    }
  `,"ha-automation-row":`
    .row {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
      min-height: var(--ha-automation-row-min-height, 48px);
      align-items: var(--ha-automation-row-align, flex-start);
      border-radius: ${ve};
    }
    .link {
      padding-left: var(--ha-automation-row-padding, var(--ha-space-3));
      padding-inline-start: var(--ha-automation-row-padding, var(--ha-space-3));
    }
    .leading-icon-wrapper {
      padding-top: var(--ha-automation-row-icon-offset, var(--ha-space-3));
    }
    :host(:not([building-block])) .leading-icon-wrapper {
      flex: none;
      box-sizing: border-box;
      width: var(--ha-automation-row-icon-box, auto);
      height: var(--ha-automation-row-icon-box, auto);
      border-radius: var(--ha-automation-row-icon-box-radius, 0);
      background: var(--ha-automation-row-icon-box-background, none);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    ::slotted([slot="header"]) {
      margin: 0 var(--ha-automation-row-gap, var(--ha-space-3));
    }
  `,"ha-automation-action-row":R,"ha-automation-condition-row":R,"ha-automation-condition-trigger":R,"ha-automation-option-row":R,"ha-automation-trigger-row":R,"ha-script-field-row":R,"ha-automation-action":Z,"ha-automation-condition":Z,"ha-automation-option":Z,"ha-automation-trigger":Z,...Object.fromEntries(["ha-list-item-base","ha-list-item-button","ha-list-item-option","ha-list-item-value","ha-list-item-switch","ha-media-player-browse-list-item"].map(a=>[a,`:host {
        --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-sm));
      }`])),"ha-sidebar":`
    :host {
      --ha-icon-button-size: initial;
      --ha-icon-button-border-radius: initial;
      --ha-list-row-border-radius: initial;
    }
    ha-list-nav {
      --ha-list-padding: initial;
      --ha-list-gap: initial;
    }
    ha-list-item-button {
      --ha-row-item-gap: initial;
    }
  `,"hui-map-overview":`
    .panel {
      --avatar-size: var(--ha-list-avatar-size, 48px);
      --sheet-padding: var(--ha-sheet-padding, var(--ha-space-3));
      --segments-padding: var(--ha-segments-padding, var(--ha-space-1));
      --segments-radius: var(--ha-segments-border-radius, var(--ha-border-radius-lg));
      padding: var(--sheet-padding);
      border-radius: var(--ha-sheet-border-radius, var(--ha-border-radius-xl));
    }
    .panel.sheet {
      --sheet-bottom-space: max(var(--sheet-padding), var(--safe-area-inset-bottom));
      padding-top: var(--ha-space-7);
      padding-right: max(var(--sheet-padding), var(--safe-area-inset-right));
      padding-bottom: var(--sheet-bottom-space);
      padding-left: max(var(--sheet-padding), var(--safe-area-inset-left));
    }
    .tabs {
      padding: var(--segments-padding);
      border-radius: var(--segments-radius);
    }
    .tablist {
      gap: var(--segments-padding);
    }
    .tabs .pill {
      --segment-width: calc((100% - (var(--tab-count) + 1) * var(--segments-padding)) / var(--tab-count));
      inset-block: var(--segments-padding);
      inset-inline-start: calc(var(--segments-padding) + var(--tab-index) * (var(--segment-width) + var(--segments-padding)));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    .tabs button {
      min-height: calc(var(--ha-segments-height, 0px) - 2 * var(--segments-padding));
      border-radius: calc(var(--segments-radius) - var(--segments-padding));
    }
    ha-list-base {
      margin-top: var(--ha-sheet-gap, var(--ha-space-2));
    }
    ha-list-item-button {
      border-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-list-item-focus-radius: var(--ha-list-row-border-radius, var(--ha-border-radius-lg));
      --ha-row-item-gap: var(--ha-list-row-gap, var(--ha-space-3));
      --ha-row-item-padding-inline: var(--ha-list-row-padding, var(--ha-space-2));
    }
    .avatar,
    .activity-icon {
      border-radius: var(--ha-list-avatar-border-radius, var(--ha-border-radius-lg));
    }
  `},Nt=`
  body {
    font-family: var(--ha-font-family-body, Roboto, Noto, sans-serif);
  }
`,b=[{key:"cards",name:"Cards",rule:"Corner 34, hairline edge 0.4",vars:{"--ha-card-border-radius":"34px","--ha-card-border-width":"0.4px"},misses:"Card padding 10 is fixed in each card. Tiles keep the card corner unless Tile layout is on."},{key:"icons",name:"Icon buttons",rule:"40 × 40, corner 16",vars:{"--ha-icon-button-size":"40px","--ha-icon-button-border-radius":"16px","--ha-tile-icon-border-radius":"16px"},misses:"54 components set their own icon button size. Tile icons follow Tile layout."},{key:"tiles",name:"Tile layout",rule:"One row: corner 24, padding 10, icon 40. With controls: corner 28, padding 18, head at the top, controls 46 tall and 14 apart",vars:{"--ha-tile-border-radius":"24px","--ha-tile-border-radius-tall":"28px","--ha-tile-icon-size":"40px","--ha-tile-head-padding":"0 10px","--ha-tile-head-padding-tall":"18px 18px 0","--ha-tile-head-height-tall":"54px","--ha-tile-head-align":"flex-start","--ha-tile-head-grow":"0","--ha-tile-head-min-height":"0px","--ha-tile-features-padding":"0 18px 18px","--ha-card-feature-gap":"14px","--ha-card-feature-height":"46px"},misses:"Uses new tokens added in this lab only: --ha-tile-border-radius(-tall), --ha-tile-icon-size, --ha-tile-head-padding(-tall), --ha-tile-head-height-tall (head 40 + 14 gap, gives way when the tile is shorter so the padding stays 18 all round), --ha-tile-head-align, --ha-tile-head-grow, --ha-tile-head-min-height, --ha-tile-features-padding, --ha-card-feature-height."},{key:"controls",name:"Controls",rule:"Corner 16 (tracks, buttons, segments)",vars:{"--ha-card-features-border-radius":"16px"},misses:"Controls in more-info set their own corner. Card control height follows Tile layout."},{key:"grid",name:"Grid",rule:"Rows 60, gaps 16",vars:{"--ha-section-grid-row-height":"60px","--ha-section-grid-row-gap":"16px","--ha-section-grid-column-gap":"16px","--ha-view-sections-column-gap":"16px","--ha-view-sections-row-gap":"16px"}},{key:"sections",name:"Sections",rule:"A coloured section is a card: corner 34, padding 10, cards 10 apart",vars:{"--ha-section-border-radius":"34px","--ha-section-padding":"10px","--ha-section-background-gap":"10px"},misses:"Uses new tokens added in this lab only: --ha-section-padding, --ha-section-background-gap. The colour stays the one picked for the section."},{key:"shadows",name:"Shadows",rule:"None; edges are the 0.4 hairline",vars:{"--ha-box-shadow-s":"none","--ha-box-shadow-m":"none","--ha-box-shadow-l":"none"},misses:"Components that write their own shadow instead of using these three keep it."},{key:"segments",name:"Segments",rule:"46 tall, corner 16, 4 padding, each segment corner 12",vars:{"--ha-segments-height":"46px","--ha-segments-border-radius":"16px","--ha-segments-padding":"4px"},misses:"Uses new tokens added in this lab only (map page so far): --ha-segments-height, --ha-segments-border-radius, --ha-segments-padding."},{key:"rows",name:"Rows",rule:"Corner 24, padding 10, gap 10, picture 40 with corner 16",vars:{"--ha-list-row-border-radius":"24px","--ha-list-row-padding":"10px","--ha-list-row-gap":"10px","--ha-list-avatar-size":"40px","--ha-list-avatar-border-radius":"16px","--ha-list-padding":"10px","--ha-row-item-min-height":"60px","--ha-row-item-padding-block":"10px","--ha-row-item-padding-inline":"10px","--ha-row-item-gap":"10px"},misses:"Uses new tokens added in this lab only (map page so far): --ha-list-row-border-radius, --ha-list-row-padding, --ha-list-row-gap, --ha-list-avatar-size, --ha-list-avatar-border-radius."},{key:"tables",name:"Tables",rule:"Rows 60, content 20 in, cells 10 each side, hairline 0.4 between rows (corners unchanged)",vars:{"--ha-table-row-height":"60px","--ha-table-cell-padding":"10px","--ha-table-inset":"10px","--data-table-row-border-width":"0.4px"},misses:"Uses new tokens added in this lab only: --ha-table-row-height (wins over the 52 / 60 / 72 each page sets), --ha-table-cell-padding, --ha-table-inset. The header row stays 56."},{key:"automationRows",name:"Automation rows",rule:"Figma Row: corner 24, 60 tall, padding 10, icon in a 40 box (corner 16), 10 to the title",vars:{"--ha-automation-row-border-radius":"24px","--ha-automation-row-min-height":"60px","--ha-automation-row-padding":"10px","--ha-automation-row-gap":"10px","--ha-automation-row-align":"center","--ha-automation-row-icon-offset":"0px","--ha-automation-row-icon-box":"40px","--ha-automation-row-icon-box-radius":"16px","--ha-automation-row-icon-box-background":"var(--ha-color-fill-neutral-quiet-resting)"},misses:"Triggers, conditions, actions, options and script fields. Uses new tokens added in this lab only: --ha-automation-row-border-radius, -min-height, -padding, -gap, -align, -icon-offset, -icon-box, -icon-box-radius, -icon-box-background. Before, the rows took the card corner, so with Cards on they became pills."},{key:"calendar",name:"Calendar",rule:"On its page a table: no card, 0.4 lines, top bar 20 in. As a card: padding 10, Add event 18 from the corner (34 − 16)",vars:{"--ha-calendar-line-width":"0.4px","--ha-calendar-frame-width":"0px","--ha-calendar-inset":"20px","--ha-calendar-card-padding":"10px","--ha-fab-inset":"18px"},misses:"Uses new tokens: --ha-calendar-line-width, --ha-calendar-inset, --ha-calendar-card-padding, --ha-fab-inset. The week and list views keep their own lines."},{key:"popups",name:"Popups",rule:"Corner 34, padding 20, gap 14",vars:{"--ha-dialog-border-radius":"34px","--ha-bottom-sheet-border-radius":"34px","--dialog-content-padding":"20px","--ha-sheet-border-radius":"34px","--ha-sheet-padding":"20px","--ha-sheet-gap":"14px","--ha-dialog-header-padding":"20px 20px 0","--ha-dialog-header-content-padding":"4px 0 4px 10px","--ha-dialog-header-min-height":"40px"},misses:"Uses new tokens added in this lab only: --ha-sheet-border-radius, --ha-sheet-padding, --ha-sheet-gap (map sheet), --ha-dialog-header-padding, --ha-dialog-header-content-padding, --ha-dialog-header-min-height (every dialog header)."},{key:"buttons",name:"Buttons",rule:"46 tall, corner 16, padding 0 16",vars:{"--ha-button-height":"46px","--ha-button-border-radius":"16px"},misses:"The bright fill only once the action can go ahead is behaviour, not a theme setting. Every button size becomes 46."},{key:"switch",name:"Switch",rule:"42 × 24, knob 20",vars:{"--ha-switch-width":"42px","--ha-switch-size":"24px","--ha-switch-thumb-size":"20px"},misses:"The D-shaped knob and the on colour (accent, white knob) aren't theme settings."},{key:"inputs",name:"Fields",rule:"Figma Input: label above (12, muted, 8 gap), field 46, corner 16, hairline, text 16 centred; focus blue ring, error red edge",vars:{"--wa-form-control-height":"46px","--wa-form-control-border-radius":"16px","--ha-input-search-height":"46px","--ha-input-search-border-radius":"16px","--ha-input-height":"46px","--ha-input-border-radius":"16px","--ha-input-border":"0.4px solid var(--divider-color)","--ha-input-background":"var(--ha-color-form-background)","--ha-form-field-gap":"14px","--ha-input-hint-min-height":"0px","--ha-input-padding-bottom":"0px","--ha-input-underline-height":"0px","--ha-input-underline-focus-height":"0px","--ha-input-focus-border-color":"var(--primary-color)","--ha-input-font-size":"16px","--ha-input-label-position":"static","--ha-input-label-top":"0px","--ha-input-label-raised-top":"0px","--ha-input-label-gap":"8px","--ha-input-label-font-size":"12px","--ha-input-label-focus-color":"var(--secondary-text-color)","--ha-input-value-offset":"0px","--ha-input-focus-ring":"0 0 0 1px var(--primary-color)","--ha-input-invalid-border-color":"var(--error-color)"},misses:"Search height and corner already have tokens. The rest uses new tokens added in this lab only: --ha-input-height, --ha-input-border-radius, --ha-input-border, --ha-input-underline-height, --ha-input-underline-focus-height, --ha-input-focus-border-color, --ha-input-font-size, --ha-input-label-top, --ha-input-label-raised-top. --ha-input-label-position, -label-gap, -label-font-size, -label-focus-color, -value-offset, -focus-ring, -invalid-border-color. Pickers (area, entity…) still float their label inside: their label is part of the row, not before the box."},{key:"colours",name:"Colours",rule:"HomeCore page, card and text colours; #03A9F4 the one accent in both modes",vars:{"--primary-color":"#03a9f4","--ha-color-primary-40":"#03a9f4","--ha-color-primary-50":"#03a9f4","--rgb-primary-color":"3, 169, 244"},dark:{"--primary-background-color":"#090909","--card-background-color":"#222222","--ha-dialog-surface-background":"#222222","--ha-color-form-background":"#2b2b2b","--ha-color-form-background-hover":"#333333","--primary-text-color":"#d9d9d9","--secondary-text-color":"#969696","--divider-color":"rgba(255, 255, 255, 0.14)"},light:{"--primary-background-color":"#eeebe8","--card-background-color":"#fbf9f6","--ha-dialog-surface-background":"#fbf9f6","--ha-color-form-background":"#f3efea","--ha-color-form-background-hover":"#ebe5de","--primary-text-color":"#26221e","--secondary-text-color":"#6a625a","--divider-color":"rgba(38, 34, 30, 0.12)"},misses:"The greyer title colour for names (light mode) has no single theme setting."},{key:"type",name:"Type",rule:"Geist only",vars:{"--ha-font-family-body":"Geist, sans-serif","--ha-font-family-heading":"Geist, sans-serif"},misses:"The page font was fixed to Roboto in the HTML template, so dialogs and anything else that inherits it stayed Roboto. The lab's template now reads --ha-font-family-body (a code change).",font:!0}],Lt=[{key:"look",name:"Look"},{key:"layout",name:"Layout"},{key:"parts",name:"Parts"},{key:"lists",name:"Lists and popups"}],$={colours:{group:"look",changes:"Page, card and text colours; one blue",works:!0,todo:"Not covered yet: the greyer colour for names in light mode."},type:{group:"look",changes:"Font: Geist everywhere",works:!1,todo:"The page font was fixed to Roboto, so popups ignored the font setting. One line of code fixes it."},shadows:{group:"look",changes:"Shadows under cards and menus",works:!0,todo:"Not covered yet: parts that draw their own shadow."},grid:{group:"layout",changes:"Row height, space between cards",works:!0},sections:{group:"layout",changes:"Corners, padding, space between cards",works:!1,todo:"Home Assistant has no setting for the padding inside a coloured section or the space between its cards."},cards:{group:"layout",changes:"Corners, edge",works:!0,todo:"Not covered yet: the 10 padding inside a card. Each card sets its own. Tiles copy the card corner unless Tile layout is on."},tiles:{group:"layout",changes:"Corners, padding, icon size, control height",works:!1,todo:"Tiles have no settings of their own for corner, padding, icon size or control height."},icons:{group:"parts",changes:"Size, corners",works:!0,todo:"Not covered yet: 54 parts set their own icon button size."},controls:{group:"parts",changes:"Corners of tile controls",works:!0,todo:"Not covered yet: controls in more-info popups set their own corners."},buttons:{group:"parts",changes:"Height, corners",works:!0,todo:"Not covered yet: the bright fill only once a button's action can go ahead."},switch:{group:"parts",changes:"Size",works:!0,todo:"Not covered yet: the D-shaped knob and the on colour."},inputs:{group:"parts",changes:"Height, corners, edge, label above",works:!1,todo:"Only the search field's height and corner have settings. The rest of the field needs new settings. Pickers (area, entity) still put the label inside."},segments:{group:"parts",changes:"Height, corners, padding",works:!1,todo:"Segments have no settings of their own (done on the map page so far)."},rows:{group:"lists",changes:"Corners, padding, spacing, picture size",works:!1,todo:"Every list's inset, row height, padding and gap work now. The row corner (24, so the hover nests in the card) needs a new setting, and so does the map's list."},tables:{group:"lists",changes:"Row height, padding, lines",works:!1,todo:"Only the line between rows has a setting. Each page sets its own row height."},automationRows:{group:"lists",changes:"Corners, height, padding, icon",works:!1,todo:"Triggers, conditions and actions took the card corner, so they became pills. They need settings of their own."},calendar:{group:"lists",changes:"Lines, inset, card padding, Add event",works:!1,todo:"Follows the table rule on its own page and the card rule on a dashboard. Home Assistant has no settings for the calendar's lines, inset or card padding, or for where Add event sits."},popups:{group:"lists",changes:"Corners, padding, header",works:!1,todo:"Popup corners work now. The header, close button and sheet padding need new settings."}},B=[{key:"stripPopups",name:"No cards in popups",changes:"Cards inside popups",todo:"The lab removes these with a script. Each popup needs its cards taken out in code."},{key:"stripSettings",name:"No cards in settings",changes:"Cards on settings pages",todo:"The lab removes these with a script. Each page needs its cards taken out in code."}],J="0.1.0",Ke="homecore-switches",Y={open:!0,rules:Object.fromEntries(b.map(a=>[a.key,!0])),stripPopups:!0,stripSettings:!1,mode:"basics",flash:!0,showNames:!1},zt=()=>{try{const a=localStorage.getItem(Ke);if(!a)return Y;const e=JSON.parse(a);return{...Y,...e,rules:{...Y.rules,...e.rules}}}catch{return Y}},Mt=()=>{try{localStorage.setItem(Ke,JSON.stringify(p))}catch{}};let p=zt(),E=!1;const we=()=>{var t,o;const a=document.querySelector("home-assistant"),e=(o=(t=a==null?void 0:a.hass)==null?void 0:t.themes)==null?void 0:o.darkMode;return typeof e=="boolean"?e:matchMedia("(prefers-color-scheme: dark)").matches};let O;const X=()=>{if(O||(O=document.createElement("style"),O.id="homecore-switches",document.head.append(O)),E){O.textContent="";return}const a={},e=we();for(const o of b)p.rules[o.key]&&Object.assign(a,o.vars,e?o.dark:o.light);const t=Object.entries(a).map(([o,r])=>`${o}: ${r} !important;`);O.textContent=`${t.length?`html:root { ${t.join(" ")} }`:""}
${Nt}`};let Ze=!1;const xe=(a=document)=>{if(a===document&&Ze)return;a===document&&(Ze=!0);const e=a.createElement("link");e.rel="stylesheet",e.href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&display=swap",a.head.append(e)},ye=new Map;for(const[a,e]of Object.entries(Ot)){const t=new CSSStyleSheet;t.replaceSync(e),ye.set(a,t)}const Je=a=>{var t;const e=!!a.querySelector(':scope > [slot="features"]')&&!((t=a.shadowRoot)!=null&&t.querySelector(".container.inline"));a.hasAttribute("hc-tall")!==e&&a.toggleAttribute("hc-tall",e)};for(const[a,e]of ye)customElements.whenDefined(a).then(()=>{const t=customElements.get(a);if(t!=null&&t.elementStyles&&!t.elementStyles.includes(e)&&t.elementStyles.push(e),a==="ha-tile-container"&&t){const o=t.prototype.updated;t.prototype.updated=function(r){o==null||o.call(this,r),Je(this)}}});const Ut=()=>E?"":[...b.filter(a=>p.rules[a.key]).map(a=>a.key),...B.filter(a=>p[a.key]).map(a=>a.key)].join(" "),Vt=[{rule:"calendar",host:"ha-full-calendar",sel:"ha-button.today",attr:"variant",value:"neutral"},{rule:"calendar",host:"ha-full-calendar",sel:'ha-button[slot="fab"]',attr:"variant",value:"neutral"},{rule:"calendar",host:"ha-full-calendar",sel:"ha-button-toggle-group",attr:"variant",value:"neutral"},{rule:"calendar",host:"ha-full-calendar",sel:"ha-button-toggle-group",attr:"active-variant",value:"neutral"}],Ft=a=>{for(const e of Vt){if(e.host!==a.localName||!a.shadowRoot)continue;const t=!E&&!!p.rules[e.rule],o=`data-hc-was-${e.attr}`;for(const r of a.shadowRoot.querySelectorAll(e.sel))if(t)r.hasAttribute(o)||r.setAttribute(o,r.getAttribute(e.attr)??""),r.getAttribute(e.attr)!==e.value&&r.setAttribute(e.attr,e.value);else if(r.hasAttribute(o)){const s=r.getAttribute(o);s?r.setAttribute(e.attr,s):r.removeAttribute(e.attr),r.removeAttribute(o)}}},It=a=>{const e=ye.get(a.localName),t=a.shadowRoot;if(e&&t){t.adoptedStyleSheets.includes(e)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,e]);const o=Ut();a.getAttribute("hc")!==o&&a.setAttribute("hc",o)}a.localName==="ha-tile-container"&&Je(a),Ft(a)};let j;const Ye=()=>{const a=[],e=t=>{for(const o of t.querySelectorAll("*"))o!==j&&(a.push(o),o.shadowRoot&&e(o.shadowRoot))};return e(document),a},Q=()=>{for(const a of Ye())It(a)},$e=new Set(["ha-dialog","ha-adaptive-dialog","ha-bottom-sheet","ha-snap-bottom-sheet","ha-more-info-dialog","wa-dialog","wa-drawer","dialog"]),ee=new Set,ke=/input|textfield|textarea|select|picker|combo|search|button|chip|menu|tooltip|dropdown|popup|popover|list-item/;let Xe="";const Bt=()=>{const a=document.createElement("div");a.style.background="var(--card-background-color)",document.body.append(a),Xe=getComputedStyle(a).backgroundColor,a.remove()},jt=(a,e)=>{if(a.localName==="ha-card")return!0;if(ke.test(e)||ke.test(a.localName)||$e.has(a.localName))return!1;const t=getComputedStyle(a);if(t.position==="sticky"||t.position==="fixed")return!1;const o=["Top","Right","Bottom","Left"].every(d=>parseFloat(t.getPropertyValue(`border-${d.toLowerCase()}-width`))>0&&t.getPropertyValue(`border-${d.toLowerCase()}-style`)!=="none"),r=t.boxShadow&&t.boxShadow!=="none",s=t.backgroundColor===Xe&&(parseFloat(t.borderTopWidth)>0||r),i=o&&t.backgroundColor==="rgba(0, 0, 0, 0)"&&!r;if(!s&&!i)return!1;const n=a.getBoundingClientRect();return n.width>=120&&n.height>=40},Qe=()=>{for(const a of ee)a.style.removeProperty("background"),a.style.removeProperty("border-color"),a.style.removeProperty("box-shadow");ee.clear()},_e=()=>{if(E||!p.stripPopups&&!p.stripSettings)return;Bt();const a=(e,t,o,r)=>{if(e===j)return;const s=t||$e.has(e.localName),i=o||e.localName==="ha-panel-config",n=$e.has(r[r.length-1]??""),d=r.some(l=>/^hui-.+-card$/.test(l)||l==="hui-card-preview"),h=r.some(l=>ke.test(l));!n&&!d&&!h&&(s&&p.stripPopups||!s&&i&&p.stripSettings)&&e instanceof HTMLElement&&!ee.has(e)&&jt(e,r[r.length-1]??"")&&(e.style.setProperty("background","transparent","important"),e.style.setProperty("border-color","transparent","important"),e.style.setProperty("box-shadow","none","important"),ee.add(e));for(const l of e.children)a(l,s,i,r);if(e.shadowRoot){const l=[...r,e.localName];for(const m of e.shadowRoot.children)a(m,s,i,l)}};a(document.documentElement,!1,!1,[])},D=a=>{E!==a&&(E=a,X(),Q(),a?Qe():_e(),v())},Dt=["borderTopLeftRadius","paddingTop","paddingLeft","rowGap","columnGap","boxShadow","backgroundColor","fontFamily","borderTopWidth","minHeight","width"],et=a=>{const e=getComputedStyle(a);return Dt.map(t=>e[t]).join("|")},qt=()=>{const a=new Map;for(const e of Ye()){const t=e.getBoundingClientRect();t.width&&t.height&&a.set(e,et(e))}return a},tt=a=>{if(a.parentElement)return a.parentElement;const e=a.parentNode;return e instanceof ShadowRoot?e.host:null},at=()=>{for(const a of document.getAnimations())a instanceof CSSTransition&&a.finish()},ot=()=>new Promise(a=>{const e=setTimeout(a,60);requestAnimationFrame(()=>{clearTimeout(e),a()})});let te,N;const Gt=a=>{N==null||N.remove();const e=document.createElement("div");e.setAttribute("popover","manual"),e.style.cssText="position:fixed;inset:0;width:100%;height:100%;margin:0;padding:0;border:0;background:transparent;overflow:visible;pointer-events:none;";const t=document.createElement("style");t.textContent="@keyframes hc-flash{0%,45%{opacity:1}100%{opacity:0}}div>i{position:absolute;box-sizing:border-box;border:2px solid #03a9f4;box-shadow:0 0 0 4px rgba(3,169,244,.25);animation:hc-flash 1.8s ease-out forwards}",e.append(t);for(const o of a.slice(0,250)){const r=o.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const s=document.createElement("i");s.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${getComputedStyle(o).borderTopLeftRadius}`,e.append(s)}document.body.append(e);try{e.showPopover()}catch{}N=e,setTimeout(()=>{N===e&&(e.remove(),N=void 0)},1900)},ae=async a=>{if(p.mode!=="all"||!p.flash){a();return}const e=qt();a(),await ot(),at(),await ot(),at();const t=new Set;for(const[r,s]of e)r.isConnected&&et(r)!==s&&t.add(r);const o=[...t].filter(r=>{for(let s=tt(r);s;s=tt(s))if(t.has(s))return!1;return!0});te=o.length,Gt(o),v()},Wt=()=>{const a=(e,t,o)=>{const r=De[e],s=[`### ${t}`,o];r&&s.push(...r.was.map(([n,d,h])=>`- ${n}: ${d} → ${h}`)),r!=null&&r.code&&s.push(...r.code.map(n=>`- Code: [${n}](${je(n)})`));const i=st[e];return i&&s.push(`- Settings: ${Object.entries({...i.vars,...i.dark}).map(([n,d])=>`\`${n}: ${d}\``).join(", ")}`),[...s,""].join(`
`)};return[`# HomeCore switches ${J}: front-end list`,"","## Needs code","",...b.filter(e=>!$[e.key].works).map(e=>a(e.key,e.name,$[e.key].todo??"")),...B.map(e=>a(e.key,e.name,e.todo)),"## Works now (a theme can do it today)","",...b.filter(e=>$[e.key].works).map(e=>a(e.key,e.name,$[e.key].todo??""))].join(`
`)},w=a=>{const e=p;p={...p,...a},Mt(),b.some(t=>t.font&&p.rules[t.key])&&xe(),X(),(e.stripPopups!==p.stripPopups||e.stripSettings!==p.stripSettings)&&(Qe(),_e()),Q(),v()},Kt=(a,e)=>ae(()=>w({rules:{...p.rules,[a]:e}})),rt=a=>ae(()=>w({rules:Object.fromEntries(b.map(e=>[e.key,a])),stripPopups:a,stripSettings:a}));let Ae;const Zt=async(a,e)=>{try{await navigator.clipboard.writeText(e),Ae=a,v(),setTimeout(()=>{Ae=void 0,v()},1600)}catch{}},oe={tune:"M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",popOut:"M14,3V5H17.59L7.76,14.83L9.17,16.24L19,6.41V10H21V3M19,19H5V5H12V3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V12H19V19Z"},re=a=>u`<svg viewBox="0 0 24 24" aria-hidden="true">
    <path d=${a}></path>
  </svg>`,se=new Set,Jt=a=>{se.has(a)?se.delete(a):se.add(a),v()},st=Object.fromEntries(b.map(a=>[a.key,a])),it=(a,e,t,o=!1)=>u`<input
    class="switch"
    type="checkbox"
    role="switch"
    aria-label=${t}
    .checked=${a}
    .indeterminate=${o}
    @change=${r=>e(r.target.checked)}
  />`,ie=a=>{const e=se.has(a.key),t=st[a.key],o=De[a.key];return u`
    <div class="row">
      <label class="row-main">
        ${it(a.checked,a.onChange,a.name)}
        <span class="words">
          <span class="name">${a.name}</span>
          <span class="sub">${a.sub}</span>
        </span>
      </label>
      ${a.works===void 0?c:u`<button
              class="pill ${a.works?"":"code"}"
              aria-expanded=${e}
              @click=${()=>Jt(a.key)}
            >
              ${a.works?"Works now":"Needs code"}
            </button>`}
      ${e?u`<div class="note">
              <p class="how">
                ${a.works?"Works now: it only uses settings Home Assistant already has, so a theme could do this today.":"Needs code: Home Assistant has no setting for this yet. The plugin adds it while it runs; front-end builds it into the files below."}
              </p>
              ${o?u`<dl class="was">
                      ${o.was.map(([r,s,i])=>u`<dt>${r}</dt>
                            <dd>${s} <span class="arrow">→</span> ${i}</dd>`)}
                    </dl>`:c}
              ${a.todo?u`<p>${a.todo}</p>`:c}
              ${o!=null&&o.code&&!a.works?u`<p class="code-head">Code to change</p>
                      <ul class="code">
                        ${o.code.map(r=>u`<li>
                              <a href=${je(r)} target="_blank" rel="noopener"
                                >${r.split("/").pop()}</a
                              >
                            </li>`)}
                      </ul>`:c}
              ${p.mode==="all"&&p.showNames&&t?u`<p class="code-head">Settings</p>
                      <ul class="names">
                      ${Object.entries({...t.vars,...t.dark}).map(([r,s])=>u`<li><code>${r}</code> ${s}</li>`)}
                    </ul>`:c}
            </div>`:c}
    </div>
  `},Yt=a=>{const e=p,t=b.filter(n=>{var d;return((d=$[n.key])==null?void 0:d.group)===a.key}),o=a.key==="lists"?B:[],r=[...t.map(n=>!!e.rules[n.key]),...o.map(n=>e[n.key])],s=r.filter(Boolean).length,i=n=>{const d={rules:{...e.rules,...Object.fromEntries(t.map(h=>[h.key,n]))}};for(const h of o)d[h.key]=n;ae(()=>w(d))};return u`
    <section class="group">
      <label class="group-head">
        ${it(s===r.length,i,`All of ${a.name}`,s>0&&s<r.length)}
        <span class="label">${a.name}</span>
        <span class="count">${s} of ${r.length}</span>
      </label>
      ${t.map(n=>ie({key:n.key,name:n.name,sub:$[n.key].changes,checked:!!e.rules[n.key],onChange:d=>Kt(n.key,d),works:$[n.key].works,values:n.rule,todo:$[n.key].todo}))}
      ${o.map(n=>ie({key:n.key,name:n.name,sub:n.changes,checked:e[n.key],onChange:d=>ae(()=>w({[n.key]:d})),works:!1,todo:n.todo}))}
    </section>
  `},Xt=()=>{const a=p;return u`
    <button
      class="btn bright hold"
      @pointerdown=${e=>{e.currentTarget.setPointerCapture(e.pointerId),D(!0)}}
      @pointerup=${()=>D(!1)}
      @pointercancel=${()=>D(!1)}
      @keydown=${e=>{(e.key===" "||e.key==="Enter")&&D(!0)}}
      @keyup=${()=>D(!1)}
    >
      ${E?"Showing the original":"Hold to see the original"}
    </button>
    <div class="list">
      ${ie({key:"flash",name:"Show what changes",sub:te===void 0?"Outlines what a switch changed, for a moment":`The last switch changed ${te} ${te===1?"thing":"things"} on this screen`,checked:a.flash,onChange:e=>w({flash:e})})}
      ${ie({key:"showNames",name:"For front-end",sub:"Shows the setting names in each switch's note",checked:a.showNames,onChange:e=>w({showNames:e})})}
    </div>
    ${a.showNames?u`<button
            class="btn"
            @click=${()=>Zt("list",Wt())}
          >
            ${Ae==="list"?"Copied":"Copy the front-end list"}
          </button>`:c}
  `};let f=null;const nt=a=>{const e=p,t=we()?"dark":"light";if(!e.open&&!a)return u`<div class="hc ${t}">
      <button class="launcher" @click=${()=>w({open:!0})}>
        <span class="icon-btn small faint">${re(oe.tune)}</span>
        HomeCore
      </button>
    </div>`;const o=b.length+B.length,r=b.filter(s=>e.rules[s.key]).length+B.filter(s=>e[s.key]).length;return u`
    <div class="hc ${t} ${a?"window":""}">
      <div class="popup">
        <div class="head-row">
          <span class="icon-btn faint">${re(oe.tune)}</span>
          <span class="words">
            <span class="name">HomeCore switches</span>
            <span class="subtitle">${r} of ${o} on</span>
          </span>
          ${a?c:u`<button
                    class="icon-btn small plain"
                    title="Open in its own window, so it still works while a popup is open"
                    @click=${Qt}
                  >
                    ${re(oe.popOut)}
                  </button>
                  <button
                    class="icon-btn small plain"
                    title="Hide"
                    @click=${()=>w({open:!1})}
                  >
                    ${re(oe.close)}
                  </button>`}
        </div>

        <div class="tabs" role="tablist">
          ${["basics","all"].map(s=>u`<button
                role="tab"
                aria-selected=${e.mode===s}
                @click=${()=>w({mode:s})}
              >
                ${s==="basics"?"Basics":"All"}
              </button>`)}
        </div>

        ${e.mode==="all"?Xt():c}

        <div class="btn-row">
          <button class="btn" @click=${()=>rt(!0)}>All on</button>
          <button class="btn" @click=${()=>rt(!1)}>All off</button>
        </div>

        ${Lt.map(s=>Yt(s))}

        <p class="foot">HomeCore switches ${J}</p>
      </div>
    </div>
  `},dt=`
  :host { all: initial; }
  .hc {
    --primary: #03a9f4;
    --font: Geist, system-ui, -apple-system, "Segoe UI", sans-serif;
    font-family: var(--font);
    color: var(--text);
    -webkit-font-smoothing: antialiased;
  }
  .hc.dark {
    color-scheme: dark;
    --card: #222222; --tile: #2b2b2b; --bright: #f1f1f1; --on-bright: #090909;
    --text: #d9d9d9; --title: #d9d9d9; --muted: #969696;
    --line: rgba(255,255,255,.14); --hover: rgba(255,255,255,.08);
    --hc-icon: #2b2b2b; --lift: rgba(0,0,0,.5);
  }
  .hc.light {
    color-scheme: light;
    --card: #fbf9f6; --tile: #f3efea; --bright: #26221e; --on-bright: #fbf9f6;
    --text: #26221e; --title: #55504a; --muted: #6a625a;
    --line: rgba(38,34,30,.12); --hover: rgba(38,34,30,.06);
    --hc-icon: #f3efea; --lift: rgba(38,34,30,.16);
  }
  * { box-sizing: border-box; }
  button { font: inherit; color: inherit; }
  p { margin: 0; }

  /* Popup: 440 wide, padding 20, gap 14, corner 34, card fill, hairline */
  .popup {
    position: fixed; right: 16px; bottom: 16px; z-index: 2147483647;
    width: 440px; max-height: calc(100vh - 32px); overflow: auto;
    display: flex; flex-direction: column; gap: 14px;
    padding: 20px; border-radius: 34px;
    background: var(--card); border: .4px solid var(--line);
    box-shadow: 0 12px 40px var(--lift);
    overscroll-behavior: contain;
  }
  .window .popup {
    position: static; width: auto; max-height: none; min-height: 100vh;
    border: 0; border-radius: 0; box-shadow: none;
  }
  @media (max-width: 600px) {
    .hc:not(.window) .popup {
      left: 0; right: 0; bottom: 0; width: auto; max-height: 75vh;
      border-radius: 34px 34px 0 0; padding-bottom: 32px;
    }
  }

  /* Head row 40: icon button 40, title 14/20 600, subtitle 16/20; close 34 */
  .head-row { display: flex; align-items: center; gap: 12px; min-height: 40px; }
  .head-row .words { flex: 1; }
  .words { display: flex; flex-direction: column; min-width: 0; }
  .name {
    font: 600 14px/20px var(--font); color: var(--title);
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .subtitle { font: 400 16px/20px var(--font); color: var(--muted); }
  .sub { font: 400 12px/1.4 var(--font); color: var(--muted); }
  .icon-btn {
    flex: none; display: grid; place-items: center; padding: 0; border: 0;
    width: 40px; height: 40px; border-radius: 16px;
    background: var(--hc-icon); color: var(--text);
  }
  .icon-btn.faint { background: color-mix(in srgb, var(--text) 9%, transparent); }
  .icon-btn.small { width: 34px; height: 34px; border-radius: 12px; }
  .icon-btn.plain { background: none; color: var(--muted); cursor: pointer; }
  .icon-btn.plain:hover { background: var(--hover); color: var(--text); }
  .icon-btn svg { width: 24px; height: 24px; fill: currentColor; }
  .icon-btn.small svg { width: 20px; height: 20px; }

  /* Tabs: 38 pill, padding 4, gap 4; tab 12 corner, padding 0 12 */
  .tabs {
    align-self: flex-start; display: flex; gap: 4px; padding: 4px; height: 38px;
    border-radius: 16px; background: var(--tile); border: .4px solid var(--line);
  }
  .tabs button {
    border: 0; background: none; padding: 0 12px; border-radius: 12px;
    font: 600 14px/20px var(--font); color: var(--muted); cursor: pointer;
  }
  .tabs button[aria-selected="true"] { background: var(--card); color: var(--text); }

  /* Button: 46, corner 16, padding 0 16, Geist 600 14/20 */
  .btn {
    height: 46px; padding: 0 16px; border-radius: 16px; cursor: pointer;
    font: 600 14px/20px var(--font); color: var(--text);
    background: var(--tile); border: .4px solid var(--line);
  }
  .btn:hover { background: color-mix(in srgb, var(--tile) 100%, var(--text) 6%); }
  .btn.bright { background: var(--bright); color: var(--on-bright); border-color: transparent; }
  .btn.hold { user-select: none; touch-action: none; }
  .btn-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

  /* Section label: 18 / 1.2, 400, −0.01em; switch on the left */
  .group { display: flex; flex-direction: column; }
  .group-head {
    display: flex; align-items: center; gap: 12px; padding: 14px 10px 4px; cursor: pointer;
  }
  .label { flex: 1; font: 400 18px/1.2 var(--font); letter-spacing: -0.01em; color: var(--text); }
  .count { font: 400 12px/1.4 var(--font); color: var(--muted); }

  /* Row, Setting: min 60, padding 10, gap 12, corner 24; switch, then words */
  .list { display: flex; flex-direction: column; }
  .row {
    display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px;
    min-height: 60px; padding: 10px; border-radius: 24px;
  }
  .row:hover { background: var(--hover); }
  .row-main { display: flex; align-items: center; gap: 12px; min-width: 0; cursor: pointer; }

  /* Pill: 26, corner 10, padding 0 10, Geist 600 12/16, tile fill + hairline */
  .pill {
    height: 26px; padding: 0 10px; border-radius: 10px; cursor: pointer; white-space: nowrap;
    font: 600 12px/16px var(--font); color: var(--muted);
    background: var(--tile); border: .4px solid var(--line);
  }
  .pill.code { background: var(--bright); color: var(--on-bright); border-color: transparent; }
  .note {
    grid-column: 1 / -1; display: flex; flex-direction: column; gap: 4px;
    padding: 8px 0 2px 54px; font: 400 12px/1.4 var(--font); color: var(--muted);
  }
  .note .how { color: var(--text); }
  .was {
    display: grid; grid-template-columns: auto 1fr; gap: 2px 12px; margin: 2px 0;
  }
  .was dt { color: var(--muted); }
  .was dd { margin: 0; color: var(--text); }
  .was .arrow { color: var(--muted); }
  .code-head { margin-top: 4px; font-weight: 600; color: var(--text); }
  .code { margin: 0; padding: 0; list-style: none; }
  .code a { color: var(--primary); text-decoration: none; }
  .code a:hover { text-decoration: underline; }
  .names { margin: 2px 0 0; padding: 0; list-style: none; }
  .names code { font: 11px/1.5 ui-monospace, Menlo, monospace; color: var(--text); }

  /* Switch 42 × 24, corner 16, hairline; knob 20, D-shaped, 2 from the side */
  .switch {
    appearance: none; flex: none; margin: 0; padding: 0; width: 42px; height: 24px;
    border-radius: 16px; background: var(--line); border: .4px solid var(--line);
    position: relative; cursor: pointer; transition: background .18s ease;
  }
  .switch::after {
    content: ""; position: absolute; top: 50%; left: 2px; width: 20px; height: 20px;
    border-radius: 10px 3px 3px 10px; background: var(--text); transform: translateY(-50%);
    transition: left .18s ease, border-radius .18s ease, background .18s ease;
  }
  .switch:checked { background: var(--primary); }
  .switch:checked::after { left: calc(100% - 22px); border-radius: 3px 10px 10px 3px; background: #fff; }
  .switch:indeterminate { background: color-mix(in srgb, var(--primary) 45%, var(--line)); }
  .switch:focus-visible, .btn:focus-visible, .pill:focus-visible, .tabs button:focus-visible,
  .icon-btn:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }

  .foot { padding: 4px 10px 0; font: 400 12px/1.4 var(--font); color: var(--muted); }

  /* Closed: one button bottom right */
  /* bottom centre, so it never covers a page's own corner button (Add event, Create) */
  .launcher {
    position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 2147483647;
    display: flex; align-items: center; gap: 10px; height: 46px; padding: 0 16px 0 6px;
    border-radius: 16px; cursor: pointer; font: 600 14px/20px var(--font); color: var(--text);
    background: var(--card); border: .4px solid var(--line); box-shadow: 0 8px 28px var(--lift);
  }
`;let ne;function v(){const a=!!f&&!f.closed;ne&&be(a?c:nt(!1),ne),a&&f&&be(nt(!0),f.document.body)}function Qt(){if(f=window.open("","homecore-switches","width=460,height=820"),!f)return;const a=f.document;a.title="HomeCore switches";const e=a.createElement("style");e.textContent=`${dt.replace(":host { all: initial; }","body { margin: 0; }")}`,a.head.replaceChildren(e),xe(a),a.body.replaceChildren();const t=setInterval(()=>{(!f||f.closed)&&(clearInterval(t),f=null,v())},500);v()}let lt;const ht=()=>{Q(),_e();const a=we();a!==lt&&(lt=a,X(),v())},ct=()=>{j=document.createElement("homecore-switches");const a=j.attachShadow({mode:"open"}),e=document.createElement("style");e.textContent=dt,ne=document.createElement("div"),a.append(e,ne),document.body.append(j),xe(),X(),Q(),v(),setInterval(ht,1500),window.addEventListener("location-changed",()=>setTimeout(ht,300))};window.__homecoreSwitches||(window.__homecoreSwitches=J,console.info(`%c HomeCore switches ${J} `,"background:#03a9f4;color:#fff;border-radius:4px"),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ct):ct())})();
