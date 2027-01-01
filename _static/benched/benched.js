var li=globalThis,hi=li.ShadowRoot&&(li.ShadyCSS===void 0||li.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ys=Symbol(),Po=new WeakMap,Ee=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==ys)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(hi&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=Po.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Po.set(e,t))}return t}toString(){return this.cssText}},Fo=s=>new Ee(typeof s=="string"?s:s+"",void 0,ys),B=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((i,n,o)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[o+1],s[0]);return new Ee(e,s,ys)},Oo=(s,t)=>{if(hi)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=li.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}},xs=hi?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return Fo(e)})(s):s;var{is:Dl,defineProperty:Wl,getOwnPropertyDescriptor:Hl,getOwnPropertyNames:Ul,getOwnPropertySymbols:Kl,getPrototypeOf:Ql}=Object,ci=globalThis,Bo=ci.trustedTypes,jl=Bo?Bo.emptyScript:"",Xl=ci.reactiveElementPolyfillSupport,Re=(s,t)=>s,$e={toAttribute(s,t){switch(t){case Boolean:s=s?jl:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},ui=(s,t)=>!Dl(s,t),Io={attribute:!0,type:String,converter:$e,reflect:!1,useDefault:!1,hasChanged:ui};Symbol.metadata??=Symbol("metadata"),ci.litPropertyMetadata??=new WeakMap;var Ct=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Io){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Wl(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:o}=Hl(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:n,set(r){let a=n?.call(this);o?.call(this,r),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Io}static _$Ei(){if(this.hasOwnProperty(Re("elementProperties")))return;let t=Ql(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Re("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Re("properties"))){let e=this.properties,i=[...Ul(e),...Kl(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(xs(n))}else t!==void 0&&e.push(xs(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Oo(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let o=(i.converter?.toAttribute!==void 0?i.converter:$e).toAttribute(e,i.type);this._$Em=t,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let o=i.getPropertyOptions(n),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:$e;this._$Em=n;let a=r.fromAttribute(e,o.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(t!==void 0){let r=this.constructor;if(n===!1&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??ui)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,o]of i){let{wrapped:r}=o,a=this[n];r!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,o,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ct.elementStyles=[],Ct.shadowRootOptions={mode:"open"},Ct[Re("elementProperties")]=new Map,Ct[Re("finalized")]=new Map,Xl?.({ReactiveElement:Ct}),(ci.reactiveElementVersions??=[]).push("2.1.2");var Ms=globalThis,No=s=>s,di=Ms.trustedTypes,Vo=di?di.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ss="$lit$",Mt=`lit$${Math.random().toFixed(9).slice(2)}$`,_s="?"+Mt,Yl=`<${_s}>`,Wt=document,Fe=()=>Wt.createComment(""),Oe=s=>s===null||typeof s!="object"&&typeof s!="function",Ls=Array.isArray,Ko=s=>Ls(s)||typeof s?.[Symbol.iterator]=="function",Cs=`[ 	
\f\r]`,Pe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,qo=/-->/g,Do=/>/g,qt=RegExp(`>|${Cs}(?:([^\\s"'>=/]+)(${Cs}*=${Cs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wo=/'/g,Ho=/"/g,Qo=/^(?:script|style|textarea|title)$/i,zs=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),F=zs(1),jo=zs(2),Xo=zs(3),lt=Symbol.for("lit-noChange"),I=Symbol.for("lit-nothing"),Uo=new WeakMap,Dt=Wt.createTreeWalker(Wt,129);function Yo(s,t){if(!Ls(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vo!==void 0?Vo.createHTML(t):t}var Go=(s,t)=>{let e=s.length-1,i=[],n,o=t===2?"<svg>":t===3?"<math>":"",r=Pe;for(let a=0;a<e;a++){let l=s[a],h,c,u=-1,d=0;for(;d<l.length&&(r.lastIndex=d,c=r.exec(l),c!==null);)d=r.lastIndex,r===Pe?c[1]==="!--"?r=qo:c[1]!==void 0?r=Do:c[2]!==void 0?(Qo.test(c[2])&&(n=RegExp("</"+c[2],"g")),r=qt):c[3]!==void 0&&(r=qt):r===qt?c[0]===">"?(r=n??Pe,u=-1):c[1]===void 0?u=-2:(u=r.lastIndex-c[2].length,h=c[1],r=c[3]===void 0?qt:c[3]==='"'?Ho:Wo):r===Ho||r===Wo?r=qt:r===qo||r===Do?r=Pe:(r=qt,n=void 0);let m=r===qt&&s[a+1].startsWith("/>")?" ":"";o+=r===Pe?l+Yl:u>=0?(i.push(h),l.slice(0,u)+Ss+l.slice(u)+Mt+m):l+Mt+(u===-2?a:m)}return[Yo(s,o+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},Be=class s{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,r=0,a=t.length-1,l=this.parts,[h,c]=Go(t,e);if(this.el=s.createElement(h,i),Dt.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=Dt.nextNode())!==null&&l.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(Ss)){let d=c[r++],m=n.getAttribute(u).split(Mt),f=/([.?@])?(.*)/.exec(d);l.push({type:1,index:o,name:f[2],strings:m,ctor:f[1]==="."?fi:f[1]==="?"?pi:f[1]==="@"?gi:Ut}),n.removeAttribute(u)}else u.startsWith(Mt)&&(l.push({type:6,index:o}),n.removeAttribute(u));if(Qo.test(n.tagName)){let u=n.textContent.split(Mt),d=u.length-1;if(d>0){n.textContent=di?di.emptyScript:"";for(let m=0;m<d;m++)n.append(u[m],Fe()),Dt.nextNode(),l.push({type:2,index:++o});n.append(u[d],Fe())}}}else if(n.nodeType===8)if(n.data===_s)l.push({type:2,index:o});else{let u=-1;for(;(u=n.data.indexOf(Mt,u+1))!==-1;)l.push({type:7,index:o}),u+=Mt.length-1}o++}}static createElement(t,e){let i=Wt.createElement("template");return i.innerHTML=t,i}};function Ht(s,t,e=s,i){if(t===lt)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,o=Oe(t)?void 0:t._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),o===void 0?n=void 0:(n=new o(s),n._$AT(s,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=Ht(s,n._$AS(s,t.values),n,i)),t}var mi=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??Wt).importNode(e,!0);Dt.currentNode=n;let o=Dt.nextNode(),r=0,a=0,l=i[0];for(;l!==void 0;){if(r===l.index){let h;l.type===2?h=new le(o,o.nextSibling,this,t):l.type===1?h=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(h=new vi(o,this,t)),this._$AV.push(h),l=i[++a]}r!==l?.index&&(o=Dt.nextNode(),r++)}return Dt.currentNode=Wt,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},le=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=I,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Ht(this,t,e),Oe(t)?t===I||t==null||t===""?(this._$AH!==I&&this._$AR(),this._$AH=I):t!==this._$AH&&t!==lt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Ko(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==I&&Oe(this._$AH)?this._$AA.nextSibling.data=t:this.T(Wt.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=Be.createElement(Yo(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let o=new mi(n,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=Uo.get(t.strings);return e===void 0&&Uo.set(t.strings,e=new Be(t)),e}k(t){Ls(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let o of t)n===e.length?e.push(i=new s(this.O(Fe()),this.O(Fe()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=No(t).nextSibling;No(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ut=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=I,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=I}_$AI(t,e=this,i,n){let o=this.strings,r=!1;if(o===void 0)t=Ht(this,t,e,0),r=!Oe(t)||t!==this._$AH&&t!==lt,r&&(this._$AH=t);else{let a=t,l,h;for(t=o[0],l=0;l<o.length-1;l++)h=Ht(this,a[i+l],e,l),h===lt&&(h=this._$AH[l]),r||=!Oe(h)||h!==this._$AH[l],h===I?t=I:t!==I&&(t+=(h??"")+o[l+1]),this._$AH[l]=h}r&&!n&&this.j(t)}j(t){t===I?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},fi=class extends Ut{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===I?void 0:t}},pi=class extends Ut{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==I)}},gi=class extends Ut{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=Ht(this,t,e,0)??I)===lt)return;let i=this._$AH,n=t===I&&i!==I||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==I&&(i===I||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},vi=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Ht(this,t)}},Zo={M:Ss,P:Mt,A:_s,C:1,L:Go,R:mi,D:Ko,V:Ht,I:le,H:Ut,N:pi,U:gi,B:fi,F:vi},Gl=Ms.litHtmlPolyfillSupport;Gl?.(Be,le),(Ms.litHtmlVersions??=[]).push("3.3.3");var Jo=(s,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let o=e?.renderBefore??null;i._$litPart$=n=new le(t.insertBefore(Fe(),o),o,void 0,e??{})}return n._$AI(s),n};var As=globalThis,Et=class extends Ct{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Jo(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return lt}};Et._$litElement$=!0,Et.finalized=!0,As.litElementHydrateSupport?.({LitElement:Et});var Zl=As.litElementPolyfillSupport;Zl?.({LitElement:Et});(As.litElementVersions??=[]).push("4.2.2");var tr=B`
  :host {
    display: flex;
    position: relative;
    align-items: stretch;
    border-radius: var(--wa-panel-border-radius);
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
    border-style: var(--wa-panel-border-style);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
    padding: 1em;
  }

  /* Appearance modifiers */
  :host([appearance~='plain']) {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance~='outlined']) {
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance~='filled']) {
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: transparent;
  }

  :host([appearance~='filled-outlined']) {
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
  }

  :host([appearance~='accent']) {
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;

    [part~='icon'] {
      color: currentColor;
    }
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-on-quiet);
    font-size: 1.25em;
  }

  ::slotted([slot='icon']) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  [part~='message'] {
    flex: 1 1 auto;
    display: block;
    overflow: hidden;
  }
`;var er={small:"s",medium:"m",large:"l"},ir=new Set;function Rt(s,t){t in er&&!ir.has(`${s}:${t}`)&&(ir.add(`${s}:${t}`),console.warn(`[${s}] size="${t}" is deprecated. Use size="${er[t]}" instead. The long-form value will be removed in the next major version.`))}var pt=B`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;var he=B`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;function X(s,t){let e={waitUntilFirstUpdate:!1,...t};return(i,n)=>{let{update:o}=i,r=Array.isArray(s)?s:[s];i.update=function(a){r.forEach(l=>{let h=l;if(a.has(h)){let c=a.get(h),u=this[h];c!==u&&(!e.waitUntilFirstUpdate||this.hasUpdated)&&this[n](c,u)}}),o.call(this,a)}}}var Jl=Object.defineProperty,th=Object.getOwnPropertyDescriptor,sr=s=>{throw TypeError(s)},p=(s,t,e,i)=>{for(var n=i>1?void 0:i?th(t,e):t,o=s.length-1,r;o>=0;o--)(r=s[o])&&(n=(i?r(t,e,n):r(n))||n);return i&&n&&Jl(t,e,n),n},nr=(s,t,e)=>t.has(s)||sr("Cannot "+e),or=(s,t,e)=>(nr(s,t,"read from private field"),e?e.call(s):t.get(s)),rr=(s,t,e)=>t.has(s)?sr("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(s):t.set(s,e),ar=(s,t,e,i)=>(nr(s,t,"write to private field"),i?i.call(s,e):t.set(s,e),e);var U=s=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(s,t)}):customElements.define(s,t)};var eh={attribute:!0,type:String,converter:$e,reflect:!1,hasChanged:ui},ih=(s=eh,t,e)=>{let{kind:i,metadata:n}=e,o=globalThis.litPropertyMetadata.get(n);if(o===void 0&&globalThis.litPropertyMetadata.set(n,o=new Map),i==="setter"&&((s=Object.create(s)).wrapped=!0),o.set(e.name,s),i==="accessor"){let{name:r}=e;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(r,l,s,!0,a)},init(a){return a!==void 0&&this.C(r,void 0,s,a),a}}}if(i==="setter"){let{name:r}=e;return function(a){let l=this[r];t.call(this,a),this.requestUpdate(r,l,s,!0,a)}}throw Error("Unsupported decorator location: "+i)};function b(s){return(t,e)=>typeof e=="object"?ih(s,t,e):((i,n,o)=>{let r=n.hasOwnProperty(o);return n.constructor.createProperty(o,i),r?Object.getOwnPropertyDescriptor(n,o):void 0})(s,t,e)}function ht(s){return b({...s,state:!0,attribute:!1})}var Kt=(s,t,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(s,t,e),e);function J(s,t){return(e,i,n)=>{let o=r=>r.renderRoot?.querySelector(s)??null;if(t){let{get:r,set:a}=typeof i=="object"?e:n??(()=>{let l=Symbol();return{get(){return this[l]},set(h){this[l]=h}}})();return Kt(e,i,{get(){let l=r.call(this);return l===void 0&&(l=o(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Kt(e,i,{get(){return o(this)}})}}var sh=B`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,nh=/;\s+$/;function oh(s){return s.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function lr(s){let{property:t,value:e,element:i}=s;if(e){let n=i.getAttribute("style")||"";n&&(n.match(nh)||(n+=";"),n+=" ");let o=`${t}: ${e}`;return n.includes(o)?void 0:`${n}${o};`}return null}var wi,H=class extends Et{constructor(){super(),rr(this,wi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,e)=>{if(this.internals?.states)try{e?this.internals.states.add(t):this.internals.states.delete(t)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let s=this.constructor;for(let[t,e]of s.elementProperties)e.default==="inherit"&&e.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${e.initial}`,!0)}static get styles(){let s=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[sh,...s]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(s,t,e){or(this,wi)||(this.constructor.elementProperties.forEach((i,n)=>{i.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ar(this,wi,!0)),super.attributeChangedCallback(s,t,e)}willUpdate(s){super.willUpdate(s),this.initialReflectedProperties.forEach((t,e)=>{s.has(e)&&this[e]==null&&(this[e]=t)})}firstUpdated(s){super.firstUpdated(s),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(s){try{super.update(s)}catch(t){if(this.didSSR&&!this.hasUpdated){let e=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});e.error=t,this.dispatchEvent(e)}throw t}}setStyle(s,t){if(!this.style){let e=lr({property:oh(s),value:t,element:this});e&&this.setAttribute("style",e);return}this.style[s]=t}setStyleProperty(s,t){if(!this.style){let e=lr({property:s,value:t,element:this});e&&this.setAttribute("style",e);return}this.style.setProperty(s,t)}relayNativeEvent(s,t){s.stopImmediatePropagation(),this.dispatchEvent(new s.constructor(s.type,{...s,...t}))}};wi=new WeakMap;p([b()],H.prototype,"dir",2);p([b()],H.prototype,"lang",2);p([b({type:Boolean,reflect:!0,attribute:"did-ssr"})],H.prototype,"didSSR",2);var Pt=class extends H{constructor(){super(...arguments),this.variant="brand",this.size="m"}handleSizeChange(){Rt(this.localName,this.size)}render(){return F`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}};Pt.css=[tr,he,pt];p([b({reflect:!0})],Pt.prototype,"variant",2);p([b({reflect:!0})],Pt.prototype,"appearance",2);p([b({reflect:!0})],Pt.prototype,"size",2);p([X("size")],Pt.prototype,"handleSizeChange",1);Pt=p([U("wa-callout")],Pt);var hr=()=>({checkValidity(s){let t=s.input,e={message:"",isValid:!0,invalidKeys:[]};if(!t)return e;let i=!0;if("checkValidity"in t&&(i=t.checkValidity()),i)return e;if(e.isValid=!1,"validationMessage"in t&&(e.message=t.validationMessage),!("validity"in t))return e.invalidKeys.push("customError"),e;for(let n in t.validity){if(n==="valid")continue;let o=n;t.validity[o]&&e.invalidKeys.push(o)}return e}});var bi=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var rh=()=>({observedAttributes:["custom-error"],checkValidity(s){let t={message:"",isValid:!0,invalidKeys:[]};return s.customError&&(t.message=s.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),ot=class extends H{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=s=>{s.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new bi))},this.handleInteraction=s=>{let t=this.emittedEvents;t.includes(s.type)||t.push(s.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[rh()]}static get observedAttributes(){let s=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let e of t.observedAttributes)s.add(e);return[...s]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(s=>{this.addEventListener?.(s,this.handleInteraction)})}firstUpdated(...s){super.firstUpdated(...s),this.updateValidity()}willUpdate(s){if(!!1&&s.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),s.has("value")||s.has("disabled")||s.has("defaultValue")){let t=this.value;this.updateFormValue(t)}s.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(s),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(s){if(Array.isArray(s)){if(this.name){let t=new FormData;for(let e of s)t.append(this.name,e);this.setValue(t,t)}}else this.setValue(s,s)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(s){s?this.setAttribute("form",s):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...s){let t=s[0],e=s[1],i=s[2];i||(i=this.validationTarget),this.internals.setValidity(t,e,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let s=!!this.required,t=this.internals.validity.valid,e=this.hasInteracted;this.customStates.set("required",s),this.customStates.set("optional",!s),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&e),this.customStates.set("user-valid",t&&e)}setCustomValidity(s){if(!s){this.customError=null,this.setValidity({});return}this.customError=s,this.setValidity({customError:!0},s,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(s){this.disabled=s,this.updateValidity()}formStateRestoreCallback(s,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=s,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=s,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...s){let[t,e]=s;this.internals.setFormValue(t,e)}get allValidators(){let s=this.constructor.validators||[],t=this.validators||[];return[...s,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let s=this.allValidators;if(!s?.length)return;let t={customError:!!this.customError},e=this.validationTarget||this.input||void 0,i="";for(let n of s){let{isValid:o,message:r,invalidKeys:a}=n.checkValidity(this);o||(i||(i=r),a?.length>=0&&a.forEach(l=>t[l]=!0))}i||(i=this.validationMessage),this.setValidity(t,i,e)}};ot.formAssociated=!0;p([b({reflect:!0})],ot.prototype,"name",2);p([b({type:Boolean})],ot.prototype,"disabled",2);p([b({state:!0,attribute:!1})],ot.prototype,"valueHasChanged",2);p([b({state:!0,attribute:!1})],ot.prototype,"hasInteracted",2);p([b({attribute:"custom-error",reflect:!0})],ot.prototype,"customError",2);p([b({attribute:!1,state:!0,type:Object})],ot.prototype,"validity",1);var ce=class{constructor(s,...t){this.slotNames=[],this.handleSlotChange=e=>{let i=e.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=s).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(s=>{if(s.nodeType===Node.TEXT_NODE&&s.textContent.trim()!=="")return!0;if(s.nodeType===Node.ELEMENT_NODE){let t=s;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(s){return this.host.querySelector?.(`:scope > [slot="${s}"]`)!==null}test(s,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:s==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(s)}hostConnected(){let s=this.host.shadowRoot;s&&"addEventListener"in s&&s.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let s=this.host.shadowRoot;s&&"removeEventListener"in s&&s.removeEventListener("slotchange",this.handleSlotChange)}};var cr=B`
  @layer wa-component {
    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button
     */

    /*
     * This rule needs to be before
     * :host {
         &:has(wa-badge) { position: relative; }
       }
     * Or else Safari breaks due to some unknown issue with Safari's CSS handling.
     * https://github.com/shoelace-style/webawesome/issues/3113
     */
    :host(:has(wa-badge)) {
      position: relative;
    }

    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;var ks=new Set,ue=new Map,St,Ts="ltr",Es="en",ur=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(ur){let s=new MutationObserver(dr);Ts=document.documentElement.dir||"ltr",Es=document.documentElement.lang||navigator.language,s.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Ie(...s){s.map(t=>{let e=t.$code.toLowerCase();ue.has(e)?ue.set(e,Object.assign(Object.assign({},ue.get(e)),t)):ue.set(e,t),St||(St=t)}),dr()}function dr(){ur&&(Ts=document.documentElement.dir||"ltr",Es=document.documentElement.lang||navigator.language),[...ks.keys()].map(s=>{typeof s.requestUpdate=="function"&&s.requestUpdate()})}var yi=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){ks.add(this.host)}hostDisconnected(){ks.delete(this.host)}dir(){return`${this.host.dir||Ts}`.toLowerCase()}lang(){let t=`${this.host.lang||Es}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return St?St.$code.toLowerCase():"en"}}getTranslationData(t){var e,i;let n;try{n=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let o=n.language.toLowerCase(),r=(i=(e=n.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&i!==void 0?i:"",a=ue.get(`${o}-${r}`),l=ue.get(o);return{locale:n,language:o,region:r,primary:a,secondary:l}}exists(t,e){var i;let{primary:n,secondary:o}=this.getTranslationData((i=e.lang)!==null&&i!==void 0?i:this.lang());return e=Object.assign({includeFallback:!1},e),!!(n&&n[t]||o&&o[t]||e.includeFallback&&St&&St[t])}term(t,...e){let{primary:i,secondary:n}=this.getTranslationData(this.lang()),o;if(i&&i[t])o=i[t];else if(n&&n[t])o=n[t];else if(St&&St[t])o=St[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof o=="function"?o(...e):o}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(t,e)}};var mr={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(s,t,e)=>`${s} moved to position ${t} of ${e}`,columns:"Columns",compactPageXOfY:(s,t)=>`${s} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:s=>`Create "${s}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:s=>`Enter at least ${s} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:s=>`Enter up to ${s} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:s=>`Filter by ${s}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(s,t)=>`Go to slide ${s} of ${t}`,heading:"Heading",headingLevel:s=>`Heading ${s}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(s,t)=>`Insert ${s} by ${t} table`,italic:"Italic",jumpBackwardX:s=>`Jump back ${s} pages`,jumpForwardX:s=>`Jump forward ${s} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:s=>s===1?"1 character":`${s} characters`,numCharactersRemaining:s=>s===1?"1 character remaining":`${s} characters remaining`,numOptionsAvailable:s=>s===0?"No options available":s===1?"1 option available":`${s} options available`,numOptionsSelected:s=>s===0?"No options selected":s===1?"1 option selected":`${s} options selected`,numRowsCopied:s=>s===1?"1 row copied":`${s} rows copied`,numRowsSelected:s=>s===1?"1 row selected":`${s} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(s,t,e)=>`${s}, ${t} of ${e}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(s,t)=>`Page ${s} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:s=>s===1?"Select a range no longer than 1 day":`Select a range no longer than ${s} days`,rangeTooShort:s=>s===1?"Select a range at least 1 day long":`Select a range at least ${s} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resetColumnWidths:"Reset column widths",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(s,t)=>`${s} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(s,t)=>`${s} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selectColumn:"Select column",selected:"Selected",selectedDateLabel:s=>`Selected: ${s}`,selectedRangeLabel:s=>`Selected range: ${s}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(s,t)=>`Showing ${s} of ${t} rows`,showingXtoYofZ:(s,t,e)=>`${s}\u2013${t} of ${e}`,showPassword:"Show password",slideNum:s=>`Slide ${s}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(s,t)=>`Step ${s} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:s=>s===1?"1 suggestion available":`${s} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:s=>`${s} added`,tagAlreadyAdded:s=>`${s} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:s=>`${s} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:s=>s===1?"Add at least 1 tag":`Add at least ${s} tags`,tooManyTags:s=>s===1?"Add no more than 1 tag":`Add no more than ${s} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Ie(mr);var fr=mr;var rt=class extends yi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Ie(fr);var xi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ci=s=>(...t)=>({_$litDirective$:s,values:t}),de=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var et=Ci(class extends de{constructor(s){if(super(s),s.type!==xi.ATTRIBUTE||s.name!=="class"||s.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(s){return" "+Object.keys(s).filter(t=>s[t]).join(" ")+" "}update(s,[t]){if(this.st===void 0){this.st=new Set,s.strings!==void 0&&(this.nt=new Set(s.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(let i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}let e=s.element.classList;for(let i of this.st)i in t||(e.remove(i),this.st.delete(i));for(let i in t){let n=!!t[i];n===this.st.has(i)||this.nt?.has(i)||(n?(e.add(i),this.st.add(i)):(e.remove(i),this.st.delete(i)))}return lt}});var ct=s=>s??I;var gr=Symbol.for(""),ah=s=>{if(s?.r===gr)return s?._$litStatic$};var Rs=(s,...t)=>({_$litStatic$:t.reduce((e,i,n)=>e+(o=>{if(o._$litStatic$!==void 0)return o._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${o}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+s[n+1],s[0]),r:gr}),pr=new Map,$s=s=>(t,...e)=>{let i=e.length,n,o,r=[],a=[],l,h=0,c=!1;for(;h<i;){for(l=t[h];h<i&&(o=e[h],(n=ah(o))!==void 0);)l+=n+t[++h],c=!0;h!==i&&a.push(o),r.push(l),h++}if(h===i&&r.push(t[i]),c){let u=r.join("$$lit$$");(t=pr.get(u))===void 0&&(r.raw=r,pr.set(u,t=r)),e=a}return s(t,...e)},Mi=$s(F),um=$s(jo),dm=$s(Xo);var T=class extends ot{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new ce(this,"[default]","start","end"),this.localize=new rt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,hr()]}handleSizeChange(){Rt(this.localName,this.size)}constructLightDOMButton(){let s=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&s.setAttribute(t.name,t.value);return s.type=this.type,s.style.position="absolute !important",s.style.width="0 !important",s.style.height="0 !important",s.style.clipPath="inset(50%) !important",s.style.overflow="hidden !important",s.style.whiteSpace="nowrap !important",this.name&&(s.name=this.name),s.value=this.value||"",s}handleClick(s){if(this.disabled||this.loading){s.preventDefault(),s.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let e=!1,i=()=>{if(e||(e=!0,window.removeEventListener("click",n),s.defaultPrevented))return;let o=this.constructLightDOMButton();this.parentElement?.append(o),o.click(),o.remove()},n=o=>{o===s&&i()};window.addEventListener("click",n),setTimeout(i)}handleInvalid(){this.dispatchEvent(new bi)}handleLabelSlotChange(){let s=this.labelSlot.assignedNodes({flatten:!0}),t=!1,e=!1,i=!1,n=!1;[...s].forEach(o=>{if(o.nodeType===Node.ELEMENT_NODE){let r=o;r.localName==="wa-icon"?(e=!0,t||(t=r.label!==void 0)):n=!0}else o.nodeType===Node.TEXT_NODE&&(o.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=e&&!i&&!n,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...s){}click(){this.button.click()}focus(s){this.button.focus(s)}blur(){this.button.blur()}render(){let s=this.isLink(),t=s?Rs`a`:Rs`button`;return Mi`
      <${t}
        part="base button"
        class=${et({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${ct(s?void 0:this.disabled)}
        type=${ct(s?void 0:this.type)}
        title=${this.title}
        name=${ct(s?void 0:this.name)}
        value=${ct(s?void 0:this.value)}
        href=${ct(s?this.href:void 0)}
        target=${ct(s?this.target:void 0)}
        download=${ct(s?this.download:void 0)}
        rel=${ct(s&&this.rel?this.rel:void 0)}
        role=${ct(s?void 0:"button")}
        aria-disabled=${ct(s&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Mi`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Mi`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};T.shadowRootOptions={...ot.shadowRootOptions,delegatesFocus:!0};T.css=[cr,he,pt];p([J(".button")],T.prototype,"button",2);p([J("slot:not([name])")],T.prototype,"labelSlot",2);p([ht()],T.prototype,"invalid",2);p([ht()],T.prototype,"isIconButton",2);p([b()],T.prototype,"title",2);p([b({reflect:!0})],T.prototype,"variant",2);p([b({reflect:!0})],T.prototype,"appearance",2);p([b({reflect:!0})],T.prototype,"size",2);p([X("size")],T.prototype,"handleSizeChange",1);p([b({attribute:"with-caret",type:Boolean,reflect:!0})],T.prototype,"withCaret",2);p([b({attribute:"with-start",type:Boolean})],T.prototype,"withStart",2);p([b({attribute:"with-end",type:Boolean})],T.prototype,"withEnd",2);p([b({type:Boolean})],T.prototype,"disabled",2);p([b({type:Boolean,reflect:!0})],T.prototype,"loading",2);p([b({type:Boolean,reflect:!0})],T.prototype,"pill",2);p([b()],T.prototype,"type",2);p([b({reflect:!0})],T.prototype,"name",2);p([b({reflect:!0})],T.prototype,"value",2);p([b({reflect:!0})],T.prototype,"href",2);p([b()],T.prototype,"target",2);p([b()],T.prototype,"rel",2);p([b()],T.prototype,"download",2);p([b({attribute:"formaction"})],T.prototype,"formAction",2);p([b({attribute:"formenctype"})],T.prototype,"formEnctype",2);p([b({attribute:"formmethod"})],T.prototype,"formMethod",2);p([b({attribute:"formnovalidate",type:Boolean})],T.prototype,"formNoValidate",2);p([b({attribute:"formtarget"})],T.prototype,"formTarget",2);p([X("disabled",{waitUntilFirstUpdate:!0})],T.prototype,"handleDisabledChange",1);p([X("href")],T.prototype,"handleHrefChange",1);p([X("loading",{waitUntilFirstUpdate:!0})],T.prototype,"handleLoadingChange",1);T=p([U("wa-button")],T);T.disableWarning?.("change-in-update");var vr=B`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;var Ps=class extends H{constructor(){super(...arguments),this.localize=new rt(this)}render(){return F`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};Ps.css=vr;Ps=p([U("wa-spinner")],Ps);var wr=B`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Sprite sheet svgs have no viewBox or width, so default to square instead of 300px */
    &:not([viewBox], [width]) {
      aspect-ratio: 1;
    }

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;var Fs="",Os="";function Qt(){return Fs||(Fs=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Fs}function Si(){return Os||(Os=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Os}var lh="",Bs;function br(){return lh.replace(/\/$/,"")}function yr(){return Bs===void 0&&(Bs=document.querySelector("[data-fa-kit-code]")?.getAttribute("data-fa-kit-code")||""),Bs}var xr="7.3.0";function Is(s,t,e){let i="solid";return t==="chisel"&&(i="chisel-regular"),t==="etch"&&(i="etch-solid"),t==="graphite"&&(i="graphite-thin"),t==="jelly"&&(i="jelly-regular",e==="duo-regular"&&(i="jelly-duo-regular"),e==="fill-regular"&&(i="jelly-fill-regular")),t==="jelly-duo"&&(i="jelly-duo-regular"),t==="jelly-fill"&&(i="jelly-fill-regular"),t==="notdog"&&(e==="solid"&&(i="notdog-solid"),e==="duo-solid"&&(i="notdog-duo-solid")),t==="notdog-duo"&&(i="notdog-duo-solid"),t==="slab"&&((e==="solid"||e==="regular")&&(i="slab-regular"),e==="press-regular"&&(i="slab-press-regular")),t==="slab-press"&&(i="slab-press-regular"),t==="slab-duo"&&(i="slab-duo-regular"),t==="slab-press-duo"&&(i="slab-press-duo-regular"),t==="thumbprint"&&(i="thumbprint-light"),t==="utility"&&(i="utility-semibold"),t==="utility-duo"&&(i="utility-duo-semibold"),t==="utility-fill"&&(i="utility-fill-semibold"),t==="whiteboard"&&(i="whiteboard-semibold"),t==="mosaic"&&(i="mosaic-solid"),t==="pixel"&&(i="pixel-regular"),t==="vellum"&&(i="vellum-solid"),t==="classic"&&(e==="thin"&&(i="thin"),e==="light"&&(i="light"),e==="regular"&&(i="regular"),e==="solid"&&(i="solid")),t==="duotone"&&(e==="thin"&&(i="duotone-thin"),e==="light"&&(i="duotone-light"),e==="regular"&&(i="duotone-regular"),e==="solid"&&(i="duotone")),t==="sharp"&&(e==="thin"&&(i="sharp-thin"),e==="light"&&(i="sharp-light"),e==="regular"&&(i="sharp-regular"),e==="solid"&&(i="sharp-solid")),t==="sharp-duotone"&&(e==="thin"&&(i="sharp-duotone-thin"),e==="light"&&(i="sharp-duotone-light"),e==="regular"&&(i="sharp-duotone-regular"),e==="solid"&&(i="sharp-duotone-solid")),t==="brands"&&(i="brands"),i}function hh(s,t,e){let i=Is(s,t,e),n=br();if(n)return`${n}/${i}/${s}.svg`;let o=yr();return o.length>0?`https://ka-p.fontawesome.com/releases/v${xr}/svgs/${i}/${s}.svg?token=${encodeURIComponent(o)}`:`https://ka-f.fontawesome.com/releases/v${xr}/svgs/${i}/${s}.svg`}var ch={name:"default",resolver:(s,t,e)=>hh(s,t||Qt(),e||Si()),mutator:(s,t)=>{if(s.hasAttribute("fill")||s.setAttribute("fill","currentColor"),t&&!s.hasAttribute("data-duotone-initialized")){let e=t.family||Qt(),{variant:i}=t;if(e==="duotone"||e==="sharp-duotone"||e==="notdog-duo"||e==="notdog"&&i==="duo-solid"||e==="jelly-duo"||e==="jelly"&&i==="duo-regular"||e==="utility-duo"||e==="slab-duo"||e==="slab-press-duo"||e==="thumbprint"){let n=[...s.querySelectorAll("path")],o=n.find(a=>!a.hasAttribute("opacity")),r=n.find(a=>a.hasAttribute("opacity"));if(!o||!r)return;if(o.setAttribute("data-duotone-primary",""),r.setAttribute("data-duotone-secondary",""),t.swapOpacity&&o&&r){let a=r.getAttribute("opacity")||"0.4";o.style.setProperty("--path-opacity",a),r.style.setProperty("--path-opacity","1")}s.setAttribute("data-duotone-initialized","")}}}},Cr=ch;var Mr={};function uh(s){return`data:image/svg+xml,${encodeURIComponent(s)}`}var _i={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},Sr=new Map,dh={name:"system",resolver:(s,t="classic",e="solid")=>{let i=a=>{let l=a?.[e]?.[s]??(_i[e]??_i.solid)[s]??_i.regular[s]??_i.regular["circle-question"];return l?uh(l):""},n=Is(s,Qt(),Si()),o=Mr[n];if(!o)return i();let r=Sr.get(n);return r||(r=o().then(a=>a.default,()=>{}),Sr.set(n,r)),r.then(i)},mutator:s=>{s.hasAttribute("fill")||s.setAttribute("fill","currentColor")}},_r=dh;var mh=[Cr,_r],Lr=new Set;function zr(s){Lr.add(s)}function Ar(s){Lr.delete(s)}function Li(s){return mh.find(t=>t.name===s)}var kr=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var Tr=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var{I:u0}=Zo;var Er=(s,t)=>t===void 0?s?._$litType$!==void 0:s?._$litType$===t;var Ne=Symbol(),zi=Symbol(),Ns,Vs=new Map,K=class extends H{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(s,t)=>{let e;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=F`<svg part="svg">
        <use part="use" href="${s}"></use>
      </svg>`,await this.updateComplete;let i=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(i,this),this.svg}try{if(e=await fetch(s,{mode:"cors"}),!e.ok)return e.status===410?Ne:zi}catch{return zi}try{let i=document.createElement("div");i.innerHTML=await e.text();let n=i.firstElementChild;if(n?.tagName?.toLowerCase()!=="svg")return Ne;Ns||(Ns=new DOMParser);let r=Ns.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return r?(r.part.add("svg"),document.adoptNode(r)):Ne}catch{return Ne}}}connectedCallback(){super.connectedCallback(),zr(this)}firstUpdated(s){super.firstUpdated(s),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Ar(this)}async getIconSource(){let s=Li(this.library),t=this.family||Qt();if(this.name&&s){let e=this.canvas==="auto"||this.autoWidth,i;try{i=await s.resolver(this.name,t,this.variant,e)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:s,fromLibrary:t}=await this.getIconSource(),e=t?Li(this.library):void 0;if(!s){this.svg=null;return}let i=Vs.get(s);i||(i=this.resolveIcon(s,e),Vs.set(s,i));let n=await i;n===zi&&Vs.delete(s);let o=await this.getIconSource();if(s===o.url){if(Er(n)){this.svg=n;return}switch(n){case zi:case Ne:this.svg=null,this.dispatchEvent(new kr);break;default:this.svg=n.cloneNode(!0),e?.mutator?.(this.svg,this),this.dispatchEvent(new Tr)}}}willUpdate(s){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(s)}updated(s){super.updated(s);let t=Li(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let e=this.shadowRoot?.querySelector("svg");e&&t?.mutator?.(e,this)}render(){return this.hasUpdated?this.svg:F`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};K.css=wr;p([ht()],K.prototype,"svg",2);p([b({reflect:!0})],K.prototype,"name",2);p([b({reflect:!0})],K.prototype,"family",2);p([b({reflect:!0})],K.prototype,"variant",2);p([b({reflect:!0})],K.prototype,"canvas",2);p([b({attribute:"auto-width",type:Boolean,reflect:!0})],K.prototype,"autoWidth",2);p([b({attribute:"swap-opacity",type:Boolean,reflect:!0})],K.prototype,"swapOpacity",2);p([b()],K.prototype,"src",2);p([b()],K.prototype,"label",2);p([b({reflect:!0})],K.prototype,"library",2);p([b({type:Number,reflect:!0})],K.prototype,"rotate",2);p([b({type:String,reflect:!0})],K.prototype,"flip",2);p([b({type:String,reflect:!0})],K.prototype,"animation",2);p([X("label")],K.prototype,"handleLabelChange",1);p([X(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],K.prototype,"setIcon",1);K=p([U("wa-icon")],K);var Rr=B`
  :host {
    --spacing: var(--wa-space-l);

    /* Internal calculated properties */
    --inner-border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));

    display: flex;
    flex-direction: column;
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-panel-border-radius);
    border-style: var(--wa-panel-border-style);
    box-shadow: var(--wa-shadow-s);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  :host([appearance='outlined']) {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='accent']) {
    color: var(--wa-color-neutral-on-loud);
    background-color: var(--wa-color-neutral-fill-loud);
    border-color: transparent;
  }

  /* Take care of top and bottom radii */
  .media,
  :host(:not([with-media])) .header,
  :host(:not([with-media], [with-header])) .body {
    border-start-start-radius: var(--inner-border-radius);
    border-start-end-radius: var(--inner-border-radius);
  }

  :host(:not([with-footer])) .body,
  .footer {
    border-end-start-radius: var(--inner-border-radius);
    border-end-end-radius: var(--inner-border-radius);
  }

  .media {
    display: flex;
    overflow: hidden;

    &::slotted(*) {
      display: block;
      width: 100%;
      border-radius: 0 !important;
    }
  }

  /* Round all corners for plain appearance */
  :host([appearance='plain']) .media {
    border-radius: var(--inner-border-radius);

    &::slotted(*) {
      border-radius: inherit !important;
    }
  }

  .header {
    display: block;
    border-block-end-style: inherit;
    border-block-end-color: var(--wa-color-surface-border);
    border-block-end-width: var(--wa-panel-border-width);
    padding: calc(var(--spacing) / 2) var(--spacing);
  }

  .body {
    display: block;
    padding: var(--spacing);
  }

  .footer {
    display: block;
    border-block-start-style: inherit;
    border-block-start-color: var(--wa-color-surface-border);
    border-block-start-width: var(--wa-panel-border-width);
    padding: var(--spacing);
  }

  /* Push slots to sides when the action slots renders */
  .has-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  :host(:not([with-header])) .header,
  :host(:not([with-footer])) .footer,
  :host(:not([with-media])) .media {
    display: none;
  }

  /* Orientation Styles */
  :host([orientation='horizontal']) {
    flex-direction: row;

    .media {
      border-start-start-radius: var(--inner-border-radius);
      border-end-start-radius: var(--inner-border-radius);
      border-start-end-radius: 0;

      &::slotted(*) {
        block-size: 100%;
        inline-size: 100%;
        object-fit: cover;
      }
    }
  }

  :host([orientation='horizontal']) .body slot::slotted(*) {
    display: block;
    height: 100%;
    margin: 0;
  }

  :host([orientation='horizontal']) slot[name='actions']::slotted(*) {
    display: flex;
    align-items: center;
    padding: var(--spacing);
  }
`;var at=class extends H{constructor(){super(...arguments),this.hasSlotController=new ce(this,"footer","header","media","header-actions","footer-actions","actions"),this.appearance="outlined",this.withHeader=!1,this.withMedia=!1,this.withFooter=!1,this.withHeaderActions=!1,this.withFooterActions=!1,this.orientation="vertical"}willUpdate(s){this.withHeader=this.hasSlotController.test("header","withHeader"),this.withMedia=this.hasSlotController.test("media","withMedia"),this.withFooter=this.hasSlotController.test("footer","withFooter"),super.willUpdate(s)}render(){if(this.orientation==="horizontal")return F`
        <slot name="media" part="media" class="media"></slot>
        <div part="body" class="body"><slot></slot></div>
        <slot name="actions" part="actions" class="actions"></slot>
      `;let s=this.hasSlotController.test("header-actions","withHeaderActions"),t=this.hasSlotController.test("footer-actions","withFooterActions");return F`
      <slot name="media" part="media" class="media"></slot>

      <div
        part="header"
        class=${et({header:!0,"has-actions":s})}
      >
        <slot name="header"></slot>
        <slot name="header-actions"></slot>
      </div>

      <div part="body" class="body"><slot></slot></div>

      <div
        part="footer"
        class=${et({footer:!0,"has-actions":t})}
      >
        <slot name="footer"></slot>
        <slot name="footer-actions"></slot>
      </div>
    `}};at.css=[pt,Rr];p([b({reflect:!0})],at.prototype,"appearance",2);p([b({attribute:"with-header",type:Boolean,reflect:!0})],at.prototype,"withHeader",2);p([b({attribute:"with-media",type:Boolean,reflect:!0})],at.prototype,"withMedia",2);p([b({attribute:"with-footer",type:Boolean,reflect:!0})],at.prototype,"withFooter",2);p([b({attribute:"with-header-actions",type:Boolean,reflect:!0})],at.prototype,"withHeaderActions",2);p([b({attribute:"with-footer-actions",type:Boolean,reflect:!0})],at.prototype,"withFooterActions",2);p([b({reflect:!0})],at.prototype,"orientation",2);at=p([U("wa-card")],at);at.disableWarning?.("change-in-update");var $r=B`
  :host {
    --current-text-color: var(--wa-color-brand-on-loud);

    display: block;
    color: var(--wa-color-text-normal);
    -webkit-user-select: none;
    user-select: none;

    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    padding: 0.5em 1em 0.5em 0.25em;
    border-radius: var(--wa-border-radius-s);
    line-height: var(--wa-line-height-condensed);
    transition: var(--wa-transition-fast) background-color var(--wa-transition-easing);
    cursor: pointer;
  }

  :host(:focus) {
    outline: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled), :state(current)):is(:state(hover), :hover)) {
      background-color: var(--wa-color-neutral-fill-normal);
      color: var(--wa-color-neutral-on-normal);
    }
  }

  :host(:state(current)),
  :host(:state(disabled):state(current)) {
    background-color: var(--wa-form-control-activated-color);
    color: var(--current-text-color);
    opacity: 1;
  }

  :host(:state(disabled)) {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .label {
    flex: 1 1 auto;
    display: inline-block;
  }

  .check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--wa-font-size-smaller);
    visibility: hidden;
    width: 2em;
  }

  :host(:state(selected)) .check {
    visibility: visible;
  }

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .start::slotted(*) {
    margin-inline-end: 0.5em;
  }

  .end::slotted(*) {
    margin-inline-start: 0.5em;
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;function Ve(s,t=0){if(!s||!globalThis.Node)return"";if(typeof s[Symbol.iterator]=="function")return(Array.isArray(s)?s:[...s]).map(n=>Ve(n,--t)).join("");let e=s;if(e.nodeType===Node.TEXT_NODE)return e.textContent??"";if(e.nodeType===Node.ELEMENT_NODE){let i=e;if(i.hasAttribute("slot")||i.matches("style, script"))return"";if(i instanceof HTMLSlotElement){let n=i.assignedNodes({flatten:!0});if(n.length>0)return Ve(n,--t)}return t>-1?Ve(i,--t):i.textContent??""}return e.hasChildNodes()?Ve(e.childNodes,--t):""}var ut=class extends H{constructor(){super(...arguments),this.localize=new rt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=s=>{s.type==="mouseenter"?this.customStates.set("hover",!0):s.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(s){let t=this._label;this._label=s||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let s=this.closest("wa-select, wa-combobox");s&&customElements.whenDefined(s.localName).then(()=>s.handleDefaultSlotChange?.())}willUpdate(s){s.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(s)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let s=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",s)}}updated(s){s.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),s.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),s.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),s.has("current")&&this.customStates.set("current",this.current),super.updated(s)}async firstUpdated(s){if(super.firstUpdated(s),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let s=this.cachedDefaultLabel;this.cachedDefaultLabel=Ve(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==s;return!this._label&&t&&this.requestUpdate("label",s),t}render(){let s=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),I):F`
      ${s?F`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:F`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};ut.css=$r;p([J(".label")],ut.prototype,"defaultSlot",2);p([ht()],ut.prototype,"current",2);p([b({reflect:!0})],ut.prototype,"value",2);p([b({type:Boolean})],ut.prototype,"disabled",2);p([b({type:Boolean,attribute:!1})],ut.prototype,"selected",2);p([b({type:Boolean,attribute:"selected"})],ut.prototype,"defaultSelected",2);p([b()],ut.prototype,"label",1);ut=p([U("wa-option")],ut);var Pr=B`
  :host {
    --tag-max-size: 10ch;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
  }

  /* Add ellipses to multi select options */
  :host wa-tag::part(content) {
    display: initial;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: var(--tag-max-size);
  }

  :host .disabled [part~='combobox'] {
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  :host .enabled:is(.open, :focus-within) [part~='combobox'] {
    outline-color: var(--wa-color-focus);
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;

    /* Pass through from select to the popup */
    --show-duration: inherit;
    --hide-duration: inherit;

    &::part(popup) {
      z-index: 900;
    }

    &[data-current-placement^='top']::part(popup) {
      transform-origin: bottom;
    }

    &[data-current-placement^='bottom']::part(popup) {
      transform-origin: top;
    }
  }

  /* Combobox */
  .combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: start;

    min-height: var(--wa-form-control-height);

    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    color: var(--wa-form-control-value-color);
    cursor: pointer;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    overflow: hidden;
    padding: 0 var(--wa-form-control-padding-inline);
    position: relative;
    vertical-align: middle;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Pills */
    :host([pill]) & {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .combobox {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  .display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    line-height: var(--wa-form-control-value-line-height);
    color: var(--wa-form-control-value-color);
    /* The input is readonly, so Chrome would otherwise draw a text caret while it has focus. */
    caret-color: transparent;
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
    }
  }

  /*
   * Tags can be any content, so check for a non-empty container rather than wa-tag. has-selection forces a restyle
   * when the selection changes, since WebKit doesn't re-evaluate :has(:not(:empty)) when tags are cleared.
   */
  .select.multiple.has-selection {
    --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

    & .combobox:has(.tags:not(:empty)) {
      padding-block: var(--_padding-with-tags);
      padding-inline-start: var(--_padding-with-tags);
    }
  }

  /* Visually hide the display input when multiple is enabled */
  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .value-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    padding: 0;
    margin: 0;
  }

  .tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;

    /* Nested inside the box, so a step down from the box's radius */
    & wa-tag:not([pill]) {
      border-radius: var(--wa-border-radius-s);
    }

    .disabled & {
      cursor: not-allowed !important;
    }
  }

  /* Start and End */

  .start,
  .end {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .start::slotted(*) {
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
  }

  /* Clear button */
  [part~='clear-button'] {
    flex: 0 0 auto;
    display: inline-flex;
    align-self: stretch;
    align-items: center;
    justify-content: center;
    inline-size: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    background: none;
    padding: 0;
    transition: color var(--wa-transition-normal);
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half that growth on each side. Keeps the glyph
       on the same trailing axis as the segmented-field pickers' clear buttons. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &:focus {
      outline: none;
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }
  }

  /* Expand icon */
  .expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
    transition: rotate var(--wa-transition-slow) var(--wa-transition-easing);
    rotate: 0deg;
    margin-inline-start: var(--wa-form-control-padding-inline);

    .open & {
      rotate: -180deg;
    }
  }

  /* Listbox */
  .listbox {
    display: block;
    position: relative;
    font: inherit;
    box-shadow: var(--wa-shadow-m);
    background: var(--wa-color-surface-raised);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    padding: 0.25em;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);

    &::slotted(wa-divider) {
      --spacing: 0.5em;
    }
  }

  /* Space options with half the listbox's padding */
  .listbox slot:not([name]) {
    display: flex;
    flex-direction: column;
    gap: 0.125em;
  }

  slot:not([name])::slotted(small) {
    display: block;
    font-size: var(--wa-font-size-smaller);
    font-weight: var(--wa-font-weight-semibold);
    color: var(--wa-color-text-quiet);
    padding-block: 0.5em;
    padding-inline: 2.25em;
  }
`;function fh(s,t){return{top:Math.round(s.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(s.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function qs(s,t,e="vertical",i="smooth"){let n=fh(s,t),o=n.top+t.scrollTop,r=n.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,h=t.scrollTop,c=t.scrollTop+t.offsetHeight;(e==="horizontal"||e==="both")&&(r<a?t.scrollTo({left:r,behavior:i}):r+s.clientWidth>l&&t.scrollTo({left:r-t.offsetWidth+s.clientWidth,behavior:i})),(e==="vertical"||e==="both")&&(o<h?t.scrollTo({top:o,behavior:i}):o+s.clientHeight>c&&t.scrollTo({top:o-t.offsetHeight+s.clientHeight,behavior:i}))}var Fr=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var Or=class extends Event{constructor(s,{cancelable:t=!0}={}){super("wa-hide",{bubbles:!0,cancelable:t,composed:!0}),this.detail=s}};var Br=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Ir=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var Nr=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};var jt=[];function Vr(s){Ai(s),jt.push(s)}function Ai(s){for(let t=jt.length-1;t>=0;t--)if(jt[t]===s){jt.splice(t,1);break}}function qr(s){return jt.length>0&&jt[jt.length-1]===s}var Dr=(s={})=>{let{validationElement:t,validationProperty:e}=s;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),e||(e="value");let i={observedAttributes:["required"],message:t?.validationMessage,checkValidity(n){let o={message:"",isValid:!0,invalidKeys:[]};return(n.required??n.hasAttribute("required"))&&!n[e]&&(o.message=typeof i.message=="function"?i.message(n):i.message||"",o.isValid=!1,o.invalidKeys.push("valueMissing")),o}};return i};var Wr=B`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;async function Hr(s,t){s.getAnimations(),s.classList.add(t),await new Promise(i=>requestAnimationFrame(()=>i()));let e=[];for(let i of s.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&e.push(i.finished);await Promise.allSettled(e),s.classList.remove(t)}var qe=class extends de{constructor(t){if(super(t),this.it=I,t.type!==xi.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===I||t==null)return this._t=void 0,this.it=t;if(t===lt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};qe.directiveName="unsafeHTML",qe.resultType=1;var Ur=Ci(qe);var E=class extends ot{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new ce(this,"hint","label"),this.localize=new rt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.openTransition={open:!1},this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=s=>F`
        <wa-tag
          part="tag"
          exportparts="
            content:tag__content,
            remove-button:tag__remove-button,
            remove-button__base:tag__remove-button__base,
            remove-button__button:tag__remove-button__button
          "
          ?pill=${this.pill}
          size=${this.size}
          with-remove
          data-value=${s.value}
          @wa-remove=${t=>this.handleTagRemove(t,s)}
        >
          ${s.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=s=>{let t=s.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=s=>{let t=s.target,e=t.closest('[part~="clear-button"]')!==null,i=t.closest("wa-button")!==null;if(!this.disabled&&!(e||i)){if(s.key==="Escape"&&this.open&&qr(this)&&(s.preventDefault(),s.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),s.key==="Enter"||s.key===" "&&this.typeToSelectString===""){if(s.preventDefault(),s.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(s.key)){let n=this.getAllOptions(),o=n.indexOf(this.currentOption),r=Math.max(0,o);if(s.preventDefault(),!this.open&&(this.show(),this.currentOption))return;s.key==="ArrowDown"?(r=o+1,r>n.length-1&&(r=0)):s.key==="ArrowUp"?(r=o-1,r<0&&(r=n.length-1)):s.key==="Home"?r=0:s.key==="End"&&(r=n.length-1),this.setCurrentOption(n[r])}if(s.key?.length===1||s.key==="Backspace"){let n=this.getAllOptions();if(s.metaKey||s.ctrlKey||s.altKey)return;if(!this.open){if(s.key==="Backspace")return;this.show()}s.stopPropagation(),s.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),s.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=s.key.toLowerCase();for(let o of n)if(o.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(o);break}}}},this.handleDocumentMouseDown=s=>{let t=s.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let s=[Dr({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...s]}get validationTarget(){return this.valueInput}set defaultValue(s){this._defaultValue=this.convertDefaultValue(s)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(s,t){return s==null&&t==null?!0:s==null||t==null||s.length!==t.length?!1:s.every((e,i)=>e===t[i])}convertDefaultValue(s){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(s)&&(s=s[0]),s}set value(s){let t=this.value;s instanceof FormData&&(s=s.getAll(this.name)),s!=null&&!Array.isArray(s)&&(s=[s]);let e=this._value;this._value=s??null,this.rawValuesEqual(e,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let s=this._value??this.defaultValue??null;s!=null&&(s=Array.isArray(s)?s:[s]),this.optionValues=new Set(this.getAllOptions().filter(e=>!e.disabled).map(e=>e.value));let t=s;return s!=null&&(t=s.filter(e=>this.optionValues.has(e)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Rt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.openTransition.controller?.abort(),this.openTransition={open:!1},this.popup?.popup?.classList.remove("show","hide"),this.listbox&&(this.listbox.hidden=!0),this.popup&&(this.popup.active=!1),Ai(this),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(e=>e.hasAttribute("selected")||e.defaultSelected);if(t.length>0){let e=t.map(i=>i.value);this._defaultValue=this.multiple?e:e[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(s){s.preventDefault()}handleComboboxMouseDown(s){let e=s.composedPath().some(i=>i instanceof Element&&i.tagName.toLowerCase()==="wa-button");this.disabled||e||(s.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(s){s.stopPropagation(),this.handleDocumentKeyDown(s)}handleClearClick(s){s.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Nr),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(s){s.stopPropagation(),s.preventDefault()}handleOptionClick(s){let e=s.target.closest("wa-option");e&&!e.disabled&&!this.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(e):this.setSelectedOptions(e),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let s=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let e=s.filter(i=>t.includes(i.value));this.setSelectedOptions(e)}handleTagRemove(s,t){if(s.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let e=t;if(!e){let i=s.target.closest("wa-tag[data-value]");if(i){let n=i.dataset.value;e=this.selectedOptions.find(o=>o.value===n)}}e&&(this.toggleOptionSelection(e,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(s){this.getAllOptions().forEach(e=>{e.current=!1,e.tabIndex=-1}),s&&(this.currentOption=s,s.current=!0,s.tabIndex=0,s.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&qs(s,this.listbox,"vertical","auto"))}setSelectedOptions(s){let t=this.getAllOptions(),e=Array.isArray(s)?s:[s];t.forEach(i=>{e.includes(i)||(i.selected=!1)}),e.length&&e.forEach(i=>i.selected=!0),this.selectionChanged()}toggleOptionSelection(s,t){t===!0||t===!1?s.selected=t:s.selected=!s.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(r=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return r.hasAttribute("selected")||r.defaultSelected||r.selected||l?.includes(r.value)}return r.selected}),e=new Set(t.map(r=>r.value));for(let r of this.selectionOrder.keys())e.has(r)||this.selectionOrder.delete(r);let n=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let r of t)this.selectionOrder.has(r.value)||this.selectionOrder.set(r.value,n++);this.selectedOptions=t.sort((r,a)=>{let l=this.selectionOrder.get(r.value)??0,h=this.selectionOrder.get(a.value)??0;return l-h});let o=new Set(this.selectedOptions.map(r=>r.value));if(o.size>0||this._value){let r=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...o),this.requestUpdate("value",r)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let r=this.selectedOptions[0];this.displayLabel=r?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((s,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let e=this.getTag(s,t);return e?typeof e=="string"?Ur(e):e:null}else if(t===this.maxOptionsVisible)return F`
          <wa-tag
            part="tag"
            exportparts="
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base,
              remove-button__button:tag__remove-button__button
            "
            ?pill=${this.pill}
            size=${this.size}
            >+${this.selectedOptions.length-t}</wa-tag
          >
        `;return null})}updated(s){super.updated(s),(s.has("value")||s.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1,this.handleOpenChange())}handleValueChange(){let s=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],e=s.filter(i=>t.includes(i.value));this.setSelectedOptions(e),this.updateValidity()}async handleOpenChange(){this.disabled&&this.open&&(this.open=!1);let s=this.open&&!this.disabled;if(!this.isConnected||this.openTransition.open===s)return this.openAnimation;s&&this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=s?new Fr:new Or(void 0,{cancelable:!this.disabled});if(this.dispatchEvent(t),t.defaultPrevented)return this.open=this.openTransition.open,this.openAnimation;if(!this.isConnected||(this.open&&!this.disabled)!==s)return this.openAnimation;this.disabled&&(this.open=!1),this.openTransition.controller?.abort();let e=new AbortController;this.openTransition={open:s,controller:e};let{signal:i}=e,n=()=>!i.aborted&&this.isConnected&&this.open===s;if(s){document.addEventListener("focusin",this.handleDocumentFocusIn,{signal:i}),document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:i}),document.addEventListener("mousedown",this.handleDocumentMouseDown,{signal:i}),Vr(this);let r=this.getRootNode();r!==document&&r.addEventListener("focusin",this.handleDocumentFocusIn,{signal:i}),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{n()&&this.setCurrentOption(this.currentOption)})}else Ai(this);this.popup.popup.classList.remove("show","hide");let o=this.openAnimation;return this.openAnimation=(async()=>{await o,n()&&(await Hr(this.popup.popup,s?"show":"hide"),n()&&(s&&this.currentOption&&qs(this.currentOption,this.listbox,"vertical","auto"),s||(this.listbox.hidden=!0,this.popup.active=!1),this.dispatchEvent(s?new Ir:new Br)))})(),this.openAnimation}async show(){if(this.disabled){this.open=!1;return}if(this.isConnected)return this.open=!0,await this.updateComplete,this.handleOpenChange()}async hide(){if(this.open=!1,!!this.isConnected)return await this.updateComplete,this.openAnimation}focus(s){this.displayInput.focus(s)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let s=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),e=this.label?!0:!!s,i=this.hint?!0:!!t,n=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return F`
      <div
        part="form-control"
        class=${et({"form-control":!0,"form-control-has-label":e})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${et({label:!0,"has-label":e})}
          aria-hidden=${e?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${et({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
              @click=${this.handleComboboxClick}
            >
              <slot part="start" name="start" class="start"></slot>

              <input
                part="display-input"
                class="display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                ?required=${this.required}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-invalid=${!this.validity.valid}
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="hint"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
              />

              <!-- Tags need to wait for first hydration before populating otherwise it will create a hydration mismatch. -->
              ${this.multiple&&this.hasUpdated?F`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

              <input
                class="value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${n?F`
                    <button
                      part="clear-button"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="end" part="end" class="end"></slot>

              <slot name="expand-icon" part="expand-icon" class="expand-icon">
                <wa-icon library="system" name="chevron-down" variant="solid"></wa-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
            >
              <slot @slotchange=${this.handleDefaultSlotChange}></slot>
            </div>
          </wa-popup>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${et({"has-slotted":i})}
          aria-hidden=${i?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};E.css=[Pr,Wr,pt];p([J(".select")],E.prototype,"popup",2);p([J(".combobox")],E.prototype,"combobox",2);p([J(".display-input")],E.prototype,"displayInput",2);p([J(".value-input")],E.prototype,"valueInput",2);p([J(".listbox")],E.prototype,"listbox",2);p([ht()],E.prototype,"displayLabel",2);p([ht()],E.prototype,"currentOption",2);p([ht()],E.prototype,"selectedOptions",2);p([b({reflect:!0})],E.prototype,"name",2);p([b({attribute:!1})],E.prototype,"defaultValue",1);p([b({attribute:"value",reflect:!1})],E.prototype,"value",1);p([b({reflect:!0})],E.prototype,"size",2);p([X("size")],E.prototype,"handleSizeChange",1);p([b()],E.prototype,"placeholder",2);p([b({type:Boolean,reflect:!0})],E.prototype,"multiple",2);p([b({attribute:"max-options-visible",type:Number})],E.prototype,"maxOptionsVisible",2);p([b({type:Boolean})],E.prototype,"disabled",2);p([b({attribute:"with-clear",type:Boolean})],E.prototype,"withClear",2);p([b({type:Boolean,reflect:!0})],E.prototype,"open",2);p([b({reflect:!0})],E.prototype,"appearance",2);p([b({type:Boolean,reflect:!0})],E.prototype,"pill",2);p([b()],E.prototype,"label",2);p([b({reflect:!0})],E.prototype,"placement",2);p([b({attribute:"hint"})],E.prototype,"hint",2);p([b({attribute:"with-label",type:Boolean})],E.prototype,"withLabel",2);p([b({attribute:"with-hint",type:Boolean})],E.prototype,"withHint",2);p([b({type:Boolean,reflect:!0})],E.prototype,"required",2);p([b({attribute:!1})],E.prototype,"getTag",2);p([X("disabled",{waitUntilFirstUpdate:!0})],E.prototype,"handleDisabledChange",1);p([X("value",{waitUntilFirstUpdate:!0})],E.prototype,"handleValueChange",1);p([X("open",{waitUntilFirstUpdate:!0})],E.prototype,"handleOpenChange",1);E=p([U("wa-select")],E);E.disableWarning?.("change-in-update");var Kr=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};var Qr=B`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`;var _t=class extends H{constructor(){super(...arguments),this.localize=new rt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Rt(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Kr)}render(){return F`
      <slot part="content" class="content"></slot>

      ${this.withRemove?F`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term("remove")}></wa-icon>
            </wa-button>
          `:""}
    `}};_t.css=[Qr,he,pt];p([b({reflect:!0})],_t.prototype,"variant",2);p([b({reflect:!0})],_t.prototype,"appearance",2);p([b({reflect:!0})],_t.prototype,"size",2);p([X("size")],_t.prototype,"handleSizeChange",1);p([b({type:Boolean,reflect:!0})],_t.prototype,"pill",2);p([b({attribute:"with-remove",type:Boolean})],_t.prototype,"withRemove",2);_t=p([U("wa-tag")],_t);var jr=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var Xr=B`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;var gt=Math.min,dt=Math.max,We=Math.round,He=Math.floor,vt=s=>({x:s,y:s}),ph={left:"right",right:"left",bottom:"top",top:"bottom"};function Ds(s,t,e){return dt(s,gt(t,e))}function Xt(s,t){return typeof s=="function"?s(t):s}function Ft(s){return s.split("-")[0]}function Yt(s){return s.split("-")[1]}function Ws(s){return s==="x"?"y":"x"}function Ti(s){return s==="y"?"height":"width"}function wt(s){let t=s[0];return t==="t"||t==="b"?"y":"x"}function Ei(s){return Ws(wt(s))}function Zr(s,t,e){e===void 0&&(e=!1);let i=Yt(s),n=Ei(s),o=Ti(n),r=n==="x"?i===(e?"end":"start")?"right":"left":i==="start"?"bottom":"top";return t.reference[o]>t.floating[o]&&(r=De(r)),[r,De(r)]}function Jr(s){let t=De(s);return[ki(s),t,ki(t)]}function ki(s){return s.includes("start")?s.replace("start","end"):s.replace("end","start")}var Yr=["left","right"],Gr=["right","left"],gh=["top","bottom"],vh=["bottom","top"];function wh(s,t,e){switch(s){case"top":case"bottom":return e?t?Gr:Yr:t?Yr:Gr;case"left":case"right":return t?gh:vh;default:return[]}}function ta(s,t,e,i){let n=Yt(s),o=wh(Ft(s),e==="start",i);return n&&(o=o.map(r=>r+"-"+n),t&&(o=o.concat(o.map(ki)))),o}function De(s){let t=Ft(s);return ph[t]+s.slice(t.length)}function bh(s){var t,e,i,n;return{top:(t=s.top)!=null?t:0,right:(e=s.right)!=null?e:0,bottom:(i=s.bottom)!=null?i:0,left:(n=s.left)!=null?n:0}}function Hs(s){return typeof s!="number"?bh(s):{top:s,right:s,bottom:s,left:s}}function Gt(s){let{x:t,y:e,width:i,height:n}=s;return{width:i,height:n,top:e,left:t,right:t+i,bottom:e+n,x:t,y:e}}function ea(s,t,e){let{reference:i,floating:n}=s,o=wt(t),r=Ei(t),a=Ti(r),l=Ft(t),h=o==="y",c=i.x+i.width/2-n.width/2,u=i.y+i.height/2-n.height/2,d=i[a]/2-n[a]/2,m;switch(l){case"top":m={x:c,y:i.y-n.height};break;case"bottom":m={x:c,y:i.y+i.height};break;case"right":m={x:i.x+i.width,y:u};break;case"left":m={x:i.x-n.width,y:u};break;default:m={x:i.x,y:i.y}}let f=Yt(t);return f&&(m[r]+=d*(f==="end"?1:-1)*(e&&h?-1:1)),m}async function ia(s,t){var e;t===void 0&&(t={});let{x:i,y:n,platform:o,rects:r,elements:a,strategy:l}=s,{boundary:h="clippingAncestors",rootBoundary:c="viewport",elementContext:u="floating",altBoundary:d=!1,padding:m=0}=Xt(t,s),f=Hs(m),x=a[d?u==="floating"?"reference":"floating":u],v=Gt(await o.getClippingRect({element:(e=await(o.isElement==null?void 0:o.isElement(x)))==null||e?x:x.contextElement||await(o.getDocumentElement==null?void 0:o.getDocumentElement(a.floating)),boundary:h,rootBoundary:c,strategy:l})),M=u==="floating"?{x:i,y:n,width:r.floating.width,height:r.floating.height}:r.reference,C=await(o.getOffsetParent==null?void 0:o.getOffsetParent(a.floating)),y=await(o.isElement==null?void 0:o.isElement(C))&&await(o.getScale==null?void 0:o.getScale(C))||{x:1,y:1},A=Gt(o.convertOffsetParentRelativeRectToViewportRelativeRect?await o.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:M,offsetParent:C,strategy:l}):M);return{top:(v.top-A.top+f.top)/y.y,bottom:(A.bottom-v.bottom+f.bottom)/y.y,left:(v.left-A.left+f.left)/y.x,right:(A.right-v.right+f.right)/y.x}}var yh=50,sa=async(s,t,e)=>{let{placement:i="bottom",strategy:n="absolute",middleware:o=[],platform:r}=e,a=r.detectOverflow?r:{...r,detectOverflow:ia},l=await(r.isRTL==null?void 0:r.isRTL(t)),h=await r.getElementRects({reference:s,floating:t,strategy:n}),{x:c,y:u}=ea(h,i,l),d=i,m=0,f={};for(let g=0;g<o.length;g++){let x=o[g];if(!x)continue;let{name:v,fn:M}=x,{x:C,y,data:A,reset:L}=await M({x:c,y:u,initialPlacement:i,placement:d,strategy:n,middlewareData:f,rects:h,platform:a,elements:{reference:s,floating:t}});c=C??c,u=y??u,f[v]={...f[v],...A},L&&m<yh&&(m++,typeof L=="object"&&(L.placement&&(d=L.placement),L.rects&&(h=L.rects===!0?await r.getElementRects({reference:s,floating:t,strategy:n}):L.rects),{x:c,y:u}=ea(h,d,l)),g=-1)}return{x:c,y:u,placement:d,strategy:n,middlewareData:f}},na=s=>({name:"arrow",options:s,async fn(t){let{x:e,y:i,placement:n,rects:o,platform:r,elements:a,middlewareData:l}=t,{element:h,padding:c=0}=Xt(s,t)||{};if(h==null)return{};let u=Hs(c),d={x:e,y:i},m=Ei(n),f=Ti(m),g=await r.getDimensions(h),x=m==="y",v=x?"top":"left",M=x?"bottom":"right",C=x?"clientHeight":"clientWidth",y=o.reference[f]+o.reference[m]-d[m]-o.floating[f],A=d[m]-o.reference[m],L=await(r.getOffsetParent==null?void 0:r.getOffsetParent(h)),k=L?L[C]:0;(!k||!await(r.isElement==null?void 0:r.isElement(L)))&&(k=a.floating[C]||o.floating[f]);let _=y/2-A/2,w=k/2-g[f]/2-1,z=gt(u[v],w),R=gt(u[M],w),P=k-g[f]-R,V=k/2-g[f]/2+_,q=Ds(z,V,P),Q=!l.arrow&&Yt(n)!=null&&V!==q&&o.reference[f]/2-(V<z?z:R)-g[f]/2<0,j=Q?V<z?V-z:V-P:0;return{[m]:d[m]+j,data:{[m]:q,centerOffset:V-q-j,...Q&&{alignmentOffset:j}},reset:Q}}});var oa=function(s){return s===void 0&&(s={}),{name:"flip",options:s,async fn(t){var e,i;let{placement:n,middlewareData:o,rects:r,initialPlacement:a,platform:l,elements:h}=t,{mainAxis:c=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:f="none",flipAlignment:g=!0,...x}=Xt(s,t);if((e=o.arrow)!=null&&e.alignmentOffset)return{};let v=Ft(n),M=wt(a),C=Ft(a)===a,y=await(l.isRTL==null?void 0:l.isRTL(h.floating)),A=d||(C||!g?[De(a)]:Jr(a)),L=f!=="none";!d&&L&&A.push(...ta(a,g,f,y));let k=[a,...A],_=await l.detectOverflow(t,x),w=[],z=((i=o.flip)==null?void 0:i.overflows)||[];if(c&&w.push(_[v]),u){let q=Zr(n,r,y);w.push(_[q[0]],_[q[1]])}if(z=[...z,{placement:n,overflows:w}],!w.every(q=>q<=0)){var R,P;let q=(((R=o.flip)==null?void 0:R.index)||0)+1,Q=k[q];if(Q&&(!(u==="alignment"?M!==wt(Q):!1)||z.every(W=>wt(W.placement)===M?W.overflows[0]>0:!0)))return{data:{index:q,overflows:z},reset:{placement:Q}};let j=(P=z.filter(D=>D.overflows[0]<=0).sort((D,W)=>D.overflows[1]-W.overflows[1])[0])==null?void 0:P.placement;if(!j)switch(m){case"bestFit":{var V;let D=(V=z.filter(W=>{if(L){let nt=wt(W.placement);return nt===M||nt==="y"}return!0}).map(W=>[W.placement,W.overflows.filter(nt=>nt>0).reduce((nt,Te)=>nt+Te,0)]).sort((W,nt)=>W[1]-nt[1])[0])==null?void 0:V[0];D&&(j=D);break}case"initialPlacement":j=a;break}if(n!==j)return{reset:{placement:j}}}return{}}}};var xh=new Set(["left","top"]);async function Ch(s,t){let{placement:e,platform:i,elements:n}=s,o=await(i.isRTL==null?void 0:i.isRTL(n.floating)),r=Ft(e),a=Yt(e),l=wt(e)==="y",h=xh.has(r)?-1:1,c=o&&l?-1:1,u=Xt(t,s),{mainAxis:d,crossAxis:m,alignmentAxis:f}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof f=="number"&&(m=a==="end"?f*-1:f),l?{x:m*c,y:d*h}:{x:d*h,y:m*c}}var ra=function(s){return s===void 0&&(s=0),{name:"offset",options:s,async fn(t){var e,i;let{x:n,y:o,placement:r,middlewareData:a}=t,l=await Ch(t,s);return r===((e=a.offset)==null?void 0:e.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{}:{x:n+l.x,y:o+l.y,data:{...l,placement:r}}}}},aa=function(s){return s===void 0&&(s={}),{name:"shift",options:s,async fn(t){let{x:e,y:i,placement:n,platform:o}=t,{mainAxis:r=!0,crossAxis:a=!1,limiter:l={fn:M=>{let{x:C,y}=M;return{x:C,y}}},...h}=Xt(s,t),c={x:e,y:i},u=await o.detectOverflow(t,h),d=wt(n),m=Ws(d),f=c[m],g=c[d],x=(M,C)=>Ds(C+u[M==="y"?"top":"left"],C,C-u[M==="y"?"bottom":"right"]);r&&(f=x(m,f)),a&&(g=x(d,g));let v=l.fn({...t,[m]:f,[d]:g});return{...v,data:{x:v.x-e,y:v.y-i,enabled:{[m]:r,[d]:a}}}}}};var la=function(s){return s===void 0&&(s={}),{name:"size",options:s,async fn(t){let{placement:e,rects:i,platform:n,elements:o}=t,{apply:r=()=>{},...a}=Xt(s,t),l=await n.detectOverflow(t,a),h=Ft(e),c=Yt(e),u=wt(e)==="y",{width:d,height:m}=i.floating,f,g;h==="top"||h==="bottom"?(f=h,g=c===(await(n.isRTL==null?void 0:n.isRTL(o.floating))?"start":"end")?"left":"right"):(g=h,f=c==="end"?"top":"bottom");let x=m-l.top-l.bottom,v=d-l.left-l.right,M=gt(m-l[f],x),C=gt(d-l[g],v),y=t.middlewareData.shift,A=!y,L=M,k=C;y!=null&&y.enabled.x&&(k=v),y!=null&&y.enabled.y&&(L=x),A&&!c&&(u?k=d-2*dt(l.left,l.right):L=m-2*dt(l.top,l.bottom)),await r({...t,availableWidth:k,availableHeight:L});let _=await n.getDimensions(o.floating);return d!==_.width||m!==_.height?{reset:{rects:!0}}:{}}}};function Ri(){return typeof window<"u"}function Jt(s){return ca(s)?(s.nodeName||"").toLowerCase():"#document"}function Z(s){var t;return(s==null||(t=s.ownerDocument)==null?void 0:t.defaultView)||window}function bt(s){var t;return(t=(ca(s)?s.ownerDocument:s.document)||window.document)==null?void 0:t.documentElement}function ca(s){return Ri()?s instanceof Node||s instanceof Z(s).Node:!1}function mt(s){return Ri()?s instanceof Element||s instanceof Z(s).Element:!1}function zt(s){return Ri()?s instanceof HTMLElement||s instanceof Z(s).HTMLElement:!1}function ha(s){return!Ri()||typeof ShadowRoot>"u"?!1:s instanceof ShadowRoot||s instanceof Z(s).ShadowRoot}function Ue(s){let{overflow:t,overflowX:e,overflowY:i,display:n}=ft(s);return/auto|scroll|overlay|hidden|clip/.test(t+i+e)&&n!=="inline"&&n!=="contents"}function ua(s){return/^(table|td|th)$/.test(Jt(s))}function Ke(s){try{if(s.matches(":popover-open"))return!0}catch{}try{return s.matches(":modal")}catch{return!1}}var Mh=/transform|translate|scale|rotate|perspective|filter/,Sh=/paint|layout|strict|content/,Zt=s=>!!s&&s!=="none",Us;function me(s){let t=mt(s)?ft(s):s;return Zt(t.transform)||Zt(t.translate)||Zt(t.scale)||Zt(t.rotate)||Zt(t.perspective)||!$i()&&(Zt(t.backdropFilter)||Zt(t.filter))||Mh.test(t.willChange||"")||Sh.test(t.contain||"")}function da(s){let t=Ot(s);for(;zt(t)&&!fe(t);){if(me(t))return t;if(Ke(t))return null;t=Ot(t)}return null}function $i(){return Us==null&&(Us=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Us}function fe(s){return/^(html|body|#document)$/.test(Jt(s))}function ft(s){return Z(s).getComputedStyle(s)}function Qe(s){return mt(s)?{scrollLeft:s.scrollLeft,scrollTop:s.scrollTop}:{scrollLeft:s.scrollX,scrollTop:s.scrollY}}function Ot(s){if(Jt(s)==="html")return s;let t=s.assignedSlot||s.parentNode||ha(s)&&s.host||bt(s);return ha(t)?t.host:t}function ma(s){let t=Ot(s);return fe(t)?(s.ownerDocument||s).body:zt(t)&&Ue(t)?t:ma(t)}function Lt(s,t,e){var i;t===void 0&&(t=[]),e===void 0&&(e=!0);let n=ma(s),o=n===((i=s.ownerDocument)==null?void 0:i.body),r=Z(n);if(o){let a=Pi(r);return t.concat(r,r.visualViewport||[],Ue(n)?n:[],a&&e?Lt(a):[])}else return t.concat(n,Lt(n,[],e))}function Pi(s){return s.parent&&Object.getPrototypeOf(s.parent)?s.frameElement:null}function ga(s){let t=ft(s),e=parseFloat(t.width)||0,i=parseFloat(t.height)||0,n=zt(s),o=n?s.offsetWidth:e,r=n?s.offsetHeight:i,a=We(e)!==o||We(i)!==r;return a&&(e=o,i=r),{width:e,height:i,$:a}}function Qs(s){return mt(s)?s:s.contextElement}function pe(s){let t=Qs(s);if(!zt(t))return vt(1);let e=t.getBoundingClientRect(),{width:i,height:n,$:o}=ga(t),r=(o?We(e.width):e.width)/i,a=(o?We(e.height):e.height)/n;return(!r||!Number.isFinite(r))&&(r=1),(!a||!Number.isFinite(a))&&(a=1),{x:r,y:a}}var _h=vt(0);function va(s){let t=Z(s);return!$i()||!t.visualViewport?_h:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Lh(s,t,e){return t===void 0&&(t=!1),!!e&&t&&e===Z(s)}function te(s,t,e,i){t===void 0&&(t=!1),e===void 0&&(e=!1);let n=s.getBoundingClientRect(),o=Qs(s),r=vt(1);t&&(i?mt(i)&&(r=pe(i)):r=pe(s));let a=Lh(o,e,i)?va(o):vt(0),l=(n.left+a.x)/r.x,h=(n.top+a.y)/r.y,c=n.width/r.x,u=n.height/r.y;if(o&&i){let d=Z(o),m=mt(i)?Z(i):i,f=d,g=Pi(f);for(;g&&m!==f;){let x=pe(g),v=g.getBoundingClientRect(),M=ft(g),C=v.left+(g.clientLeft+parseFloat(M.paddingLeft))*x.x,y=v.top+(g.clientTop+parseFloat(M.paddingTop))*x.y;l*=x.x,h*=x.y,c*=x.x,u*=x.y,l+=C,h+=y,f=Z(g),g=Pi(f)}}return Gt({width:c,height:u,x:l,y:h})}function Fi(s,t){let e=Qe(s).scrollLeft;return t?t.left+e:te(bt(s)).left+e}function wa(s,t){let e=s.getBoundingClientRect(),i=e.left+t.scrollLeft-Fi(s,e),n=e.top+t.scrollTop;return{x:i,y:n}}function zh(s){let{elements:t,rect:e,offsetParent:i,strategy:n}=s,o=n==="fixed",r=bt(i),a=t?Ke(t.floating):!1;if(i===r||a&&o)return e;let l={scrollLeft:0,scrollTop:0},h=vt(1),c=vt(0),u=zt(i);if((u||!o)&&((Jt(i)!=="body"||Ue(r))&&(l=Qe(i)),u)){let m=te(i);h=pe(i),c.x=m.x+i.clientLeft,c.y=m.y+i.clientTop}let d=r&&!u&&!o?wa(r,l):vt(0);return{width:e.width*h.x,height:e.height*h.y,x:e.x*h.x-l.scrollLeft*h.x+c.x+d.x,y:e.y*h.y-l.scrollTop*h.y+c.y+d.y}}function Ah(s){return s.getClientRects?Array.from(s.getClientRects()):[]}function kh(s){let t=Qe(s),e=s.ownerDocument.body,i=dt(s.scrollWidth,s.clientWidth,e.scrollWidth,e.clientWidth),n=dt(s.scrollHeight,s.clientHeight,e.scrollHeight,e.clientHeight),o=-t.scrollLeft+Fi(s),r=-t.scrollTop;return ft(e).direction==="rtl"&&(o+=dt(s.clientWidth,e.clientWidth)-i),{width:i,height:n,x:o,y:r}}var Th=25;function Eh(s,t,e){e===void 0&&(e="viewport");let i=e==="layoutViewport",n=Z(s),o=bt(s),r=n.visualViewport,a=o.clientWidth,l=o.clientHeight,h=0,c=0;if(r){let d=!$i()||t==="fixed";i?d||(h=-r.offsetLeft,c=-r.offsetTop):(a=r.width,l=r.height,d&&(h=r.offsetLeft,c=r.offsetTop))}if(Fi(o)<=0){let d=o.ownerDocument,m=d.body,f=getComputedStyle(m),g=d.compatMode==="CSS1Compat"&&parseFloat(f.marginLeft)+parseFloat(f.marginRight)||0,x=Math.abs(o.clientWidth-m.clientWidth-g),v=getComputedStyle(o).scrollbarGutter==="stable both-edges"?x/2:x;v<=Th&&(a-=v)}return{width:a,height:l,x:h,y:c}}function Rh(s,t){let e=te(s,!0,t==="fixed"),i=e.top+s.clientTop,n=e.left+s.clientLeft,o=pe(s),r=s.clientWidth*o.x,a=s.clientHeight*o.y,l=n*o.x,h=i*o.y;return{width:r,height:a,x:l,y:h}}function fa(s,t,e){let i;if(t==="viewport"||t==="layoutViewport")i=Eh(s,e,t);else if(t==="document")i=kh(bt(s));else if(mt(t))i=Rh(t,e);else{let n=va(s);i={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return Gt(i)}function $h(s,t){let e=t.get(s);if(e)return e;let i=Lt(s,[],!1).filter(a=>mt(a)&&Jt(a)!=="body"),n=null,o=ft(s).position==="fixed",r=o?Ot(s):s;for(;mt(r)&&!fe(r);){let a=ft(r),l=me(r),h=n?n.position:o?"fixed":"";!l&&(h==="fixed"||h==="absolute"&&a.position==="static")?i=i.filter(u=>u!==r):n=a,r=Ot(r)}return t.set(s,i),i}function Ph(s){let{element:t,boundary:e,rootBoundary:i,strategy:n}=s,r=[...e==="clippingAncestors"?Ke(t)?[]:$h(t,this._c):[].concat(e),i],a=fa(t,r[0],n),l=a.top,h=a.right,c=a.bottom,u=a.left;for(let d=1;d<r.length;d++){let m=fa(t,r[d],n);l=dt(m.top,l),h=gt(m.right,h),c=gt(m.bottom,c),u=dt(m.left,u)}return{width:h-u,height:c-l,x:u,y:l}}function Fh(s){let{width:t,height:e}=ga(s);return{width:t,height:e}}function Oh(s,t,e){let i=zt(t),n=bt(t),o=e==="fixed",r=te(s,!0,o,t),a={scrollLeft:0,scrollTop:0},l=vt(0);if((i||!o)&&((Jt(t)!=="body"||Ue(n))&&(a=Qe(t)),i)){let d=te(t,!0,o,t);l.x=d.x+t.clientLeft,l.y=d.y+t.clientTop}!i&&n&&(l.x=Fi(n));let h=n&&!i&&!o?wa(n,a):vt(0),c=r.left+a.scrollLeft-l.x-h.x,u=r.top+a.scrollTop-l.y-h.y;return{x:c,y:u,width:r.width,height:r.height}}function Ks(s){return ft(s).position==="static"}function pa(s,t){if(!zt(s)||ft(s).position==="fixed")return null;if(t)return t(s);let e=s.offsetParent;return bt(s)===e&&(e=e.ownerDocument.body),e}function ba(s,t){let e=Z(s);if(Ke(s))return e;if(!zt(s)){let n=Ot(s);for(;n&&!fe(n);){if(mt(n)&&!Ks(n))return n;n=Ot(n)}return e}let i=pa(s,t);for(;i&&ua(i)&&Ks(i);)i=pa(i,t);return i&&fe(i)&&Ks(i)&&!me(i)?e:i||da(s)||e}var Bh=async function(s){let t=this.getOffsetParent||ba,e=this.getDimensions,i=await e(s.floating);return{reference:Oh(s.reference,await t(s.floating),s.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function Ih(s){return ft(s).direction==="rtl"}var je={convertOffsetParentRelativeRectToViewportRelativeRect:zh,getDocumentElement:bt,getClippingRect:Ph,getOffsetParent:ba,getElementRects:Bh,getClientRects:Ah,getDimensions:Fh,getScale:pe,isElement:mt,isRTL:Ih};function ya(s,t){return s.x===t.x&&s.y===t.y&&s.width===t.width&&s.height===t.height}function Nh(s,t,e){let i=null,n,o=bt(s);function r(){var c;clearTimeout(n),(c=i)==null||c.disconnect(),i=null}function a(c,u){c===void 0&&(c=!1),u===void 0&&(u=1),r();let d=s.getBoundingClientRect(),{left:m,top:f,width:g,height:x}=d;if(c||t(),!g||!x)return;let v=He(f),M=He(o.clientWidth-(m+g)),C=He(o.clientHeight-(f+x)),y=He(m),L={rootMargin:-v+"px "+-M+"px "+-C+"px "+-y+"px",threshold:dt(0,gt(1,u))||1},k=!0;function _(w){let z=w[0].intersectionRatio;if(!ya(d,s.getBoundingClientRect()))return a();if(z!==u){if(!k)return a();z?a(!1,z):n=setTimeout(()=>{a(!1,1e-7)},1e3)}k=!1}try{i=new IntersectionObserver(_,{...L,root:o.ownerDocument})}catch{i=new IntersectionObserver(_,L)}i.observe(s)}let l=Z(s),h=()=>a(e);return l.addEventListener("resize",h),a(!0),()=>{l.removeEventListener("resize",h),r()}}function xa(s,t,e,i){i===void 0&&(i={});let{ancestorScroll:n=!0,ancestorResize:o=!0,elementResize:r=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=i,h=Qs(s),c=n||o?[...h?Lt(h):[],...t?Lt(t):[]]:[];c.forEach(v=>{n&&v.addEventListener("scroll",e),o&&v.addEventListener("resize",e)});let u=h&&a?Nh(h,e,o):null,d=-1,m=null;r&&(m=new ResizeObserver(v=>{let[M]=v;M&&M.target===h&&m&&t&&(m.unobserve(t),cancelAnimationFrame(d),d=requestAnimationFrame(()=>{var C;(C=m)==null||C.observe(t)})),e()}),h&&!l&&m.observe(h),t&&m.observe(t));let f,g=l?te(s):null;l&&x();function x(){let v=te(s);g&&!ya(g,v)&&e(),g=v,f=requestAnimationFrame(x)}return e(),()=>{var v;c.forEach(M=>{n&&M.removeEventListener("scroll",e),o&&M.removeEventListener("resize",e)}),u?.(),(v=m)==null||v.disconnect(),m=null,l&&cancelAnimationFrame(f)}}var Ca=ra;var Ma=aa,Sa=oa,js=la;var _a=na;var La=(s,t,e)=>{let i=new Map,n=e??{},o={...je,...n.platform,_c:i};return sa(s,t,{...n,platform:o})};function za(s){return Vh(s)}function Xs(s){return s.assignedSlot?s.assignedSlot:s.parentNode instanceof ShadowRoot?s.parentNode.host:s.parentNode}function Vh(s){for(let t=s;t;t=Xs(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Xs(s);t;t=Xs(t)){if(!(t instanceof Element))continue;let e=getComputedStyle(t);if(e.display!=="contents"&&(e.position!=="static"||me(e)||t.tagName==="BODY"))return t}return null}function Aa(s){return s!==null&&typeof s=="object"&&"getBoundingClientRect"in s&&("contextElement"in s?s instanceof Element:!0)}var qh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),O=class extends H{constructor(){super(...arguments),this.localize=new rt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let s=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),e=this.placement.includes("top")||this.placement.includes("bottom"),i=0,n=0,o=0,r=0,a=0,l=0,h=0,c=0;e?s.top<t.top?(i=s.left,n=s.bottom,o=s.right,r=s.bottom,a=t.left,l=t.top,h=t.right,c=t.top):(i=t.left,n=t.bottom,o=t.right,r=t.bottom,a=s.left,l=s.top,h=s.right,c=s.top):s.left<t.left?(i=s.right,n=s.top,o=t.left,r=t.top,a=s.right,l=s.bottom,h=t.left,c=t.bottom):(i=t.right,n=t.top,o=s.left,r=s.top,a=t.right,l=t.bottom,h=s.left,c=s.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${n}px`),this.style.setProperty("--hover-bridge-top-right-x",`${o}px`),this.style.setProperty("--hover-bridge-top-right-y",`${r}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${h}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${c}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=qh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(s){super.updated(s),s.has("active")&&(this.active?this.start():this.stop()),s.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let s=this.getRootNode();this.anchorEl=s.getElementById(this.anchor)}else this.anchor instanceof Element||Aa(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let s=xa(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){s();return}this.cleanup=s}async stop(){return new Promise(s=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>s())):s()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let s=[Ca({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?s.push(js({apply:({rects:i})=>{let n=this.sync==="width"||this.sync==="both",o=this.sync==="height"||this.sync==="both";this.popup.style.width=n?`${i.reference.width}px`:"",this.popup.style.height=o?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Aa(this.anchor)&&this.boundary==="scroll"&&(t=Lt(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&s.push(Sa({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&s.push(Ma({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?s.push(js({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:n})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${n}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&s.push(_a({element:this.arrowEl,padding:this.arrowPadding}));let e=this.SUPPORTS_POPOVER?i=>je.getOffsetParent(i,za):je.getOffsetParent;La(this.anchorEl,this.popup,{placement:this.placement,middleware:s,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...je,getOffsetParent:e}}).then(({x:i,y:n,middlewareData:o,placement:r})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[r.split("-")[0]];if(this.setAttribute("data-current-placement",r),Object.assign(this.popup.style,{left:`${i}px`,top:`${n}px`}),this.arrow){let h=o.arrow.x,c=o.arrow.y,u="",d="",m="",f="";if(this.arrowPlacement==="start"){let g=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",d=a?g:"",f=a?"":g}else if(this.arrowPlacement==="end"){let g=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=a?"":g,f=a?g:"",m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(f=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(f=typeof h=="number"?`${h}px`:"",u=typeof c=="number"?`${c}px`:"");Object.assign(this.arrowEl.style,{top:u,right:d,bottom:m,left:f,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new jr)}render(){return F`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${et({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${et({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?F`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};O.css=Xr;p([J(".popup")],O.prototype,"popup",2);p([J(".arrow")],O.prototype,"arrowEl",2);p([b({attribute:!1,type:Boolean})],O.prototype,"SUPPORTS_POPOVER",2);p([b()],O.prototype,"anchor",2);p([b({type:Boolean,reflect:!0})],O.prototype,"active",2);p([b({reflect:!0})],O.prototype,"placement",2);p([b()],O.prototype,"boundary",2);p([b({type:Number})],O.prototype,"distance",2);p([b({type:Number})],O.prototype,"skidding",2);p([b({type:Boolean})],O.prototype,"arrow",2);p([b({attribute:"arrow-placement"})],O.prototype,"arrowPlacement",2);p([b({attribute:"arrow-padding",type:Number})],O.prototype,"arrowPadding",2);p([b({type:Boolean})],O.prototype,"flip",2);p([b({attribute:"flip-fallback-placements",converter:{fromAttribute:s=>s.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:s=>s.join(" ")}})],O.prototype,"flipFallbackPlacements",2);p([b({attribute:"flip-fallback-strategy"})],O.prototype,"flipFallbackStrategy",2);p([b({type:Object})],O.prototype,"flipBoundary",2);p([b({attribute:"flip-padding",type:Number})],O.prototype,"flipPadding",2);p([b({type:Boolean})],O.prototype,"shift",2);p([b({type:Object})],O.prototype,"shiftBoundary",2);p([b({attribute:"shift-padding",type:Number})],O.prototype,"shiftPadding",2);p([b({attribute:"auto-size"})],O.prototype,"autoSize",2);p([b()],O.prototype,"sync",2);p([b({type:Object})],O.prototype,"autoSizeBoundary",2);p([b({attribute:"auto-size-padding",type:Number})],O.prototype,"autoSizePadding",2);p([b({attribute:"hover-bridge",type:Boolean})],O.prototype,"hoverBridge",2);O=p([U("wa-popup")],O);function $(s){var t=s.width,e=s.height;if(t<0)throw new Error("Negative width is not allowed for Size");if(e<0)throw new Error("Negative height is not allowed for Size");return{width:t,height:e}}function yt(s,t){return s.width===t.width&&s.height===t.height}var Dh=(function(){function s(t){var e=this;this._resolutionListener=function(){return e._onResolutionChanged()},this._resolutionMediaQueryList=null,this._observers=[],this._window=t,this._installResolutionListener()}return s.prototype.dispose=function(){this._uninstallResolutionListener(),this._window=null},Object.defineProperty(s.prototype,"value",{get:function(){return this._window.devicePixelRatio},enumerable:!1,configurable:!0}),s.prototype.subscribe=function(t){var e=this,i={next:t};return this._observers.push(i),{unsubscribe:function(){e._observers=e._observers.filter(function(n){return n!==i})}}},s.prototype._installResolutionListener=function(){if(this._resolutionMediaQueryList!==null)throw new Error("Resolution listener is already installed");var t=this._window.devicePixelRatio;this._resolutionMediaQueryList=this._window.matchMedia("all and (resolution: ".concat(t,"dppx)")),this._resolutionMediaQueryList.addListener(this._resolutionListener)},s.prototype._uninstallResolutionListener=function(){this._resolutionMediaQueryList!==null&&(this._resolutionMediaQueryList.removeListener(this._resolutionListener),this._resolutionMediaQueryList=null)},s.prototype._reinstallResolutionListener=function(){this._uninstallResolutionListener(),this._installResolutionListener()},s.prototype._onResolutionChanged=function(){var t=this;this._observers.forEach(function(e){return e.next(t._window.devicePixelRatio)}),this._reinstallResolutionListener()},s})();function ka(s){return new Dh(s)}var Wh=(function(){function s(t,e,i){var n;this._canvasElement=null,this._bitmapSizeChangedListeners=[],this._suggestedBitmapSize=null,this._suggestedBitmapSizeChangedListeners=[],this._devicePixelRatioObservable=null,this._canvasElementResizeObserver=null,this._canvasElement=t,this._canvasElementClientSize=$({width:this._canvasElement.clientWidth,height:this._canvasElement.clientHeight}),this._transformBitmapSize=e??(function(o){return o}),this._allowResizeObserver=(n=i?.allowResizeObserver)!==null&&n!==void 0?n:!0,this._chooseAndInitObserver()}return s.prototype.dispose=function(){var t,e;if(this._canvasElement===null)throw new Error("Object is disposed");(t=this._canvasElementResizeObserver)===null||t===void 0||t.disconnect(),this._canvasElementResizeObserver=null,(e=this._devicePixelRatioObservable)===null||e===void 0||e.dispose(),this._devicePixelRatioObservable=null,this._suggestedBitmapSizeChangedListeners.length=0,this._bitmapSizeChangedListeners.length=0,this._canvasElement=null},Object.defineProperty(s.prototype,"canvasElement",{get:function(){if(this._canvasElement===null)throw new Error("Object is disposed");return this._canvasElement},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"canvasElementClientSize",{get:function(){return this._canvasElementClientSize},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"bitmapSize",{get:function(){return $({width:this.canvasElement.width,height:this.canvasElement.height})},enumerable:!1,configurable:!0}),s.prototype.resizeCanvasElement=function(t){this._canvasElementClientSize=$(t),this.canvasElement.style.width="".concat(this._canvasElementClientSize.width,"px"),this.canvasElement.style.height="".concat(this._canvasElementClientSize.height,"px"),this._invalidateBitmapSize()},s.prototype.subscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners=this._bitmapSizeChangedListeners.filter(function(e){return e!==t})},Object.defineProperty(s.prototype,"suggestedBitmapSize",{get:function(){return this._suggestedBitmapSize},enumerable:!1,configurable:!0}),s.prototype.subscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners=this._suggestedBitmapSizeChangedListeners.filter(function(e){return e!==t})},s.prototype.applySuggestedBitmapSize=function(){if(this._suggestedBitmapSize!==null){var t=this._suggestedBitmapSize;this._suggestedBitmapSize=null,this._resizeBitmap(t),this._emitSuggestedBitmapSizeChanged(t,this._suggestedBitmapSize)}},s.prototype._resizeBitmap=function(t){var e=this.bitmapSize;yt(e,t)||(this.canvasElement.width=t.width,this.canvasElement.height=t.height,this._emitBitmapSizeChanged(e,t))},s.prototype._emitBitmapSizeChanged=function(t,e){var i=this;this._bitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._suggestNewBitmapSize=function(t){var e=this._suggestedBitmapSize,i=$(this._transformBitmapSize(t,this._canvasElementClientSize)),n=yt(this.bitmapSize,i)?null:i;e===null&&n===null||e!==null&&n!==null&&yt(e,n)||(this._suggestedBitmapSize=n,this._emitSuggestedBitmapSizeChanged(e,n))},s.prototype._emitSuggestedBitmapSizeChanged=function(t,e){var i=this;this._suggestedBitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._chooseAndInitObserver=function(){var t=this;if(!this._allowResizeObserver){this._initDevicePixelRatioObservable();return}Hh().then(function(e){return e?t._initResizeObserver():t._initDevicePixelRatioObservable()})},s.prototype._initDevicePixelRatioObservable=function(){var t=this;if(this._canvasElement!==null){var e=Ta(this._canvasElement);if(e===null)throw new Error("No window is associated with the canvas");this._devicePixelRatioObservable=ka(e),this._devicePixelRatioObservable.subscribe(function(){return t._invalidateBitmapSize()}),this._invalidateBitmapSize()}},s.prototype._invalidateBitmapSize=function(){var t,e;if(this._canvasElement!==null){var i=Ta(this._canvasElement);if(i!==null){var n=(e=(t=this._devicePixelRatioObservable)===null||t===void 0?void 0:t.value)!==null&&e!==void 0?e:i.devicePixelRatio,o=this._canvasElement.getClientRects(),r=o[0]!==void 0?Uh(o[0],n):$({width:this._canvasElementClientSize.width*n,height:this._canvasElementClientSize.height*n});this._suggestNewBitmapSize(r)}}},s.prototype._initResizeObserver=function(){var t=this;this._canvasElement!==null&&(this._canvasElementResizeObserver=new ResizeObserver(function(e){var i=e.find(function(r){return r.target===t._canvasElement});if(!(!i||!i.devicePixelContentBoxSize||!i.devicePixelContentBoxSize[0])){var n=i.devicePixelContentBoxSize[0],o=$({width:n.inlineSize,height:n.blockSize});t._suggestNewBitmapSize(o)}}),this._canvasElementResizeObserver.observe(this._canvasElement,{box:"device-pixel-content-box"}))},s})();function Ys(s,t){if(t.type==="device-pixel-content-box")return new Wh(s,t.transform,t.options);throw new Error("Unsupported binding target")}function Ta(s){return s.ownerDocument.defaultView}function Hh(){return new Promise(function(s){var t=new ResizeObserver(function(e){s(e.every(function(i){return"devicePixelContentBoxSize"in i})),t.disconnect()});t.observe(document.body,{box:"device-pixel-content-box"})}).catch(function(){return!1})}function Uh(s,t){return $({width:Math.round(s.left*t+s.width*t)-Math.round(s.left*t),height:Math.round(s.top*t+s.height*t)-Math.round(s.top*t)})}var Ea=(function(){function s(t,e,i){if(e.width===0||e.height===0)throw new TypeError("Rendering target could only be created on a media with positive width and height");if(this._mediaSize=e,i.width===0||i.height===0)throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");this._bitmapSize=i,this._context=t}return s.prototype.useMediaCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),this._context.scale(this._horizontalPixelRatio,this._verticalPixelRatio),t({context:this._context,mediaSize:this._mediaSize})}finally{this._context.restore()}},s.prototype.useBitmapCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),t({context:this._context,mediaSize:this._mediaSize,bitmapSize:this._bitmapSize,horizontalPixelRatio:this._horizontalPixelRatio,verticalPixelRatio:this._verticalPixelRatio})}finally{this._context.restore()}},Object.defineProperty(s.prototype,"_horizontalPixelRatio",{get:function(){return this._bitmapSize.width/this._mediaSize.width},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"_verticalPixelRatio",{get:function(){return this._bitmapSize.height/this._mediaSize.height},enumerable:!1,configurable:!0}),s})();function At(s,t){var e=s.canvasElementClientSize;if(e.width===0||e.height===0)return null;var i=s.bitmapSize;if(i.width===0||i.height===0)return null;var n=s.canvasElement.getContext("2d",t);return n===null?null:new Ea(n,e,i)}var yl={title:"",visible:!0,hitTestTolerance:3,lastValueVisible:!0,priceLineVisible:!0,priceLineSource:0,priceLineWidth:1,priceLineColor:"",priceLineStyle:2,baseLineVisible:!0,baseLineWidth:1,baseLineColor:"#B2B5BE",baseLineStyle:0,priceFormat:{type:"price",precision:2,minMove:.01}},Ra,$a;function se(s,t){let e=(function(i,n){switch(i){case 0:default:return[];case 1:return[n,n];case 2:return[2*n,2*n];case 3:return[6*n,6*n];case 4:return[n,4*n]}})(t,s.lineWidth);return s.setLineDash(e),e}function xl(s,t,e,i){s.beginPath();let n=s.lineWidth%2?.5:0;s.moveTo(e,t+n),s.lineTo(i,t+n),s.stroke()}function Y(s,t){if(!s)throw new Error("Assertion failed"+(t?": "+t:""))}function tt(s){if(s===void 0)throw new Error("Value is undefined");return s}function S(s){if(s===null)throw new Error("Value is null");return s}function It(s){return S(tt(s))}(function(s){s[s.Simple=0]="Simple",s[s.WithSteps=1]="WithSteps",s[s.Curved=2]="Curved"})(Ra||(Ra={})),(function(s){s[s.Solid=0]="Solid",s[s.Dotted=1]="Dotted",s[s.Dashed=2]="Dashed",s[s.LargeDashed=3]="LargeDashed",s[s.SparseDotted=4]="SparseDotted"})($a||($a={}));var N=class{constructor(){this.t=[]}i(t,e,i){let n={h:t,l:e,o:i===!0};this.t.push(n)}_(t){let e=this.t.findIndex(i=>t===i.h);e>-1&&this.t.splice(e,1)}u(t){this.t=this.t.filter(e=>e.l!==t)}p(t,e,i){let n=[...this.t];this.t=this.t.filter(o=>!o.o),n.forEach(o=>o.h(t,e,i))}v(){return this.t.length>0}m(){this.t=[]}};function Pa(s){return typeof s=="object"&&s!==null&&!Array.isArray(s)}function it(s,...t){for(let e of t)for(let i in e){if(e[i]===void 0||!Object.prototype.hasOwnProperty.call(e,i)||["__proto__","constructor","prototype"].includes(i))continue;let n=e[i],o=Object.prototype.hasOwnProperty.call(s,i)?s[i]:void 0;Pa(n)&&Pa(o)?it(o,n):s[i]=n}return s}function xe(s){return typeof s=="number"&&isFinite(s)}function si(s){return typeof s=="number"&&s%1==0}function ai(s){return typeof s=="string"}function Oi(s){return typeof s=="boolean"}function kt(s){let t=s;if(!t||typeof t!="object")return t;let e,i,n;for(i in e=Array.isArray(t)?[]:{},t)Object.prototype.hasOwnProperty.call(t,i)&&(n=t[i],e[i]=n&&typeof n=="object"?kt(n):n);return e}function Fa(s){return s!==null}function Kh(s){return s===null?void 0:s}var Cl="-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif";function Xi(s,t,e){return t===void 0&&(t=Cl),`${e=e!==void 0?`${e} `:""}${s}px ${t}`}var mn=class{constructor(t){this.M={S:1,C:5,P:NaN,k:"",T:"",R:"",D:"",V:0,I:0,B:0,A:0,L:0},this.O=t}N(){let t=this.M,e=this.F(),i=this.W();return t.P===e&&t.T===i||(t.P=e,t.T=i,t.k=Xi(e,i),t.A=2.5/12*e,t.V=t.A,t.I=e/12*t.C,t.B=e/12*t.C,t.L=0),t.R=this.H(),t.D=this.U(),this.M}H(){return this.O.N().layout.textColor}U(){return this.O.$()}F(){return this.O.N().layout.fontSize}W(){return this.O.N().layout.fontFamily}};function Gs(s){return s<0?0:s>255?255:Math.round(s)||0}function Oa(s){return .199*s[0]+.687*s[1]+.114*s[2]}var fn=class{constructor(t,e){this.j=new Map,this.q=t,e&&(this.j=e)}Y(t,e){if(t==="transparent")return t;let i=this.K(t),n=i[3];return`rgba(${i[0]}, ${i[1]}, ${i[2]}, ${e*n})`}Z(t){let e=this.K(t);return{G:`rgb(${e[0]}, ${e[1]}, ${e[2]})`,X:Oa(e)>160?"black":"white"}}J(t){return Oa(this.K(t))}tt(t,e,i){let[n,o,r,a]=this.K(t),[l,h,c,u]=this.K(e),d=[Gs(n+i*(l-n)),Gs(o+i*(h-o)),Gs(r+i*(c-r)),(m=a+i*(u-a),m<=0||m>1?Math.min(Math.max(m,0),1):Math.round(1e4*m)/1e4)];var m;return`rgba(${d[0]}, ${d[1]}, ${d[2]}, ${d[3]})`}K(t){let e=this.j.get(t);if(e)return e;let i=(function(r){let a=document.createElement("div");a.style.display="none",document.body.appendChild(a),a.style.color=r;let l=window.getComputedStyle(a).color;return document.body.removeChild(a),l})(t),n=i.match(/^rgba?\s*\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d+))?\)$/);if(!n){if(this.q.length)for(let r of this.q){let a=r(t);if(a)return this.j.set(t,a),a}throw new Error(`Failed to parse color: ${t}`)}let o=[parseInt(n[1],10),parseInt(n[2],10),parseInt(n[3],10),n[4]?parseFloat(n[4]):1];return this.j.set(t,o),o}},pn=class{constructor(){this.it=[]}nt(t){this.it=t}st(t,e,i){this.it.forEach(n=>{n.st(t,e,i)})}},Nt=class{st(t,e,i){t.useBitmapCoordinateSpace(n=>this.et(n,e,i))}},gn=class extends Nt{constructor(){super(...arguments),this.rt=null}ht(t){this.rt=t}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){if(this.rt===null||this.rt.lt===null)return;let n=this.rt.lt,o=this.rt,r=Math.max(1,Math.floor(e))%2/2,a=l=>{t.beginPath();for(let h=n.to-1;h>=n.from;--h){let c=o.ot[h],u=Math.round(c._t*e)+r,d=c.ut*i,m=l*i+r;t.moveTo(u,d),t.arc(u,d,m,0,2*Math.PI)}t.fill()};o.ct>0&&(t.fillStyle=o.dt,a(o.ft+o.ct)),t.fillStyle=o.vt,a(o.ft)}};function Qh(){return{ot:[{_t:0,ut:0,wt:0,Mt:0}],vt:"",dt:"",ft:0,ct:0,lt:null}}var jh={from:0,to:1},vn=class{constructor(t,e,i){this.gt=new pn,this.bt=[],this.St=[],this.xt=!0,this.O=t,this.Ct=e,this.yt=i,this.gt.nt(this.bt)}Pt(t){this.kt(),this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.gt}kt(){let t=this.yt.Dt();t.length!==this.bt.length&&(this.St=t.map(Qh),this.bt=this.St.map(e=>{let i=new gn;return i.ht(e),i}),this.gt.nt(this.bt))}Rt(){let t=this.Ct.N().mode===2||!this.Ct.Vt(),e=this.yt.It(),i=this.Ct.Bt(),n=this.O.At();this.kt(),e.forEach((o,r)=>{let a=this.St[r],l=o.Et(i),h=o.Lt();!t&&l!==null&&o.Vt()&&h!==null?(a.vt=l.Ot,a.ft=l.ft,a.ct=l.zt,a.ot[0].Mt=l.Mt,a.ot[0].ut=o.Ft().Nt(l.Mt,h.Wt),a.dt=l.Ht??this.O.Ut(a.ot[0].ut/o.Ft().$t()),a.ot[0].wt=i,a.ot[0]._t=n.jt(i),a.lt=jh):a.lt=null})}},wn=class extends Nt{constructor(t){super(),this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;let o=this.qt.Yt.Vt,r=this.qt.Kt.Vt;if(!o&&!r)return;let a=Math.round(this.qt._t*i),l=Math.round(this.qt.ut*n);t.lineCap="butt",o&&a>=0&&(t.lineWidth=Math.floor(this.qt.Yt.ct*i),t.strokeStyle=this.qt.Yt.R,t.fillStyle=this.qt.Yt.R,se(t,this.qt.Yt.Zt),(function(h,c,u,d){h.beginPath();let m=h.lineWidth%2?.5:0;h.moveTo(c+m,u),h.lineTo(c+m,d),h.stroke()})(t,a,0,e.height)),r&&l>=0&&(t.lineWidth=Math.floor(this.qt.Kt.ct*n),t.strokeStyle=this.qt.Kt.R,t.fillStyle=this.qt.Kt.R,se(t,this.qt.Kt.Zt),xl(t,l,0,e.width))}},bn=class{constructor(t,e){this.xt=!0,this.Gt={Yt:{ct:1,Zt:0,R:"",Vt:!1},Kt:{ct:1,Zt:0,R:"",Vt:!1},_t:0,ut:0},this.Xt=new wn(this.Gt),this.Jt=t,this.yt=e}Pt(){this.xt=!0}Tt(t){return this.xt&&(this.Rt(),this.xt=!1),this.Xt}Rt(){let t=this.Jt.Vt(),e=this.yt.Qt().N().crosshair,i=this.Gt;if(e.mode===2)return i.Kt.Vt=!1,void(i.Yt.Vt=!1);i.Kt.Vt=t&&this.Jt.ti(this.yt),i.Yt.Vt=t&&this.Jt.ii(),i.Kt.ct=e.horzLine.width,i.Kt.Zt=e.horzLine.style,i.Kt.R=e.horzLine.color,i.Yt.ct=e.vertLine.width,i.Yt.Zt=e.vertLine.style,i.Yt.R=e.vertLine.color,i._t=this.Jt.ni(),i.ut=this.Jt.si()}};function ps(s,t,e,i,n,o){s.save(),s.globalCompositeOperation="copy",s.fillStyle=o,s.fillRect(t,e,i,n),s.restore()}function Ba(s,t,e,i,n,o){s.beginPath(),s.roundRect?s.roundRect(t,e,i,n,o):(s.lineTo(t+i-o[1],e),o[1]!==0&&s.arcTo(t+i,e,t+i,e+o[1],o[1]),s.lineTo(t+i,e+n-o[2]),o[2]!==0&&s.arcTo(t+i,e+n,t+i-o[2],e+n,o[2]),s.lineTo(t+o[3],e+n),o[3]!==0&&s.arcTo(t,e+n,t,e+n-o[3],o[3]),s.lineTo(t,e+o[0]),o[0]!==0&&s.arcTo(t,e,t+o[0],e,o[0]))}function Ia(s,t,e,i,n,o,r=0,a=[0,0,0,0],l=""){if(s.save(),!r||!l||l===o)return Ba(s,t,e,i,n,a),s.fillStyle=o,s.fill(),void s.restore();let h=r/2;var c;Ba(s,t+h,e+h,i-r,n-r,(c=-h,a.map(u=>u===0?u:u+c))),o!=="transparent"&&(s.fillStyle=o,s.fill()),l!=="transparent"&&(s.lineWidth=r,s.strokeStyle=l,s.closePath(),s.stroke()),s.restore()}function Ml(s,t,e,i,n,o,r){s.save(),s.globalCompositeOperation="copy";let a=s.createLinearGradient(0,0,0,n);a.addColorStop(0,o),a.addColorStop(1,r),s.fillStyle=a,s.fillRect(t,e,i,n),s.restore()}var Yi=class{constructor(t,e){this.ht(t,e)}ht(t,e){this.qt=t,this.ei=e}$t(t,e){return this.qt.Vt?t.P+t.A+t.V:0}st(t,e,i,n){if(!this.qt.Vt||this.qt.ri.length===0)return;let o=this.qt.R,r=this.ei.G,a=t.useBitmapCoordinateSpace(l=>{let h=l.context;h.font=e.k;let c=this.hi(l,e,i,n),u=c.ai;return c.li?Ia(h,u.oi,u._i,u.ui,u.ci,r,u.di,[u.ft,0,0,u.ft],r):Ia(h,u.fi,u._i,u.ui,u.ci,r,u.di,[0,u.ft,u.ft,0],r),this.qt.pi&&(h.fillStyle=o,h.fillRect(u.fi,u.mi,u.wi-u.fi,u.Mi)),this.qt.gi&&(h.fillStyle=e.D,h.fillRect(c.li?u.bi-u.di:0,u._i,u.di,u.Si-u._i)),c});t.useMediaCoordinateSpace(({context:l})=>{let h=a.xi;l.font=e.k,l.textAlign=a.li?"right":"left",l.textBaseline="middle",l.fillStyle=o,l.fillText(this.qt.ri,h.Ci,(h._i+h.Si)/2+h.yi)})}hi(t,e,i,n){let{context:o,bitmapSize:r,mediaSize:a,horizontalPixelRatio:l,verticalPixelRatio:h}=t,c=this.qt.pi||!this.qt.Pi?e.C:0,u=this.qt.ki?e.S:0,d=e.A+this.ei.Ti,m=e.V+this.ei.Ri,f=e.I,g=e.B,x=this.qt.ri,v=e.P,M=i.Di(o,x),C=Math.ceil(i.Vi(o,x)),y=v+d+m,A=e.S+f+g+C+c,L=Math.max(1,Math.floor(h)),k=Math.round(y*h);k%2!=L%2&&(k+=1);let _=u>0?Math.max(1,Math.floor(u*l)):0,w=Math.round(A*l),z=Math.round(c*l),R=this.ei.Ii??this.ei.Bi??this.ei.Ai,P=Math.round(R*h)-Math.floor(.5*h),V=Math.floor(P+L/2-k/2),q=V+k,Q=n==="right",j=Q?a.width-u:u,D=Q?r.width-_:_,W,nt,Te;return Q?(W=D-w,nt=D-z,Te=j-c-f-u):(W=D+w,nt=D+z,Te=j+c+f),{li:Q,ai:{_i:V,mi:P,Si:q,ui:w,ci:k,ft:2*l,di:_,oi:W,fi:D,wi:nt,Mi:L,bi:r.width},xi:{_i:V/h,Si:q/h,Ci:Te,yi:M}}}},Ce=class{constructor(t){this.Ei={Ai:0,G:"#000",Ri:0,Ti:0},this.Li={ri:"",Vt:!1,pi:!0,Pi:!1,Ht:"",R:"#FFF",gi:!1,ki:!1},this.Oi={ri:"",Vt:!1,pi:!1,Pi:!0,Ht:"",R:"#FFF",gi:!0,ki:!0},this.xt=!0,this.zi=new(t||Yi)(this.Li,this.Ei),this.Ni=new(t||Yi)(this.Oi,this.Ei)}ri(){return this.Fi(),this.Li.ri}Ai(){return this.Fi(),this.Ei.Ai}Pt(){this.xt=!0}$t(t,e=!1){return Math.max(this.zi.$t(t,e),this.Ni.$t(t,e))}Wi(){return this.Ei.Ii??null}Hi(){return this.Ei.Ii??this.Ei.Bi??this.Ai()}Ui(t){this.Ei.Bi=t??void 0}$i(){return this.Fi(),this.Li.Vt||this.Oi.Vt}ji(){return this.Fi(),this.Li.Vt}Tt(t){return this.Fi(),this.Li.pi=this.Li.pi&&t.N().ticksVisible,this.Oi.pi=this.Oi.pi&&t.N().ticksVisible,this.zi.ht(this.Li,this.Ei),this.Ni.ht(this.Oi,this.Ei),this.zi}qi(){return this.Fi(),this.zi.ht(this.Li,this.Ei),this.Ni.ht(this.Oi,this.Ei),this.Ni}Fi(){this.xt&&(this.Li.pi=!0,this.Oi.pi=!1,this.Yi(this.Li,this.Oi,this.Ei))}},yn=class extends Ce{constructor(t,e,i){super(),this.Jt=t,this.Ki=e,this.Zi=i}Yi(t,e,i){if(t.Vt=!1,this.Jt.N().mode===2)return;let n=this.Jt.N().horzLine;if(!n.labelVisible)return;let o=this.Ki.Lt();if(!this.Jt.Vt()||this.Ki.Gi()||o===null)return;let r=this.Ki.Xi().Z(n.labelBackgroundColor);i.G=r.G,t.R=r.X;let a=2/12*this.Ki.P();i.Ti=a,i.Ri=a;let l=this.Zi(this.Ki);i.Ai=l.Ai,t.ri=this.Ki.Ji(l.Mt,o),t.Vt=!0}},Xh=/[1-9]/g,Gi=class{constructor(){this.qt=null}ht(t){this.qt=t}st(t,e){if(this.qt===null||this.qt.Vt===!1||this.qt.ri.length===0)return;let i=t.useMediaCoordinateSpace(({context:d})=>(d.font=e.k,Math.round(e.Qi.Vi(d,S(this.qt).ri,Xh))));if(i<=0)return;let n=e.tn,o=i+2*n,r=o/2,a=this.qt.nn,l=this.qt.Ai,h=Math.floor(l-r)+.5;h<0?(l+=Math.abs(0-h),h=Math.floor(l-r)+.5):h+o>a&&(l-=Math.abs(a-(h+o)),h=Math.floor(l-r)+.5);let c=h+o,u=Math.ceil(0+e.S+e.C+e.A+e.P+e.V);t.useBitmapCoordinateSpace(({context:d,horizontalPixelRatio:m,verticalPixelRatio:f})=>{let g=S(this.qt);d.fillStyle=g.G;let x=Math.round(h*m),v=Math.round(0*f),M=Math.round(c*m),C=Math.round(u*f),y=Math.round(2*m);if(d.beginPath(),d.moveTo(x,v),d.lineTo(x,C-y),d.arcTo(x,C,x+y,C,y),d.lineTo(M-y,C),d.arcTo(M,C,M,C-y,y),d.lineTo(M,v),d.fill(),g.pi){let A=Math.round(g.Ai*m),L=v,k=Math.round((L+e.C)*f);d.fillStyle=g.R;let _=Math.max(1,Math.floor(m)),w=Math.floor(.5*m);d.fillRect(A-w,L,_,k-L)}}),t.useMediaCoordinateSpace(({context:d})=>{let m=S(this.qt),f=0+e.S+e.C+e.A+e.P/2;d.font=e.k,d.textAlign="left",d.textBaseline="middle",d.fillStyle=m.R;let g=e.Qi.Di(d,"Apr0");d.translate(h+n,f+g),d.fillText(m.ri,0,0)})}},xn=class{constructor(t,e,i){this.xt=!0,this.Xt=new Gi,this.Gt={Vt:!1,G:"#4c525e",R:"white",ri:"",nn:0,Ai:NaN,pi:!0},this.Ct=t,this.sn=e,this.Zi=i}Pt(){this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.Xt.ht(this.Gt),this.Xt}Rt(){let t=this.Gt;if(t.Vt=!1,this.Ct.N().mode===2)return;let e=this.Ct.N().vertLine;if(!e.labelVisible)return;let i=this.sn.At();if(i.Gi())return;t.nn=i.nn();let n=this.Zi();if(n===null)return;t.Ai=n.Ai;let o=i.en(this.Ct.Bt());t.ri=i.rn(S(o)),t.Vt=!0;let r=this.sn.Xi().Z(e.labelBackgroundColor);t.G=r.G,t.R=r.X,t.pi=i.N().ticksVisible}},Zi=class{constructor(){this.hn=null,this.an=0}ln(){return this.an}_n(t){this.an=t}Ft(){return this.hn}un(t){this.hn=t}cn(t){return[]}dn(){return[]}Vt(){return!0}},Na;(function(s){s[s.Normal=0]="Normal",s[s.Magnet=1]="Magnet",s[s.Hidden=2]="Hidden",s[s.MagnetOHLC=3]="MagnetOHLC"})(Na||(Na={}));var Cn=class extends Zi{constructor(t,e){super(),this.yt=null,this.fn=NaN,this.pn=0,this.vn=!1,this.mn=new Map,this.wn=!1,this.Mn=new WeakMap,this.gn=new WeakMap,this.bn=NaN,this.Sn=NaN,this.xn=NaN,this.Cn=NaN,this.sn=t,this.yn=e,this.Pn=((n,o)=>r=>{let a=o(),l=n();if(r===S(this.yt).kn())return{Mt:l,Ai:a};{let h=S(r.Lt());return{Mt:r.Tn(a,h),Ai:a}}})(()=>this.fn,()=>this.Sn);let i=((n,o)=>()=>{let r=this.sn.At().Rn(n()),a=o();return r&&Number.isFinite(a)?{wt:r,Ai:a}:null})(()=>this.pn,()=>this.ni());this.Dn=new xn(this,t,i)}N(){return this.yn}Vn(t,e){this.xn=t,this.Cn=e}In(){this.xn=NaN,this.Cn=NaN}Bn(){return this.xn}An(){return this.Cn}En(t,e,i){this.wn||(this.wn=!0),this.vn=!0,this.Ln(t,e,i)}Bt(){return this.pn}ni(){return this.bn}si(){return this.Sn}Vt(){return this.vn}On(){this.vn=!1,this.zn(),this.fn=NaN,this.bn=NaN,this.Sn=NaN,this.yt=null,this.In(),this.Nn()}Fn(t){if(!this.yn.doNotSnapToHiddenSeriesIndices)return t;let e=this.sn,i=e.At(),n=null,o=null;for(let h of e.Wn()){let c=h.Un().Hn(t,-1);if(c){if(c.$n===t)return t;(n===null||c.$n>n)&&(n=c.$n)}let u=h.Un().Hn(t,1);if(u){if(u.$n===t)return t;(o===null||u.$n<o)&&(o=u.$n)}}let r=[n,o].filter(Fa);if(r.length===0)return t;let a=i.jt(t),l=r.map(h=>Math.abs(a-i.jt(h)));return r[l.indexOf(Math.min(...l))]}jn(t){let e=this.Mn.get(t);e||(e=new bn(this,t),this.Mn.set(t,e));let i=this.gn.get(t);return i||(i=new vn(this.sn,this,t),this.gn.set(t,i)),[e,i]}ti(t){return t===this.yt&&this.yn.horzLine.visible}ii(){return this.yn.vertLine.visible}qn(t,e){this.vn&&this.yt===t||this.mn.clear();let i=[];return this.yt===t&&i.push(this.Yn(this.mn,e,this.Pn)),i}dn(){return this.vn?[this.Dn]:[]}Kn(){return this.yt}Nn(){this.sn.Zn().forEach(t=>{this.Mn.get(t)?.Pt(),this.gn.get(t)?.Pt()}),this.mn.forEach(t=>t.Pt()),this.Dn.Pt()}Gn(t){return t&&!t.kn().Gi()?t.kn():null}Ln(t,e,i){this.Xn(t,e,i)&&this.Nn()}Xn(t,e,i){let n=this.bn,o=this.Sn,r=this.fn,a=this.pn,l=this.yt,h=this.Gn(i);this.pn=t,this.bn=isNaN(t)?NaN:this.sn.At().jt(t),this.yt=i;let c=h!==null?h.Lt():null;return h!==null&&c!==null?(this.fn=e,this.Sn=h.Nt(e,c)):(this.fn=NaN,this.Sn=NaN),n!==this.bn||o!==this.Sn||a!==this.pn||r!==this.fn||l!==this.yt}zn(){let t=this.sn.Jn().map(i=>i.Un().Qn()).filter(Fa),e=t.length===0?null:Math.max(...t);this.pn=e!==null?e:NaN}Yn(t,e,i){let n=t.get(e);return n===void 0&&(n=new yn(this,e,i),t.set(e,n)),n}};function gs(s){return s==="left"||s==="right"}var G=class s{constructor(t){this.ts=new Map,this.ns=[],this.ss=t}es(t,e){let i=(function(n,o){return n===void 0?o:{rs:Math.max(n.rs,o.rs),hs:n.hs||o.hs}})(this.ts.get(t),e);this.ts.set(t,i)}ls(){return this.ss}_s(t){let e=this.ts.get(t);return e===void 0?{rs:this.ss}:{rs:Math.max(this.ss,e.rs),hs:e.hs}}us(){this.cs(),this.ns=[{ds:0}]}fs(t){this.cs(),this.ns=[{ds:1,Wt:t}]}ps(t){this.vs(),this.ns.push({ds:5,Wt:t})}cs(){this.vs(),this.ns.push({ds:6})}ws(){this.cs(),this.ns=[{ds:4}]}Ms(t){this.cs(),this.ns.push({ds:2,Wt:t})}gs(t){this.cs(),this.ns.push({ds:3,Wt:t})}bs(){return this.ns}Ss(t){for(let e of t.ns)this.xs(e);this.ss=Math.max(this.ss,t.ss),t.ts.forEach((e,i)=>{this.es(i,e)})}static Cs(){return new s(2)}static ys(){return new s(3)}xs(t){switch(t.ds){case 0:this.us();break;case 1:this.fs(t.Wt);break;case 2:this.Ms(t.Wt);break;case 3:this.gs(t.Wt);break;case 4:this.ws();break;case 5:this.ps(t.Wt);break;case 6:this.vs()}}vs(){let t=this.ns.findIndex(e=>e.ds===5);t!==-1&&this.ns.splice(t,1)}},Ji=class{formatTickmarks(t){return t.map(e=>this.format(e))}},Va=".";function Tt(s,t){if(!xe(s))return"n/a";if(!si(t))throw new TypeError("invalid length");if(t<0||t>16)throw new TypeError("invalid length");return t===0?s.toString():("0000000000000000"+s.toString()).slice(-t)}var Me=class extends Ji{constructor(t,e){if(super(),e||(e=1),xe(t)&&si(t)||(t=100),t<0)throw new TypeError("invalid base");this.Ki=t,this.Ps=e,this.ks()}format(t){let e=t<0?"\u2212":"";return t=Math.abs(t),e+this.Ts(t)}ks(){if(this.Rs=0,this.Ki>0&&this.Ps>0){let t=this.Ki;for(;t>1;)t/=10,this.Rs++}}Ts(t){let e=this.Ki/this.Ps,i=Math.floor(t),n="",o=this.Rs!==void 0?this.Rs:NaN;if(e>1){let r=+(Math.round(t*e)-i*e).toFixed(this.Rs);r>=e&&(r-=e,i+=1),n=Va+Tt(+r.toFixed(this.Rs)*this.Ps,o)}else i=Math.round(t*e)/e,o>0&&(n=Va+Tt(0,o));return i.toFixed(0)+n}},ts=class extends Me{constructor(t=100){super(t)}format(t){return`${super.format(t)}%`}},Mn=class extends Ji{constructor(t){super(),this.Ds=t}format(t){let e="";return t<0&&(e="-",t=-t),t<995?e+this.Vs(t):t<999995?e+this.Vs(t/1e3)+"K":t<999999995?(t=1e3*Math.round(t/1e3),e+this.Vs(t/1e6)+"M"):(t=1e6*Math.round(t/1e6),e+this.Vs(t/1e9)+"B")}Vs(t){let e,i=Math.pow(10,this.Ds);return e=(t=Math.round(t*i)/i)>=1e-15&&t<1?t.toFixed(this.Ds).replace(/\.?0+$/,""):String(t),e.replace(/(\.[1-9]*)0+$/,(n,o)=>o)}},Yh=/[2-9]/g,Se=class{constructor(t=50){this.Is=0,this.Bs=1,this.As=1,this.Es={},this.Ls=new Map,this.Os=t}zs(){this.Is=0,this.Ls.clear(),this.Bs=1,this.As=1,this.Es={}}Vi(t,e,i){return this.Ns(t,e,i).width}Di(t,e,i){let n=this.Ns(t,e,i);return((n.actualBoundingBoxAscent||0)-(n.actualBoundingBoxDescent||0))/2}Ns(t,e,i){let n=i||Yh,o=String(e).replace(n,"0");if(this.Ls.has(o))return tt(this.Ls.get(o)).Fs;if(this.Is===this.Os){let a=this.Es[this.As];delete this.Es[this.As],this.Ls.delete(a),this.As++,this.Is--}t.save(),t.textBaseline="middle";let r=t.measureText(o);return t.restore(),r.width===0&&e.length||(this.Ls.set(o,{Fs:r,Ws:this.Bs}),this.Es[this.Bs]=o,this.Is++,this.Bs++),r}},Sn=class{constructor(t){this.Hs=null,this.M=null,this.Us="right",this.$s=t}js(t,e,i){this.Hs=t,this.M=e,this.Us=i}st(t){this.M!==null&&this.Hs!==null&&this.Hs.st(t,this.M,this.$s,this.Us)}},es=class{constructor(t,e,i){this.qs=t,this.$s=new Se(50),this.Ys=e,this.O=i,this.F=-1,this.Xt=new Sn(this.$s)}Tt(){let t=this.O.Ks(this.Ys);if(t===null)return null;let e=t.Zs(this.Ys)?t.Gs():this.Ys.Ft();if(e===null)return null;let i=t.Xs(e);if(i==="overlay")return null;let n=this.O.Js();return n.P!==this.F&&(this.F=n.P,this.$s.zs()),this.Xt.js(this.qs.qi(),n,i),this.Xt}},Gh=7,_n=class extends Nt{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}Qs(t,e){if(!this.qt?.Vt)return null;let{ut:i,ct:n,te:o=Gh,ie:r}=this.qt;return e>=i-n-o&&e<=i+n+o?{ne:this.qt,se:Math.abs(e-i),ee:2,re:"price-line",ie:r}:null}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null||this.qt.Vt===!1)return;let o=Math.round(this.qt.ut*n);o<0||o>e.height||(t.lineCap="butt",t.strokeStyle=this.qt.R,t.lineWidth=Math.floor(this.qt.ct*i),se(t,this.qt.Zt),xl(t,o,0,e.width))}},ni=class{constructor(t){this.he={ut:0,R:"rgba(0, 0, 0, 0)",ct:1,Zt:0,Vt:!1},this.ae=new _n,this.xt=!0,this.le=t,this.oe=t.Qt(),this.ae.ht(this.he)}Pt(){this.xt=!0}Tt(){return this.le.Vt()?(this.xt&&(this._e(),this.xt=!1),this.ae):null}},Ln=class extends ni{constructor(t){super(t)}_e(){this.he.Vt=!1;let t=this.le.Ft(),e=t.ue().ue;if(e!==2&&e!==3)return;let i=this.le.N();if(!i.baseLineVisible||!this.le.Vt())return;let n=this.le.Lt();n!==null&&(this.he.Vt=!0,this.he.ut=t.Nt(n.Wt,n.Wt),this.he.R=i.baseLineColor,this.he.ct=i.baseLineWidth,this.he.Zt=i.baseLineStyle)}},zn=class extends Nt{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}ce(){return this.qt}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){let n=this.qt;if(n===null)return;let o=Math.max(1,Math.floor(e)),r=o%2/2,a=Math.round(n.de.x*e)+r,l=n.de.y*i;t.fillStyle=n.fe,t.beginPath();let h=Math.max(2,1.5*n.pe)*e;t.arc(a,l,h,0,2*Math.PI,!1),t.fill(),t.fillStyle=n.ve,t.beginPath(),t.arc(a,l,n.ft*e,0,2*Math.PI,!1),t.fill(),t.lineWidth=o,t.strokeStyle=n.me,t.beginPath(),t.arc(a,l,n.ft*e+o/2,0,2*Math.PI,!1),t.stroke()}},Zh=[{we:0,Me:.25,ge:4,be:10,Se:.25,xe:0,Ce:.4,ye:.8},{we:.25,Me:.525,ge:10,be:14,Se:0,xe:0,Ce:.8,ye:0},{we:.525,Me:1,ge:14,be:14,Se:0,xe:0,Ce:0,ye:0}],An=class{constructor(t){this.Xt=new zn,this.xt=!0,this.Pe=!0,this.ke=performance.now(),this.Te=this.ke-1,this.Re=t}De(){this.Te=this.ke-1,this.Pt()}Ve(){if(this.Pt(),this.Re.N().lastPriceAnimation===2){let t=performance.now(),e=this.Te-t;if(e>0)return void(e<650&&(this.Te+=2600));this.ke=t,this.Te=t+2600}}Pt(){this.xt=!0}Ie(){this.Pe=!0}Vt(){return this.Re.N().lastPriceAnimation!==0}Be(){switch(this.Re.N().lastPriceAnimation){case 0:return!1;case 1:return!0;case 2:return performance.now()<=this.Te}}Tt(){return this.xt?(this.Rt(),this.xt=!1,this.Pe=!1):this.Pe&&(this.Ae(),this.Pe=!1),this.Xt}Rt(){this.Xt.ht(null);let t=this.Re.Qt().At(),e=t.Ee(),i=this.Re.Lt();if(e===null||i===null)return;let n=this.Re.Le(!0);if(n.Oe||!e.ze(n.$n))return;let o={x:t.jt(n.$n),y:this.Re.Ft().Nt(n.Mt,i.Wt)},r=n.R,a=this.Re.N().lineWidth,l=this.Ne(this.Fe(),r);this.Xt.ht({fe:r,pe:a,ve:l.ve,me:l.me,ft:l.ft,de:o})}Ae(){let t=this.Xt.ce();if(t!==null){let e=this.Ne(this.Fe(),t.fe);t.ve=e.ve,t.me=e.me,t.ft=e.ft}}Fe(){return this.Be()?performance.now()-this.ke:2599}We(t,e,i,n){let o=i+(n-i)*e;return this.Re.Qt().Xi().Y(t,o)}Ne(t,e){let i=t%2600/2600,n;for(let h of Zh)if(i>=h.we&&i<=h.Me){n=h;break}Y(n!==void 0,"Last price animation internal logic error");let o=(i-n.we)/(n.Me-n.we);return{ve:this.We(e,o,n.Se,n.xe),me:this.We(e,o,n.Ce,n.ye),ft:(r=o,a=n.ge,l=n.be,a+(l-a)*r)};var r,a,l}},kn=class extends ni{constructor(t){super(t)}_e(){let t=this.he;t.Vt=!1;let e=this.le.N();if(!e.priceLineVisible||!this.le.Vt())return;let i=this.le.Le(e.priceLineSource===0);i.Oe||(t.Vt=!0,t.ut=i.Ai,t.R=this.le.He(i.R),t.ct=e.priceLineWidth,t.Zt=e.priceLineStyle)}},Tn=class extends Ce{constructor(t){super(),this.Jt=t}Yi(t,e,i){t.Vt=!1,e.Vt=!1;let n=this.Jt;if(!n.Vt())return;let o=n.N(),r=o.lastValueVisible,a=n.Ue()!=="",l=o.seriesLastValueMode===0,h=n.Le(!1);if(h.Oe)return;r&&(t.ri=this.$e(h,r,l),t.Vt=t.ri.length!==0),(a||l)&&(e.ri=this.je(h,r,a,l),e.Vt=e.ri.length>0);let c=n.He(h.R),u=this.Jt.Qt().Xi().Z(c);i.G=u.G,i.Ai=h.Ai,e.Ht=n.Qt().Ut(h.Ai/n.Ft().$t()),t.Ht=c,t.R=u.X,e.R=u.X}je(t,e,i,n){let o="",r=this.Jt.Ue();return i&&r.length!==0&&(o+=`${r} `),e&&n&&(o+=this.Jt.Ft().qe()?t.Ye:t.Ke),o.trim()}$e(t,e,i){return e?i?this.Jt.Ft().qe()?t.Ke:t.Ye:t.ri:""}};function qa(s,t,e,i){let n=Number.isFinite(t),o=Number.isFinite(e);return n&&o?s(t,e):n||o?n?t:e:i}var st=class s{constructor(t,e){this.Ze=t,this.Ge=e}Xe(t){return t!==null&&this.Ze===t.Ze&&this.Ge===t.Ge}Je(){return new s(this.Ze,this.Ge)}Qe(){return this.Ze}tr(){return this.Ge}ir(){return this.Ge-this.Ze}Gi(){return this.Ge===this.Ze||Number.isNaN(this.Ge)||Number.isNaN(this.Ze)}Ss(t){return t===null?this:new s(qa(Math.min,this.Qe(),t.Qe(),-1/0),qa(Math.max,this.tr(),t.tr(),1/0))}nr(t){if(!xe(t)||this.Ge-this.Ze===0)return;let e=.5*(this.Ge+this.Ze),i=this.Ge-e,n=this.Ze-e;i*=t,n*=t,this.Ge=e+i,this.Ze=e+n}sr(t){xe(t)&&(this.Ge+=t,this.Ze+=t)}er(){return{minValue:this.Ze,maxValue:this.Ge}}static rr(t){return t===null?null:new s(t.minValue,t.maxValue)}},is=class s{constructor(t,e){this.hr=t,this.ar=e||null}lr(){return this.hr}_r(){return this.ar}er(){return{priceRange:this.hr===null?null:this.hr.er(),margins:this.ar||void 0}}static rr(t){return t===null?null:new s(st.rr(t.priceRange),t.margins)}},Jh=[2,4,8,16,32,64,128,256,512],tc="Custom series with conflation reducer must have a priceValueBuilder method",En=class extends ni{constructor(t,e){super(t),this.ur=e}_e(){let t=this.he;t.Vt=!1;let e=this.ur.N();if(!this.le.Vt()||!e.lineVisible)return;let i=this.ur.cr();i!==null&&(t.Vt=!0,t.ut=i,t.R=e.color,t.ct=e.lineWidth,t.Zt=e.lineStyle,t.te=e.hitTestTolerance,t.ie=this.ur.N().id)}},Rn=class extends Ce{constructor(t,e){super(),this.Re=t,this.ur=e}Yi(t,e,i){t.Vt=!1,e.Vt=!1;let n=this.ur.N(),o=n.axisLabelVisible,r=n.title!=="",a=this.Re;if(!o||!a.Vt())return;let l=this.ur.cr();if(l===null)return;r&&(e.ri=n.title,e.Vt=!0),e.Ht=a.Qt().Ut(l/a.Ft().$t()),t.ri=this.dr(n.price),t.Vt=!0;let h=this.Re.Qt().Xi().Z(n.axisLabelColor||n.color);i.G=h.G;let c=n.axisLabelTextColor||h.X;t.R=c,e.R=c,i.Ai=l}dr(t){let e=this.Re.Lt();return e===null?"":this.Re.Ft().Ji(t,e.Wt)}},$n=class{constructor(t,e){this.Re=t,this.yn=e,this.pr=new En(t,this),this.qs=new Rn(t,this),this.vr=new es(this.qs,t,t.Qt())}mr(t){it(this.yn,t),this.Pt(),this.Re.Qt().wr()}N(){return this.yn}Mr(){return this.pr}gr(){return this.vr}br(){return this.qs}Pt(){this.pr.Pt(),this.qs.Pt()}cr(){let t=this.Re,e=t.Ft();if(t.Qt().At().Gi()||e.Gi())return null;let i=t.Lt();return i===null?null:e.Nt(this.yn.price,i.Wt)}},Pn=class{constructor(){this.Sr=new WeakMap}Cr(t,e,i){let n=1/e*i;if(t>=n)return 1;let o=n/t,r=Math.pow(2,Math.floor(Math.log2(o)));return Math.min(r,512)}yr(t,e,i,n=!1,o){if(t.length===0||e<=1)return t;let r=this.Pr(e);if(r<=1)return t;let a=this.kr(t),l=a.Tr.get(r);return l!==void 0||(l=this.Rr(t,r,i,n,o,a.Tr),a.Tr.set(r,l)),l}Dr(t,e,i,n,o=!1,r){if(i<1||t.length===0)return t;let a=this.kr(t),l=a.Tr.get(i);if(!l)return this.yr(t,i,n,o,r);let h=this.Vr(t,e,i,l,o,n,r);return a.Tr.set(i,h),h}Pr(t){if(t<=2)return 2;for(let e of Jh)if(t<=e)return e;return 512}Ir(t){if(t.length===0)return 0;let e=t[0],i=t[t.length-1];return 31*t.length+17*e.$n+13*i.$n}Rr(t,e,i,n=!1,o,r=new Map){if(e===2)return this.Br(t,2,i,n,o);let a=e/2,l=r.get(a);return l||(l=this.Rr(t,a,i,n,o,r),r.set(a,l)),this.Ar(l,i,n,o)}Br(t,e,i,n=!1,o){let r=this.Er(t,e,i,n,o);return this.Lr(r,n)}Ar(t,e,i=!1,n){let o=this.Er(t,2,e,i,n);return this.Lr(o,i)}Er(t,e,i,n=!1,o){let r=[];for(let a=0;a<t.length;a+=e)if(t.length-a>=e){let l=this.Or(t[a],t[a+1],i,n,o);l.zr=!1,r.push(l)}else if(r.length===0)r.push(this.Nr(t[a],!0));else{let l=r[r.length-1];r[r.length-1]=this.Fr(l,t[a],i,n,o)}return r}Wr(t,e){return(t??1)+(e??1)}Or(t,e,i,n=!1,o){if(!n||!i||!o){let h=t.Wt[1]>e.Wt[1]?t.Wt[1]:e.Wt[1],c=t.Wt[2]<e.Wt[2]?t.Wt[2]:e.Wt[2];return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:h,Kr:c,Zr:e.Wt[3],Gr:this.Wr(t.Gr,e.Gr),Xr:void 0,zr:!1}}let r=i(this.Jr(t,o),this.Jr(e,o)),a=o(r),l=a.length?a[a.length-1]:0;return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:Math.max(t.Wt[1],l),Kr:Math.min(t.Wt[2],l),Zr:l,Gr:this.Wr(t.Gr,e.Gr),Xr:r,zr:!1}}Fr(t,e,i,n=!1,o){if(!n||!i||!o)return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:t.Yr>e.Wt[1]?t.Yr:e.Wt[1],Kr:t.Kr<e.Wt[2]?t.Kr:e.Wt[2],Zr:e.Wt[3],Gr:t.Gr+(e.Gr??1),Xr:t.Xr,zr:!1};let r=t.Xr,a=this.Jr(e,o),l=r?{data:r,index:t.Hr,originalTime:t.$r,time:t.$r,priceValues:o(r)}:null,h=l?i(l,a):a.data,c=l?o(h):a.priceValues,u=c.length?c[c.length-1]:0;return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:Math.max(t.Yr,u),Kr:Math.min(t.Kr,u),Zr:u,Gr:t.Gr+(e.Gr??1),Xr:h,zr:!1}}Qr(t,e,i,n,o,r,a=!1,l){let h=e===n?o:t[e];if(i-e===1)return this.Nr(h,!0);let c=e+1===n?o:t[e+1],u=this.Or(h,c,r,a,l);for(let d=e+2;d<i;d++){let m=d===n?o:t[d];u=this.Fr(u,m,r,a,l)}return u}Jr(t,e){let i=t.ce??{};return{data:t.ce,index:t.$n,originalTime:t.th,time:t.wt,priceValues:e(i)}}ih(t,e=!1){let i=e===!0,n=!!t.Xr;return{$n:t.Hr,wt:t.$r,th:t.$r,Wt:[i?t.Zr:t.qr,t.Yr,t.Kr,t.Zr],Gr:t.Gr,ce:i?n?t.Xr:{wt:t.$r}:void 0}}Lr(t,e=!1){return t.map(i=>this.ih(i,e))}Vr(t,e,i,n,o=!1,r,a){if(n.length===0)return n;let l=t.length-1,h=Math.floor(l/i)*i;if(Math.min(h+i,t.length)-h<i&&t.length>i){let c=t.slice();return c[c.length-1]=e,this.yr(c,i,r,o,a)}if(Math.floor((l-1)/i)===Math.floor(l/i)||n.length===1){let c=Math.min(h+i,t.length),u=c-h;if(u<=0)return n;let d=u===1?this.Nr(h===l?e:t[h],!0):this.Qr(t,h,c,l,e,r,o,a);return n[n.length-1]=this.ih(d,o),n}{let c=t.slice();return c[c.length-1]=e,this.yr(c,i,r,o,a)}}Nr(t,e=!1){return{Hr:t.$n,Ur:t.$n,$r:t.wt,jr:t.wt,qr:t.Wt[0],Yr:t.Wt[1],Kr:t.Wt[2],Zr:t.Wt[3],Gr:t.Gr??1,Xr:t.ce,zr:e}}kr(t){let e=this.nh(t),i=this.Ir(t);return e.sh!==i&&(e.Tr.clear(),e.sh=i),e}nh(t){let e=this.Sr.get(t);return e===void 0&&(e={sh:this.Ir(t),Tr:new Map},this.Sr.set(t,e)),e}},Fn=class extends Zi{constructor(t){super(),this.sn=t}Qt(){return this.sn}},ec={Bar:(s,t,e,i)=>{let n=t.upColor,o=t.downColor,r=S(s(e,i)),a=It(r.Wt[0])<=It(r.Wt[3]);return{eh:r.R??(a?n:o)}},Candlestick:(s,t,e,i)=>{let n=t.upColor,o=t.downColor,r=t.borderUpColor,a=t.borderDownColor,l=t.wickUpColor,h=t.wickDownColor,c=S(s(e,i)),u=It(c.Wt[0])<=It(c.Wt[3]);return{eh:c.R??(u?n:o),rh:c.Ht??(u?r:a),hh:c.ah??(u?l:h)}},Custom:(s,t,e,i)=>({eh:S(s(e,i)).R??t.color}),Area:(s,t,e,i)=>{let n=S(s(e,i));return{eh:n.vt??t.lineColor,vt:n.vt??t.lineColor,oh:n.oh??t.topColor,_h:n._h??t.bottomColor}},Baseline:(s,t,e,i)=>{let n=S(s(e,i));return{eh:n.Wt[3]>=t.baseValue.price?t.topLineColor:t.bottomLineColor,uh:n.uh??t.topLineColor,dh:n.dh??t.bottomLineColor,fh:n.fh??t.topFillColor1,ph:n.ph??t.topFillColor2,mh:n.mh??t.bottomFillColor1,wh:n.wh??t.bottomFillColor2}},Line:(s,t,e,i)=>{let n=S(s(e,i));return{eh:n.R??t.color,vt:n.R??t.color}},Histogram:(s,t,e,i)=>({eh:S(s(e,i)).R??t.color})},On=class{constructor(t){this.Mh=(e,i)=>i!==void 0?i.Wt:this.Re.Un().gh(e),this.Re=t,this.bh=ec[t.Sh()]}xh(t,e){return this.bh(this.Mh,this.Re.N(),t,e)}};function Sl(s,t,e,i,n=0,o=t.length){let r=o-n;for(;0<r;){let a=r>>1,l=n+a;i(t[l],e)===s?(n=l+1,r-=a+1):r=a}return n}var ne=Sl.bind(null,!0),Lo=Sl.bind(null,!1),Da;(function(s){s[s.NearestLeft=-1]="NearestLeft",s[s.None=0]="None",s[s.NearestRight=1]="NearestRight"})(Da||(Da={}));var Bt=30,Bn=class{constructor(){this.Ch=[],this.yh=new Map,this.Ph=new Map,this.kh=[]}Th(){return this.Rh()>0?this.Ch[this.Ch.length-1]:null}Dh(){return this.Rh()>0?this.Vh(0):null}Qn(){return this.Rh()>0?this.Vh(this.Ch.length-1):null}Rh(){return this.Ch.length}Gi(){return this.Rh()===0}ze(t){return this.Ih(t,0)!==null}gh(t){return this.Hn(t)}Hn(t,e=0){let i=this.Ih(t,e);return i===null?null:{...this.Bh(i),$n:this.Vh(i)}}Ah(){return this.Ch}Eh(t,e,i){if(this.Gi())return null;let n=null;for(let o of i)n=Bi(n,this.Lh(t,e,o));return n}ht(t){this.Ph.clear(),this.yh.clear(),this.Ch=t,this.kh=t.map(e=>e.$n)}Oh(){return this.kh}Vh(t){return this.Ch[t].$n}Bh(t){return this.Ch[t]}Ih(t,e){let i=this.zh(t);if(i===null&&e!==0)switch(e){case-1:return this.Nh(t);case 1:return this.Fh(t);default:throw new TypeError("Unknown search mode")}return i}Nh(t){let e=this.Wh(t);return e>0&&(e-=1),e!==this.Ch.length&&this.Vh(e)<t?e:null}Fh(t){let e=this.Hh(t);return e!==this.Ch.length&&t<this.Vh(e)?e:null}zh(t){let e=this.Wh(t);return e===this.Ch.length||t<this.Ch[e].$n?null:e}Wh(t){return ne(this.Ch,t,(e,i)=>e.$n<i)}Hh(t){return Lo(this.Ch,t,(e,i)=>e.$n>i)}Uh(t,e,i){let n=null;for(let o=t;o<e;o++){let r=this.Ch[o].Wt[i];Number.isNaN(r)||(n===null?n={$h:r,jh:r}:(r<n.$h&&(n.$h=r),r>n.jh&&(n.jh=r)))}return n}Lh(t,e,i){if(this.Gi())return null;let n=null,o=S(this.Dh()),r=S(this.Qn()),a=Math.max(t,o),l=Math.min(e,r),h=Math.ceil(a/Bt)*Bt,c=Math.max(h,Math.floor(l/Bt)*Bt);{let d=this.Wh(a),m=this.Hh(Math.min(l,h,e));n=Bi(n,this.Uh(d,m,i))}let u=this.yh.get(i);u===void 0&&(u=new Map,this.yh.set(i,u));for(let d=Math.max(h+1,a);d<c;d+=Bt){let m=Math.floor(d/Bt),f=u.get(m);if(f===void 0){let g=this.Wh(m*Bt),x=this.Hh((m+1)*Bt-1);f=this.Uh(g,x,i),u.set(m,f)}n=Bi(n,f)}{let d=this.Wh(c),m=this.Hh(l);n=Bi(n,this.Uh(d,m,i))}return n}};function Bi(s,t){return s===null?t:t===null?s:{$h:Math.min(s.$h,t.$h),jh:Math.max(s.jh,t.jh)}}function Zs(){return new Bn}var ss={setLineStyle:se},In=class{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,ss)}Yh(t,e,i){this.qh.drawBackground?.(t,ss)}},Nn=class{constructor(t){this.Ls=null,this.Kh=t}Tt(){let t=this.Kh.renderer();if(t===null)return null;if(this.Ls?.Zh===t)return this.Ls.Gh;let e=new In(t);return this.Ls={Zh:t,Gh:e},e}Xh(){return this.Kh.zOrder?.()??"normal"}},ns=class{constructor(t){this.Jh=null,this.Qh=t}ta(){return this.Qh}Nn(){this.Qh.updateAllViews?.()}ia(){let t=this.Qh.paneViews?.()??[];if(this.Jh?.Zh===t)return this.Jh.Gh;let e=t.map(i=>new Nn(i));return this.Jh={Zh:t,Gh:e},e}Qs(t,e){return this.Qh.hitTest?.(t,e)??null}},ic=class extends ns{cn(){return[]}jn(){return this.na("normal")}sa(){return this.na("top")}ea(){return this.na("bottom")}na(s){return this.ia().filter(t=>t.Xh()===s)}},Vn=class{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,ss)}Yh(t,e,i){this.qh.drawBackground?.(t,ss)}},os=class{constructor(t){this.Ls=null,this.Kh=t}Tt(){let t=this.Kh.renderer();if(t===null)return null;if(this.Ls?.Zh===t)return this.Ls.Gh;let e=new Vn(t);return this.Ls={Zh:t,Gh:e},e}Xh(){return this.Kh.zOrder?.()??"normal"}};function _l(s){return{ri:s.text(),Ai:s.coordinate(),Ii:s.fixedCoordinate?.(),R:s.textColor(),G:s.backColor(),Vt:s.visible?.()??!0,pi:s.tickVisible?.()??!0}}var qn=class{constructor(t,e){this.Xt=new Gi,this.ra=t,this.ha=e}Tt(){return this.Xt.ht({nn:this.ha.nn(),..._l(this.ra)}),this.Xt}},Dn=class extends Ce{constructor(t,e){super(),this.ra=t,this.Ki=e}Yi(t,e,i){let n=_l(this.ra);i.G=n.G,t.R=n.R;let o=2/12*this.Ki.P();i.Ti=o,i.Ri=o,i.Ai=n.Ai,i.Ii=n.Ii,t.ri=n.ri,t.Vt=n.Vt,t.pi=n.pi}},Wn=class extends ns{constructor(t,e){super(t),this.aa=null,this.la=null,this.oa=null,this._a=null,this.Re=e}dn(){let t=this.Qh.timeAxisViews?.()??[];if(this.aa?.Zh===t)return this.aa.Gh;let e=this.Re.Qt().At(),i=t.map(n=>new qn(n,e));return this.aa={Zh:t,Gh:i},i}qn(){let t=this.Qh.priceAxisViews?.()??[];if(this.la?.Zh===t)return this.la.Gh;let e=this.Re.Ft(),i=t.map(n=>new Dn(n,e));return this.la={Zh:t,Gh:i},i}ua(){let t=this.Qh.priceAxisPaneViews?.()??[];if(this.oa?.Zh===t)return this.oa.Gh;let e=t.map(i=>new os(i));return this.oa={Zh:t,Gh:e},e}ca(){let t=this.Qh.timeAxisPaneViews?.()??[];if(this._a?.Zh===t)return this._a.Gh;let e=t.map(i=>new os(i));return this._a={Zh:t,Gh:e},e}da(t,e){return this.Qh.autoscaleInfo?.(t,e)??null}};function Ii(s,t,e,i){s.forEach(n=>{t(n).forEach(o=>{o.Xh()===e&&i.push(o)})})}function Ni(s){return s.ia()}function sc(s){return s.ua()}function nc(s){return s.ca()}var oc=["Area","Line","Baseline"],_e=class extends Fn{constructor(t,e,i,n,o){super(t),this.qt=Zs(),this.pr=new kn(this),this.fa=[],this.pa=new Ln(this),this.va=null,this.ma=null,this.wa=null,this.Ma=[],this.ga=new Pn,this.ba=new Map,this.Sa=null,this.yn=i,this.xa=e;let r=new Tn(this);if(this.mn=[r],this.vr=new es(r,this,t),oc.includes(this.xa)&&(this.va=new An(this)),this.Ca(),this.Kh=n(this,this.Qt(),o),this.xa==="Custom"){let a=this.Kh;a.ya&&this.Pa(a.ya)}}m(){this.wa!==null&&clearTimeout(this.wa)}He(t){return this.yn.priceLineColor||t}Le(t){let e={Oe:!0},i=this.Ft();if(this.Qt().At().Gi()||i.Gi()||this.qt.Gi())return e;let n=this.Qt().At().Ee(),o=this.Lt();if(n===null||o===null)return e;let r,a;if(t){let u=this.qt.Th();if(u===null)return e;r=u,a=u.$n}else{let u=this.qt.Hn(n.bi(),-1);if(u===null||(r=this.qt.gh(u.$n),r===null))return e;a=u.$n}let l=r.Wt[3],h=this.ka().xh(a,{Wt:r}),c=i.Nt(l,o.Wt);return{Oe:!1,Mt:l,ri:i.Ji(l,o.Wt),Ye:i.Ta(l),Ke:i.Ra(l,o.Wt),R:h.eh,Ai:c,$n:a}}ka(){return this.ma!==null||(this.ma=new On(this)),this.ma}N(){return this.yn}mr(t){let e=this.Qt(),{priceScaleId:i,visible:n,priceFormat:o}=t;i!==void 0&&i!==this.yn.priceScaleId&&e.Da(this,i),n!==void 0&&n!==this.yn.visible&&e.Va();let r=t.conflationThresholdFactor!==void 0;it(this.yn,t),Object.prototype.hasOwnProperty.call(t,"autoscaleInfoProvider")&&t.autoscaleInfoProvider===void 0&&(this.yn.autoscaleInfoProvider=void 0),r&&(this.ba.clear(),this.Qt().wr()),o!==void 0&&(this.Ca(),e.Ia()),e.Ba(this),e.Aa(),this.Kh.Pt("options")}ht(t,e){this.qt.ht(t),this.ba.clear();let i=this.Qt().At().N();i.enableConflation&&i.precomputeConflationOnInit&&this.Ea(i.precomputeConflationPriority),this.La(),this.va!==null&&(e&&e.Oa?this.va.Ve():t.length===0&&this.va.De());let n=this.Qt().Ks(this);this.Qt().za(n),this.Qt().Ba(this),this.Qt().Aa(),this.Qt().wr()}La(){this.Kh.Pt("data")}Na(t){let e=new $n(this,t);return this.fa.push(e),this.Qt().Ba(this),e}Fa(t){let e=this.fa.indexOf(t);e!==-1&&this.fa.splice(e,1),this.Qt().Ba(this)}Wa(){return this.fa}Sh(){return this.xa}Lt(){let t=this.Ha();return t===null?null:{Wt:t.Wt[3],Ua:t.wt}}Ha(){let t=this.Qt().At().Ee();if(t===null)return null;let e=t.$a();return this.qt.Hn(e,1)}Un(){return this.qt}Pa(t){this.Sa=t,this.ba.clear()}ja(){return!!this.Qt().At().N().enableConflation&&this.qa()>1}Dr(t){if(!this.ja())return;let e=this.qa();if(!this.ba.has(e))return;let i=this.xa==="Custom",n=i&&this.Sa||void 0,o=i&&this.Kh.Ya?l=>{let h=l,c=this.Kh.Ya(h);return Array.isArray(c)?c:[typeof c=="number"?c:0]}:void 0,r=this.ga.Dr(this.qt.Ah(),t,e,n,i,o),a=Zs();a.ht(r),this.ba.set(e,a)}Ka(){let t=this.Qt().At().N().enableConflation;if(this.xa==="Custom"&&this.Sa===null)return this.qt;if(!t)return this.qt;let e=this.qa(),i=this.ba.get(e);return i||(this.Za(e),this.ba.get(e)??this.qt)}Ga(t){let e=this.qt.gh(t);return e===null?null:this.xa==="Bar"||this.xa==="Candlestick"||this.xa==="Custom"?{qr:e.Wt[0],Yr:e.Wt[1],Kr:e.Wt[2],Zr:e.Wt[3]}:e.Wt[3]}sa(t){let e=[];Ii(this.Ma,Ni,"top",e);let i=this.va;return i!==null&&i.Vt()&&(this.wa===null&&i.Be()&&(this.wa=setTimeout(()=>{this.wa=null,this.Qt().Xa()},0)),i.Ie(),e.unshift(i)),e}jn(){let t=[];this.Ja()||t.push(this.pa),t.push(this.Kh,this.pr);let e=this.fa.map(i=>i.Mr());return t.push(...e),Ii(this.Ma,Ni,"normal",t),t}Qa(){let t=this.Kh.Qa?.()??null;if(t===null)return null;let e=[];this.Ja()||e.push(this.pa),e.push(...t.tl),Ii(this.Ma,Ni,"normal",e);let i=[];i.push(...t.sa,this.pr);let n=this.fa.map(o=>o.Mr());return i.push(...n),{tl:e,sa:i}}ea(){return this.il(Ni,"bottom")}nl(t){return this.il(sc,t)}sl(t){return this.il(nc,t)}el(t,e){return this.Ma.map(i=>i.Qs(t,e)).filter(i=>i!==null)}cn(){return[this.vr,...this.fa.map(t=>t.gr())]}qn(t,e){if(e!==this.hn&&!this.Ja())return[];let i=[...this.mn];for(let n of this.fa)i.push(n.br());return this.Ma.forEach(n=>{i.push(...n.qn())}),i}dn(){let t=[];return this.Ma.forEach(e=>{t.push(...e.dn())}),t}da(t,e){if(this.yn.autoscaleInfoProvider!=null){let i=this.yn.autoscaleInfoProvider(()=>{let n=this.rl(t,e);return n===null?null:n.er()});return is.rr(i)}return this.rl(t,e)}Zh(){let t=this.yn.priceFormat;return t.base??1/t.minMove}hl(){return this.al}Nn(){this.Kh.Pt();for(let t of this.mn)t.Pt();for(let t of this.fa)t.Pt();this.pr.Pt(),this.pa.Pt(),this.va?.Pt(),this.Ma.forEach(t=>t.Nn())}Ft(){return S(super.Ft())}Et(t){if(!((this.xa==="Line"||this.xa==="Area"||this.xa==="Baseline")&&this.yn.crosshairMarkerVisible))return null;let e=this.qt.gh(t);return e===null?null:{Mt:e.Wt[3],ft:this.ll(),Ht:this.ol(),zt:this._l(),Ot:this.ul(t)}}Ue(){return this.yn.title}Vt(){return this.yn.visible}cl(t){this.Ma.push(new Wn(t,this))}dl(t){this.Ma=this.Ma.filter(e=>e.ta()!==t)}fl(){if(this.xa==="Custom")return t=>this.Kh.Ya(t)}pl(){if(this.xa==="Custom")return t=>this.Kh.vl(t)}ml(){return this.qt.Oh()}Ja(){return!gs(this.Ft().wl())}rl(t,e){if(!si(t)||!si(e)||this.qt.Gi())return null;let i=this.xa==="Line"||this.xa==="Area"||this.xa==="Baseline"||this.xa==="Histogram"?[3]:[2,1],n=this.qt.Eh(t,e,i),o=n!==null?new st(n.$h,n.jh):null,r=null;if(this.Sh()==="Histogram"){let a=this.yn.base,l=new st(a,a);o=o!==null?o.Ss(l):l}return this.Ma.forEach(a=>{let l=a.da(t,e);if(l?.priceRange){let h=new st(l.priceRange.minValue,l.priceRange.maxValue);o=o!==null?o.Ss(h):h}l?.margins&&(r=l.margins)}),new is(o,r)}ll(){switch(this.xa){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerRadius}return 0}ol(){switch(this.xa){case"Line":case"Area":case"Baseline":{let t=this.yn.crosshairMarkerBorderColor;if(t.length!==0)return t}}return null}_l(){switch(this.xa){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerBorderWidth}return 0}ul(t){switch(this.xa){case"Line":case"Area":case"Baseline":{let e=this.yn.crosshairMarkerBackgroundColor;if(e.length!==0)return e}}return this.ka().xh(t).eh}Ca(){switch(this.yn.priceFormat.type){case"custom":{let t=this.yn.priceFormat.formatter;this.al={format:t,formatTickmarks:this.yn.priceFormat.tickmarksFormatter??(e=>e.map(t))};break}case"volume":this.al=new Mn(this.yn.priceFormat.precision);break;case"percent":this.al=new ts(Math.pow(10,this.yn.priceFormat.precision));break;default:{let t=Math.pow(10,this.yn.priceFormat.precision);this.al=new Me(t,this.yn.priceFormat.minMove*t)}}this.hn!==null&&this.hn.Ml()}il(t,e){let i=[];return Ii(this.Ma,t,e,i),i}qa(){let{gl:t,bl:e,Sl:i}=this.xl();return this.ga.Cr(t,e,i)}xl(){let t=this.Qt().At(),e=t.gl(),i=window.devicePixelRatio||1,n=t.N().conflationThresholdFactor;return{gl:e,bl:i,Sl:this.yn.conflationThresholdFactor??n??1}}Cl(t){let e=this.qt.Ah(),i;if(this.xa==="Custom"&&this.Sa!==null){let o=this.fl();if(!o)throw new Error(tc);i=this.ga.yr(e,t,this.Sa,!0,r=>o(r))}else i=this.ga.yr(e,t);let n=Zs();return n.ht(i),n}Za(t){let e=this.Cl(t);this.ba.set(t,e)}Ea(t){if(this.xa==="Custom"&&(this.Sa===null||!this.fl()))return;this.ba.clear();let e=this.Qt().At().yl();for(let i of e){let n=()=>{this.Pl(i)},o=typeof window=="object"&&window||typeof self=="object"&&self||void 0;o?.scheduler?.postTask?o.scheduler.postTask(()=>{n()},{priority:t}):Promise.resolve().then(()=>n())}}Pl(t){if(this.ba.has(t)||this.qt.Ah().length===0)return;let e=this.Cl(t);this.ba.set(t,e)}},rc=[3],ac=[0,1,2,3],Hn=class{constructor(t){this.yn=t}kl(t,e,i){let n=t;if(this.yn.mode===0)return n;let o=i.kn(),r=o.Lt();if(r===null)return n;let a=o.Nt(t,r),l=i.Tl().filter(c=>c instanceof _e).reduce((c,u)=>{if(i.Zs(u)||!u.Vt())return c;let d=u.Ft(),m=u.Un();if(d.Gi()||!m.ze(e))return c;let f=m.gh(e);if(f===null)return c;let g=It(u.Lt()),x=this.yn.mode===3?ac:rc;return c.concat(x.map(v=>d.Nt(f.Wt[v],g.Wt)))},[]);if(l.length===0)return n;l.sort((c,u)=>Math.abs(c-a)-Math.abs(u-a));let h=l[0];return n=o.Tn(h,r),n}};function Je(s,t,e){return Math.min(Math.max(s,t),e)}function Vi(s,t,e){return t-s<=e}var Un=class extends Nt{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;let o=Math.max(1,Math.floor(i));t.lineWidth=o,(function(r,a){r.save(),r.lineWidth%2&&r.translate(.5,.5),a(),r.restore()})(t,()=>{let r=S(this.qt);if(r.Rl){t.strokeStyle=r.Dl,se(t,r.Vl),t.beginPath();for(let a of r.Il){let l=Math.round(a.Bl*i);t.moveTo(l,-o),t.lineTo(l,e.height+o)}t.stroke()}if(r.Al){t.strokeStyle=r.El,se(t,r.Ll),t.beginPath();for(let a of r.Ol){let l=Math.round(a.Bl*n);t.moveTo(-o,l),t.lineTo(e.width+o,l)}t.stroke()}})}},Kn=class{constructor(t){this.Xt=new Un,this.xt=!0,this.yt=t}Pt(){this.xt=!0}Tt(){if(this.xt){let t=this.yt.Qt().N().grid,e={Al:t.horzLines.visible,Rl:t.vertLines.visible,El:t.horzLines.color,Dl:t.vertLines.color,Ll:t.horzLines.style,Vl:t.vertLines.style,Ol:this.yt.kn().zl(),Il:(this.yt.Qt().At().zl()||[]).map(i=>({Bl:i.coord}))};this.Xt.ht(e),this.xt=!1}return this.Xt}},Qn=class{constructor(t){this.Kh=new Kn(t)}Mr(){return this.Kh}},Js={Nl:4,Fl:1e-4};function we(s,t){let e=100*(s-t)/t;return t<0?-e:e}function lc(s,t){let e=we(s.Qe(),t),i=we(s.tr(),t);return new st(e,i)}function ti(s,t){let e=100*(s-t)/t+100;return t<0?-e:e}function hc(s,t){let e=ti(s.Qe(),t),i=ti(s.tr(),t);return new st(e,i)}function rs(s,t){let e=Math.abs(s);if(e<1e-15)return 0;let i=Math.log10(e+t.Fl)+t.Nl;return s<0?-i:i}function ei(s,t){let e=Math.abs(s);if(e<1e-15)return 0;let i=Math.pow(10,e-t.Nl)-t.Fl;return s<0?-i:i}function Xe(s,t){if(s===null)return null;let e=rs(s.Qe(),t),i=rs(s.tr(),t);return new st(e,i)}function be(s,t){if(s===null)return null;let e=ei(s.Qe(),t),i=ei(s.tr(),t);return new st(e,i)}function tn(s){if(s===null)return Js;let t=Math.abs(s.tr()-s.Qe());if(t>=1||t<1e-15)return Js;let e=Math.ceil(Math.abs(Math.log10(t))),i=Js.Nl+e;return{Nl:i,Fl:1/Math.pow(10,i)}}var ii=class{constructor(t,e){if(this.Wl=t,this.Hl=e,(function(i){if(i<0)return!1;if(i>1e18)return!0;for(let n=i;n>1;n/=10)if(n%10!=0)return!1;return!0})(this.Wl))this.Ul=[2,2.5,2];else{this.Ul=[];for(let i=this.Wl;i!==1;){if(i%2==0)this.Ul.push(2),i/=2;else{if(i%5!=0)throw new Error("unexpected base");this.Ul.push(2,2.5),i/=5}if(this.Ul.length>100)throw new Error("something wrong with base")}}}$l(t,e,i){let n=this.Wl===0?0:1/this.Wl,o=Math.pow(10,Math.max(0,Math.ceil(Math.log10(t-e)))),r=0,a=this.Hl[0];for(;;){let u=Vi(o,n,1e-14)&&o>n+1e-14,d=Vi(o,i*a,1e-14),m=Vi(o,1,1e-14);if(!(u&&d&&m))break;o/=a,a=this.Hl[++r%this.Hl.length]}if(o<=n+1e-14&&(o=n),o=Math.max(1,o),this.Ul.length>0&&(l=o,h=1,c=1e-14,Math.abs(l-h)<c))for(r=0,a=this.Ul[0];Vi(o,i*a,1e-14)&&o>n+1e-14;)o/=a,a=this.Ul[++r%this.Ul.length];var l,h,c;return o}},as=class{constructor(t,e,i,n){this.jl=[],this.Ki=t,this.Wl=e,this.ql=i,this.Yl=n}$l(t,e){if(t<e)throw new Error("high < low");let i=this.Ki.$t(),n=(t-e)*this.Kl()/i,o=new ii(this.Wl,[2,2.5,2]),r=new ii(this.Wl,[2,2,2.5]),a=new ii(this.Wl,[2.5,2,2]),l=[];return l.push(o.$l(t,e,n),r.$l(t,e,n),a.$l(t,e,n)),(function(h){if(h.length<1)throw Error("array is empty");let c=h[0];for(let u=1;u<h.length;++u)h[u]<c&&(c=h[u]);return c})(l)}Zl(){let t=this.Ki,e=t.Lt();if(e===null)return void(this.jl=[]);let i=t.$t(),n=this.ql(i-1,e),o=this.ql(0,e),r=this.Ki.N().entireTextOnly?this.Gl()/2:0,a=r,l=i-1-r,h=Math.max(n,o),c=Math.min(n,o);if(h===c)return void(this.jl=[]);let u=this.$l(h,c);if(this.Xl(e,u,h,c,a,l),t.Jl()&&this.Ql(u,c,h)){let f=this.Ki.io();this.no(e,u,a,l,f,2*f)}let d=this.jl.map(f=>f.so),m=this.Ki.eo(d);for(let f=0;f<this.jl.length;f++)this.jl[f].ro=m[f]}zl(){return this.jl}Gl(){return this.Ki.P()}Kl(){return Math.ceil(this.Gl()*this.Ki.N().tickMarkDensity)}Xl(t,e,i,n,o,r){let a=this.jl,l=this.Ki,h=i%e;h+=h<0?e:0;let c=i>=n?1:-1,u=null,d=0;for(let m=i-h;m>n;m-=e){let f=this.Yl(m,t,!0);u!==null&&Math.abs(f-u)<this.Kl()||f<o||f>r||(d<a.length?(a[d].Bl=f,a[d].ro=l.ho(m),a[d].so=m):a.push({Bl:f,ro:l.ho(m),so:m}),d++,u=f,l.ao()&&(e=this.$l(m*c,n)))}a.length=d}no(t,e,i,n,o,r){let a=this.jl,l=this.lo(t,i,o,r),h=this.lo(t,n,-r,-o),c=this.Yl(0,t,!0)-this.Yl(e,t,!0);a.length>0&&a[0].Bl-l.Bl<c/2&&a.shift(),a.length>0&&h.Bl-a[a.length-1].Bl<c/2&&a.pop(),a.unshift(l),a.push(h)}lo(t,e,i,n){let o=(i+n)/2,r=this.ql(e+i,t),a=this.ql(e+n,t),l=Math.min(r,a),h=Math.max(r,a),c=Math.max(.1,this.$l(h,l)),u=this.ql(e+o,t),d=u-u%c,m=this.Yl(d,t,!0);return{ro:this.Ki.ho(d),Bl:m,so:d}}Ql(t,e,i){let n=It(this.Ki.lr());return this.Ki.ao()&&(n=be(n,this.Ki.oo())),n.Qe()-e<t&&i-n.tr()<t}};function Ll(s){return s.slice().sort((t,e)=>S(t.ln())-S(e.ln()))}var Wa;(function(s){s[s.Normal=0]="Normal",s[s.Logarithmic=1]="Logarithmic",s[s.Percentage=2]="Percentage",s[s.IndexedTo100=3]="IndexedTo100"})(Wa||(Wa={}));var Ha=new ts,Ua=new Me(100,1);function zl(s){return{visible:!0,autoScale:!0,...kt(s)}}var jn=class{constructor(t,e,i,n,o){this._o=0,this.uo=null,this.hr=null,this.co=null,this.do={fo:!1,po:null},this.vo=!1,this.mo=0,this.wo=0,this.Mo=new N,this.bo=new N,this.So=[],this.xo=null,this.Co=null,this.yo=null,this.Po=null,this.ko=null,this.al=Ua,this.To=tn(null),this.Ro=t,this.yn=e,this.Do=i,this.Vo=n,this.Io=o,this.Bo=new as(this,100,this.Ao.bind(this),this.Eo.bind(this))}wl(){return this.Ro}N(){return this.yn}mr(t){if(it(this.yn,t),this.Ml(),t.mode!==void 0&&this.Lo({ue:t.mode}),t.scaleMargins!==void 0){let e=tt(t.scaleMargins.top),i=tt(t.scaleMargins.bottom);if(e<0||e>1)throw new Error(`Invalid top margin - expect value between 0 and 1, given=${e}`);if(i<0||i>1)throw new Error(`Invalid bottom margin - expect value between 0 and 1, given=${i}`);if(e+i>1)throw new Error(`Invalid margins - sum of margins must be less than 1, given=${e+i}`);this.Oo(),this.yo=null}}zo(){return this.yn.autoScale}No(){return this.vo}ao(){return this.yn.mode===1}qe(){return this.yn.mode===2}Fo(){return this.yn.mode===3}oo(){return this.To}ue(){return{hs:this.yn.autoScale,Wo:this.yn.invertScale,ue:this.yn.mode}}Lo(t){let e=this.ue(),i=null;t.hs!==void 0&&(this.yn.autoScale=t.hs),t.ue!==void 0&&(this.yn.mode=t.ue,t.ue!==2&&t.ue!==3||(this.yn.autoScale=!0),this.do.fo=!1),e.ue===1&&t.ue!==e.ue&&((function(o,r){if(o===null)return!1;let a=ei(o.Qe(),r),l=ei(o.tr(),r);return isFinite(a)&&isFinite(l)})(this.hr,this.To)?(i=be(this.hr,this.To),i!==null&&this.Ho(i)):this.yn.autoScale=!0),t.ue===1&&t.ue!==e.ue&&(i=Xe(this.hr,this.To),i!==null&&this.Ho(i));let n=e.ue!==this.yn.mode;n&&(e.ue===2||this.qe())&&this.Ml(),n&&(e.ue===3||this.Fo())&&this.Ml(),t.Wo!==void 0&&e.Wo!==t.Wo&&(this.yn.invertScale=t.Wo,this.Uo()),this.bo.p(e,this.ue())}$o(){return this.bo}P(){return this.Do.fontSize}$t(){return this._o}jo(t){this._o!==t&&(this._o=t,this.Oo(),this.yo=null)}qo(){if(this.uo)return this.uo;let t=this.$t()-this.Yo()-this.Ko();return this.uo=t,t}lr(){return this.Zo(),this.hr}Ho(t,e){let i=this.hr;(e||i===null&&t!==null||i!==null&&!i.Xe(t))&&(this.yo=null,this.hr=t)}Go(t){this.Ho(t),this.Xo(t!==null)}Gi(){return this.Zo(),this._o===0||!this.hr||this.hr.Gi()}Jo(t){return this.Wo()?t:this.$t()-1-t}Nt(t,e){return this.qe()?t=we(t,e):this.Fo()&&(t=ti(t,e)),this.Eo(t,e)}Qo(t,e,i){this.Zo();let n=this.Ko(),o=S(this.lr()),r=o.Qe(),a=o.tr(),l=this.qo()-1,h=this.Wo(),c=l/(a-r),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,m=this.t_();for(let f=u;f<d;f++){let g=t[f],x=g.Mt;if(isNaN(x))continue;let v=x;m!==null&&(v=m(g.Mt,e));let M=n+c*(v-r),C=h?M:this._o-1-M;g.ut=C}}i_(t,e,i){this.Zo();let n=this.Ko(),o=S(this.lr()),r=o.Qe(),a=o.tr(),l=this.qo()-1,h=this.Wo(),c=l/(a-r),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,m=this.t_();for(let f=u;f<d;f++){let g=t[f],x=g.qr,v=g.Yr,M=g.Kr,C=g.Zr;m!==null&&(x=m(g.qr,e),v=m(g.Yr,e),M=m(g.Kr,e),C=m(g.Zr,e));let y=n+c*(x-r),A=h?y:this._o-1-y;g.n_=A,y=n+c*(v-r),A=h?y:this._o-1-y,g.s_=A,y=n+c*(M-r),A=h?y:this._o-1-y,g.e_=A,y=n+c*(C-r),A=h?y:this._o-1-y,g.r_=A}}Tn(t,e){let i=this.Ao(t,e);return this.h_(i,e)}h_(t,e){let i=t;return this.qe()?i=(function(n,o){return o<0&&(n=-n),n/100*o+o})(i,e):this.Fo()&&(i=(function(n,o){return n-=100,o<0&&(n=-n),n/100*o+o})(i,e)),i}Tl(){return this.So}Dt(){return this.Co||(this.Co=Ll(this.So)),this.Co}a_(t){this.So.indexOf(t)===-1&&(this.So.push(t),this.Ml(),this.l_())}o_(t){let e=this.So.indexOf(t);if(e===-1)throw new Error("source is not attached to scale");this.So.splice(e,1),this.So.length===0&&(this.Lo({hs:!0}),this.Ho(null)),this.Ml(),this.l_()}Lt(){let t=null;for(let e of this.So){let i=e.Lt();i!==null&&(t===null||i.Ua<t.Ua)&&(t=i)}return t===null?null:t.Wt}Wo(){return this.yn.invertScale}zl(){let t=this.Lt()===null;if(this.yo!==null&&(t||this.yo.__===t))return this.yo.zl;this.Bo.Zl();let e=this.Bo.zl();return this.yo={zl:e,__:t},this.Mo.p(),e}u_(){return this.Mo}c_(t){this.qe()||this.Fo()||this.Po===null&&this.co===null&&(this.Gi()||(this.Po=this._o-t,this.co=S(this.lr()).Je()))}d_(t){if(this.qe()||this.Fo()||this.Po===null)return;this.Lo({hs:!1}),(t=this._o-t)<0&&(t=0);let e=(this.Po+.2*(this._o-1))/(t+.2*(this._o-1)),i=S(this.co).Je();e=Math.max(e,.1),i.nr(e),this.Ho(i)}f_(){this.qe()||this.Fo()||(this.Po=null,this.co=null)}p_(t){this.zo()||this.ko===null&&this.co===null&&(this.Gi()||(this.ko=t,this.co=S(this.lr()).Je()))}v_(t){if(this.zo()||this.ko===null)return;let e=S(this.lr()).ir()/(this.qo()-1),i=t-this.ko;this.Wo()&&(i*=-1);let n=i*e,o=S(this.co).Je();o.sr(n),this.Ho(o,!0),this.yo=null}m_(){this.zo()||this.ko!==null&&(this.ko=null,this.co=null)}hl(){return this.al||this.Ml(),this.al}Ji(t,e){switch(this.yn.mode){case 2:return this.w_(we(t,e));case 3:return this.hl().format(ti(t,e));default:return this.dr(t)}}ho(t){switch(this.yn.mode){case 2:return this.w_(t);case 3:return this.hl().format(t);default:return this.dr(t)}}eo(t){switch(this.yn.mode){case 2:return this.M_(t);case 3:return this.hl().formatTickmarks(t);default:return this.g_(t)}}Ta(t){return this.dr(t,S(this.xo).hl())}Ra(t,e){return t=we(t,e),this.w_(t,Ha)}b_(){return this.So}S_(t){this.do={po:t,fo:!1}}Nn(){this.So.forEach(t=>t.Nn())}Jl(){return this.yn.ensureEdgeTickMarksVisible&&this.zo()}io(){return this.P()/2}Ml(){this.yo=null;let t=1/0;this.xo=null;for(let i of this.So)i.ln()<t&&(t=i.ln(),this.xo=i);let e=100;this.xo!==null&&(e=Math.round(this.xo.Zh())),this.al=Ua,this.qe()?(this.al=Ha,e=100):this.Fo()?(this.al=new Me(100,1),e=100):this.xo!==null&&(this.al=this.xo.hl()),this.Bo=new as(this,e,this.Ao.bind(this),this.Eo.bind(this)),this.Bo.Zl()}l_(){this.Co=null}x_(){return this.xo===null||this.qe()||this.Fo()?1:1/this.xo.Zh()}Xi(){return this.Io}Xo(t){this.vo=t}Yo(){return this.Wo()?this.yn.scaleMargins.bottom*this.$t()+this.wo:this.yn.scaleMargins.top*this.$t()+this.mo}Ko(){return this.Wo()?this.yn.scaleMargins.top*this.$t()+this.mo:this.yn.scaleMargins.bottom*this.$t()+this.wo}Zo(){this.do.fo||(this.do.fo=!0,this.C_())}Oo(){this.uo=null}Eo(t,e){if(this.Zo(),this.Gi())return 0;t=this.ao()&&t?rs(t,this.To):t;let i=S(this.lr()),n=this.Ko()+(this.qo()-1)*(t-i.Qe())/i.ir();return this.Jo(n)}Ao(t,e){if(this.Zo(),this.Gi())return 0;let i=this.Jo(t),n=S(this.lr()),o=n.Qe()+n.ir()*((i-this.Ko())/(this.qo()-1));return this.ao()?ei(o,this.To):o}Uo(){this.yo=null,this.Bo.Zl()}C_(){if(this.No()&&!this.zo())return;let t=this.do.po;if(t===null)return;let e=null,i=this.b_(),n=0,o=0;for(let l of i){if(!l.Vt())continue;let h=l.Lt();if(h===null)continue;let c=l.da(t.$a(),t.bi()),u=c&&c.lr();if(u!==null){switch(this.yn.mode){case 1:u=Xe(u,this.To);break;case 2:u=lc(u,h.Wt);break;case 3:u=hc(u,h.Wt)}if(e=e===null?u:e.Ss(S(u)),c!==null){let d=c._r();d!==null&&(n=Math.max(n,d.above),o=Math.max(o,d.below))}}}if(this.Jl()&&(n=Math.max(n,this.io()),o=Math.max(o,this.io())),n===this.mo&&o===this.wo||(this.mo=n,this.wo=o,this.yo=null,this.Oo()),e!==null){if(e.Qe()===e.tr()){this.ao()&&(e=be(e,this.To));let l=this.ao()?1e-8:1e-14,h=Math.max(5*this.x_(),Math.abs(e.Qe())*l);e=new st(e.Qe()-h,e.tr()+h),this.ao()&&(e=Xe(e,this.To))}if(this.ao()){let l=be(e,this.To),h=tn(l);if(r=h,a=this.To,r.Nl!==a.Nl||r.Fl!==a.Fl){let c=this.co!==null?be(this.co,this.To):null;this.To=h,e=Xe(l,h),c!==null&&(this.co=Xe(c,h))}}this.Ho(e)}else this.hr===null&&(this.Ho(new st(-.5,.5)),this.To=tn(null));var r,a}t_(){return this.qe()?we:this.Fo()?ti:this.ao()?t=>rs(t,this.To):null}y_(t,e,i){return e==null?(i===void 0&&(i=this.hl()),i.format(t)):e(t)}P_(t,e,i){return e==null?(i===void 0&&(i=this.hl()),i.formatTickmarks(t)):e(t)}dr(t,e){return this.y_(t,this.Vo.priceFormatter,e)}g_(t,e){let i=this.Vo.priceFormatter;return this.P_(t,this.Vo.tickmarksPriceFormatter??(i?n=>n.map(i):void 0),e)}w_(t,e){return this.y_(t,this.Vo.percentageFormatter,e)}M_(t,e){let i=this.Vo.percentageFormatter;return this.P_(t,this.Vo.tickmarksPercentageFormatter??(i?n=>n.map(i):void 0),e)}};function Ka(s){return s instanceof _e}var oi=class{constructor(t,e){this.So=[],this.k_=new Map,this._o=0,this.T_=0,this.R_=1,this.Co=null,this.D_=null,this.V_=!1,this.vn=!0,this.I_=new N,this.Ma=[],this.ha=t,this.sn=e,this.B_=new Qn(this);let i=e.N();this.A_=this.E_("left",i.leftPriceScale),this.L_=this.E_("right",i.rightPriceScale),this.A_.$o().i(this.O_.bind(this,this.A_),this),this.L_.$o().i(this.O_.bind(this,this.L_),this),this.z_(i)}z_(t){if(t.leftPriceScale&&this.A_.mr(t.leftPriceScale),t.rightPriceScale&&this.L_.mr(t.rightPriceScale),t.localization&&(this.A_.Ml(),this.L_.Ml()),t.overlayPriceScales){let e=Array.from(this.k_.values());for(let i of e){let n=S(i[0].Ft());n.mr(t.overlayPriceScales),t.localization&&n.Ml()}}}N_(t){switch(t){case"left":return this.A_;case"right":return this.L_}return this.k_.has(t)?tt(this.k_.get(t))[0].Ft():null}m(){this.Qt().F_().u(this),this.A_.$o().u(this),this.L_.$o().u(this),this.So.forEach(t=>{t.m&&t.m()}),this.Ma=this.Ma.filter(t=>{let e=t.ta();return e.detached&&e.detached(),!1}),this.I_.p()}W_(){return this.R_}H_(t){this.R_=t}Qt(){return this.sn}nn(){return this.T_}$t(){return this._o}U_(t){this.T_=t,this.j_()}jo(t){this._o=t,this.A_.jo(t),this.L_.jo(t),this.So.forEach(e=>{if(this.Zs(e)){let i=e.Ft();i!==null&&i.jo(t)}}),this.j_()}q_(t){this.V_=t}Y_(){return this.V_}K_(t){this.vn=t}Vt(){return this.vn}Z_(){return this.So.filter(Ka)}Tl(){return this.So}Zs(t){let e=t.Ft();return e===null||this.A_!==e&&this.L_!==e}a_(t,e,i){this.G_(t,e,i?t.ln():this.So.length)}o_(t,e){let i=this.So.indexOf(t);Y(i!==-1,"removeDataSource: invalid data source"),this.So.splice(i,1),e||this.So.forEach((r,a)=>r._n(a));let n=S(t.Ft()).wl();if(this.k_.has(n)){let r=tt(this.k_.get(n)),a=r.indexOf(t);a!==-1&&(r.splice(a,1),r.length===0&&this.k_.delete(n))}let o=t.Ft();o&&o.Tl().indexOf(t)>=0&&(o.o_(t),this.X_(o)),this.J_()}Xs(t){return t===this.A_?"left":t===this.L_?"right":"overlay"}Q_(){return this.A_}tu(){return this.L_}iu(t,e){t.c_(e)}nu(t,e){t.d_(e),this.j_()}su(t){t.f_()}eu(t,e){t.p_(e)}ru(t,e){t.v_(e),this.j_()}hu(t){t.m_()}j_(){this.So.forEach(t=>{t.Nn()})}kn(){let[t,e]=this.au(),i=null;return t.N().visible&&t.Tl().length!==0?i=t:e.N().visible&&e.Tl().length!==0?i=e:this.So.length!==0&&(i=this.So[0].Ft()),i===null&&(i=this.Gs()??t),i}Gs(){let[t,e]=this.au();return t.N().visible?t:e.N().visible?e:null}X_(t){t!==null&&t.zo()&&this.lu(t)}ou(t){let e=this.ha.Ee();t.Lo({hs:!0}),e!==null&&t.S_(e),this.j_()}_u(){this.lu(this.A_),this.lu(this.L_)}uu(){this.X_(this.A_),this.X_(this.L_),this.So.forEach(t=>{this.Zs(t)&&this.X_(t.Ft())}),this.j_(),this.sn.wr()}Dt(){return this.Co===null&&(this.Co=Ll(this.So)),this.Co}cu(){let t=this.Dt(),e=this.sn.fu()?.du,i=this.sn.N().hoveredSeriesOnTop,n=this.D_;if(n!==null&&n.Zh===t&&n.pu===e&&n.vu===i)return n.mu;let o=(function(r,a,l){if(!l)return r;let h=r.indexOf(a);if(h===-1||h===r.length-1)return r;let c=[];for(let u=0;u<r.length;u++)u!==h&&c.push(r[u]);return c.push(r[h]),c})(t,e,i);return this.D_={Zh:t,pu:e,vu:i,mu:o},o}wu(t,e){e=Je(e,0,this.So.length-1);let i=this.So.indexOf(t);Y(i!==-1,"setSeriesOrder: invalid data source"),this.So.splice(i,1),this.So.splice(e,0,t),this.So.forEach((n,o)=>n._n(o)),this.J_();for(let n of[this.A_,this.L_])n.l_(),n.Ml();this.sn.wr()}It(){return this.Dt().filter(Ka)}Mu(){return this.I_}gu(){return this.B_}cl(t){this.Ma.push(new ic(t))}dl(t){this.Ma=this.Ma.filter(e=>e.ta()!==t),t.detached&&t.detached(),this.sn.wr()}bu(){return this.Ma}el(t,e){return this.Ma.map(i=>i.Qs(t,e)).filter(i=>i!==null)}lu(t){let e=t.b_();if(e&&e.length>0&&!this.ha.Gi()){let i=this.ha.Ee();i!==null&&t.S_(i)}t.Nn()}G_(t,e,i){let n=this.N_(e);if(n===null&&(n=this.E_(e,this.sn.N().overlayPriceScales)),this.So.splice(i,0,t),!gs(e)){let o=this.k_.get(e)||[];o.push(t),this.k_.set(e,o)}t._n(i),n.a_(t),t.un(n),this.X_(n),this.J_()}J_(){this.Co=null,this.D_=null}au(){return this.sn.N().defaultVisiblePriceScaleId==="left"?[this.A_,this.L_]:[this.L_,this.A_]}O_(t,e,i){e.ue!==i.ue&&this.lu(t)}E_(t,e){let i=new jn(t,zl(e),this.sn.N().layout,this.sn.N().localization,this.sn.Xi());return i.jo(this.$t()),i}};function Xn(s,t){return t===null||s.ee===2&&t.ee!==2||(t.ee!==2||s.ee===2)&&s.se!==t.se&&s.se<t.se}function Al(s){return{ie:s.ie,ne:s.ne}}function cc(s,t){return!t||s==="top"&&t!=="top"||s==="normal"&&t==="bottom"}function uc(s){return{se:s.distance??0,ee:s.hitTestPriority??(s.itemType==="marker"?2:0),re:s.itemType??"primitive",Su:s.cursorStyle,ie:s.externalId}}function qi(s){return{du:s.du,xu:Al(s.Cu),Su:s.Cu.Su,re:s.Cu.re??"primitive"}}function dc(s,t,e,i){let n=null;for(let o of s){let r=o.Qs?.(t,e,i)??null;if(r===null){let a=o.Tt(i);r=a!==null&&a.Qs?a.Qs(t,e):null}if(r!==null){let a={yu:o,Cu:r};(n===null||Xn(a.Cu,n.Cu))&&(n=a)}}return n}function mc(s){return s.jn!==void 0}function kl(s,t,e){let i=[s,...s.Dt()].reverse(),n=(function(a,l,h){let c,u,d;for(let m of a){let f=m.el?.(l,h)??[];for(let g of f){let x=uc(g);(cc(g.zOrder,c?.zOrder)||g.zOrder===c?.zOrder&&u!==void 0&&Xn(x,u)||g.zOrder===c?.zOrder&&u===void 0)&&(c=g,u=x,d=m)}}return c&&d&&u?{Cu:u,Pu:c,du:d}:null})(i,t,e);if(n?.Pu.zOrder==="top")return qi(n);let o=null,r=null;for(let a of i){if(n&&n.du===a&&n.Pu.zOrder!=="bottom"&&!n.Pu.isBackground)return o??qi(n);if(mc(a)){let l=dc(a.jn(s),t,e,s);if(l!==null){let h={du:a,yu:l.yu,xu:Al(l.Cu),Su:l.Cu.Su,re:l.Cu.re??"primitive"};(o===null||Xn(l.Cu,r))&&(o=h,r=l.Cu)}}if(n&&n.du===a&&n.Pu.zOrder!=="bottom"&&n.Pu.isBackground)return o??qi(n)}return o!==null?o:n?.Pu?qi(n):null}var Yn=class{constructor(t,e,i=50){this.Is=0,this.Bs=1,this.As=1,this.Ls=new Map,this.Es=new Map,this.ku=t,this.Tu=e,this.Os=i}Ru(t){let e=t.time,i=this.Tu.cacheKey(e),n=this.Ls.get(i);if(n!==void 0)return n.Du;if(this.Is===this.Os){let r=this.Es.get(this.As);this.Es.delete(this.As),this.Ls.delete(tt(r)),this.As++,this.Is--}let o=this.ku(t);return this.Ls.set(i,{Du:o,Ws:this.Bs}),this.Es.set(this.Bs,i),this.Is++,this.Bs++,o}},ie=class{constructor(t,e){Y(t<=e,"right should be >= left"),this.Vu=t,this.Iu=e}$a(){return this.Vu}bi(){return this.Iu}Bu(){return this.Iu-this.Vu+1}ze(t){return this.Vu<=t&&t<=this.Iu}Xe(t){return this.Vu===t.$a()&&this.Iu===t.bi()}};function Qa(s,t){return s===null||t===null?s===t:s.Xe(t)}var Gn=class{constructor(){this.Au=new Map,this.Ls=null,this.Eu=!1}Lu(t){this.Eu=t,this.Ls=null}Ou(t,e){this.zu(e),this.Ls=null;for(let i=e;i<t.length;++i){let n=t[i],o=this.Au.get(n.timeWeight);o===void 0&&(o=[],this.Au.set(n.timeWeight,o)),o.push({index:i,time:n.time,weight:n.timeWeight,originalTime:n.originalTime})}}Nu(t,e,i,n,o){let r=Math.ceil(e/t);return this.Ls!==null&&this.Ls.Fu===r&&o===this.Ls.Wu&&i===this.Ls.Hu||(this.Ls={Wu:o,Hu:i,zl:this.Uu(r,i,n),Fu:r}),this.Ls.zl}zu(t){if(t===0)return void this.Au.clear();let e=[];this.Au.forEach((i,n)=>{t<=i[0].index?e.push(n):i.splice(ne(i,t,o=>o.index<t),1/0)});for(let i of e)this.Au.delete(i)}Uu(t,e,i){let n=[],o=r=>!e||i.has(r.index);for(let r of Array.from(this.Au.keys()).sort((a,l)=>l-a)){if(!this.Au.get(r))continue;let a=n;n=[];let l=a.length,h=0,c=tt(this.Au.get(r)),u=c.length,d=1/0,m=-1/0;for(let f=0;f<u;f++){let g=c[f],x=g.index;for(;h<l;){let v=a[h],M=v.index;if(!(M<x&&o(v))){d=M;break}h++,n.push(v),m=M,d=1/0}if(d-x>=t&&x-m>=t&&o(g))n.push(g),m=x;else if(this.Eu)return a}for(;h<l;h++)o(a[h])&&n.push(a[h])}return n}},ye=class s{constructor(t){this.$u=t}ju(){return this.$u===null?null:new ie(Math.floor(this.$u.$a()),Math.ceil(this.$u.bi()))}qu(){return this.$u}static Yu(){return new s(null)}};function fc(s,t){return s.weight>t.weight?s:t}var Zn=class{constructor(t,e,i,n){this.T_=0,this.Ku=null,this.Zu=[],this.ko=null,this.Po=null,this.Gu=new Gn,this.Xu=new Map,this.Ju=ye.Yu(),this.Qu=!0,this.tc=new N,this.nc=new N,this.sc=new N,this.ec=null,this.rc=0,this.hc=null,this.ac=new Map,this.lc=-1,this.oc=[],this._c=1,this.yn=e,this.Vo=i,this.uc=e.rightOffset,this.cc=e.barSpacing,this.sn=t,this.dc(e),this.Tu=n,this.fc(),this.Gu.Lu(e.uniformDistribution),this.vc(),this.mc()}N(){return this.yn}wc(t){it(this.Vo,t),this.Mc(),this.fc()}mr(t){it(this.yn,t),this.yn.fixLeftEdge&&this.gc(),this.yn.fixRightEdge&&this.bc(),t.barSpacing!==void 0&&this.sn.Ms(t.barSpacing),t.rightOffset!==void 0&&this.sn.gs(t.rightOffset),this.dc(t),t.minBarSpacing===void 0&&t.maxBarSpacing===void 0||this.sn.Ms(t.barSpacing??this.cc),t.ignoreWhitespaceIndices!==void 0&&t.ignoreWhitespaceIndices!==this.yn.ignoreWhitespaceIndices&&this.mc(),this.Mc(),this.fc(),t.enableConflation===void 0&&t.conflationThresholdFactor===void 0||this.vc(),this.sc.p()}Rn(t){return this.Zu[t]?.time??null}en(t){return this.Zu[t]??null}Sc(t,e){if(this.Zu.length<1)return null;if(this.Tu.key(t)>this.Tu.key(this.Zu[this.Zu.length-1].time))return e?this.Zu.length-1:null;let i=ne(this.Zu,this.Tu.key(t),(n,o)=>this.Tu.key(n.time)<o);return this.Tu.key(t)<this.Tu.key(this.Zu[i].time)?e?i:null:i}Gi(){return this.T_===0||this.Zu.length===0||this.Ku===null}xc(){return this.Zu.length>0}Ee(){return this.Cc(),this.Ju.ju()}yc(){return this.Cc(),this.Ju.qu()}Pc(){let t=this.Ee();if(t===null)return null;let e={from:t.$a(),to:t.bi()};return this.kc(e)}kc(t){let e=Math.round(t.from),i=Math.round(t.to),n=S(this.Tc()),o=S(this.Rc());return{from:S(this.en(Math.max(n,e))),to:S(this.en(Math.min(o,i)))}}Dc(t){return{from:S(this.Sc(t.from,!0)),to:S(this.Sc(t.to,!0))}}nn(){return this.T_}U_(t){if(!isFinite(t)||t<=0||this.T_===t)return;let e=this.yc(),i=this.T_;if(this.T_=t,this.Qu=!0,this.yn.lockVisibleTimeRangeOnResize&&i!==0){let n=this.cc*t/i;this.cc=n}if(this.yn.fixLeftEdge&&e!==null&&e.$a()<=0){let n=i-t;this.uc-=Math.round(n/this.cc)+1,this.Qu=!0}this.Vc(),this.Ic()}jt(t){if(this.Gi()||!si(t))return 0;let e=this.Bc()+this.uc-t;return this.T_-(e+.5)*this.cc-1}Ac(t,e){let i=this.Bc(),n=e===void 0?0:e.from,o=e===void 0?t.length:e.to;for(let r=n;r<o;r++){let a=t[r].wt,l=i+this.uc-a,h=this.T_-(l+.5)*this.cc-1;t[r]._t=h}}Ec(t,e){let i=Math.ceil(this.Lc(t));return e&&this.yn.ignoreWhitespaceIndices&&!this.Oc(i)?this.zc(i):i}gs(t){this.Qu=!0,this.uc=t,this.Ic(),this.sn.Nc(),this.sn.wr()}Fc(t){this.ec!==null&&(this.ec.Wc-=t);let e=this.uc;this.gs(e-t),this.rc+=e-this.uc}Hc(){return this.uc+this.rc}gl(){return this.cc}Ms(t){let e=this.cc;if(this.Uc(t),this.yn.rightOffsetPixels!==void 0&&e!==0){let i=this.uc*e/this.cc;this.uc=i}this.Ic(),this.sn.Nc(),this.sn.wr()}Wc(){return this.uc}zl(){if(this.Gi())return null;if(this.hc!==null)return this.hc;let t=this.cc,e=5*(this.sn.N().layout.fontSize+4)/8*(this.yn.tickMarkMaxCharacterLength||8),i=Math.round(e/t),n=S(this.Ee()),o=Math.max(n.$a(),n.$a()-i),r=Math.max(n.bi(),n.bi()-i),a=this.Gu.Nu(t,e,this.yn.ignoreWhitespaceIndices,this.ac,this.lc),l=this.Tc()+i,h=this.Rc()-i,c=this.$c(),u=this.yn.fixLeftEdge||c,d=this.yn.fixRightEdge||c,m=0;for(let f of a){if(!(o<=f.index&&f.index<=r))continue;let g;m<this.oc.length?(g=this.oc[m],g.coord=this.jt(f.index),g.label=this.jc(f),g.weight=f.weight):(g={needAlignCoordinate:!1,coord:this.jt(f.index),label:this.jc(f),weight:f.weight},this.oc.push(g)),this.cc>e/2&&!c?g.needAlignCoordinate=!1:g.needAlignCoordinate=u&&f.index<=l||d&&f.index>=h,m++}return this.oc.length=m,this.hc=this.oc,this.oc}qc(){let t;this.Qu=!0,this.Ms(this.yn.barSpacing),t=this.yn.rightOffsetPixels!==void 0?this.yn.rightOffsetPixels/this.gl():this.yn.rightOffset,this.gs(t)}Yc(t){this.Qu=!0,this.Ku=t,this.Ic(),this.gc()}Kc(t,e){let i=this.Lc(t),n=this.gl(),o=n+e*(n/10);this.Ms(o),this.yn.rightBarStaysOnScroll||this.gs(this.Wc()+(i-this.Lc(t)))}c_(t){this.ko&&this.m_(),this.Po===null&&this.ec===null&&(this.Gi()||(this.Po=t,this.Zc()))}d_(t){if(this.ec===null)return;let e=Je(this.T_-t,0,this.T_),i=Je(this.T_-S(this.Po),0,this.T_);e!==0&&i!==0&&this.Ms(this.ec.gl*e/i)}f_(){this.Po!==null&&(this.Po=null,this.Gc())}p_(t){this.ko===null&&this.ec===null&&(this.Gi()||(this.ko=t,this.Zc()))}v_(t){if(this.ko===null)return;let e=(this.ko-t)/this.gl();this.uc=S(this.ec).Wc+e,this.Qu=!0,this.Ic()}m_(){this.ko!==null&&(this.ko=null,this.Gc())}Xc(){this.Jc(this.yn.rightOffset)}Jc(t,e=400){if(!isFinite(t))throw new RangeError("offset is required and must be finite number");if(!isFinite(e)||e<=0)throw new RangeError("animationDuration (optional) must be finite positive number");let i=this.uc,n=performance.now();this.sn.ps({Qc:o=>(o-n)/e>=1,td:o=>{let r=Math.max(0,(o-n)/e);return r>=1?t:i+(t-i)*r},sr:o=>{let r=(performance.now()-n)/e;r<1&&(i-=o/(1-r))}})}Pt(t,e){this.Qu=!0,this.Zu=t,this.Gu.Ou(t,e),this.Ic()}nd(){return this.tc}sd(){return this.nc}ed(){return this.sc}Bc(){return this.Ku||0}rd(t,e){let i=t.Bu(),n=e&&this.yn.rightOffsetPixels||0;this.Uc((this.T_-n)/i),this.uc=t.bi()-this.Bc(),e&&(this.uc=n?n/this.gl():this.yn.rightOffset),this.Ic(),this.Qu=!0,this.sn.Nc(),this.sn.wr()}hd(){let t=this.Tc(),e=this.Rc();if(t===null||e===null)return;let i=!this.yn.rightOffsetPixels&&this.yn.rightOffset||0;this.rd(new ie(t,e+i),!0)}ad(t){let e=new ie(t.from,t.to);this.rd(e)}rn(t){return this.Vo.timeFormatter!=null?this.Vo.timeFormatter(t.originalTime):this.Tu.formatHorzItem(t.time)}mc(){if(!this.yn.ignoreWhitespaceIndices)return;this.ac.clear();let t=this.sn.Jn();for(let e of t)for(let i of e.ml())this.ac.set(i,!0);this.lc++}ld(){return this._c}yl(){let t=1/(window.devicePixelRatio||1),e=this.yn.minBarSpacing;if(e>=t)return[1];let i=[1],n=2;for(;n<=512;)e<t/n&&i.push(n),n*=2;return i}$c(){let t=this.sn.N().handleScroll,e=this.sn.N().handleScale;return!(t.horzTouchDrag||t.mouseWheel||t.pressedMouseMove||t.vertTouchDrag||e.axisDoubleClickReset.time||e.axisPressedMouseMove.time||e.mouseWheel||e.pinch)}Tc(){return this.Zu.length===0?null:0}Rc(){return this.Zu.length===0?null:this.Zu.length-1}od(t){return(this.T_-1-t)/this.cc}Lc(t){let e=this.od(t),i=this.Bc()+this.uc-e;return Math.round(1e6*i)/1e6}Uc(t){let e=this.cc;this.cc=t,this.Vc(),e!==this.cc&&(this.Qu=!0,this._d(),this.vc())}Cc(){if(!this.Qu)return;if(this.Qu=!1,this.Gi())return void this.ud(ye.Yu());let t=this.Bc(),e=this.T_/this.cc,i=this.uc+t,n=new ie(i-e+1,i);this.ud(new ye(n))}Vc(){let t=Je(this.cc,this.dd(),this.fd());this.cc!==t&&(this.cc=t,this.Qu=!0)}fd(){return this.yn.maxBarSpacing>0?this.yn.maxBarSpacing:.5*this.T_}dd(){return this.yn.fixLeftEdge&&this.yn.fixRightEdge&&this.Zu.length!==0?this.T_/this.Zu.length:this.yn.minBarSpacing}vc(){if(!this.yn.enableConflation)return void(this._c=1);let t=1/(window.devicePixelRatio||1)*(this.yn.conflationThresholdFactor??1);if(this.cc>=t)return void(this._c=1);let e=t/this.cc,i=Math.pow(2,Math.floor(Math.log2(e)));this._c=Math.min(i,512)}Ic(){let t=this.pd();t!==null&&this.uc<t&&(this.uc=t,this.Qu=!0);let e=this.vd();this.uc>e&&(this.uc=e,this.Qu=!0)}pd(){let t=this.Tc(),e=this.Ku;return t===null||e===null?null:t-e-1+(this.yn.fixLeftEdge?this.T_/this.cc:Math.min(2,this.Zu.length,this.T_/this.cc))}vd(){return this.yn.fixRightEdge?0:this.T_/this.cc-Math.min(2,this.Zu.length,this.T_/this.cc)}Zc(){this.ec={gl:this.gl(),Wc:this.Wc()}}Gc(){this.ec=null}jc(t){let e=this.Xu.get(t.weight);return e===void 0&&(e=new Yn(i=>this.md(i),this.Tu),this.Xu.set(t.weight,e)),e.Ru(t)}md(t){return this.Tu.formatTickmark(t,this.Vo)}ud(t){let e=this.Ju;this.Ju=t,Qa(e.ju(),this.Ju.ju())||this.tc.p(),Qa(e.qu(),this.Ju.qu())||this.nc.p(),this._d()}_d(){this.hc=null}Mc(){this._d(),this.Xu.clear()}fc(){this.Tu.updateFormatter(this.Vo)}gc(){if(!this.yn.fixLeftEdge)return;let t=this.Tc();if(t===null)return;let e=this.Ee();if(e===null)return;let i=e.$a()-t;if(i<0){let n=this.uc-i-1;this.gs(n)}this.Vc()}bc(){this.Ic(),this.Vc()}Oc(t){return!this.yn.ignoreWhitespaceIndices||this.ac.get(t)||!1}zc(t){let e=(function*(n){let o=Math.round(n),r=o<n,a=1;for(;;)r?(yield o+a,yield o-a):(yield o-a,yield o+a),a++})(t),i=this.Rc();for(;i;){let n=e.next().value;if(this.ac.get(n))return n;if(n<0||n>i)break}return t}dc(t){if(t.rightOffsetPixels!==void 0){let e=t.rightOffsetPixels/(t.barSpacing||this.cc);this.sn.gs(e)}}},ja,Xa,Ya,ri,Ga;(function(s){s[s.OnTouchEnd=0]="OnTouchEnd",s[s.OnNextTap=1]="OnNextTap"})(ja||(ja={}));var Jn=class{constructor(t,e,i){this.wd=null,this.Md=[],this.gd=[],this.bd=null,this.T_=0,this.Sd=null,this.xd=new N,this.Cd=new N,this.yd=null,this.Pd=t,this.yn=e,this.Tu=i,this.Io=new fn(this.yn.layout.colorParsers),this.kd=new mn(this),this.ha=new Zn(this,e.timeScale,this.yn.localization,i),this.Ct=new Cn(this,e.crosshair),this.Td=new Hn(e.crosshair),e.addDefaultPane&&(this.Rd(0),this.Md[0].H_(2)),this.Dd=this.Vd(0),this.Id=this.Vd(1)}Ia(){this.Bd(G.ys())}wr(){this.Bd(G.Cs())}Xa(){this.Bd(new G(1))}Ba(t){let e=this.Ad(t);this.Bd(e)}fu(){return this.Sd}Ed(t){if(this.Sd?.du===t?.du&&this.Sd?.xu?.ie===t?.xu?.ie&&this.Sd?.xu?.ne===t?.xu?.ne&&this.Sd?.Su===t?.Su&&this.Sd?.re===t?.re)return;let e=this.Sd;this.Sd=t,e!==null&&this.Ba(e.du),t!==null&&t.du!==e?.du&&this.Ba(t.du)}N(){return this.yn}mr(t){it(this.yn,t),this.Md.forEach(e=>e.z_(t)),t.timeScale!==void 0&&this.ha.mr(t.timeScale),t.localization!==void 0&&this.ha.wc(t.localization),(t.leftPriceScale||t.rightPriceScale)&&this.xd.p(),this.Dd=this.Vd(0),this.Id=this.Vd(1),this.Ia()}Ld(t,e,i=0){let n=this.Md[i];if(n===void 0)return;if(t==="left")return it(this.yn,{leftPriceScale:e}),n.z_({leftPriceScale:e}),this.xd.p(),void this.Ia();if(t==="right")return it(this.yn,{rightPriceScale:e}),n.z_({rightPriceScale:e}),this.xd.p(),void this.Ia();let o=this.Od(t,i);o!==null&&(o.Ft.mr(e),this.xd.p())}Od(t,e){let i=this.Md[e];if(i===void 0)return null;let n=i.N_(t);return n!==null?{Kn:i,Ft:n}:null}At(){return this.ha}Zn(){return this.Md}zd(){return this.Ct}Nd(){return this.Cd}Fd(t,e){t.jo(e),this.Nc()}U_(t){this.T_=t,this.ha.U_(this.T_),this.Md.forEach(e=>e.U_(t)),this.Nc()}Wd(t){this.Md.length!==1&&(Y(t>=0&&t<this.Md.length,"Invalid pane index"),this.Hd(this.Md[t])||(this.Md.splice(t,1),this.Ia()))}Hd(t){return t.Vt()&&this.Md.every(e=>e===t||!e.Vt())}Ud(t,e){let i=this.Md.filter(d=>d.Vt());if(i.length<2)return;Y(t>=0&&t<this.Md.length,"Invalid pane index");let n=this.Md[t];if(!n.Vt())return;let o=i.reduce((d,m)=>d+m.W_(),0),r=i.reduce((d,m)=>d+m.$t(),0),a=r-30*(i.length-1);e=Math.min(a,Math.max(30,e));let l=o/r,h=n.$t();n.H_(e*l);let c=e-h,u=i.length-1;for(let d of i)if(d!==n){let m=Math.min(a,Math.max(30,d.$t()-c/u));c-=d.$t()-m,u-=1;let f=m*l;d.H_(f)}this.Ia()}$d(t,e){Y(t>=0&&t<this.Md.length&&e>=0&&e<this.Md.length,"Invalid pane index");let i=this.Md[t],n=this.Md[e];this.Md[t]=n,this.Md[e]=i,this.Ia()}jd(t,e){if(Y(t>=0&&t<this.Md.length&&e>=0&&e<this.Md.length,"Invalid pane index"),t===e)return;let[i]=this.Md.splice(t,1);this.Md.splice(e,0,i),this.Ia()}iu(t,e,i){t.iu(e,i)}nu(t,e,i){t.nu(e,i),this.Aa(),this.Bd(this.qd(t,2))}su(t,e){t.su(e),this.Bd(this.qd(t,2))}eu(t,e,i){e.zo()||t.eu(e,i)}ru(t,e,i){e.zo()||(t.ru(e,i),this.Aa(),this.Bd(this.qd(t,2)))}hu(t,e){e.zo()||(t.hu(e),this.Bd(this.qd(t,2)))}ou(t,e){t.ou(e),this.Bd(this.qd(t,2))}Yd(t){this.ha.c_(t)}Kd(t,e){let i=this.At();if(i.Gi()||e===0)return;let n=i.nn();t=Math.max(1,Math.min(t,n)),i.Kc(t,e),this.Nc()}Zd(t){this.Gd(0),this.Xd(t),this.Jd()}Qd(t){this.ha.d_(t),this.Nc()}tf(){this.ha.f_(),this.wr()}Gd(t){this.ha.p_(t)}Xd(t){this.ha.v_(t),this.Nc()}Jd(){this.ha.m_(),this.wr()}Jn(){return this.gd}Wn(){return this.bd===null&&(this.bd=this.gd.filter(t=>t.Vt())),this.bd}Va(){this.bd=null}if(t,e,i,n,o){this.Ct.Vn(t,e);let r=NaN,a=this.ha.Ec(t,!0),l=this.ha.Ee();l!==null&&(a=Math.min(Math.max(l.$a(),a),l.bi())),a=this.Ct.Fn(a);let h=n.kn(),c=h.Lt();if(c!==null&&(r=h.Tn(e,c)),r=this.Td.kl(r,a,n),this.Ct.En(a,r,n),this.Xa(),!o){let u=kl(n,t,e);this.Ed(u&&{du:u.du,xu:u.xu,Su:u.Su||null,re:u.re}),this.Cd.p(this.Ct.Bt(),{x:t,y:e},i)}}nf(t,e,i){let n=i.kn(),o=n.Lt(),r=n.Nt(t,S(o)),a=this.ha.Sc(e,!0),l=this.ha.jt(S(a));this.if(l,r,null,i,!0)}sf(t){this.zd().On(),this.Xa(),t||this.Cd.p(null,null,null)}Aa(){let t=this.Ct.Kn();if(t!==null){let e=this.Ct.Bn(),i=this.Ct.An();this.if(e,i,null,t)}this.Ct.Nn()}ef(t,e,i){let n=this.ha.Rn(0);e!==void 0&&i!==void 0&&this.ha.Pt(e,i);let o=this.ha.Rn(0),r=this.ha.Bc(),a=this.ha.Ee();if(a!==null&&n!==null&&o!==null){let l=a.ze(r),h=this.Tu.key(n)>this.Tu.key(o),c=t!==null&&t>r&&!h,u=this.ha.N().allowShiftVisibleRangeOnWhitespaceReplacement,d=l&&(i!==void 0||u)&&this.ha.N().shiftVisibleRangeOnNewBar;if(c&&!d){let m=t-r;return this.ha.Yc(t),this.ha.Fc(m),void this.rf(m)}}this.ha.Yc(t)}za(t){t!==null&&t.uu()}Ks(t){if((function(i){return i instanceof oi})(t))return t;let e=this.Md.find(i=>i.Dt().includes(t));return e===void 0?null:e}Nc(){this.Md.forEach(t=>t.uu()),this.Aa()}m(){this.Md.forEach(t=>t.m()),this.Md.length=0,this.yn.localization.priceFormatter=void 0,this.yn.localization.percentageFormatter=void 0,this.yn.localization.timeFormatter=void 0}hf(){return this.kd}Js(){return this.kd.N()}F_(){return this.xd}af(t,e){let i=this.Rd(e);this.lf(t,i),this.gd.push(t),this.Va(),this.gd.length===1?this.Ia():this.wr()}_f(t){let e=this.Ks(t),i=this.gd.indexOf(t);Y(i!==-1,"Series not found");let n=S(e);this.gd.splice(i,1),n.o_(t),t.m&&t.m(),this.Va(),this.ha.mc(),this.uf(n)}Da(t,e){let i=S(this.Ks(t));i.o_(t,!0),i.a_(t,e,!0)}hd(){let t=G.Cs();t.us(),this.Bd(t)}cf(t){let e=G.Cs();e.fs(t),this.Bd(e)}ws(){let t=G.Cs();t.ws(),this.Bd(t)}Ms(t){let e=G.Cs();e.Ms(t),this.Bd(e)}gs(t){let e=G.Cs();e.gs(t),this.Bd(e)}ps(t){this.wd=t;let e=G.Cs();e.ps(t),this.Bd(e)}cs(){this.wd=null;let t=G.Cs();t.cs(),this.Bd(t)}df(){let t=this.yn.defaultVisiblePriceScaleId,e=this.yn.leftPriceScale.visible;return e!==this.yn.rightPriceScale.visible?e?"left":"right":t}ff(t,e){if(Y(e>=0,"Index should be greater or equal to 0"),e===this.pf(t))return;let i=S(this.Ks(t));i.o_(t);let n=this.Rd(e);this.lf(t,n);let o=!1;i.Tl().length===0&&(o=this.uf(i)),o||this.Ia()}vf(){return this.Id}$(){return this.Dd}Ut(t){let e=this.Id,i=this.Dd;if(e===i)return e;if(t=Math.max(0,Math.min(100,Math.round(100*t))),this.yd===null||this.yd.oh!==i||this.yd._h!==e)this.yd={oh:i,_h:e,mf:new Map};else{let o=this.yd.mf.get(t);if(o!==void 0)return o}let n=this.Io.tt(i,e,t/100);return this.yd.mf.set(t,n),n}wf(t){return this.Md.indexOf(t)}Xi(){return this.Io}Mf(){return this.gf()}gf(t){let e=new oi(this.ha,this);this.Md.push(e);let i=t??this.Md.length-1,n=G.ys();return n.es(i,{rs:0,hs:!0}),this.Bd(n),e}Rd(t){return Y(t>=0,"Index should be greater or equal to 0"),(t=Math.min(this.Md.length,t))<this.Md.length?this.Md[t]:this.gf(t)}pf(t){return this.Md.findIndex(e=>e.Z_().includes(t))}qd(t,e){let i=new G(e);if(t!==null){let n=this.Md.indexOf(t);i.es(n,{rs:e})}return i}Ad(t,e){return e===void 0&&(e=2),this.qd(this.Ks(t),e)}Bd(t){this.Pd&&this.Pd(t),this.Md.forEach(e=>e.gu().Mr().Pt())}lf(t,e){let i=t.N().priceScaleId,n=i!==void 0?i:this.df();e.a_(t,n),gs(n)||t.mr(t.N())}Vd(t){let e=this.yn.layout;return e.background.type==="gradient"?t===0?e.background.topColor:e.background.bottomColor:e.background.color}uf(t){return!t.Y_()&&t.Tl().length===0&&this.Md.length>1&&!this.Hd(t)&&(this.Md.splice(this.wf(t),1),this.Ia(),!0)}rf(t){this.wd!==null&&this.wd.sr(t)}};function Tl(s){if(s>=1)return 0;let t=0;for(;t<8;t++){let e=Math.round(s);if(Math.abs(e-s)<1e-8)return t;s*=10}return t}function to(s){return!xe(s)&&!ai(s)}function El(s){return xe(s)}(function(s){s[s.Disabled=0]="Disabled",s[s.Continuous=1]="Continuous",s[s.OnDataUpdate=2]="OnDataUpdate"})(Xa||(Xa={})),(function(s){s[s.LastBar=0]="LastBar",s[s.LastVisible=1]="LastVisible"})(Ya||(Ya={})),(function(s){s.Solid="solid",s.VerticalGradient="gradient"})(ri||(ri={})),(function(s){s[s.Year=0]="Year",s[s.Month=1]="Month",s[s.DayOfMonth=2]="DayOfMonth",s[s.Time=3]="Time",s[s.TimeWithSeconds=4]="TimeWithSeconds"})(Ga||(Ga={}));var Za=s=>s.getUTCFullYear();function pc(s,t,e){return t.replace(/yyyy/g,(i=>Tt(Za(i),4))(s)).replace(/yy/g,(i=>Tt(Za(i)%100,2))(s)).replace(/MMMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"long"}))(s,e)).replace(/MMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"short"}))(s,e)).replace(/MM/g,(i=>Tt((n=>n.getUTCMonth()+1)(i),2))(s)).replace(/dd/g,(i=>Tt((n=>n.getUTCDate())(i),2))(s))}var ls=class{constructor(t="yyyy-MM-dd",e="default"){this.bf=t,this.Sf=e}Ru(t){return pc(t,this.bf,this.Sf)}},eo=class{constructor(t){this.xf=t||"%h:%m:%s"}Ru(t){return this.xf.replace("%h",Tt(t.getUTCHours(),2)).replace("%m",Tt(t.getUTCMinutes(),2)).replace("%s",Tt(t.getUTCSeconds(),2))}},gc={Cf:"yyyy-MM-dd",yf:"%h:%m:%s",Pf:" ",kf:"default"},io=class{constructor(t={}){let e={...gc,...t};this.Tf=new ls(e.Cf,e.kf),this.Rf=new eo(e.yf),this.Df=e.Pf}Ru(t){return`${this.Tf.Ru(t)}${this.Df}${this.Rf.Ru(t)}`}};function Di(s){return 60*s*60*1e3}function en(s){return 60*s*1e3}var Wi=[{Vf:(Ja=1,1e3*Ja),If:10},{Vf:en(1),If:20},{Vf:en(5),If:21},{Vf:en(30),If:22},{Vf:Di(1),If:30},{Vf:Di(3),If:31},{Vf:Di(6),If:32},{Vf:Di(12),If:33}],Ja;function tl(s,t){if(s.getUTCFullYear()!==t.getUTCFullYear())return 70;if(s.getUTCMonth()!==t.getUTCMonth())return 60;if(s.getUTCDate()!==t.getUTCDate())return 50;for(let e=Wi.length-1;e>=0;--e)if(Math.floor(t.getTime()/Wi[e].Vf)!==Math.floor(s.getTime()/Wi[e].Vf))return Wi[e].If;return 0}function sn(s){let t=s;if(ai(s)&&(t=zo(s)),!to(t))throw new Error("time must be of type BusinessDay");let e=new Date(Date.UTC(t.year,t.month-1,t.day,0,0,0,0));return{Bf:Math.round(e.getTime()/1e3),Af:t}}function el(s){if(!El(s))throw new Error("time must be of type isUTCTimestamp");return{Bf:s}}var vc=/^\d\d\d\d-\d\d-\d\d$/;function zo(s){if(!vc.test(s))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);let t=new Date(s);if(isNaN(t.getTime()))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);return{day:t.getUTCDate(),month:t.getUTCMonth()+1,year:t.getUTCFullYear()}}function il(s){ai(s.time)&&(s.time=zo(s.time))}var hs=class{options(){return this.yn}setOptions(t){this.yn=t,this.updateFormatter(t.localization)}preprocessData(t){Array.isArray(t)?(function(e){e.forEach(il)})(t):il(t)}createConverterToInternalObj(t){return S((function(e){return e.length===0?null:to(e[0].time)||ai(e[0].time)?sn:el})(t))}key(t){return typeof t=="object"&&"Bf"in t?t.Bf:this.key(this.convertHorzItemToInternal(t))}cacheKey(t){let e=t;return e.Af===void 0?new Date(1e3*e.Bf).getTime():new Date(Date.UTC(e.Af.year,e.Af.month-1,e.Af.day)).getTime()}convertHorzItemToInternal(t){return El(e=t)?el(e):to(e)?sn(e):sn(zo(e));var e}updateFormatter(t){if(!this.yn)return;let e=t.dateFormat;this.yn.timeScale.timeVisible?this.Ef=new io({Cf:e,yf:this.yn.timeScale.secondsVisible?"%h:%m:%s":"%h:%m",Pf:"   ",kf:t.locale}):this.Ef=new ls(e,t.locale)}formatHorzItem(t){let e=t;return this.Ef.Ru(new Date(1e3*e.Bf))}formatTickmark(t,e){let i=(function(o,r,a){switch(o){case 0:case 10:return r?a?4:3:2;case 20:case 21:case 22:case 30:case 31:case 32:case 33:return r?3:2;case 50:return 2;case 60:return 1;case 70:return 0}})(t.weight,this.yn.timeScale.timeVisible,this.yn.timeScale.secondsVisible),n=this.yn.timeScale;if(n.tickMarkFormatter!==void 0){let o=n.tickMarkFormatter(t.originalTime,i,e.locale);if(o!==null)return o}return(function(o,r,a){let l={timeZone:"UTC"};switch(r){case 0:l.year="numeric";break;case 1:l.month="short";break;case 2:l.day="numeric";break;case 3:l.hour12=!1,l.hour="2-digit",l.minute="2-digit";break;case 4:l.hour12=!1,l.hour="2-digit",l.minute="2-digit",l.second="2-digit"}return(o.Af===void 0?new Date(1e3*o.Bf):new Date(Date.UTC(o.Af.year,o.Af.month-1,o.Af.day))).toLocaleString(a,l)})(t.time,i,e.locale)}maxTickMarkWeight(t){let e=t.reduce(fc,t[0]).weight;return e>30&&e<50&&(e=30),e}fillWeightsForPoints(t,e){(function(i,n=0){if(i.length===0)return;let o=n===0?null:i[n-1].time.Bf,r=o!==null?new Date(1e3*o):null,a=0;for(let l=n;l<i.length;++l){let h=i[l],c=new Date(1e3*h.time.Bf);r!==null&&(h.timeWeight=tl(c,r)),a+=h.time.Bf-(o||h.time.Bf),o=h.time.Bf,r=c}if(n===0&&i.length>1){let l=Math.ceil(a/(i.length-1)),h=new Date(1e3*(i[0].time.Bf-l));i[0].timeWeight=tl(new Date(1e3*i[0].time.Bf),h)}})(t,e)}static Lf(t){return it({localization:{dateFormat:"dd MMM 'yy"}},t??{})}},Le=typeof window<"u";function sl(){return!!Le&&window.navigator.userAgent.toLowerCase().indexOf("firefox")>-1}function nn(){return!!Le&&/iPhone|iPad|iPod/.test(window.navigator.platform)}function wc(s,t){switch(s){case"custom":return t!==void 0?"custom-object":"series";case"price-line":return"custom-price-line";case"marker":return"series-marker";case"primitive":return"primitive";default:return"series"}}function so(s){return s+s%2}function bc(s){Le&&window.chrome!==void 0&&s.addEventListener("mousedown",t=>{if(t.button===1)return t.preventDefault(),!1})}var ze=class{constructor(t,e,i){this.Of=0,this.zf=null,this.Nf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Ff=0,this.Wf=null,this.Hf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Uf=null,this.$f=!1,this.jf=null,this.qf=null,this.Yf=!1,this.Kf=!1,this.Zf=!1,this.Gf=null,this.Xf=null,this.Jf=null,this.Qf=null,this.tp=null,this.ip=null,this.np=null,this.sp=0,this.ep=!1,this.rp=!1,this.hp=!1,this.ap=0,this.lp=null,this.op=!nn(),this._p=n=>{this.up(n)},this.cp=n=>{if(this.dp(n)){let o=this.fp(n);if(++this.Ff,this.Wf&&this.Ff>1){let{pp:r}=this.vp(xt(n),this.Hf);r<30&&!this.Zf&&this.mp(o,this.Mp.wp),this.gp()}}else{let o=this.fp(n);if(++this.Of,this.zf&&this.Of>1){let{pp:r}=this.vp(xt(n),this.Nf);r<5&&!this.Kf&&this.bp(o,this.Mp.Sp),this.xp()}}},this.Cp=t,this.Mp=e,this.yn=i,this.yp()}m(){this.Gf!==null&&(this.Gf(),this.Gf=null),this.Xf!==null&&(this.Xf(),this.Xf=null),this.Qf!==null&&(this.Qf(),this.Qf=null),this.tp!==null&&(this.tp(),this.tp=null),this.ip!==null&&(this.ip(),this.ip=null),this.Jf!==null&&(this.Jf(),this.Jf=null),this.Pp(),this.xp()}kp(t){this.Qf&&this.Qf();let e=this.Tp.bind(this);if(this.Qf=()=>{this.Cp.removeEventListener("mousemove",e)},this.Cp.addEventListener("mousemove",e),this.dp(t))return;let i=this.fp(t);this.bp(i,this.Mp.Rp),this.op=!0}xp(){this.zf!==null&&clearTimeout(this.zf),this.Of=0,this.zf=null,this.Nf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}gp(){this.Wf!==null&&clearTimeout(this.Wf),this.Ff=0,this.Wf=null,this.Hf={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}Tp(t){if(this.hp||this.qf!==null||this.dp(t))return;let e=this.fp(t);this.bp(e,this.Mp.Dp),this.op=!0}Vp(t){let e=on(t.changedTouches,S(this.lp));if(e===null||(this.ap=Hi(t),this.np!==null)||this.rp)return;this.ep=!0;let i=this.vp(xt(e),S(this.qf)),{Ip:n,Bp:o,pp:r}=i;if(this.Yf||!(r<5)){if(!this.Yf){let a=.5*n,l=o>=a&&!this.yn.Ap(),h=a>o&&!this.yn.Ep();l||h||(this.rp=!0),this.Yf=!0,this.Zf=!0,this.Pp(),this.gp()}if(!this.rp){let a=this.fp(t,e);this.mp(a,this.Mp.Lp),ge(t)}}}Op(t){if(t.button!==0)return;let e=this.vp(xt(t),S(this.jf)),{pp:i}=e;if(i>=5&&(this.Kf=!0,this.xp()),this.Kf){let n=this.fp(t);this.bp(n,this.Mp.zp)}}vp(t,e){let i=Math.abs(e._t-t._t),n=Math.abs(e.ut-t.ut);return{Ip:i,Bp:n,pp:i+n}}Np(t){let e=on(t.changedTouches,S(this.lp));if(e===null&&t.touches.length===0&&(e=t.changedTouches[0]),e===null)return;this.lp=null,this.ap=Hi(t),this.Pp(),this.qf=null,this.ip&&(this.ip(),this.ip=null);let i=this.fp(t,e);if(this.mp(i,this.Mp.Fp),++this.Ff,this.Wf&&this.Ff>1){let{pp:n}=this.vp(xt(e),this.Hf);n<30&&!this.Zf&&this.mp(i,this.Mp.wp),this.gp()}else this.Zf||(this.mp(i,this.Mp.Wp),this.Mp.Wp&&ge(t));this.Ff===0&&ge(t),t.touches.length===0&&this.$f&&(this.$f=!1,ge(t))}up(t){if(t.button!==0)return;let e=this.fp(t);if(this.jf=null,this.hp=!1,this.tp&&(this.tp(),this.tp=null),sl()&&this.Cp.ownerDocument.documentElement.removeEventListener("mouseleave",this._p),!this.dp(t))if(this.bp(e,this.Mp.Hp),++this.Of,this.zf&&this.Of>1){let{pp:i}=this.vp(xt(t),this.Nf);i<5&&!this.Kf&&this.bp(e,this.Mp.Sp),this.xp()}else this.Kf||this.bp(e,this.Mp.Up)}Pp(){this.Uf!==null&&(clearTimeout(this.Uf),this.Uf=null)}$p(t){if(this.lp!==null)return;let e=t.changedTouches[0];this.lp=e.identifier,this.ap=Hi(t);let i=this.Cp.ownerDocument.documentElement;this.Zf=!1,this.Yf=!1,this.rp=!1,this.qf=xt(e),this.ip&&(this.ip(),this.ip=null);{let o=this.Vp.bind(this),r=this.Np.bind(this);this.ip=()=>{i.removeEventListener("touchmove",o),i.removeEventListener("touchend",r)},i.addEventListener("touchmove",o,{passive:!1}),i.addEventListener("touchend",r,{passive:!1}),this.Pp(),this.Uf=setTimeout(this.jp.bind(this,t),240)}let n=this.fp(t,e);this.mp(n,this.Mp.qp),this.Wf||(this.Ff=0,this.Wf=setTimeout(this.gp.bind(this),500),this.Hf=xt(e))}Yp(t){if(t.button!==0)return;let e=this.Cp.ownerDocument.documentElement;sl()&&e.addEventListener("mouseleave",this._p),this.Kf=!1,this.jf=xt(t),this.tp&&(this.tp(),this.tp=null);{let n=this.Op.bind(this),o=this.up.bind(this);this.tp=()=>{e.removeEventListener("mousemove",n),e.removeEventListener("mouseup",o)},e.addEventListener("mousemove",n),e.addEventListener("mouseup",o)}if(this.hp=!0,this.dp(t))return;let i=this.fp(t);this.bp(i,this.Mp.Kp),this.zf||(this.Of=0,this.zf=setTimeout(this.xp.bind(this),500),this.Nf=xt(t))}yp(){this.Cp.addEventListener("mouseenter",this.kp.bind(this)),this.Cp.addEventListener("touchcancel",this.Pp.bind(this));{let t=this.Cp.ownerDocument,e=i=>{this.Mp.Zp&&(i.composed&&this.Cp.contains(i.composedPath()[0])||i.target&&this.Cp.contains(i.target)||this.Mp.Zp())};this.Xf=()=>{t.removeEventListener("touchstart",e)},this.Gf=()=>{t.removeEventListener("mousedown",e)},t.addEventListener("mousedown",e),t.addEventListener("touchstart",e,{passive:!0})}nn()&&(this.Jf=()=>{this.Cp.removeEventListener("dblclick",this.cp)},this.Cp.addEventListener("dblclick",this.cp)),this.Cp.addEventListener("mouseleave",this.Gp.bind(this)),this.Cp.addEventListener("touchstart",this.$p.bind(this),{passive:!0}),bc(this.Cp),this.Cp.addEventListener("mousedown",this.Yp.bind(this)),this.Xp(),this.Cp.addEventListener("touchmove",()=>{},{passive:!1})}Xp(){this.Mp.Jp===void 0&&this.Mp.Qp===void 0&&this.Mp.tv===void 0||(this.Cp.addEventListener("touchstart",t=>this.iv(t.touches),{passive:!0}),this.Cp.addEventListener("touchmove",t=>{if(t.touches.length===2&&this.np!==null&&this.Mp.Qp!==void 0){let e=nl(t.touches[0],t.touches[1])/this.sp;this.Mp.Qp(this.np,e),ge(t)}},{passive:!1}),this.Cp.addEventListener("touchend",t=>{this.iv(t.touches)}))}iv(t){t.length===1&&(this.ep=!1),t.length!==2||this.ep||this.$f?this.nv():this.sv(t)}sv(t){let e=this.Cp.getBoundingClientRect()||{left:0,top:0};this.np={_t:(t[0].clientX-e.left+(t[1].clientX-e.left))/2,ut:(t[0].clientY-e.top+(t[1].clientY-e.top))/2},this.sp=nl(t[0],t[1]),this.Mp.Jp!==void 0&&this.Mp.Jp(),this.Pp()}nv(){this.np!==null&&(this.np=null,this.Mp.tv!==void 0&&this.Mp.tv())}Gp(t){if(this.Qf&&this.Qf(),this.dp(t)||!this.op)return;let e=this.fp(t);this.bp(e,this.Mp.ev),this.op=!nn()}jp(t){let e=on(t.touches,S(this.lp));if(e===null)return;let i=this.fp(t,e);this.mp(i,this.Mp.rv),this.Zf=!0,this.$f=!0}dp(t){return t.sourceCapabilities&&t.sourceCapabilities.firesTouchEvents!==void 0?t.sourceCapabilities.firesTouchEvents:Hi(t)<this.ap+500}mp(t,e){e&&e.call(this.Mp,t)}bp(t,e){e&&e.call(this.Mp,t)}fp(t,e){let i=e||t,n=this.Cp.getBoundingClientRect()||{left:0,top:0};return{clientX:i.clientX,clientY:i.clientY,pageX:i.pageX,pageY:i.pageY,screenX:i.screenX,screenY:i.screenY,localX:i.clientX-n.left,localY:i.clientY-n.top,ctrlKey:t.ctrlKey,altKey:t.altKey,shiftKey:t.shiftKey,metaKey:t.metaKey,hv:!t.type.startsWith("mouse")&&t.type!=="contextmenu"&&t.type!=="click",av:t.type,lv:i.target,yu:t.view,ov:()=>{t.type!=="touchstart"&&ge(t)}}}};function nl(s,t){let e=s.clientX-t.clientX,i=s.clientY-t.clientY;return Math.sqrt(e*e+i*i)}function ge(s){s.cancelable&&s.preventDefault()}function xt(s){return{_t:s.pageX,ut:s.pageY}}function Hi(s){return s.timeStamp||performance.now()}function on(s,t){for(let e=0;e<s.length;++e)if(s[e].identifier===t)return s[e];return null}var no=class{constructor(t,e,i){this.vn=!0,this._v=null,this.uv=null,this.cv=!0,this.dv=null,this.fv=t,this.pv=t.vv()[e],this.mv=t.vv()[i],this.wv=document.createElement("tr"),this.wv.style.height="1px",this.Mv=document.createElement("td"),this.Mv.style.position="relative",this.Mv.style.padding="0",this.Mv.style.margin="0",this.Mv.setAttribute("colspan","3"),this.gv(),this.wv.appendChild(this.Mv),this.cv=this.fv.N().layout.panes.enableResize,this.cv?this.bv():(this._v=null,this.uv=null)}m(){this.uv!==null&&this.uv.m()}Sv(){return this.wv}K_(t){this.vn=t,this.wv.style.display=t?"":"none"}Vt(){return this.vn}xv(){return $({width:this.mv.xv().width,height:1})}Cv(){return $({width:this.mv.Cv().width,height:1*window.devicePixelRatio})}yv(t,e,i){let n=this.Cv();t.fillStyle=this.fv.N().layout.panes.separatorColor,t.fillRect(e,i,n.width,n.height)}Pt(){this.gv(),this.fv.N().layout.panes.enableResize!==this.cv&&(this.cv=this.fv.N().layout.panes.enableResize,this.cv?this.bv():(this._v!==null&&(this.Mv.removeChild(this._v.Pv),this.Mv.removeChild(this._v.kv),this._v=null),this.uv!==null&&(this.uv.m(),this.uv=null)))}bv(){let t=document.createElement("div"),e=t.style;e.position="fixed",e.display="none",e.zIndex="49",e.top="0",e.left="0",e.width="100%",e.height="100%",e.cursor="row-resize",this.Mv.appendChild(t);let i=document.createElement("div"),n=i.style;n.position="absolute",n.zIndex="50",n.top="-4px",n.height="9px",n.width="100%",n.backgroundColor="",n.cursor="row-resize",this.Mv.appendChild(i);let o={Rp:this.Tv.bind(this),ev:this.Rv.bind(this),Kp:this.Dv.bind(this),qp:this.Dv.bind(this),zp:this.Vv.bind(this),Lp:this.Vv.bind(this),Hp:this.Iv.bind(this),Fp:this.Iv.bind(this)};this.uv=new ze(i,o,{Ap:()=>!1,Ep:()=>!0}),this._v={kv:i,Pv:t}}Bv(){let t=this.fv.vv(),e=t.indexOf(this.pv);for(;e>=0&&!t[e].Av().Vt();)e--;return e>=0?t[e]:null}gv(){this.Mv.style.backgroundColor=this.fv.N().layout.panes.separatorColor}Tv(t){this._v!==null&&(this._v.kv.style.backgroundColor=this.fv.N().layout.panes.separatorHoverColor)}Rv(t){this._v!==null&&this.dv===null&&(this._v.kv.style.backgroundColor="")}Dv(t){if(this._v===null)return;let e=this.Bv();if(e===null||!this.mv.Av().Vt())return;let i=e.Av().W_()+this.mv.Av().W_(),n=i/(e.xv().height+this.mv.xv().height),o=30*n;i<=2*o||(this.dv={Ev:t.pageY,Lv:e.Av().W_(),Ov:i-o,zv:i,Nv:n,Fv:o,Wv:e},this._v.Pv.style.display="block")}Vv(t){let e=this.dv;if(e===null)return;let i=(t.pageY-e.Ev)*e.Nv,n=Je(e.Lv+i,e.Fv,e.Ov);e.Wv.Av().H_(n),this.mv.Av().H_(e.zv-n),this.fv.Qt().Ia()}Iv(t){this.dv!==null&&this._v!==null&&(this.dv=null,this._v.Pv.style.display="none")}};function rn(s,t){return s.Hv-t.Hv}function an(s,t,e){let i=(s.Hv-t.Hv)/(s.wt-t.wt);return Math.sign(i)*Math.min(Math.abs(i),e)}var oo=class{constructor(t,e,i,n){this.Uv=null,this.$v=null,this.jv=null,this.qv=null,this.Yv=null,this.Kv=0,this.Zv=0,this.Gv=t,this.Xv=e,this.Jv=i,this.Ps=n}Qv(t,e){if(this.Uv!==null){if(this.Uv.wt===e)return void(this.Uv.Hv=t);if(Math.abs(this.Uv.Hv-t)<this.Ps)return}this.qv=this.jv,this.jv=this.$v,this.$v=this.Uv,this.Uv={wt:e,Hv:t}}we(t,e){if(this.Uv===null||this.$v===null||e-this.Uv.wt>50)return;let i=0,n=an(this.Uv,this.$v,this.Xv),o=rn(this.Uv,this.$v),r=[n],a=[o];if(i+=o,this.jv!==null){let h=an(this.$v,this.jv,this.Xv);if(Math.sign(h)===Math.sign(n)){let c=rn(this.$v,this.jv);if(r.push(h),a.push(c),i+=c,this.qv!==null){let u=an(this.jv,this.qv,this.Xv);if(Math.sign(u)===Math.sign(n)){let d=rn(this.jv,this.qv);r.push(u),a.push(d),i+=d}}}}let l=0;for(let h=0;h<r.length;++h)l+=a[h]/i*r[h];Math.abs(l)<this.Gv||(this.Yv={Hv:t,wt:e},this.Zv=l,this.Kv=(function(h,c){let u=Math.log(c);return Math.log(1*u/-h)/u})(Math.abs(l),this.Jv))}td(t){let e=S(this.Yv),i=this.tm(t);return e.Hv+this.Zv*(Math.pow(this.Jv,i)-1)/Math.log(this.Jv)}sr(t){this.Yv!==null&&(this.Yv.Hv=this.Yv.Hv-t)}Qc(t){return this.Yv===null||this.tm(t)===this.Kv}tm(t){let e=S(this.Yv),i=Math.max(0,t-e.wt);return Math.min(i,this.Kv)}},ro=class{constructor(t,e){this.im=void 0,this.nm=void 0,this.sm=void 0,this.vn=!1,this.rm=t,this.hm=e,this.am()}Pt(){this.am()}lm(){this.im&&this.rm.removeChild(this.im),this.nm&&this.rm.removeChild(this.nm),this.im=void 0,this.nm=void 0}om(){return this.vn!==this._m()||this.sm!==this.um()}um(){return this.hm.Qt().Xi().J(this.hm.N().layout.textColor)>160?"dark":"light"}_m(){return this.hm.N().layout.attributionLogo}dm(){let t=new URL(location.href);return t.hostname?"&utm_source="+t.hostname+t.pathname:""}am(){this.om()&&(this.lm(),this.vn=this._m(),this.vn&&(this.sm=this.um(),this.nm=document.createElement("style"),this.nm.innerText="a#tv-attr-logo{--fill:#131722;--stroke:#fff;position:absolute;left:10px;bottom:10px;height:19px;width:35px;margin:0;padding:0;border:0;z-index:3;}a#tv-attr-logo[data-dark]{--fill:#D1D4DC;--stroke:#131722;}",this.im=document.createElement("a"),this.im.href=`https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart${this.dm()}&utm_content=lwc-5.4.0`,this.im.title="Charting by TradingView",this.im.id="tv-attr-logo",this.im.target="_blank",this.im.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="35" height="19" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="var(--stroke)" d="M2 0H0v10h6v9h21.4l.5-1.3 6-15 1-2.7H23.7l-.5 1.3-.2.6a5 5 0 0 0-7-.9V0H2Zm20 17h4l5.2-13 .8-2h-7l-1 2.5-.2.5-1.5 3.8-.3.7V17Zm-.8-10a3 3 0 0 0 .7-2.7A3 3 0 1 0 16.8 7h4.4ZM14 7V2H2v6h6v9h4V7h2Z"/><path fill="var(--fill)" d="M14 2H2v6h6v9h6V2Zm12 15h-7l6-15h7l-6 15Zm-7-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></g><defs><clipPath id="a"><path fill="var(--stroke)" d="M0 0h35v19H0z"/></clipPath></defs></svg>',this.im.toggleAttribute("data-dark",this.sm==="dark"),this.rm.appendChild(this.nm),this.rm.appendChild(this.im)))}};function oe(s,t){let e=S(s.ownerDocument).createElement("canvas");s.appendChild(e);let i=Ys(e,{type:"device-pixel-content-box",options:{allowResizeObserver:!0},transform:(n,o)=>(function(r,a,l){let h=r.width===0&&r.height===0?$({width:Math.round(a.width*l),height:Math.round(a.height*l)}):r;return $({width:Math.max(h.width,a.width),height:Math.max(h.height,a.height)})})(n,o,window.devicePixelRatio)});return i.resizeCanvasElement(t),i}function re(s){s.width=1,s.height=1,s.getContext("2d")?.clearRect(0,0,1,1)}function Ki(s,t,e,i){s.Yh&&s.Yh(t,e,i)}function Ge(s,t,e,i){s.st(t,e,i)}function ao(s,t,e,i){Rl(s(e,i),t,i)}function Rl(s,t,e){for(let i of s){let n=i.Tt(e);n!==null&&t(n)}}function ln(s,t){return e=>(function(i){return i.Ft!==void 0})(e)?(e.Ft()?.wl()??"")!==t?[]:e.nl?.(s)??[]:[]}function ol(s,t,e,i){if(!s.length)return;let n=0,o=s[0].$t(i,!0),r=t===1?e/2-(s[0].Hi()-o/2):s[0].Hi()-o/2-e/2;r=Math.max(0,r);for(let a=1;a<s.length;a++){let l=s[a],h=s[a-1],c=h.$t(i,!1),u=l.Hi(),d=h.Hi();if(t===1?u>d-c:u<d+c){let m=d-c*t;l.Ui(m);let f=m-t*c/2;if((t===1?f<0:f>e)&&r>0){let g=t===1?-1-f:f-e,x=Math.min(g,r);for(let v=n;v<s.length;v++)s[v].Ui(s[v].Hi()+t*x);r-=x}}else n=a,r=t===1?d-c-u:u-(d+c)}}var cs=class{constructor(t,e,i,n){this.Ki=null,this.fm=null,this.pm=!1,this.vm=new Se(200),this.wm=null,this.Mm=0,this.gm=!1,this.bm=()=>{this.gm||this.yt.Sm().Qt().wr()},this.xm=()=>{this.gm||this.yt.Sm().Qt().wr()},this.yt=t,this.yn=e,this.Do=e.layout,this.kd=i,this.Cm=n==="left",this.ym=ln("normal",n),this.Pm=ln("top",n),this.km=ln("bottom",n),this.Mv=document.createElement("div"),this.Mv.style.height="100%",this.Mv.style.overflow="hidden",this.Mv.style.width="25px",this.Mv.style.left="0",this.Mv.style.position="relative",this.Tm=oe(this.Mv,$({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm);let o=this.Tm.canvasElement;o.style.position="absolute",o.style.zIndex="1",o.style.left="0",o.style.top="0",this.Rm=oe(this.Mv,$({width:16,height:16})),this.Rm.subscribeSuggestedBitmapSizeChanged(this.xm);let r=this.Rm.canvasElement;r.style.position="absolute",r.style.zIndex="2",r.style.left="0",r.style.top="0";let a={Kp:this.Dv.bind(this),qp:this.Dv.bind(this),zp:this.Vv.bind(this),Lp:this.Vv.bind(this),Zp:this.Dm.bind(this),Hp:this.Iv.bind(this),Fp:this.Iv.bind(this),Sp:this.Vm.bind(this),wp:this.Vm.bind(this),Rp:this.Im.bind(this),ev:this.Rv.bind(this)};this.uv=new ze(this.Rm.canvasElement,a,{Ap:()=>!this.yn.handleScroll.vertTouchDrag,Ep:()=>!0})}m(){this.uv.m(),this.Rm.unsubscribeSuggestedBitmapSizeChanged(this.xm),re(this.Rm.canvasElement),this.Rm.dispose(),this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),re(this.Tm.canvasElement),this.Tm.dispose(),this.Ki!==null&&this.Ki.u_().u(this),this.Ki=null}Sv(){return this.Mv}P(){return this.Do.fontSize}Bm(){let t=this.kd.N();return this.wm!==t.k&&(this.vm.zs(),this.wm=t.k),t}Am(){if(this.Ki===null)return 0;let t=0,e=this.Bm(),i=S(this.Tm.canvasElement.getContext("2d",{colorSpace:this.yt.Sm().N().layout.colorSpace}));i.save();let n=this.Ki.zl();i.font=this.Em(),n.length>0&&(t=Math.max(this.vm.Vi(i,n[0].ro),this.vm.Vi(i,n[n.length-1].ro)));let o=this.Lm();for(let h=o.length;h--;){let c=this.vm.Vi(i,o[h].ri());c>t&&(t=c)}let r=this.Ki.Lt();if(r!==null&&this.fm!==null&&(a=this.yn.crosshair).mode!==2&&a.horzLine.visible&&a.horzLine.labelVisible){let h=this.Ki.Tn(1,r),c=this.Ki.Tn(this.fm.height-2,r);t=Math.max(t,this.vm.Vi(i,this.Ki.Ji(Math.floor(Math.min(h,c))+.11111111111111,r)),this.vm.Vi(i,this.Ki.Ji(Math.ceil(Math.max(h,c))-.11111111111111,r)))}var a;i.restore();let l=t||34;return so(Math.ceil(e.S+e.C+e.I+e.B+5+l))}Om(t){this.fm!==null&&yt(this.fm,t)||(this.fm=t,this.gm=!0,this.Tm.resizeCanvasElement(t),this.Rm.resizeCanvasElement(t),this.gm=!1,this.Mv.style.width=`${t.width}px`,this.Mv.style.height=`${t.height}px`)}zm(){return S(this.fm).width}un(t){this.Ki!==t&&(this.Ki!==null&&this.Ki.u_().u(this),this.Ki=t,t.u_().i(this.Mo.bind(this),this))}Ft(){return this.Ki}zs(){let t=this.yt.Av();this.yt.Sm().Qt().ou(t,S(this.Ft()))}Nm(t){if(this.fm===null)return;let e={colorSpace:this.yt.Sm().N().layout.colorSpace};if(t!==1){this.Fm(),this.Tm.applySuggestedBitmapSize();let n=At(this.Tm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Wm(o),this.Hm(o)}),this.yt.Um(n,this.km),this.$m(n),this.yt.Um(n,this.ym),this.jm(n))}this.Rm.applySuggestedBitmapSize();let i=At(this.Rm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.qm(i),this.yt.Um(i,this.Pm))}Cv(){return this.Tm.bitmapSize}yv(t,e,i,n){let o=this.Cv();if(o.width>0&&o.height>0&&(t.drawImage(this.Tm.canvasElement,e,i),n)){let r=this.Rm.canvasElement;t.drawImage(r,e,i)}}Pt(){this.Ki?.zl()}Dv(t){if(this.Ki===null||this.Ki.Gi()||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.Sm().Qt(),i=this.yt.Av();this.pm=!0,e.iu(i,this.Ki,t.localY)}Vv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.Sm().Qt(),i=this.yt.Av(),n=this.Ki;e.nu(i,n,t.localY)}Dm(){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let t=this.yt.Sm().Qt(),e=this.yt.Av(),i=this.Ki;this.pm&&(this.pm=!1,t.su(e,i))}Iv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.Sm().Qt(),i=this.yt.Av();this.pm=!1,e.su(i,this.Ki)}Vm(t){this.yn.handleScale.axisDoubleClickReset.price&&this.zs()}Im(t){this.Ki!==null&&(!this.yt.Sm().Qt().N().handleScale.axisPressedMouseMove.price||this.Ki.qe()||this.Ki.Fo()||this.Ym(1))}Rv(t){this.Ym(0)}Lm(){let t=[],e=this.Ki===null?void 0:this.Ki;return(i=>{for(let n=0;n<i.length;++n){let o=i[n].qn(this.yt.Av(),e);for(let r=0;r<o.length;r++)t.push(o[r])}})(this.yt.Av().Dt()),t}Wm({context:t,bitmapSize:e}){let{width:i,height:n}=e,o=this.yt.Av().Qt(),r=o.$(),a=o.vf();r===a?ps(t,0,0,i,n,r):Ml(t,0,0,i,n,r,a)}Hm({context:t,bitmapSize:e,horizontalPixelRatio:i}){if(this.fm===null||this.Ki===null||!this.Ki.N().borderVisible)return;t.fillStyle=this.Ki.N().borderColor;let n=Math.max(1,Math.floor(this.Bm().S*i)),o;o=this.Cm?e.width-n:0,t.fillRect(o,0,n,e.height)}$m(t){if(this.fm===null||this.Ki===null)return;let e=this.Ki.zl(),i=this.Ki.N(),n=this.Bm(),o=this.Cm?this.fm.width-n.C:0;i.borderVisible&&i.ticksVisible&&t.useBitmapCoordinateSpace(({context:r,horizontalPixelRatio:a,verticalPixelRatio:l})=>{r.fillStyle=i.borderColor;let h=Math.max(1,Math.floor(l)),c=Math.floor(.5*l),u=Math.round(n.C*a);r.beginPath();for(let d of e)r.rect(Math.floor(o*a),Math.round(d.Bl*l)-c,u,h);r.fill()}),t.useMediaCoordinateSpace(({context:r})=>{r.font=this.Em(),r.fillStyle=i.textColor??this.Do.textColor,r.textAlign=this.Cm?"right":"left",r.textBaseline="middle";let a=this.Cm?Math.round(o-n.I):Math.round(o+n.C+n.I),l=e.map(h=>this.vm.Di(r,h.ro));for(let h=e.length;h--;){let c=e[h];r.fillText(c.ro,a,c.Bl+l[h])}})}Fm(){if(this.fm===null||this.Ki===null)return;let t=this.fm.height/2,e=[],i=this.Ki.Dt().slice(),n=this.yt.Av(),o=this.Bm();this.Ki===n.Gs()&&this.yt.Av().Dt().forEach(l=>{n.Zs(l)&&i.push(l)});let r=this.Ki.Tl()[0],a=this.Ki;i.forEach(l=>{let h=l.qn(n,a);h.forEach(c=>{c.$i()&&c.Wi()===null&&(c.Ui(null),e.push(c))}),r===l&&h.length>0&&(t=h[0].Ai())}),this.Ki.N().alignLabels&&this.Km(e,o,t)}Km(t,e,i){if(this.fm===null)return;let n=t.filter(r=>r.Ai()<=i),o=t.filter(r=>r.Ai()>i);n.sort((r,a)=>a.Ai()-r.Ai()),n.length&&o.length&&o.push(n[0]),o.sort((r,a)=>r.Ai()-a.Ai());for(let r of t){let a=Math.floor(r.$t(e)/2),l=r.Ai();l>-a&&l<a&&r.Ui(a),l>this.fm.height-a&&l<this.fm.height+a&&r.Ui(this.fm.height-a)}ol(n,1,this.fm.height,e),ol(o,-1,this.fm.height,e)}jm(t){if(this.fm===null)return;let e=this.Lm(),i=this.Bm(),n=this.Cm?"right":"left";e.forEach(o=>{o.ji()&&o.Tt(S(this.Ki)).st(t,i,this.vm,n)})}qm(t){if(this.fm===null||this.Ki===null)return;let e=this.yt.Sm().Qt(),i=[],n=this.yt.Av(),o=e.zd().qn(n,this.Ki);o.length&&i.push(o);let r=this.Bm(),a=this.Cm?"right":"left";i.forEach(l=>{l.forEach(h=>{h.Tt(S(this.Ki)).st(t,r,this.vm,a)})})}Ym(t){this.Mv.style.cursor=t===1?"ns-resize":"default"}Mo(){let t=this.Am();this.Mm<t&&this.yt.Sm().Qt().Ia(),this.Mm=t}Em(){return Xi(this.Do.fontSize,this.Do.fontFamily)}};function yc(s,t){return s.ea?.(t)??[]}function hn(s,t){return s.jn?.(t)??[]}function rl(s,t){return s.cn?.(t)??[]}function xc(s,t){return s.sa?.(t)??[]}var lo=class s{constructor(t,e){this.fm=$({width:0,height:0}),this.Zm=null,this.Gm=null,this.Xm=null,this.Jm=null,this.Qm=!1,this.tw=new N,this.iw=new N,this.nw=0,this.sw=!1,this.ew=null,this.rw=!1,this.hw=null,this.aw=null,this.gm=!1,this.bm=()=>{this.gm||this.lw===null||this.sn().wr()},this.xm=()=>{this.gm||this.lw===null||this.sn().wr()},this.hm=t,this.lw=e,this.lw.Mu().i(this.ow.bind(this),this,!0),this._w=document.createElement("td"),this._w.style.padding="0",this._w.style.position="relative";let i=document.createElement("div");i.style.width="100%",i.style.height="100%",i.style.position="relative",i.style.overflow="hidden",this.uw=document.createElement("td"),this.uw.style.padding="0",this.cw=document.createElement("td"),this.cw.style.padding="0",this._w.appendChild(i),this.Tm=oe(i,$({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm);let n=this.Tm.canvasElement;n.style.position="absolute",n.style.zIndex="1",n.style.left="0",n.style.top="0",this.Rm=oe(i,$({width:16,height:16})),this.Rm.subscribeSuggestedBitmapSizeChanged(this.xm);let o=this.Rm.canvasElement;o.style.position="absolute",o.style.zIndex="2",o.style.left="0",o.style.top="0",this.wv=document.createElement("tr"),this.wv.appendChild(this.uw),this.wv.appendChild(this._w),this.wv.appendChild(this.cw),this.dw(),this.uv=new ze(this.Rm.canvasElement,this,{Ap:()=>this.ew===null&&!this.hm.N().handleScroll.vertTouchDrag,Ep:()=>this.ew===null&&!this.hm.N().handleScroll.horzTouchDrag})}m(){this.Zm!==null&&this.Zm.m(),this.Gm!==null&&this.Gm.m(),this.Xm=null,this.Rm.unsubscribeSuggestedBitmapSizeChanged(this.xm),re(this.Rm.canvasElement),this.Rm.dispose(),this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),re(this.Tm.canvasElement),this.Tm.dispose(),this.lw!==null&&(this.lw.Mu().u(this),this.lw.m()),this.uv.m()}Av(){return S(this.lw)}fw(t){this.lw!==null&&this.lw.Mu().u(this),this.lw=t,this.lw!==null&&this.lw.Mu().i(s.prototype.ow.bind(this),this,!0),this.dw()}pw(t){t?(this.Xm=this.Xm??new ro(this._w,this.hm),this.Xm.Pt()):(this.Xm?.lm(),this.Xm=null)}Sm(){return this.hm}Sv(){return this.wv}dw(){if(this.lw!==null&&(this.mw(),this.sn().Jn().length!==0)){if(this.Zm!==null){let t=this.lw.Q_();this.Zm.un(S(t))}if(this.Gm!==null){let t=this.lw.tu();this.Gm.un(S(t))}}}ww(){this.Zm!==null&&this.Zm.Pt(),this.Gm!==null&&this.Gm.Pt()}W_(){return this.lw!==null?this.lw.W_():0}H_(t){this.lw&&this.lw.H_(t)}Rp(t){if(!this.lw)return;this.Mw();let e=t.localX,i=t.localY;this.gw(e,i,t)}Kp(t){this.Mw(),this.bw(),this.gw(t.localX,t.localY,t)}Dp(t){if(!this.lw)return;this.Mw();let e=t.localX,i=t.localY;this.gw(e,i,t)}Up(t){this.lw!==null&&(this.Mw(),this.gw(t.localX,t.localY,t),this.Sw(t))}Sp(t){this.lw!==null&&this.xw(this.iw,t)}wp(t){this.Sp(t)}zp(t){this.Mw(),this.Cw(t),this.gw(t.localX,t.localY,t)}Hp(t){this.lw!==null&&(this.Mw(),this.sw=!1,this.yw(t))}Wp(t){this.lw!==null&&this.Sw(t)}rv(t){if(this.sw=!0,this.ew===null){let e={x:t.localX,y:t.localY};this.Pw(e,e,t)}}ev(t){this.lw!==null&&(this.Mw(),this.lw.Qt().Ed(null),this.kw())}Tw(){return this.tw}Rw(){return this.iw}Jp(){this.nw=1,this.sn().cs()}Qp(t,e){if(!this.hm.N().handleScale.pinch)return;let i=5*(e-this.nw);this.nw=e,this.sn().Kd(t._t,i)}qp(t){this.sw=!1,this.rw=this.ew!==null,this.bw();let e=this.sn().zd();this.ew!==null&&e.Vt()&&(this.hw={x:e.ni(),y:e.si()},this.ew={x:t.localX,y:t.localY})}Lp(t){if(this.lw===null)return;let e=t.localX,i=t.localY;if(this.ew!==null){this.rw=!1;let n=S(this.hw),o=n.x+(e-this.ew.x),r=n.y+(i-this.ew.y);return void this.gw(o,r,t)}this.Cw(t)}Fp(t){this.Sm().N().trackingMode.exitMode===0&&(this.rw=!0),this.Dw(),this.yw(t)}Qs(t,e){let i=this.lw;return i===null?null:kl(i,t,e)}Vw(t,e){S(e==="left"?this.Zm:this.Gm).Om($({width:t,height:this.fm.height}))}xv(){return this.fm}Om(t){yt(this.fm,t)||(this.fm=t,this.gm=!0,this.Tm.resizeCanvasElement(t),this.Rm.resizeCanvasElement(t),this.gm=!1,this._w.style.width=t.width+"px",this._w.style.height=t.height+"px")}Iw(){let t=S(this.lw);t.X_(t.Q_()),t.X_(t.tu());for(let e of t.Tl())if(t.Zs(e)){let i=e.Ft();i!==null&&t.X_(i),e.Nn()}for(let e of t.bu())e.Nn()}Cv(){return this.Tm.bitmapSize}yv(t,e,i,n){let o=this.Cv();if(o.width>0&&o.height>0&&(t.drawImage(this.Tm.canvasElement,e,i),n)){let r=this.Rm.canvasElement;t!==null&&t.drawImage(r,e,i)}}Nm(t){if(t===0||this.lw===null||(t>1&&this.Iw(),!this.lw.Vt()))return;this.Zm!==null&&this.Zm.Nm(t),this.Gm!==null&&this.Gm.Nm(t);let e={colorSpace:this.hm.N().layout.colorSpace};if(t!==1){this.Tm.applySuggestedBitmapSize();let n=At(this.Tm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Wm(o)}),this.lw&&(this.Bw(n,yc),this.Aw(n),this.Bw(n,hn),this.Bw(n,rl)))}this.Rm.applySuggestedBitmapSize();let i=At(this.Rm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.Ew(i),this.Bw(i,xc),this.Bw(i,rl))}Lw(){return this.Zm}Ow(){return this.Gm}Um(t,e){this.Bw(t,e)}ow(){this.lw!==null&&this.lw.Mu().u(this),this.lw=null}Sw(t){this.xw(this.tw,t)}xw(t,e){let i=e.localX,n=e.localY;t.v()&&t.p(this.sn().At().Ec(i),{x:i,y:n},e)}Wm({context:t,bitmapSize:e}){let{width:i,height:n}=e,o=this.sn(),r=o.$(),a=o.vf();r===a?ps(t,0,0,i,n,a):Ml(t,0,0,i,n,r,a)}Aw(t){let e=S(this.lw),i=e.gu().Mr().Tt(e);i!==null&&i.st(t,!1)}Ew(t){this.zw(t,hn,Ge,this.sn().zd())}Bw(t,e){let i=S(this.lw),n=e===hn?this.Nw():null,o=n===null?null:this.Fw(n,i),r=i.bu();if(o===null||n===null){let h=i.cu();return this.Ww(t,e,Ki,r,h),void this.Ww(t,e,Ge,r,h)}let a=i.Dt(),l=h=>h===n?o.tl:void 0;this.Ww(t,e,Ki,r,a,l),this.Ww(t,e,Ge,r,a,l),this.zw(t,e,Ki,n,o.sa),this.zw(t,e,Ge,n,o.sa)}Ww(t,e,i,n,o,r){for(let a of n)this.zw(t,e,i,a);if(r!==void 0)for(let a of o)this.zw(t,e,i,a,r(a));else for(let a of o)this.zw(t,e,i,a)}Nw(){let t=S(this.lw),e=t.Qt().fu()?.du;if(!t.Qt().N().hoveredSeriesOnTop||e===void 0)return null;for(let i of t.Dt())if(i===e)return i;return null}Fw(t,e){let i=t.Qa?.(e)??null;return i===null||i.sa.length===0?null:i}zw(t,e,i,n,o){let r=S(this.lw),a=r.Qt().fu(),l=a!==null&&a.du===n,h=a!==null&&l&&a.xu!==void 0?a.xu.ne:void 0,c=u=>i(u,t,l,h);o===void 0?ao(e,c,n,r):Rl(o,c,r)}mw(){if(this.lw===null)return;let t=this.hm,e=this.lw.Q_().N().visible,i=this.lw.tu().N().visible;e||this.Zm===null||(this.uw.removeChild(this.Zm.Sv()),this.Zm.m(),this.Zm=null),i||this.Gm===null||(this.cw.removeChild(this.Gm.Sv()),this.Gm.m(),this.Gm=null);let n=t.Qt().hf();e&&this.Zm===null&&(this.Zm=new cs(this,t.N(),n,"left"),this.uw.appendChild(this.Zm.Sv())),i&&this.Gm===null&&(this.Gm=new cs(this,t.N(),n,"right"),this.cw.appendChild(this.Gm.Sv()))}Hw(t){return t.hv&&this.sw||this.ew!==null}gw(t,e,i){t=Math.max(0,Math.min(t,this.fm.width-1)),e=Math.max(0,Math.min(e,this.fm.height-1)),this.sn().if(t,e,i,S(this.lw))}kw(){this.sn().sf()}Dw(){this.rw&&(this.ew=null,this.kw())}Pw(t,e,i){this.ew=t,this.rw=!1,this.gw(e.x,e.y,i);let n=this.sn().zd();this.hw={x:n.ni(),y:n.si()}}sn(){return this.hm.Qt()}yw(t){if(!this.Qm)return;let e=this.sn(),i=this.Av();if(e.hu(i,i.kn()),this.Jm=null,this.Qm=!1,e.Jd(),this.aw!==null){let n=performance.now(),o=e.At();this.aw.we(o.Wc(),n),this.aw.Qc(n)||e.ps(this.aw)}}Mw(){this.ew=null}bw(){if(this.lw){if(this.sn().cs(),document.activeElement!==document.body&&document.activeElement!==document.documentElement)S(document.activeElement).blur();else{let t=document.getSelection();t!==null&&t.removeAllRanges()}!this.lw.kn().Gi()&&this.sn().At().Gi()}}Cw(t){if(this.lw===null)return;let e=this.sn(),i=e.At();if(i.Gi())return;let n=this.hm.N(),o=n.handleScroll,r=n.kineticScroll;if((!o.pressedMouseMove||t.hv)&&(!o.horzTouchDrag&&!o.vertTouchDrag||!t.hv))return;let a=this.lw.kn(),l=performance.now();if(this.Jm!==null||this.Hw(t)||(this.Jm={x:t.clientX,y:t.clientY,Bf:l,Uw:t.localX,$w:t.localY}),this.Jm!==null&&!this.Qm&&(this.Jm.x!==t.clientX||this.Jm.y!==t.clientY)){if(t.hv&&r.touch||!t.hv&&r.mouse){let h=i.gl();this.aw=new oo(.2/h,7/h,.997,15/h),this.aw.Qv(i.Hc(),this.Jm.Bf)}else this.aw=null;a.Gi()||e.eu(this.lw,a,t.localY),e.Gd(t.localX),this.Qm=!0}this.Qm&&(a.Gi()||e.ru(this.lw,a,t.localY),e.Xd(t.localX),this.aw!==null&&this.aw.Qv(i.Hc(),l))}},us=class{constructor(t,e,i,n,o){this.xt=!0,this.fm=$({width:0,height:0}),this.bm=()=>this.Nm(3),this.Cm=t==="left",this.kd=i.hf,this.yn=e,this.jw=n,this.qw=o,this.Mv=document.createElement("div"),this.Mv.style.width="25px",this.Mv.style.height="100%",this.Mv.style.overflow="hidden",this.Tm=oe(this.Mv,$({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm)}m(){this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),re(this.Tm.canvasElement),this.Tm.dispose()}Sv(){return this.Mv}xv(){return this.fm}Om(t){yt(this.fm,t)||(this.fm=t,this.Tm.resizeCanvasElement(t),this.Mv.style.width=`${t.width}px`,this.Mv.style.height=`${t.height}px`,this.xt=!0)}Nm(t){if(t<3&&!this.xt||this.fm.width===0||this.fm.height===0)return;this.xt=!1,this.Tm.applySuggestedBitmapSize();let e=At(this.Tm,{colorSpace:this.yn.layout.colorSpace});e!==null&&e.useBitmapCoordinateSpace(i=>{this.Wm(i),this.Hm(i)})}Cv(){return this.Tm.bitmapSize}yv(t,e,i){let n=this.Cv();n.width>0&&n.height>0&&t.drawImage(this.Tm.canvasElement,e,i)}Hm({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(!this.jw())return;t.fillStyle=this.yn.timeScale.borderColor;let o=Math.floor(this.kd.N().S*i),r=Math.floor(this.kd.N().S*n),a=this.Cm?e.width-o:0;t.fillRect(a,0,o,r)}Wm({context:t,bitmapSize:e}){ps(t,0,0,e.width,e.height,this.qw())}};function Ao(s){return t=>t.sl?.(s)??[]}var Cc=Ao("normal"),Mc=Ao("top"),Sc=Ao("bottom"),ho=class{constructor(t,e){this.Yw=null,this.Kw=null,this.M=null,this.Zw=!1,this.fm=$({width:0,height:0}),this.Gw=new N,this.vm=new Se(5),this.gm=!1,this.bm=()=>{this.gm||this.hm.Qt().wr()},this.xm=()=>{this.gm||this.hm.Qt().wr()},this.hm=t,this.Tu=e,this.yn=t.N().layout,this.im=document.createElement("tr"),this.Xw=document.createElement("td"),this.Xw.style.padding="0",this.Jw=document.createElement("td"),this.Jw.style.padding="0",this.Mv=document.createElement("td"),this.Mv.style.height="25px",this.Mv.style.padding="0",this.Qw=document.createElement("div"),this.Qw.style.width="100%",this.Qw.style.height="100%",this.Qw.style.position="relative",this.Qw.style.overflow="hidden",this.Mv.appendChild(this.Qw),this.Tm=oe(this.Qw,$({width:16,height:16})),this.Tm.subscribeSuggestedBitmapSizeChanged(this.bm);let i=this.Tm.canvasElement;i.style.position="absolute",i.style.zIndex="1",i.style.left="0",i.style.top="0",this.Rm=oe(this.Qw,$({width:16,height:16})),this.Rm.subscribeSuggestedBitmapSizeChanged(this.xm);let n=this.Rm.canvasElement;n.style.position="absolute",n.style.zIndex="2",n.style.left="0",n.style.top="0",this.im.appendChild(this.Xw),this.im.appendChild(this.Mv),this.im.appendChild(this.Jw),this.tM(),this.hm.Qt().F_().i(this.tM.bind(this),this),this.uv=new ze(this.Rm.canvasElement,this,{Ap:()=>!0,Ep:()=>!this.hm.N().handleScroll.horzTouchDrag})}m(){this.uv.m(),this.Yw!==null&&this.Yw.m(),this.Kw!==null&&this.Kw.m(),this.Rm.unsubscribeSuggestedBitmapSizeChanged(this.xm),re(this.Rm.canvasElement),this.Rm.dispose(),this.Tm.unsubscribeSuggestedBitmapSizeChanged(this.bm),re(this.Tm.canvasElement),this.Tm.dispose()}Sv(){return this.im}iM(){return this.Yw}nM(){return this.Kw}Kp(t){if(this.Zw)return;this.Zw=!0;let e=this.hm.Qt();!e.At().Gi()&&this.hm.N().handleScale.axisPressedMouseMove.time&&e.Yd(t.localX)}qp(t){this.Kp(t)}Zp(){let t=this.hm.Qt();!t.At().Gi()&&this.Zw&&(this.Zw=!1,this.hm.N().handleScale.axisPressedMouseMove.time&&t.tf())}zp(t){let e=this.hm.Qt();!e.At().Gi()&&this.hm.N().handleScale.axisPressedMouseMove.time&&e.Qd(t.localX)}Lp(t){this.zp(t)}Hp(){this.Zw=!1;let t=this.hm.Qt();t.At().Gi()&&!this.hm.N().handleScale.axisPressedMouseMove.time||t.tf()}Fp(){this.Hp()}Sp(){this.hm.N().handleScale.axisDoubleClickReset.time&&this.hm.Qt().ws()}wp(){this.Sp()}Rp(){this.hm.Qt().N().handleScale.axisPressedMouseMove.time&&this.Ym(1)}ev(){this.Ym(0)}xv(){return this.fm}sM(){return this.Gw}eM(t,e,i){yt(this.fm,t)||(this.fm=t,this.gm=!0,this.Tm.resizeCanvasElement(t),this.Rm.resizeCanvasElement(t),this.gm=!1,this.Mv.style.width=`${t.width}px`,this.Mv.style.height=`${t.height}px`,this.Gw.p(t)),this.Yw!==null&&this.Yw.Om($({width:e,height:t.height})),this.Kw!==null&&this.Kw.Om($({width:i,height:t.height}))}rM(){let t=this.hM();return Math.ceil(t.S+t.C+t.P+t.A+t.V+t.aM)}Pt(){this.hm.Qt().At().zl()}Cv(){return this.Tm.bitmapSize}yv(t,e,i,n){let o=this.Cv();if(o.width>0&&o.height>0&&(t.drawImage(this.Tm.canvasElement,e,i),n)){let r=this.Rm.canvasElement;t.drawImage(r,e,i)}}Nm(t){if(t===0)return;let e={colorSpace:this.yn.colorSpace};if(t!==1){this.Tm.applySuggestedBitmapSize();let n=At(this.Tm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Wm(o),this.Hm(o),this.lM(n,Sc)}),this.$m(n),this.lM(n,Cc)),this.Yw!==null&&this.Yw.Nm(t),this.Kw!==null&&this.Kw.Nm(t)}this.Rm.applySuggestedBitmapSize();let i=At(this.Rm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.oM([...this.hm.Qt().Jn(),this.hm.Qt().zd()],i),this.lM(i,Mc))}lM(t,e){let i=this.hm.Qt().Jn();for(let n of i)ao(e,o=>Ki(o,t,!1,void 0),n,void 0);for(let n of i)ao(e,o=>Ge(o,t,!1,void 0),n,void 0)}Wm({context:t,bitmapSize:e}){ps(t,0,0,e.width,e.height,this.hm.Qt().vf())}Hm({context:t,bitmapSize:e,verticalPixelRatio:i}){if(this.hm.N().timeScale.borderVisible){t.fillStyle=this._M();let n=Math.max(1,Math.floor(this.hM().S*i));t.fillRect(0,0,e.width,n)}}$m(t){let e=this.hm.Qt().At(),i=e.zl();if(!i||i.length===0)return;let n=this.Tu.maxTickMarkWeight(i),o=this.hM(),r=e.N();r.borderVisible&&r.ticksVisible&&t.useBitmapCoordinateSpace(({context:a,horizontalPixelRatio:l,verticalPixelRatio:h})=>{a.strokeStyle=this._M(),a.fillStyle=this._M();let c=Math.max(1,Math.floor(l)),u=Math.floor(.5*l);a.beginPath();let d=Math.round(o.C*h);for(let m=i.length;m--;){let f=Math.round(i[m].coord*l);a.rect(f-u,0,c,d)}a.fill()}),t.useMediaCoordinateSpace(({context:a})=>{let l=o.S+o.C+o.A+o.P/2;a.textAlign="center",a.textBaseline="middle",a.fillStyle=this.H(),a.font=this.Em();for(let h of i)if(h.weight<n){let c=h.needAlignCoordinate?this.uM(a,h.coord,h.label):h.coord;a.fillText(h.label,c,l)}this.hm.N().timeScale.allowBoldLabels&&(a.font=this.cM());for(let h of i)if(h.weight>=n){let c=h.needAlignCoordinate?this.uM(a,h.coord,h.label):h.coord;a.fillText(h.label,c,l)}})}uM(t,e,i){let n=this.vm.Vi(t,i),o=n/2,r=Math.floor(e-o)+.5;return r<0?e+=Math.abs(0-r):r+n>this.fm.width&&(e-=Math.abs(this.fm.width-(r+n))),e}oM(t,e){let i=this.hM();for(let n of t)for(let o of n.dn())o.Tt().st(e,i)}_M(){return this.hm.N().timeScale.borderColor}H(){return this.yn.textColor}F(){return this.yn.fontSize}Em(){return Xi(this.F(),this.yn.fontFamily)}cM(){return Xi(this.F(),this.yn.fontFamily,"bold")}hM(){this.M===null&&(this.M={S:1,L:NaN,A:NaN,V:NaN,tn:NaN,C:5,P:NaN,k:"",Qi:new Se,aM:0});let t=this.M,e=this.Em();if(t.k!==e){let i=this.F();t.P=i,t.k=e,t.A=3*i/12,t.V=3*i/12,t.tn=9*i/12,t.L=0,t.aM=4*i/12,t.Qi.zs()}return this.M}Ym(t){this.Mv.style.cursor=t===1?"ew-resize":"default"}tM(){let t=this.hm.Qt(),e=t.N();e.leftPriceScale.visible||this.Yw===null||(this.Xw.removeChild(this.Yw.Sv()),this.Yw.m(),this.Yw=null),e.rightPriceScale.visible||this.Kw===null||(this.Jw.removeChild(this.Kw.Sv()),this.Kw.m(),this.Kw=null);let i={hf:this.hm.Qt().hf()},n=()=>e.leftPriceScale.borderVisible&&t.At().N().borderVisible,o=()=>t.vf();e.leftPriceScale.visible&&this.Yw===null&&(this.Yw=new us("left",e,i,n,o),this.Xw.appendChild(this.Yw.Sv())),e.rightPriceScale.visible&&this.Kw===null&&(this.Kw=new us("right",e,i,n,o),this.Jw.appendChild(this.Kw.Sv()))}},_c=!!Le&&!(!navigator.userAgentData||!Array.isArray(navigator.userAgentData.brands))&&navigator.userAgentData.brands.some(s=>s.brand.includes("Chromium"))&&!!Le&&(navigator?.userAgentData?.platform?navigator.userAgentData.platform==="Windows":navigator.userAgent.toLowerCase().indexOf("win")>=0),co=class{constructor(t,e,i){var n;this.dM=[],this.fM=[],this.pM=0,this._o=0,this.T_=0,this.vM=0,this.mM=0,this.wM=null,this.MM=!1,this.tw=new N,this.iw=new N,this.Cd=new N,this.gM=null,this.bM=null,this.rm=t,this.yn=e,this.Tu=i,this.im=document.createElement("div"),this.im.classList.add("tv-lightweight-charts"),this.im.style.overflow="hidden",this.im.style.direction="ltr",this.im.style.width="100%",this.im.style.height="100%",(n=this.im).style.userSelect="none",n.style.webkitUserSelect="none",n.style.msUserSelect="none",n.style.MozUserSelect="none",n.style.webkitTapHighlightColor="transparent",this.SM=document.createElement("table"),this.SM.setAttribute("cellspacing","0"),this.im.appendChild(this.SM),this.xM=this.CM.bind(this),cn(this.yn)&&this.yM(!0),this.sn=new Jn(this.Pd.bind(this),this.yn,i),this.Qt().Nd().i(this.PM.bind(this),this),this.kM=new ho(this,this.Tu),this.SM.appendChild(this.kM.Sv());let o=e.autoSize&&this.TM(),r=this.yn.width,a=this.yn.height;if(o||r===0||a===0){let l=t.getBoundingClientRect();r=r||l.width,a=a||l.height}this.RM(r,a),this.DM(),t.appendChild(this.im),this.VM(),this.sn.At().ed().i(this.sn.Ia.bind(this.sn),this),this.sn.F_().i(this.sn.Ia.bind(this.sn),this)}Qt(){return this.sn}N(){return this.yn}vv(){return this.dM}IM(){return this.kM}m(){this.yM(!1),this.pM!==0&&window.cancelAnimationFrame(this.pM),this.sn.Nd().u(this),this.sn.At().ed().u(this),this.sn.F_().u(this),this.sn.m();for(let t of this.dM)this.SM.removeChild(t.Sv()),t.Tw().u(this),t.Rw().u(this),t.m();this.dM=[];for(let t of this.fM)this.BM(t);this.fM=[],S(this.kM).m(),this.im.parentElement!==null&&this.im.parentElement.removeChild(this.im),this.Cd.m(),this.tw.m(),this.iw.m(),this.AM()}RM(t,e,i=!1){if(this._o===e&&this.T_===t)return;let n=(function(a){let l=Math.floor(a.width),h=Math.floor(a.height);return $({width:l-l%2,height:h-h%2})})($({width:t,height:e}));this._o=n.height,this.T_=n.width;let o=this._o+"px",r=this.T_+"px";if(this.EM()||(S(this.im).style.height=o,S(this.im).style.width=r),this.SM.style.height=o,this.SM.style.width=r,i){this.pM!==0&&(window.cancelAnimationFrame(this.pM),this.pM=0),this.MM=!1;let a=G.ys();this.wM!==null&&(a.Ss(this.wM),this.wM=null),this.LM(a,performance.now())}else this.sn.Ia()}Nm(t){t===void 0&&(t=G.ys());for(let e=0;e<this.dM.length;e++)this.dM[e].Nm(t._s(e).rs);this.yn.timeScale.visible&&this.kM.Nm(t.ls())}mr(t){let e=cn(this.yn);this.sn.mr(t);let i=cn(this.yn);i!==e&&this.yM(i),t.layout?.panes&&this.OM(),this.VM(),this.zM(t)}Tw(){return this.tw}Rw(){return this.iw}Nd(){return this.Cd}NM(t=!1){this.wM!==null&&(this.LM(this.wM,performance.now()),this.wM=null);let e=this.FM(null),i=document.createElement("canvas");i.width=e.width,i.height=e.height;let n=S(i.getContext("2d"));return this.FM(n,t),i}WM(t){return(t!=="left"||this.HM())&&(t!=="right"||this.UM())?t==="left"?this.vM:this.mM:0}EM(){return this.yn.autoSize&&this.gM!==null}kv(){return this.im}$M(t){this.bM=t,this.bM?this.kv().style.setProperty("cursor",t):this.kv().style.removeProperty("cursor")}jM(){return this.bM}qM(t){let e=tt(this.dM[t]);return e.Av().Vt()?e.xv():$({width:this.YM().xv().width,height:0})}OM(){this.fM.forEach(t=>{t.Pt()})}zM(t){(t.autoSize!==void 0||!this.gM||t.width===void 0&&t.height===void 0)&&(t.autoSize&&!this.gM&&this.TM(),t.autoSize===!1&&this.gM!==null&&this.AM(),t.autoSize||t.width===void 0&&t.height===void 0||this.RM(t.width||this.T_,t.height||this._o))}FM(t,e){let i=0,n=0,o=this.YM(),r=(l,h)=>{let c=0;for(let u=0;u<this.dM.length;u++){let d=this.dM[u];if(d.Av().Vt()){let m=S(l==="left"?d.Lw():d.Ow()),f=m.Cv();t!==null&&m.yv(t,h,c,e),c+=f.height}if(u<this.dM.length-1&&this.fM[u].Vt()){let m=this.fM[u],f=m.Cv();t!==null&&m.yv(t,h,c),c+=f.height}}};this.HM()&&(r("left",0),i+=S(o.Lw()).Cv().width);for(let l=0;l<this.dM.length;l++){let h=this.dM[l];if(h.Av().Vt()){let c=h.Cv();t!==null&&h.yv(t,i,n,e),n+=c.height}if(l<this.dM.length-1&&this.fM[l].Vt()){let c=this.fM[l],u=c.Cv();t!==null&&c.yv(t,i,n),n+=u.height}}i+=o.Cv().width,this.UM()&&(r("right",i),i+=S(o.Ow()).Cv().width);let a=(l,h,c)=>{S(l==="left"?this.kM.iM():this.kM.nM()).yv(S(t),h,c)};if(this.yn.timeScale.visible){let l=this.kM.Cv();if(t!==null){let h=0;this.HM()&&(a("left",h,n),h=S(o.Lw()).Cv().width),this.kM.yv(t,h,n,e),h+=l.width,this.UM()&&a("right",h,n)}n+=l.height}return $({width:i,height:n})}KM(){let t=0,e=0;for(let C of this.dM)C.Av().Vt()&&(this.HM()&&(t=Math.max(t,S(C.Lw()).Am(),this.yn.leftPriceScale.minimumWidth)),this.UM()&&(e=Math.max(e,S(C.Ow()).Am(),this.yn.rightPriceScale.minimumWidth)));t=so(t),e=so(e);let i=this.T_,n=this._o,o=Math.max(i-t-e,0),r=this.sn.Zn(),a=r.map(C=>C.Vt()).lastIndexOf(!0),l=0,h=!1;this.fM.forEach((C,y)=>{h=h||r[y].Vt(),C.K_(h&&r[y+1].Vt()),l+=C.Vt()?1:0});let c=1*l,u=this.yn.timeScale.visible,d=u?Math.max(this.kM.rM(),this.yn.timeScale.minimumHeight):0;var m;d=(m=d)+m%2;let f=c+d,g=n<f?0:n-f,x=g/r.reduce((C,y)=>C+(y.Vt()?y.W_():0),0),v=0,M=window.devicePixelRatio||1;for(let C=0;C<this.dM.length;++C){let y=this.dM[C];if(y.fw(this.sn.Zn()[C]),y.pw(C===a),y.Sv().style.display=r[C].Vt()?"":"none",!r[C].Vt())continue;let A=0,L=0;L=C===a?g-v:Math.round(y.W_()*x*M)/M,A=Math.max(L,2),v+=A,y.Om($({width:o,height:A})),this.HM()&&y.Vw(t,"left"),this.UM()&&y.Vw(e,"right"),y.Av()&&this.sn.Fd(y.Av(),A)}this.kM.eM($({width:u?o:0,height:d}),u?t:0,u?e:0),this.sn.U_(o),this.vM!==t&&(this.vM=t),this.mM!==e&&(this.mM=e)}yM(t){t?this.im.addEventListener("wheel",this.xM,{passive:!1}):this.im.removeEventListener("wheel",this.xM)}ZM(t){switch(t.deltaMode){case t.DOM_DELTA_PAGE:return 120;case t.DOM_DELTA_LINE:return 32}return _c?1/window.devicePixelRatio:1}CM(t){if(!(t.deltaX!==0&&this.yn.handleScroll.mouseWheel||t.deltaY!==0&&this.yn.handleScale.mouseWheel))return;let e=this.ZM(t),i=e*t.deltaX/100,n=-e*t.deltaY/100;if(t.cancelable&&t.preventDefault(),n!==0&&this.yn.handleScale.mouseWheel){let o=Math.sign(n)*Math.min(1,Math.abs(n)),r=t.clientX-this.im.getBoundingClientRect().left;this.Qt().Kd(r,o)}i!==0&&this.yn.handleScroll.mouseWheel&&this.Qt().Zd(-80*i)}LM(t,e){let i=t.ls();i===3&&this.GM(),i!==3&&i!==2||(this.XM(t),this.JM(t,e),this.kM.Pt(),this.dM.forEach(n=>{n.ww()}),this.wM?.ls()===3&&(this.wM.Ss(t),this.GM(),this.XM(this.wM),this.JM(this.wM,e),t=this.wM,this.wM=null)),this.Nm(t)}JM(t,e){for(let i of t.bs())this.xs(i,e)}XM(t){let e=this.sn.Zn();for(let i=0;i<e.length;i++)t._s(i).hs&&e[i]._u()}xs(t,e){let i=this.sn.At();switch(t.ds){case 0:i.hd();break;case 1:i.ad(t.Wt);break;case 2:i.Ms(t.Wt);break;case 3:i.gs(t.Wt);break;case 4:i.qc();break;case 5:i.gs(t.Wt.td(e))}}Pd(t){this.wM!==null?this.wM.Ss(t):this.wM=t,this.MM||(this.MM=!0,this.pM=window.requestAnimationFrame(e=>{if(this.MM=!1,this.pM=0,this.wM!==null){let i=this.wM;this.wM=null,this.LM(i,e);for(let n of i.bs())if(n.ds===5&&!n.Wt.Qc(e)){this.Qt().ps(n.Wt);break}}}))}GM(){this.DM()}BM(t){this.SM.removeChild(t.Sv()),t.m()}DM(){let t=this.sn.Zn(),e=t.length,i=this.dM.length;for(let n=e;n<i;n++){let o=tt(this.dM.pop());this.SM.removeChild(o.Sv()),o.Tw().u(this),o.Rw().u(this),o.m();let r=this.fM.pop();r!==void 0&&this.BM(r)}for(let n=i;n<e;n++){let o=new lo(this,t[n]);if(o.Tw().i(this.QM.bind(this,o),this),o.Rw().i(this.tg.bind(this,o),this),this.dM.push(o),n>0){let r=new no(this,n-1,n);this.fM.push(r),this.SM.insertBefore(r.Sv(),this.kM.Sv())}this.SM.insertBefore(o.Sv(),this.kM.Sv())}for(let n=0;n<e;n++){let o=t[n],r=this.dM[n];r.Av()!==o?r.fw(o):r.dw()}this.VM(),this.KM()}ig(t,e,i,n){let o=new Map;t!==null&&this.sn.Jn().forEach(c=>{let u=c.Un().Hn(t);u!==null&&o.set(c,u)});let r;if(t!==null){let c=this.sn.At().en(t)?.originalTime;c!==void 0&&(r=c)}let a=this.Qt().fu(),l=this.ng(n),h=(function(c,u){let d=c!==null&&c.du instanceof _e?c.du:void 0,m=c?.xu?.ie,f=u!==void 0&&u!==-1?u:void 0;return c===null||c.re===void 0?{sg:d,eg:m}:{sg:d,eg:m,rg:{ds:c.re,hg:(g=c.du,x=c.re,g instanceof oi?"pane-primitive":x==="marker"||x==="primitive"?"series-primitive":"series"),ag:wc(c.re,m),Z_:d,lg:m,og:f}};var g,x})(a,l);return{th:r,$n:t??void 0,_g:e??void 0,og:l!==-1?l:void 0,sg:h.sg,ug:o,eg:h.eg,rg:h.rg,cg:i??void 0}}ng(t){let e=-1;if(t)e=this.dM.indexOf(t);else{let i=this.Qt().zd().Kn();i!==null&&(e=this.Qt().Zn().indexOf(i))}return e}QM(t,e,i,n){this.tw.p(()=>this.ig(e,i,n,t))}tg(t,e,i,n){this.iw.p(()=>this.ig(e,i,n,t))}PM(t,e,i){this.$M(this.Qt().fu()?.Su??null),this.Cd.p(()=>this.ig(t,e,i))}VM(){let t=this.yn.timeScale.visible?"":"none";this.kM.Sv().style.display=t}YM(){return this.dM.find(t=>t.Av().Vt())??this.dM[0]}HM(){return this.dM[0].Av().Q_().N().visible}UM(){return this.dM[0].Av().tu().N().visible}TM(){return"ResizeObserver"in window&&(this.gM=new ResizeObserver(t=>{let e=t[t.length-1];if(!e)return;let i=e.contentRect.width,n=e.contentRect.height;this.RM(i,n,!0)}),this.gM.observe(this.rm,{box:"border-box"}),!0)}AM(){this.gM!==null&&this.gM.disconnect(),this.gM=null}};function cn(s){return!!(s.handleScroll.mouseWheel||s.handleScale.mouseWheel)}function Lc(s){return s.open===void 0&&s.value===void 0}function zc(s){return(function(t){return t.open!==void 0})(s)||(function(t){return t.value!==void 0})(s)}function al(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.color!==void 0&&(o.R=e.color),o}function Ac(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.lineColor!==void 0&&(o.vt=e.lineColor),e.topColor!==void 0&&(o.oh=e.topColor),e.bottomColor!==void 0&&(o._h=e.bottomColor),o}function kc(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.topLineColor!==void 0&&(o.uh=e.topLineColor),e.bottomLineColor!==void 0&&(o.dh=e.bottomLineColor),e.topFillColor1!==void 0&&(o.fh=e.topFillColor1),e.topFillColor2!==void 0&&(o.ph=e.topFillColor2),e.bottomFillColor1!==void 0&&(o.mh=e.bottomFillColor1),e.bottomFillColor2!==void 0&&(o.wh=e.bottomFillColor2),o}function Tc(s,t,e,i){let n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),n}function Ec(s,t,e,i){let n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),e.borderColor!==void 0&&(n.Ht=e.borderColor),e.wickColor!==void 0&&(n.ah=e.wickColor),n}function Rc(s,t,e,i,n){let o=tt(n)(e),r=Math.max(...o),a=Math.min(...o),l=o[o.length-1],h=[l,r,a,l],{time:c,color:u,...d}=e;return{$n:t,wt:s,Wt:h,th:i,ce:d,R:u}}function ve(s){return s.Wt!==void 0}function ll(s,t){return t.customValues!==void 0&&(s.dg=t.customValues),s}function ee(s){return(t,e,i,n,o,r)=>(function(a,l){return l?l(a):Lc(a)})(i,r)?ll({wt:t,$n:e,th:n},i):ll(s(t,e,i,n,o),i)}function hl(s){return{Candlestick:ee(Ec),Bar:ee(Tc),Area:ee(Ac),Baseline:ee(kc),Histogram:ee(al),Line:ee(al),Custom:ee(Rc)}[s]}function cl(s){return{$n:0,fg:new Map,Ua:s}}function ul(s,t){if(s!==void 0&&s.length!==0)return{pg:t.key(s[0].wt),vg:t.key(s[s.length-1].wt)}}function dl(s){let t;return s.forEach(e=>{t===void 0&&(t=e.th)}),tt(t)}var uo=class{constructor(t){this.mg=new Map,this.wg=new Map,this.Mg=new Map,this.gg=[],this.Tu=t}m(){this.mg.clear(),this.wg.clear(),this.Mg.clear(),this.gg=[]}bg(t,e){let i=this.mg.size!==0,n=!1,o=this.wg.get(t);if(o!==void 0)if(this.wg.size===1)i=!1,n=!0,this.mg.clear();else for(let l of this.gg)l.pointData.fg.delete(t)&&(n=!0);let r=[];if(e.length!==0){let l=e.map(m=>m.time),h=this.Tu.createConverterToInternalObj(e),c=hl(t.Sh()),u=t.fl(),d=t.pl();r=e.map((m,f)=>{let g=h(m.time),x=this.Tu.key(g),v=this.mg.get(x);v===void 0&&(v=cl(g),this.mg.set(x,v),n=!0);let M=c(g,v.$n,m,l[f],u,d);return v.fg.set(t,M),M})}i&&this.Sg(),this.xg(t,r);let a=-1;if(n){let l=[];this.mg.forEach(h=>{l.push({timeWeight:0,time:h.Ua,pointData:h,originalTime:dl(h.fg)})}),l.sort((h,c)=>this.Tu.key(h.time)-this.Tu.key(c.time)),a=this.Cg(l)}return this.yg(t,a,(function(l,h,c){let u=ul(l,c),d=ul(h,c);if(u!==void 0&&d!==void 0)return{Pg:!1,Oa:u.vg>=d.vg&&u.pg>=d.pg}})(this.wg.get(t),o,this.Tu))}_f(t){return this.bg(t,[])}kg(t,e,i){if(i&&t.ja())throw new Error("Historical updates are not supported when conflation is enabled. Conflation requires data to be processed in order.");let n=e;(function(v){v.th===void 0&&(v.th=v.time)})(n),this.Tu.preprocessData(e);let o=this.Tu.createConverterToInternalObj([e])(e.time),r=this.Mg.get(t);if(!i&&r!==void 0&&this.Tu.key(o)<this.Tu.key(r))throw new Error(`Cannot update oldest data, last time=${r}, new time=${o}`);let a=this.mg.get(this.Tu.key(o));if(i&&a===void 0)throw new Error("Cannot update non-existing data point when historicalUpdate is true");let l=a===void 0;a===void 0&&(a=cl(o),this.mg.set(this.Tu.key(o),a));let h=hl(t.Sh()),c=t.fl(),u=t.pl(),d=h(o,a.$n,e,n.th,c,u),m=!i&&!l&&r!==void 0&&this.Tu.key(o)===this.Tu.key(r);a.fg.set(t,d),i?this.Tg(t,d,a.$n):m&&t.ja()&&ve(d)?(t.Dr(d),this.Rg(t,d)):this.Rg(t,d);let f={Oa:ve(d),Pg:i};if(!l)return this.yg(t,-1,f);let g={timeWeight:0,time:a.Ua,pointData:a,originalTime:dl(a.fg)},x=ne(this.gg,this.Tu.key(g.time),(v,M)=>this.Tu.key(v.time)<M);this.gg.splice(x,0,g);for(let v=x;v<this.gg.length;++v)Ui(this.gg[v].pointData,v);return this.Tu.fillWeightsForPoints(this.gg,x),this.yg(t,x,f)}Dg(t,e){let i=this.wg.get(t);if(i===void 0||e<=0)return[[],this.Vg()];e=Math.min(e,i.length);let n=i.splice(-e).reverse();i.length===0?this.Mg.delete(t):this.Mg.set(t,i[i.length-1].wt);for(let o of n){let r=this.mg.get(this.Tu.key(o.wt));if(r&&(r.fg.delete(t),r.fg.size===0)){this.mg.delete(this.Tu.key(r.Ua)),this.gg.splice(r.$n,1);for(let a=r.$n;a<this.gg.length;++a)Ui(this.gg[a].pointData,a)}}return[n,this.yg(t,this.gg.length-1,{Pg:!1,Oa:!1})]}Rg(t,e){let i=this.wg.get(t);i===void 0&&(i=[],this.wg.set(t,i));let n=i.length!==0?i[i.length-1]:null;n===null||this.Tu.key(e.wt)>this.Tu.key(n.wt)?ve(e)&&i.push(e):ve(e)?i[i.length-1]=e:i.splice(-1,1),this.Mg.set(t,e.wt)}Tg(t,e,i){let n=this.wg.get(t);n===void 0&&(n=[],this.wg.set(t,n));let o=ne(n,i,(l,h)=>l.$n<h),r=o<n.length&&n[o].$n===i,a=this.Mg.get(t);(a===void 0||this.Tu.key(e.wt)>this.Tu.key(a))&&this.Mg.set(t,e.wt),ve(e)?r?n[o]=e:n.splice(o,0,e):r&&n.splice(o,1)}xg(t,e){e.length!==0?(this.wg.set(t,e.filter(ve)),this.Mg.set(t,e[e.length-1].wt)):(this.wg.delete(t),this.Mg.delete(t))}Sg(){for(let t of this.gg)t.pointData.fg.size===0&&this.mg.delete(this.Tu.key(t.time))}Cg(t){let e=-1;for(let i=0;i<this.gg.length&&i<t.length;++i){let n=this.gg[i],o=t[i];if(this.Tu.key(n.time)!==this.Tu.key(o.time)){e=i;break}o.timeWeight=n.timeWeight,Ui(o.pointData,i)}if(e===-1&&this.gg.length!==t.length&&(e=Math.min(this.gg.length,t.length)),e===-1)return this.gg=t,-1;for(let i=e;i<t.length;++i)Ui(t[i].pointData,i);return this.Tu.fillWeightsForPoints(t,e),this.gg=t,e}Ig(){if(this.wg.size===0)return null;let t=0;return this.wg.forEach(e=>{e.length!==0&&(t=Math.max(t,e[e.length-1].$n))}),t}yg(t,e,i){let n=this.Vg();if(e!==-1)this.wg.forEach((o,r)=>{n.Z_.set(r,{ce:o,Bg:r===t?i:void 0})}),this.wg.has(t)||n.Z_.set(t,{ce:[],Bg:i}),n.At.Ag=this.gg,n.At.Eg=e;else{let o=this.wg.get(t);n.Z_.set(t,{ce:o||[],Bg:i})}return n}Vg(){return{Z_:new Map,At:{Bc:this.Ig()}}}};function Ui(s,t){s.$n=t,s.fg.forEach(e=>{e.$n=t})}function $c(s,t){return s._t<t}function Pc(s,t){return t<s._t}function mo(s,t,e,i){return ne(s,t,$c,e,i)}function fo(s,t,e,i){return Lo(s,t,Pc,e,i)}function Qi(s,t,e){return{se:s,ee:t,re:e}}function ml(s,t,e,i){return s>=t-i&&s<=e+i}function Ze(s,t,e,i,n,o){let r=n-e,a=o-i;if(r===0&&a===0)return Math.hypot(s-e,t-i);let l=((s-e)*r+(t-i)*a)/(r*r+a*a),h=Math.max(0,Math.min(1,l)),c=e+r*h,u=i+a*h;return Math.hypot(s-c,t-u)}var un=[0,0];function Fc(s,t,e){return t===void 0||t.wt!==s.wt-1?s._t-e/2:(t._t+s._t)/2}function Oc(s,t,e){return t===void 0||t.wt!==s.wt+1?s._t+e/2:(s._t+t._t)/2}function Bc(s,t,e,i,n,o,r){if(t===null||t.from>=t.to||s.length===0)return null;let a=n/2+o,l=mo(s,e-a,t.from,t.to),h=fo(s,e+a,l,t.to);if(l>=h)return null;let c=Number.POSITIVE_INFINITY;for(let u=l;u<h;u++){let d=s[u],m=u>t.from?s[u-1]:void 0,f=u<t.to-1?s[u+1]:void 0,g=Fc(d,m,n)-o,x=Oc(d,f,n)+o;if(e<g||e>x)continue;r(d,un);let v=un[0],M=un[1],C=Math.min(v,M),y=Math.max(v,M),A=C-o,L=y+o;if(i>=C&&i<=y)c=Math.min(c,0);else if(i>=A&&i<=L){let k=Math.min(Math.abs(i-C),Math.abs(y-i));c=Math.min(c,k)}}return Number.isFinite(c)?Qi(c,0,"series-range"):null}function Ic(s,t){return s.wt<t}function Nc(s,t){return t<s.wt}function Vc(s,t,e){let i=t.$a(),n=t.bi(),o=ne(s,i,Ic),r=Lo(s,n,Nc);if(!e)return{from:o,to:r};let a=o,l=r;return o>0&&o<s.length&&s[o].wt>=i&&(a=o-1),r>0&&r<s.length&&s[r-1].wt<=n&&(l=r+1),{from:a,to:l}}var ds=class{constructor(t,e,i){this.Lg=!0,this.Og=!0,this.zg=!0,this.Ng=[],this.Fg=null,this.Wg=-1,this.le=t,this.oe=e,this.Hg=i}Pt(t){this.Lg=!0,t==="data"&&(this.Og=!0),t==="options"&&(this.zg=!0)}Tt(){return this.le.Vt()?(this.Ug(),this.Fg===null?null:this.$g):null}Qs(t,e){return this.le.Vt()?(this.Ug(),this.Fg===null?null:this.jg(t,e)):null}jg(t,e){return null}qg(){this.Ng=this.Ng.map(t=>({...t,...this.le.ka().xh(t.wt)}))}Yg(){this.Fg=null}Ug(){let t=this.oe.At(),e=t.N().enableConflation?t.ld():0;e!==this.Wg&&(this.Og=!0,this.Wg=e),this.Og&&(this.Kg(),this.Og=!1),this.zg&&(this.qg(),this.zg=!1),this.Lg&&(this.Zg(),this.Lg=!1)}Zg(){let t=this.le.Ft(),e=this.oe.At();if(this.Yg(),e.Gi()||t.Gi())return;let i=e.Ee();if(i===null||this.le.Un().Rh()===0)return;let n=this.le.Lt();n!==null&&(this.Fg=Vc(this.Ng,i,this.Hg),this.Gg(t,e,n.Wt),this.Xg())}},po=class{constructor(t,e){this.Jg=t,this.Ki=e}st(t,e,i){this.Jg.draw(t,this.Ki,e,i)}};function qc(s){switch(s){case"point":return 2;case"range":return 0;default:return 1}}var go=class extends ds{constructor(t,e,i){super(t,e,!1),this.Kh=i,this.Jg=this.Kh.renderer(),this.$g=new po(this.Jg,n=>this.Qg(n))}get ya(){return this.Kh.conflationReducer}Ya(t){return this.Kh.priceValueBuilder(t)}vl(t){return this.Kh.isWhitespace(t)}jg(t,e){let i=this.Jg.hitTest?.(t,e,r=>this.Qg(r));if(i!=null)return{se:(n=i).distance,ee:qc(n.type),re:"custom",Su:n.cursorStyle,ie:n.objectId,ne:n.hitTestData};var n;let o=Bc(this.Ng,this.Fg,t,e,this.oe.At().gl(),this.le.N().hitTestTolerance,(r,a)=>{let l=r.tb,h=NaN,c=NaN;if(l!==void 0&&!this.Kh.isWhitespace(l))for(let u of this.Kh.priceValueBuilder(l)){let d=this.Qg(u);d!==null&&(h=Number.isNaN(h)?d:Math.min(h,d),c=Number.isNaN(c)?d:Math.max(c,d))}a[0]=h,a[1]=c});return o===null?null:{...o,re:"custom"}}Kg(){let t=this.le.ka();this.Ng=this.le.Ka().Ah().map(e=>({wt:e.$n,_t:NaN,...t.xh(e.$n),tb:e.ce}))}Gg(t,e){e.Ac(this.Ng,Kh(this.Fg))}Xg(){this.Kh.update({bars:this.Ng.map(Dc),barSpacing:this.oe.At().gl(),visibleRange:this.Fg,conflationFactor:this.oe.At().ld()},this.le.N())}Qg(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}};function Dc(s){return{x:s._t,time:s.wt,originalData:s.tb,barColor:s.eh}}var Wc={color:"#2196f3"},Hc=(s,t,e)=>{let i=It(e);return new go(s,t,i)};function ko(s){let t={value:s.Wt[3],time:s.th};return s.dg!==void 0&&(t.customValues=s.dg),t}function fl(s){let t=ko(s);return s.R!==void 0&&(t.color=s.R),t}function Uc(s){let t=ko(s);return s.vt!==void 0&&(t.lineColor=s.vt),s.oh!==void 0&&(t.topColor=s.oh),s._h!==void 0&&(t.bottomColor=s._h),t}function Kc(s){let t=ko(s);return s.uh!==void 0&&(t.topLineColor=s.uh),s.dh!==void 0&&(t.bottomLineColor=s.dh),s.fh!==void 0&&(t.topFillColor1=s.fh),s.ph!==void 0&&(t.topFillColor2=s.ph),s.mh!==void 0&&(t.bottomFillColor1=s.mh),s.wh!==void 0&&(t.bottomFillColor2=s.wh),t}function $l(s){let t={open:s.Wt[0],high:s.Wt[1],low:s.Wt[2],close:s.Wt[3],time:s.th};return s.dg!==void 0&&(t.customValues=s.dg),t}function Qc(s){let t=$l(s);return s.R!==void 0&&(t.color=s.R),t}function jc(s){let t=$l(s),{R:e,Ht:i,ah:n}=s;return e!==void 0&&(t.color=e),i!==void 0&&(t.borderColor=i),n!==void 0&&(t.wickColor=n),t}function ji(s){return{Area:Uc,Line:fl,Baseline:Kc,Histogram:fl,Bar:Qc,Candlestick:jc,Custom:Xc}[s]}function Xc(s){let t=s.th;return{...s.ce,time:t}}var Yc={vertLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},horzLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},mode:1,doNotSnapToHiddenSeriesIndices:!1},Gc={vertLines:{color:"#D6DCDE",style:0,visible:!0},horzLines:{color:"#D6DCDE",style:0,visible:!0}},Zc={background:{type:"solid",color:"#FFFFFF"},textColor:"#191919",fontSize:12,fontFamily:Cl,panes:{enableResize:!0,separatorColor:"#E0E3EB",separatorHoverColor:"rgba(178, 181, 189, 0.2)"},attributionLogo:!0,colorSpace:"srgb",colorParsers:[]},dn={autoScale:!0,mode:0,invertScale:!1,alignLabels:!0,borderVisible:!0,borderColor:"#2B2B43",entireTextOnly:!1,visible:!1,ticksVisible:!1,scaleMargins:{bottom:.1,top:.2},minimumWidth:0,ensureEdgeTickMarksVisible:!1,tickMarkDensity:2.5},Jc={rightOffset:0,barSpacing:6,minBarSpacing:.5,maxBarSpacing:0,fixLeftEdge:!1,fixRightEdge:!1,lockVisibleTimeRangeOnResize:!1,rightBarStaysOnScroll:!1,borderVisible:!0,borderColor:"#2B2B43",visible:!0,timeVisible:!1,secondsVisible:!0,shiftVisibleRangeOnNewBar:!0,allowShiftVisibleRangeOnWhitespaceReplacement:!1,ticksVisible:!1,uniformDistribution:!1,minimumHeight:0,allowBoldLabels:!0,ignoreWhitespaceIndices:!1,enableConflation:!1,conflationThresholdFactor:1,precomputeConflationOnInit:!1,precomputeConflationPriority:"background"};function pl(){return{addDefaultPane:!0,hoveredSeriesOnTop:!0,width:0,height:0,autoSize:!1,layout:Zc,crosshair:Yc,grid:Gc,overlayPriceScales:{...dn},leftPriceScale:{...dn,visible:!1},rightPriceScale:{...dn,visible:!0},defaultVisiblePriceScaleId:"right",timeScale:Jc,localization:{locale:Le?navigator.language:"",dateFormat:"dd MMM 'yy"},handleScroll:{mouseWheel:!0,pressedMouseMove:!0,horzTouchDrag:!0,vertTouchDrag:!0},handleScale:{axisPressedMouseMove:{time:!0,price:!0},axisDoubleClickReset:{time:!0,price:!0},mouseWheel:!0,pinch:!0},kineticScroll:{mouse:!1,touch:!0},trackingMode:{exitMode:1}}}var ms=class{constructor(t,e,i){this.fv=t,this.ib=e,this.nb=i??0}applyOptions(t){this.fv.Qt().Ld(this.ib,t,this.nb)}options(){let t=this.fv.Qt(),e=t.Od(this.ib,this.nb);return e==null?zl(t.N().overlayPriceScales):e.Ft.N()}width(){return gs(this.ib)?this.fv.WM(this.ib):0}setVisibleRange(t){this.setAutoScale(!1),this.Ki().Go(new st(t.from,t.to))}getVisibleRange(){let t,e,i=this.Ki().lr();if(i===null)return null;if(this.Ki().ao()){let n=this.Ki().x_(),o=Tl(n);i=be(i,this.Ki().oo()),t=Number((Math.round(i.Qe()/n)*n).toFixed(o)),e=Number((Math.round(i.tr()/n)*n).toFixed(o))}else t=i.Qe(),e=i.tr();return{from:t,to:e}}setAutoScale(t){this.applyOptions({autoScale:t})}Ki(){return S(this.fv.Qt().Od(this.ib,this.nb)).Ft}},vo=class{constructor(t,e,i,n){this.fv=t,this.yt=i,this.sb=e,this.eb=n}getHeight(){return this.yt.Vt()?this.yt.$t():0}setHeight(t){let e=this.fv.Qt(),i=e.wf(this.yt);e.Ud(i,t)}getStretchFactor(){return this.yt.W_()}setStretchFactor(t){this.yt.H_(t),this.fv.Qt().Ia()}paneIndex(){return this.fv.Qt().wf(this.yt)}moveTo(t){let e=this.paneIndex();e!==t&&(Y(t>=0&&t<this.fv.vv().length,"Invalid pane index"),this.fv.Qt().jd(e,t))}getSeries(){return this.yt.Z_().map(t=>this.sb(t))??[]}getHTMLElement(){let t=this.fv.vv();return t&&t.length!==0&&t[this.paneIndex()]?t[this.paneIndex()].Sv():null}attachPrimitive(t){this.yt.cl(t),t.attached&&t.attached({chart:this.eb,requestUpdate:()=>this.yt.Qt().Ia()})}detachPrimitive(t){this.yt.dl(t)}priceScale(t){if(this.yt.N_(t)===null)throw new Error(`Cannot find price scale with id: ${t}`);return new ms(this.fv,t,this.paneIndex())}setPreserveEmptyPane(t){this.yt.q_(t)}preserveEmptyPane(){return this.yt.Y_()}setVisible(t){if(t===this.yt.Vt())return;let e=this.fv.Qt();!t&&e.Hd(this.yt)||(t||e.zd().Kn()!==this.yt||(e.Ed(null),e.sf()),this.yt.K_(t),e.Ia())}visible(){return this.yt.Vt()}addCustomSeries(t,e={},i=0){return this.eb.addCustomSeries(t,e,i)}addSeries(t,e={}){return this.eb.addSeries(t,e,this.paneIndex())}},tu={color:"#FF0000",price:0,lineStyle:2,lineWidth:1,hitTestTolerance:7,lineVisible:!0,axisLabelVisible:!0,title:"",axisLabelColor:"",axisLabelTextColor:""},fs=class{constructor(t){this.ur=t}applyOptions(t){this.ur.mr(t)}options(){return this.ur.N()}rb(){return this.ur}},wo=class{constructor(t,e,i,n,o,r){this.hb=new N,this.le=t,this.ab=e,this.lb=i,this.Tu=o,this.eb=n,this.ob=r}m(){this.hb.m()}priceFormatter(){return this.le.hl()}priceToCoordinate(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}coordinateToPrice(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Tn(t,e.Wt)}barsInLogicalRange(t){if(t===null)return null;let e=new ye(new ie(t.from,t.to)).ju(),i=this.le.Un();if(i.Gi())return null;let n=i.Hn(e.$a(),1),o=i.Hn(e.bi(),-1),r=S(i.Dh()),a=S(i.Qn());if(n!==null&&o!==null&&n.$n>o.$n)return{barsBefore:t.from-r,barsAfter:a-t.to};let l={barsBefore:n===null||n.$n===r?t.from-r:n.$n-r,barsAfter:o===null||o.$n===a?a-t.to:a-o.$n};return n!==null&&o!==null&&(l.from=n.th,l.to=o.th),l}setData(t){this.Tu,this.le.Sh(),this.ab._b(this.le,t),this.ub("full")}update(t,e=!1){this.le.Sh(),this.ab.cb(this.le,t,e),this.ub("update")}pop(t=1){let e=this.ab.fb(this.le,t);e.length!==0&&this.ub("update");let i=ji(this.seriesType());return e.map(n=>i(n))}dataByIndex(t,e){let i=this.le.Un().Hn(t,e);return i===null?null:ji(this.seriesType())(i)}data(){let t=ji(this.seriesType());return this.le.Un().Ah().map(e=>t(e))}subscribeDataChanged(t){this.hb.i(t)}unsubscribeDataChanged(t){this.hb._(t)}applyOptions(t){this.le.mr(t)}options(){return kt(this.le.N())}priceScale(){return this.lb.priceScale(this.le.Ft().wl(),this.getPane().paneIndex())}createPriceLine(t){let e=it(kt(tu),t),i=this.le.Na(e);return new fs(i)}removePriceLine(t){this.le.Fa(t.rb())}priceLines(){return this.le.Wa().map(t=>new fs(t))}seriesType(){return this.le.Sh()}lastValueData(t){let e=this.le.Le(t);return e.Oe?{noData:!0}:{noData:!1,price:e.Mt,color:e.R}}attachPrimitive(t){this.le.cl(t),t.attached&&t.attached({chart:this.eb,series:this,requestUpdate:()=>this.le.Qt().Ia(),horzScaleBehavior:this.Tu})}detachPrimitive(t){this.le.dl(t),t.detached&&t.detached(),this.le.Qt().Ia()}getPane(){let t=this.le,e=S(this.le.Qt().Ks(t));return this.ob(e)}moveToPane(t){this.le.Qt().ff(this.le,t)}seriesOrder(){let t=this.le.Qt().Ks(this.le);return t===null?-1:t.Z_().indexOf(this.le)}setSeriesOrder(t){let e=this.le.Qt().Ks(this.le);e!==null&&e.wu(this.le,t)}ub(t){this.hb.v()&&this.hb.p(t)}},bo=class{constructor(t,e,i){this.pb=new N,this.nc=new N,this.Gw=new N,this.sn=t,this.ha=t.At(),this.kM=e,this.ha.nd().i(this.mb.bind(this)),this.ha.sd().i(this.wb.bind(this)),this.kM.sM().i(this.Mb.bind(this)),this.Tu=i}m(){this.ha.nd().u(this),this.ha.sd().u(this),this.kM.sM().u(this),this.pb.m(),this.nc.m(),this.Gw.m()}scrollPosition(){return this.ha.Wc()}scrollToPosition(t,e){e?this.ha.Jc(t,1e3):this.sn.gs(t)}scrollToRealTime(){this.ha.Xc()}getVisibleRange(){let t=this.ha.Pc();return t===null?null:{from:t.from.originalTime,to:t.to.originalTime}}setVisibleRange(t){let e={from:this.Tu.convertHorzItemToInternal(t.from),to:this.Tu.convertHorzItemToInternal(t.to)},i=this.ha.Dc(e);this.sn.cf(i)}getVisibleLogicalRange(){let t=this.ha.yc();return t===null?null:{from:t.$a(),to:t.bi()}}setVisibleLogicalRange(t){Y(t.from<=t.to,"The from index cannot be after the to index."),this.sn.cf(t)}resetTimeScale(){this.sn.ws()}fitContent(){this.sn.hd()}logicalToCoordinate(t){let e=this.sn.At();return e.Gi()?null:e.jt(t)}coordinateToLogical(t){return this.ha.Gi()?null:this.ha.Ec(t)}timeToIndex(t,e){let i=this.Tu.convertHorzItemToInternal(t);return this.ha.Sc(i,e)}timeToCoordinate(t){let e=this.timeToIndex(t,!1);return e===null?null:this.ha.jt(e)}coordinateToTime(t){let e=this.sn.At(),i=e.Ec(t),n=e.en(i);return n===null?null:n.originalTime}width(){return this.kM.xv().width}height(){return this.kM.xv().height}subscribeVisibleTimeRangeChange(t){this.pb.i(t)}unsubscribeVisibleTimeRangeChange(t){this.pb._(t)}subscribeVisibleLogicalRangeChange(t){this.nc.i(t)}unsubscribeVisibleLogicalRangeChange(t){this.nc._(t)}subscribeSizeChange(t){this.Gw.i(t)}unsubscribeSizeChange(t){this.Gw._(t)}applyOptions(t){this.ha.mr(t)}options(){return{...kt(this.ha.N()),barSpacing:this.ha.gl()}}mb(){this.pb.v()&&this.pb.p(this.getVisibleRange())}wb(){this.nc.v()&&this.nc.p(this.getVisibleLogicalRange())}Mb(t){this.Gw.p(t.width,t.height)}};function gl(s){return(function(t){if(Oi(t.handleScale)){let i=t.handleScale;t.handleScale={axisDoubleClickReset:{time:i,price:i},axisPressedMouseMove:{time:i,price:i},mouseWheel:i,pinch:i}}else if(t.handleScale!==void 0){let{axisPressedMouseMove:i,axisDoubleClickReset:n}=t.handleScale;Oi(i)&&(t.handleScale.axisPressedMouseMove={time:i,price:i}),Oi(n)&&(t.handleScale.axisDoubleClickReset={time:n,price:n})}let e=t.handleScroll;Oi(e)&&(t.handleScroll={horzTouchDrag:e,vertTouchDrag:e,mouseWheel:e,pressedMouseMove:e})})(s),s}var yo=class{constructor(t,e,i){this.gb=new Map,this.bb=new Map,this.Sb=new N,this.xb=new N,this.Cb=new N,this.Md=new WeakMap,this.yb=new uo(e);let n=i===void 0?kt(pl()):it(kt(pl()),gl(i));this.Pb=e,this.fv=new co(t,n,e),this.fv.Tw().i(r=>{this.Sb.v()&&this.Sb.p(this.kb(r()))},this),this.fv.Rw().i(r=>{this.xb.v()&&this.xb.p(this.kb(r()))},this),this.fv.Nd().i(r=>{this.Cb.v()&&this.Cb.p(this.kb(r()))},this);let o=this.fv.Qt();this.Tb=new bo(o,this.fv.IM(),this.Pb)}remove(){this.fv.Tw().u(this),this.fv.Rw().u(this),this.fv.Nd().u(this),this.Tb.m(),this.fv.m(),this.gb.clear(),this.bb.clear(),this.Sb.m(),this.xb.m(),this.Cb.m(),this.yb.m()}resize(t,e,i){this.autoSizeActive()||this.fv.RM(t,e,i)}addCustomSeries(t,e={},i=0){let n=(o=>({type:"Custom",isBuiltIn:!1,defaultOptions:{...Wc,...o.defaultOptions()},Rb:Hc,Db:o}))(It(t));return this.Vb(n,e,i)}addSeries(t,e={},i=0){return this.Vb(t,e,i)}removeSeries(t){let e=tt(this.gb.get(t)),i=this.yb._f(e);this.fv.Qt()._f(e),this.Ib(i),this.gb.delete(t),this.bb.delete(e)}_b(t,e){this.Ib(this.yb.bg(t,e))}cb(t,e,i){this.Ib(this.yb.kg(t,e,i))}fb(t,e){let[i,n]=this.yb.Dg(t,e);return i.length!==0&&this.Ib(n),i}subscribeClick(t){this.Sb.i(t)}unsubscribeClick(t){this.Sb._(t)}subscribeCrosshairMove(t){this.Cb.i(t)}unsubscribeCrosshairMove(t){this.Cb._(t)}subscribeDblClick(t){this.xb.i(t)}unsubscribeDblClick(t){this.xb._(t)}priceScale(t,e=0){return new ms(this.fv,t,e)}timeScale(){return this.Tb}applyOptions(t){this.fv.mr(gl(t))}options(){return this.fv.N()}takeScreenshot(t=!1,e=!1){let i,n;try{e||(i=this.fv.Qt().N().crosshair.mode,this.fv.mr({crosshair:{mode:2}})),n=this.fv.NM(t)}finally{e||i===void 0||this.fv.Qt().mr({crosshair:{mode:i}})}return n}addPane(t=!1){let e=this.fv.Qt().Mf();return e.q_(t),this.Bb(e)}removePane(t){this.fv.Qt().Wd(t)}swapPanes(t,e){this.fv.Qt().$d(t,e)}autoSizeActive(){return this.fv.EM()}chartElement(){return this.fv.kv()}panes(){return this.fv.Qt().Zn().map(t=>this.Bb(t))}paneSize(t=0){let e=this.fv.qM(t);return{height:e.height,width:e.width}}setCrosshairPosition(t,e,i){let n=this.gb.get(i);if(n===void 0)return;let o=this.fv.Qt().Ks(n);o!==null&&this.fv.Qt().nf(t,e,o)}clearCrosshairPosition(){this.fv.Qt().sf(!0)}horzBehaviour(){return this.Pb}Vb(t,e={},i=0){Y(t.Rb!==void 0),(function(l){if(l===void 0||l.type==="custom")return;let h=l;h.minMove!==void 0&&h.precision===void 0&&(h.precision=Tl(h.minMove))})(e.priceFormat),t.type==="Candlestick"&&(function(l){l.borderColor!==void 0&&(l.borderUpColor=l.borderColor,l.borderDownColor=l.borderColor),l.wickColor!==void 0&&(l.wickUpColor=l.wickColor,l.wickDownColor=l.wickColor)})(e);let n=it(kt(yl),kt(t.defaultOptions),e),o=t.Rb,r=new _e(this.fv.Qt(),t.type,n,o,t.Db);this.fv.Qt().af(r,i);let a=new wo(r,this,this,this,this.Pb,l=>this.Bb(l));return this.gb.set(a,r),this.bb.set(r,a),a}Ib(t){let e=this.fv.Qt();for(let i of t.Z_.keys())i.La();e.ef(t.At.Bc,t.At.Ag,t.At.Eg),t.Z_.forEach((i,n)=>n.ht(i.ce,i.Bg)),e.At().mc(),e.Nc()}Ab(t){return tt(this.bb.get(t))}Eb(t){return t!==void 0&&this.bb.has(t)?this.Ab(t):void 0}kb(t){let e=new Map;t.ug.forEach((o,r)=>{let a=r.Sh(),l=ji(a)(o);if(a!=="Custom")Y(zc(l));else{let h=r.pl();Y(!h||h(l)===!1)}e.set(this.Ab(r),l)});let i=this.Eb(t.sg),n=t.rg===void 0?void 0:{type:t.rg.ds,sourceKind:t.rg.hg,objectKind:t.rg.ag,series:this.Eb(t.rg.Z_),objectId:t.rg.lg,paneIndex:t.rg.og};return{time:t.th,logical:t.$n,point:t._g,paneIndex:t.og,hoveredInfo:n,hoveredSeries:i,hoveredObjectId:t.eg,seriesData:e,sourceEvent:t.cg}}Bb(t){let e=this.Md.get(t);return e||(e=new vo(this.fv,i=>this.Ab(i),t,this),this.Md.set(t,e)),e}};function eu(s){if(ai(s)){let t=document.getElementById(s);return Y(t!==null,`Cannot find element in DOM with id=${s}`),t}return s}function iu(s,t,e){let i=eu(s),n=new yo(i,t,e);return t.setOptions(n.options()),n}function To(s,t){return iu(s,new hs,hs.Lf(t))}function Ye(s,t,e,i){return Math.hypot(e-s,i-t)}function su(s,t,e,i,n,o,r,a=0){if(t.length===0||i.from>=t.length||i.to<=0)return;let{context:l,horizontalPixelRatio:h,verticalPixelRatio:c}=s,u=t[i.from],d=o(s,u),m=u;if(i.to-i.from<2){let f=n/2;l.beginPath();let g={_t:u._t-f,ut:u.ut},x={_t:u._t+f,ut:u.ut};l.moveTo(g._t*h,g.ut*c),l.lineTo(x._t*h,x.ut*c),r(s,d,g,x)}else{let f=a>0,g=0,x=(M,C)=>{if(r(s,d,m,C),l.beginPath(),d=M,m=C,f){let y=g%a;l.lineDashOffset=y,g=y}},v=m;l.beginPath(),l.moveTo(u._t*h,u.ut*c);for(let M=i.from+1;M<i.to;++M){v=t[M];let C=v._t*h,y=v.ut*c,A=o(s,v);switch(e){case 0:if(l.lineTo(C,y),f){let L=t[M-1],k=L._t*h,_=L.ut*c;g+=Ye(k,_,C,y)}break;case 1:{let L=t[M-1],k=L.ut*c;l.lineTo(C,k),f&&(g+=Math.abs(v._t-L._t)*h),A!==d&&(x(A,v),l.lineTo(C,k)),l.lineTo(C,y),f&&(g+=Math.abs(v.ut-L.ut)*c);break}case 2:{let[L,k]=Fl(t,M),_=L._t*h,w=L.ut*c,z=k._t*h,R=k.ut*c;if(l.bezierCurveTo(_,w,z,R,C,y),f){let P=t[M-1],V=P._t*h,q=P.ut*c,Q=Ye(V,q,C,y),j=Ye(V,q,_,w)+Ye(_,w,z,R)+Ye(z,R,C,y);g+=(Q+j)/2}break}}e!==1&&A!==d&&(x(A,v),l.moveTo(C,y))}(m!==v||m===v&&e===1)&&r(s,d,m,v),f&&(l.lineDashOffset=0)}}function Pl(s,t){let e=t._t-s._t;return e!==0?(t.ut-s.ut)/e:0}function vl(s,t,e,i){return t===null?i:(function(n,o,r,a){if(n<=0||r<=0)return 0;let l=(o*r+a*n)/(n+r);return(Math.sign(o)+Math.sign(a))*Math.min(Math.abs(o),Math.abs(a),.5*Math.abs(l))})(Math.abs(t._t-s._t),Pl(s,t),e,i)}function wl(s,t,e){return{_t:s._t+t,ut:s.ut+t*e}}function Fl(s,t){let e=s[t-1],i=s[t],n=i._t-e._t,o=Pl(e,i),r=t>1?s[t-2]:null,a=t<s.length-1?s[t+1]:null,l=n/3;return[wl(e,l,vl(e,r,n,o)),wl(i,-l,vl(i,a,n,o))]}function nu(s,t){let e=s.context;e.strokeStyle=t,e.stroke()}var xo=class extends Nt{constructor(){super(...arguments),this.rt=null}ht(t){this.rt=t}et(t){if(this.rt===null)return;let{ot:e,lt:i,Lb:n,Ob:o,ct:r,Zt:a,zb:l}=this.rt;if(i===null)return;let h=t.context;h.lineCap="butt",h.lineWidth=r*t.verticalPixelRatio;let c=se(h,a);h.lineJoin="round";let u=this.Nb.bind(this),d=(function(m){return m.reduce((f,g)=>f+g,0)})(c);o!==void 0&&su(t,e,o,i,n,u,nu,d),l&&(function(m,f,g,x,v){if(x.to-x.from<=0)return;let{horizontalPixelRatio:M,verticalPixelRatio:C,context:y}=m,A=null,L=Math.max(1,Math.floor(M))%2/2,k=g*C+L;for(let _=x.to-1;_>=x.from;--_){let w=f[_];if(w){let z=v(m,w);z!==A&&(A!==null&&y.fill(),y.beginPath(),y.fillStyle=z,A=z);let R=Math.round(w._t*M)+L,P=w.ut*C;y.moveTo(R,P),y.arc(R,P,k,0,2*Math.PI)}}y.fill()})(t,e,l,i,u)}},Co=class extends xo{Nb(t,e){return e.vt}};function bl(s,t,e,i,n){let o=1-n;return o*o*o*s+3*o*o*n*t+3*o*n*n*e+n*n*n*i}function ou(s,t,e,i,n,o,r,a){switch(n){case 1:{let l=Ze(s,t,e._t,e.ut,i._t,e.ut),h=Ze(s,t,i._t,e.ut,i._t,i.ut),c=Math.min(l,h);return c<=a?c:null}case 2:{let[l,h]=Fl(o,r),c=(function(u,d,m){let f=Number.POSITIVE_INFINITY,g=m[0];for(let x=1;x<=12;x++){let v=x/12,M={_t:bl(m[0]._t,m[1]._t,m[2]._t,m[3]._t,v),ut:bl(m[0].ut,m[1].ut,m[2].ut,m[3].ut,v)};f=Math.min(f,Ze(u,d,g._t,g.ut,M._t,M.ut)),g=M}return f})(s,t,[e,l,h,i]);return c<=a?c:null}default:{let l=Ze(s,t,e._t,e.ut,i._t,i.ut);return l<=a?l:null}}}var Mo=class extends ds{constructor(t,e){super(t,e,!0)}Gg(t,e,i){let n=this.Fb();e.Ac(this.Ng,n),t.Qo(this.Ng,i,n)}Wb(t,e){return{wt:t,Mt:e,_t:NaN,ut:NaN}}Kg(){let t=this.le.ka();this.Ng=this.le.Ka().Ah().map(e=>{let i;if((e.Gr??1)>1){let n=e.Wt[1],o=e.Wt[2],r=e.Wt[3];i=Math.abs(n-r)>Math.abs(o-r)?n:o}else i=e.Wt[3];return this.Hb(e.$n,i,t)})}Fb(){let t=this.Fg;if(t!==null)return{from:Math.max(0,t.from-1),to:Math.min(this.Ng.length,t.to+1)}}},So=class extends Mo{jg(t,e){let i=this.le.N();return(function(n,o,r,a,l,h,c,u=0,d=0){if(o===null||o.from>=o.to||n.length===0)return null;let m=Math.max(h/2,c??0)+d,f=Number.POSITIVE_INFINITY;if(c!==void 0){let y=c+d,A=mo(n,r-y,o.from,o.to),L=fo(n,r+y,A,o.to);for(let k=A;k<L;k++){let _=n[k];if(!ml(r,_._t,_._t,c+d))continue;let w=Math.hypot(r-_._t,a-_.ut);w<=c+d&&(f=Math.min(f,w))}}if(o.to-o.from<2){let y=n[o.from],A=Math.max(u/2,m),L=Ze(r,a,y._t-A,y.ut,y._t+A,y.ut);return L<=m&&(f=Math.min(f,L)),Number.isFinite(f)?Qi(f,2,"series-point"):null}let g=Number.POSITIVE_INFINITY,x=mo(n,r-m,o.from,o.to),v=fo(n,r+m,x,o.to),M=Math.max(o.from+1,x),C=Math.min(o.to,v+1);for(let y=M;y<C;y++){let A=n[y-1],L=n[y];if(!ml(r,A._t,L._t,m))continue;let k=ou(r,a,A,L,l,n,y,m);k!==null&&(g=Math.min(g,k))}return Number.isFinite(f)?Qi(f,2,"series-point"):Number.isFinite(g)?Qi(g,1,"series-line"):null})(this.Ng,this.Fg,t,e,i.lineType,i.lineVisible?i.lineWidth:1,i.pointMarkersVisible?i.pointMarkersRadius||i.lineWidth/2+2:void 0,this.oe.At().gl(),i.hitTestTolerance)}},_o=class extends So{constructor(){super(...arguments),this.$g=new Co}Hb(t,e,i){return{...this.Wb(t,e),...i.xh(t)}}Xg(){let t=this.le.N(),e={ot:this.Ng,Zt:t.lineStyle,Ob:t.lineVisible?t.lineType:void 0,ct:t.lineWidth,zb:t.pointMarkersVisible?t.pointMarkersRadius||t.lineWidth/2+2:void 0,lt:this.Fg,Lb:this.oe.At().gl()};this.$g.ht(e)}},Eo={type:"Line",isBuiltIn:!0,defaultOptions:{color:"#2196f3",lineStyle:0,lineWidth:3,lineType:0,lineVisible:!0,crosshairMarkerVisible:!0,crosshairMarkerRadius:4,crosshairMarkerBorderColor:"",crosshairMarkerBorderWidth:2,crosshairMarkerBackgroundColor:"",lastPriceAnimation:0,pointMarkersVisible:!1},Rb:(s,t)=>new _o(s,t)};var H1={...yl,color:"#2196f3"};var Ol=["median","mean","min","max","ops","peak_memory","value"],Bl=["overview","trend","comparison"],ru=["view","metric","x-axis","benchmark","machine","python","memory","theme"],vs=[["--_benched-accent-color","#3e96ff"],["--wa-color-orange-60","#f46a45"],["--wa-color-green-60","#00ac49"],["--wa-color-purple-60","#b678f5"],["--wa-color-pink-60","#e66ba3"],["--wa-color-cyan-60","#00a3c0"],["--wa-color-indigo-60","#808aff"],["--wa-color-yellow-60","#da7e00"],["--wa-color-red-60","#f3676c"]];function ws(s){let t=s.currentTarget.value;return typeof t=="string"?t:""}function Ae(s){return s==null?"\u2014":s.toLocaleString(void 0,{maximumSignificantDigits:6})}function Il(s){return{tickMarkMaxCharacterLength:11,tickMarkFormatter:t=>{let e=s.get(Number(t))??"";return e.length<=8?e:/^[a-f0-9]+$/i.test(e)?e.slice(0,8):`${e.slice(0,4)}\u2026${e.slice(-3)}`}}}function Vt(s){let t=s?.match(/^(\d+)\.(\d+)/);return t?`${t[1]}.${t[2]}`:s??"unknown"}function bs(s){let t=s?.machine.metadata?.memory_gib;return typeof t=="number"&&Number.isFinite(t)?String(t):"unknown"}function Ro(s){return s==="unknown"?"Unknown":`${s} GiB`}function ke(s,t){return s===null?new Set(t):new Set(s.split(",").filter(e=>t.includes(e)))}function ae(s,t){let e=document.createElement("canvas");e.width=e.height=1,e.hidden=!0,e.style.color=t,s.append(e);let i=e.getContext("2d",{willReadFrequently:!0});i.fillStyle=getComputedStyle(e).color,i.fillRect(0,0,1,1);let[n,o,r,a]=i.getImageData(0,0,1,1).data;return e.remove(),`rgba(${n}, ${o}, ${r}, ${a/255})`}function Nl(s){let t=Math.max(0,...s.filter(Number.isFinite).map(i=>Math.abs(i))),e=t===0?2:Math.min(12,Math.max(0,2-Math.floor(Math.log10(t))));return{type:"price",precision:e,minMove:10**-e}}function Vl(s){if(typeof s!="object"||s===null)throw new Error("report must be an object");let t=s;if(t.schema_version!==1)throw new Error(`unsupported report schema version ${String(t.schema_version)}`);if(!Array.isArray(t.runs)||!Array.isArray(t.benchmarks)||!Array.isArray(t.warnings))throw new Error("report is missing runs, benchmarks, or warnings");return t}function ql(s,t,e){let i=document.createElement("table");i.className="benched-table",i.setAttribute("aria-label",e);let n=i.createTHead().insertRow();for(let r of s){let a=document.createElement("th");a.scope="col",a.textContent=r,n.append(a)}let o=i.createTBody();for(let r of t){let a=o.insertRow();for(let l of r){let h=a.insertCell();h.textContent=l}}return i}var $o=class extends HTMLElement{static get observedAttributes(){return["src","view","metric","benchmark","machine","python","memory","x-axis","hide-controls","data-theme"]}report;charts=new Map;chartResizeObserver;chartVisibilityObserver;chartRenderers=new Map;request;media;themeObserver;inheritedChartStyle;theme="light";handleMediaChange=t=>{this.inheritsTheme()?this.updateInheritedTheme():!this.savedTheme()&&!this.getAttribute("data-theme")&&this.setTheme(t.matches?"dark":"light")};handleThemeChange=t=>{this.inheritsTheme()||this.setTheme(t.detail)};connectedCallback(){this.media=matchMedia("(prefers-color-scheme: dark)"),this.theme=this.preferredTheme(),this.applyTheme(),this.media.addEventListener("change",this.handleMediaChange),window.addEventListener("benched-theme-change",this.handleThemeChange),this.observeInheritedTheme(),this.load()}disconnectedCallback(){this.request?.abort(),this.removeChart(),this.media?.removeEventListener("change",this.handleMediaChange),window.removeEventListener("benched-theme-change",this.handleThemeChange),this.themeObserver?.disconnect()}attributeChangedCallback(t,e,i){if(!(!this.isConnected||e===i))if(t==="src")this.load();else if(t==="data-theme"){let n=this.preferredTheme(),o=n!==this.theme;this.setTheme(n),!o&&this.report&&this.render()}else this.report&&this.render()}set data(t){this.request?.abort(),this.report=Vl(t),this.isConnected&&this.render()}get data(){return this.report}get view(){let t=this.getAttribute("view");return t&&Bl.includes(t)?t:"overview"}get metric(){let t=this.getAttribute("metric");return t&&Ol.includes(t)?t:"median"}get xAxis(){return this.getAttribute("x-axis")==="time"?"time":"version"}get hiddenControls(){let t=this.getAttribute("hide-controls")?.split(",")??[];return new Set(t.map(e=>e.trim()).filter(e=>ru.includes(e)))}savedTheme(){try{let t=localStorage.getItem("benched-theme");return t==="light"||t==="dark"?t:null}catch{return null}}preferredTheme(){let t=this.getAttribute("data-theme");return t==="light"||t==="dark"?t:t==="inherit"?this.inheritedTheme():this.savedTheme()??(this.media?.matches?"dark":"light")}inheritsTheme(){return this.getAttribute("data-theme")==="inherit"}inheritedTheme(){let t=this.parentElement??document.documentElement;for(let i=t;i;i=i.parentElement){let n=i.getAttribute("data-theme");if(n==="light"||n==="dark")return n;if(i.classList.contains("dark"))return"dark";if(i.classList.contains("light"))return"light";if(n==="auto"||i.getAttribute("data-mode")==="auto")return this.media?.matches?"dark":"light"}for(let i=t;i;i=i.parentElement){let n=ae(i,getComputedStyle(i).backgroundColor).match(/^rgba?\(\s*([\d.]+)[, ]+\s*([\d.]+)[, ]+\s*([\d.]+)(?:[, /]+\s*([\d.]+))?\s*\)$/);if(!n||n[4]!==void 0&&Number(n[4])===0)continue;return Number(n[1])*.2126+Number(n[2])*.7152+Number(n[3])*.0722<128?"dark":"light"}let e=getComputedStyle(t).colorScheme.split(/\s+/);return e[0]==="dark"||e[0]==="light"?e[0]:this.media?.matches?"dark":"light"}observeInheritedTheme(){this.themeObserver?.disconnect(),this.inheritedChartStyle=this.chartStyleSignature(),this.themeObserver=new MutationObserver(()=>{this.inheritsTheme()&&this.updateInheritedTheme()});for(let t=this.parentElement;t;t=t.parentElement)this.themeObserver.observe(t,{attributes:!0,attributeFilter:["class","style","data-theme","data-mode"]})}updateInheritedTheme(){let t=this.inheritedTheme();if(t!==this.theme){this.setTheme(t),this.inheritedChartStyle=this.chartStyleSignature();return}let e=this.chartStyleSignature();e!==this.inheritedChartStyle&&(this.inheritedChartStyle=e,this.report&&this.render())}chartStyleSignature(){let t=getComputedStyle(this);return[t.color,t.getPropertyValue("--benched-text-color"),t.getPropertyValue("--_benched-text-color"),t.getPropertyValue("--_benched-grid-color"),...vs.map(([e])=>t.getPropertyValue(e))].join("\0")}applyTheme(){this.classList.toggle("wa-dark",this.theme==="dark"),this.classList.toggle("wa-light",this.theme==="light"),this.dataset.resolvedTheme=this.theme}setTheme(t){if(!(t!=="light"&&t!=="dark")){if(this.theme===t){this.applyTheme();return}this.theme=t,this.applyTheme(),this.report&&this.render()}}toggleTheme(){let t=this.theme==="dark"?"light":"dark";try{localStorage.setItem("benched-theme",t)}catch{}window.dispatchEvent(new CustomEvent("benched-theme-change",{detail:t}))}async load(){this.request?.abort();let t=this.getAttribute("src");if(!t){this.report=void 0,this.renderMessage("No report data source.");return}this.renderMessage("Loading report\u2026","status");let e=new AbortController;this.request=e;try{let i=await fetch(t,{signal:e.signal});if(!i.ok)throw new Error(`${i.status} ${i.statusText}`);this.report=Vl(await i.json()),this.render()}catch(i){if(e.signal.aborted)return;let n=i instanceof Error?i.message:String(i);this.report=void 0,this.renderMessage(`Unable to load report: ${n}`,"alert")}}renderMessage(t,e="status"){this.removeChart();let i=document.createElement("wa-callout");i.className="benched-message",i.setAttribute("appearance",e==="alert"?"accent":"outlined"),i.setAttribute("role",e),i.textContent=t,this.replaceChildren(i)}renderViewMessage(t,e){let i=document.createElement("wa-callout");i.className="benched-message benched-view-message",i.setAttribute("appearance","outlined"),i.setAttribute("role","status"),i.textContent=e,t.replaceChildren(i)}render(){this.removeChart();let t=this.report;if(!t)return;if(t.benchmarks.length===0){this.renderMessage("No benchmark data matches this report.");return}this.innerHTML=`
      <wa-card class="benched-card" appearance="outlined" with-header>
        <div slot="header" class="benched-header">
          <div><strong>Benched report</strong><small></small></div>
          <div class="benched-controls" aria-label="Report controls"></div>
        </div>
        <div class="benched-warnings"></div>
        <section class="benched-view" aria-live="polite"></section>
      </wa-card>
    `;let e=this.querySelector(".benched-header small");e&&(e.textContent=`${t.runs.length} runs \xB7 ${t.benchmarks.length} benchmarks`),this.renderControls(),this.renderWarnings();let i=this.querySelector(".benched-view");i&&(this.view==="overview"&&this.renderOverview(i),this.view==="trend"&&this.renderTrend(i),this.view==="comparison"&&this.renderComparison(i))}select(t,e,i,n){let o=document.createElement("wa-select");o.className=e,o.setAttribute("label",t),o.setAttribute("size","small");for(let[r,a]of i){let l=document.createElement("wa-option");l.setAttribute("value",r),l.textContent=a,o.append(l)}return o.value=n,o}filterPanel(t,e,i,n,o){let r=document.createElement("fieldset");r.className=`benched-filter-panel ${e}`;let a=document.createElement("legend");a.textContent=t;let l=document.createElement("div");for(let[h,c]of i){let u=document.createElement("wa-button"),d=n.has(h);u.setAttribute("size","small"),u.setAttribute("appearance",d?"filled":"outlined"),u.setAttribute("variant",d?"brand":"neutral"),u.setAttribute("aria-pressed",String(d)),u.textContent=c,u.addEventListener("click",()=>{let m=new Set(n);if(m.has(h)){if(m.size===1)return;m.delete(h)}else m.add(h);o(m)}),l.append(u)}return r.append(a,l),r}updateSelectionAttribute(t,e,i){e.size===i.length?this.removeAttribute(t):this.setAttribute(t,i.filter(n=>e.has(n)).join(","))}renderControls(){let t=this.report,e=this.hiddenControls,i=this.querySelector(".benched-controls"),n=[...new Set(t.runs.map(w=>w.machine.id).filter(w=>!!w))].sort(),o=ke(this.getAttribute("machine"),n),r=[...new Set(t.runs.map(w=>Vt(w.environment.python_version)).filter(w=>!!w))].sort(),a=this.getAttribute("python"),l=ke(a?.split(",").map(w=>Vt(w)).join(",")??null,r),h=[...new Set(t.runs.map(w=>bs(w)).filter(w=>w!=="unknown"))].sort((w,z)=>Number(w)-Number(z)),c=ke(this.getAttribute("memory"),h),u=this.visibleBenchmarks(),d=this.getAttribute("benchmark")??"",m=t.benchmarks.find(w=>w.benchmark_id===d&&!u.includes(w)),f=m?[m,...u]:u,g=f.findIndex(w=>w.benchmark_id===d),x=this.select("View","benched-view-select",Bl.map(w=>[w,w[0].toUpperCase()+w.slice(1)]),this.view),v=this.select("Metric","benched-metric-select",Ol.map(w=>[w,w]),this.metric),M=this.select("X axis","benched-x-axis-select",[["version","Package version"],["time","Time"]],this.xAxis),C=this.filterPanel("Machine","benched-machine-select",n.map(w=>[w,w]),o,w=>this.updateSelectionAttribute("machine",w,n)),y=this.filterPanel("Python","benched-python-select",r.map(w=>[w,w]),l,w=>this.updateSelectionAttribute("python",w,r)),A=this.filterPanel("Memory","benched-memory-select",h.map(w=>[w,Ro(w)]),c,w=>this.updateSelectionAttribute("memory",w,h)),L=this.select("Benchmark","benched-benchmark-select",[["all","All benchmarks"],...f.map((w,z)=>[`benchmark-${z}`,w.name])],g<0?"all":`benchmark-${g}`),k=document.createElement("wa-button");k.className="benched-theme-toggle",k.setAttribute("appearance","plain"),k.setAttribute("size","small"),k.setAttribute("aria-label",`Switch to ${this.theme==="dark"?"light":"dark"} mode`),k.setAttribute("title",`Switch to ${this.theme==="dark"?"light":"dark"} mode`),k.innerHTML=this.theme==="dark"?`<svg data-icon="sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path>
          </svg>`:`<svg data-icon="moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"></path>
          </svg>`,L.toggleAttribute("disabled",f.length===0),x.addEventListener("change",w=>this.setAttribute("view",ws(w))),v.addEventListener("change",w=>this.setAttribute("metric",ws(w))),M.addEventListener("change",w=>this.setAttribute("x-axis",ws(w))),L.addEventListener("change",w=>{let z=ws(w),R=f[Number(z.replace("benchmark-",""))];R?this.setAttribute("benchmark",R.benchmark_id):this.removeAttribute("benchmark")}),k.addEventListener("click",()=>this.toggleTheme()),e.has("view")||i.append(x),this.view!=="overview"&&!e.has("metric")&&i.append(v),this.view==="trend"&&!e.has("x-axis")&&i.append(M),e.has("benchmark")||i.append(L),!e.has("theme")&&!this.inheritsTheme()&&i.append(k);let _=document.createElement("div");_.className="benched-filter-panels",e.has("machine")||_.append(C),e.has("python")||_.append(y),h.length>0&&!e.has("memory")&&_.append(A),_.childElementCount>0&&i.append(_),i.childElementCount===0&&i.remove()}renderWarnings(){let t=this.report,e=this.querySelector(".benched-warnings");for(let i of t.warnings){let n=document.createElement("wa-callout");n.setAttribute("appearance","outlined"),n.textContent=i,e.append(n)}}activeMachines(){let t=this.report,e=[...new Set(t.runs.map(i=>i.machine.id).filter(Boolean))];return ke(this.getAttribute("machine"),e)}activePythonVersions(){let t=this.report,e=[...new Set(t.runs.map(o=>Vt(o.environment.python_version)))],n=this.getAttribute("python")?.split(",").map(o=>Vt(o)).join(",");return ke(n??null,e)}activeMemory(){let t=this.report,e=[...new Set(t.runs.map(i=>bs(i)).filter(i=>i!=="unknown"))];return ke(this.getAttribute("memory"),e)}activeRuns(){let t=this.report,e=this.activeMachines(),i=this.activePythonVersions(),n=this.activeMemory(),o=this.hasAttribute("machine"),r=this.hasAttribute("python"),a=this.hasAttribute("memory");return t.runs.filter(l=>(!o||e.has(l.machine.id??""))&&(!r||i.has(Vt(l.environment.python_version)))&&(!a||n.has(bs(l))))}visibleBenchmarks(){let t=this.report;if(!this.hasAttribute("machine")&&!this.hasAttribute("python")&&!this.hasAttribute("memory"))return t.benchmarks;let e=new Set(this.activeRuns().map(i=>i.run_id));return t.benchmarks.filter(i=>i.series.some(n=>e.has(n.run_id)))}activeBenchmark(){let t=this.visibleBenchmarks(),e=this.getAttribute("benchmark");return t.find(i=>i.benchmark_id===e)}displayedBenchmarks(){let t=this.visibleBenchmarks(),e=this.getAttribute("benchmark");if(!e)return t;let i=t.find(n=>n.benchmark_id===e);return i?[i]:[]}points(t){let e=new Set(this.activeRuns().map(i=>i.run_id));return t.series.filter(i=>e.has(i.run_id))}pointsBySeries(t){let e=this.report,i=new Map(e.runs.map(o=>[o.run_id,o])),n=new Map;for(let o of this.points(t)){let r=i.get(o.run_id),a=r?.machine.id??"unknown",l=Vt(r?.environment.python_version),h=bs(r),c=`${a}\0${l}\0${h}`,u=`${a} \xB7 Python ${l}${h==="unknown"?"":` \xB7 ${Ro(h)}`}`,d=n.get(c)??{label:u,machine:a,python:l,memory:h,points:[]};d.points.push(o),n.set(c,d)}return[...n.values()].sort((o,r)=>o.label.localeCompare(r.label))}renderOverview(t){let e=this.activeRuns(),i=this.visibleBenchmarks();if(e.length===0||i.length===0){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}let n=new Set(e.map(u=>u.machine.id).filter(Boolean)),o=new Set(e.map(u=>Vt(u.environment.python_version))),r=[["Runs",String(e.length)],["Benchmarks",String(i.length)],["Machines",String(n.size)],["Python Versions",String(o.size)]],a=document.createElement("div");a.className="benched-summary-grid";for(let[u,d]of r){let m=document.createElement("wa-card"),f=document.createElement("strong"),g=document.createElement("span");f.textContent=d,g.textContent=u,m.append(f,g),a.append(m)}let l=document.createElement("h2");l.textContent="Benchmarks";let h=document.createElement("ul");h.className="benched-benchmark-list";let c=new Map(e.map(u=>[u.run_id,u]));for(let u of i){let d=this.points(u),m=d.map(C=>c.get(C.run_id)).filter(C=>!!C),f=new Set(m.map(C=>C.machine.id)),g=new Set(m.map(C=>Vt(C.environment.python_version))),x=document.createElement("li"),v=document.createElement("a"),M=document.createElement("span");v.href=`#${encodeURIComponent(u.benchmark_id)}`,v.textContent=u.name,v.addEventListener("click",C=>{C.preventDefault(),this.setAttribute("benchmark",u.benchmark_id),this.setAttribute("view","trend")}),M.textContent=`${d.length} points \xB7 ${f.size} machines \xB7 ${g.size} Python versions`,x.append(v,M),h.append(x)}t.append(a,l,h)}renderTrend(t){if(!this.hasAttribute("benchmark")){this.renderTrendMatrix(t);return}let e=this.activeBenchmark();if(!e){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}let i=this.report,n=new Map(i.runs.map(_=>[_.run_id,_])),o=this.pointsBySeries(e).map(_=>({..._,points:_.points.filter(w=>w.metrics[this.metric]!=null)})).filter(_=>_.points.length>0),r=o.flatMap(_=>_.points);if(r.length===0){this.renderViewMessage(t,`No ${this.metric} data matches the selected filters.`);return}let a=document.createElement("h2");a.textContent=e.name;let l=document.createElement("output");l.className="benched-chart-value",l.setAttribute("aria-live","polite"),l.textContent=o.length===1?`${o[0].label} \xB7 ${this.metric}: ${Ae(o[0].points[o[0].points.length-1]?.metrics[this.metric])} ${e.unit}`:`${o.length} series \xB7 ${this.metric}`;let h=document.createElement("div");h.className="benched-chart-legend",h.setAttribute("aria-label","Chart series");let c=document.createElement("div");c.className="benched-chart",c.setAttribute("aria-label",`${e.name} ${this.metric} by ${this.xAxis==="version"?"package version":"time"}`),t.append(a,l,h,c);let u=getComputedStyle(this),d=ae(this,u.getPropertyValue("--_benched-text-color").trim()||u.getPropertyValue("--benched-text-color").trim()||u.color),m=ae(this,u.getPropertyValue("--_benched-grid-color").trim()||"#d8dee9"),f=new Map,g=new Map;if(this.xAxis==="version"){let _=r.map(w=>n.get(w.run_id)).filter(w=>!!w).sort((w,z)=>w.started_at.localeCompare(z.started_at));for(let w of _){let z=w.subject.version??w.subject.revision??w.run_id;if(g.has(z))continue;let R=g.size+1;g.set(z,R),f.set(R,z)}}let x=_=>{let w=n.get(_.run_id);if(this.xAxis==="version"){let z=w?.subject.version??w?.subject.revision??_.run_id;return g.get(z)}return Math.floor(Date.parse(w?.started_at??"")/1e3)},v=To(c,{autoSize:!0,height:480,handleScale:!1,handleScroll:!1,layout:{attributionLogo:!1,background:{type:ri.Solid,color:"transparent"},textColor:d},grid:{vertLines:{color:m},horzLines:{color:m}},localization:this.xAxis==="version"?{timeFormatter:_=>f.get(Number(_))??"unknown"}:void 0,timeScale:this.xAxis==="version"?Il(f):void 0}),M=Nl(r.map(_=>_.metrics[this.metric])),C=o.map((_,w)=>{let[z,R]=vs[w%vs.length],P=ae(this,u.getPropertyValue(z).trim()||R),V=v.addSeries(Eo,{color:P,priceFormat:M,title:_.label}),q=new Map;for(let D of _.points)q.set(x(D),D.metrics[this.metric]);V?.setData([...q].sort(([D],[W])=>Number(D)-Number(W)).map(([D,W])=>({time:D,value:W})));let Q=document.createElement("span"),j=document.createElement("i");return j.style.backgroundColor=P,Q.append(j,_.label),h.append(Q),{line:V,label:_.label}});v.subscribeCrosshairMove(_=>{for(let w of C){if(!w.line)continue;let z=_.seriesData.get(w.line);if(z&&"value"in z){l.textContent=`${w.label} \xB7 ${this.metric}: ${Ae(z.value)} ${e.unit}`;break}}}),this.trackChart(c,v);let y=o.flatMap(_=>_.points.map(w=>{let z=n.get(w.run_id);return{group:_,point:w,run:z}})).sort((_,w)=>(w.run?.started_at??"").localeCompare(_.run?.started_at??"")),A=y.slice(0,100).map(({group:_,point:w,run:z})=>[z?.started_at??w.run_id,z?.subject.version??"\u2014",[_.machine,...Object.entries(z?.machine.labels??{}).map(([R,P])=>`${R}=${P}`)].join(" \xB7 "),z?.environment.python_version??_.python,Ro(_.memory),Ae(w.metrics[this.metric])]),L=document.createElement("details");L.className="benched-exact-values",L.open=y.length<=100;let k=document.createElement("summary");k.textContent=`Recent values (${A.length} of ${y.length})`,L.append(k,ql(["Run","Package","Machine","Python","Memory",this.metric],A,`${e.name} recent trend values`)),t.append(L)}renderTrendMatrix(t){let e=this.visibleBenchmarks(),i=this.activeRuns();if(i.length===0||e.length===0){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}let n=document.createElement("h2");n.textContent="Benchmark trends";let o=document.createElement("p");o.className="benched-trend-description",o.textContent=`Each line averages ${this.metric} across selected results at each ${this.xAxis==="version"?"package version":"day"}.`;let r=document.createElement("div");r.className="benched-trend-grid",t.append(n,o,r);let a=new Map(i.map(v=>[v.run_id,v])),l=new Map,h=new Map;if(this.xAxis==="version")for(let v of[...i].sort((M,C)=>M.started_at.localeCompare(C.started_at))){let M=v.subject.version??v.subject.revision??v.run_id;if(h.has(M))continue;let C=h.size+1;h.set(M,C),l.set(C,M)}let c=v=>{let M=a.get(v.run_id);if(this.xAxis==="version"){let y=M?.subject.version??M?.subject.revision??v.run_id;return h.get(y)}let C=Date.parse(M?.started_at??"");return Math.floor(C/864e5)*86400},u=getComputedStyle(this),d=ae(this,u.getPropertyValue("--_benched-text-color").trim()||u.getPropertyValue("--benched-text-color").trim()||u.color),m=ae(this,u.getPropertyValue("--_benched-grid-color").trim()||"#d8dee9"),[f,g]=vs[0],x=ae(this,u.getPropertyValue(f).trim()||g);for(let v of e){let M=new Map,C=this.points(v).filter(z=>z.metrics[this.metric]!=null);if(C.length===0)continue;for(let z of C){let R=c(z),P=M.get(R)??[];P.push(z.metrics[this.metric]),M.set(R,P)}let y=[...M].sort(([z],[R])=>Number(z)-Number(R)).map(([z,R])=>({time:z,value:R.reduce((P,V)=>P+V,0)/R.length})),A=document.createElement("wa-card");A.className="benched-trend-card",A.setAttribute("appearance","outlined"),A.setAttribute("with-header","");let L=document.createElement("div");L.className="benched-trend-card-header",L.setAttribute("slot","header");let k=document.createElement("a");k.href=`#${encodeURIComponent(v.benchmark_id)}`,k.textContent=v.name,k.addEventListener("click",z=>{z.preventDefault(),this.setAttribute("benchmark",v.benchmark_id)});let _=document.createElement("span");_.textContent=`${Ae(y[y.length-1].value)} ${v.unit}`,L.append(k,_);let w=document.createElement("div");w.className="benched-mini-chart",w.setAttribute("aria-label",`${v.name} aggregate ${this.metric} by ${this.xAxis==="version"?"package version":"time"}`),A.append(L,w),r.append(A),this.renderChartWhenVisible(w,()=>{let z=To(w,{autoSize:!0,height:240,handleScale:!1,handleScroll:!1,layout:{attributionLogo:!1,background:{type:ri.Solid,color:"transparent"},textColor:d},grid:{vertLines:{color:m},horzLines:{color:m}},localization:this.xAxis==="version"?{timeFormatter:P=>l.get(Number(P))??"unknown"}:void 0,timeScale:this.xAxis==="version"?Il(l):void 0});z.addSeries(Eo,{color:x,priceFormat:Nl(y.map(P=>P.value))}).setData(y),this.trackChart(w,z)})}r.childElementCount===0&&this.renderViewMessage(t,`No ${this.metric} data matches the selected filters.`)}renderComparison(t){let e=this.displayedBenchmarks().flatMap(i=>this.pointsBySeries(i).map(n=>{let o=n.points.map(h=>h.metrics[this.metric]).filter(h=>h!=null),r=o[o.length-2],a=o[o.length-1],l=r==null||a==null||r===0?null:(a-r)/r*100;return[i.name,n.label,Ae(r),Ae(a),l==null?"\u2014":`${l>=0?"+":""}${l.toFixed(2)}%`]}));if(e.length===0){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}t.append(ql(["Benchmark","Context",`Previous ${this.metric}`,`Latest ${this.metric}`,"Change"],e,"Latest benchmark comparison"))}trackChart(t,e){this.charts.set(t,e),this.chartResizeObserver??=new ResizeObserver(i=>{for(let n of i)this.charts.get(n.target)?.timeScale().fitContent()}),this.chartResizeObserver.observe(t),requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.charts.get(t)===e&&e.timeScale().fitContent()})})}renderChartWhenVisible(t,e){if(!("IntersectionObserver"in window)){e();return}this.chartRenderers.set(t,e),this.chartVisibilityObserver??=new IntersectionObserver(i=>{for(let n of i){let o=n.target;n.isIntersecting?this.charts.has(o)||this.chartRenderers.get(o)?.():this.removeTrackedChart(o)}},{rootMargin:"480px 0px"}),this.chartVisibilityObserver.observe(t)}removeTrackedChart(t){let e=this.charts.get(t);e&&(this.chartResizeObserver?.unobserve(t),e.remove(),this.charts.delete(t))}removeChart(){this.chartVisibilityObserver?.disconnect(),this.chartVisibilityObserver=void 0,this.chartRenderers.clear(),this.chartResizeObserver?.disconnect(),this.chartResizeObserver=void 0;for(let t of this.charts.values())t.remove();this.charts.clear()}};customElements.get("benched-report")||customElements.define("benched-report",$o);export{$o as BenchedReport,Nl as chartPriceFormat};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@awesome.me/webawesome/dist/chunks/chunk.LCEGCF5S.js:
@awesome.me/webawesome/dist/chunks/chunk.RPQJAXXR.js:
@awesome.me/webawesome/dist/chunks/chunk.G5ZZIGWB.js:
@awesome.me/webawesome/dist/chunks/chunk.XNTP7DEQ.js:
@awesome.me/webawesome/dist/chunks/chunk.PZAN6FPN.js:
@awesome.me/webawesome/dist/chunks/chunk.7VGCIHDG.js:
@awesome.me/webawesome/dist/chunks/chunk.AOKMSJXD.js:
@awesome.me/webawesome/dist/chunks/chunk.C6MKRB3S.js:
@awesome.me/webawesome/dist/components/callout/callout.js:
@awesome.me/webawesome/dist/chunks/chunk.R7QX4M6R.js:
@awesome.me/webawesome/dist/chunks/chunk.VC3BPUZJ.js:
@awesome.me/webawesome/dist/chunks/chunk.QZIJJDLY.js:
@awesome.me/webawesome/dist/chunks/chunk.RWNXKUCF.js:
@awesome.me/webawesome/dist/chunks/chunk.FXSW5TAK.js:
@awesome.me/webawesome/dist/chunks/chunk.6A2QCYWV.js:
@awesome.me/webawesome/dist/chunks/chunk.I44XFDAB.js:
@awesome.me/webawesome/dist/chunks/chunk.UTUZX7MH.js:
@awesome.me/webawesome/dist/chunks/chunk.W7A2VLCT.js:
@awesome.me/webawesome/dist/chunks/chunk.F5GCMWEA.js:
@awesome.me/webawesome/dist/chunks/chunk.Q3VTLUCL.js:
@awesome.me/webawesome/dist/chunks/chunk.PM4OOGCP.js:
@awesome.me/webawesome/dist/chunks/chunk.NX2QTWKA.js:
@awesome.me/webawesome/dist/chunks/chunk.VTRXK6S6.js:
@awesome.me/webawesome/dist/chunks/chunk.NRKYOGEO.js:
@awesome.me/webawesome/dist/chunks/chunk.IBWPWE2X.js:
@awesome.me/webawesome/dist/chunks/chunk.GQC6SCH2.js:
@awesome.me/webawesome/dist/chunks/chunk.YDQCS2HK.js:
@awesome.me/webawesome/dist/chunks/chunk.WDIIGUNP.js:
@awesome.me/webawesome/dist/chunks/chunk.GLCHG5AS.js:
@awesome.me/webawesome/dist/components/button/button.js:
@awesome.me/webawesome/dist/chunks/chunk.ATI2KDM5.js:
@awesome.me/webawesome/dist/chunks/chunk.YKC4SGGJ.js:
@awesome.me/webawesome/dist/components/card/card.js:
@awesome.me/webawesome/dist/chunks/chunk.C3KOHXUM.js:
@awesome.me/webawesome/dist/chunks/chunk.HH5Q3HIM.js:
@awesome.me/webawesome/dist/components/option/option.js:
@awesome.me/webawesome/dist/chunks/chunk.UBRX6U4K.js:
@awesome.me/webawesome/dist/chunks/chunk.GJHWGHPP.js:
@awesome.me/webawesome/dist/chunks/chunk.4ZAKP7NY.js:
@awesome.me/webawesome/dist/chunks/chunk.MS7V3TZI.js:
@awesome.me/webawesome/dist/chunks/chunk.3NKIHICW.js:
@awesome.me/webawesome/dist/chunks/chunk.PX3HMKF7.js:
@awesome.me/webawesome/dist/chunks/chunk.JTOY5KP3.js:
@awesome.me/webawesome/dist/chunks/chunk.3H2FQERJ.js:
@awesome.me/webawesome/dist/chunks/chunk.GWSUX3V5.js:
@awesome.me/webawesome/dist/chunks/chunk.JPBXG7RE.js:
@awesome.me/webawesome/dist/chunks/chunk.JATN5J6W.js:
@awesome.me/webawesome/dist/chunks/chunk.FATQNETP.js:
@awesome.me/webawesome/dist/chunks/chunk.HPULLNVR.js:
@awesome.me/webawesome/dist/chunks/chunk.DC5HFJMQ.js:
@awesome.me/webawesome/dist/chunks/chunk.JLZLYRTM.js:
@awesome.me/webawesome/dist/chunks/chunk.ZWQCGLB5.js:
@awesome.me/webawesome/dist/chunks/chunk.HS5AYC6E.js:
@awesome.me/webawesome/dist/chunks/chunk.VPYLFBIX.js:
@awesome.me/webawesome/dist/components/select/select.js:
  (*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/static.js:
lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lightweight-charts/dist/lightweight-charts.production.mjs:
  (*!
   * @license
   * TradingView Lightweight Charts™ v5.4.0
   * Copyright (c) 2026 TradingView, Inc.
   * Licensed under Apache License 2.0 https://www.apache.org/licenses/LICENSE-2.0
   *)
*/
//# sourceMappingURL=index.js.map
