var LS=Object.defineProperty;var AS=(r,e,n)=>e in r?LS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):r[e]=n;var ne=(r,e,n)=>AS(r,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function zS(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Jd={exports:{}},$a={},eh={exports:{}},ze={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ly;function OS(){if(ly)return ze;ly=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function x(N){return N===null||typeof N!="object"?null:(N=v&&N[v]||N["@@iterator"],typeof N=="function"?N:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,S={};function k(N,$,xe){this.props=N,this.context=$,this.refs=S,this.updater=xe||w}k.prototype.isReactComponent={},k.prototype.setState=function(N,$){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,$,"setState")},k.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function C(){}C.prototype=k.prototype;function M(N,$,xe){this.props=N,this.context=$,this.refs=S,this.updater=xe||w}var j=M.prototype=new C;j.constructor=M,b(j,k.prototype),j.isPureReactComponent=!0;var P=Array.isArray,L=Object.prototype.hasOwnProperty,O={current:null},R={key:!0,ref:!0,__self:!0,__source:!0};function I(N,$,xe){var fe,we={},_e=null,Se=null;if($!=null)for(fe in $.ref!==void 0&&(Se=$.ref),$.key!==void 0&&(_e=""+$.key),$)L.call($,fe)&&!R.hasOwnProperty(fe)&&(we[fe]=$[fe]);var Ce=arguments.length-2;if(Ce===1)we.children=xe;else if(1<Ce){for(var Pe=Array(Ce),pt=0;pt<Ce;pt++)Pe[pt]=arguments[pt+2];we.children=Pe}if(N&&N.defaultProps)for(fe in Ce=N.defaultProps,Ce)we[fe]===void 0&&(we[fe]=Ce[fe]);return{$$typeof:r,type:N,key:_e,ref:Se,props:we,_owner:O.current}}function W(N,$){return{$$typeof:r,type:N.type,key:$,ref:N.ref,props:N.props,_owner:N._owner}}function z(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function J(N){var $={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(xe){return $[xe]})}var Y=/\/+/g;function he(N,$){return typeof N=="object"&&N!==null&&N.key!=null?J(""+N.key):$.toString(36)}function se(N,$,xe,fe,we){var _e=typeof N;(_e==="undefined"||_e==="boolean")&&(N=null);var Se=!1;if(N===null)Se=!0;else switch(_e){case"string":case"number":Se=!0;break;case"object":switch(N.$$typeof){case r:case e:Se=!0}}if(Se)return Se=N,we=we(Se),N=fe===""?"."+he(Se,0):fe,P(we)?(xe="",N!=null&&(xe=N.replace(Y,"$&/")+"/"),se(we,$,xe,"",function(pt){return pt})):we!=null&&(z(we)&&(we=W(we,xe+(!we.key||Se&&Se.key===we.key?"":(""+we.key).replace(Y,"$&/")+"/")+N)),$.push(we)),1;if(Se=0,fe=fe===""?".":fe+":",P(N))for(var Ce=0;Ce<N.length;Ce++){_e=N[Ce];var Pe=fe+he(_e,Ce);Se+=se(_e,$,xe,Pe,we)}else if(Pe=x(N),typeof Pe=="function")for(N=Pe.call(N),Ce=0;!(_e=N.next()).done;)_e=_e.value,Pe=fe+he(_e,Ce++),Se+=se(_e,$,xe,Pe,we);else if(_e==="object")throw $=String(N),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return Se}function pe(N,$,xe){if(N==null)return N;var fe=[],we=0;return se(N,fe,"","",function(_e){return $.call(xe,_e,we++)}),fe}function ce(N){if(N._status===-1){var $=N._result;$=$(),$.then(function(xe){(N._status===0||N._status===-1)&&(N._status=1,N._result=xe)},function(xe){(N._status===0||N._status===-1)&&(N._status=2,N._result=xe)}),N._status===-1&&(N._status=0,N._result=$)}if(N._status===1)return N._result.default;throw N._result}var te={current:null},U={transition:null},Q={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:U,ReactCurrentOwner:O};function T(){throw Error("act(...) is not supported in production builds of React.")}return ze.Children={map:pe,forEach:function(N,$,xe){pe(N,function(){$.apply(this,arguments)},xe)},count:function(N){var $=0;return pe(N,function(){$++}),$},toArray:function(N){return pe(N,function($){return $})||[]},only:function(N){if(!z(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},ze.Component=k,ze.Fragment=n,ze.Profiler=o,ze.PureComponent=M,ze.StrictMode=i,ze.Suspense=d,ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,ze.act=T,ze.cloneElement=function(N,$,xe){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var fe=b({},N.props),we=N.key,_e=N.ref,Se=N._owner;if($!=null){if($.ref!==void 0&&(_e=$.ref,Se=O.current),$.key!==void 0&&(we=""+$.key),N.type&&N.type.defaultProps)var Ce=N.type.defaultProps;for(Pe in $)L.call($,Pe)&&!R.hasOwnProperty(Pe)&&(fe[Pe]=$[Pe]===void 0&&Ce!==void 0?Ce[Pe]:$[Pe])}var Pe=arguments.length-2;if(Pe===1)fe.children=xe;else if(1<Pe){Ce=Array(Pe);for(var pt=0;pt<Pe;pt++)Ce[pt]=arguments[pt+2];fe.children=Ce}return{$$typeof:r,type:N.type,key:we,ref:_e,props:fe,_owner:Se}},ze.createContext=function(N){return N={$$typeof:u,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:l,_context:N},N.Consumer=N},ze.createElement=I,ze.createFactory=function(N){var $=I.bind(null,N);return $.type=N,$},ze.createRef=function(){return{current:null}},ze.forwardRef=function(N){return{$$typeof:c,render:N}},ze.isValidElement=z,ze.lazy=function(N){return{$$typeof:m,_payload:{_status:-1,_result:N},_init:ce}},ze.memo=function(N,$){return{$$typeof:p,type:N,compare:$===void 0?null:$}},ze.startTransition=function(N){var $=U.transition;U.transition={};try{N()}finally{U.transition=$}},ze.unstable_act=T,ze.useCallback=function(N,$){return te.current.useCallback(N,$)},ze.useContext=function(N){return te.current.useContext(N)},ze.useDebugValue=function(){},ze.useDeferredValue=function(N){return te.current.useDeferredValue(N)},ze.useEffect=function(N,$){return te.current.useEffect(N,$)},ze.useId=function(){return te.current.useId()},ze.useImperativeHandle=function(N,$,xe){return te.current.useImperativeHandle(N,$,xe)},ze.useInsertionEffect=function(N,$){return te.current.useInsertionEffect(N,$)},ze.useLayoutEffect=function(N,$){return te.current.useLayoutEffect(N,$)},ze.useMemo=function(N,$){return te.current.useMemo(N,$)},ze.useReducer=function(N,$,xe){return te.current.useReducer(N,$,xe)},ze.useRef=function(N){return te.current.useRef(N)},ze.useState=function(N){return te.current.useState(N)},ze.useSyncExternalStore=function(N,$,xe){return te.current.useSyncExternalStore(N,$,xe)},ze.useTransition=function(){return te.current.useTransition()},ze.version="18.3.1",ze}var uy;function Lp(){return uy||(uy=1,eh.exports=OS()),eh.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cy;function IS(){if(cy)return $a;cy=1;var r=Lp(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,p){var m,v={},x=null,w=null;p!==void 0&&(x=""+p),d.key!==void 0&&(x=""+d.key),d.ref!==void 0&&(w=d.ref);for(m in d)i.call(d,m)&&!l.hasOwnProperty(m)&&(v[m]=d[m]);if(c&&c.defaultProps)for(m in d=c.defaultProps,d)v[m]===void 0&&(v[m]=d[m]);return{$$typeof:e,type:c,key:x,ref:w,props:v,_owner:o.current}}return $a.Fragment=n,$a.jsx=u,$a.jsxs=u,$a}var fy;function VS(){return fy||(fy=1,Jd.exports=IS()),Jd.exports}var y=VS(),K=Lp();const Oc=zS(K);var Ku={},th={exports:{}},zn={},nh={exports:{}},rh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dy;function BS(){return dy||(dy=1,(function(r){function e(U,Q){var T=U.length;U.push(Q);e:for(;0<T;){var N=T-1>>>1,$=U[N];if(0<o($,Q))U[N]=Q,U[T]=$,T=N;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var Q=U[0],T=U.pop();if(T!==Q){U[0]=T;e:for(var N=0,$=U.length,xe=$>>>1;N<xe;){var fe=2*(N+1)-1,we=U[fe],_e=fe+1,Se=U[_e];if(0>o(we,T))_e<$&&0>o(Se,we)?(U[N]=Se,U[_e]=T,N=_e):(U[N]=we,U[fe]=T,N=fe);else if(_e<$&&0>o(Se,T))U[N]=Se,U[_e]=T,N=_e;else break e}}return Q}function o(U,Q){var T=U.sortIndex-Q.sortIndex;return T!==0?T:U.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();r.unstable_now=function(){return u.now()-c}}var d=[],p=[],m=1,v=null,x=3,w=!1,b=!1,S=!1,k=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function j(U){for(var Q=n(p);Q!==null;){if(Q.callback===null)i(p);else if(Q.startTime<=U)i(p),Q.sortIndex=Q.expirationTime,e(d,Q);else break;Q=n(p)}}function P(U){if(S=!1,j(U),!b)if(n(d)!==null)b=!0,ce(L);else{var Q=n(p);Q!==null&&te(P,Q.startTime-U)}}function L(U,Q){b=!1,S&&(S=!1,C(I),I=-1),w=!0;var T=x;try{for(j(Q),v=n(d);v!==null&&(!(v.expirationTime>Q)||U&&!J());){var N=v.callback;if(typeof N=="function"){v.callback=null,x=v.priorityLevel;var $=N(v.expirationTime<=Q);Q=r.unstable_now(),typeof $=="function"?v.callback=$:v===n(d)&&i(d),j(Q)}else i(d);v=n(d)}if(v!==null)var xe=!0;else{var fe=n(p);fe!==null&&te(P,fe.startTime-Q),xe=!1}return xe}finally{v=null,x=T,w=!1}}var O=!1,R=null,I=-1,W=5,z=-1;function J(){return!(r.unstable_now()-z<W)}function Y(){if(R!==null){var U=r.unstable_now();z=U;var Q=!0;try{Q=R(!0,U)}finally{Q?he():(O=!1,R=null)}}else O=!1}var he;if(typeof M=="function")he=function(){M(Y)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,pe=se.port2;se.port1.onmessage=Y,he=function(){pe.postMessage(null)}}else he=function(){k(Y,0)};function ce(U){R=U,O||(O=!0,he())}function te(U,Q){I=k(function(){U(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(U){U.callback=null},r.unstable_continueExecution=function(){b||w||(b=!0,ce(L))},r.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<U?Math.floor(1e3/U):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_getFirstCallbackNode=function(){return n(d)},r.unstable_next=function(U){switch(x){case 1:case 2:case 3:var Q=3;break;default:Q=x}var T=x;x=Q;try{return U()}finally{x=T}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(U,Q){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var T=x;x=U;try{return Q()}finally{x=T}},r.unstable_scheduleCallback=function(U,Q,T){var N=r.unstable_now();switch(typeof T=="object"&&T!==null?(T=T.delay,T=typeof T=="number"&&0<T?N+T:N):T=N,U){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=T+$,U={id:m++,callback:Q,priorityLevel:U,startTime:T,expirationTime:$,sortIndex:-1},T>N?(U.sortIndex=T,e(p,U),n(d)===null&&U===n(p)&&(S?(C(I),I=-1):S=!0,te(P,T-N))):(U.sortIndex=$,e(d,U),b||w||(b=!0,ce(L))),U},r.unstable_shouldYield=J,r.unstable_wrapCallback=function(U){var Q=x;return function(){var T=x;x=Q;try{return U.apply(this,arguments)}finally{x=T}}}})(rh)),rh}var hy;function WS(){return hy||(hy=1,nh.exports=BS()),nh.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var py;function HS(){if(py)return zn;py=1;var r=Lp(),e=WS();function n(t){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function l(t,s){u(t,s),u(t+"Capture",s)}function u(t,s){for(o[t]=s,t=0;t<s.length;t++)i.add(s[t])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function x(t){return d.call(v,t)?!0:d.call(m,t)?!1:p.test(t)?v[t]=!0:(m[t]=!0,!1)}function w(t,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function b(t,s,a,f){if(s===null||typeof s>"u"||w(t,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function S(t,s,a,f,h,g,_){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=s,this.sanitizeURL=g,this.removeEmptyString=_}var k={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){k[t]=new S(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var s=t[0];k[s]=new S(s,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){k[t]=new S(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){k[t]=new S(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){k[t]=new S(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){k[t]=new S(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){k[t]=new S(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){k[t]=new S(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){k[t]=new S(t,5,!1,t.toLowerCase(),null,!1,!1)});var C=/[\-:]([a-z])/g;function M(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var s=t.replace(C,M);k[s]=new S(s,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var s=t.replace(C,M);k[s]=new S(s,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var s=t.replace(C,M);k[s]=new S(s,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){k[t]=new S(t,1,!1,t.toLowerCase(),null,!1,!1)}),k.xlinkHref=new S("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){k[t]=new S(t,1,!1,t.toLowerCase(),null,!0,!0)});function j(t,s,a,f){var h=k.hasOwnProperty(s)?k[s]:null;(h!==null?h.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(b(s,a,h,f)&&(a=null),f||h===null?x(s)&&(a===null?t.removeAttribute(s):t.setAttribute(s,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(s=h.attributeName,f=h.attributeNamespace,a===null?t.removeAttribute(s):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,f?t.setAttributeNS(f,s,a):t.setAttribute(s,a))))}var P=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),O=Symbol.for("react.portal"),R=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),W=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),J=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),U=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var T=Object.assign,N;function $(t){if(N===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);N=s&&s[1]||""}return`
`+N+t}var xe=!1;function fe(t,s){if(!t||xe)return"";xe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(B){var f=B}Reflect.construct(t,[],s)}else{try{s.call()}catch(B){f=B}t.call(s.prototype)}else{try{throw Error()}catch(B){f=B}t()}}catch(B){if(B&&f&&typeof B.stack=="string"){for(var h=B.stack.split(`
`),g=f.stack.split(`
`),_=h.length-1,E=g.length-1;1<=_&&0<=E&&h[_]!==g[E];)E--;for(;1<=_&&0<=E;_--,E--)if(h[_]!==g[E]){if(_!==1||E!==1)do if(_--,E--,0>E||h[_]!==g[E]){var F=`
`+h[_].replace(" at new "," at ");return t.displayName&&F.includes("<anonymous>")&&(F=F.replace("<anonymous>",t.displayName)),F}while(1<=_&&0<=E);break}}}finally{xe=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?$(t):""}function we(t){switch(t.tag){case 5:return $(t.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return t=fe(t.type,!1),t;case 11:return t=fe(t.type.render,!1),t;case 1:return t=fe(t.type,!0),t;default:return""}}function _e(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case R:return"Fragment";case O:return"Portal";case W:return"Profiler";case I:return"StrictMode";case he:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case J:return(t.displayName||"Context")+".Consumer";case z:return(t._context.displayName||"Context")+".Provider";case Y:var s=t.render;return t=t.displayName,t||(t=s.displayName||s.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return s=t.displayName||null,s!==null?s:_e(t.type)||"Memo";case ce:s=t._payload,t=t._init;try{return _e(t(s))}catch{}}return null}function Se(t){var s=t.type;switch(t.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=s.render,t=t.displayName||t.name||"",s.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _e(s);case 8:return s===I?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var s=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function pt(t){var s=Pe(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,s),f=""+t[s];if(!t.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,g=a.set;return Object.defineProperty(t,s,{configurable:!0,get:function(){return h.call(this)},set:function(_){f=""+_,g.call(this,_)}}),Object.defineProperty(t,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(_){f=""+_},stopTracking:function(){t._valueTracker=null,delete t[s]}}}}function wt(t){t._valueTracker||(t._valueTracker=pt(t))}function Ot(t){if(!t)return!1;var s=t._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return t&&(f=Pe(t)?t.checked?"true":"false":t.value),t=f,t!==a?(s.setValue(t),!0):!1}function Le(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function et(t,s){var a=s.checked;return T({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function Kt(t,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=Ce(s.value!=null?s.value:a),t._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function tn(t,s){s=s.checked,s!=null&&j(t,"checked",s,!1)}function H(t,s){tn(t,s);var a=Ce(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(f==="submit"||f==="reset"){t.removeAttribute("value");return}s.hasOwnProperty("value")?Xn(t,s.type,a):s.hasOwnProperty("defaultValue")&&Xn(t,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(t.defaultChecked=!!s.defaultChecked)}function nn(t,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+t._wrapperState.initialValue,a||s===t.value||(t.value=s),t.defaultValue=s}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Xn(t,s,a){(s!=="number"||Le(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Pn=Array.isArray;function $e(t,s,a,f){if(t=t.options,s){s={};for(var h=0;h<a.length;h++)s["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=s.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&f&&(t[a].defaultSelected=!0)}else{for(a=""+Ce(a),s=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,f&&(t[h].defaultSelected=!0);return}s!==null||t[h].disabled||(s=t[h])}s!==null&&(s.selected=!0)}}function Gn(t,s){if(s.dangerouslySetInnerHTML!=null)throw Error(n(91));return T({},s,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jr(t,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(n(92));if(Pn(a)){if(1<a.length)throw Error(n(93));a=a[0]}s=a}s==null&&(s=""),a=s}t._wrapperState={initialValue:Ce(a)}}function Kr(t,s){var a=Ce(s.value),f=Ce(s.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),s.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),f!=null&&(t.defaultValue=""+f)}function _t(t){var s=t.textContent;s===t._wrapperState.initialValue&&s!==""&&s!==null&&(t.value=s)}function Fr(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tt(t,s){return t==null||t==="http://www.w3.org/1999/xhtml"?Fr(s):t==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var rn,pn=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,h){MSApp.execUnsafeLocalFunction(function(){return t(s,a,f,h)})}:t})(function(t,s){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=s;else{for(rn=rn||document.createElement("div"),rn.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=rn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;s.firstChild;)t.appendChild(s.firstChild)}});function mn(t,s){if(s){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=s;return}}t.textContent=s}var Nr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mt=["Webkit","ms","Moz","O"];Object.keys(Nr).forEach(function(t){mt.forEach(function(s){s=s+t.charAt(0).toUpperCase()+t.substring(1),Nr[s]=Nr[t]})});function ws(t,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||Nr.hasOwnProperty(t)&&Nr[t]?(""+s).trim():s+"px"}function dr(t,s){t=t.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,h=ws(a,s[a],f);a==="float"&&(a="cssFloat"),f?t.setProperty(a,h):t[a]=h}}var Di=T({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qr(t,s){if(s){if(Di[t]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(n(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(n(61))}if(s.style!=null&&typeof s.style!="object")throw Error(n(62))}}function hr(t,s){if(t.indexOf("-")===-1)return typeof s.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dr=null;function Me(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Rr=null,It=null,Vt=null;function Mn(t){if(t=ja(t)){if(typeof Rr!="function")throw Error(n(280));var s=t.stateNode;s&&(s=cu(s),Rr(t.stateNode,t.type,s))}}function Qr(t){It?Vt?Vt.push(t):Vt=[t]:It=t}function pi(){if(It){var t=It,s=Vt;if(Vt=It=null,Mn(t),s)for(t=0;t<s.length;t++)Mn(s[t])}}function pr(t,s){return t(s)}function Ri(){}var Te=!1;function ge(t,s,a){if(Te)return t(s,a);Te=!0;try{return pr(t,s,a)}finally{Te=!1,(It!==null||Vt!==null)&&(Ri(),pi())}}function Oe(t,s){var a=t.stateNode;if(a===null)return null;var f=cu(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(t=t.type,f=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!f;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,s,typeof a));return a}var ee=!1;if(c)try{var be={};Object.defineProperty(be,"passive",{get:function(){ee=!0}}),window.addEventListener("test",be,be),window.removeEventListener("test",be,be)}catch{ee=!1}function me(t,s,a,f,h,g,_,E,F){var B=Array.prototype.slice.call(arguments,3);try{s.apply(a,B)}catch(G){this.onError(G)}}var ke=!1,lt=null,Fe=!1,nt=null,Bt={onError:function(t){ke=!0,lt=t}};function st(t,s,a,f,h,g,_,E,F){ke=!1,lt=null,me.apply(Bt,arguments)}function Qe(t,s,a,f,h,g,_,E,F){if(st.apply(this,arguments),ke){if(ke){var B=lt;ke=!1,lt=null}else throw Error(n(198));Fe||(Fe=!0,nt=B)}}function Ie(t){var s=t,a=t;if(t.alternate)for(;s.return;)s=s.return;else{t=s;do s=t,(s.flags&4098)!==0&&(a=s.return),t=s.return;while(t)}return s.tag===3?a:null}function jn(t){if(t.tag===13){var s=t.memoizedState;if(s===null&&(t=t.alternate,t!==null&&(s=t.memoizedState)),s!==null)return s.dehydrated}return null}function Ze(t){if(Ie(t)!==t)throw Error(n(188))}function gn(t){var s=t.alternate;if(!s){if(s=Ie(t),s===null)throw Error(n(188));return s!==t?null:t}for(var a=t,f=s;;){var h=a.return;if(h===null)break;var g=h.alternate;if(g===null){if(f=h.return,f!==null){a=f;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===a)return Ze(h),t;if(g===f)return Ze(h),s;g=g.sibling}throw Error(n(188))}if(a.return!==f.return)a=h,f=g;else{for(var _=!1,E=h.child;E;){if(E===a){_=!0,a=h,f=g;break}if(E===f){_=!0,f=h,a=g;break}E=E.sibling}if(!_){for(E=g.child;E;){if(E===a){_=!0,a=g,f=h;break}if(E===f){_=!0,f=g,a=h;break}E=E.sibling}if(!_)throw Error(n(189))}}if(a.alternate!==f)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:s}function Kn(t){return t=gn(t),t!==null?Tt(t):null}function Tt(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var s=Tt(t);if(s!==null)return s;t=t.sibling}return null}var Ct=e.unstable_scheduleCallback,Nt=e.unstable_cancelCallback,mi=e.unstable_shouldYield,oo=e.unstable_requestPaint,Ae=e.unstable_now,St=e.unstable_getCurrentPriorityLevel,Fn=e.unstable_ImmediatePriority,ao=e.unstable_UserBlockingPriority,_s=e.unstable_NormalPriority,Ss=e.unstable_LowPriority,qn=e.unstable_IdlePriority,Zr=null,yn=null;function Jr(t){if(yn&&typeof yn.onCommitFiberRoot=="function")try{yn.onCommitFiberRoot(Zr,t,void 0,(t.current.flags&128)===128)}catch{}}var Lr=Math.clz32?Math.clz32:J_,Q_=Math.log,Z_=Math.LN2;function J_(t){return t>>>=0,t===0?32:31-(Q_(t)/Z_|0)|0}var Yl=64,Xl=4194304;function da(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Gl(t,s){var a=t.pendingLanes;if(a===0)return 0;var f=0,h=t.suspendedLanes,g=t.pingedLanes,_=a&268435455;if(_!==0){var E=_&~h;E!==0?f=da(E):(g&=_,g!==0&&(f=da(g)))}else _=a&~h,_!==0?f=da(_):g!==0&&(f=da(g));if(f===0)return 0;if(s!==0&&s!==f&&(s&h)===0&&(h=f&-f,g=s&-s,h>=g||h===16&&(g&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=t.entangledLanes,s!==0)for(t=t.entanglements,s&=f;0<s;)a=31-Lr(s),h=1<<a,f|=t[a],s&=~h;return f}function e2(t,s){switch(t){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function t2(t,s){for(var a=t.suspendedLanes,f=t.pingedLanes,h=t.expirationTimes,g=t.pendingLanes;0<g;){var _=31-Lr(g),E=1<<_,F=h[_];F===-1?((E&a)===0||(E&f)!==0)&&(h[_]=e2(E,s)):F<=s&&(t.expiredLanes|=E),g&=~E}}function wf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Im(){var t=Yl;return Yl<<=1,(Yl&4194240)===0&&(Yl=64),t}function _f(t){for(var s=[],a=0;31>a;a++)s.push(t);return s}function ha(t,s,a){t.pendingLanes|=s,s!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,s=31-Lr(s),t[s]=a}function n2(t,s){var a=t.pendingLanes&~s;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=s,t.mutableReadLanes&=s,t.entangledLanes&=s,s=t.entanglements;var f=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-Lr(a),g=1<<h;s[h]=0,f[h]=-1,t[h]=-1,a&=~g}}function Sf(t,s){var a=t.entangledLanes|=s;for(t=t.entanglements;a;){var f=31-Lr(a),h=1<<f;h&s|t[f]&s&&(t[f]|=s),a&=~h}}var Ye=0;function Vm(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Bm,bf,Wm,Hm,Um,kf=!1,Kl=[],Li=null,Ai=null,zi=null,pa=new Map,ma=new Map,Oi=[],r2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $m(t,s){switch(t){case"focusin":case"focusout":Li=null;break;case"dragenter":case"dragleave":Ai=null;break;case"mouseover":case"mouseout":zi=null;break;case"pointerover":case"pointerout":pa.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":ma.delete(s.pointerId)}}function ga(t,s,a,f,h,g){return t===null||t.nativeEvent!==g?(t={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:g,targetContainers:[h]},s!==null&&(s=ja(s),s!==null&&bf(s)),t):(t.eventSystemFlags|=f,s=t.targetContainers,h!==null&&s.indexOf(h)===-1&&s.push(h),t)}function i2(t,s,a,f,h){switch(s){case"focusin":return Li=ga(Li,t,s,a,f,h),!0;case"dragenter":return Ai=ga(Ai,t,s,a,f,h),!0;case"mouseover":return zi=ga(zi,t,s,a,f,h),!0;case"pointerover":var g=h.pointerId;return pa.set(g,ga(pa.get(g)||null,t,s,a,f,h)),!0;case"gotpointercapture":return g=h.pointerId,ma.set(g,ga(ma.get(g)||null,t,s,a,f,h)),!0}return!1}function Ym(t){var s=bs(t.target);if(s!==null){var a=Ie(s);if(a!==null){if(s=a.tag,s===13){if(s=jn(a),s!==null){t.blockedOn=s,Um(t.priority,function(){Wm(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ql(t){if(t.blockedOn!==null)return!1;for(var s=t.targetContainers;0<s.length;){var a=Tf(t.domEventName,t.eventSystemFlags,s[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var f=new a.constructor(a.type,a);Dr=f,a.target.dispatchEvent(f),Dr=null}else return s=ja(a),s!==null&&bf(s),t.blockedOn=a,!1;s.shift()}return!0}function Xm(t,s,a){ql(t)&&a.delete(s)}function s2(){kf=!1,Li!==null&&ql(Li)&&(Li=null),Ai!==null&&ql(Ai)&&(Ai=null),zi!==null&&ql(zi)&&(zi=null),pa.forEach(Xm),ma.forEach(Xm)}function ya(t,s){t.blockedOn===s&&(t.blockedOn=null,kf||(kf=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,s2)))}function va(t){function s(h){return ya(h,t)}if(0<Kl.length){ya(Kl[0],t);for(var a=1;a<Kl.length;a++){var f=Kl[a];f.blockedOn===t&&(f.blockedOn=null)}}for(Li!==null&&ya(Li,t),Ai!==null&&ya(Ai,t),zi!==null&&ya(zi,t),pa.forEach(s),ma.forEach(s),a=0;a<Oi.length;a++)f=Oi[a],f.blockedOn===t&&(f.blockedOn=null);for(;0<Oi.length&&(a=Oi[0],a.blockedOn===null);)Ym(a),a.blockedOn===null&&Oi.shift()}var lo=P.ReactCurrentBatchConfig,Ql=!0;function o2(t,s,a,f){var h=Ye,g=lo.transition;lo.transition=null;try{Ye=1,Ef(t,s,a,f)}finally{Ye=h,lo.transition=g}}function a2(t,s,a,f){var h=Ye,g=lo.transition;lo.transition=null;try{Ye=4,Ef(t,s,a,f)}finally{Ye=h,lo.transition=g}}function Ef(t,s,a,f){if(Ql){var h=Tf(t,s,a,f);if(h===null)Hf(t,s,f,Zl,a),$m(t,f);else if(i2(h,t,s,a,f))f.stopPropagation();else if($m(t,f),s&4&&-1<r2.indexOf(t)){for(;h!==null;){var g=ja(h);if(g!==null&&Bm(g),g=Tf(t,s,a,f),g===null&&Hf(t,s,f,Zl,a),g===h)break;h=g}h!==null&&f.stopPropagation()}else Hf(t,s,f,null,a)}}var Zl=null;function Tf(t,s,a,f){if(Zl=null,t=Me(f),t=bs(t),t!==null)if(s=Ie(t),s===null)t=null;else if(a=s.tag,a===13){if(t=jn(s),t!==null)return t;t=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;t=null}else s!==t&&(t=null);return Zl=t,null}function Gm(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(St()){case Fn:return 1;case ao:return 4;case _s:case Ss:return 16;case qn:return 536870912;default:return 16}default:return 16}}var Ii=null,Cf=null,Jl=null;function Km(){if(Jl)return Jl;var t,s=Cf,a=s.length,f,h="value"in Ii?Ii.value:Ii.textContent,g=h.length;for(t=0;t<a&&s[t]===h[t];t++);var _=a-t;for(f=1;f<=_&&s[a-f]===h[g-f];f++);return Jl=h.slice(t,1<f?1-f:void 0)}function eu(t){var s=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&s===13&&(t=13)):t=s,t===10&&(t=13),32<=t||t===13?t:0}function tu(){return!0}function qm(){return!1}function Qn(t){function s(a,f,h,g,_){this._reactName=a,this._targetInst=h,this.type=f,this.nativeEvent=g,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(g):g[E]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?tu:qm,this.isPropagationStopped=qm,this}return T(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=tu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=tu)},persist:function(){},isPersistent:tu}),s}var uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pf=Qn(uo),xa=T({},uo,{view:0,detail:0}),l2=Qn(xa),Mf,jf,wa,nu=T({},xa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wa&&(wa&&t.type==="mousemove"?(Mf=t.screenX-wa.screenX,jf=t.screenY-wa.screenY):jf=Mf=0,wa=t),Mf)},movementY:function(t){return"movementY"in t?t.movementY:jf}}),Qm=Qn(nu),u2=T({},nu,{dataTransfer:0}),c2=Qn(u2),f2=T({},xa,{relatedTarget:0}),Ff=Qn(f2),d2=T({},uo,{animationName:0,elapsedTime:0,pseudoElement:0}),h2=Qn(d2),p2=T({},uo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),m2=Qn(p2),g2=T({},uo,{data:0}),Zm=Qn(g2),y2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},v2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},x2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function w2(t){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(t):(t=x2[t])?!!s[t]:!1}function Nf(){return w2}var _2=T({},xa,{key:function(t){if(t.key){var s=y2[t.key]||t.key;if(s!=="Unidentified")return s}return t.type==="keypress"?(t=eu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?v2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nf,charCode:function(t){return t.type==="keypress"?eu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?eu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),S2=Qn(_2),b2=T({},nu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jm=Qn(b2),k2=T({},xa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nf}),E2=Qn(k2),T2=T({},uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),C2=Qn(T2),P2=T({},nu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),M2=Qn(P2),j2=[9,13,27,32],Df=c&&"CompositionEvent"in window,_a=null;c&&"documentMode"in document&&(_a=document.documentMode);var F2=c&&"TextEvent"in window&&!_a,eg=c&&(!Df||_a&&8<_a&&11>=_a),tg=" ",ng=!1;function rg(t,s){switch(t){case"keyup":return j2.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ig(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var co=!1;function N2(t,s){switch(t){case"compositionend":return ig(s);case"keypress":return s.which!==32?null:(ng=!0,tg);case"textInput":return t=s.data,t===tg&&ng?null:t;default:return null}}function D2(t,s){if(co)return t==="compositionend"||!Df&&rg(t,s)?(t=Km(),Jl=Cf=Ii=null,co=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return eg&&s.locale!=="ko"?null:s.data;default:return null}}var R2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sg(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s==="input"?!!R2[t.type]:s==="textarea"}function og(t,s,a,f){Qr(f),s=au(s,"onChange"),0<s.length&&(a=new Pf("onChange","change",null,a,f),t.push({event:a,listeners:s}))}var Sa=null,ba=null;function L2(t){kg(t,0)}function ru(t){var s=go(t);if(Ot(s))return t}function A2(t,s){if(t==="change")return s}var ag=!1;if(c){var Rf;if(c){var Lf="oninput"in document;if(!Lf){var lg=document.createElement("div");lg.setAttribute("oninput","return;"),Lf=typeof lg.oninput=="function"}Rf=Lf}else Rf=!1;ag=Rf&&(!document.documentMode||9<document.documentMode)}function ug(){Sa&&(Sa.detachEvent("onpropertychange",cg),ba=Sa=null)}function cg(t){if(t.propertyName==="value"&&ru(ba)){var s=[];og(s,ba,t,Me(t)),ge(L2,s)}}function z2(t,s,a){t==="focusin"?(ug(),Sa=s,ba=a,Sa.attachEvent("onpropertychange",cg)):t==="focusout"&&ug()}function O2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ru(ba)}function I2(t,s){if(t==="click")return ru(s)}function V2(t,s){if(t==="input"||t==="change")return ru(s)}function B2(t,s){return t===s&&(t!==0||1/t===1/s)||t!==t&&s!==s}var Ar=typeof Object.is=="function"?Object.is:B2;function ka(t,s){if(Ar(t,s))return!0;if(typeof t!="object"||t===null||typeof s!="object"||s===null)return!1;var a=Object.keys(t),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var h=a[f];if(!d.call(s,h)||!Ar(t[h],s[h]))return!1}return!0}function fg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function dg(t,s){var a=fg(t);t=0;for(var f;a;){if(a.nodeType===3){if(f=t+a.textContent.length,t<=s&&f>=s)return{node:a,offset:s-t};t=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=fg(a)}}function hg(t,s){return t&&s?t===s?!0:t&&t.nodeType===3?!1:s&&s.nodeType===3?hg(t,s.parentNode):"contains"in t?t.contains(s):t.compareDocumentPosition?!!(t.compareDocumentPosition(s)&16):!1:!1}function pg(){for(var t=window,s=Le();s instanceof t.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)t=s.contentWindow;else break;s=Le(t.document)}return s}function Af(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s&&(s==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||s==="textarea"||t.contentEditable==="true")}function W2(t){var s=pg(),a=t.focusedElem,f=t.selectionRange;if(s!==a&&a&&a.ownerDocument&&hg(a.ownerDocument.documentElement,a)){if(f!==null&&Af(a)){if(s=f.start,t=f.end,t===void 0&&(t=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(t,a.value.length);else if(t=(s=a.ownerDocument||document)&&s.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,g=Math.min(f.start,h);f=f.end===void 0?g:Math.min(f.end,h),!t.extend&&g>f&&(h=f,f=g,g=h),h=dg(a,g);var _=dg(a,f);h&&_&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==_.node||t.focusOffset!==_.offset)&&(s=s.createRange(),s.setStart(h.node,h.offset),t.removeAllRanges(),g>f?(t.addRange(s),t.extend(_.node,_.offset)):(s.setEnd(_.node,_.offset),t.addRange(s)))}}for(s=[],t=a;t=t.parentNode;)t.nodeType===1&&s.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)t=s[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var H2=c&&"documentMode"in document&&11>=document.documentMode,fo=null,zf=null,Ea=null,Of=!1;function mg(t,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Of||fo==null||fo!==Le(f)||(f=fo,"selectionStart"in f&&Af(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Ea&&ka(Ea,f)||(Ea=f,f=au(zf,"onSelect"),0<f.length&&(s=new Pf("onSelect","select",null,s,a),t.push({event:s,listeners:f}),s.target=fo)))}function iu(t,s){var a={};return a[t.toLowerCase()]=s.toLowerCase(),a["Webkit"+t]="webkit"+s,a["Moz"+t]="moz"+s,a}var ho={animationend:iu("Animation","AnimationEnd"),animationiteration:iu("Animation","AnimationIteration"),animationstart:iu("Animation","AnimationStart"),transitionend:iu("Transition","TransitionEnd")},If={},gg={};c&&(gg=document.createElement("div").style,"AnimationEvent"in window||(delete ho.animationend.animation,delete ho.animationiteration.animation,delete ho.animationstart.animation),"TransitionEvent"in window||delete ho.transitionend.transition);function su(t){if(If[t])return If[t];if(!ho[t])return t;var s=ho[t],a;for(a in s)if(s.hasOwnProperty(a)&&a in gg)return If[t]=s[a];return t}var yg=su("animationend"),vg=su("animationiteration"),xg=su("animationstart"),wg=su("transitionend"),_g=new Map,Sg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vi(t,s){_g.set(t,s),l(s,[t])}for(var Vf=0;Vf<Sg.length;Vf++){var Bf=Sg[Vf],U2=Bf.toLowerCase(),$2=Bf[0].toUpperCase()+Bf.slice(1);Vi(U2,"on"+$2)}Vi(yg,"onAnimationEnd"),Vi(vg,"onAnimationIteration"),Vi(xg,"onAnimationStart"),Vi("dblclick","onDoubleClick"),Vi("focusin","onFocus"),Vi("focusout","onBlur"),Vi(wg,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Y2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function bg(t,s,a){var f=t.type||"unknown-event";t.currentTarget=a,Qe(f,s,void 0,t),t.currentTarget=null}function kg(t,s){s=(s&4)!==0;for(var a=0;a<t.length;a++){var f=t[a],h=f.event;f=f.listeners;e:{var g=void 0;if(s)for(var _=f.length-1;0<=_;_--){var E=f[_],F=E.instance,B=E.currentTarget;if(E=E.listener,F!==g&&h.isPropagationStopped())break e;bg(h,E,B),g=F}else for(_=0;_<f.length;_++){if(E=f[_],F=E.instance,B=E.currentTarget,E=E.listener,F!==g&&h.isPropagationStopped())break e;bg(h,E,B),g=F}}}if(Fe)throw t=nt,Fe=!1,nt=null,t}function rt(t,s){var a=s[Kf];a===void 0&&(a=s[Kf]=new Set);var f=t+"__bubble";a.has(f)||(Eg(s,t,2,!1),a.add(f))}function Wf(t,s,a){var f=0;s&&(f|=4),Eg(a,t,f,s)}var ou="_reactListening"+Math.random().toString(36).slice(2);function Ca(t){if(!t[ou]){t[ou]=!0,i.forEach(function(a){a!=="selectionchange"&&(Y2.has(a)||Wf(a,!1,t),Wf(a,!0,t))});var s=t.nodeType===9?t:t.ownerDocument;s===null||s[ou]||(s[ou]=!0,Wf("selectionchange",!1,s))}}function Eg(t,s,a,f){switch(Gm(s)){case 1:var h=o2;break;case 4:h=a2;break;default:h=Ef}a=h.bind(null,s,a,t),h=void 0,!ee||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(h=!0),f?h!==void 0?t.addEventListener(s,a,{capture:!0,passive:h}):t.addEventListener(s,a,!0):h!==void 0?t.addEventListener(s,a,{passive:h}):t.addEventListener(s,a,!1)}function Hf(t,s,a,f,h){var g=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var _=f.tag;if(_===3||_===4){var E=f.stateNode.containerInfo;if(E===h||E.nodeType===8&&E.parentNode===h)break;if(_===4)for(_=f.return;_!==null;){var F=_.tag;if((F===3||F===4)&&(F=_.stateNode.containerInfo,F===h||F.nodeType===8&&F.parentNode===h))return;_=_.return}for(;E!==null;){if(_=bs(E),_===null)return;if(F=_.tag,F===5||F===6){f=g=_;continue e}E=E.parentNode}}f=f.return}ge(function(){var B=g,G=Me(a),q=[];e:{var X=_g.get(t);if(X!==void 0){var re=Pf,ae=t;switch(t){case"keypress":if(eu(a)===0)break e;case"keydown":case"keyup":re=S2;break;case"focusin":ae="focus",re=Ff;break;case"focusout":ae="blur",re=Ff;break;case"beforeblur":case"afterblur":re=Ff;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":re=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":re=c2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":re=E2;break;case yg:case vg:case xg:re=h2;break;case wg:re=C2;break;case"scroll":re=l2;break;case"wheel":re=M2;break;case"copy":case"cut":case"paste":re=m2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":re=Jm}var ue=(s&4)!==0,bt=!ue&&t==="scroll",A=ue?X!==null?X+"Capture":null:X;ue=[];for(var D=B,V;D!==null;){V=D;var Z=V.stateNode;if(V.tag===5&&Z!==null&&(V=Z,A!==null&&(Z=Oe(D,A),Z!=null&&ue.push(Pa(D,Z,V)))),bt)break;D=D.return}0<ue.length&&(X=new re(X,ae,null,a,G),q.push({event:X,listeners:ue}))}}if((s&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",re=t==="mouseout"||t==="pointerout",X&&a!==Dr&&(ae=a.relatedTarget||a.fromElement)&&(bs(ae)||ae[gi]))break e;if((re||X)&&(X=G.window===G?G:(X=G.ownerDocument)?X.defaultView||X.parentWindow:window,re?(ae=a.relatedTarget||a.toElement,re=B,ae=ae?bs(ae):null,ae!==null&&(bt=Ie(ae),ae!==bt||ae.tag!==5&&ae.tag!==6)&&(ae=null)):(re=null,ae=B),re!==ae)){if(ue=Qm,Z="onMouseLeave",A="onMouseEnter",D="mouse",(t==="pointerout"||t==="pointerover")&&(ue=Jm,Z="onPointerLeave",A="onPointerEnter",D="pointer"),bt=re==null?X:go(re),V=ae==null?X:go(ae),X=new ue(Z,D+"leave",re,a,G),X.target=bt,X.relatedTarget=V,Z=null,bs(G)===B&&(ue=new ue(A,D+"enter",ae,a,G),ue.target=V,ue.relatedTarget=bt,Z=ue),bt=Z,re&&ae)t:{for(ue=re,A=ae,D=0,V=ue;V;V=po(V))D++;for(V=0,Z=A;Z;Z=po(Z))V++;for(;0<D-V;)ue=po(ue),D--;for(;0<V-D;)A=po(A),V--;for(;D--;){if(ue===A||A!==null&&ue===A.alternate)break t;ue=po(ue),A=po(A)}ue=null}else ue=null;re!==null&&Tg(q,X,re,ue,!1),ae!==null&&bt!==null&&Tg(q,bt,ae,ue,!0)}}e:{if(X=B?go(B):window,re=X.nodeName&&X.nodeName.toLowerCase(),re==="select"||re==="input"&&X.type==="file")var de=A2;else if(sg(X))if(ag)de=V2;else{de=O2;var ye=z2}else(re=X.nodeName)&&re.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(de=I2);if(de&&(de=de(t,B))){og(q,de,a,G);break e}ye&&ye(t,X,B),t==="focusout"&&(ye=X._wrapperState)&&ye.controlled&&X.type==="number"&&Xn(X,"number",X.value)}switch(ye=B?go(B):window,t){case"focusin":(sg(ye)||ye.contentEditable==="true")&&(fo=ye,zf=B,Ea=null);break;case"focusout":Ea=zf=fo=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,mg(q,a,G);break;case"selectionchange":if(H2)break;case"keydown":case"keyup":mg(q,a,G)}var ve;if(Df)e:{switch(t){case"compositionstart":var Ee="onCompositionStart";break e;case"compositionend":Ee="onCompositionEnd";break e;case"compositionupdate":Ee="onCompositionUpdate";break e}Ee=void 0}else co?rg(t,a)&&(Ee="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Ee="onCompositionStart");Ee&&(eg&&a.locale!=="ko"&&(co||Ee!=="onCompositionStart"?Ee==="onCompositionEnd"&&co&&(ve=Km()):(Ii=G,Cf="value"in Ii?Ii.value:Ii.textContent,co=!0)),ye=au(B,Ee),0<ye.length&&(Ee=new Zm(Ee,t,null,a,G),q.push({event:Ee,listeners:ye}),ve?Ee.data=ve:(ve=ig(a),ve!==null&&(Ee.data=ve)))),(ve=F2?N2(t,a):D2(t,a))&&(B=au(B,"onBeforeInput"),0<B.length&&(G=new Zm("onBeforeInput","beforeinput",null,a,G),q.push({event:G,listeners:B}),G.data=ve))}kg(q,s)})}function Pa(t,s,a){return{instance:t,listener:s,currentTarget:a}}function au(t,s){for(var a=s+"Capture",f=[];t!==null;){var h=t,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=Oe(t,a),g!=null&&f.unshift(Pa(t,g,h)),g=Oe(t,s),g!=null&&f.push(Pa(t,g,h))),t=t.return}return f}function po(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Tg(t,s,a,f,h){for(var g=s._reactName,_=[];a!==null&&a!==f;){var E=a,F=E.alternate,B=E.stateNode;if(F!==null&&F===f)break;E.tag===5&&B!==null&&(E=B,h?(F=Oe(a,g),F!=null&&_.unshift(Pa(a,F,E))):h||(F=Oe(a,g),F!=null&&_.push(Pa(a,F,E)))),a=a.return}_.length!==0&&t.push({event:s,listeners:_})}var X2=/\r\n?/g,G2=/\u0000|\uFFFD/g;function Cg(t){return(typeof t=="string"?t:""+t).replace(X2,`
`).replace(G2,"")}function lu(t,s,a){if(s=Cg(s),Cg(t)!==s&&a)throw Error(n(425))}function uu(){}var Uf=null,$f=null;function Yf(t,s){return t==="textarea"||t==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Xf=typeof setTimeout=="function"?setTimeout:void 0,K2=typeof clearTimeout=="function"?clearTimeout:void 0,Pg=typeof Promise=="function"?Promise:void 0,q2=typeof queueMicrotask=="function"?queueMicrotask:typeof Pg<"u"?function(t){return Pg.resolve(null).then(t).catch(Q2)}:Xf;function Q2(t){setTimeout(function(){throw t})}function Gf(t,s){var a=s,f=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(f===0){t.removeChild(h),va(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=h}while(a);va(s)}function Bi(t){for(;t!=null;t=t.nextSibling){var s=t.nodeType;if(s===1||s===3)break;if(s===8){if(s=t.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return t}function Mg(t){t=t.previousSibling;for(var s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return t;s--}else a==="/$"&&s++}t=t.previousSibling}return null}var mo=Math.random().toString(36).slice(2),ei="__reactFiber$"+mo,Ma="__reactProps$"+mo,gi="__reactContainer$"+mo,Kf="__reactEvents$"+mo,Z2="__reactListeners$"+mo,J2="__reactHandles$"+mo;function bs(t){var s=t[ei];if(s)return s;for(var a=t.parentNode;a;){if(s=a[gi]||a[ei]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(t=Mg(t);t!==null;){if(a=t[ei])return a;t=Mg(t)}return s}t=a,a=t.parentNode}return null}function ja(t){return t=t[ei]||t[gi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function go(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function cu(t){return t[Ma]||null}var qf=[],yo=-1;function Wi(t){return{current:t}}function it(t){0>yo||(t.current=qf[yo],qf[yo]=null,yo--)}function Je(t,s){yo++,qf[yo]=t.current,t.current=s}var Hi={},sn=Wi(Hi),Nn=Wi(!1),ks=Hi;function vo(t,s){var a=t.type.contextTypes;if(!a)return Hi;var f=t.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in a)h[g]=s[g];return f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=h),h}function Dn(t){return t=t.childContextTypes,t!=null}function fu(){it(Nn),it(sn)}function jg(t,s,a){if(sn.current!==Hi)throw Error(n(168));Je(sn,s),Je(Nn,a)}function Fg(t,s,a){var f=t.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var h in f)if(!(h in s))throw Error(n(108,Se(t)||"Unknown",h));return T({},a,f)}function du(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Hi,ks=sn.current,Je(sn,t),Je(Nn,Nn.current),!0}function Ng(t,s,a){var f=t.stateNode;if(!f)throw Error(n(169));a?(t=Fg(t,s,ks),f.__reactInternalMemoizedMergedChildContext=t,it(Nn),it(sn),Je(sn,t)):it(Nn),Je(Nn,a)}var yi=null,hu=!1,Qf=!1;function Dg(t){yi===null?yi=[t]:yi.push(t)}function eS(t){hu=!0,Dg(t)}function Ui(){if(!Qf&&yi!==null){Qf=!0;var t=0,s=Ye;try{var a=yi;for(Ye=1;t<a.length;t++){var f=a[t];do f=f(!0);while(f!==null)}yi=null,hu=!1}catch(h){throw yi!==null&&(yi=yi.slice(t+1)),Ct(Fn,Ui),h}finally{Ye=s,Qf=!1}}return null}var xo=[],wo=0,pu=null,mu=0,mr=[],gr=0,Es=null,vi=1,xi="";function Ts(t,s){xo[wo++]=mu,xo[wo++]=pu,pu=t,mu=s}function Rg(t,s,a){mr[gr++]=vi,mr[gr++]=xi,mr[gr++]=Es,Es=t;var f=vi;t=xi;var h=32-Lr(f)-1;f&=~(1<<h),a+=1;var g=32-Lr(s)+h;if(30<g){var _=h-h%5;g=(f&(1<<_)-1).toString(32),f>>=_,h-=_,vi=1<<32-Lr(s)+h|a<<h|f,xi=g+t}else vi=1<<g|a<<h|f,xi=t}function Zf(t){t.return!==null&&(Ts(t,1),Rg(t,1,0))}function Jf(t){for(;t===pu;)pu=xo[--wo],xo[wo]=null,mu=xo[--wo],xo[wo]=null;for(;t===Es;)Es=mr[--gr],mr[gr]=null,xi=mr[--gr],mr[gr]=null,vi=mr[--gr],mr[gr]=null}var Zn=null,Jn=null,ot=!1,zr=null;function Lg(t,s){var a=wr(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=t,s=t.deletions,s===null?(t.deletions=[a],t.flags|=16):s.push(a)}function Ag(t,s){switch(t.tag){case 5:var a=t.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=Bi(s.firstChild),!0):!1;case 6:return s=t.pendingProps===""||s.nodeType!==3?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=Es!==null?{id:vi,overflow:xi}:null,t.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=wr(18,null,null,0),a.stateNode=s,a.return=t,t.child=a,Zn=t,Jn=null,!0):!1;default:return!1}}function ed(t){return(t.mode&1)!==0&&(t.flags&128)===0}function td(t){if(ot){var s=Jn;if(s){var a=s;if(!Ag(t,s)){if(ed(t))throw Error(n(418));s=Bi(a.nextSibling);var f=Zn;s&&Ag(t,s)?Lg(f,a):(t.flags=t.flags&-4097|2,ot=!1,Zn=t)}}else{if(ed(t))throw Error(n(418));t.flags=t.flags&-4097|2,ot=!1,Zn=t}}}function zg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Zn=t}function gu(t){if(t!==Zn)return!1;if(!ot)return zg(t),ot=!0,!1;var s;if((s=t.tag!==3)&&!(s=t.tag!==5)&&(s=t.type,s=s!=="head"&&s!=="body"&&!Yf(t.type,t.memoizedProps)),s&&(s=Jn)){if(ed(t))throw Og(),Error(n(418));for(;s;)Lg(t,s),s=Bi(s.nextSibling)}if(zg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(s===0){Jn=Bi(t.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}t=t.nextSibling}Jn=null}}else Jn=Zn?Bi(t.stateNode.nextSibling):null;return!0}function Og(){for(var t=Jn;t;)t=Bi(t.nextSibling)}function _o(){Jn=Zn=null,ot=!1}function nd(t){zr===null?zr=[t]:zr.push(t)}var tS=P.ReactCurrentBatchConfig;function Fa(t,s,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var f=a.stateNode}if(!f)throw Error(n(147,t));var h=f,g=""+t;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===g?s.ref:(s=function(_){var E=h.refs;_===null?delete E[g]:E[g]=_},s._stringRef=g,s)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function yu(t,s){throw t=Object.prototype.toString.call(s),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":t))}function Ig(t){var s=t._init;return s(t._payload)}function Vg(t){function s(A,D){if(t){var V=A.deletions;V===null?(A.deletions=[D],A.flags|=16):V.push(D)}}function a(A,D){if(!t)return null;for(;D!==null;)s(A,D),D=D.sibling;return null}function f(A,D){for(A=new Map;D!==null;)D.key!==null?A.set(D.key,D):A.set(D.index,D),D=D.sibling;return A}function h(A,D){return A=Zi(A,D),A.index=0,A.sibling=null,A}function g(A,D,V){return A.index=V,t?(V=A.alternate,V!==null?(V=V.index,V<D?(A.flags|=2,D):V):(A.flags|=2,D)):(A.flags|=1048576,D)}function _(A){return t&&A.alternate===null&&(A.flags|=2),A}function E(A,D,V,Z){return D===null||D.tag!==6?(D=Xd(V,A.mode,Z),D.return=A,D):(D=h(D,V),D.return=A,D)}function F(A,D,V,Z){var de=V.type;return de===R?G(A,D,V.props.children,Z,V.key):D!==null&&(D.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Ig(de)===D.type)?(Z=h(D,V.props),Z.ref=Fa(A,D,V),Z.return=A,Z):(Z=Bu(V.type,V.key,V.props,null,A.mode,Z),Z.ref=Fa(A,D,V),Z.return=A,Z)}function B(A,D,V,Z){return D===null||D.tag!==4||D.stateNode.containerInfo!==V.containerInfo||D.stateNode.implementation!==V.implementation?(D=Gd(V,A.mode,Z),D.return=A,D):(D=h(D,V.children||[]),D.return=A,D)}function G(A,D,V,Z,de){return D===null||D.tag!==7?(D=Rs(V,A.mode,Z,de),D.return=A,D):(D=h(D,V),D.return=A,D)}function q(A,D,V){if(typeof D=="string"&&D!==""||typeof D=="number")return D=Xd(""+D,A.mode,V),D.return=A,D;if(typeof D=="object"&&D!==null){switch(D.$$typeof){case L:return V=Bu(D.type,D.key,D.props,null,A.mode,V),V.ref=Fa(A,null,D),V.return=A,V;case O:return D=Gd(D,A.mode,V),D.return=A,D;case ce:var Z=D._init;return q(A,Z(D._payload),V)}if(Pn(D)||Q(D))return D=Rs(D,A.mode,V,null),D.return=A,D;yu(A,D)}return null}function X(A,D,V,Z){var de=D!==null?D.key:null;if(typeof V=="string"&&V!==""||typeof V=="number")return de!==null?null:E(A,D,""+V,Z);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case L:return V.key===de?F(A,D,V,Z):null;case O:return V.key===de?B(A,D,V,Z):null;case ce:return de=V._init,X(A,D,de(V._payload),Z)}if(Pn(V)||Q(V))return de!==null?null:G(A,D,V,Z,null);yu(A,V)}return null}function re(A,D,V,Z,de){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return A=A.get(V)||null,E(D,A,""+Z,de);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case L:return A=A.get(Z.key===null?V:Z.key)||null,F(D,A,Z,de);case O:return A=A.get(Z.key===null?V:Z.key)||null,B(D,A,Z,de);case ce:var ye=Z._init;return re(A,D,V,ye(Z._payload),de)}if(Pn(Z)||Q(Z))return A=A.get(V)||null,G(D,A,Z,de,null);yu(D,Z)}return null}function ae(A,D,V,Z){for(var de=null,ye=null,ve=D,Ee=D=0,Ut=null;ve!==null&&Ee<V.length;Ee++){ve.index>Ee?(Ut=ve,ve=null):Ut=ve.sibling;var He=X(A,ve,V[Ee],Z);if(He===null){ve===null&&(ve=Ut);break}t&&ve&&He.alternate===null&&s(A,ve),D=g(He,D,Ee),ye===null?de=He:ye.sibling=He,ye=He,ve=Ut}if(Ee===V.length)return a(A,ve),ot&&Ts(A,Ee),de;if(ve===null){for(;Ee<V.length;Ee++)ve=q(A,V[Ee],Z),ve!==null&&(D=g(ve,D,Ee),ye===null?de=ve:ye.sibling=ve,ye=ve);return ot&&Ts(A,Ee),de}for(ve=f(A,ve);Ee<V.length;Ee++)Ut=re(ve,A,Ee,V[Ee],Z),Ut!==null&&(t&&Ut.alternate!==null&&ve.delete(Ut.key===null?Ee:Ut.key),D=g(Ut,D,Ee),ye===null?de=Ut:ye.sibling=Ut,ye=Ut);return t&&ve.forEach(function(Ji){return s(A,Ji)}),ot&&Ts(A,Ee),de}function ue(A,D,V,Z){var de=Q(V);if(typeof de!="function")throw Error(n(150));if(V=de.call(V),V==null)throw Error(n(151));for(var ye=de=null,ve=D,Ee=D=0,Ut=null,He=V.next();ve!==null&&!He.done;Ee++,He=V.next()){ve.index>Ee?(Ut=ve,ve=null):Ut=ve.sibling;var Ji=X(A,ve,He.value,Z);if(Ji===null){ve===null&&(ve=Ut);break}t&&ve&&Ji.alternate===null&&s(A,ve),D=g(Ji,D,Ee),ye===null?de=Ji:ye.sibling=Ji,ye=Ji,ve=Ut}if(He.done)return a(A,ve),ot&&Ts(A,Ee),de;if(ve===null){for(;!He.done;Ee++,He=V.next())He=q(A,He.value,Z),He!==null&&(D=g(He,D,Ee),ye===null?de=He:ye.sibling=He,ye=He);return ot&&Ts(A,Ee),de}for(ve=f(A,ve);!He.done;Ee++,He=V.next())He=re(ve,A,Ee,He.value,Z),He!==null&&(t&&He.alternate!==null&&ve.delete(He.key===null?Ee:He.key),D=g(He,D,Ee),ye===null?de=He:ye.sibling=He,ye=He);return t&&ve.forEach(function(RS){return s(A,RS)}),ot&&Ts(A,Ee),de}function bt(A,D,V,Z){if(typeof V=="object"&&V!==null&&V.type===R&&V.key===null&&(V=V.props.children),typeof V=="object"&&V!==null){switch(V.$$typeof){case L:e:{for(var de=V.key,ye=D;ye!==null;){if(ye.key===de){if(de=V.type,de===R){if(ye.tag===7){a(A,ye.sibling),D=h(ye,V.props.children),D.return=A,A=D;break e}}else if(ye.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Ig(de)===ye.type){a(A,ye.sibling),D=h(ye,V.props),D.ref=Fa(A,ye,V),D.return=A,A=D;break e}a(A,ye);break}else s(A,ye);ye=ye.sibling}V.type===R?(D=Rs(V.props.children,A.mode,Z,V.key),D.return=A,A=D):(Z=Bu(V.type,V.key,V.props,null,A.mode,Z),Z.ref=Fa(A,D,V),Z.return=A,A=Z)}return _(A);case O:e:{for(ye=V.key;D!==null;){if(D.key===ye)if(D.tag===4&&D.stateNode.containerInfo===V.containerInfo&&D.stateNode.implementation===V.implementation){a(A,D.sibling),D=h(D,V.children||[]),D.return=A,A=D;break e}else{a(A,D);break}else s(A,D);D=D.sibling}D=Gd(V,A.mode,Z),D.return=A,A=D}return _(A);case ce:return ye=V._init,bt(A,D,ye(V._payload),Z)}if(Pn(V))return ae(A,D,V,Z);if(Q(V))return ue(A,D,V,Z);yu(A,V)}return typeof V=="string"&&V!==""||typeof V=="number"?(V=""+V,D!==null&&D.tag===6?(a(A,D.sibling),D=h(D,V),D.return=A,A=D):(a(A,D),D=Xd(V,A.mode,Z),D.return=A,A=D),_(A)):a(A,D)}return bt}var So=Vg(!0),Bg=Vg(!1),vu=Wi(null),xu=null,bo=null,rd=null;function id(){rd=bo=xu=null}function sd(t){var s=vu.current;it(vu),t._currentValue=s}function od(t,s,a){for(;t!==null;){var f=t.alternate;if((t.childLanes&s)!==s?(t.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),t===a)break;t=t.return}}function ko(t,s){xu=t,rd=bo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&s)!==0&&(Rn=!0),t.firstContext=null)}function yr(t){var s=t._currentValue;if(rd!==t)if(t={context:t,memoizedValue:s,next:null},bo===null){if(xu===null)throw Error(n(308));bo=t,xu.dependencies={lanes:0,firstContext:t}}else bo=bo.next=t;return s}var Cs=null;function ad(t){Cs===null?Cs=[t]:Cs.push(t)}function Wg(t,s,a,f){var h=s.interleaved;return h===null?(a.next=a,ad(s)):(a.next=h.next,h.next=a),s.interleaved=a,wi(t,f)}function wi(t,s){t.lanes|=s;var a=t.alternate;for(a!==null&&(a.lanes|=s),a=t,t=t.return;t!==null;)t.childLanes|=s,a=t.alternate,a!==null&&(a.childLanes|=s),a=t,t=t.return;return a.tag===3?a.stateNode:null}var $i=!1;function ld(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Hg(t,s){t=t.updateQueue,s.updateQueue===t&&(s.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function _i(t,s){return{eventTime:t,lane:s,tag:0,payload:null,callback:null,next:null}}function Yi(t,s,a){var f=t.updateQueue;if(f===null)return null;if(f=f.shared,(Be&2)!==0){var h=f.pending;return h===null?s.next=s:(s.next=h.next,h.next=s),f.pending=s,wi(t,a)}return h=f.interleaved,h===null?(s.next=s,ad(f)):(s.next=h.next,h.next=s),f.interleaved=s,wi(t,a)}function wu(t,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,Sf(t,a)}}function Ug(t,s){var a=t.updateQueue,f=t.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var h=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var _={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?h=g=_:g=g.next=_,a=a.next}while(a!==null);g===null?h=g=s:g=g.next=s}else h=g=s;a={baseState:f.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:f.shared,effects:f.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=s:t.next=s,a.lastBaseUpdate=s}function _u(t,s,a,f){var h=t.updateQueue;$i=!1;var g=h.firstBaseUpdate,_=h.lastBaseUpdate,E=h.shared.pending;if(E!==null){h.shared.pending=null;var F=E,B=F.next;F.next=null,_===null?g=B:_.next=B,_=F;var G=t.alternate;G!==null&&(G=G.updateQueue,E=G.lastBaseUpdate,E!==_&&(E===null?G.firstBaseUpdate=B:E.next=B,G.lastBaseUpdate=F))}if(g!==null){var q=h.baseState;_=0,G=B=F=null,E=g;do{var X=E.lane,re=E.eventTime;if((f&X)===X){G!==null&&(G=G.next={eventTime:re,lane:0,tag:E.tag,payload:E.payload,callback:E.callback,next:null});e:{var ae=t,ue=E;switch(X=s,re=a,ue.tag){case 1:if(ae=ue.payload,typeof ae=="function"){q=ae.call(re,q,X);break e}q=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ue.payload,X=typeof ae=="function"?ae.call(re,q,X):ae,X==null)break e;q=T({},q,X);break e;case 2:$i=!0}}E.callback!==null&&E.lane!==0&&(t.flags|=64,X=h.effects,X===null?h.effects=[E]:X.push(E))}else re={eventTime:re,lane:X,tag:E.tag,payload:E.payload,callback:E.callback,next:null},G===null?(B=G=re,F=q):G=G.next=re,_|=X;if(E=E.next,E===null){if(E=h.shared.pending,E===null)break;X=E,E=X.next,X.next=null,h.lastBaseUpdate=X,h.shared.pending=null}}while(!0);if(G===null&&(F=q),h.baseState=F,h.firstBaseUpdate=B,h.lastBaseUpdate=G,s=h.shared.interleaved,s!==null){h=s;do _|=h.lane,h=h.next;while(h!==s)}else g===null&&(h.shared.lanes=0);js|=_,t.lanes=_,t.memoizedState=q}}function $g(t,s,a){if(t=s.effects,s.effects=null,t!==null)for(s=0;s<t.length;s++){var f=t[s],h=f.callback;if(h!==null){if(f.callback=null,f=a,typeof h!="function")throw Error(n(191,h));h.call(f)}}}var Na={},ti=Wi(Na),Da=Wi(Na),Ra=Wi(Na);function Ps(t){if(t===Na)throw Error(n(174));return t}function ud(t,s){switch(Je(Ra,s),Je(Da,t),Je(ti,Na),t=s.nodeType,t){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:tt(null,"");break;default:t=t===8?s.parentNode:s,s=t.namespaceURI||null,t=t.tagName,s=tt(s,t)}it(ti),Je(ti,s)}function Eo(){it(ti),it(Da),it(Ra)}function Yg(t){Ps(Ra.current);var s=Ps(ti.current),a=tt(s,t.type);s!==a&&(Je(Da,t),Je(ti,a))}function cd(t){Da.current===t&&(it(ti),it(Da))}var ut=Wi(0);function Su(t){for(var s=t;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var fd=[];function dd(){for(var t=0;t<fd.length;t++)fd[t]._workInProgressVersionPrimary=null;fd.length=0}var bu=P.ReactCurrentDispatcher,hd=P.ReactCurrentBatchConfig,Ms=0,ct=null,Dt=null,Wt=null,ku=!1,La=!1,Aa=0,nS=0;function on(){throw Error(n(321))}function pd(t,s){if(s===null)return!1;for(var a=0;a<s.length&&a<t.length;a++)if(!Ar(t[a],s[a]))return!1;return!0}function md(t,s,a,f,h,g){if(Ms=g,ct=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,bu.current=t===null||t.memoizedState===null?oS:aS,t=a(f,h),La){g=0;do{if(La=!1,Aa=0,25<=g)throw Error(n(301));g+=1,Wt=Dt=null,s.updateQueue=null,bu.current=lS,t=a(f,h)}while(La)}if(bu.current=Cu,s=Dt!==null&&Dt.next!==null,Ms=0,Wt=Dt=ct=null,ku=!1,s)throw Error(n(300));return t}function gd(){var t=Aa!==0;return Aa=0,t}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wt===null?ct.memoizedState=Wt=t:Wt=Wt.next=t,Wt}function vr(){if(Dt===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=Dt.next;var s=Wt===null?ct.memoizedState:Wt.next;if(s!==null)Wt=s,Dt=t;else{if(t===null)throw Error(n(310));Dt=t,t={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},Wt===null?ct.memoizedState=Wt=t:Wt=Wt.next=t}return Wt}function za(t,s){return typeof s=="function"?s(t):s}function yd(t){var s=vr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=Dt,h=f.baseQueue,g=a.pending;if(g!==null){if(h!==null){var _=h.next;h.next=g.next,g.next=_}f.baseQueue=h=g,a.pending=null}if(h!==null){g=h.next,f=f.baseState;var E=_=null,F=null,B=g;do{var G=B.lane;if((Ms&G)===G)F!==null&&(F=F.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),f=B.hasEagerState?B.eagerState:t(f,B.action);else{var q={lane:G,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};F===null?(E=F=q,_=f):F=F.next=q,ct.lanes|=G,js|=G}B=B.next}while(B!==null&&B!==g);F===null?_=f:F.next=E,Ar(f,s.memoizedState)||(Rn=!0),s.memoizedState=f,s.baseState=_,s.baseQueue=F,a.lastRenderedState=f}if(t=a.interleaved,t!==null){h=t;do g=h.lane,ct.lanes|=g,js|=g,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function vd(t){var s=vr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=a.dispatch,h=a.pending,g=s.memoizedState;if(h!==null){a.pending=null;var _=h=h.next;do g=t(g,_.action),_=_.next;while(_!==h);Ar(g,s.memoizedState)||(Rn=!0),s.memoizedState=g,s.baseQueue===null&&(s.baseState=g),a.lastRenderedState=g}return[g,f]}function Xg(){}function Gg(t,s){var a=ct,f=vr(),h=s(),g=!Ar(f.memoizedState,h);if(g&&(f.memoizedState=h,Rn=!0),f=f.queue,xd(Qg.bind(null,a,f,t),[t]),f.getSnapshot!==s||g||Wt!==null&&Wt.memoizedState.tag&1){if(a.flags|=2048,Oa(9,qg.bind(null,a,f,h,s),void 0,null),Ht===null)throw Error(n(349));(Ms&30)!==0||Kg(a,s,h)}return h}function Kg(t,s,a){t.flags|=16384,t={getSnapshot:s,value:a},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.stores=[t]):(a=s.stores,a===null?s.stores=[t]:a.push(t))}function qg(t,s,a,f){s.value=a,s.getSnapshot=f,Zg(s)&&Jg(t)}function Qg(t,s,a){return a(function(){Zg(s)&&Jg(t)})}function Zg(t){var s=t.getSnapshot;t=t.value;try{var a=s();return!Ar(t,a)}catch{return!0}}function Jg(t){var s=wi(t,1);s!==null&&Br(s,t,1,-1)}function e0(t){var s=ni();return typeof t=="function"&&(t=t()),s.memoizedState=s.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:t},s.queue=t,t=t.dispatch=sS.bind(null,ct,t),[s.memoizedState,t]}function Oa(t,s,a,f){return t={tag:t,create:s,destroy:a,deps:f,next:null},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.lastEffect=t.next=t):(a=s.lastEffect,a===null?s.lastEffect=t.next=t:(f=a.next,a.next=t,t.next=f,s.lastEffect=t)),t}function t0(){return vr().memoizedState}function Eu(t,s,a,f){var h=ni();ct.flags|=t,h.memoizedState=Oa(1|s,a,void 0,f===void 0?null:f)}function Tu(t,s,a,f){var h=vr();f=f===void 0?null:f;var g=void 0;if(Dt!==null){var _=Dt.memoizedState;if(g=_.destroy,f!==null&&pd(f,_.deps)){h.memoizedState=Oa(s,a,g,f);return}}ct.flags|=t,h.memoizedState=Oa(1|s,a,g,f)}function n0(t,s){return Eu(8390656,8,t,s)}function xd(t,s){return Tu(2048,8,t,s)}function r0(t,s){return Tu(4,2,t,s)}function i0(t,s){return Tu(4,4,t,s)}function s0(t,s){if(typeof s=="function")return t=t(),s(t),function(){s(null)};if(s!=null)return t=t(),s.current=t,function(){s.current=null}}function o0(t,s,a){return a=a!=null?a.concat([t]):null,Tu(4,4,s0.bind(null,s,t),a)}function wd(){}function a0(t,s){var a=vr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&pd(s,f[1])?f[0]:(a.memoizedState=[t,s],t)}function l0(t,s){var a=vr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&pd(s,f[1])?f[0]:(t=t(),a.memoizedState=[t,s],t)}function u0(t,s,a){return(Ms&21)===0?(t.baseState&&(t.baseState=!1,Rn=!0),t.memoizedState=a):(Ar(a,s)||(a=Im(),ct.lanes|=a,js|=a,t.baseState=!0),s)}function rS(t,s){var a=Ye;Ye=a!==0&&4>a?a:4,t(!0);var f=hd.transition;hd.transition={};try{t(!1),s()}finally{Ye=a,hd.transition=f}}function c0(){return vr().memoizedState}function iS(t,s,a){var f=qi(t);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},f0(t))d0(s,a);else if(a=Wg(t,s,a,f),a!==null){var h=xn();Br(a,t,f,h),h0(a,s,f)}}function sS(t,s,a){var f=qi(t),h={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(f0(t))d0(s,h);else{var g=t.alternate;if(t.lanes===0&&(g===null||g.lanes===0)&&(g=s.lastRenderedReducer,g!==null))try{var _=s.lastRenderedState,E=g(_,a);if(h.hasEagerState=!0,h.eagerState=E,Ar(E,_)){var F=s.interleaved;F===null?(h.next=h,ad(s)):(h.next=F.next,F.next=h),s.interleaved=h;return}}catch{}finally{}a=Wg(t,s,h,f),a!==null&&(h=xn(),Br(a,t,f,h),h0(a,s,f))}}function f0(t){var s=t.alternate;return t===ct||s!==null&&s===ct}function d0(t,s){La=ku=!0;var a=t.pending;a===null?s.next=s:(s.next=a.next,a.next=s),t.pending=s}function h0(t,s,a){if((a&4194240)!==0){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,Sf(t,a)}}var Cu={readContext:yr,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},oS={readContext:yr,useCallback:function(t,s){return ni().memoizedState=[t,s===void 0?null:s],t},useContext:yr,useEffect:n0,useImperativeHandle:function(t,s,a){return a=a!=null?a.concat([t]):null,Eu(4194308,4,s0.bind(null,s,t),a)},useLayoutEffect:function(t,s){return Eu(4194308,4,t,s)},useInsertionEffect:function(t,s){return Eu(4,2,t,s)},useMemo:function(t,s){var a=ni();return s=s===void 0?null:s,t=t(),a.memoizedState=[t,s],t},useReducer:function(t,s,a){var f=ni();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},f.queue=t,t=t.dispatch=iS.bind(null,ct,t),[f.memoizedState,t]},useRef:function(t){var s=ni();return t={current:t},s.memoizedState=t},useState:e0,useDebugValue:wd,useDeferredValue:function(t){return ni().memoizedState=t},useTransition:function(){var t=e0(!1),s=t[0];return t=rS.bind(null,t[1]),ni().memoizedState=t,[s,t]},useMutableSource:function(){},useSyncExternalStore:function(t,s,a){var f=ct,h=ni();if(ot){if(a===void 0)throw Error(n(407));a=a()}else{if(a=s(),Ht===null)throw Error(n(349));(Ms&30)!==0||Kg(f,s,a)}h.memoizedState=a;var g={value:a,getSnapshot:s};return h.queue=g,n0(Qg.bind(null,f,g,t),[t]),f.flags|=2048,Oa(9,qg.bind(null,f,g,a,s),void 0,null),a},useId:function(){var t=ni(),s=Ht.identifierPrefix;if(ot){var a=xi,f=vi;a=(f&~(1<<32-Lr(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=Aa++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=nS++,s=":"+s+"r"+a.toString(32)+":";return t.memoizedState=s},unstable_isNewReconciler:!1},aS={readContext:yr,useCallback:a0,useContext:yr,useEffect:xd,useImperativeHandle:o0,useInsertionEffect:r0,useLayoutEffect:i0,useMemo:l0,useReducer:yd,useRef:t0,useState:function(){return yd(za)},useDebugValue:wd,useDeferredValue:function(t){var s=vr();return u0(s,Dt.memoizedState,t)},useTransition:function(){var t=yd(za)[0],s=vr().memoizedState;return[t,s]},useMutableSource:Xg,useSyncExternalStore:Gg,useId:c0,unstable_isNewReconciler:!1},lS={readContext:yr,useCallback:a0,useContext:yr,useEffect:xd,useImperativeHandle:o0,useInsertionEffect:r0,useLayoutEffect:i0,useMemo:l0,useReducer:vd,useRef:t0,useState:function(){return vd(za)},useDebugValue:wd,useDeferredValue:function(t){var s=vr();return Dt===null?s.memoizedState=t:u0(s,Dt.memoizedState,t)},useTransition:function(){var t=vd(za)[0],s=vr().memoizedState;return[t,s]},useMutableSource:Xg,useSyncExternalStore:Gg,useId:c0,unstable_isNewReconciler:!1};function Or(t,s){if(t&&t.defaultProps){s=T({},s),t=t.defaultProps;for(var a in t)s[a]===void 0&&(s[a]=t[a]);return s}return s}function _d(t,s,a,f){s=t.memoizedState,a=a(f,s),a=a==null?s:T({},s,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Pu={isMounted:function(t){return(t=t._reactInternals)?Ie(t)===t:!1},enqueueSetState:function(t,s,a){t=t._reactInternals;var f=xn(),h=qi(t),g=_i(f,h);g.payload=s,a!=null&&(g.callback=a),s=Yi(t,g,h),s!==null&&(Br(s,t,h,f),wu(s,t,h))},enqueueReplaceState:function(t,s,a){t=t._reactInternals;var f=xn(),h=qi(t),g=_i(f,h);g.tag=1,g.payload=s,a!=null&&(g.callback=a),s=Yi(t,g,h),s!==null&&(Br(s,t,h,f),wu(s,t,h))},enqueueForceUpdate:function(t,s){t=t._reactInternals;var a=xn(),f=qi(t),h=_i(a,f);h.tag=2,s!=null&&(h.callback=s),s=Yi(t,h,f),s!==null&&(Br(s,t,f,a),wu(s,t,f))}};function p0(t,s,a,f,h,g,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(f,g,_):s.prototype&&s.prototype.isPureReactComponent?!ka(a,f)||!ka(h,g):!0}function m0(t,s,a){var f=!1,h=Hi,g=s.contextType;return typeof g=="object"&&g!==null?g=yr(g):(h=Dn(s)?ks:sn.current,f=s.contextTypes,g=(f=f!=null)?vo(t,h):Hi),s=new s(a,g),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Pu,t.stateNode=s,s._reactInternals=t,f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=g),s}function g0(t,s,a,f){t=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==t&&Pu.enqueueReplaceState(s,s.state,null)}function Sd(t,s,a,f){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},ld(t);var g=s.contextType;typeof g=="object"&&g!==null?h.context=yr(g):(g=Dn(s)?ks:sn.current,h.context=vo(t,g)),h.state=t.memoizedState,g=s.getDerivedStateFromProps,typeof g=="function"&&(_d(t,s,g,a),h.state=t.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(s=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),s!==h.state&&Pu.enqueueReplaceState(h,h.state,null),_u(t,a,h,f),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function To(t,s){try{var a="",f=s;do a+=we(f),f=f.return;while(f);var h=a}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:t,source:s,stack:h,digest:null}}function bd(t,s,a){return{value:t,source:null,stack:a??null,digest:s??null}}function kd(t,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var uS=typeof WeakMap=="function"?WeakMap:Map;function y0(t,s,a){a=_i(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){Lu||(Lu=!0,Id=f),kd(t,s)},a}function v0(t,s,a){a=_i(-1,a),a.tag=3;var f=t.type.getDerivedStateFromError;if(typeof f=="function"){var h=s.value;a.payload=function(){return f(h)},a.callback=function(){kd(t,s)}}var g=t.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){kd(t,s),typeof f!="function"&&(Gi===null?Gi=new Set([this]):Gi.add(this));var _=s.stack;this.componentDidCatch(s.value,{componentStack:_!==null?_:""})}),a}function x0(t,s,a){var f=t.pingCache;if(f===null){f=t.pingCache=new uS;var h=new Set;f.set(s,h)}else h=f.get(s),h===void 0&&(h=new Set,f.set(s,h));h.has(a)||(h.add(a),t=bS.bind(null,t,s,a),s.then(t,t))}function w0(t){do{var s;if((s=t.tag===13)&&(s=t.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return t;t=t.return}while(t!==null);return null}function _0(t,s,a,f,h){return(t.mode&1)===0?(t===s?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=_i(-1,1),s.tag=2,Yi(a,s,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var cS=P.ReactCurrentOwner,Rn=!1;function vn(t,s,a,f){s.child=t===null?Bg(s,null,a,f):So(s,t.child,a,f)}function S0(t,s,a,f,h){a=a.render;var g=s.ref;return ko(s,h),f=md(t,s,a,f,g,h),a=gd(),t!==null&&!Rn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,Si(t,s,h)):(ot&&a&&Zf(s),s.flags|=1,vn(t,s,f,h),s.child)}function b0(t,s,a,f,h){if(t===null){var g=a.type;return typeof g=="function"&&!Yd(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=g,k0(t,s,g,f,h)):(t=Bu(a.type,null,f,s,s.mode,h),t.ref=s.ref,t.return=s,s.child=t)}if(g=t.child,(t.lanes&h)===0){var _=g.memoizedProps;if(a=a.compare,a=a!==null?a:ka,a(_,f)&&t.ref===s.ref)return Si(t,s,h)}return s.flags|=1,t=Zi(g,f),t.ref=s.ref,t.return=s,s.child=t}function k0(t,s,a,f,h){if(t!==null){var g=t.memoizedProps;if(ka(g,f)&&t.ref===s.ref)if(Rn=!1,s.pendingProps=f=g,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Rn=!0);else return s.lanes=t.lanes,Si(t,s,h)}return Ed(t,s,a,f,h)}function E0(t,s,a){var f=s.pendingProps,h=f.children,g=t!==null?t.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(Po,er),er|=a;else{if((a&1073741824)===0)return t=g!==null?g.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:t,cachePool:null,transitions:null},s.updateQueue=null,Je(Po,er),er|=t,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=g!==null?g.baseLanes:a,Je(Po,er),er|=f}else g!==null?(f=g.baseLanes|a,s.memoizedState=null):f=a,Je(Po,er),er|=f;return vn(t,s,h,a),s.child}function T0(t,s){var a=s.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function Ed(t,s,a,f,h){var g=Dn(a)?ks:sn.current;return g=vo(s,g),ko(s,h),a=md(t,s,a,f,g,h),f=gd(),t!==null&&!Rn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,Si(t,s,h)):(ot&&f&&Zf(s),s.flags|=1,vn(t,s,a,h),s.child)}function C0(t,s,a,f,h){if(Dn(a)){var g=!0;du(s)}else g=!1;if(ko(s,h),s.stateNode===null)ju(t,s),m0(s,a,f),Sd(s,a,f,h),f=!0;else if(t===null){var _=s.stateNode,E=s.memoizedProps;_.props=E;var F=_.context,B=a.contextType;typeof B=="object"&&B!==null?B=yr(B):(B=Dn(a)?ks:sn.current,B=vo(s,B));var G=a.getDerivedStateFromProps,q=typeof G=="function"||typeof _.getSnapshotBeforeUpdate=="function";q||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(E!==f||F!==B)&&g0(s,_,f,B),$i=!1;var X=s.memoizedState;_.state=X,_u(s,f,_,h),F=s.memoizedState,E!==f||X!==F||Nn.current||$i?(typeof G=="function"&&(_d(s,a,G,f),F=s.memoizedState),(E=$i||p0(s,a,E,f,X,F,B))?(q||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(s.flags|=4194308)):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=F),_.props=f,_.state=F,_.context=B,f=E):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{_=s.stateNode,Hg(t,s),E=s.memoizedProps,B=s.type===s.elementType?E:Or(s.type,E),_.props=B,q=s.pendingProps,X=_.context,F=a.contextType,typeof F=="object"&&F!==null?F=yr(F):(F=Dn(a)?ks:sn.current,F=vo(s,F));var re=a.getDerivedStateFromProps;(G=typeof re=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(E!==q||X!==F)&&g0(s,_,f,F),$i=!1,X=s.memoizedState,_.state=X,_u(s,f,_,h);var ae=s.memoizedState;E!==q||X!==ae||Nn.current||$i?(typeof re=="function"&&(_d(s,a,re,f),ae=s.memoizedState),(B=$i||p0(s,a,B,f,X,ae,F)||!1)?(G||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(f,ae,F),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(f,ae,F)),typeof _.componentDidUpdate=="function"&&(s.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof _.componentDidUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=ae),_.props=f,_.state=ae,_.context=F,f=B):(typeof _.componentDidUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||E===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),f=!1)}return Td(t,s,a,f,g,h)}function Td(t,s,a,f,h,g){T0(t,s);var _=(s.flags&128)!==0;if(!f&&!_)return h&&Ng(s,a,!1),Si(t,s,g);f=s.stateNode,cS.current=s;var E=_&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,t!==null&&_?(s.child=So(s,t.child,null,g),s.child=So(s,null,E,g)):vn(t,s,E,g),s.memoizedState=f.state,h&&Ng(s,a,!0),s.child}function P0(t){var s=t.stateNode;s.pendingContext?jg(t,s.pendingContext,s.pendingContext!==s.context):s.context&&jg(t,s.context,!1),ud(t,s.containerInfo)}function M0(t,s,a,f,h){return _o(),nd(h),s.flags|=256,vn(t,s,a,f),s.child}var Cd={dehydrated:null,treeContext:null,retryLane:0};function Pd(t){return{baseLanes:t,cachePool:null,transitions:null}}function j0(t,s,a){var f=s.pendingProps,h=ut.current,g=!1,_=(s.flags&128)!==0,E;if((E=_)||(E=t!==null&&t.memoizedState===null?!1:(h&2)!==0),E?(g=!0,s.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),Je(ut,h&1),t===null)return td(s),t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((s.mode&1)===0?s.lanes=1:t.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(_=f.children,t=f.fallback,g?(f=s.mode,g=s.child,_={mode:"hidden",children:_},(f&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=_):g=Wu(_,f,0,null),t=Rs(t,f,a,null),g.return=s,t.return=s,g.sibling=t,s.child=g,s.child.memoizedState=Pd(a),s.memoizedState=Cd,t):Md(s,_));if(h=t.memoizedState,h!==null&&(E=h.dehydrated,E!==null))return fS(t,s,_,f,E,h,a);if(g){g=f.fallback,_=s.mode,h=t.child,E=h.sibling;var F={mode:"hidden",children:f.children};return(_&1)===0&&s.child!==h?(f=s.child,f.childLanes=0,f.pendingProps=F,s.deletions=null):(f=Zi(h,F),f.subtreeFlags=h.subtreeFlags&14680064),E!==null?g=Zi(E,g):(g=Rs(g,_,a,null),g.flags|=2),g.return=s,f.return=s,f.sibling=g,s.child=f,f=g,g=s.child,_=t.child.memoizedState,_=_===null?Pd(a):{baseLanes:_.baseLanes|a,cachePool:null,transitions:_.transitions},g.memoizedState=_,g.childLanes=t.childLanes&~a,s.memoizedState=Cd,f}return g=t.child,t=g.sibling,f=Zi(g,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,t!==null&&(a=s.deletions,a===null?(s.deletions=[t],s.flags|=16):a.push(t)),s.child=f,s.memoizedState=null,f}function Md(t,s){return s=Wu({mode:"visible",children:s},t.mode,0,null),s.return=t,t.child=s}function Mu(t,s,a,f){return f!==null&&nd(f),So(s,t.child,null,a),t=Md(s,s.pendingProps.children),t.flags|=2,s.memoizedState=null,t}function fS(t,s,a,f,h,g,_){if(a)return s.flags&256?(s.flags&=-257,f=bd(Error(n(422))),Mu(t,s,_,f)):s.memoizedState!==null?(s.child=t.child,s.flags|=128,null):(g=f.fallback,h=s.mode,f=Wu({mode:"visible",children:f.children},h,0,null),g=Rs(g,h,_,null),g.flags|=2,f.return=s,g.return=s,f.sibling=g,s.child=f,(s.mode&1)!==0&&So(s,t.child,null,_),s.child.memoizedState=Pd(_),s.memoizedState=Cd,g);if((s.mode&1)===0)return Mu(t,s,_,null);if(h.data==="$!"){if(f=h.nextSibling&&h.nextSibling.dataset,f)var E=f.dgst;return f=E,g=Error(n(419)),f=bd(g,f,void 0),Mu(t,s,_,f)}if(E=(_&t.childLanes)!==0,Rn||E){if(f=Ht,f!==null){switch(_&-_){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(f.suspendedLanes|_))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,wi(t,h),Br(f,t,h,-1))}return $d(),f=bd(Error(n(421))),Mu(t,s,_,f)}return h.data==="$?"?(s.flags|=128,s.child=t.child,s=kS.bind(null,t),h._reactRetry=s,null):(t=g.treeContext,Jn=Bi(h.nextSibling),Zn=s,ot=!0,zr=null,t!==null&&(mr[gr++]=vi,mr[gr++]=xi,mr[gr++]=Es,vi=t.id,xi=t.overflow,Es=s),s=Md(s,f.children),s.flags|=4096,s)}function F0(t,s,a){t.lanes|=s;var f=t.alternate;f!==null&&(f.lanes|=s),od(t.return,s,a)}function jd(t,s,a,f,h){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:h}:(g.isBackwards=s,g.rendering=null,g.renderingStartTime=0,g.last=f,g.tail=a,g.tailMode=h)}function N0(t,s,a){var f=s.pendingProps,h=f.revealOrder,g=f.tail;if(vn(t,s,f.children,a),f=ut.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=s.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&F0(t,a,s);else if(t.tag===19)F0(t,a,s);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===s)break e;for(;t.sibling===null;){if(t.return===null||t.return===s)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}f&=1}if(Je(ut,f),(s.mode&1)===0)s.memoizedState=null;else switch(h){case"forwards":for(a=s.child,h=null;a!==null;)t=a.alternate,t!==null&&Su(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=s.child,s.child=null):(h=a.sibling,a.sibling=null),jd(s,!1,h,a,g);break;case"backwards":for(a=null,h=s.child,s.child=null;h!==null;){if(t=h.alternate,t!==null&&Su(t)===null){s.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}jd(s,!0,a,null,g);break;case"together":jd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function ju(t,s){(s.mode&1)===0&&t!==null&&(t.alternate=null,s.alternate=null,s.flags|=2)}function Si(t,s,a){if(t!==null&&(s.dependencies=t.dependencies),js|=s.lanes,(a&s.childLanes)===0)return null;if(t!==null&&s.child!==t.child)throw Error(n(153));if(s.child!==null){for(t=s.child,a=Zi(t,t.pendingProps),s.child=a,a.return=s;t.sibling!==null;)t=t.sibling,a=a.sibling=Zi(t,t.pendingProps),a.return=s;a.sibling=null}return s.child}function dS(t,s,a){switch(s.tag){case 3:P0(s),_o();break;case 5:Yg(s);break;case 1:Dn(s.type)&&du(s);break;case 4:ud(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,h=s.memoizedProps.value;Je(vu,f._currentValue),f._currentValue=h;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Je(ut,ut.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?j0(t,s,a):(Je(ut,ut.current&1),t=Si(t,s,a),t!==null?t.sibling:null);Je(ut,ut.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(t.flags&128)!==0){if(f)return N0(t,s,a);s.flags|=128}if(h=s.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Je(ut,ut.current),f)break;return null;case 22:case 23:return s.lanes=0,E0(t,s,a)}return Si(t,s,a)}var D0,Fd,R0,L0;D0=function(t,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Fd=function(){},R0=function(t,s,a,f){var h=t.memoizedProps;if(h!==f){t=s.stateNode,Ps(ti.current);var g=null;switch(a){case"input":h=et(t,h),f=et(t,f),g=[];break;case"select":h=T({},h,{value:void 0}),f=T({},f,{value:void 0}),g=[];break;case"textarea":h=Gn(t,h),f=Gn(t,f),g=[];break;default:typeof h.onClick!="function"&&typeof f.onClick=="function"&&(t.onclick=uu)}qr(a,f);var _;a=null;for(B in h)if(!f.hasOwnProperty(B)&&h.hasOwnProperty(B)&&h[B]!=null)if(B==="style"){var E=h[B];for(_ in E)E.hasOwnProperty(_)&&(a||(a={}),a[_]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(o.hasOwnProperty(B)?g||(g=[]):(g=g||[]).push(B,null));for(B in f){var F=f[B];if(E=h!=null?h[B]:void 0,f.hasOwnProperty(B)&&F!==E&&(F!=null||E!=null))if(B==="style")if(E){for(_ in E)!E.hasOwnProperty(_)||F&&F.hasOwnProperty(_)||(a||(a={}),a[_]="");for(_ in F)F.hasOwnProperty(_)&&E[_]!==F[_]&&(a||(a={}),a[_]=F[_])}else a||(g||(g=[]),g.push(B,a)),a=F;else B==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,E=E?E.__html:void 0,F!=null&&E!==F&&(g=g||[]).push(B,F)):B==="children"?typeof F!="string"&&typeof F!="number"||(g=g||[]).push(B,""+F):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(o.hasOwnProperty(B)?(F!=null&&B==="onScroll"&&rt("scroll",t),g||E===F||(g=[])):(g=g||[]).push(B,F))}a&&(g=g||[]).push("style",a);var B=g;(s.updateQueue=B)&&(s.flags|=4)}},L0=function(t,s,a,f){a!==f&&(s.flags|=4)};function Ia(t,s){if(!ot)switch(t.tailMode){case"hidden":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||t.tail===null?t.tail=null:t.tail.sibling=null:f.sibling=null}}function an(t){var s=t.alternate!==null&&t.alternate.child===t.child,a=0,f=0;if(s)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags&14680064,f|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags,f|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=f,t.childLanes=a,s}function hS(t,s,a){var f=s.pendingProps;switch(Jf(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(s),null;case 1:return Dn(s.type)&&fu(),an(s),null;case 3:return f=s.stateNode,Eo(),it(Nn),it(sn),dd(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(t===null||t.child===null)&&(gu(s)?s.flags|=4:t===null||t.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,zr!==null&&(Wd(zr),zr=null))),Fd(t,s),an(s),null;case 5:cd(s);var h=Ps(Ra.current);if(a=s.type,t!==null&&s.stateNode!=null)R0(t,s,a,f,h),t.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(n(166));return an(s),null}if(t=Ps(ti.current),gu(s)){f=s.stateNode,a=s.type;var g=s.memoizedProps;switch(f[ei]=s,f[Ma]=g,t=(s.mode&1)!==0,a){case"dialog":rt("cancel",f),rt("close",f);break;case"iframe":case"object":case"embed":rt("load",f);break;case"video":case"audio":for(h=0;h<Ta.length;h++)rt(Ta[h],f);break;case"source":rt("error",f);break;case"img":case"image":case"link":rt("error",f),rt("load",f);break;case"details":rt("toggle",f);break;case"input":Kt(f,g),rt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!g.multiple},rt("invalid",f);break;case"textarea":jr(f,g),rt("invalid",f)}qr(a,g),h=null;for(var _ in g)if(g.hasOwnProperty(_)){var E=g[_];_==="children"?typeof E=="string"?f.textContent!==E&&(g.suppressHydrationWarning!==!0&&lu(f.textContent,E,t),h=["children",E]):typeof E=="number"&&f.textContent!==""+E&&(g.suppressHydrationWarning!==!0&&lu(f.textContent,E,t),h=["children",""+E]):o.hasOwnProperty(_)&&E!=null&&_==="onScroll"&&rt("scroll",f)}switch(a){case"input":wt(f),nn(f,g,!0);break;case"textarea":wt(f),_t(f);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(f.onclick=uu)}f=h,s.updateQueue=f,f!==null&&(s.flags|=4)}else{_=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Fr(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=_.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof f.is=="string"?t=_.createElement(a,{is:f.is}):(t=_.createElement(a),a==="select"&&(_=t,f.multiple?_.multiple=!0:f.size&&(_.size=f.size))):t=_.createElementNS(t,a),t[ei]=s,t[Ma]=f,D0(t,s,!1,!1),s.stateNode=t;e:{switch(_=hr(a,f),a){case"dialog":rt("cancel",t),rt("close",t),h=f;break;case"iframe":case"object":case"embed":rt("load",t),h=f;break;case"video":case"audio":for(h=0;h<Ta.length;h++)rt(Ta[h],t);h=f;break;case"source":rt("error",t),h=f;break;case"img":case"image":case"link":rt("error",t),rt("load",t),h=f;break;case"details":rt("toggle",t),h=f;break;case"input":Kt(t,f),h=et(t,f),rt("invalid",t);break;case"option":h=f;break;case"select":t._wrapperState={wasMultiple:!!f.multiple},h=T({},f,{value:void 0}),rt("invalid",t);break;case"textarea":jr(t,f),h=Gn(t,f),rt("invalid",t);break;default:h=f}qr(a,h),E=h;for(g in E)if(E.hasOwnProperty(g)){var F=E[g];g==="style"?dr(t,F):g==="dangerouslySetInnerHTML"?(F=F?F.__html:void 0,F!=null&&pn(t,F)):g==="children"?typeof F=="string"?(a!=="textarea"||F!=="")&&mn(t,F):typeof F=="number"&&mn(t,""+F):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?F!=null&&g==="onScroll"&&rt("scroll",t):F!=null&&j(t,g,F,_))}switch(a){case"input":wt(t),nn(t,f,!1);break;case"textarea":wt(t),_t(t);break;case"option":f.value!=null&&t.setAttribute("value",""+Ce(f.value));break;case"select":t.multiple=!!f.multiple,g=f.value,g!=null?$e(t,!!f.multiple,g,!1):f.defaultValue!=null&&$e(t,!!f.multiple,f.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=uu)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return an(s),null;case 6:if(t&&s.stateNode!=null)L0(t,s,t.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(n(166));if(a=Ps(Ra.current),Ps(ti.current),gu(s)){if(f=s.stateNode,a=s.memoizedProps,f[ei]=s,(g=f.nodeValue!==a)&&(t=Zn,t!==null))switch(t.tag){case 3:lu(f.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&lu(f.nodeValue,a,(t.mode&1)!==0)}g&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[ei]=s,s.stateNode=f}return an(s),null;case 13:if(it(ut),f=s.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ot&&Jn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Og(),_o(),s.flags|=98560,g=!1;else if(g=gu(s),f!==null&&f.dehydrated!==null){if(t===null){if(!g)throw Error(n(318));if(g=s.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(n(317));g[ei]=s}else _o(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;an(s),g=!1}else zr!==null&&(Wd(zr),zr=null),g=!0;if(!g)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(t!==null&&t.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(t===null||(ut.current&1)!==0?Rt===0&&(Rt=3):$d())),s.updateQueue!==null&&(s.flags|=4),an(s),null);case 4:return Eo(),Fd(t,s),t===null&&Ca(s.stateNode.containerInfo),an(s),null;case 10:return sd(s.type._context),an(s),null;case 17:return Dn(s.type)&&fu(),an(s),null;case 19:if(it(ut),g=s.memoizedState,g===null)return an(s),null;if(f=(s.flags&128)!==0,_=g.rendering,_===null)if(f)Ia(g,!1);else{if(Rt!==0||t!==null&&(t.flags&128)!==0)for(t=s.child;t!==null;){if(_=Su(t),_!==null){for(s.flags|=128,Ia(g,!1),f=_.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)g=a,t=f,g.flags&=14680066,_=g.alternate,_===null?(g.childLanes=0,g.lanes=t,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=_.childLanes,g.lanes=_.lanes,g.child=_.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=_.memoizedProps,g.memoizedState=_.memoizedState,g.updateQueue=_.updateQueue,g.type=_.type,t=_.dependencies,g.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Je(ut,ut.current&1|2),s.child}t=t.sibling}g.tail!==null&&Ae()>Mo&&(s.flags|=128,f=!0,Ia(g,!1),s.lanes=4194304)}else{if(!f)if(t=Su(_),t!==null){if(s.flags|=128,f=!0,a=t.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),Ia(g,!0),g.tail===null&&g.tailMode==="hidden"&&!_.alternate&&!ot)return an(s),null}else 2*Ae()-g.renderingStartTime>Mo&&a!==1073741824&&(s.flags|=128,f=!0,Ia(g,!1),s.lanes=4194304);g.isBackwards?(_.sibling=s.child,s.child=_):(a=g.last,a!==null?a.sibling=_:s.child=_,g.last=_)}return g.tail!==null?(s=g.tail,g.rendering=s,g.tail=s.sibling,g.renderingStartTime=Ae(),s.sibling=null,a=ut.current,Je(ut,f?a&1|2:a&1),s):(an(s),null);case 22:case 23:return Ud(),f=s.memoizedState!==null,t!==null&&t.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(er&1073741824)!==0&&(an(s),s.subtreeFlags&6&&(s.flags|=8192)):an(s),null;case 24:return null;case 25:return null}throw Error(n(156,s.tag))}function pS(t,s){switch(Jf(s),s.tag){case 1:return Dn(s.type)&&fu(),t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 3:return Eo(),it(Nn),it(sn),dd(),t=s.flags,(t&65536)!==0&&(t&128)===0?(s.flags=t&-65537|128,s):null;case 5:return cd(s),null;case 13:if(it(ut),t=s.memoizedState,t!==null&&t.dehydrated!==null){if(s.alternate===null)throw Error(n(340));_o()}return t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 19:return it(ut),null;case 4:return Eo(),null;case 10:return sd(s.type._context),null;case 22:case 23:return Ud(),null;case 24:return null;default:return null}}var Fu=!1,ln=!1,mS=typeof WeakSet=="function"?WeakSet:Set,ie=null;function Co(t,s){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){gt(t,s,f)}else a.current=null}function Nd(t,s,a){try{a()}catch(f){gt(t,s,f)}}var A0=!1;function gS(t,s){if(Uf=Ql,t=pg(),Af(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var h=f.anchorOffset,g=f.focusNode;f=f.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var _=0,E=-1,F=-1,B=0,G=0,q=t,X=null;t:for(;;){for(var re;q!==a||h!==0&&q.nodeType!==3||(E=_+h),q!==g||f!==0&&q.nodeType!==3||(F=_+f),q.nodeType===3&&(_+=q.nodeValue.length),(re=q.firstChild)!==null;)X=q,q=re;for(;;){if(q===t)break t;if(X===a&&++B===h&&(E=_),X===g&&++G===f&&(F=_),(re=q.nextSibling)!==null)break;q=X,X=q.parentNode}q=re}a=E===-1||F===-1?null:{start:E,end:F}}else a=null}a=a||{start:0,end:0}}else a=null;for($f={focusedElem:t,selectionRange:a},Ql=!1,ie=s;ie!==null;)if(s=ie,t=s.child,(s.subtreeFlags&1028)!==0&&t!==null)t.return=s,ie=t;else for(;ie!==null;){s=ie;try{var ae=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(ae!==null){var ue=ae.memoizedProps,bt=ae.memoizedState,A=s.stateNode,D=A.getSnapshotBeforeUpdate(s.elementType===s.type?ue:Or(s.type,ue),bt);A.__reactInternalSnapshotBeforeUpdate=D}break;case 3:var V=s.stateNode.containerInfo;V.nodeType===1?V.textContent="":V.nodeType===9&&V.documentElement&&V.removeChild(V.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Z){gt(s,s.return,Z)}if(t=s.sibling,t!==null){t.return=s.return,ie=t;break}ie=s.return}return ae=A0,A0=!1,ae}function Va(t,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var h=f=f.next;do{if((h.tag&t)===t){var g=h.destroy;h.destroy=void 0,g!==void 0&&Nd(s,a,g)}h=h.next}while(h!==f)}}function Nu(t,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&t)===t){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Dd(t){var s=t.ref;if(s!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof s=="function"?s(t):s.current=t}}function z0(t){var s=t.alternate;s!==null&&(t.alternate=null,z0(s)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(s=t.stateNode,s!==null&&(delete s[ei],delete s[Ma],delete s[Kf],delete s[Z2],delete s[J2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function O0(t){return t.tag===5||t.tag===3||t.tag===4}function I0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||O0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Rd(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(t,s):a.insertBefore(t,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(t,a)):(s=a,s.appendChild(t)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=uu));else if(f!==4&&(t=t.child,t!==null))for(Rd(t,s,a),t=t.sibling;t!==null;)Rd(t,s,a),t=t.sibling}function Ld(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.insertBefore(t,s):a.appendChild(t);else if(f!==4&&(t=t.child,t!==null))for(Ld(t,s,a),t=t.sibling;t!==null;)Ld(t,s,a),t=t.sibling}var qt=null,Ir=!1;function Xi(t,s,a){for(a=a.child;a!==null;)V0(t,s,a),a=a.sibling}function V0(t,s,a){if(yn&&typeof yn.onCommitFiberUnmount=="function")try{yn.onCommitFiberUnmount(Zr,a)}catch{}switch(a.tag){case 5:ln||Co(a,s);case 6:var f=qt,h=Ir;qt=null,Xi(t,s,a),qt=f,Ir=h,qt!==null&&(Ir?(t=qt,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):qt.removeChild(a.stateNode));break;case 18:qt!==null&&(Ir?(t=qt,a=a.stateNode,t.nodeType===8?Gf(t.parentNode,a):t.nodeType===1&&Gf(t,a),va(t)):Gf(qt,a.stateNode));break;case 4:f=qt,h=Ir,qt=a.stateNode.containerInfo,Ir=!0,Xi(t,s,a),qt=f,Ir=h;break;case 0:case 11:case 14:case 15:if(!ln&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){h=f=f.next;do{var g=h,_=g.destroy;g=g.tag,_!==void 0&&((g&2)!==0||(g&4)!==0)&&Nd(a,s,_),h=h.next}while(h!==f)}Xi(t,s,a);break;case 1:if(!ln&&(Co(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(E){gt(a,s,E)}Xi(t,s,a);break;case 21:Xi(t,s,a);break;case 22:a.mode&1?(ln=(f=ln)||a.memoizedState!==null,Xi(t,s,a),ln=f):Xi(t,s,a);break;default:Xi(t,s,a)}}function B0(t){var s=t.updateQueue;if(s!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new mS),s.forEach(function(f){var h=ES.bind(null,t,f);a.has(f)||(a.add(f),f.then(h,h))})}}function Vr(t,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var h=a[f];try{var g=t,_=s,E=_;e:for(;E!==null;){switch(E.tag){case 5:qt=E.stateNode,Ir=!1;break e;case 3:qt=E.stateNode.containerInfo,Ir=!0;break e;case 4:qt=E.stateNode.containerInfo,Ir=!0;break e}E=E.return}if(qt===null)throw Error(n(160));V0(g,_,h),qt=null,Ir=!1;var F=h.alternate;F!==null&&(F.return=null),h.return=null}catch(B){gt(h,s,B)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)W0(s,t),s=s.sibling}function W0(t,s){var a=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Vr(s,t),ri(t),f&4){try{Va(3,t,t.return),Nu(3,t)}catch(ue){gt(t,t.return,ue)}try{Va(5,t,t.return)}catch(ue){gt(t,t.return,ue)}}break;case 1:Vr(s,t),ri(t),f&512&&a!==null&&Co(a,a.return);break;case 5:if(Vr(s,t),ri(t),f&512&&a!==null&&Co(a,a.return),t.flags&32){var h=t.stateNode;try{mn(h,"")}catch(ue){gt(t,t.return,ue)}}if(f&4&&(h=t.stateNode,h!=null)){var g=t.memoizedProps,_=a!==null?a.memoizedProps:g,E=t.type,F=t.updateQueue;if(t.updateQueue=null,F!==null)try{E==="input"&&g.type==="radio"&&g.name!=null&&tn(h,g),hr(E,_);var B=hr(E,g);for(_=0;_<F.length;_+=2){var G=F[_],q=F[_+1];G==="style"?dr(h,q):G==="dangerouslySetInnerHTML"?pn(h,q):G==="children"?mn(h,q):j(h,G,q,B)}switch(E){case"input":H(h,g);break;case"textarea":Kr(h,g);break;case"select":var X=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var re=g.value;re!=null?$e(h,!!g.multiple,re,!1):X!==!!g.multiple&&(g.defaultValue!=null?$e(h,!!g.multiple,g.defaultValue,!0):$e(h,!!g.multiple,g.multiple?[]:"",!1))}h[Ma]=g}catch(ue){gt(t,t.return,ue)}}break;case 6:if(Vr(s,t),ri(t),f&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,g=t.memoizedProps;try{h.nodeValue=g}catch(ue){gt(t,t.return,ue)}}break;case 3:if(Vr(s,t),ri(t),f&4&&a!==null&&a.memoizedState.isDehydrated)try{va(s.containerInfo)}catch(ue){gt(t,t.return,ue)}break;case 4:Vr(s,t),ri(t);break;case 13:Vr(s,t),ri(t),h=t.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(Od=Ae())),f&4&&B0(t);break;case 22:if(G=a!==null&&a.memoizedState!==null,t.mode&1?(ln=(B=ln)||G,Vr(s,t),ln=B):Vr(s,t),ri(t),f&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!G&&(t.mode&1)!==0)for(ie=t,G=t.child;G!==null;){for(q=ie=G;ie!==null;){switch(X=ie,re=X.child,X.tag){case 0:case 11:case 14:case 15:Va(4,X,X.return);break;case 1:Co(X,X.return);var ae=X.stateNode;if(typeof ae.componentWillUnmount=="function"){f=X,a=X.return;try{s=f,ae.props=s.memoizedProps,ae.state=s.memoizedState,ae.componentWillUnmount()}catch(ue){gt(f,a,ue)}}break;case 5:Co(X,X.return);break;case 22:if(X.memoizedState!==null){$0(q);continue}}re!==null?(re.return=X,ie=re):$0(q)}G=G.sibling}e:for(G=null,q=t;;){if(q.tag===5){if(G===null){G=q;try{h=q.stateNode,B?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(E=q.stateNode,F=q.memoizedProps.style,_=F!=null&&F.hasOwnProperty("display")?F.display:null,E.style.display=ws("display",_))}catch(ue){gt(t,t.return,ue)}}}else if(q.tag===6){if(G===null)try{q.stateNode.nodeValue=B?"":q.memoizedProps}catch(ue){gt(t,t.return,ue)}}else if((q.tag!==22&&q.tag!==23||q.memoizedState===null||q===t)&&q.child!==null){q.child.return=q,q=q.child;continue}if(q===t)break e;for(;q.sibling===null;){if(q.return===null||q.return===t)break e;G===q&&(G=null),q=q.return}G===q&&(G=null),q.sibling.return=q.return,q=q.sibling}}break;case 19:Vr(s,t),ri(t),f&4&&B0(t);break;case 21:break;default:Vr(s,t),ri(t)}}function ri(t){var s=t.flags;if(s&2){try{e:{for(var a=t.return;a!==null;){if(O0(a)){var f=a;break e}a=a.return}throw Error(n(160))}switch(f.tag){case 5:var h=f.stateNode;f.flags&32&&(mn(h,""),f.flags&=-33);var g=I0(t);Ld(t,g,h);break;case 3:case 4:var _=f.stateNode.containerInfo,E=I0(t);Rd(t,E,_);break;default:throw Error(n(161))}}catch(F){gt(t,t.return,F)}t.flags&=-3}s&4096&&(t.flags&=-4097)}function yS(t,s,a){ie=t,H0(t)}function H0(t,s,a){for(var f=(t.mode&1)!==0;ie!==null;){var h=ie,g=h.child;if(h.tag===22&&f){var _=h.memoizedState!==null||Fu;if(!_){var E=h.alternate,F=E!==null&&E.memoizedState!==null||ln;E=Fu;var B=ln;if(Fu=_,(ln=F)&&!B)for(ie=h;ie!==null;)_=ie,F=_.child,_.tag===22&&_.memoizedState!==null?Y0(h):F!==null?(F.return=_,ie=F):Y0(h);for(;g!==null;)ie=g,H0(g),g=g.sibling;ie=h,Fu=E,ln=B}U0(t)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,ie=g):U0(t)}}function U0(t){for(;ie!==null;){var s=ie;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:ln||Nu(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!ln)if(a===null)f.componentDidMount();else{var h=s.elementType===s.type?a.memoizedProps:Or(s.type,a.memoizedProps);f.componentDidUpdate(h,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var g=s.updateQueue;g!==null&&$g(s,g,f);break;case 3:var _=s.updateQueue;if(_!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}$g(s,_,a)}break;case 5:var E=s.stateNode;if(a===null&&s.flags&4){a=E;var F=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":F.autoFocus&&a.focus();break;case"img":F.src&&(a.src=F.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var B=s.alternate;if(B!==null){var G=B.memoizedState;if(G!==null){var q=G.dehydrated;q!==null&&va(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}ln||s.flags&512&&Dd(s)}catch(X){gt(s,s.return,X)}}if(s===t){ie=null;break}if(a=s.sibling,a!==null){a.return=s.return,ie=a;break}ie=s.return}}function $0(t){for(;ie!==null;){var s=ie;if(s===t){ie=null;break}var a=s.sibling;if(a!==null){a.return=s.return,ie=a;break}ie=s.return}}function Y0(t){for(;ie!==null;){var s=ie;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Nu(4,s)}catch(F){gt(s,a,F)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var h=s.return;try{f.componentDidMount()}catch(F){gt(s,h,F)}}var g=s.return;try{Dd(s)}catch(F){gt(s,g,F)}break;case 5:var _=s.return;try{Dd(s)}catch(F){gt(s,_,F)}}}catch(F){gt(s,s.return,F)}if(s===t){ie=null;break}var E=s.sibling;if(E!==null){E.return=s.return,ie=E;break}ie=s.return}}var vS=Math.ceil,Du=P.ReactCurrentDispatcher,Ad=P.ReactCurrentOwner,xr=P.ReactCurrentBatchConfig,Be=0,Ht=null,Pt=null,Qt=0,er=0,Po=Wi(0),Rt=0,Ba=null,js=0,Ru=0,zd=0,Wa=null,Ln=null,Od=0,Mo=1/0,bi=null,Lu=!1,Id=null,Gi=null,Au=!1,Ki=null,zu=0,Ha=0,Vd=null,Ou=-1,Iu=0;function xn(){return(Be&6)!==0?Ae():Ou!==-1?Ou:Ou=Ae()}function qi(t){return(t.mode&1)===0?1:(Be&2)!==0&&Qt!==0?Qt&-Qt:tS.transition!==null?(Iu===0&&(Iu=Im()),Iu):(t=Ye,t!==0||(t=window.event,t=t===void 0?16:Gm(t.type)),t)}function Br(t,s,a,f){if(50<Ha)throw Ha=0,Vd=null,Error(n(185));ha(t,a,f),((Be&2)===0||t!==Ht)&&(t===Ht&&((Be&2)===0&&(Ru|=a),Rt===4&&Qi(t,Qt)),An(t,f),a===1&&Be===0&&(s.mode&1)===0&&(Mo=Ae()+500,hu&&Ui()))}function An(t,s){var a=t.callbackNode;t2(t,s);var f=Gl(t,t===Ht?Qt:0);if(f===0)a!==null&&Nt(a),t.callbackNode=null,t.callbackPriority=0;else if(s=f&-f,t.callbackPriority!==s){if(a!=null&&Nt(a),s===1)t.tag===0?eS(G0.bind(null,t)):Dg(G0.bind(null,t)),q2(function(){(Be&6)===0&&Ui()}),a=null;else{switch(Vm(f)){case 1:a=Fn;break;case 4:a=ao;break;case 16:a=_s;break;case 536870912:a=qn;break;default:a=_s}a=ny(a,X0.bind(null,t))}t.callbackPriority=s,t.callbackNode=a}}function X0(t,s){if(Ou=-1,Iu=0,(Be&6)!==0)throw Error(n(327));var a=t.callbackNode;if(jo()&&t.callbackNode!==a)return null;var f=Gl(t,t===Ht?Qt:0);if(f===0)return null;if((f&30)!==0||(f&t.expiredLanes)!==0||s)s=Vu(t,f);else{s=f;var h=Be;Be|=2;var g=q0();(Ht!==t||Qt!==s)&&(bi=null,Mo=Ae()+500,Ns(t,s));do try{_S();break}catch(E){K0(t,E)}while(!0);id(),Du.current=g,Be=h,Pt!==null?s=0:(Ht=null,Qt=0,s=Rt)}if(s!==0){if(s===2&&(h=wf(t),h!==0&&(f=h,s=Bd(t,h))),s===1)throw a=Ba,Ns(t,0),Qi(t,f),An(t,Ae()),a;if(s===6)Qi(t,f);else{if(h=t.current.alternate,(f&30)===0&&!xS(h)&&(s=Vu(t,f),s===2&&(g=wf(t),g!==0&&(f=g,s=Bd(t,g))),s===1))throw a=Ba,Ns(t,0),Qi(t,f),An(t,Ae()),a;switch(t.finishedWork=h,t.finishedLanes=f,s){case 0:case 1:throw Error(n(345));case 2:Ds(t,Ln,bi);break;case 3:if(Qi(t,f),(f&130023424)===f&&(s=Od+500-Ae(),10<s)){if(Gl(t,0)!==0)break;if(h=t.suspendedLanes,(h&f)!==f){xn(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=Xf(Ds.bind(null,t,Ln,bi),s);break}Ds(t,Ln,bi);break;case 4:if(Qi(t,f),(f&4194240)===f)break;for(s=t.eventTimes,h=-1;0<f;){var _=31-Lr(f);g=1<<_,_=s[_],_>h&&(h=_),f&=~g}if(f=h,f=Ae()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*vS(f/1960))-f,10<f){t.timeoutHandle=Xf(Ds.bind(null,t,Ln,bi),f);break}Ds(t,Ln,bi);break;case 5:Ds(t,Ln,bi);break;default:throw Error(n(329))}}}return An(t,Ae()),t.callbackNode===a?X0.bind(null,t):null}function Bd(t,s){var a=Wa;return t.current.memoizedState.isDehydrated&&(Ns(t,s).flags|=256),t=Vu(t,s),t!==2&&(s=Ln,Ln=a,s!==null&&Wd(s)),t}function Wd(t){Ln===null?Ln=t:Ln.push.apply(Ln,t)}function xS(t){for(var s=t;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var h=a[f],g=h.getSnapshot;h=h.value;try{if(!Ar(g(),h))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Qi(t,s){for(s&=~zd,s&=~Ru,t.suspendedLanes|=s,t.pingedLanes&=~s,t=t.expirationTimes;0<s;){var a=31-Lr(s),f=1<<a;t[a]=-1,s&=~f}}function G0(t){if((Be&6)!==0)throw Error(n(327));jo();var s=Gl(t,0);if((s&1)===0)return An(t,Ae()),null;var a=Vu(t,s);if(t.tag!==0&&a===2){var f=wf(t);f!==0&&(s=f,a=Bd(t,f))}if(a===1)throw a=Ba,Ns(t,0),Qi(t,s),An(t,Ae()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=s,Ds(t,Ln,bi),An(t,Ae()),null}function Hd(t,s){var a=Be;Be|=1;try{return t(s)}finally{Be=a,Be===0&&(Mo=Ae()+500,hu&&Ui())}}function Fs(t){Ki!==null&&Ki.tag===0&&(Be&6)===0&&jo();var s=Be;Be|=1;var a=xr.transition,f=Ye;try{if(xr.transition=null,Ye=1,t)return t()}finally{Ye=f,xr.transition=a,Be=s,(Be&6)===0&&Ui()}}function Ud(){er=Po.current,it(Po)}function Ns(t,s){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,K2(a)),Pt!==null)for(a=Pt.return;a!==null;){var f=a;switch(Jf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&fu();break;case 3:Eo(),it(Nn),it(sn),dd();break;case 5:cd(f);break;case 4:Eo();break;case 13:it(ut);break;case 19:it(ut);break;case 10:sd(f.type._context);break;case 22:case 23:Ud()}a=a.return}if(Ht=t,Pt=t=Zi(t.current,null),Qt=er=s,Rt=0,Ba=null,zd=Ru=js=0,Ln=Wa=null,Cs!==null){for(s=0;s<Cs.length;s++)if(a=Cs[s],f=a.interleaved,f!==null){a.interleaved=null;var h=f.next,g=a.pending;if(g!==null){var _=g.next;g.next=h,f.next=_}a.pending=f}Cs=null}return t}function K0(t,s){do{var a=Pt;try{if(id(),bu.current=Cu,ku){for(var f=ct.memoizedState;f!==null;){var h=f.queue;h!==null&&(h.pending=null),f=f.next}ku=!1}if(Ms=0,Wt=Dt=ct=null,La=!1,Aa=0,Ad.current=null,a===null||a.return===null){Rt=1,Ba=s,Pt=null;break}e:{var g=t,_=a.return,E=a,F=s;if(s=Qt,E.flags|=32768,F!==null&&typeof F=="object"&&typeof F.then=="function"){var B=F,G=E,q=G.tag;if((G.mode&1)===0&&(q===0||q===11||q===15)){var X=G.alternate;X?(G.updateQueue=X.updateQueue,G.memoizedState=X.memoizedState,G.lanes=X.lanes):(G.updateQueue=null,G.memoizedState=null)}var re=w0(_);if(re!==null){re.flags&=-257,_0(re,_,E,g,s),re.mode&1&&x0(g,B,s),s=re,F=B;var ae=s.updateQueue;if(ae===null){var ue=new Set;ue.add(F),s.updateQueue=ue}else ae.add(F);break e}else{if((s&1)===0){x0(g,B,s),$d();break e}F=Error(n(426))}}else if(ot&&E.mode&1){var bt=w0(_);if(bt!==null){(bt.flags&65536)===0&&(bt.flags|=256),_0(bt,_,E,g,s),nd(To(F,E));break e}}g=F=To(F,E),Rt!==4&&(Rt=2),Wa===null?Wa=[g]:Wa.push(g),g=_;do{switch(g.tag){case 3:g.flags|=65536,s&=-s,g.lanes|=s;var A=y0(g,F,s);Ug(g,A);break e;case 1:E=F;var D=g.type,V=g.stateNode;if((g.flags&128)===0&&(typeof D.getDerivedStateFromError=="function"||V!==null&&typeof V.componentDidCatch=="function"&&(Gi===null||!Gi.has(V)))){g.flags|=65536,s&=-s,g.lanes|=s;var Z=v0(g,E,s);Ug(g,Z);break e}}g=g.return}while(g!==null)}Z0(a)}catch(de){s=de,Pt===a&&a!==null&&(Pt=a=a.return);continue}break}while(!0)}function q0(){var t=Du.current;return Du.current=Cu,t===null?Cu:t}function $d(){(Rt===0||Rt===3||Rt===2)&&(Rt=4),Ht===null||(js&268435455)===0&&(Ru&268435455)===0||Qi(Ht,Qt)}function Vu(t,s){var a=Be;Be|=2;var f=q0();(Ht!==t||Qt!==s)&&(bi=null,Ns(t,s));do try{wS();break}catch(h){K0(t,h)}while(!0);if(id(),Be=a,Du.current=f,Pt!==null)throw Error(n(261));return Ht=null,Qt=0,Rt}function wS(){for(;Pt!==null;)Q0(Pt)}function _S(){for(;Pt!==null&&!mi();)Q0(Pt)}function Q0(t){var s=ty(t.alternate,t,er);t.memoizedProps=t.pendingProps,s===null?Z0(t):Pt=s,Ad.current=null}function Z0(t){var s=t;do{var a=s.alternate;if(t=s.return,(s.flags&32768)===0){if(a=hS(a,s,er),a!==null){Pt=a;return}}else{if(a=pS(a,s),a!==null){a.flags&=32767,Pt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Rt=6,Pt=null;return}}if(s=s.sibling,s!==null){Pt=s;return}Pt=s=t}while(s!==null);Rt===0&&(Rt=5)}function Ds(t,s,a){var f=Ye,h=xr.transition;try{xr.transition=null,Ye=1,SS(t,s,a,f)}finally{xr.transition=h,Ye=f}return null}function SS(t,s,a,f){do jo();while(Ki!==null);if((Be&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var g=a.lanes|a.childLanes;if(n2(t,g),t===Ht&&(Pt=Ht=null,Qt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Au||(Au=!0,ny(_s,function(){return jo(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=xr.transition,xr.transition=null;var _=Ye;Ye=1;var E=Be;Be|=4,Ad.current=null,gS(t,a),W0(a,t),W2($f),Ql=!!Uf,$f=Uf=null,t.current=a,yS(a),oo(),Be=E,Ye=_,xr.transition=g}else t.current=a;if(Au&&(Au=!1,Ki=t,zu=h),g=t.pendingLanes,g===0&&(Gi=null),Jr(a.stateNode),An(t,Ae()),s!==null)for(f=t.onRecoverableError,a=0;a<s.length;a++)h=s[a],f(h.value,{componentStack:h.stack,digest:h.digest});if(Lu)throw Lu=!1,t=Id,Id=null,t;return(zu&1)!==0&&t.tag!==0&&jo(),g=t.pendingLanes,(g&1)!==0?t===Vd?Ha++:(Ha=0,Vd=t):Ha=0,Ui(),null}function jo(){if(Ki!==null){var t=Vm(zu),s=xr.transition,a=Ye;try{if(xr.transition=null,Ye=16>t?16:t,Ki===null)var f=!1;else{if(t=Ki,Ki=null,zu=0,(Be&6)!==0)throw Error(n(331));var h=Be;for(Be|=4,ie=t.current;ie!==null;){var g=ie,_=g.child;if((ie.flags&16)!==0){var E=g.deletions;if(E!==null){for(var F=0;F<E.length;F++){var B=E[F];for(ie=B;ie!==null;){var G=ie;switch(G.tag){case 0:case 11:case 15:Va(8,G,g)}var q=G.child;if(q!==null)q.return=G,ie=q;else for(;ie!==null;){G=ie;var X=G.sibling,re=G.return;if(z0(G),G===B){ie=null;break}if(X!==null){X.return=re,ie=X;break}ie=re}}}var ae=g.alternate;if(ae!==null){var ue=ae.child;if(ue!==null){ae.child=null;do{var bt=ue.sibling;ue.sibling=null,ue=bt}while(ue!==null)}}ie=g}}if((g.subtreeFlags&2064)!==0&&_!==null)_.return=g,ie=_;else e:for(;ie!==null;){if(g=ie,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Va(9,g,g.return)}var A=g.sibling;if(A!==null){A.return=g.return,ie=A;break e}ie=g.return}}var D=t.current;for(ie=D;ie!==null;){_=ie;var V=_.child;if((_.subtreeFlags&2064)!==0&&V!==null)V.return=_,ie=V;else e:for(_=D;ie!==null;){if(E=ie,(E.flags&2048)!==0)try{switch(E.tag){case 0:case 11:case 15:Nu(9,E)}}catch(de){gt(E,E.return,de)}if(E===_){ie=null;break e}var Z=E.sibling;if(Z!==null){Z.return=E.return,ie=Z;break e}ie=E.return}}if(Be=h,Ui(),yn&&typeof yn.onPostCommitFiberRoot=="function")try{yn.onPostCommitFiberRoot(Zr,t)}catch{}f=!0}return f}finally{Ye=a,xr.transition=s}}return!1}function J0(t,s,a){s=To(a,s),s=y0(t,s,1),t=Yi(t,s,1),s=xn(),t!==null&&(ha(t,1,s),An(t,s))}function gt(t,s,a){if(t.tag===3)J0(t,t,a);else for(;s!==null;){if(s.tag===3){J0(s,t,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Gi===null||!Gi.has(f))){t=To(a,t),t=v0(s,t,1),s=Yi(s,t,1),t=xn(),s!==null&&(ha(s,1,t),An(s,t));break}}s=s.return}}function bS(t,s,a){var f=t.pingCache;f!==null&&f.delete(s),s=xn(),t.pingedLanes|=t.suspendedLanes&a,Ht===t&&(Qt&a)===a&&(Rt===4||Rt===3&&(Qt&130023424)===Qt&&500>Ae()-Od?Ns(t,0):zd|=a),An(t,s)}function ey(t,s){s===0&&((t.mode&1)===0?s=1:(s=Xl,Xl<<=1,(Xl&130023424)===0&&(Xl=4194304)));var a=xn();t=wi(t,s),t!==null&&(ha(t,s,a),An(t,a))}function kS(t){var s=t.memoizedState,a=0;s!==null&&(a=s.retryLane),ey(t,a)}function ES(t,s){var a=0;switch(t.tag){case 13:var f=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:f=t.stateNode;break;default:throw Error(n(314))}f!==null&&f.delete(s),ey(t,a)}var ty;ty=function(t,s,a){if(t!==null)if(t.memoizedProps!==s.pendingProps||Nn.current)Rn=!0;else{if((t.lanes&a)===0&&(s.flags&128)===0)return Rn=!1,dS(t,s,a);Rn=(t.flags&131072)!==0}else Rn=!1,ot&&(s.flags&1048576)!==0&&Rg(s,mu,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;ju(t,s),t=s.pendingProps;var h=vo(s,sn.current);ko(s,a),h=md(null,s,f,t,h,a);var g=gd();return s.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Dn(f)?(g=!0,du(s)):g=!1,s.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,ld(s),h.updater=Pu,s.stateNode=h,h._reactInternals=s,Sd(s,f,t,a),s=Td(null,s,f,!0,g,a)):(s.tag=0,ot&&g&&Zf(s),vn(null,s,h,a),s=s.child),s;case 16:f=s.elementType;e:{switch(ju(t,s),t=s.pendingProps,h=f._init,f=h(f._payload),s.type=f,h=s.tag=CS(f),t=Or(f,t),h){case 0:s=Ed(null,s,f,t,a);break e;case 1:s=C0(null,s,f,t,a);break e;case 11:s=S0(null,s,f,t,a);break e;case 14:s=b0(null,s,f,Or(f.type,t),a);break e}throw Error(n(306,f,""))}return s;case 0:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),Ed(t,s,f,h,a);case 1:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),C0(t,s,f,h,a);case 3:e:{if(P0(s),t===null)throw Error(n(387));f=s.pendingProps,g=s.memoizedState,h=g.element,Hg(t,s),_u(s,f,null,a);var _=s.memoizedState;if(f=_.element,g.isDehydrated)if(g={element:f,isDehydrated:!1,cache:_.cache,pendingSuspenseBoundaries:_.pendingSuspenseBoundaries,transitions:_.transitions},s.updateQueue.baseState=g,s.memoizedState=g,s.flags&256){h=To(Error(n(423)),s),s=M0(t,s,f,a,h);break e}else if(f!==h){h=To(Error(n(424)),s),s=M0(t,s,f,a,h);break e}else for(Jn=Bi(s.stateNode.containerInfo.firstChild),Zn=s,ot=!0,zr=null,a=Bg(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(_o(),f===h){s=Si(t,s,a);break e}vn(t,s,f,a)}s=s.child}return s;case 5:return Yg(s),t===null&&td(s),f=s.type,h=s.pendingProps,g=t!==null?t.memoizedProps:null,_=h.children,Yf(f,h)?_=null:g!==null&&Yf(f,g)&&(s.flags|=32),T0(t,s),vn(t,s,_,a),s.child;case 6:return t===null&&td(s),null;case 13:return j0(t,s,a);case 4:return ud(s,s.stateNode.containerInfo),f=s.pendingProps,t===null?s.child=So(s,null,f,a):vn(t,s,f,a),s.child;case 11:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),S0(t,s,f,h,a);case 7:return vn(t,s,s.pendingProps,a),s.child;case 8:return vn(t,s,s.pendingProps.children,a),s.child;case 12:return vn(t,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,h=s.pendingProps,g=s.memoizedProps,_=h.value,Je(vu,f._currentValue),f._currentValue=_,g!==null)if(Ar(g.value,_)){if(g.children===h.children&&!Nn.current){s=Si(t,s,a);break e}}else for(g=s.child,g!==null&&(g.return=s);g!==null;){var E=g.dependencies;if(E!==null){_=g.child;for(var F=E.firstContext;F!==null;){if(F.context===f){if(g.tag===1){F=_i(-1,a&-a),F.tag=2;var B=g.updateQueue;if(B!==null){B=B.shared;var G=B.pending;G===null?F.next=F:(F.next=G.next,G.next=F),B.pending=F}}g.lanes|=a,F=g.alternate,F!==null&&(F.lanes|=a),od(g.return,a,s),E.lanes|=a;break}F=F.next}}else if(g.tag===10)_=g.type===s.type?null:g.child;else if(g.tag===18){if(_=g.return,_===null)throw Error(n(341));_.lanes|=a,E=_.alternate,E!==null&&(E.lanes|=a),od(_,a,s),_=g.sibling}else _=g.child;if(_!==null)_.return=g;else for(_=g;_!==null;){if(_===s){_=null;break}if(g=_.sibling,g!==null){g.return=_.return,_=g;break}_=_.return}g=_}vn(t,s,h.children,a),s=s.child}return s;case 9:return h=s.type,f=s.pendingProps.children,ko(s,a),h=yr(h),f=f(h),s.flags|=1,vn(t,s,f,a),s.child;case 14:return f=s.type,h=Or(f,s.pendingProps),h=Or(f.type,h),b0(t,s,f,h,a);case 15:return k0(t,s,s.type,s.pendingProps,a);case 17:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),ju(t,s),s.tag=1,Dn(f)?(t=!0,du(s)):t=!1,ko(s,a),m0(s,f,h),Sd(s,f,h,a),Td(null,s,f,!0,t,a);case 19:return N0(t,s,a);case 22:return E0(t,s,a)}throw Error(n(156,s.tag))};function ny(t,s){return Ct(t,s)}function TS(t,s,a,f){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wr(t,s,a,f){return new TS(t,s,a,f)}function Yd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function CS(t){if(typeof t=="function")return Yd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Y)return 11;if(t===pe)return 14}return 2}function Zi(t,s){var a=t.alternate;return a===null?(a=wr(t.tag,s,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=s,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,s=t.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Bu(t,s,a,f,h,g){var _=2;if(f=t,typeof t=="function")Yd(t)&&(_=1);else if(typeof t=="string")_=5;else e:switch(t){case R:return Rs(a.children,h,g,s);case I:_=8,h|=8;break;case W:return t=wr(12,a,s,h|2),t.elementType=W,t.lanes=g,t;case he:return t=wr(13,a,s,h),t.elementType=he,t.lanes=g,t;case se:return t=wr(19,a,s,h),t.elementType=se,t.lanes=g,t;case te:return Wu(a,h,g,s);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case z:_=10;break e;case J:_=9;break e;case Y:_=11;break e;case pe:_=14;break e;case ce:_=16,f=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return s=wr(_,a,s,h),s.elementType=t,s.type=f,s.lanes=g,s}function Rs(t,s,a,f){return t=wr(7,t,f,s),t.lanes=a,t}function Wu(t,s,a,f){return t=wr(22,t,f,s),t.elementType=te,t.lanes=a,t.stateNode={isHidden:!1},t}function Xd(t,s,a){return t=wr(6,t,null,s),t.lanes=a,t}function Gd(t,s,a){return s=wr(4,t.children!==null?t.children:[],t.key,s),s.lanes=a,s.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},s}function PS(t,s,a,f,h){this.tag=s,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=_f(0),this.expirationTimes=_f(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_f(0),this.identifierPrefix=f,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Kd(t,s,a,f,h,g,_,E,F){return t=new PS(t,s,a,E,F),s===1?(s=1,g===!0&&(s|=8)):s=0,g=wr(3,null,null,s),t.current=g,g.stateNode=t,g.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ld(g),t}function MS(t,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:f==null?null:""+f,children:t,containerInfo:s,implementation:a}}function ry(t){if(!t)return Hi;t=t._reactInternals;e:{if(Ie(t)!==t||t.tag!==1)throw Error(n(170));var s=t;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Dn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(Dn(a))return Fg(t,a,s)}return s}function iy(t,s,a,f,h,g,_,E,F){return t=Kd(a,f,!0,t,h,g,_,E,F),t.context=ry(null),a=t.current,f=xn(),h=qi(a),g=_i(f,h),g.callback=s??null,Yi(a,g,h),t.current.lanes=h,ha(t,h,f),An(t,f),t}function Hu(t,s,a,f){var h=s.current,g=xn(),_=qi(h);return a=ry(a),s.context===null?s.context=a:s.pendingContext=a,s=_i(g,_),s.payload={element:t},f=f===void 0?null:f,f!==null&&(s.callback=f),t=Yi(h,s,_),t!==null&&(Br(t,h,_,g),wu(t,h,_)),_}function Uu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function sy(t,s){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<s?a:s}}function qd(t,s){sy(t,s),(t=t.alternate)&&sy(t,s)}function jS(){return null}var oy=typeof reportError=="function"?reportError:function(t){console.error(t)};function Qd(t){this._internalRoot=t}$u.prototype.render=Qd.prototype.render=function(t){var s=this._internalRoot;if(s===null)throw Error(n(409));Hu(t,s,null,null)},$u.prototype.unmount=Qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var s=t.containerInfo;Fs(function(){Hu(null,t,null,null)}),s[gi]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var s=Hm();t={blockedOn:null,target:t,priority:s};for(var a=0;a<Oi.length&&s!==0&&s<Oi[a].priority;a++);Oi.splice(a,0,t),a===0&&Ym(t)}};function Zd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Yu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ay(){}function FS(t,s,a,f,h){if(h){if(typeof f=="function"){var g=f;f=function(){var B=Uu(_);g.call(B)}}var _=iy(s,f,t,0,null,!1,!1,"",ay);return t._reactRootContainer=_,t[gi]=_.current,Ca(t.nodeType===8?t.parentNode:t),Fs(),_}for(;h=t.lastChild;)t.removeChild(h);if(typeof f=="function"){var E=f;f=function(){var B=Uu(F);E.call(B)}}var F=Kd(t,0,!1,null,null,!1,!1,"",ay);return t._reactRootContainer=F,t[gi]=F.current,Ca(t.nodeType===8?t.parentNode:t),Fs(function(){Hu(s,F,a,f)}),F}function Xu(t,s,a,f,h){var g=a._reactRootContainer;if(g){var _=g;if(typeof h=="function"){var E=h;h=function(){var F=Uu(_);E.call(F)}}Hu(s,_,t,h)}else _=FS(a,s,t,h,f);return Uu(_)}Bm=function(t){switch(t.tag){case 3:var s=t.stateNode;if(s.current.memoizedState.isDehydrated){var a=da(s.pendingLanes);a!==0&&(Sf(s,a|1),An(s,Ae()),(Be&6)===0&&(Mo=Ae()+500,Ui()))}break;case 13:Fs(function(){var f=wi(t,1);if(f!==null){var h=xn();Br(f,t,1,h)}}),qd(t,1)}},bf=function(t){if(t.tag===13){var s=wi(t,134217728);if(s!==null){var a=xn();Br(s,t,134217728,a)}qd(t,134217728)}},Wm=function(t){if(t.tag===13){var s=qi(t),a=wi(t,s);if(a!==null){var f=xn();Br(a,t,s,f)}qd(t,s)}},Hm=function(){return Ye},Um=function(t,s){var a=Ye;try{return Ye=t,s()}finally{Ye=a}},Rr=function(t,s,a){switch(s){case"input":if(H(t,a),s=a.name,a.type==="radio"&&s!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==t&&f.form===t.form){var h=cu(f);if(!h)throw Error(n(90));Ot(f),H(f,h)}}}break;case"textarea":Kr(t,a);break;case"select":s=a.value,s!=null&&$e(t,!!a.multiple,s,!1)}},pr=Hd,Ri=Fs;var NS={usingClientEntryPoint:!1,Events:[ja,go,cu,Qr,pi,Hd]},Ua={findFiberByHostInstance:bs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},DS={bundleType:Ua.bundleType,version:Ua.version,rendererPackageName:Ua.rendererPackageName,rendererConfig:Ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Kn(t),t===null?null:t.stateNode},findFiberByHostInstance:Ua.findFiberByHostInstance||jS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gu.isDisabled&&Gu.supportsFiber)try{Zr=Gu.inject(DS),yn=Gu}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NS,zn.createPortal=function(t,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zd(s))throw Error(n(200));return MS(t,s,null,a)},zn.createRoot=function(t,s){if(!Zd(t))throw Error(n(299));var a=!1,f="",h=oy;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(h=s.onRecoverableError)),s=Kd(t,1,!1,null,null,a,!1,f,h),t[gi]=s.current,Ca(t.nodeType===8?t.parentNode:t),new Qd(s)},zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var s=t._reactInternals;if(s===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Kn(s),t=t===null?null:t.stateNode,t},zn.flushSync=function(t){return Fs(t)},zn.hydrate=function(t,s,a){if(!Yu(s))throw Error(n(200));return Xu(null,t,s,!0,a)},zn.hydrateRoot=function(t,s,a){if(!Zd(t))throw Error(n(405));var f=a!=null&&a.hydratedSources||null,h=!1,g="",_=oy;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(_=a.onRecoverableError)),s=iy(s,null,t,1,a??null,h,!1,g,_),t[gi]=s.current,Ca(t),f)for(t=0;t<f.length;t++)a=f[t],h=a._getVersion,h=h(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,h]:s.mutableSourceEagerHydrationData.push(a,h);return new $u(s)},zn.render=function(t,s,a){if(!Yu(s))throw Error(n(200));return Xu(null,t,s,!1,a)},zn.unmountComponentAtNode=function(t){if(!Yu(t))throw Error(n(40));return t._reactRootContainer?(Fs(function(){Xu(null,null,t,!1,function(){t._reactRootContainer=null,t[gi]=null})}),!0):!1},zn.unstable_batchedUpdates=Hd,zn.unstable_renderSubtreeIntoContainer=function(t,s,a,f){if(!Yu(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Xu(t,s,a,!1,f)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var my;function US(){if(my)return th.exports;my=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),th.exports=HS(),th.exports}var gy;function $S(){if(gy)return Ku;gy=1;var r=US();return Ku.createRoot=r.createRoot,Ku.hydrateRoot=r.hydrateRoot,Ku}var YS=$S();const Ap=K.createContext({});function ji(r){const e=K.useRef(null);return e.current===null&&(e.current=r()),e.current}const XS=typeof window<"u",Vl=XS?K.useLayoutEffect:K.useEffect,cf=K.createContext(null);function zp(r,e){r.indexOf(e)===-1&&r.push(e)}function Ic(r,e){const n=r.indexOf(e);n>-1&&r.splice(n,1)}const Gr=(r,e,n)=>n>e?e:n<r?r:n;let ff=()=>{};const hs={},Ox=r=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r),Ix=r=>typeof r=="object"&&r!==null,Vx=r=>/^0[^.\s]+$/u.test(r);function Bx(r){let e;return()=>(e===void 0&&(e=r()),e)}const Bn=r=>r,Bl=(...r)=>r.reduce((e,n)=>i=>n(e(i))),Jo=(r,e,n)=>{const i=e-r;return i?(n-r)/i:1};class Op{constructor(){this.subscriptions=[]}add(e){return zp(this.subscriptions,e),()=>Ic(this.subscriptions,e)}notify(e,n,i){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,n,i);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const lr=r=>r*1e3,kr=r=>r/1e3,Ip=(r,e)=>e?r*(1e3/e):0,Wx=(r,e,n)=>(((1-3*n+3*e)*r+(3*n-6*e))*r+3*e)*r,GS=1e-7,KS=12;function qS(r,e,n,i,o){let l,u,c=0;do u=e+(n-e)/2,l=Wx(u,i,o)-r,l>0?n=u:e=u;while(Math.abs(l)>GS&&++c<KS);return u}function Wl(r,e,n,i){if(r===e&&n===i)return Bn;const o=l=>qS(l,0,1,r,n);return l=>l===0||l===1?l:Wx(o(l),e,i)}const Hx=r=>e=>e<=.5?r(2*e)/2:(2-r(2*(1-e)))/2,Ux=r=>e=>1-r(1-e),$x=Wl(.33,1.53,.69,.99),Vp=Ux($x),Yx=Hx(Vp),Xx=r=>r>=1?1:(r*=2)<1?.5*Vp(r):.5*(2-Math.pow(2,-10*(r-1))),Bp=r=>1-Math.sin(Math.acos(r)),Gx=Ux(Bp),Kx=Hx(Bp),QS=Wl(.42,0,1,1),ZS=Wl(0,0,.58,1),qx=Wl(.42,0,.58,1),JS=r=>Array.isArray(r)&&typeof r[0]!="number",Qx=r=>Array.isArray(r)&&typeof r[0]=="number",eb={linear:Bn,easeIn:QS,easeInOut:qx,easeOut:ZS,circIn:Bp,circInOut:Kx,circOut:Gx,backIn:Vp,backInOut:Yx,backOut:$x,anticipate:Xx},tb=r=>typeof r=="string",yy=r=>{if(Qx(r)){ff(r.length===4);const[e,n,i,o]=r;return Wl(e,n,i,o)}else if(tb(r))return eb[r];return r},qu=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function nb(r){let e=new Set,n=new Set,i=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(p){l.has(p)&&(d.schedule(p),r()),p(u)}const d={schedule:(p,m=!1,v=!1)=>{const w=v&&i?e:n;return m&&l.add(p),w.add(p),p},cancel:p=>{n.delete(p),l.delete(p)},process:p=>{if(u=p,i){o=!0;return}i=!0;const m=e;e=n,n=m,e.forEach(c),e.clear(),i=!1,o&&(o=!1,d.process(p))}};return d}const rb=40;function Zx(r,e){let n=!1,i=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>n=!0,u=qu.reduce((j,P)=>(j[P]=nb(l),j),{}),{setup:c,read:d,resolveKeyframes:p,preUpdate:m,update:v,preRender:x,render:w,postRender:b}=u,S=()=>{const j=hs.useManualTiming,P=j?o.timestamp:performance.now();n=!1,j||(o.delta=i?1e3/60:Math.max(Math.min(P-o.timestamp,rb),1)),o.timestamp=P,o.isProcessing=!0,c.process(o),d.process(o),p.process(o),m.process(o),v.process(o),x.process(o),w.process(o),b.process(o),o.isProcessing=!1,n&&e&&(i=!1,r(S))},k=()=>{n=!0,i=!0,o.isProcessing||r(S)};return{schedule:qu.reduce((j,P)=>{const L=u[P];return j[P]=(O,R=!1,I=!1)=>(n||k(),L.schedule(O,R,I)),j},{}),cancel:j=>{for(let P=0;P<qu.length;P++)u[qu[P]].cancel(j)},state:o,steps:u}}const{schedule:We,cancel:Mr,state:Xt,steps:ih}=Zx(typeof requestAnimationFrame<"u"?requestAnimationFrame:Bn,!0);let Sc;function ib(){Sc=void 0}const Tn={now:()=>(Sc===void 0&&Tn.set(Xt.isProcessing||hs.useManualTiming?Xt.timestamp:performance.now()),Sc),set:r=>{Sc=r,queueMicrotask(ib)}},Jx=r=>e=>typeof e=="string"&&e.startsWith(r),e1=Jx("--"),sb=Jx("var(--"),Wp=r=>sb(r)?ob.test(r.split("/*")[0].trim()):!1,ob=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function vy(r){return typeof r!="string"?!1:r.split("/*")[0].includes("var(--")}const ua={test:r=>typeof r=="number",parse:parseFloat,transform:r=>r},Tl={...ua,transform:r=>Gr(0,1,r)},Qu={...ua,default:1},ul=r=>Math.round(r*1e5)/1e5,Hp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function ab(r){return r==null}const lb=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Up=(r,e)=>n=>!!(typeof n=="string"&&lb.test(n)&&n.startsWith(r)||e&&!ab(n)&&Object.prototype.hasOwnProperty.call(n,e)),t1=(r,e,n)=>i=>{if(typeof i!="string")return i;const[o,l,u,c]=i.match(Hp);return{[r]:parseFloat(o),[e]:parseFloat(l),[n]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},ub=r=>Gr(0,255,r),sh={...ua,transform:r=>Math.round(ub(r))},Hs={test:Up("rgb","red"),parse:t1("red","green","blue"),transform:({red:r,green:e,blue:n,alpha:i=1})=>"rgba("+sh.transform(r)+", "+sh.transform(e)+", "+sh.transform(n)+", "+ul(Tl.transform(i))+")"};function cb(r){let e="",n="",i="",o="";return r.length>5?(e=r.substring(1,3),n=r.substring(3,5),i=r.substring(5,7),o=r.substring(7,9)):(e=r.substring(1,2),n=r.substring(2,3),i=r.substring(3,4),o=r.substring(4,5),e+=e,n+=n,i+=i,o+=o),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:o?parseInt(o,16)/255:1}}const Vh={test:Up("#"),parse:cb,transform:Hs.transform},Hl=r=>({test:e=>typeof e=="string"&&e.endsWith(r)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${r}`}),ki=Hl("deg"),fi=Hl("%"),le=Hl("px"),fb=Hl("vh"),db=Hl("vw"),xy={...fi,parse:r=>fi.parse(r)/100,transform:r=>fi.transform(r*100)},Io={test:Up("hsl","hue"),parse:t1("hue","saturation","lightness"),transform:({hue:r,saturation:e,lightness:n,alpha:i=1})=>"hsla("+Math.round(r)+", "+fi.transform(ul(e))+", "+fi.transform(ul(n))+", "+ul(Tl.transform(i))+")"},jt={test:r=>Hs.test(r)||Vh.test(r)||Io.test(r),parse:r=>Hs.test(r)?Hs.parse(r):Io.test(r)?Io.parse(r):Vh.parse(r),transform:r=>typeof r=="string"?r:r.hasOwnProperty("red")?Hs.transform(r):Io.transform(r),getAnimatableNone:r=>{const e=jt.parse(r);return e.alpha=0,jt.transform(e)}},hb=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function pb(r){var e,n;return isNaN(r)&&typeof r=="string"&&(((e=r.match(Hp))==null?void 0:e.length)||0)+(((n=r.match(hb))==null?void 0:n.length)||0)>0}const n1="number",r1="color",mb="var",gb="var(",wy="${}",yb=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function ea(r){const e=r.toString(),n=[],i={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace(yb,d=>(jt.test(d)?(i.color.push(l),o.push(r1),n.push(jt.parse(d))):d.startsWith(gb)?(i.var.push(l),o.push(mb),n.push(d)):(i.number.push(l),o.push(n1),n.push(parseFloat(d))),++l,wy)).split(wy);return{values:n,split:c,indexes:i,types:o}}function vb(r){return ea(r).values}function i1({split:r,types:e}){const n=r.length;return i=>{let o="";for(let l=0;l<n;l++)if(o+=r[l],i[l]!==void 0){const u=e[l];u===n1?o+=ul(i[l]):u===r1?o+=jt.transform(i[l]):o+=i[l]}return o}}function xb(r){return i1(ea(r))}const wb=r=>typeof r=="number"?0:jt.test(r)?jt.getAnimatableNone(r):r,_b=(r,e)=>typeof r=="number"?e!=null&&e.trim().endsWith("/")?r:0:wb(r);function Sb(r){const e=ea(r);return i1(e)(e.values.map((i,o)=>_b(i,e.split[o])))}const Xr={test:pb,parse:vb,createTransformer:xb,getAnimatableNone:Sb};function oh(r,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(e-r)*6*n:n<1/2?e:n<2/3?r+(e-r)*(2/3-n)*6:r}function bb({hue:r,saturation:e,lightness:n,alpha:i}){r/=360,e/=100,n/=100;let o=0,l=0,u=0;if(!e)o=l=u=n;else{const c=n<.5?n*(1+e):n+e-n*e,d=2*n-c;o=oh(d,c,r+1/3),l=oh(d,c,r),u=oh(d,c,r-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:i}}function Vc(r,e){return n=>n>0?e:r}const qe=(r,e,n)=>r+(e-r)*n,ah=(r,e,n)=>{const i=r*r,o=n*(e*e-i)+i;return o<0?0:Math.sqrt(o)},kb=[Vh,Hs,Io],Eb=r=>kb.find(e=>e.test(r));function _y(r){const e=Eb(r);if(!e)return!1;let n=e.parse(r);return e===Io&&(n=bb(n)),n}const Sy=(r,e)=>{const n=_y(r),i=_y(e);if(!n||!i)return Vc(r,e);const o={...n};return l=>(o.red=ah(n.red,i.red,l),o.green=ah(n.green,i.green,l),o.blue=ah(n.blue,i.blue,l),o.alpha=qe(n.alpha,i.alpha,l),Hs.transform(o))},Bh=new Set(["none","hidden"]);function Tb(r,e){return Bh.has(r)?n=>n<=0?r:e:n=>n>=1?e:r}function Cb(r,e){return n=>qe(r,e,n)}function $p(r){return typeof r=="number"?Cb:typeof r=="string"?Wp(r)?Vc:jt.test(r)?Sy:jb:Array.isArray(r)?s1:typeof r=="object"?jt.test(r)?Sy:Pb:Vc}function s1(r,e){const n=[...r],i=n.length,o=r.map((l,u)=>$p(l)(l,e[u]));return l=>{for(let u=0;u<i;u++)n[u]=o[u](l);return n}}function Pb(r,e){const n={...r,...e},i={};for(const o in n)r[o]!==void 0&&e[o]!==void 0&&(i[o]=$p(r[o])(r[o],e[o]));return o=>{for(const l in i)n[l]=i[l](o);return n}}function Mb(r,e){const n=[],i={color:0,var:0,number:0};for(let o=0;o<e.values.length;o++){const l=e.types[o],u=r.indexes[l][i[l]],c=r.values[u]??0;n[o]=c,i[l]++}return n}const jb=(r,e)=>{const n=Xr.createTransformer(e),i=ea(r),o=ea(e);return i.indexes.var.length===o.indexes.var.length&&i.indexes.color.length===o.indexes.color.length&&i.indexes.number.length>=o.indexes.number.length?Bh.has(r)&&!o.values.length||Bh.has(e)&&!i.values.length?Tb(r,e):Bl(s1(Mb(i,o),o.values),n):Vc(r,e)};function o1(r,e,n){return typeof r=="number"&&typeof e=="number"&&typeof n=="number"?qe(r,e,n):$p(r)(r,e)}const Fb=r=>{const e=({timestamp:n})=>r(n);return{start:(n=!0)=>We.update(e,n),stop:()=>Mr(e),now:()=>Xt.isProcessing?Xt.timestamp:Tn.now()}},a1=(r,e,n=10)=>{let i="";const o=Math.max(Math.round(e/n),2);for(let l=0;l<o;l++)i+=Math.round(r(l/(o-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`},Bc=2e4;function Yp(r){let e=0;const n=50;let i=r.next(e);for(;!i.done&&e<Bc;)e+=n,i=r.next(e);return e>=Bc?1/0:e}function Nb(r,e=100,n){const i=n({...r,keyframes:[0,e]}),o=Math.min(Yp(i),Bc);return{type:"keyframes",ease:l=>i.next(o*l).value/e,duration:kr(o)}}const yt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Wh(r,e){return r*Math.sqrt(1-e*e)}const Db=12;function Rb(r,e,n){let i=n;for(let o=1;o<Db;o++)i=i-r(i)/e(i);return i}const lh=.001;function Lb({duration:r=yt.duration,bounce:e=yt.bounce,velocity:n=yt.velocity,mass:i=yt.mass}){let o,l,u=1-e;u=Gr(yt.minDamping,yt.maxDamping,u),r=Gr(yt.minDuration,yt.maxDuration,kr(r)),u<1?(o=p=>{const m=p*u,v=m*r,x=m-n,w=Wh(p,u),b=Math.exp(-v);return lh-x/w*b},l=p=>{const v=p*u*r,x=v*n+n,w=Math.pow(u,2)*Math.pow(p,2)*r,b=Math.exp(-v),S=Wh(Math.pow(p,2),u);return(-o(p)+lh>0?-1:1)*((x-w)*b)/S}):(o=p=>{const m=Math.exp(-p*r),v=(p-n)*r+1;return-lh+m*v},l=p=>{const m=Math.exp(-p*r),v=(n-p)*(r*r);return m*v});const c=5/r,d=Rb(o,l,c);if(r=lr(r),isNaN(d))return{stiffness:yt.stiffness,damping:yt.damping,duration:r};{const p=Math.pow(d,2)*i;return{stiffness:p,damping:u*2*Math.sqrt(i*p),duration:r}}}const Ab=["duration","bounce"],zb=["stiffness","damping","mass"];function by(r,e){return e.some(n=>r[n]!==void 0)}function Ob(r){let e={velocity:yt.velocity,stiffness:yt.stiffness,damping:yt.damping,mass:yt.mass,isResolvedFromDuration:!1,...r};if(!by(r,zb)&&by(r,Ab))if(e.velocity=0,r.visualDuration){const n=r.visualDuration,i=2*Math.PI/(n*1.2),o=i*i,l=2*Gr(.05,1,1-(r.bounce||0))*Math.sqrt(o);e={...e,mass:yt.mass,stiffness:o,damping:l}}else{const n=Lb({...r,velocity:0});e={...e,...n,mass:yt.mass},e.isResolvedFromDuration=!0}return e}function Wc(r=yt.visualDuration,e=yt.bounce){const n=typeof r!="object"?{visualDuration:r,keyframes:[0,1],bounce:e}:r;let{restSpeed:i,restDelta:o}=n;const l=n.keyframes[0],u=n.keyframes[n.keyframes.length-1],c={done:!1,value:l},{stiffness:d,damping:p,mass:m,duration:v,velocity:x,isResolvedFromDuration:w}=Ob({...n,velocity:-kr(n.velocity||0)}),b=x||0,S=p/(2*Math.sqrt(d*m)),k=u-l,C=kr(Math.sqrt(d/m)),M=Math.abs(k)<5;i||(i=M?yt.restSpeed.granular:yt.restSpeed.default),o||(o=M?yt.restDelta.granular:yt.restDelta.default);let j,P,L,O,R,I;if(S<1)L=Wh(C,S),O=(b+S*C*k)/L,j=z=>{const J=Math.exp(-S*C*z);return u-J*(O*Math.sin(L*z)+k*Math.cos(L*z))},R=S*C*O+k*L,I=S*C*k-O*L,P=z=>Math.exp(-S*C*z)*(R*Math.sin(L*z)+I*Math.cos(L*z));else if(S===1){j=J=>u-Math.exp(-C*J)*(k+(b+C*k)*J);const z=b+C*k;P=J=>Math.exp(-C*J)*(C*z*J-b)}else{const z=C*Math.sqrt(S*S-1);j=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(z*se,300);return u-pe*((b+S*C*k)*Math.sinh(ce)+z*k*Math.cosh(ce))/z};const J=(b+S*C*k)/z,Y=S*C*J-k*z,he=S*C*k-J*z;P=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(z*se,300);return pe*(Y*Math.sinh(ce)+he*Math.cosh(ce))}}const W={calculatedDuration:w&&v||null,velocity:z=>lr(P(z)),next:z=>{if(!w&&S<1){const Y=Math.exp(-S*C*z),he=Math.sin(L*z),se=Math.cos(L*z),pe=u-Y*(O*he+k*se),ce=lr(Y*(R*he+I*se));return c.done=Math.abs(ce)<=i&&Math.abs(u-pe)<=o,c.value=c.done?u:pe,c}const J=j(z);if(w)c.done=z>=v;else{const Y=lr(P(z));c.done=Math.abs(Y)<=i&&Math.abs(u-J)<=o}return c.value=c.done?u:J,c},toString:()=>{const z=Math.min(Yp(W),Bc),J=a1(Y=>W.next(z*Y).value,z,30);return z+"ms "+J},toTransition:()=>{}};return W}Wc.applyToOptions=r=>{const e=Nb(r,100,Wc);return r.ease=e.ease,r.duration=lr(e.duration),r.type="keyframes",r};const Ib=5;function l1(r,e,n){const i=Math.max(e-Ib,0);return Ip(n-r(i),e-i)}function Hh({keyframes:r,velocity:e=0,power:n=.8,timeConstant:i=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:d,restDelta:p=.5,restSpeed:m}){const v=r[0],x={done:!1,value:v},w=I=>c!==void 0&&I<c||d!==void 0&&I>d,b=I=>c===void 0?d:d===void 0||Math.abs(c-I)<Math.abs(d-I)?c:d;let S=n*e;const k=v+S,C=u===void 0?k:u(k);C!==k&&(S=C-v);const M=I=>-S*Math.exp(-I/i),j=I=>C+M(I),P=I=>{const W=M(I),z=j(I);x.done=Math.abs(W)<=p,x.value=x.done?C:z};let L,O;const R=I=>{w(x.value)&&(L=I,O=Wc({keyframes:[x.value,b(x.value)],velocity:l1(j,I,x.value),damping:o,stiffness:l,restDelta:p,restSpeed:m}))};return R(0),{calculatedDuration:null,next:I=>{let W=!1;return!O&&L===void 0&&(W=!0,P(I),R(I)),L!==void 0&&I>=L?O.next(I-L):(!W&&P(I),x)}}}function Vb(r,e,n){const i=[],o=n||hs.mix||o1,l=r.length-1;for(let u=0;u<l;u++){let c=o(r[u],r[u+1]);if(e){const d=Array.isArray(e)?e[u]||Bn:e;c=Bl(d,c)}i.push(c)}return i}function Xp(r,e,{clamp:n=!0,ease:i,mixer:o}={}){const l=r.length;if(ff(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=r[0]===r[1];r[0]>r[l-1]&&(r=[...r].reverse(),e=[...e].reverse());const c=Vb(e,i,o),d=c.length,p=m=>{if(u&&m<r[0])return e[0];let v=0;if(d>1)for(;v<r.length-2&&!(m<r[v+1]);v++);const x=Jo(r[v],r[v+1],m);return c[v](x)};return n?m=>p(Gr(r[0],r[l-1],m)):p}function Bb(r,e){const n=r[r.length-1];for(let i=1;i<=e;i++){const o=Jo(0,e,i);r.push(qe(n,1,o))}}function u1(r){const e=[0];return Bb(e,r.length-1),e}function Wb(r,e){return r.map(n=>n*e)}function Hb(r,e){return r.map(()=>e||qx).splice(0,r.length-1)}function cl({duration:r=300,keyframes:e,times:n,ease:i="easeInOut"}){const o=JS(i)?i.map(yy):yy(i),l={done:!1,value:e[0]},u=Wb(n&&n.length===e.length?n:u1(e),r),c=Xp(u,e,{ease:Array.isArray(o)?o:Hb(e,o)});return{calculatedDuration:r,next:d=>(l.value=c(d),l.done=d>=r,l)}}const Ub=r=>r!==null;function df(r,{repeat:e,repeatType:n="loop"},i,o=1){const l=r.filter(Ub),c=o<0||e&&n!=="loop"&&e%2===1?0:l.length-1;return!c||i===void 0?l[c]:i}const $b={decay:Hh,inertia:Hh,tween:cl,keyframes:cl,spring:Wc};function c1(r){typeof r.type=="string"&&(r.type=$b[r.type])}class Gp{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,n){return this.finished.then(e,n)}}const Yb=r=>r/100;class Hc extends Gp{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var i,o;const{motionValue:n}=this.options;n&&n.updatedAt!==Tn.now()&&this.tick(Tn.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(o=(i=this.options).onStop)==null||o.call(i))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;c1(e);const{type:n=cl,repeat:i=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=e;let{keyframes:c}=e;const d=n||cl;d!==cl&&typeof c[0]!="number"&&(this.mixKeyframes=Bl(Yb,o1(c[0],c[1])),c=[0,100]);const p=d({...e,keyframes:c});l==="mirror"&&(this.mirroredGenerator=d({...e,keyframes:[...c].reverse(),velocity:-u})),p.calculatedDuration===null&&(p.calculatedDuration=Yp(p));const{calculatedDuration:m}=p;this.calculatedDuration=m,this.resolvedDuration=m+o,this.totalDuration=this.resolvedDuration*(i+1)-o,this.generator=p}updateTime(e){const n=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(e,n=!1){const{generator:i,totalDuration:o,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:c,calculatedDuration:d}=this;if(this.startTime===null)return i.next(0);const{delay:p=0,keyframes:m,repeat:v,repeatType:x,repeatDelay:w,type:b,onUpdate:S,finalKeyframe:k}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-o/this.speed,this.startTime)),n?this.currentTime=e:this.updateTime(e);const C=this.currentTime-p*(this.playbackSpeed>=0?1:-1),M=this.playbackSpeed>=0?C<0:C>o;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let j=this.currentTime,P=i;if(v){const I=Math.min(this.currentTime,o)/c;let W=Math.floor(I),z=I%1;!z&&I>=1&&(z=1),z===1&&W--,W=Math.min(W,v+1),!!(W%2)&&(x==="reverse"?(z=1-z,w&&(z-=w/c)):x==="mirror"&&(P=u)),j=Gr(0,1,z)*c}let L;M?(this.delayState.value=m[0],L=this.delayState):L=P.next(j),l&&!M&&(L.value=l(L.value));let{done:O}=L;!M&&d!==null&&(O=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const R=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&O);return R&&b!==Hh&&(L.value=df(m,this.options,k,this.speed)),S&&S(L.value),R&&this.finish(),L}then(e,n){return this.finished.then(e,n)}get duration(){return kr(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+kr(e)}get time(){return kr(this.currentTime)}set time(e){e=lr(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){const e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);const n=this.generator.next(e).value;return l1(i=>this.generator.next(i).value,e,n)}get speed(){return this.playbackSpeed}set speed(e){const n=this.playbackSpeed!==e;n&&this.driver&&this.updateTime(Tn.now()),this.playbackSpeed=e,n&&this.driver&&(this.time=kr(this.currentTime))}play(){var o,l;if(this.isStopped)return;const{driver:e=Fb,startTime:n}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(l=(o=this.options).onPlay)==null||l.call(o);const i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=n??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Tn.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,n;this.notifyFinished(),this.teardown(),this.state="finished",(n=(e=this.options).onComplete)==null||n.call(e)}cancel(){var e,n;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(n=(e=this.options).onCancel)==null||n.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var n;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(n=this.driver)==null||n.stop(),e.observe(this)}}function Xb(r){for(let e=1;e<r.length;e++)r[e]??(r[e]=r[e-1])}const Us=r=>r*180/Math.PI,Uh=r=>{const e=Us(Math.atan2(r[1],r[0]));return $h(e)},Gb={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:r=>(Math.abs(r[0])+Math.abs(r[3]))/2,rotate:Uh,rotateZ:Uh,skewX:r=>Us(Math.atan(r[1])),skewY:r=>Us(Math.atan(r[2])),skew:r=>(Math.abs(r[1])+Math.abs(r[2]))/2},$h=r=>(r=r%360,r<0&&(r+=360),r),ky=Uh,Ey=r=>Math.sqrt(r[0]*r[0]+r[1]*r[1]),Ty=r=>Math.sqrt(r[4]*r[4]+r[5]*r[5]),Kb={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ey,scaleY:Ty,scale:r=>(Ey(r)+Ty(r))/2,rotateX:r=>$h(Us(Math.atan2(r[6],r[5]))),rotateY:r=>$h(Us(Math.atan2(-r[2],r[0]))),rotateZ:ky,rotate:ky,skewX:r=>Us(Math.atan(r[4])),skewY:r=>Us(Math.atan(r[1])),skew:r=>(Math.abs(r[1])+Math.abs(r[4]))/2};function Yh(r){return r.includes("scale")?1:0}function Xh(r,e){if(!r||r==="none")return Yh(e);const n=r.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let i,o;if(n)i=Kb,o=n;else{const c=r.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=Gb,o=c}if(!o)return Yh(e);const l=i[e],u=o[1].split(",").map(Qb);return typeof l=="function"?l(u):u[l]}const qb=(r,e)=>{const{transform:n="none"}=getComputedStyle(r);return Xh(n,e)};function Qb(r){return parseFloat(r.trim())}const ca=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],fa=new Set([...ca,"pathRotation"]),Cy=r=>r===ua||r===le,Zb=new Set(["x","y","z"]),Jb=ca.filter(r=>!Zb.has(r));function ek(r){const e=[];return Jb.forEach(n=>{const i=r.getValue(n);i!==void 0&&(e.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),e}const rs={width:({x:r},{paddingLeft:e="0",paddingRight:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},height:({y:r},{paddingTop:e="0",paddingBottom:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},top:(r,{top:e})=>parseFloat(e),left:(r,{left:e})=>parseFloat(e),bottom:({y:r},{top:e})=>parseFloat(e)+(r.max-r.min),right:({x:r},{left:e})=>parseFloat(e)+(r.max-r.min),x:(r,{transform:e})=>Xh(e,"x"),y:(r,{transform:e})=>Xh(e,"y")};rs.translateX=rs.x;rs.translateY=rs.y;const Xs=new Set;let Gh=!1,Kh=!1,qh=!1;function f1(){if(Kh){const r=Array.from(Xs).filter(i=>i.needsMeasurement),e=new Set(r.map(i=>i.element)),n=new Map;e.forEach(i=>{const o=ek(i);o.length&&(n.set(i,o),i.render())}),r.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();const o=n.get(i);o&&o.forEach(([l,u])=>{var c;(c=i.getValue(l))==null||c.set(u)})}),r.forEach(i=>i.measureEndState()),r.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Kh=!1,Gh=!1,Xs.forEach(r=>r.complete(qh)),Xs.clear()}function d1(){Xs.forEach(r=>{r.readKeyframes(),r.needsMeasurement&&(Kh=!0)})}function tk(){qh=!0,d1(),f1(),qh=!1}class Kp{constructor(e,n,i,o,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=n,this.name=i,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(Xs.add(this),Gh||(Gh=!0,We.read(d1),We.resolveKeyframes(f1))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:n,element:i,motionValue:o}=this;if(e[0]===null){const l=o==null?void 0:o.get(),u=e[e.length-1];if(l!==void 0)e[0]=l;else if(i&&n){const c=i.readValue(n,u);c!=null&&(e[0]=c)}e[0]===void 0&&(e[0]=u),o&&l===void 0&&o.set(e[0])}Xb(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Xs.delete(this)}cancel(){this.state==="scheduled"&&(Xs.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const nk=r=>r.startsWith("--");function h1(r,e,n){nk(e)?r.style.setProperty(e,n):r.style[e]=n}const rk={};function qp(r,e){const n=Bx(r);return()=>rk[e]??n()}const Qp=qp(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),p1=qp(()=>window.ViewTimeline!==void 0,"viewTimeline"),m1=qp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Za=([r,e,n,i])=>`cubic-bezier(${r}, ${e}, ${n}, ${i})`,Py={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Za([0,.65,.55,1]),circOut:Za([.55,0,1,.45]),backIn:Za([.31,.01,.66,-.59]),backOut:Za([.33,1.53,.69,.99])};function g1(r,e){if(r)return typeof r=="function"?m1()?a1(r,e):"ease-out":Qx(r)?Za(r):Array.isArray(r)?r.map(n=>g1(n,e)||Py.easeOut):Py[r]}function ik(r,e,n,{delay:i=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeOut",times:d}={},p=void 0){const m={[e]:n};d&&(m.offset=d);const v=g1(c,o);Array.isArray(v)&&(m.easing=v);const x={delay:i,duration:o,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return p&&(x.pseudoElement=p),r.animate(m,x)}function y1(r){return typeof r=="function"&&"applyToOptions"in r}function sk({type:r,...e}){return y1(r)&&m1()?r.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class v1 extends Gp{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;const{element:n,name:i,keyframes:o,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:c,onComplete:d}=e;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=e,ff(typeof e.type!="string");const p=sk(e);this.animation=ik(n,i,o,p,l),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const m=df(o,this.options,c,this.speed);this.updateMotionValue&&this.updateMotionValue(m),h1(n,i,m),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,n;(n=(e=this.animation).finish)==null||n.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var n,i,o;const e=(n=this.options)==null?void 0:n.element;!this.isPseudoElement&&(e!=null&&e.isConnected)&&((o=(i=this.animation).commitStyles)==null||o.call(i))}get duration(){var n,i;const e=((i=(n=this.animation.effect)==null?void 0:n.getComputedTiming)==null?void 0:i.call(n).duration)||0;return kr(Number(e))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+kr(e)}get time(){return kr(Number(this.animation.currentTime)||0)}set time(e){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=lr(e),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:n,rangeEnd:i,observe:o}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&Qp()?(this.animation.timeline=e,n&&(this.animation.rangeStart=n),i&&(this.animation.rangeEnd=i),Bn):o(this)}}const x1={anticipate:Xx,backInOut:Yx,circInOut:Kx};function ok(r){return r in x1}function ak(r){typeof r.ease=="string"&&ok(r.ease)&&(r.ease=x1[r.ease])}const uh=10;class lk extends v1{constructor(e){ak(e),c1(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:n,onUpdate:i,onComplete:o,element:l,...u}=this.options;if(!n)return;if(e!==void 0){n.set(e);return}const c=new Hc({...u,autoplay:!1}),d=Math.max(uh,Tn.now()-this.startTime),p=Gr(0,uh,d-uh),m=c.sample(d).value,{name:v}=this.options;l&&v&&h1(l,v,m),n.setWithVelocity(c.sample(Math.max(0,d-p)).value,m,p),c.stop()}}const My=(r,e)=>e==="zIndex"?!1:!!(typeof r=="number"||Array.isArray(r)||typeof r=="string"&&(Xr.test(r)||r==="0")&&!r.startsWith("url("));function uk(r){const e=r[0];if(r.length===1)return!0;for(let n=0;n<r.length;n++)if(r[n]!==e)return!0}function ck(r,e,n,i){const o=r[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=r[r.length-1],u=My(o,e),c=My(l,e);return!u||!c?!1:uk(r)||(n==="spring"||y1(n))&&i}function Qh(r){r.duration=0,r.type="keyframes"}const w1=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),fk=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function dk(r){for(let e=0;e<r.length;e++)if(typeof r[e]=="string"&&fk.test(r[e]))return!0;return!1}const hk=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),pk=Bx(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function mk(r){var v;const{motionValue:e,name:n,repeatDelay:i,repeatType:o,damping:l,type:u,keyframes:c}=r,d=(v=e==null?void 0:e.owner)==null?void 0:v.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:p,transformTemplate:m}=e.owner.getProps();return pk()&&n&&(w1.has(n)||hk.has(n)&&dk(c))&&(n!=="transform"||!m)&&!p&&!i&&o!=="mirror"&&l!==0&&u!=="inertia"}const gk=40;class yk extends Gp{constructor({autoplay:e=!0,delay:n=0,type:i="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",keyframes:c,name:d,motionValue:p,element:m,...v}){var b;super(),this.stop=()=>{var S,k;this._animation&&(this._animation.stop(),(S=this.stopTimeline)==null||S.call(this)),(k=this.keyframeResolver)==null||k.cancel()},this.createdAt=Tn.now();const x={autoplay:e,delay:n,type:i,repeat:o,repeatDelay:l,repeatType:u,name:d,motionValue:p,element:m,...v},w=(m==null?void 0:m.KeyframeResolver)||Kp;this.keyframeResolver=new w(c,(S,k,C)=>this.onKeyframesResolved(S,k,x,!C),d,p,m),(b=this.keyframeResolver)==null||b.scheduleResolve()}onKeyframesResolved(e,n,i,o){var C,M;this.keyframeResolver=void 0;const{name:l,type:u,velocity:c,delay:d,isHandoff:p,onUpdate:m}=i;this.resolvedAt=Tn.now();let v=!0;ck(e,l,u,c)||(v=!1,(hs.instantAnimations||!d)&&(m==null||m(df(e,i,n))),e[0]=e[e.length-1],Qh(i),i.repeat=0);const w={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>gk?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...i,keyframes:e},b=v&&!p&&mk(w),S=(M=(C=w.motionValue)==null?void 0:C.owner)==null?void 0:M.current;let k;if(b)try{k=new lk({...w,element:S})}catch{k=new Hc(w)}else k=new Hc(w);k.finished.then(()=>{this.notifyFinished()}).catch(Bn),this.pendingTimeline&&(this.stopTimeline=k.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=k}get finished(){return this._animation?this.animation.finished:this._finished}then(e,n){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),tk()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}function _1(r,e,n,i=0,o=1){const l=Array.from(r).sort((p,m)=>p.sortNodePosition(m)).indexOf(e),u=r.size,c=(u-1)*i;return typeof n=="function"?n(l,u):o===1?l*i:c-l*i}const jy=30,vk=r=>!isNaN(parseFloat(r)),fl={current:void 0};class xk{constructor(e,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{var l;const o=Tn.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&((l=this.events.change)==null||l.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=n.owner}setCurrent(e){this.current=e,this.updatedAt=Tn.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=vk(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,n){this.events[e]||(this.events[e]=new Op);const i=this.events[e].add(n);return e==="change"?()=>{i(),We.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,n,i){this.set(n),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,n=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return fl.current&&fl.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=Tn.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>jy)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,jy);return Ip(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(e){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=e(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,n;(e=this.dependents)==null||e.clear(),(n=this.events.destroy)==null||n.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function $r(r,e){return new xk(r,e)}function Zp(r,e){if(r!=null&&r.inherit&&e){const{inherit:n,...i}=r;return{...e,...i}}return r}function Jp(r,e){const n=(r==null?void 0:r[e])??(r==null?void 0:r.default)??r;return n!==r?Zp(n,r):n}const wk={type:"spring",stiffness:500,damping:25,restSpeed:10},_k=r=>({type:"spring",stiffness:550,damping:r===0?2*Math.sqrt(550):30,restSpeed:10}),Sk={type:"keyframes",duration:.8},bk={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},kk=(r,{keyframes:e})=>e.length>2?Sk:fa.has(r)?r.startsWith("scale")?_k(e[1]):wk:bk,Ek=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Tk(r){for(const e in r)if(!Ek.has(e))return!0;return!1}const em=(r,e,n,i={},o,l)=>u=>{const c=Jp(i,r)||{},d=c.delay||i.delay||0;let{elapsed:p=0}=i;p=p-lr(d);const m={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-p,onUpdate:x=>{e.set(x),c.onUpdate&&c.onUpdate(x)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:r,motionValue:e,element:l?void 0:o};Tk(c)||Object.assign(m,kk(r,m)),m.duration&&(m.duration=lr(m.duration)),m.repeatDelay&&(m.repeatDelay=lr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let v=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(Qh(m),m.delay===0&&(v=!0)),(hs.instantAnimations||hs.skipAnimations||o!=null&&o.shouldSkipAnimations||c.skipAnimations)&&(v=!0,Qh(m),m.delay=0),m.allowFlatten=!c.type&&!c.ease,v&&!l&&e.get()!==void 0){const x=df(m.keyframes,c);if(x!==void 0){We.update(()=>{m.onUpdate(x),m.onComplete()});return}}return c.isSync?new Hc(m):new yk(m)},Ck=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Pk(r){const e=Ck.exec(r);if(!e)return[,];const[,n,i,o]=e;return[`--${n??i}`,o]}function S1(r,e,n=1){const[i,o]=Pk(r);if(!i)return;const l=window.getComputedStyle(e).getPropertyValue(i);if(l){const u=l.trim();return Ox(u)?parseFloat(u):u}return Wp(o)?S1(o,e,n+1):o}function Fy(r){const e=[{},{}];return r==null||r.values.forEach((n,i)=>{e[0][i]=n.get(),e[1][i]=n.getVelocity()}),e}function tm(r,e,n,i){if(typeof e=="function"){const[o,l]=Fy(i);e=e(n!==void 0?n:r.custom,o,l)}if(typeof e=="string"&&(e=r.variants&&r.variants[e]),typeof e=="function"){const[o,l]=Fy(i);e=e(n!==void 0?n:r.custom,o,l)}return e}function Gs(r,e,n){const i=r.getProps();return tm(i,e,n!==void 0?n:i.custom,r)}const b1=new Set(["width","height","top","left","right","bottom",...ca]),Zh=r=>Array.isArray(r);function Mk(r,e,n){r.hasValue(e)?r.getValue(e).set(n):r.addValue(e,$r(n))}function jk(r){return Zh(r)?r[r.length-1]||0:r}function Fk(r,e){const n=Gs(r,e);let{transitionEnd:i={},transition:o={},...l}=n||{};l={...l,...i};for(const u in l){const c=jk(l[u]);Mk(r,u,c)}}const Zt=r=>!!(r&&r.getVelocity);function Nk(r){return!!(Zt(r)&&r.add)}function Jh(r,e){const n=r.getValue("willChange");if(Nk(n))return n.add(e);if(!n&&hs.WillChange){const i=new hs.WillChange("auto");r.addValue("willChange",i),i.add(e)}}function nm(r){return r.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}const Dk="framerAppearId",k1="data-"+nm(Dk);function E1(r){return r.props[k1]}function Rk({protectedKeys:r,needsAnimating:e},n){const i=r.hasOwnProperty(n)&&e[n]!==!0;return e[n]=!1,i}function T1(r,e,{delay:n=0,transitionOverride:i,type:o}={}){let{transition:l,transitionEnd:u,...c}=e;const d=r.getDefaultTransition();l=l?Zp(l,d):d;const p=l==null?void 0:l.reduceMotion,m=l==null?void 0:l.skipAnimations;i&&(l=i);const v=[],x=o&&r.animationState&&r.animationState.getState()[o],w=l==null?void 0:l.path;w&&w.animateVisualElement(r,c,l,n,v);for(const b in c){const S=r.getValue(b,r.latestValues[b]??null),k=c[b];if(k===void 0||x&&Rk(x,b))continue;const C={delay:n,...Jp(l||{},b)};m&&(C.skipAnimations=!0);const M=S.get();if(M!==void 0&&!S.isAnimating()&&!Array.isArray(k)&&k===M&&!C.velocity){We.update(()=>S.set(k));continue}let j=!1;if(window.MotionHandoffAnimation){const O=E1(r);if(O){const R=window.MotionHandoffAnimation(O,b,We);R!==null&&(C.startTime=R,j=!0)}}Jh(r,b);const P=p??r.shouldReduceMotion;S.start(em(b,S,k,P&&b1.has(b)?{type:!1}:C,r,j));const L=S.animation;L&&v.push(L)}if(u){const b=()=>We.update(()=>{u&&Fk(r,u)});v.length?Promise.all(v).then(b):b()}return v}function ep(r,e,n={}){var d;const i=Gs(r,e,n.type==="exit"?(d=r.presenceContext)==null?void 0:d.custom:void 0);let{transition:o=r.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(o=n.transitionOverride);const l=i?()=>Promise.all(T1(r,i,n)):()=>Promise.resolve(),u=r.variantChildren&&r.variantChildren.size?(p=0)=>{const{delayChildren:m=0,staggerChildren:v,staggerDirection:x}=o;return Lk(r,e,p,m,v,x,n)}:()=>Promise.resolve(),{when:c}=o;if(c){const[p,m]=c==="beforeChildren"?[l,u]:[u,l];return p().then(()=>m())}else return Promise.all([l(),u(n.delay)])}function Lk(r,e,n=0,i=0,o=0,l=1,u){const c=[];for(const d of r.variantChildren)d.notify("AnimationStart",e),c.push(ep(d,e,{...u,delay:n+(typeof i=="function"?0:i)+_1(r.variantChildren,d,i,o,l)}).then(()=>d.notify("AnimationComplete",e)));return Promise.all(c)}function Ak(r,e,n={}){r.notify("AnimationStart",e);let i;if(Array.isArray(e)){const o=e.map(l=>ep(r,l,n));i=Promise.all(o)}else if(typeof e=="string")i=ep(r,e,n);else{const o=typeof e=="function"?Gs(r,e,n.custom):e;i=Promise.all(T1(r,o,n))}return i.then(()=>{r.notify("AnimationComplete",e)})}const zk={test:r=>r==="auto",parse:r=>r},C1=r=>e=>e.test(r),P1=[ua,le,fi,ki,db,fb,zk],Ny=r=>P1.find(C1(r));function Ok(r){return typeof r=="number"?r===0:r!==null?r==="none"||r==="0"||Vx(r):!0}const Ik=new Set(["brightness","contrast","saturate","opacity"]);function Vk(r){const[e,n]=r.slice(0,-1).split("(");if(e==="drop-shadow")return r;const[i]=n.match(Hp)||[];if(!i)return r;const o=n.replace(i,"");let l=Ik.has(e)?1:0;return i!==n&&(l*=100),e+"("+l+o+")"}const Bk=/\b([a-z-]*)\(.*?\)/gu,tp={...Xr,getAnimatableNone:r=>{const e=r.match(Bk);return e?e.map(Vk).join(" "):r}},np={...Xr,getAnimatableNone:r=>{const e=Xr.parse(r);return Xr.createTransformer(r)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}},Dy={...ua,transform:Math.round},Wk={rotate:ki,pathRotation:ki,rotateX:ki,rotateY:ki,rotateZ:ki,scale:Qu,scaleX:Qu,scaleY:Qu,scaleZ:Qu,skew:ki,skewX:ki,skewY:ki,distance:le,translateX:le,translateY:le,translateZ:le,x:le,y:le,z:le,perspective:le,transformPerspective:le,opacity:Tl,originX:xy,originY:xy,originZ:le},Uc={borderWidth:le,borderTopWidth:le,borderRightWidth:le,borderBottomWidth:le,borderLeftWidth:le,borderRadius:le,borderTopLeftRadius:le,borderTopRightRadius:le,borderBottomRightRadius:le,borderBottomLeftRadius:le,width:le,maxWidth:le,height:le,maxHeight:le,top:le,right:le,bottom:le,left:le,inset:le,insetBlock:le,insetBlockStart:le,insetBlockEnd:le,insetInline:le,insetInlineStart:le,insetInlineEnd:le,padding:le,paddingTop:le,paddingRight:le,paddingBottom:le,paddingLeft:le,paddingBlock:le,paddingBlockStart:le,paddingBlockEnd:le,paddingInline:le,paddingInlineStart:le,paddingInlineEnd:le,margin:le,marginTop:le,marginRight:le,marginBottom:le,marginLeft:le,marginBlock:le,marginBlockStart:le,marginBlockEnd:le,marginInline:le,marginInlineStart:le,marginInlineEnd:le,fontSize:le,backgroundPositionX:le,backgroundPositionY:le,...Wk,zIndex:Dy,fillOpacity:Tl,strokeOpacity:Tl,numOctaves:Dy},Hk={...Uc,color:jt,backgroundColor:jt,outlineColor:jt,fill:jt,stroke:jt,borderColor:jt,borderTopColor:jt,borderRightColor:jt,borderBottomColor:jt,borderLeftColor:jt,filter:tp,WebkitFilter:tp,mask:np,WebkitMask:np},M1=r=>Hk[r],Uk=new Set([tp,np]);function j1(r,e){let n=M1(r);return Uk.has(n)||(n=Xr),n.getAnimatableNone?n.getAnimatableNone(e):void 0}const $k=new Set(["auto","none","0"]);function Yk(r,e,n){let i=0,o;for(;i<r.length&&!o;){const l=r[i];typeof l=="string"&&!$k.has(l)&&ea(l).values.length&&(o=r[i]),i++}if(o&&n)for(const l of e)r[l]=j1(n,o)}class Xk extends Kp{constructor(e,n,i,o,l){super(e,n,i,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:n,name:i}=this;if(!n||!n.current)return;super.readKeyframes();for(let m=0;m<e.length;m++){let v=e[m];if(typeof v=="string"&&(v=v.trim(),Wp(v))){const x=S1(v,n.current);x!==void 0&&(e[m]=x),m===e.length-1&&(this.finalKeyframe=v)}}if(this.resolveNoneKeyframes(),!b1.has(i)||e.length!==2)return;const[o,l]=e,u=Ny(o),c=Ny(l),d=vy(o),p=vy(l);if(d!==p&&rs[i]){this.needsMeasurement=!0;return}if(u!==c)if(Cy(u)&&Cy(c))for(let m=0;m<e.length;m++){const v=e[m];typeof v=="string"&&(e[m]=parseFloat(v))}else rs[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:n}=this,i=[];for(let o=0;o<e.length;o++)(e[o]===null||Ok(e[o]))&&i.push(o);i.length&&Yk(e,i,n)}measureInitialState(){const{element:e,unresolvedKeyframes:n,name:i}=this;if(!e||!e.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=rs[i](e.measureViewportBox(),window.getComputedStyle(e.current)),n[0]=this.measuredOrigin;const o=n[n.length-1];o!==void 0&&e.getValue(i,o).jump(o,!1)}measureEndState(){var c;const{element:e,name:n,unresolvedKeyframes:i}=this;if(!e||!e.current)return;const o=e.getValue(n);o&&o.jump(this.measuredOrigin,!1);const l=i.length-1,u=i[l];i[l]=rs[n](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(c=this.removedTransforms)!=null&&c.length&&this.removedTransforms.forEach(([d,p])=>{e.getValue(d).set(p)}),this.resolveNoneKeyframes()}}const rm=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function F1(r,e,n){if(r==null)return[];if(r instanceof EventTarget)return[r];if(typeof r=="string"){const o=document.querySelectorAll(r);return o?Array.from(o):[]}return Array.from(r).filter(i=>i!=null)}const rp=(r,e)=>e&&typeof r=="number"?e.transform(r):r;function dl(r){return Ix(r)&&"offsetHeight"in r&&!("ownerSVGElement"in r)}const{schedule:ta,cancel:N1}=Zx(queueMicrotask,!1),Ur={x:!1,y:!1};function D1(){return Ur.x||Ur.y}function Gk(r){return r==="x"||r==="y"?Ur[r]?null:(Ur[r]=!0,()=>{Ur[r]=!1}):Ur.x||Ur.y?null:(Ur.x=Ur.y=!0,()=>{Ur.x=Ur.y=!1})}function R1(r,e){const n=F1(r),i=new AbortController,o={passive:!0,...e,signal:i.signal};return[n,o,()=>i.abort()]}function Kk(r){return!(r.pointerType==="touch"||D1())}function qk(r,e,n={}){const[i,o,l]=R1(r,n);return i.forEach(u=>{let c=!1,d=!1,p;const m=()=>{u.removeEventListener("pointerleave",b)},v=k=>{p&&(p(k),p=void 0),m()},x=k=>{c=!1,window.removeEventListener("pointerup",x),window.removeEventListener("pointercancel",x),d&&(d=!1,v(k))},w=()=>{c=!0,window.addEventListener("pointerup",x,o),window.addEventListener("pointercancel",x,o)},b=k=>{if(k.pointerType!=="touch"){if(c){d=!0;return}v(k)}},S=k=>{if(!Kk(k))return;d=!1;const C=e(u,k);typeof C=="function"&&(p=C,u.addEventListener("pointerleave",b,o))};u.addEventListener("pointerenter",S,o),u.addEventListener("pointerdown",w,o)}),l}const L1=(r,e)=>e?r===e?!0:L1(r,e.parentElement):!1,im=r=>r.pointerType==="mouse"?typeof r.button!="number"||r.button<=0:r.isPrimary!==!1,Qk=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Zk(r){return Qk.has(r.tagName)||r.isContentEditable===!0}const Jk=new Set(["INPUT","SELECT","TEXTAREA"]);function eE(r){return Jk.has(r.tagName)||r.isContentEditable===!0}const bc=new WeakSet;function Ry(r){return e=>{e.key==="Enter"&&r(e)}}function ch(r,e){r.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const tE=(r,e)=>{const n=r.currentTarget;if(!n)return;const i=Ry(()=>{if(bc.has(n))return;ch(n,"down");const o=Ry(()=>{ch(n,"up")}),l=()=>ch(n,"cancel");n.addEventListener("keyup",o,e),n.addEventListener("blur",l,e)});n.addEventListener("keydown",i,e),n.addEventListener("blur",()=>n.removeEventListener("keydown",i),e)};function Ly(r){return im(r)&&!D1()}const Ay=new WeakSet;function nE(r,e,n={}){const[i,o,l]=R1(r,n),u=c=>{const d=c.currentTarget;if(!Ly(c)||Ay.has(c))return;bc.add(d),n.stopPropagation&&Ay.add(c);const p=e(d,c),m={...o,capture:!0},v=(b,S)=>{window.removeEventListener("pointerup",x,m),window.removeEventListener("pointercancel",w,m),bc.has(d)&&bc.delete(d),Ly(b)&&typeof p=="function"&&p(b,{success:S})},x=b=>{v(b,d===window||d===document||n.useGlobalTarget||L1(d,b.target))},w=b=>{v(b,!1)};window.addEventListener("pointerup",x,m),window.addEventListener("pointercancel",w,m)};return i.forEach(c=>{(n.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),dl(c)&&(c.addEventListener("focus",p=>tE(p,o)),!Zk(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),l}function sm(r){return Ix(r)&&"ownerSVGElement"in r}const kc=new WeakMap;let ts;const A1=(r,e,n)=>(i,o)=>o&&o[0]?o[0][r+"Size"]:sm(i)&&"getBBox"in i?i.getBBox()[e]:i[n],rE=A1("inline","width","offsetWidth"),iE=A1("block","height","offsetHeight");function sE({target:r,borderBoxSize:e}){var n;(n=kc.get(r))==null||n.forEach(i=>{i(r,{get width(){return rE(r,e)},get height(){return iE(r,e)}})})}function oE(r){r.forEach(sE)}function aE(){typeof ResizeObserver>"u"||(ts=new ResizeObserver(oE))}function lE(r,e){ts||aE();const n=F1(r);return n.forEach(i=>{let o=kc.get(i);o||(o=new Set,kc.set(i,o)),o.add(e),ts==null||ts.observe(i)}),()=>{n.forEach(i=>{const o=kc.get(i);o==null||o.delete(e),o!=null&&o.size||ts==null||ts.unobserve(i)})}}const Ec=new Set;let Vo;function uE(){Vo=()=>{const r={get width(){return window.innerWidth},get height(){return window.innerHeight}};Ec.forEach(e=>e(r))},window.addEventListener("resize",Vo)}function cE(r){return Ec.add(r),Vo||uE(),()=>{Ec.delete(r),!Ec.size&&typeof Vo=="function"&&(window.removeEventListener("resize",Vo),Vo=void 0)}}function ip(r,e){return typeof r=="function"?cE(r):lE(r,e)}function z1(r,e){let n;const i=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;n!==u&&r(u),n=u};return We.preUpdate(i,!0),()=>Mr(i)}function fE(r){return sm(r)&&r.tagName==="svg"}function dE(...r){const e=!Array.isArray(r[0]),n=e?0:-1,i=r[0+n],o=r[1+n],l=r[2+n],u=r[3+n],c=Xp(o,l,u);return e?c(i):c}const hE=[...P1,jt,Xr],pE=r=>hE.find(C1(r)),zy=()=>({translate:0,scale:1,origin:0,originPoint:0}),Bo=()=>({x:zy(),y:zy()}),Oy=()=>({min:0,max:0}),At=()=>({x:Oy(),y:Oy()}),mE=new WeakMap;function hf(r){return r!==null&&typeof r=="object"&&typeof r.start=="function"}function Cl(r){return typeof r=="string"||Array.isArray(r)}const om=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],am=["initial",...om];function pf(r){return hf(r.animate)||am.some(e=>Cl(r[e]))}function O1(r){return!!(pf(r)||r.variants)}function gE(r,e,n){for(const i in e){const o=e[i],l=n[i];if(Zt(o))r.addValue(i,o);else if(Zt(l))r.addValue(i,$r(o,{owner:r}));else if(l!==o)if(r.hasValue(i)){const u=r.getValue(i);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=r.getStaticValue(i);r.addValue(i,$r(u!==void 0?u:o,{owner:r}))}}for(const i in n)e[i]===void 0&&r.removeValue(i);return e}const sp={current:null},I1={current:!1},yE=typeof window<"u";function vE(){if(I1.current=!0,!!yE)if(window.matchMedia){const r=window.matchMedia("(prefers-reduced-motion)"),e=()=>sp.current=r.matches;r.addEventListener("change",e),e()}else sp.current=!1}const Iy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let $c={};function V1(r){$c=r}function xE(){return $c}class wE{scrapeMotionValuesFromProps(e,n,i){return{}}constructor({parent:e,props:n,presenceContext:i,reducedMotionConfig:o,skipAnimations:l,blockInitialAnimation:u,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Kp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const w=Tn.now();this.renderScheduledAt<w&&(this.renderScheduledAt=w,We.render(this.render,!1,!0))};const{latestValues:p,renderState:m}=c;this.latestValues=p,this.baseTarget={...p},this.initialValues=n.initial?{...p}:{},this.renderState=m,this.parent=e,this.props=n,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=l,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=pf(n),this.isVariantNode=O1(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:v,...x}=this.scrapeMotionValuesFromProps(n,{},this);for(const w in x){const b=x[w];p[w]!==void 0&&Zt(b)&&b.set(p[w])}}mount(e){var n,i;if(this.hasBeenMounted)for(const o in this.initialValues)(n=this.values.get(o))==null||n.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,mE.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,l)=>this.bindToMotionValue(l,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(I1.current||vE(),this.shouldReduceMotion=sp.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(i=this.parent)==null||i.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e;this.projection&&this.projection.unmount(),Mr(this.notifyUpdate),Mr(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(e=this.parent)==null||e.removeChild(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const i=this.features[n];i&&(i.unmount(),i.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,n){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),n.accelerate&&w1.has(e)&&this.current instanceof HTMLElement){const{factory:u,keyframes:c,times:d,ease:p,duration:m}=n.accelerate,v=new v1({element:this.current,name:e,keyframes:c,times:d,ease:p,duration:lr(m)}),x=u(v);this.valueSubscriptions.set(e,()=>{x(),v.cancel()});return}const i=fa.has(e);i&&this.onBindTransform&&this.onBindTransform();const o=n.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&We.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let l;typeof window<"u"&&window.MotionCheckAppearSync&&(l=window.MotionCheckAppearSync(this,e,n)),this.valueSubscriptions.set(e,()=>{o(),l&&l()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in $c){const n=$c[e];if(!n)continue;const{isEnabled:i,Feature:o}=n;if(!this.features[e]&&o&&i(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):At()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}update(e,n){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<Iy.length;i++){const o=Iy[i];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=gE(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(e),()=>n.variantChildren.delete(e)}addValue(e,n){const i=this.values.get(e);n!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,n),this.values.set(e,n),this.latestValues[e]=n.get())}removeValue(e){this.values.delete(e);const n=this.valueSubscriptions.get(e);n&&(n(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,n){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&n!==void 0&&(i=$r(n===null?void 0:n,{owner:this}),this.addValue(e,i)),i}readValue(e,n){let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(Ox(i)||Vx(i))?i=parseFloat(i):!pE(i)&&Xr.test(n)&&(i=j1(e,n)),this.setBaseTarget(e,Zt(i)?i.get():i)),Zt(i)?i.get():i}setBaseTarget(e,n){this.baseTarget[e]=n}getBaseTarget(e){var l;const{initial:n}=this.props;let i;if(typeof n=="string"||typeof n=="object"){const u=tm(this.props,n,(l=this.presenceContext)==null?void 0:l.custom);u&&(i=u[e])}if(n&&i!==void 0)return i;const o=this.getBaseTargetFromProps(this.props,e);return o!==void 0&&!Zt(o)?o:this.initialValues[e]!==void 0&&i===void 0?void 0:this.baseTarget[e]}on(e,n){return this.events[e]||(this.events[e]=new Op),this.events[e].add(n)}notify(e,...n){this.events[e]&&this.events[e].notify(...n)}scheduleRenderMicrotask(){ta.render(this.render)}}class B1 extends wE{constructor(){super(...arguments),this.KeyframeResolver=Xk}sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){const i=e.style;return i?i[n]:void 0}removeValueFromRenderState(e,{vars:n,style:i}){delete n[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Zt(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class vs{constructor(e){this.isMounted=!1,this.node=e}update(){}}function W1({top:r,left:e,right:n,bottom:i}){return{x:{min:e,max:n},y:{min:r,max:i}}}function _E({x:r,y:e}){return{top:e.min,right:r.max,bottom:e.max,left:r.min}}function SE(r,e){if(!e)return r;const n=e({x:r.left,y:r.top}),i=e({x:r.right,y:r.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function fh(r){return r===void 0||r===1}function op({scale:r,scaleX:e,scaleY:n}){return!fh(r)||!fh(e)||!fh(n)}function Os(r){return op(r)||H1(r)||r.z||r.rotate||r.rotateX||r.rotateY||r.skewX||r.skewY}function H1(r){return Vy(r.x)||Vy(r.y)}function Vy(r){return r&&r!=="0%"}function Yc(r,e,n){const i=r-n,o=e*i;return n+o}function By(r,e,n,i,o){return o!==void 0&&(r=Yc(r,o,i)),Yc(r,n,i)+e}function ap(r,e=0,n=1,i,o){r.min=By(r.min,e,n,i,o),r.max=By(r.max,e,n,i,o)}function U1(r,{x:e,y:n}){ap(r.x,e.translate,e.scale,e.originPoint),ap(r.y,n.translate,n.scale,n.originPoint)}const Wy=.999999999999,Hy=1.0000000000001;function bE(r,e,n,i=!1){var c;const o=n.length;if(!o)return;e.x=e.y=1;let l,u;for(let d=0;d<o;d++){l=n[d],u=l.projectionDelta;const{visualElement:p}=l.options;p&&p.props.style&&p.props.style.display==="contents"||(i&&l.options.layoutScroll&&l.scroll&&l!==l.root&&(ai(r.x,-l.scroll.offset.x),ai(r.y,-l.scroll.offset.y)),u&&(e.x*=u.x.scale,e.y*=u.y.scale,U1(r,u)),i&&Os(l.latestValues)&&Tc(r,l.latestValues,(c=l.layout)==null?void 0:c.layoutBox))}e.x<Hy&&e.x>Wy&&(e.x=1),e.y<Hy&&e.y>Wy&&(e.y=1)}function ai(r,e){r.min+=e,r.max+=e}function Uy(r,e,n,i,o=.5){const l=qe(r.min,r.max,o);ap(r,e,n,l,i)}function $y(r,e){return typeof r=="string"?parseFloat(r)/100*(e.max-e.min):r}function Tc(r,e,n){const i=n??r;Uy(r.x,$y(e.x,i.x),e.scaleX,e.scale,e.originX),Uy(r.y,$y(e.y,i.y),e.scaleY,e.scale,e.originY)}function $1(r,e){return W1(SE(r.getBoundingClientRect(),e))}function kE(r,e,n){const i=$1(r,n),{scroll:o}=e;return o&&(ai(i.x,o.offset.x),ai(i.y,o.offset.y)),i}const EE={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},TE=ca.length;function CE(r,e,n){let i="",o=!0;for(let u=0;u<TE;u++){const c=ca[u],d=r[c];if(d===void 0)continue;let p=!0;if(typeof d=="number")p=d===(c.startsWith("scale")?1:0);else{const m=parseFloat(d);p=c.startsWith("scale")?m===1:m===0}if(!p||n){const m=rp(d,Uc[c]);if(!p){o=!1;const v=EE[c]||c;i+=`${v}(${m}) `}n&&(e[c]=m)}}const l=r.pathRotation;return l&&(o=!1,i+=`rotate(${rp(l,Uc.pathRotation)}) `),i=i.trim(),n?i=n(e,o?"":i):o&&(i="none"),i}function lm(r,e,n){const{style:i,vars:o,transformOrigin:l}=r;let u=!1,c=!1;for(const d in e){const p=e[d];if(fa.has(d)){u=!0;continue}else if(e1(d)){o[d]=p;continue}else{const m=rp(p,Uc[d]);d.startsWith("origin")?(c=!0,l[d]=m):i[d]=m}}if(e.transform||(u||n?i.transform=CE(e,r.transform,n):i.transform&&(i.transform="none")),c){const{originX:d="50%",originY:p="50%",originZ:m=0}=l;i.transformOrigin=`${d} ${p} ${m}`}}function Y1(r,{style:e,vars:n},i,o){const l=r.style;let u;for(u in e)l[u]=e[u];o==null||o.applyProjectionStyles(l,i);for(u in n)l.setProperty(u,n[u])}function Yy(r,e){return e.max===e.min?0:r/(e.max-e.min)*100}const Ya={correct:(r,e)=>{if(!e.target)return r;if(typeof r=="string")if(le.test(r))r=parseFloat(r);else return r;const n=Yy(r,e.target.x),i=Yy(r,e.target.y);return`${n}% ${i}%`}},PE={correct:(r,{treeScale:e,projectionDelta:n})=>{const i=r,o=Xr.parse(r);if(o.length>5)return i;const l=Xr.createTransformer(r),u=typeof o[0]!="number"?1:0,c=n.x.scale*e.x,d=n.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const p=qe(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=p),typeof o[3+u]=="number"&&(o[3+u]/=p),l(o)}},lp={borderRadius:{...Ya,applyTo:[...rm]},borderTopLeftRadius:Ya,borderTopRightRadius:Ya,borderBottomLeftRadius:Ya,borderBottomRightRadius:Ya,boxShadow:PE};function X1(r,{layout:e,layoutId:n}){return fa.has(r)||r.startsWith("origin")||(e||n!==void 0)&&(!!lp[r]||r==="opacity")}function um(r,e,n){var u;const i=r.style,o=e==null?void 0:e.style,l={};if(!i)return l;for(const c in i)(Zt(i[c])||o&&Zt(o[c])||X1(c,r)||((u=n==null?void 0:n.getValue(c))==null?void 0:u.liveStyle)!==void 0)&&(l[c]=i[c]);return l}function ME(r){return window.getComputedStyle(r)}class jE extends B1{constructor(){super(...arguments),this.type="html",this.renderInstance=Y1}mount(e){ff(!!e.style),super.mount(e)}readValueFromInstance(e,n){var i;if(fa.has(n))return(i=this.projection)!=null&&i.isProjecting?Yh(n):qb(e,n);{const o=ME(e),l=(e1(n)?o.getPropertyValue(n):o[n])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(e,{transformPagePoint:n}){return $1(e,n)}build(e,n,i){lm(e,n,i.transformTemplate)}scrapeMotionValuesFromProps(e,n,i){return um(e,n,i)}}const FE={offset:"stroke-dashoffset",array:"stroke-dasharray"},NE={offset:"strokeDashoffset",array:"strokeDasharray"};function DE(r,e,n=1,i=0,o=!0){r.pathLength=1;const l=o?FE:NE;r[l.offset]=`${-i}`,r[l.array]=`${e} ${n}`}const RE=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function G1(r,{attrX:e,attrY:n,attrScale:i,pathLength:o,pathSpacing:l=1,pathOffset:u=0,...c},d,p,m){if(lm(r,c,p),d){r.style.viewBox&&(r.attrs.viewBox=r.style.viewBox);return}r.attrs=r.style,r.style={};const{attrs:v,style:x}=r;v.transform&&(x.transform=v.transform,delete v.transform),(x.transform||v.transformOrigin)&&(x.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),x.transform&&(x.transformBox=(m==null?void 0:m.transformBox)??"fill-box",delete v.transformBox);for(const w of RE)v[w]!==void 0&&(x[w]=v[w],delete v[w]);e!==void 0&&(v.x=e),n!==void 0&&(v.y=n),i!==void 0&&(v.scale=i),o!==void 0&&DE(v,o,l,u,!1)}const K1=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),q1=r=>typeof r=="string"&&r.toLowerCase()==="svg";function LE(r,e,n,i){Y1(r,e,void 0,i);for(const o in e.attrs)r.setAttribute(K1.has(o)?o:nm(o),e.attrs[o])}function Q1(r,e,n){const i=um(r,e,n);for(const o in r)if(Zt(r[o])||Zt(e[o])){const l=ca.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;i[l]=r[o]}return i}class AE extends B1{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=At}getBaseTargetFromProps(e,n){return e[n]}readValueFromInstance(e,n){if(fa.has(n)){const i=M1(n);return i&&i.default||0}return n=K1.has(n)?n:nm(n),e.getAttribute(n)}scrapeMotionValuesFromProps(e,n,i){return Q1(e,n,i)}build(e,n,i){G1(e,n,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(e,n,i,o){LE(e,n,i,o)}mount(e){this.isSVGTag=q1(e.tagName),super.mount(e)}}const zE=am.length;function Z1(r){if(!r)return;if(!r.isControllingVariants){const n=r.parent?Z1(r.parent)||{}:{};return r.props.initial!==void 0&&(n.initial=r.props.initial),n}const e={};for(let n=0;n<zE;n++){const i=am[n],o=r.props[i];(Cl(o)||o===!1)&&(e[i]=o)}return e}function J1(r,e){if(!Array.isArray(e))return!1;const n=e.length;if(n!==r.length)return!1;for(let i=0;i<n;i++)if(e[i]!==r[i])return!1;return!0}const OE=[...om].reverse(),IE=om.length;function VE(r){return e=>Promise.all(e.map(({animation:n,options:i})=>Ak(r,n,i)))}function BE(r){let e=VE(r),n=Xy(),i=!0,o=!1;const l=p=>(m,v)=>{var w;const x=Gs(r,v,p==="exit"?(w=r.presenceContext)==null?void 0:w.custom:void 0);if(x){const{transition:b,transitionEnd:S,...k}=x;m={...m,...k,...S}}return m};function u(p){e=p(r)}function c(p){const{props:m}=r,v=Z1(r.parent)||{},x=[],w=new Set;let b={},S=1/0;for(let C=0;C<IE;C++){const M=OE[C],j=n[M],P=m[M]!==void 0?m[M]:v[M],L=Cl(P),O=M===p?j.isActive:null;O===!1&&(S=C);let R=P===v[M]&&P!==m[M]&&L;if(R&&(i||o)&&r.manuallyAnimateOnMount&&(R=!1),j.protectedKeys={...b},!j.isActive&&O===null||!P&&!j.prevProp||hf(P)||typeof P=="boolean")continue;if(M==="exit"&&j.isActive&&O!==!0){j.prevResolvedValues&&(b={...b,...j.prevResolvedValues});continue}const I=WE(j.prevProp,P);let W=I||M===p&&j.isActive&&!R&&L||C>S&&L,z=!1;const J=Array.isArray(P)?P:[P];let Y=J.reduce(l(M),{});O===!1&&(Y={});const{prevResolvedValues:he={}}=j,se={...he,...Y},pe=U=>{W=!0,w.has(U)&&(z=!0,w.delete(U)),j.needsAnimating[U]=!0;const Q=r.getValue(U);Q&&(Q.liveStyle=!1)};for(const U in se){const Q=Y[U],T=he[U];if(b.hasOwnProperty(U))continue;let N=!1;Zh(Q)&&Zh(T)?N=!J1(Q,T)||I:N=Q!==T,N?Q!=null?pe(U):w.add(U):Q!==void 0&&w.has(U)?pe(U):j.protectedKeys[U]=!0}j.prevProp=P,j.prevResolvedValues=Y,j.isActive&&(b={...b,...Y}),(i||o)&&r.blockInitialAnimation&&(W=!1);const ce=R&&I;W&&(!ce||z)&&x.push(...J.map(U=>{const Q={type:M};if(typeof U=="string"&&(i||o)&&!ce&&r.manuallyAnimateOnMount&&r.parent){const{parent:T}=r,N=Gs(T,U);if(T.enteringChildren&&N){const{delayChildren:$}=N.transition||{};Q.delay=_1(T.enteringChildren,r,$)}}return{animation:U,options:Q}}))}if(w.size){const C={};if(typeof m.initial!="boolean"){const M=Gs(r,Array.isArray(m.initial)?m.initial[0]:m.initial);M&&M.transition&&(C.transition=M.transition)}w.forEach(M=>{const j=r.getBaseTarget(M),P=r.getValue(M);P&&(P.liveStyle=!0),C[M]=j??null}),x.push({animation:C})}let k=!!x.length;return i&&(m.initial===!1||m.initial===m.animate)&&!r.manuallyAnimateOnMount&&(k=!1),i=!1,o=!1,k?e(x):Promise.resolve()}function d(p,m){var x;if(n[p].isActive===m)return Promise.resolve();(x=r.variantChildren)==null||x.forEach(w=>{var b;return(b=w.animationState)==null?void 0:b.setActive(p,m)}),n[p].isActive=m;const v=c(p);for(const w in n)n[w].protectedKeys={};return v}return{animateChanges:c,setActive:d,setAnimateFunction:u,getState:()=>n,reset:()=>{n=Xy(),o=!0}}}function WE(r,e){return typeof e=="string"?e!==r:Array.isArray(e)?!J1(e,r):!1}function Ls(r=!1){return{isActive:r,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Xy(){return{animate:Ls(!0),whileInView:Ls(),whileHover:Ls(),whileTap:Ls(),whileDrag:Ls(),whileFocus:Ls(),exit:Ls()}}function up(r,e){r.min=e.min,r.max=e.max}function Wr(r,e){up(r.x,e.x),up(r.y,e.y)}function Gy(r,e){r.translate=e.translate,r.scale=e.scale,r.originPoint=e.originPoint,r.origin=e.origin}const ew=1e-4,HE=1-ew,UE=1+ew,tw=.01,$E=0-tw,YE=0+tw;function Cn(r){return r.max-r.min}function XE(r,e,n){return Math.abs(r-e)<=n}function Ky(r,e,n,i=.5){r.origin=i,r.originPoint=qe(e.min,e.max,r.origin),r.scale=Cn(n)/Cn(e),r.translate=qe(n.min,n.max,r.origin)-r.originPoint,(r.scale>=HE&&r.scale<=UE||isNaN(r.scale))&&(r.scale=1),(r.translate>=$E&&r.translate<=YE||isNaN(r.translate))&&(r.translate=0)}function hl(r,e,n,i){Ky(r.x,e.x,n.x,i?i.originX:void 0),Ky(r.y,e.y,n.y,i?i.originY:void 0)}function qy(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=o+e.min,r.max=r.min+Cn(e)}function GE(r,e,n,i){qy(r.x,e.x,n.x,i==null?void 0:i.x),qy(r.y,e.y,n.y,i==null?void 0:i.y)}function Qy(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=e.min-o,r.max=r.min+Cn(e)}function Xc(r,e,n,i){Qy(r.x,e.x,n.x,i==null?void 0:i.x),Qy(r.y,e.y,n.y,i==null?void 0:i.y)}function Zy(r,e,n,i,o){return r-=e,r=Yc(r,1/n,i),o!==void 0&&(r=Yc(r,1/o,i)),r}function KE(r,e=0,n=1,i=.5,o,l=r,u=r){if(fi.test(e)&&(e=parseFloat(e),e=qe(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=qe(l.min,l.max,i);r===l&&(c-=e),r.min=Zy(r.min,e,n,c,o),r.max=Zy(r.max,e,n,c,o)}function Jy(r,e,[n,i,o],l,u){KE(r,e[n],e[i],e[o],e.scale,l,u)}const qE=["x","scaleX","originX"],QE=["y","scaleY","originY"];function ev(r,e,n,i){Jy(r.x,e,qE,n?n.x:void 0,i?i.x:void 0),Jy(r.y,e,QE,n?n.y:void 0,i?i.y:void 0)}function tv(r){return r.translate===0&&r.scale===1}function nw(r){return tv(r.x)&&tv(r.y)}function nv(r,e){return r.min===e.min&&r.max===e.max}function ZE(r,e){return nv(r.x,e.x)&&nv(r.y,e.y)}function rv(r,e){return Math.round(r.min)===Math.round(e.min)&&Math.round(r.max)===Math.round(e.max)}function rw(r,e){return rv(r.x,e.x)&&rv(r.y,e.y)}function iv(r){return Cn(r.x)/Cn(r.y)}function sv(r,e){return r.translate===e.translate&&r.scale===e.scale&&r.originPoint===e.originPoint}function ii(r){return[r("x"),r("y")]}function JE(r,e,n){let i="";const o=r.x.translate/e.x,l=r.y.translate/e.y,u=(n==null?void 0:n.z)||0;if((o||l||u)&&(i=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),n){const{transformPerspective:p,rotate:m,pathRotation:v,rotateX:x,rotateY:w,skewX:b,skewY:S}=n;p&&(i=`perspective(${p}px) ${i}`),m&&(i+=`rotate(${m}deg) `),v&&(i+=`rotate(${v}deg) `),x&&(i+=`rotateX(${x}deg) `),w&&(i+=`rotateY(${w}deg) `),b&&(i+=`skewX(${b}deg) `),S&&(i+=`skewY(${S}deg) `)}const c=r.x.scale*e.x,d=r.y.scale*e.y;return(c!==1||d!==1)&&(i+=`scale(${c}, ${d})`),i||"none"}const eT=rm.length,ov=r=>typeof r=="string"?parseFloat(r):r,av=r=>typeof r=="number"||le.test(r);function tT(r,e,n,i,o,l){o?(r.opacity=qe(0,n.opacity??1,nT(i)),r.opacityExit=qe(e.opacity??1,0,rT(i))):l&&(r.opacity=qe(e.opacity??1,n.opacity??1,i));for(let u=0;u<eT;u++){const c=rm[u];let d=lv(e,c),p=lv(n,c);if(d===void 0&&p===void 0)continue;d||(d=0),p||(p=0),d===0||p===0||av(d)===av(p)?(r[c]=Math.max(qe(ov(d),ov(p),i),0),(fi.test(p)||fi.test(d))&&(r[c]+="%")):r[c]=p}(e.rotate||n.rotate)&&(r.rotate=qe(e.rotate||0,n.rotate||0,i))}function lv(r,e){return r[e]!==void 0?r[e]:r.borderRadius}const nT=iw(0,.5,Gx),rT=iw(.5,.95,Bn);function iw(r,e,n){return i=>i<r?0:i>e?1:n(Jo(r,e,i))}function iT(r,e,n){const i=Zt(r)?r:$r(r);return i.start(em("",i,e,n)),i.animation}function Pl(r,e,n,i={passive:!0}){return r.addEventListener(e,n,i),()=>r.removeEventListener(e,n,i)}const sT=(r,e)=>r.depth-e.depth;class oT{constructor(){this.children=[],this.isDirty=!1}add(e){zp(this.children,e),this.isDirty=!0}remove(e){Ic(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(sT),this.isDirty=!1,this.children.forEach(e)}}function aT(r,e){const n=Tn.now(),i=({timestamp:o})=>{const l=o-n;l>=e&&(Mr(i),r(l-e))};return We.setup(i,!0),()=>Mr(i)}function Cc(r){return Zt(r)?r.get():r}class lT{constructor(){this.members=[]}add(e){zp(this.members,e);for(let n=this.members.length-1;n>=0;n--){const i=this.members[n];if(i===e||i===this.lead||i===this.prevLead)continue;const o=i.instance;(!o||o.isConnected===!1)&&!i.snapshot&&(Ic(this.members,i),i.unmount())}e.scheduleRender()}remove(e){if(Ic(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){var n;for(let i=this.members.indexOf(e)-1;i>=0;i--){const o=this.members[i];if(o.isPresent!==!1&&((n=o.instance)==null?void 0:n.isConnected)!==!1)return this.promote(o),!0}return!1}promote(e,n){var o;const i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.updateSnapshot(),e.scheduleRender();const{layoutDependency:l}=i.options,{layoutDependency:u}=e.options;(l===void 0||l!==u)&&(e.resumeFrom=i,n&&(i.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),(o=e.root)!=null&&o.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var n,i,o,l,u;(i=(n=e.options).onExitComplete)==null||i.call(n),(u=(o=e.resumingFrom)==null?void 0:(l=o.options).onExitComplete)==null||u.call(l)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}const Pc={hasAnimatedSinceResize:!0,hasEverUpdated:!1},dh=["","X","Y","Z"],uT=1e3;let cT=0;function hh(r,e,n,i){const{latestValues:o}=e;o[r]&&(n[r]=o[r],e.setStaticValue(r,0),i&&(i[r]=0))}function sw(r){if(r.hasCheckedOptimisedAppear=!0,r.root===r)return;const{visualElement:e}=r.options;if(!e)return;const n=E1(e);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:o,layoutId:l}=r.options;window.MotionCancelOptimisedAnimation(n,"transform",We,!(o||l))}const{parent:i}=r;i&&!i.hasCheckedOptimisedAppear&&sw(i)}function ow({attachResizeListener:r,defaultParent:e,measureScroll:n,checkIsScrollRoot:i,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=cT++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(hT),this.nodes.forEach(xT),this.nodes.forEach(wT),this.nodes.forEach(pT)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new oT)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Op),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=sm(u)&&!fE(u),this.instance=u;const{layoutId:c,layout:d,visualElement:p}=this.options;if(p&&!p.current&&p.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||c)&&(this.isLayoutDirty=!0),r){let m,v=0;const x=()=>this.root.updateBlockedByResize=!1;We.read(()=>{v=window.innerWidth}),r(u,()=>{const w=window.innerWidth;w!==v&&(v=w,this.root.updateBlockedByResize=!0,m&&m(),m=aT(x,250),Pc.hasAnimatedSinceResize&&(Pc.hasAnimatedSinceResize=!1,this.nodes.forEach(fv)))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&p&&(c||d)&&this.addEventListener("didUpdate",({delta:m,hasLayoutChanged:v,hasRelativeLayoutChanged:x,layout:w})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const b=this.options.transition||p.getDefaultTransition()||ET,{onLayoutAnimationStart:S,onLayoutAnimationComplete:k}=p.getProps(),C=!this.targetLayout||!rw(this.targetLayout,w),M=!v&&x;if(this.options.layoutRoot||this.resumeFrom||M||v&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const j={...Jp(b,"layout"),onPlay:S,onComplete:k};(p.shouldReduceMotion||this.options.layoutRoot)&&(j.delay=0,j.type=!1),this.startAnimation(j),this.setAnimationOrigin(m,M,j.path)}else v||fv(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=w})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Mr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(_T),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&sw(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const v=this.path[m];v.shouldResetTransform=!0,(typeof v.latestValues.x=="string"||typeof v.latestValues.y=="string")&&(v.isLayoutDirty=!0),v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(gT),this.nodes.forEach(uv);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(cv);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(yT),this.nodes.forEach(vT),this.nodes.forEach(fT),this.nodes.forEach(dT)):this.nodes.forEach(cv),this.clearAllSnapshots();const c=Tn.now();Xt.delta=Gr(0,1e3/60,c-Xt.timestamp),Xt.timestamp=c,Xt.isProcessing=!0,ih.update.process(Xt),ih.preRender.process(Xt),ih.render.process(Xt),Xt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ta.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(mT),this.sharedNodes.forEach(ST)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,We.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){We.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Cn(this.snapshot.measuredBox.x)&&!Cn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=At()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c&&this.instance){const d=i(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!nw(this.projectionDelta),d=this.getTransformTemplate(),p=d?d(this.latestValues,""):void 0,m=p!==this.prevTransformTemplateValue;u&&this.instance&&(c||Os(this.latestValues)||m)&&(o(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),TT(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var p;const{visualElement:u}=this.options;if(!u)return At();const c=u.measureViewportBox();if(!(((p=this.scroll)==null?void 0:p.wasRoot)||this.path.some(CT))){const{scroll:m}=this.root;m&&(ai(c.x,m.offset.x),ai(c.y,m.offset.y))}return c}removeElementScroll(u){var d;const c=At();if(Wr(c,u),(d=this.scroll)!=null&&d.wasRoot)return c;for(let p=0;p<this.path.length;p++){const m=this.path[p],{scroll:v,options:x}=m;m!==this.root&&v&&x.layoutScroll&&(v.wasRoot&&Wr(c,u),ai(c.x,v.offset.x),ai(c.y,v.offset.y))}return c}applyTransform(u,c=!1,d){var m,v;const p=d||At();Wr(p,u);for(let x=0;x<this.path.length;x++){const w=this.path[x];!c&&w.options.layoutScroll&&w.scroll&&w!==w.root&&(ai(p.x,-w.scroll.offset.x),ai(p.y,-w.scroll.offset.y)),Os(w.latestValues)&&Tc(p,w.latestValues,(m=w.layout)==null?void 0:m.layoutBox)}return Os(this.latestValues)&&Tc(p,this.latestValues,(v=this.layout)==null?void 0:v.layoutBox),p}removeTransform(u){var d;const c=At();Wr(c,u);for(let p=0;p<this.path.length;p++){const m=this.path[p];if(!Os(m.latestValues))continue;let v;m.instance&&(op(m.latestValues)&&m.updateSnapshot(),v=At(),Wr(v,m.measurePageBox())),ev(c,m.latestValues,(d=m.snapshot)==null?void 0:d.layoutBox,v)}return Os(this.latestValues)&&ev(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Xt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var w;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==c;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(w=this.parent)!=null&&w.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:m,layoutId:v}=this.options;if(!this.layout||!(m||v))return;this.resolvedRelativeTargetAt=Xt.timestamp;const x=this.getClosestProjectingParent();x&&this.linkedParentVersion!==x.layoutVersion&&!x.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&x&&x.layout?this.createRelativeTarget(x,this.layout.layoutBox,x.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=At(),this.targetWithTransforms=At()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),GE(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Wr(this.target,this.layout.layoutBox),U1(this.target,this.targetDelta)):Wr(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&x&&!!x.resumingFrom==!!this.resumingFrom&&!x.options.layoutScroll&&x.target&&this.animationProgress!==1?this.createRelativeTarget(x,this.target,x.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||op(this.parent.latestValues)||H1(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,c,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=At(),this.relativeTargetOrigin=At(),Xc(this.relativeTargetOrigin,c,d,this.options.layoutAnchor||void 0),Wr(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var b;const u=this.getLead(),c=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(b=this.parent)!=null&&b.isProjectionDirty)&&(d=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Xt.timestamp&&(d=!1),d)return;const{layout:p,layoutId:m}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||m))return;Wr(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,x=this.treeScale.y;bE(this.layoutCorrected,this.treeScale,this.path,c),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=At());const{target:w}=u;if(!w){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Gy(this.prevProjectionDelta.x,this.projectionDelta.x),Gy(this.prevProjectionDelta.y,this.projectionDelta.y)),hl(this.projectionDelta,this.layoutCorrected,w,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==x||!sv(this.projectionDelta.x,this.prevProjectionDelta.x)||!sv(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",w))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)==null||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Bo(),this.projectionDelta=Bo(),this.projectionDeltaWithTransform=Bo()}setAnimationOrigin(u,c=!1,d){const p=this.snapshot,m=p?p.latestValues:{},v={...this.latestValues},x=Bo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const w=At(),b=p?p.source:void 0,S=this.layout?this.layout.source:void 0,k=b!==S,C=this.getStack(),M=!C||C.members.length<=1,j=!!(k&&!M&&this.options.crossfade===!0&&!this.path.some(kT));this.animationProgress=0;let P;const L=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=O=>{const R=O/1e3,I=L==null?void 0:L(R);I?(x.x.translate=I.x,x.x.scale=qe(u.x.scale,1,R),x.x.origin=u.x.origin,x.x.originPoint=u.x.originPoint,x.y.translate=I.y,x.y.scale=qe(u.y.scale,1,R),x.y.origin=u.y.origin,x.y.originPoint=u.y.originPoint):(dv(x.x,u.x,R),dv(x.y,u.y,R)),this.setTargetDelta(x),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Xc(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),bT(this.relativeTarget,this.relativeTargetOrigin,w,R),P&&ZE(this.relativeTarget,P)&&(this.isProjectionDirty=!1),P||(P=At()),Wr(P,this.relativeTarget)),k&&(this.animationValues=v,tT(v,m,this.latestValues,R,j,M)),I&&I.rotate!==void 0&&(this.animationValues||(this.animationValues=v),this.animationValues.pathRotation=I.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=R},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var c,d,p;this.notifyListeners("animationStart"),(c=this.currentAnimation)==null||c.stop(),(p=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||p.stop(),this.pendingAnimation&&(Mr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=We.update(()=>{Pc.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=$r(0)),this.motionValue.jump(0,!1),this.currentAnimation=iT(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),u.onUpdate&&u.onUpdate(m)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(uT),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:p,latestValues:m}=u;if(!(!c||!d||!p)){if(this!==u&&this.layout&&p&&aw(this.options.animationType,this.layout.layoutBox,p.layoutBox)){d=this.target||At();const v=Cn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+v;const x=Cn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+x}Wr(c,d),Tc(c,m),hl(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new lT),this.sharedNodes.get(u).add(c);const p=c.options.initialPromotionConfig;c.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())==null?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())==null?void 0:c.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const p=this.getStack();p&&p.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const p={};d.z&&hh("z",u,p,this.animationValues);for(let m=0;m<dh.length;m++)hh(`rotate${dh[m]}`,u,p,this.animationValues),hh(`skew${dh[m]}`,u,p,this.animationValues);u.render();for(const m in p)u.setStaticValue(m,p[m]),this.animationValues&&(this.animationValues[m]=p[m]);u.scheduleRender()}applyProjectionStyles(u,c){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=Cc(c==null?void 0:c.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=Cc(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!Os(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const m=p.animationValues||p.latestValues;this.applyTransformsToTarget();let v=JE(this.projectionDeltaWithTransform,this.treeScale,m);d&&(v=d(m,v)),u.transform=v;const{x,y:w}=this.projectionDelta;u.transformOrigin=`${x.origin*100}% ${w.origin*100}% 0`,p.animationValues?u.opacity=p===this?m.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:u.opacity=p===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const b in lp){if(m[b]===void 0)continue;const{correct:S,applyTo:k,isCSSVariable:C}=lp[b],M=v==="none"?m[b]:S(m[b],p);if(k){const j=k.length;for(let P=0;P<j;P++)u[k[P]]=M}else C?this.options.visualElement.renderState.vars[b]=M:u[b]=M}this.options.layoutId&&(u.pointerEvents=p===this?Cc(c==null?void 0:c.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)==null?void 0:c.stop()}),this.root.nodes.forEach(uv),this.root.sharedNodes.clear()}}}function fT(r){r.updateLayout()}function dT(r){var n;const e=((n=r.resumeFrom)==null?void 0:n.snapshot)||r.snapshot;if(r.isLead()&&r.layout&&e&&r.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:o}=r.layout,{animationType:l}=r.options,u=e.source!==r.layout.source;if(l==="size")ii(v=>{const x=u?e.measuredBox[v]:e.layoutBox[v],w=Cn(x);x.min=i[v].min,x.max=x.min+w});else if(l==="x"||l==="y"){const v=l==="x"?"y":"x";up(u?e.measuredBox[v]:e.layoutBox[v],i[v])}else aw(l,e.layoutBox,i)&&ii(v=>{const x=u?e.measuredBox[v]:e.layoutBox[v],w=Cn(i[v]);x.max=x.min+w,r.relativeTarget&&!r.currentAnimation&&(r.isProjectionDirty=!0,r.relativeTarget[v].max=r.relativeTarget[v].min+w)});const c=Bo();hl(c,i,e.layoutBox);const d=Bo();u?hl(d,r.applyTransform(o,!0),e.measuredBox):hl(d,i,e.layoutBox);const p=!nw(c);let m=!1;if(!r.resumeFrom){const v=r.getClosestProjectingParent();if(v&&!v.resumeFrom){const{snapshot:x,layout:w}=v;if(x&&w){const b=r.options.layoutAnchor||void 0,S=At();Xc(S,e.layoutBox,x.layoutBox,b);const k=At();Xc(k,i,w.layoutBox,b),rw(S,k)||(m=!0),v.options.layoutRoot&&(r.relativeTarget=k,r.relativeTargetOrigin=S,r.relativeParent=v)}}}r.notifyListeners("didUpdate",{layout:i,snapshot:e,delta:d,layoutDelta:c,hasLayoutChanged:p,hasRelativeLayoutChanged:m})}else if(r.isLead()){const{onExitComplete:i}=r.options;i&&i()}r.options.transition=void 0}function hT(r){r.parent&&(r.isProjecting()||(r.isProjectionDirty=r.parent.isProjectionDirty),r.isSharedProjectionDirty||(r.isSharedProjectionDirty=!!(r.isProjectionDirty||r.parent.isProjectionDirty||r.parent.isSharedProjectionDirty)),r.isTransformDirty||(r.isTransformDirty=r.parent.isTransformDirty))}function pT(r){r.isProjectionDirty=r.isSharedProjectionDirty=r.isTransformDirty=!1}function mT(r){r.clearSnapshot()}function uv(r){r.clearMeasurements()}function gT(r){r.isLayoutDirty=!0,r.updateLayout()}function cv(r){r.isLayoutDirty=!1}function yT(r){r.isAnimationBlocked&&r.layout&&!r.isLayoutDirty&&(r.snapshot=r.layout,r.isLayoutDirty=!0)}function vT(r){const{visualElement:e}=r.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),r.resetTransform()}function fv(r){r.finishAnimation(),r.targetDelta=r.relativeTarget=r.target=void 0,r.isProjectionDirty=!0}function xT(r){r.resolveTargetDelta()}function wT(r){r.calcProjection()}function _T(r){r.resetSkewAndRotation()}function ST(r){r.removeLeadSnapshot()}function dv(r,e,n){r.translate=qe(e.translate,0,n),r.scale=qe(e.scale,1,n),r.origin=e.origin,r.originPoint=e.originPoint}function hv(r,e,n,i){r.min=qe(e.min,n.min,i),r.max=qe(e.max,n.max,i)}function bT(r,e,n,i){hv(r.x,e.x,n.x,i),hv(r.y,e.y,n.y,i)}function kT(r){return r.animationValues&&r.animationValues.opacityExit!==void 0}const ET={duration:.45,ease:[.4,0,.1,1]},pv=r=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(r),mv=pv("applewebkit/")&&!pv("chrome/")?Math.round:Bn;function gv(r){r.min=mv(r.min),r.max=mv(r.max)}function TT(r){gv(r.x),gv(r.y)}function aw(r,e,n){return r==="position"||r==="preserve-aspect"&&!XE(iv(e),iv(n),.2)}function CT(r){var e;return r!==r.root&&((e=r.scroll)==null?void 0:e.wasRoot)}const PT=ow({attachResizeListener:(r,e)=>Pl(r,"resize",e),measureScroll:()=>{var r,e;return{x:document.documentElement.scrollLeft||((r=document.body)==null?void 0:r.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}},checkIsScrollRoot:()=>!0}),ph={current:void 0},lw=ow({measureScroll:r=>({x:r.scrollLeft,y:r.scrollTop}),defaultParent:()=>{if(!ph.current){const r=new PT({});r.mount(window),r.setOptions({layoutScroll:!0}),ph.current=r}return ph.current},resetTransform:(r,e)=>{r.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:r=>window.getComputedStyle(r).position==="fixed"}),na=K.createContext({transformPagePoint:r=>r,isStatic:!1,reducedMotion:"never"});function yv(r,e){if(typeof r=="function")return r(e);r!=null&&(r.current=e)}function MT(...r){return e=>{let n=!1;const i=r.map(o=>{const l=yv(o,e);return!n&&typeof l=="function"&&(n=!0),l});if(n)return()=>{for(let o=0;o<i.length;o++){const l=i[o];typeof l=="function"?l():yv(r[o],null)}}}}function jT(...r){return K.useCallback(MT(...r),r)}class FT extends K.Component{getSnapshotBeforeUpdate(e){const n=this.props.childRef.current;if(dl(n)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const i=n.offsetParent,o=dl(i)&&i.offsetWidth||0,l=dl(i)&&i.offsetHeight||0,u=getComputedStyle(n),c=this.props.sizeRef.current;c.height=parseFloat(u.height),c.width=parseFloat(u.width),c.top=n.offsetTop,c.left=n.offsetLeft,c.right=o-c.width-c.left,c.bottom=l-c.height-c.top,c.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function NT({children:r,isPresent:e,anchorX:n,anchorY:i,root:o,pop:l}){var x;const u=K.useId(),c=K.useRef(null),d=K.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:p}=K.useContext(na),m=l!==!1?((x=r.props)==null?void 0:x.ref)??(r==null?void 0:r.ref):void 0,v=jT(c,m);return K.useInsertionEffect(()=>{const{width:w,height:b,top:S,left:k,right:C,bottom:M,direction:j}=d.current;if(e||l===!1||!c.current||!w||!b)return;const P=j==="rtl",L=n==="left"?P?`right: ${C}`:`left: ${k}`:P?`left: ${k}`:`right: ${C}`,O=i==="bottom"?`bottom: ${M}`:`top: ${S}`;c.current.dataset.motionPopId=u;const R=document.createElement("style");p&&(R.nonce=p);const I=o??document.head;return I.appendChild(R),R.sheet&&R.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${w}px !important;
            height: ${b}px !important;
            ${L}px !important;
            ${O}px !important;
          }
        `),()=>{var W;(W=c.current)==null||W.removeAttribute("data-motion-pop-id"),I.contains(R)&&I.removeChild(R)}},[e]),y.jsx(FT,{isPresent:e,childRef:c,sizeRef:d,pop:l,children:l===!1?r:K.cloneElement(r,{ref:v})})}const DT=({children:r,initial:e,isPresent:n,onExitComplete:i,custom:o,presenceAffectsLayout:l,mode:u,anchorX:c,anchorY:d,root:p})=>{const m=ji(RT),v=K.useId(),x=K.useRef(n),w=K.useRef(i);Vl(()=>{x.current=n,w.current=i});let b=!0,S=K.useMemo(()=>(b=!1,{id:v,initial:e,isPresent:n,custom:o,onExitComplete:k=>{m.set(k,!0);for(const C of m.values())if(!C)return;i&&i()},register:k=>(m.set(k,!1),()=>{var C;m.delete(k),!x.current&&!m.size&&((C=w.current)==null||C.call(w))})}),[n,m,i]);return l&&b&&(S={...S}),K.useMemo(()=>{m.forEach((k,C)=>m.set(C,!1))},[n]),K.useEffect(()=>{!n&&!m.size&&i&&i()},[n]),r=y.jsx(NT,{pop:u==="popLayout",isPresent:n,anchorX:c,anchorY:d,root:p,children:r}),y.jsx(cf.Provider,{value:S,children:r})};function RT(){return new Map}function uw(r=!0){const e=K.useContext(cf);if(e===null)return[!0,null];const{isPresent:n,onExitComplete:i,register:o}=e,l=K.useId();K.useEffect(()=>{if(r)return o(l)},[r]);const u=K.useCallback(()=>r&&i&&i(l),[l,i,r]);return!n&&i?[!1,u]:[!0]}const Zu=r=>r.key||"";function vv(r){const e=[];return K.Children.forEach(r,n=>{K.isValidElement(n)&&e.push(n)}),e}const Ja=({children:r,custom:e,initial:n=!0,onExitComplete:i,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1,anchorX:c="left",anchorY:d="top",root:p})=>{const[m,v]=uw(u),x=K.useMemo(()=>vv(r),[r]),w=u&&!m?[]:x.map(Zu),b=K.useRef(!0),S=K.useRef(x),k=ji(()=>new Map),C=K.useRef(new Set),[M,j]=K.useState(x),[P,L]=K.useState(x);Vl(()=>{b.current=!1,S.current=x;for(let I=0;I<P.length;I++){const W=Zu(P[I]);w.includes(W)?(k.delete(W),C.current.delete(W)):k.get(W)!==!0&&k.set(W,!1)}},[P,w.length,w.join("-")]);const O=[];if(x!==M){let I=[...x];for(let W=0;W<P.length;W++){const z=P[W],J=Zu(z);w.includes(J)||(I.splice(W,0,z),O.push(z))}return l==="wait"&&O.length&&(I=O),L(vv(I)),j(x),null}const{forceRender:R}=K.useContext(Ap);return y.jsx(y.Fragment,{children:P.map(I=>{const W=Zu(I),z=u&&!m?!1:x===P||w.includes(W),J=()=>{if(C.current.has(W))return;if(k.has(W))C.current.add(W),k.set(W,!0);else return;let Y=!0;k.forEach(he=>{he||(Y=!1)}),Y&&(R==null||R(),L(S.current),u&&(v==null||v()),i&&i())};return y.jsx(DT,{isPresent:z,initial:!b.current||n?void 0:!1,custom:e,presenceAffectsLayout:o,mode:l,root:p,onExitComplete:z?void 0:J,anchorX:c,anchorY:d,children:I},W)})})},cw=K.createContext({strict:!1}),xv={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let wv=!1;function LT(){if(wv)return;const r={};for(const e in xv)r[e]={isEnabled:n=>xv[e].some(i=>!!n[i])};V1(r),wv=!0}function fw(){return LT(),xE()}function AT(r){const e=fw();for(const n in r)e[n]={...e[n],...r[n]};V1(e)}const zT=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Gc(r){return r.startsWith("while")||r.startsWith("drag")&&r!=="draggable"||r.startsWith("layout")||r.startsWith("onTap")||r.startsWith("onPan")||r.startsWith("onLayout")||zT.has(r)}let dw=r=>!Gc(r);function hw(r){typeof r=="function"&&(dw=e=>e.startsWith("on")?!Gc(e):r(e))}try{hw(require("@emotion/is-prop-valid").default)}catch{}function OT(r,e,n){const i={};for(const o in r)o==="values"&&typeof r.values=="object"||Zt(r[o])||(dw(o)||n===!0&&Gc(o)||!e&&!Gc(o)||r.draggable&&o.startsWith("onDrag"))&&(i[o]=r[o]);return i}function IT({children:r,isValidProp:e,...n}){e&&hw(e);const i=K.useContext(na);n={...i,...n},n.transition=Zp(n.transition,i.transition),n.isStatic=ji(()=>n.isStatic);const o=K.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations]);return y.jsx(na.Provider,{value:o,children:r})}const mf=K.createContext({});function VT(r,e){if(pf(r)){const{initial:n,animate:i}=r;return{initial:n===!1||Cl(n)?n:void 0,animate:Cl(i)?i:void 0}}return r.inherit!==!1?e:{}}function BT(r){const{initial:e,animate:n}=VT(r,K.useContext(mf));return K.useMemo(()=>({initial:e,animate:n}),[_v(e),_v(n)])}function _v(r){return Array.isArray(r)?r.join(" "):r}const cm=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function pw(r,e,n){for(const i in e)!Zt(e[i])&&!X1(i,n)&&(r[i]=e[i])}function WT({transformTemplate:r},e){return K.useMemo(()=>{const n=cm();return lm(n,e,r),Object.assign({},n.vars,n.style)},[e])}function HT(r,e){const n=r.style||{},i={};return pw(i,n,r),Object.assign(i,WT(r,e)),i}function UT(r,e){const n={},i=HT(r,e);return r.drag&&r.dragListener!==!1&&(n.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=r.drag===!0?"none":`pan-${r.drag==="x"?"y":"x"}`),r.tabIndex===void 0&&(r.onTap||r.onTapStart||r.whileTap)&&(n.tabIndex=0),n.style=i,n}const mw=()=>({...cm(),attrs:{}});function $T(r,e,n,i){const o=K.useMemo(()=>{const l=mw();return G1(l,e,q1(i),r.transformTemplate,r.style),{...l.attrs,style:{...l.style}}},[e]);if(r.style){const l={};pw(l,r.style,r),o.style={...l,...o.style}}return o}const YT=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function fm(r){return typeof r!="string"||r.includes("-")?!1:!!(YT.indexOf(r)>-1||/[A-Z]/u.test(r))}function XT(r,e,n,{latestValues:i},o,l=!1,u){const d=(u??fm(r)?$T:UT)(e,i,o,r),p=OT(e,typeof r=="string",l),m=r!==K.Fragment?{...p,...d,ref:n}:{},{children:v}=e,x=K.useMemo(()=>Zt(v)?v.get():v,[v]);return K.createElement(r,{...m,children:x})}function GT({scrapeMotionValuesFromProps:r,createRenderState:e},n,i,o){return{latestValues:KT(n,i,o,r),renderState:e()}}function KT(r,e,n,i){const o={},l=i(r,{});for(const x in l)o[x]=Cc(l[x]);let{initial:u,animate:c}=r;const d=pf(r),p=O1(r);e&&p&&!d&&r.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=n?n.initial===!1:!1;m=m||u===!1;const v=m?c:u;if(v&&typeof v!="boolean"&&!hf(v)){const x=Array.isArray(v)?v:[v];for(let w=0;w<x.length;w++){const b=tm(r,x[w]);if(b){const{transitionEnd:S,transition:k,...C}=b;for(const M in C){let j=C[M];if(Array.isArray(j)){const P=m?j.length-1:0;j=j[P]}j!==null&&(o[M]=j)}for(const M in S)o[M]=S[M]}}}return o}const gw=r=>(e,n)=>{const i=K.useContext(mf),o=K.useContext(cf),l=()=>GT(r,e,i,o);return n?l():ji(l)},qT=gw({scrapeMotionValuesFromProps:um,createRenderState:cm}),QT=gw({scrapeMotionValuesFromProps:Q1,createRenderState:mw}),ZT=Symbol.for("motionComponentSymbol");function JT(r,e,n){const i=K.useRef(n);K.useInsertionEffect(()=>{i.current=n});const o=K.useRef(null);return K.useCallback(l=>{var c;l&&((c=r.onMount)==null||c.call(r,l)),e&&(l?e.mount(l):e.unmount());const u=i.current;if(typeof u=="function")if(l){const d=u(l);typeof d=="function"&&(o.current=d)}else o.current?(o.current(),o.current=null):u(l);else u&&(u.current=l)},[e])}const yw=K.createContext({});function Ao(r){return r&&typeof r=="object"&&Object.prototype.hasOwnProperty.call(r,"current")}function eC(r,e,n,i,o,l){var j,P;const{visualElement:u}=K.useContext(mf),c=K.useContext(cw),d=K.useContext(cf),p=K.useContext(na),m=p.reducedMotion,v=p.skipAnimations,x=K.useRef(null),w=K.useRef(!1);i=i||c.renderer,!x.current&&i&&(x.current=i(r,{visualState:e,parent:u,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m,skipAnimations:v,isSVG:l}),w.current&&x.current&&(x.current.manuallyAnimateOnMount=!0));const b=x.current,S=K.useContext(yw);b&&!b.projection&&o&&(b.type==="html"||b.type==="svg")&&tC(x.current,n,o,S);const k=K.useRef(!1);K.useInsertionEffect(()=>{b&&k.current&&b.update(n,d)});const C=n[k1],M=K.useRef(!!C&&typeof window<"u"&&!((j=window.MotionHandoffIsComplete)!=null&&j.call(window,C))&&((P=window.MotionHasOptimisedAnimation)==null?void 0:P.call(window,C)));return Vl(()=>{w.current=!0,b&&(k.current=!0,window.MotionIsMounted=!0,b.updateFeatures(),b.scheduleRenderMicrotask(),M.current&&b.animationState&&b.animationState.animateChanges())}),K.useEffect(()=>{b&&(!M.current&&b.animationState&&b.animationState.animateChanges(),M.current&&(queueMicrotask(()=>{var L;(L=window.MotionHandoffMarkAsComplete)==null||L.call(window,C)}),M.current=!1),b.enteringChildren=void 0)}),b}function tC(r,e,n,i){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:p,layoutAnchor:m,layoutCrossfade:v}=e;r.projection=new n(r.latestValues,e["data-framer-portal-id"]?void 0:vw(r.parent)),r.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&Ao(c),visualElement:r,animationType:typeof l=="string"?l:"both",initialPromotionConfig:i,crossfade:v,layoutScroll:d,layoutRoot:p,layoutAnchor:m})}function vw(r){if(r)return r.options.allowProjection!==!1?r.projection:vw(r.parent)}function mh(r,{forwardMotionProps:e=!1,type:n}={},i,o){i&&AT(i);const l=n?n==="svg":fm(r),u=l?QT:qT;function c(p,m){let v;const x={...K.useContext(na),...p,layoutId:nC(p)},{isStatic:w}=x,b=BT(p),S=u(p,w);if(!w&&typeof window<"u"){rC();const k=iC(x);v=k.MeasureLayout,b.visualElement=eC(r,S,x,o,k.ProjectionNode,l)}return y.jsxs(mf.Provider,{value:b,children:[v&&b.visualElement?y.jsx(v,{visualElement:b.visualElement,...x}):null,XT(r,p,JT(S,b.visualElement,m),S,w,e,l)]})}c.displayName=`motion.${typeof r=="string"?r:`create(${r.displayName??r.name??""})`}`;const d=K.forwardRef(c);return d[ZT]=r,d}function nC({layoutId:r}){const e=K.useContext(Ap).id;return e&&r!==void 0?e+"-"+r:r}function rC(r,e){K.useContext(cw).strict}function iC(r){const e=fw(),{drag:n,layout:i}=e;if(!n&&!i)return{};const o={...n,...i};return{MeasureLayout:n!=null&&n.isEnabled(r)||i!=null&&i.isEnabled(r)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function sC(r,e){if(typeof Proxy>"u")return mh;const n=new Map,i=(l,u)=>mh(l,u,r,e),o=(l,u)=>i(l,u);return new Proxy(o,{get:(l,u)=>u==="create"?i:(n.has(u)||n.set(u,mh(u,void 0,r,e)),n.get(u))})}const oC=(r,e)=>e.isSVG??fm(r)?new AE(e):new jE(e,{allowProjection:r!==K.Fragment});class aC extends vs{constructor(e){super(e),e.animationState||(e.animationState=BE(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();hf(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:n}=this.node.prevProps||{};e!==n&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let lC=0;class uC extends vs{constructor(){super(...arguments),this.id=lC++,this.isExitComplete=!1}update(){var l;if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:n}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===i)return;if(e&&i===!1){if(this.isExitComplete){const{initial:u,custom:c}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=Gs(this.node,u,c);if(d){const{transition:p,transitionEnd:m,...v}=d;for(const x in v)(l=this.node.getValue(x))==null||l.jump(v[x])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const o=this.node.animationState.setActive("exit",!e);n&&!e&&o.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:e,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const cC={animation:{Feature:aC},exit:{Feature:uC}};function Ul(r){return{point:{x:r.pageX,y:r.pageY}}}const fC=r=>e=>im(e)&&r(e,Ul(e));function pl(r,e,n,i){return Pl(r,e,fC(n),i)}const xw=({current:r})=>r?r.ownerDocument.defaultView:null,Sv=(r,e)=>Math.abs(r-e);function dC(r,e){const n=Sv(r.x,e.x),i=Sv(r.y,e.y);return Math.sqrt(n**2+i**2)}const bv=new Set(["auto","scroll"]);class ww{constructor(e,n,{transformPagePoint:i,contextWindow:o=window,dragSnapToOrigin:l=!1,distanceThreshold:u=3,element:c}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=b=>{this.handleScroll(b.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Ju(this.lastRawMoveEventInfo,this.transformPagePoint));const b=gh(this.lastMoveEventInfo,this.history),S=this.startEvent!==null,k=dC(b.offset,{x:0,y:0})>=this.distanceThreshold;if(!S&&!k)return;const{point:C}=b,{timestamp:M}=Xt;this.history.push({...C,timestamp:M});const{onStart:j,onMove:P}=this.handlers;S||(j&&j(this.lastMoveEvent,b),this.startEvent=this.lastMoveEvent),P&&P(this.lastMoveEvent,b)},this.handlePointerMove=(b,S)=>{this.lastMoveEvent=b,this.lastRawMoveEventInfo=S,this.lastMoveEventInfo=Ju(S,this.transformPagePoint),We.update(this.updatePoint,!0)},this.handlePointerUp=(b,S)=>{this.end();const{onEnd:k,onSessionEnd:C,resumeAnimation:M}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&M&&M(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const j=gh(b.type==="pointercancel"?this.lastMoveEventInfo:Ju(S,this.transformPagePoint),this.history);this.startEvent&&k&&k(b,j),C&&C(b,j)},!im(e))return;this.dragSnapToOrigin=l,this.handlers=n,this.transformPagePoint=i,this.distanceThreshold=u,this.contextWindow=o||window;const d=Ul(e),p=Ju(d,this.transformPagePoint),{point:m}=p,{timestamp:v}=Xt;this.history=[{...m,timestamp:v}];const{onSessionStart:x}=n;x&&x(e,gh(p,this.history));const w={passive:!0,capture:!0};this.removeListeners=Bl(pl(this.contextWindow,"pointermove",this.handlePointerMove,w),pl(this.contextWindow,"pointerup",this.handlePointerUp,w),pl(this.contextWindow,"pointercancel",this.handlePointerUp,w)),c&&this.startScrollTracking(c)}startScrollTracking(e){let n=e.parentElement;for(;n;){const i=getComputedStyle(n);(bv.has(i.overflowX)||bv.has(i.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){const n=this.scrollPositions.get(e);if(!n)return;const i=e===window,o=i?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},l={x:o.x-n.x,y:o.y-n.y};l.x===0&&l.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=l.x,this.lastMoveEventInfo.point.y+=l.y):this.history.length>0&&(this.history[0].x-=l.x,this.history[0].y-=l.y),this.scrollPositions.set(e,o),We.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Mr(this.updatePoint)}}function Ju(r,e){return e?{point:e(r.point)}:r}function kv(r,e){return{x:r.x-e.x,y:r.y-e.y}}function gh({point:r},e){return{point:r,delta:kv(r,_w(e)),offset:kv(r,hC(e)),velocity:pC(e,.1)}}function hC(r){return r[0]}function _w(r){return r[r.length-1]}function pC(r,e){if(r.length<2)return{x:0,y:0};let n=r.length-1,i=null;const o=_w(r);for(;n>=0&&(i=r[n],!(o.timestamp-i.timestamp>lr(e)));)n--;if(!i)return{x:0,y:0};i===r[0]&&r.length>2&&o.timestamp-i.timestamp>lr(e)*2&&(i=r[1]);const l=kr(o.timestamp-i.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-i.x)/l,y:(o.y-i.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function mC(r,{min:e,max:n},i){return e!==void 0&&r<e?r=i?qe(e,r,i.min):Math.max(r,e):n!==void 0&&r>n&&(r=i?qe(n,r,i.max):Math.min(r,n)),r}function Ev(r,e,n){return{min:e!==void 0?r.min+e:void 0,max:n!==void 0?r.max+n-(r.max-r.min):void 0}}function gC(r,{top:e,left:n,bottom:i,right:o}){return{x:Ev(r.x,n,o),y:Ev(r.y,e,i)}}function Tv(r,e){let n=e.min-r.min,i=e.max-r.max;return e.max-e.min<r.max-r.min&&([n,i]=[i,n]),{min:n,max:i}}function yC(r,e){return{x:Tv(r.x,e.x),y:Tv(r.y,e.y)}}function vC(r,e){let n=.5;const i=Cn(r),o=Cn(e);return o>i?n=Jo(e.min,e.max-i,r.min):i>o&&(n=Jo(r.min,r.max-o,e.min)),Gr(0,1,n)}function xC(r,e){const n={};return e.min!==void 0&&(n.min=e.min-r.min),e.max!==void 0&&(n.max=e.max-r.min),n}const cp=.35;function wC(r=cp){return r===!1?r=0:r===!0&&(r=cp),{x:Cv(r,"left","right"),y:Cv(r,"top","bottom")}}function Cv(r,e,n){return{min:Pv(r,e),max:Pv(r,n)}}function Pv(r,e){return typeof r=="number"?r:r[e]||0}const _C=new WeakMap;class SC{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=At(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:n=!1,distanceThreshold:i}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const l=v=>{n&&this.snapToCursor(Ul(v).point),this.stopAnimation()},u=(v,x)=>{const{drag:w,dragPropagation:b,onDragStart:S}=this.getProps();if(w&&!b&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Gk(w),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=x,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ii(C=>{let M=this.getAxisMotionValue(C).get()||0;if(fi.test(M)){const{projection:j}=this.visualElement;if(j&&j.layout){const P=j.layout.layoutBox[C];P&&(M=Cn(P)*(parseFloat(M)/100))}}this.originPoint[C]=M}),S&&We.update(()=>S(v,x),!1,!0),Jh(this.visualElement,"transform");const{animationState:k}=this.visualElement;k&&k.setActive("whileDrag",!0)},c=(v,x)=>{this.latestPointerEvent=v,this.latestPanInfo=x;const{dragPropagation:w,dragDirectionLock:b,onDirectionLock:S,onDrag:k}=this.getProps();if(!w&&!this.openDragLock)return;const{offset:C}=x;if(b&&this.currentDirection===null){this.currentDirection=kC(C),this.currentDirection!==null&&S&&S(this.currentDirection);return}this.updateAxis("x",x.point,C),this.updateAxis("y",x.point,C),this.visualElement.render(),k&&We.update(()=>k(v,x),!1,!0)},d=(v,x)=>{this.latestPointerEvent=v,this.latestPanInfo=x,this.stop(v,x),this.latestPointerEvent=null,this.latestPanInfo=null},p=()=>{const{dragSnapToOrigin:v}=this.getProps();(v||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:m}=this.getProps();this.panSession=new ww(e,{onSessionStart:l,onStart:u,onMove:c,onSessionEnd:d,resumeAnimation:p},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:m,distanceThreshold:i,contextWindow:xw(this.visualElement),element:this.visualElement.current})}stop(e,n){const i=e||this.latestPointerEvent,o=n||this.latestPanInfo,l=this.isDragging;if(this.cancel(),!l||!o||!i)return;const{velocity:u}=o;this.startAnimation(u);const{onDragEnd:c}=this.getProps();c&&We.postRender(()=>c(i,o))}cancel(){this.isDragging=!1;const{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,n,i){const{drag:o}=this.getProps();if(!i||!ec(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(u=mC(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:e,dragElastic:n}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,o=this.constraints;e&&Ao(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&i?this.constraints=gC(i.layoutBox,e):this.constraints=!1,this.elastic=wC(n),o!==this.constraints&&!Ao(e)&&i&&this.constraints&&!this.hasMutatedConstraints&&ii(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=xC(i.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!e||!Ao(e))return!1;const i=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;o.root&&(o.root.scroll=void 0,o.root.updateScroll());const l=kE(i,o.root,this.visualElement.getTransformPagePoint());let u=yC(o.layout.layoutBox,l);if(n){const c=n(_E(u));this.hasMutatedConstraints=!!c,c&&(u=W1(c))}return u}startAnimation(e){const{drag:n,dragMomentum:i,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},p=ii(m=>{if(!ec(m,n,this.currentDirection))return;let v=d&&d[m]||{};(u===!0||u===m)&&(v={min:0,max:0});const x=o?200:1e6,w=o?40:1e7,b={type:"inertia",velocity:i?e[m]:0,bounceStiffness:x,bounceDamping:w,timeConstant:750,restDelta:1,restSpeed:10,...l,...v};return this.startAxisValueAnimation(m,b)});return Promise.all(p).then(c)}startAxisValueAnimation(e,n){const i=this.getAxisMotionValue(e);return Jh(this.visualElement,e),i.start(em(e,i,0,n,this.visualElement,!1))}stopAnimation(){ii(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){const n=`_drag${e.toUpperCase()}`,o=this.visualElement.getProps()[n];return o||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){ii(n=>{const{drag:i}=this.getProps();if(!ec(n,i,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(n);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[n],d=l.get()||0;l.set(e[n]-qe(u,c,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!Ao(n)||!i||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};ii(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=vC({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),ii(u=>{if(!ec(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:p}=this.constraints[u];c.set(qe(d,p,o[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;_C.set(this.visualElement,this);const e=this.visualElement.current,n=pl(e,"pointerdown",p=>{const{drag:m,dragListener:v=!0}=this.getProps(),x=p.target,w=x!==e&&eE(x);m&&v&&!w&&this.start(p)});let i;const o=()=>{const{dragConstraints:p}=this.getProps();Ao(p)&&p.current&&(this.constraints=this.resolveRefConstraints(),i||(i=bC(e,p.current,()=>this.scalePositionWithinConstraints())))},{projection:l}=this.visualElement,u=l.addEventListener("measure",o);l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),We.read(o);const c=Pl(window,"resize",()=>this.scalePositionWithinConstraints()),d=l.addEventListener("didUpdate",(({delta:p,hasLayoutChanged:m})=>{this.isDragging&&m&&(ii(v=>{const x=this.getAxisMotionValue(v);x&&(this.originPoint[v]+=p[v].translate,x.set(x.get()+p[v].translate))}),this.visualElement.render())}));return()=>{c(),n(),u(),d&&d(),i&&i()}}getProps(){const e=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=cp,dragMomentum:c=!0}=e;return{...e,drag:n,dragDirectionLock:i,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function Mv(r){let e=!0;return()=>{if(e){e=!1;return}r()}}function bC(r,e,n){const i=ip(r,Mv(n)),o=ip(e,Mv(n));return()=>{i(),o()}}function ec(r,e,n){return(e===!0||e===r)&&(n===null||n===r)}function kC(r,e=10){let n=null;return Math.abs(r.y)>e?n="y":Math.abs(r.x)>e&&(n="x"),n}class EC extends vs{constructor(e){super(e),this.removeGroupControls=Bn,this.removeListeners=Bn,this.controls=new SC(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Bn}update(){const{dragControls:e}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};e!==n&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const yh=r=>(e,n)=>{r&&We.update(()=>r(e,n),!1,!0)};class TC extends vs{constructor(){super(...arguments),this.removePointerDownListener=Bn}onPointerDown(e){this.session=new ww(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:xw(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:n,onPan:i,onPanEnd:o}=this.node.getProps();return{onSessionStart:yh(e),onStart:yh(n),onMove:yh(i),onEnd:(l,u)=>{delete this.session,o&&We.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=pl(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let vh=!1;class CC extends K.Component{componentDidMount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i,layoutId:o}=this.props,{projection:l}=e;l&&(n.group&&n.group.add(l),i&&i.register&&o&&i.register(l),vh&&l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Pc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:n,visualElement:i,drag:o,isPresent:l}=this.props,{projection:u}=i;return u&&(u.isPresent=l,e.layoutDependency!==n&&u.setOptions({...u.options,layoutDependency:n}),vh=!0,o||e.layoutDependency!==n||n===void 0||e.isPresent!==l?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||We.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:e,layoutAnchor:n}=this.props,{projection:i}=e;i&&(i.options.layoutAnchor=n,i.root.didUpdate(),ta.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:o}=e;vh=!0,o&&(o.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(o),i&&i.deregister&&i.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function Sw(r){const[e,n]=uw(),i=K.useContext(Ap);return y.jsx(CC,{...r,layoutGroup:i,switchLayoutGroup:K.useContext(yw),isPresent:e,safeToRemove:n})}const PC={pan:{Feature:TC},drag:{Feature:EC,ProjectionNode:lw,MeasureLayout:Sw}};function jv(r,e,n){const{props:i}=r;r.animationState&&i.whileHover&&r.animationState.setActive("whileHover",n==="Start");const o="onHover"+n,l=i[o];l&&We.postRender(()=>l(e,Ul(e)))}class MC extends vs{mount(){const{current:e}=this.node;e&&(this.unmount=qk(e,(n,i)=>(jv(this.node,i,"Start"),o=>jv(this.node,o,"End"))))}unmount(){}}class jC extends vs{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Bl(Pl(this.node.current,"focus",()=>this.onFocus()),Pl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Fv(r,e,n){const{props:i}=r;if(r.current instanceof HTMLButtonElement&&r.current.disabled)return;r.animationState&&i.whileTap&&r.animationState.setActive("whileTap",n==="Start");const o="onTap"+(n==="End"?"":n),l=i[o];l&&We.postRender(()=>l(e,Ul(e)))}class FC extends vs{mount(){const{current:e}=this.node;if(!e)return;const{globalTapTarget:n,propagate:i}=this.node.props;this.unmount=nE(e,(o,l)=>(Fv(this.node,l,"Start"),(u,{success:c})=>Fv(this.node,u,c?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:(i==null?void 0:i.tap)===!1})}unmount(){}}const fp=new WeakMap,xh=new WeakMap,NC=r=>{const e=fp.get(r.target);e&&e(r)},DC=r=>{r.forEach(NC)};function RC({root:r,...e}){const n=r||document;xh.has(n)||xh.set(n,{});const i=xh.get(n),o=JSON.stringify(e);return i[o]||(i[o]=new IntersectionObserver(DC,{root:r,...e})),i[o]}function LC(r,e,n){const i=RC(e);return fp.set(r,n),i.observe(r),()=>{fp.delete(r),i.unobserve(r)}}const AC={some:0,all:1};class zC extends vs{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:e={}}=this.node.getProps(),{root:n,margin:i,amount:o="some",once:l}=e,u={root:n?n.current:void 0,rootMargin:i,threshold:typeof o=="number"?o:AC[o]},c=p=>{const{isIntersecting:m}=p;if(this.isInView===m||(this.isInView=m,l&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:v,onViewportLeave:x}=this.node.getProps(),w=m?v:x;w&&w(p)};this.stopObserver=LC(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:n}=this.node;["amount","margin","root"].some(OC(e,n))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}}function OC({viewport:r={}},{viewport:e={}}={}){return n=>r[n]!==e[n]}const IC={inView:{Feature:zC},tap:{Feature:FC},focus:{Feature:jC},hover:{Feature:MC}},VC={layout:{ProjectionNode:lw,MeasureLayout:Sw}},BC={...cC,...IC,...PC,...VC},vt=sC(BC,oC);function WC(r,e,n){K.useInsertionEffect(()=>r.on(e,n),[r,e,n])}function Kc(r){return typeof window>"u"?!1:r?p1():Qp()}const HC=50,Nv=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),UC=()=>({time:0,x:Nv(),y:Nv()}),$C={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Dv(r,e,n,i){const o=n[e],{length:l,position:u}=$C[e],c=o.current,d=n.time;o.current=Math.abs(r[`scroll${u}`]),o.scrollLength=r[`scroll${l}`]-r[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=Jo(0,o.scrollLength,o.current);const p=i-d;o.velocity=p>HC?0:Ip(o.current-c,p)}function YC(r,e,n){Dv(r,"x",e,n),Dv(r,"y",e,n),e.time=n}function XC(r,e){const n={x:0,y:0};let i=r;for(;i&&i!==e;)if(dl(i))n.x+=i.offsetLeft,n.y+=i.offsetTop,i=i.offsetParent;else if(i.tagName==="svg"){const o=i.getBoundingClientRect();i=i.parentElement;const l=i.getBoundingClientRect();n.x+=o.left-l.left,n.y+=o.top-l.top}else if(i instanceof SVGGraphicsElement){const{x:o,y:l}=i.getBBox();n.x+=o,n.y+=l;let u=null,c=i.parentNode;for(;!u;)c.tagName==="svg"&&(u=c),c=i.parentNode;i=u}else break;return n}const dp={start:0,center:.5,end:1};function Rv(r,e,n=0){let i=0;if(r in dp&&(r=dp[r]),typeof r=="string"){const o=parseFloat(r);r.endsWith("px")?i=o:r.endsWith("%")?r=o/100:r.endsWith("vw")?i=o/100*document.documentElement.clientWidth:r.endsWith("vh")?i=o/100*document.documentElement.clientHeight:r=o}return typeof r=="number"&&(i=e*r),n+i}const GC=[0,0];function KC(r,e,n,i){let o=Array.isArray(r)?r:GC,l=0,u=0;return typeof r=="number"?o=[r,r]:typeof r=="string"&&(r=r.trim(),r.includes(" ")?o=r.split(" "):o=[r,dp[r]?r:"0"]),l=Rv(o[0],n,i),u=Rv(o[1],e),l-u}const el={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},qC={x:0,y:0};function QC(r){return"getBBox"in r&&r.tagName!=="svg"?r.getBBox():{width:r.clientWidth,height:r.clientHeight}}function ZC(r,e,n){const{offset:i=el.All}=n,{target:o=r,axis:l="y"}=n,u=l==="y"?"height":"width",c=o!==r?XC(o,r):qC,d=o===r?{width:r.scrollWidth,height:r.scrollHeight}:QC(o),p={width:r.clientWidth,height:r.clientHeight};e[l].offset.length=0;let m=!e[l].interpolate;const v=i.length;for(let x=0;x<v;x++){const w=KC(i[x],p[u],d[u],c[l]);!m&&w!==e[l].interpolatorOffsets[x]&&(m=!0),e[l].offset[x]=w}m&&(e[l].interpolate=Xp(e[l].offset,u1(i),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=Gr(0,1,e[l].interpolate(e[l].current))}function JC(r,e=r,n){if(n.x.targetOffset=0,n.y.targetOffset=0,e!==r){let i=e;for(;i&&i!==r;)n.x.targetOffset+=i.offsetLeft,n.y.targetOffset+=i.offsetTop,i=i.offsetParent}n.x.targetLength=e===r?e.scrollWidth:e.clientWidth,n.y.targetLength=e===r?e.scrollHeight:e.clientHeight,n.x.containerLength=r.clientWidth,n.y.containerLength=r.clientHeight}function eP(r,e,n,i={}){return{measure:o=>{JC(r,i.target,n),YC(r,n,o),(i.offset||i.target)&&ZC(r,n,i)},notify:()=>e(n)}}const Fo=new WeakMap,Lv=new WeakMap,wh=new WeakMap,Av=new WeakMap,tc=new WeakMap,zv=r=>r===document.scrollingElement?window:r;function bw(r,{container:e=document.scrollingElement,trackContentSize:n=!1,...i}={}){if(!e)return Bn;let o=wh.get(e);o||(o=new Set,wh.set(e,o));const l=UC(),u=eP(e,r,l,i);if(o.add(u),!Fo.has(e)){const d=()=>{for(const x of o)x.measure(Xt.timestamp);We.preUpdate(p)},p=()=>{for(const x of o)x.notify()},m=()=>We.read(d);Fo.set(e,m);const v=zv(e);window.addEventListener("resize",m),e!==document.documentElement&&Lv.set(e,ip(e,m)),v.addEventListener("scroll",m),m()}if(n&&!tc.has(e)){const d=Fo.get(e),p={width:e.scrollWidth,height:e.scrollHeight};Av.set(e,p);const m=()=>{const x=e.scrollWidth,w=e.scrollHeight;(p.width!==x||p.height!==w)&&(d(),p.width=x,p.height=w)},v=We.read(m,!0);tc.set(e,v)}const c=Fo.get(e);return We.read(c,!1,!0),()=>{var v;Mr(c);const d=wh.get(e);if(!d||(d.delete(u),d.size))return;const p=Fo.get(e);Fo.delete(e),p&&(zv(e).removeEventListener("scroll",p),(v=Lv.get(e))==null||v(),window.removeEventListener("resize",p));const m=tc.get(e);m&&(Mr(m),tc.delete(e)),Av.delete(e)}}const tP=[[el.Enter,"entry"],[el.Exit,"exit"],[el.Any,"cover"],[el.All,"contain"]],Ov={start:0,end:1};function nP(r){const e=r.trim().split(/\s+/);if(e.length!==2)return;const n=Ov[e[0]],i=Ov[e[1]];if(!(n===void 0||i===void 0))return[n,i]}function rP(r){if(r.length!==2)return;const e=[];for(const n of r)if(Array.isArray(n))e.push(n);else if(typeof n=="string"){const i=nP(n);if(!i)return;e.push(i)}else return;return e}function iP(r,e){const n=rP(r);if(!n)return!1;for(let i=0;i<2;i++){const o=n[i],l=e[i];if(o[0]!==l[0]||o[1]!==l[1])return!1}return!0}function dm(r){if(!r)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[e,n]of tP)if(iP(r,e))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}const Iv=new Map;function Vv(r){const e={value:0},n=bw(i=>{e.value=i[r.axis].progress*100},r);return{currentTime:e,cancel:n}}function kw({source:r,container:e,...n}){const{axis:i}=n;r&&(e=r);let o=Iv.get(e);o||(o=new Map,Iv.set(e,o));const l=n.target??"self";let u=o.get(l);u||(u={},o.set(l,u));const c=i+(n.offset??[]).join(",");return u[c]||(n.target&&Kc(n.target)?dm(n.offset)?u[c]=new ViewTimeline({subject:n.target,axis:i}):u[c]=Vv({container:e,...n}):Kc()?u[c]=new ScrollTimeline({source:e,axis:i}):u[c]=Vv({container:e,...n})),u[c]}function sP(r,e){const n=kw(e),i=e.target?dm(e.offset):void 0,o=e.target?Kc(e.target)&&!!i:Kc();return r.attachTimeline({timeline:o?n:void 0,...i&&o&&{rangeStart:i.rangeStart,rangeEnd:i.rangeEnd},observe:l=>(l.pause(),z1(u=>{l.time=l.iterationDuration*u},n))})}function oP(r){return r&&(r.target||r.offset)}function aP(r){return r.length===2}function lP(r,e){return aP(r)||oP(e)?bw(n=>{r(n[e.axis].progress,n)},e):z1(r,kw(e))}function Ew(r,{axis:e="y",container:n=document.scrollingElement,...i}={}){if(!n)return Bn;const o={axis:e,container:n,...i};return typeof r=="function"?lP(r,o):sP(r,o)}const uP=()=>({scrollX:$r(0),scrollY:$r(0),scrollXProgress:$r(0),scrollYProgress:$r(0)}),Wo=r=>r?!r.current:!1;function Bv(r,e,n,i){return{factory:o=>{let l;const u=()=>{if(Wo(n)||Wo(i)){ta.read(u);return}l=Ew(o,{...e,axis:r,container:(n==null?void 0:n.current)||void 0,target:(i==null?void 0:i.current)||void 0})};return ta.read(u),()=>{N1(u),l==null||l()}},times:[0,1],keyframes:[0,1],ease:o=>o,duration:1}}function cP(r,e){return typeof window>"u"?!1:r?p1()&&!!dm(e):Qp()}function fP({container:r,target:e,...n}={}){const i=ji(uP);cP(e,n.offset)&&(i.scrollXProgress.accelerate=Bv("x",n,r,e),i.scrollYProgress.accelerate=Bv("y",n,r,e));const o=K.useRef(null),l=K.useRef(!1),u=K.useCallback(()=>(o.current=Ew((c,{x:d,y:p})=>{i.scrollX.set(d.current),i.scrollXProgress.set(d.progress),i.scrollY.set(p.current),i.scrollYProgress.set(p.progress)},{...n,container:(r==null?void 0:r.current)||void 0,target:(e==null?void 0:e.current)||void 0}),()=>{var c;(c=o.current)==null||c.call(o)}),[r,e,JSON.stringify(n.offset)]);return Vl(()=>{if(l.current=!1,Wo(r)||Wo(e)){l.current=!0;return}else return u()},[u]),K.useEffect(()=>{if(!l.current)return;let c;const d=()=>{const p=Wo(r),m=Wo(e);!p&&!m&&(c=u())};return ta.read(d),()=>{N1(d),c==null||c()}},[u]),i}function dP(r){const e=ji(()=>$r(r)),{isStatic:n}=K.useContext(na);if(n){const[,i]=K.useState(r);K.useEffect(()=>e.on("change",i),[])}return e}function Tw(r,e){const n=dP(e()),i=()=>n.set(e());return i(),Vl(()=>{const o=()=>We.preRender(i,!1,!0),l=r.map(u=>u.on("change",o));return()=>{l.forEach(u=>u()),Mr(i)}}),n}function hP(r){fl.current=[],r();const e=Tw(fl.current,r);return fl.current=void 0,e}function Is(r,e,n,i){if(typeof r=="function")return hP(r);if(n!==void 0&&!Array.isArray(n)&&typeof e!="function")return pP(r,e,n,i);const u=typeof e=="function"?e:dE(e,n,i),c=Array.isArray(r)?Wv(r,u):Wv([r],([p])=>u(p)),d=Array.isArray(r)?void 0:r.accelerate;return d&&!d.isTransformed&&typeof e!="function"&&Array.isArray(n)&&(i==null?void 0:i.clamp)!==!1&&(c.accelerate={...d,times:e,keyframes:n,isTransformed:!0,...i!=null&&i.ease?{ease:i.ease}:{}}),c}function Wv(r,e){const n=ji(()=>[]);return Tw(r,()=>{n.length=0;const i=r.length;for(let o=0;o<i;o++)n[o]=r[o].get();return e(n)})}function pP(r,e,n,i){const o=ji(()=>Object.keys(n)),l=ji(()=>({}));for(const u of o)l[u]=Is(r,e,n[u],i);return l}const Hv=({text:r,delayOffset:e=0})=>y.jsx("span",{children:r.split(" ").map((n,i,o)=>y.jsxs(Oc.Fragment,{children:[y.jsx("span",{className:"char-reveal",style:{animationDelay:`${e+i*.04}s`,display:"inline-block"},children:n}),i<o.length-1?" ":""]},i))}),nc=({text:r,delayOffset:e=0,color:n})=>{const i=r.split(" ");let o=0;return y.jsx("span",{style:{color:n},children:i.map((l,u)=>{const c=y.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.015;return o++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<i.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<i.length-1&&o++,c})})},_h=()=>y.jsx(y.Fragment,{children:mP.map(r=>y.jsxs("div",{className:"plumber-partner-logo",children:[y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:r.shape}),y.jsx("span",{className:"plumber-partner-text",style:{color:r.color},children:r.text})]},r.text))}),mP=[{text:"Master Plumber & Gas Fitter",color:"#0F2A57",shape:y.jsxs(y.Fragment,{children:[y.jsx("rect",{x:"2",y:"6",width:"10",height:"12",fill:"#D3262E"}),y.jsx("path",{d:"M12 6L22 12L12 18V6Z",fill:"#2E6FD6"})]})},{text:"MD Licence 70428",color:"#0F2A57",shape:y.jsx("path",{d:"M2 12L12 2L22 12L12 22L2 12Z",fill:"#2E6FD6"})},{text:"Calvert County 01415",color:"#550001",shape:y.jsx("polygon",{points:"12,2 22,20 2,20",fill:"#D3262E"})},{text:"96% Recommend On Facebook",color:"#0F2A57",shape:y.jsxs(y.Fragment,{children:[y.jsx("circle",{cx:"12",cy:"12",r:"8",fill:"#2E6FD6"}),y.jsx("circle",{cx:"16",cy:"12",r:"8",fill:"#D3262E",fillOpacity:"0.8"})]})},{text:"Serving All Of Southern Maryland",color:"#550001",shape:y.jsxs(y.Fragment,{children:[y.jsx("rect",{x:"2",y:"6",width:"10",height:"12",fill:"#2E6FD6"}),y.jsx("path",{d:"M12 6L22 12L12 18V6Z",fill:"#D3262E"})]})}],Cw=[{label:"Home",href:"#/"},{label:"Services",href:"#/services"},{label:"About Us",href:"#/about"},{label:"Reviews",href:"#/reviews"},{label:"Contact",href:"#/contact"}],Er="tel:+12404343871",Yr="(240) 434-3871",gP=({route:r,page:e})=>{const[n,i]=Oc.useState(!1);return Oc.useEffect(()=>{i(!1)},[r]),y.jsxs("header",{className:`plumber-header-section ${e?"is-page":""}`,children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');

        .plumber-header-section {
          position: relative;
          width: 100%;
          height: 100vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          background: #FEFEFF;
        }
        
        .plumber-header-video {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: cover;
          z-index: 0;
        }
        
        .plumber-header-content {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .plumber-nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30px 80px;
          width: 100%;
        }

        .plumber-nav-links {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 8px 18px 8px 10px;
          background: #FEFEFF;
          border-radius: 14px;
        }

        .plumber-nav-items-container {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-left: 20px;
        }

        .mobile-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 5px;
        }

        .plumber-book-btn.desktop-only {
          display: flex;
        }

        .plumber-book-btn.mobile-only {
          display: none;
        }

        .plumber-logo-icon {
          height: 32px;
          width: auto;
          display: block;
          object-fit: contain;
        }

        .plumber-nav-item {
          position: relative;
          overflow: hidden;
          display: inline-block;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: transparent;
          text-decoration: none;
          cursor: pointer;
        }
        
        .plumber-nav-item::before,
        .plumber-nav-item::after {
          content: attr(data-text);
          position: absolute;
          left: 0;
          top: 0;
          color: #312C2D;
          transition: transform 0.3s cubic-bezier(0.76, 0, 0.24, 1);
        }

        .plumber-nav-item::after {
          top: 100%;
        }

        .plumber-nav-item:hover::before,
        .plumber-nav-item:hover::after {
          transform: translateY(-100%);
        }

        .plumber-book-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #FEFEFF;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          outline: none;
          transition: transform 0.2s;
          min-height: 49px;
        }
        
        .plumber-book-btn:hover {
          transform: scale(1.02);
        }

        .plumber-book-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #D3262E;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .plumber-book-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }
        
        .plumber-book-text {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #312C2D;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .plumber-book-btn:hover .plumber-book-icon {
          width: calc(100% - 10px);
        }
        
        .plumber-book-btn:hover .plumber-book-icon svg {
          left: calc(100% - 27.5px);
        }

        .plumber-book-btn:hover .plumber-book-text {
          color: #FEFEFF;
          transform: translateX(-39px);
        }

        .plumber-hero-body {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 50px 80px 40px 80px;
          gap: 80px;
          flex: 1;
        }

        .plumber-hero-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          text-align: left;
          gap: 9px;
        }

        @keyframes plumber-reveal-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .char-reveal {
          opacity: 0;
          display: inline-block;
          animation: plumber-reveal-up 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        .plumber-hero-title {
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 64px;
          line-height: 70px;
          color: #74716E;
          margin: 0;
        }

        .plumber-hero-subtitle {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 20px;
          line-height: 30px;
          color: #373736;
          margin: 0;
          max-width: 537px;
        }

        .plumber-view-services-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #010000;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          outline: none;
          transition: transform 0.2s;
          align-self: flex-start;
          min-height: 49px;
        }
        
        .plumber-view-services-btn:hover {
          transform: scale(1.02);
        }

        .plumber-view-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #FEFEFF;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .plumber-view-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }

        .plumber-view-text {
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .plumber-view-services-btn:hover .plumber-view-icon {
          width: calc(100% - 10px);
        }

        .plumber-view-services-btn:hover .plumber-view-icon svg {
          left: calc(100% - 27.5px);
        }

        .plumber-view-services-btn:hover .plumber-view-text {
          color: #010000;
          transform: translateX(-39px);
        }

        .plumber-partners-container {
          position: relative;
          margin-top: auto;
          overflow: hidden;
          width: fit-content;
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }

        .plumber-partners-container:hover .plumber-partners-track {
          animation-play-state: paused;
        }

        .plumber-partners-sizer {
          display: flex;
          gap: 15px;
          visibility: hidden;
          pointer-events: none;
        }

        .plumber-partners-track {
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          display: flex;
          width: max-content;
          animation: slide-infinite 10s linear infinite;
        }

        .plumber-partners-group {
          display: flex;
          gap: 15px;
          padding-right: 15px;
        }

        @keyframes slide-infinite {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .plumber-partner-logo {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          padding: 14px 16px;
          gap: 6px;
          height: 48px;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(4.05px);
          border-radius: 10px;
        }

        .plumber-partner-text {
          font-family: 'Inter';
          font-weight: 700;
          font-size: 16px;
          letter-spacing: -0.5px;
        }

        @media (max-width: 1024px) {
          .plumber-nav {
            padding: 20px 40px;
          }
          .plumber-hero-body {
            padding: 40px 40px 30px 40px;
          }
          .plumber-hero-title {
            font-size: 56px;
            line-height: 64px;
          }
        }
        
        @media (max-width: 768px) {
          .plumber-header-section {
            height: auto;
            min-height: 100vh;
          }
          .plumber-nav {
            padding: 20px;
            position: relative;
          }
          .plumber-nav-links {
            width: 100%;
            justify-content: space-between;
            padding: 10px 20px;
          }
          .plumber-nav-items-container {
            display: none;
            margin-left: 0;
          }
          .plumber-nav-items-container.open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 80px;
            left: 20px;
            right: 20px;
            background: #FEFEFF;
            padding: 20px;
            border-radius: 14px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            z-index: 100;
            gap: 15px;
            align-items: center;
          }
          .mobile-hamburger {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .plumber-book-btn.desktop-only {
            display: none;
          }
          .plumber-book-btn.mobile-only {
            display: flex;
            width: 100%;
            justify-content: center;
            margin-top: 10px;
          }
          .plumber-nav-item {
            font-size: 16px;
          }
          .plumber-hero-body {
            padding: 20px 20px 40px 20px;
            gap: 40px;
            align-items: center;
            text-align: center;
          }
          .plumber-hero-text {
            align-items: center;
            text-align: center;
          }
          .plumber-hero-title {
            font-size: 42px;
            line-height: 50px;
          }
          .plumber-hero-subtitle {
            font-size: 16px;
            line-height: 26px;
          }
          .plumber-view-services-btn {
            align-self: center;
          }
          .plumber-partners-container {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .plumber-nav {
            padding: 15px 10px;
          }
          .plumber-hero-title {
            font-size: 34px;
            line-height: 42px;
          }
          .plumber-hero-subtitle {
            font-size: 15px;
            line-height: 24px;
          }
          .plumber-nav-links {
            gap: 10px;
          }
          .plumber-nav-item {
            font-size: 13px;
          }
          .plumber-book-btn {
            width: 100%;
            justify-content: center;
          }
          .plumber-view-services-btn {
            width: 100%;
            justify-content: center;
          }
        }
        .plumber-header-section.is-page { height: 78vh; min-height: 620px; }
        .plumber-header-overlay {
          position: absolute; inset: 0; z-index: 0; pointer-events: none;
          background: linear-gradient(90deg, rgba(254,254,255,0.85) 0%, rgba(254,254,255,0.6) 30%, rgba(254,254,255,0) 55%);
        }
        .plumber-header-section.is-page .plumber-header-overlay {
          background: linear-gradient(90deg, rgba(254,254,255,0.93) 0%, rgba(254,254,255,0.86) 34%, rgba(254,254,255,0.5) 50%, rgba(254,254,255,0) 64%);
        }
        @media (max-width: 899px) {
          .plumber-header-overlay {
            background: linear-gradient(180deg, rgba(254,254,255,0.92) 0%, rgba(254,254,255,0.85) 30%, rgba(254,254,255,0) 50%) !important;
          }
          .plumber-header-section .plumber-header-video {
            top: auto; bottom: 0; height: calc(100% - 480px);
            -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 16%); mask-image: linear-gradient(180deg, transparent 0%, #000 16%);
          }
          .plumber-header-section:not(.is-page) .plumber-header-video { object-position: 60% 70% !important; }
          .plumber-header-section .plumber-hero-body { gap: 28px; }
          .plumber-header-section, .plumber-header-section.is-page { min-height: max(100svh, 820px) !important; }
        }
        .plumber-wordmark {
          font-family: 'Hubot Sans'; font-weight: 800; font-style: italic; font-size: 24px; line-height: 32px;
          letter-spacing: -0.5px; text-decoration: none; text-transform: uppercase; display: inline-flex; min-height: 44px; align-items: center;
        }
        .plumber-nav-item { padding: 9px 0; line-height: 26px; }
        .plumber-nav-item::before, .plumber-nav-item::after { top: 9px; }
        .plumber-nav-item::after { top: calc(100% + 9px); }
        .plumber-nav-item.is-active::before, .plumber-nav-item.is-active::after { color: #D3262E; }
        .plumber-nav-item.is-active { box-shadow: inset 0 -2px 0 #D3262E; }
        a.plumber-book-btn, a.plumber-view-services-btn { text-decoration: none; }
        .plumber-page-kicker {
          font-family: 'Inter'; font-weight: 500; font-size: 16px; line-height: 26px; color: #D3262E; text-transform: capitalize;
        }
        .mobile-call { display: none; }
        @media (max-width: 768px) {
          .plumber-header-section.is-page { height: auto; min-height: 0; }
          .plumber-nav-links { padding: 4px 8px 4px 16px; gap: 6px; }
          .plumber-wordmark { margin-right: auto; }
          .mobile-call {
            display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px;
            border-radius: 10px; background: #D3262E;
          }
          .mobile-hamburger { width: 44px; height: 44px; }
          .plumber-nav-item { font-size: 17px !important; min-height: 44px; display: flex; align-items: center; }
          .plumber-hero-subtitle { font-size: 16px !important; }
        }
      `}),y.jsx("img",{className:"plumber-header-video",src:e?e.image:"./img/hero.webp",alt:e?"":"The ProPlumb crew with three ProPlumb vans, Southern Maryland",width:1600,height:1005,style:{objectPosition:(e==null?void 0:e.position)??"72% 40%"},fetchPriority:"high"}),y.jsx("div",{className:"plumber-header-overlay","aria-hidden":"true"}),y.jsxs("div",{className:"plumber-header-content",children:[y.jsxs("nav",{className:"plumber-nav","aria-label":"Main",children:[y.jsxs("div",{className:"plumber-nav-links",children:[y.jsxs("a",{href:"#/",className:"plumber-wordmark","aria-label":"ProPlumb, LLC home",children:[y.jsx("span",{style:{color:"#D3262E"},children:"Pro"}),y.jsx("span",{style:{color:"#2E6FD6"},children:"Plumb"})]}),y.jsxs("div",{id:"main-menu",className:`plumber-nav-items-container ${n?"open":""}`,children:[Cw.map(o=>{const l=r===o.href||o.href==="#/"&&(r===""||r==="#");return y.jsx("a",{href:o.href,className:`plumber-nav-item ${l?"is-active":""}`,"data-text":o.label,"aria-current":l?"page":void 0,children:o.label},o.href)}),y.jsxs("a",{href:Er,className:"plumber-book-btn mobile-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsxs("span",{className:"plumber-book-text",children:["Call ",Yr]})]})]}),y.jsx("a",{href:Er,className:"mobile-call","aria-label":`Call ProPlumb at ${Yr}`,children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#FEFEFF"})})}),y.jsx("button",{className:"mobile-hamburger","aria-label":n?"Close menu":"Open menu","aria-expanded":n,"aria-controls":"main-menu",onClick:()=>i(!n),children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M4 12H20M4 6H20M4 18H20",stroke:"#000",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),y.jsxs("a",{href:Er,className:"plumber-book-btn desktop-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsxs("span",{className:"plumber-book-text",children:["Call ",Yr]})]})]}),y.jsxs("div",{className:"plumber-hero-body",children:[y.jsx("div",{className:"plumber-hero-text",children:e?y.jsxs(y.Fragment,{children:[y.jsx("span",{className:"plumber-page-kicker",children:e.kicker}),y.jsxs("h1",{className:"plumber-hero-title",children:[y.jsx(nc,{text:e.title,delayOffset:0}),y.jsx("br",{}),y.jsx(nc,{text:e.titleDark,delayOffset:.3,color:"#010000"})]},e.title),y.jsx("p",{className:"plumber-hero-subtitle",children:y.jsx(Hv,{text:e.sub,delayOffset:.6})})]}):y.jsxs(y.Fragment,{children:[y.jsxs("h1",{className:"plumber-hero-title",children:[y.jsx(nc,{text:"Master Plumber & Gas Fitter,",delayOffset:0}),y.jsx("br",{}),y.jsx(nc,{text:"Serving All Of Southern Maryland.",delayOffset:.3,color:"#010000"})]}),y.jsx("p",{className:"plumber-hero-subtitle",children:y.jsx(Hv,{text:"Repairs, repiping, well lines, water heaters and bathroom remodels from Valley Lee, MD.",delayOffset:.7})})]})}),y.jsx("div",{className:"plumber-hero-ctas",children:y.jsxs("a",{href:Er,className:"plumber-view-services-btn",children:[y.jsx("div",{className:"plumber-view-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-view-text",children:`Call ${Yr}`})]})}),y.jsxs("div",{className:"plumber-partners-container",children:[y.jsx("div",{className:"plumber-partners-sizer",children:y.jsx(_h,{})}),y.jsxs("div",{className:"plumber-partners-track","aria-hidden":"true",children:[y.jsx("div",{className:"plumber-partners-group",children:y.jsx(_h,{})}),y.jsx("div",{className:"plumber-partners-group",children:y.jsx(_h,{})})]})]})]})]})]})},Uv=({target:r,suffix:e=""})=>{const[n,i]=K.useState(0),[o,l]=K.useState(!1),u=K.useRef(null);return K.useEffect(()=>{const c=new IntersectionObserver(([d])=>{d.isIntersecting&&l(!0)},{threshold:.1});return u.current&&c.observe(u.current),()=>c.disconnect()},[]),K.useEffect(()=>{if(!o)return;let c=0;const p=r/(2e3/16),m=setInterval(()=>{c+=p,c>=r?(i(r),clearInterval(m)):i(Math.ceil(c))},16);return()=>clearInterval(m)},[o,r]),y.jsxs("span",{ref:u,children:[n,e]})},rc=({text:r,delayOffset:e=0,color:n})=>{const i=r.split(" ");let o=0;return y.jsx("span",{style:{color:n},children:i.map((l,u)=>{const c=y.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.015;return o++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<i.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<i.length-1&&o++,c})})},$v=()=>{const[r,e]=K.useState(!1),n=K.useRef(null);return K.useEffect(()=>{const i=new IntersectionObserver(([o])=>{o.isIntersecting&&e(!0)},{threshold:.2});return n.current&&i.observe(n.current),()=>i.disconnect()},[]),y.jsxs("section",{ref:n,className:`about-us-section ${r?"is-visible":""}`,children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600&display=swap');

        .about-us-section {
          position: relative;
          width: 100%;
          max-width: 1600px;
          height: auto;
          background: #FEFEFF;
          margin: 0 auto;
          overflow: hidden;
          padding-bottom: 80px;
        }

        .reveal-up {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .about-us-section.is-visible .reveal-up {
          opacity: 1;
          transform: translateY(0);
        }

        .char-reveal {
          opacity: 0;
          transform: translateY(20px);
        }

        .about-us-section.is-visible .char-reveal {
          animation: charRevealAnim 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        @keyframes charRevealAnim {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .about-frame-131 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0 20px;
          gap: 20px;
          position: relative;
          width: 100%;
          max-width: 1400px;
          margin: 80px auto 0 auto;
          box-sizing: border-box;
        }

        .about-why-choose-us {
          width: 100%;
          height: auto;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          text-transform: capitalize;
          color: #D3262E;
        }

        .about-group-3 {
          width: 100%;
          text-align: center;
        }

        .about-main-text {
          width: 100%;
          font-family: 'Oswald', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: clamp(30px, 4.2vw, 70px);
          line-height: 1.2;
          text-align: center;
          color: #010000;
          margin: 0;
          white-space: nowrap;
        }

        .about-image-wrapper {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          margin: 0 10px;
          vertical-align: middle;
          position: relative;
          top: -8px;
        }

        .about-rectangle-1, .about-rectangle-2 {
          box-sizing: border-box;
          display: inline-block;
          width: 68px;
          height: 68px;
          background-position: center;
          background-size: cover;
          border: 2px solid #FEFEFF;
          filter: drop-shadow(0px 4px 4px rgba(206, 206, 206, 0.25));
          border-radius: 12px;
          position: relative;
        }
        
        .about-rectangle-1 {
          background-image: url('./img/owner-van.webp');
          transform: rotate(-6deg);
          margin-right: -15px;
          z-index: 1;
        }
        
        .about-rectangle-2 {
          background-image: url('./img/clawfoot-bath.webp');
          transform: rotate(4.67deg);
          z-index: 2;
        }

        .about-frame-183 {
          position: relative;
          width: 100%;
          max-width: 1600px;
          margin: 60px auto 0 auto;
          height: 689px;
          background: #D3262E;
          border-radius: 32px;
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          gap: 20px;
          padding: 0 40px;
          box-sizing: border-box;
        }

        .about-card-1, .about-card-2, .about-card-3 {
          position: relative;
          width: 492px;
          height: 556px;
          background: #FEFEFF;
          border-radius: 24px;
          flex-shrink: 0;
        }

        .about-card-img-1, .about-card-img-2, .about-card-img-3 {
          position: absolute;
          width: 339px;
          height: 277px;
          left: 133px;
          top: 20px;
          background-position: center;
          background-size: cover;
          border-radius: 12px;
        }
        .about-card-img-1 { background-image: url('./img/sewer-line.webp'); }
        .about-card-img-2 { background-image: url('./img/marble-shower.webp'); }
        .about-card-img-3 { background-image: url('./img/van.webp'); background-position: center 60%; }

        .about-card-content-1, .about-card-content-2, .about-card-content-3 {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          padding: 0px;
          gap: 8px;
          position: absolute;
          width: 229px;
          height: 131px;
          left: 30px;
          top: 395px;
        }

        .about-card-title-1, .about-card-title-2, .about-card-title-3 {
          width: 229px;
          height: 75px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 65px;
          line-height: 75px;
          text-transform: capitalize;
          color: #D3262E;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .about-card-desc-1, .about-card-desc-2, .about-card-desc-3 {
          width: 229px;
          height: 48px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #393938;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        @media (max-width: 1600px) {
          .about-frame-183 {
            overflow-x: auto;
            justify-content: flex-start;
            padding: 0 40px;
          }
        }

        @media (max-width: 1024px) {
          .about-frame-183 {
            border-radius: 0;
          }
        }

        @media (max-width: 768px) {
          .about-main-text {
            font-size: 32px;
            white-space: normal;
          }
          .about-main-text br {
            display: none;
          }
          .about-rectangle-1, .about-rectangle-2 {
            width: 40px;
            height: 40px;
          }
          .about-image-wrapper {
            top: -4px;
          }
          .about-card-img-1, .about-card-img-2, .about-card-img-3 {
            height: 250px;
          }
          .about-card-title-1, .about-card-title-2, .about-card-title-3 {
            font-size: 50px;
            line-height: 60px;
          }
        }
      `}),y.jsxs("div",{className:"about-frame-131",children:[y.jsx("div",{className:"about-why-choose-us reveal-up",style:{transitionDelay:"0.1s"},children:"Why Choose Us"}),y.jsx("div",{className:"about-group-3",children:y.jsxs("div",{className:"about-main-text",children:[y.jsx(rc,{text:"One Crew, ",delayOffset:.3}),y.jsxs("span",{className:"about-image-wrapper",children:[y.jsx("span",{role:"img","aria-label":"ProPlumb owner in his van",className:"about-rectangle-1 reveal-up",style:{transitionDelay:"0.4s"}}),y.jsx("span",{role:"img","aria-label":"A ProPlumb bathroom remodel",className:"about-rectangle-2 reveal-up",style:{transitionDelay:"0.5s"}})]}),y.jsx(rc,{text:" From A Sticky Faucet To",delayOffset:.45}),y.jsx("br",{}),y.jsx(rc,{text:" A Burst Well Line Or A Whole New Bathroom,",delayOffset:.84}),y.jsx("br",{}),y.jsx(rc,{text:" Across Southern Maryland.",delayOffset:1.6})]})})]}),y.jsxs("div",{className:"about-frame-183 reveal-up",style:{transitionDelay:"0.5s"},children:[y.jsxs("div",{className:"about-card-1",children:[y.jsx("div",{className:"about-card-img-1"}),y.jsxs("div",{className:"about-card-content-1",children:[y.jsx("div",{className:"about-card-title-1",children:y.jsx(Uv,{target:96,suffix:"%"})}),y.jsx("div",{className:"about-card-desc-1",children:"Of Facebook reviewers recommend ProPlumb"})]})]}),y.jsxs("div",{className:"about-card-2",children:[y.jsx("div",{className:"about-card-img-2"}),y.jsxs("div",{className:"about-card-content-2",children:[y.jsx("div",{className:"about-card-title-2",children:y.jsx(Uv,{target:22,suffix:""})}),y.jsx("div",{className:"about-card-desc-2",children:"Facebook reviews from local customers"})]})]}),y.jsxs("div",{className:"about-card-3",children:[y.jsx("div",{className:"about-card-img-3"}),y.jsxs("div",{className:"about-card-content-3",children:[y.jsx("div",{className:"about-card-title-3",children:"MD"}),y.jsx("div",{className:"about-card-desc-3",children:"Master plumber licence 70428, Calvert County 01415"})]})]})]})]})},yP=()=>{const r=K.useRef(null),{scrollYProgress:e}=fP({target:r,offset:["start start","end end"]}),n=Is(e,[0,.5],[0,-1500],{clamp:!0}),i=Is(e,[0,.5],[0,1500],{clamp:!0}),o=Is(e,[.1,.25],[1,0],{clamp:!0}),l=Is(e,[.1,.25],[0,50],{clamp:!0}),u=Is(e,m=>m>=.25?"none":"flex"),c=Is(e,[.15,.5],[0,1],{clamp:!0}),[d,p]=K.useState(!1);return WC(e,"change",m=>{m>=.55&&!d&&p(!0)}),y.jsxs("section",{ref:r,className:"emergency-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:ital,wght@0,300..800;1,300..800&display=swap');

        .emergency-section {
          position: relative;
          width: 1600px;
          height: 200vh; /* Reduced height so it feels like a natural scroll */
          background: #FEFEFF;
          margin: 0 auto;
          flex: none;
          order: 2;
          flex-grow: 0;
        }

        .emergency-sticky-container {
          position: sticky;
          top: 0;
          width: 1600px;
          height: 100vh;
          overflow: hidden;
        }

        .emergency-frame-142 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 61px;
          position: absolute;
          width: 1092px;
          height: 399px;
          left: 254px;
          top: calc(50% - 399px/2 - 0.5px);
        }

        .emergency-frame-141 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 10px;
          width: 1092px;
          height: 250px;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-title-top {
          width: 1092px;
          height: 120px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 120px;
          text-align: center;
          text-transform: capitalize;
          color: #D3262E;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-title-bottom {
          width: 1092px;
          height: 120px;
          font-family: 'Hubot Sans';
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 120px;
          text-align: center;
          text-transform: capitalize;
          white-space: nowrap;
          color: #010000;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        .emergency-frame-140 {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          width: 90px;
          height: 88px;
          position: absolute;
          bottom: 120px;
          left: calc(50% - 45px);
          z-index: 5;
        }

        .emergency-mouse-icon {
          width: 64px;
          height: 64px;
          flex: none;
          order: 0;
          flex-grow: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: scaleY(-1);
        }

        .emergency-scroll-text {
          width: 90px;
          height: 24px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-align: center;
          text-transform: capitalize;
          color: #393938;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }

        /* NEW CARD STYLES */
        .emergency-popup-card-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 30px;
          position: absolute;
          width: 563px;
          height: 650.34px;
          left: 519px;
          top: calc(50% - 650.34px/2 - 0.4px);
          z-index: 10;
        }

        .emergency-popup-card {
          width: 563px;
          height: 573px;
          background: #FEFEFF;
          border-radius: 25.7136px;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
          box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.1);
        }

        .emergency-popup-image {
          position: absolute;
          width: 563.29px;
          height: 380.08px;
          left: -0.14px;
          top: 0px;
          background-image: url('./img/excavation.webp');
          background-position: center 70% !important;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          border-radius: 25.7136px 25.7136px 0px 0px;
        }

        .emergency-popup-services {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 0px;
          position: absolute;
          width: 448.74px;
          height: 137.41px;
          left: calc(50% - 448.74px/2);
          top: 406.19px;
        }

        .emergency-service-row {
          display: flex;
          flex-direction: row;
          justify-content: center;
          align-items: center;
          padding: 0px;
          gap: 13.66px;
          height: 45.8px;
          flex: none;
          flex-grow: 0;
        }

        .emergency-light {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #ff3a31;
          box-shadow: 0 0 8px #ff3a31, 0 0 16px #ff3a31;
          animation: emergency-pulse 1s ease-in-out infinite alternate;
          flex: none;
        }

        @keyframes emergency-pulse {
          0% {
            transform: scale(0.8);
            box-shadow: 0 0 4px #ff3a31, 0 0 8px #ff3a31;
            opacity: 0.7;
          }
          100% {
            transform: scale(1.2);
            box-shadow: 0 0 12px #ff3a31, 0 0 24px #ff3a31;
            opacity: 1;
          }
        }

        .emergency-service-text {
          height: 34px;
          font-family: 'Host Grotesk';
          font-style: normal;
          font-weight: 300;
          font-size: 24px;
          line-height: 34px;
          text-align: center;
          text-transform: capitalize;
          color: #373637;
          flex: none;
          white-space: nowrap;
        }

        .emergency-btn-wrapper {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 8px 18px 8px 47.34px;
          width: 383.37px;
          height: 47.34px;
          background: #D3262E;
          border-radius: 8.03549px;
          flex: none;
          order: 1;
          flex-grow: 0;
          cursor: pointer;
          text-decoration: none;
          transition: transform 0.2s;
        }

        .emergency-btn-wrapper:hover {
          transform: scale(1.02);
        }

        .emergency-btn-icon-bg {
          position: absolute;
          left: 8px;
          top: 8px;
          width: 31.34px;
          height: 31.34px;
          background: #FEFEFF;
          border-radius: 6.42839px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
          z-index: 1;
        }

        .emergency-btn-wrapper:hover .emergency-btn-icon-bg {
          width: calc(100% - 16px);
        }

        .emergency-btn-icon-bg svg {
          position: absolute;
          left: 5.67px;
          z-index: 2;
          transition: left 0.3s ease;
        }

        .emergency-btn-wrapper:hover .emergency-btn-icon-bg svg {
          left: calc(100% - 25.67px);
        }

        .emergency-btn-text {
          height: 21px;
          font-family: 'Inter';
          font-style: normal;
          font-weight: 500;
          font-size: 20px;
          line-height: 21px;
          letter-spacing: -0.01em;
          text-transform: capitalize;
          color: #FEFEFF;
          white-space: nowrap;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .emergency-btn-wrapper:hover .emergency-btn-text {
          color: #D3262E;
          transform: translateX(-31.34px);
        }
      `}),y.jsxs("div",{className:"emergency-sticky-container",children:[y.jsx(vt.div,{className:"emergency-frame-142",children:y.jsxs("div",{className:"emergency-frame-141",children:[y.jsx(vt.div,{className:"emergency-title-top",style:{x:n},children:"Burst Line? Clogged Drain?"}),y.jsx(vt.div,{className:"emergency-title-bottom",style:{x:i},children:"Call The Crew That Digs In."})]})}),y.jsxs(vt.div,{className:"emergency-frame-140",style:{opacity:o,y:l,display:u,pointerEvents:"none"},children:[y.jsx("div",{className:"emergency-mouse-icon",children:y.jsxs("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"14",y:"8",width:"36",height:"48",rx:"18",stroke:"black",strokeWidth:"1.5"}),y.jsx("path",{d:"M32 20.5V26",stroke:"black",strokeWidth:"1.5",strokeLinecap:"round"})]})}),y.jsx("div",{className:"emergency-scroll-text",children:"Scroll Down"})]}),y.jsxs(vt.div,{className:"emergency-popup-card-wrapper",style:{scale:c},children:[y.jsxs("div",{className:"emergency-popup-card",children:[y.jsx("div",{className:"emergency-popup-image",role:"img","aria-label":"ProPlumb excavator digging out a broken line in a Southern Maryland yard"}),y.jsxs("div",{className:"emergency-popup-services",children:[y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Burst Well Line Repair"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Repiping Old Houses"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Stubborn Drain Clogs"}),y.jsx("div",{className:"emergency-light"})]})]})]}),y.jsxs(vt.a,{href:Er,className:"emergency-btn-wrapper",initial:{y:50,opacity:0},animate:d?{y:0,opacity:1}:{y:50,opacity:0},transition:{duration:.5,ease:"easeOut"},children:[y.jsx("div",{className:"emergency-btn-icon-bg",children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M17.065 14.0733C16.89 14.0733 16.715 14.04 16.5483 13.9733L13.8817 12.9067C13.4317 12.7233 12.915 12.8483 12.59 13.2067L11.3733 14.54C9.17333 13.415 7.02333 11.3817 5.79 9.07333L6.965 7.69833C7.265 7.34 7.365 6.84833 7.20667 6.39833L6.14 3.73167C5.92333 3.19 5.39 2.83167 4.815 2.83167H3.94833C3.17333 2.83167 2.47333 3.42333 2.50667 4.215C2.69 8.78167 4.965 12.8983 8.32333 15.6567C11.165 17.9733 14.615 19.1483 18.1567 19.1483C18.2317 19.1483 18.315 19.1483 18.3983 19.14C19.165 19.0817 19.74 18.4233 19.74 17.64V16.69C19.74 15.2233 18.54 14.0733 17.065 14.0733Z",fill:"#D3262E"})})}),y.jsxs("div",{className:"emergency-btn-text",children:["Call ProPlumb ",Yr]})]})]})]})]})},Yv=()=>y.jsxs("section",{className:"services-section",id:"services",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap');

        .services-section {
          width: 1600px;
          height: 1384px;
          background: #FEFEFF;
          flex: none;
          order: 4;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
        }

        .services-header-frame {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 30px;
          position: absolute;
          width: 1440px;
          height: 302px;
          left: 80px;
          top: 42px;
        }

        .services-title-frame {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 9px;
          width: 464px;
          height: 207px;
          flex: none;
          order: 0;
          flex-grow: 0;
        }

        .services-title {
          width: 464px;
          height: 120px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #010000;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
          margin: 0;
        }

        .services-description {
          width: 464px;
          height: 78px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #010000;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
          margin: 0;
        }
        
        .services-highlight {
          color: #D3262E;
        }

        .services-progress-group {
          width: 1440px;
          height: 65px;
          flex: none;
          order: 1;
          flex-grow: 0;
          position: relative;
        }

        .services-progress-bar {
          position: absolute;
          width: 1440px;
          height: 65px;
          left: 0px;
          top: 0px;
          background: #D3262E;
          border-radius: 14px;
          transform-origin: left;
        }

        .services-progress-text-left {
          position: absolute;
          width: 135px;
          height: 26px;
          left: 27px;
          top: 19px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 300;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .services-progress-text-right {
          position: absolute;
          right: 27px;
          top: 19px;
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 16px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .services-dashed-line {
          position: absolute;
          width: 1440px;
          height: 0px;
          left: calc(50% - 1440px/2);
          top: 357px;
          border: 1px dashed #D6D7D7;
        }
        
        .services-number {
          position: absolute;
          height: 20px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 20px;
          text-transform: capitalize;
          color: #D4D5D4;
        }

        .services-cards-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0px;
          position: absolute;
          width: 1439px;
          height: 771px;
          left: 80px;
          top: 437px;
          overflow: hidden;
          border-radius: 32px;
        }

        .services-cards-video {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: cover;
          z-index: 0;
        }

        .services-card {
          box-sizing: border-box;
          width: 360px;
          height: 771px;
          background: transparent;
          border: 1px solid #EAEBEB;
          flex: none;
          flex-grow: 0;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }
        
        .services-card-1 { order: 0; }
        .services-card-2 { order: 1; }
        .services-card-3 { order: 2; }
        .services-card-4 { order: 3; }

        .services-card-image {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        .services-card-gradient {
          position: absolute;
          width: 359px;
          height: 175px;
          left: 0px;
          bottom: 0px;
          background: linear-gradient(0deg, rgba(1, 0, 0, 0.55) 0%, rgba(1, 0, 0, 0) 100%);
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }

        .services-card:hover .services-card-image,
        .services-card:hover .services-card-gradient,
        .services-card:hover .services-hidden-text {
          opacity: 1;
        }

        .services-card::after {
          content: '';
          position: absolute; inset: 0; z-index: 0; pointer-events: none;
          background: linear-gradient(0deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 45%);
        }
        .services-card-title {
          position: absolute;
          z-index: 1;
          text-shadow: 0 1px 10px rgba(0, 0, 0, 0.35);
          left: 30px;
          right: 30px;
          bottom: 28px;
          height: auto;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 32px;
          line-height: 38px;
          text-transform: capitalize;
          color: #FEFEFF;
        }
        
        .services-hidden-text {
          position: absolute;
          z-index: 1;
          width: 282px;
          height: 72px;
          left: 30px;
          top: 30px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #FEFEFF;
          opacity: 0;
          transition: opacity 0.3s ease-in-out;
        }
      `}),y.jsxs("div",{className:"services-header-frame",children:[y.jsxs(vt.div,{className:"services-title-frame",initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{duration:.6},children:[y.jsx("h2",{className:"services-title",children:"Services"}),y.jsxs("p",{className:"services-description",children:["From well lines and water heaters to full bathroom remodels, our ",y.jsx("span",{className:"services-highlight",children:"Licensed Master Plumber And Crew"})," handle homes all over Southern Maryland."]})]}),y.jsxs("div",{className:"services-progress-group",children:[y.jsx(vt.div,{className:"services-progress-bar",initial:{scaleX:0},whileInView:{scaleX:1},viewport:{once:!0,amount:.1},transition:{duration:1.2,ease:"easeInOut"}}),y.jsx(vt.div,{className:"services-progress-text-left",initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.1},transition:{delay:.8,duration:.5},children:"With our services"}),y.jsx(vt.div,{className:"services-progress-text-right",initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.1},transition:{delay:1,duration:.5},children:"96% Of Reviewers Recommend Us"})]})]}),y.jsx("div",{className:"services-dashed-line"}),[{val:"01",f:0},{val:"02",f:.25},{val:"03",f:.5},{val:"04",f:.75}].map((r,e)=>y.jsx(vt.div,{className:"services-number",style:{width:"18px",left:`calc(80px + (100% - 160px) * ${r.f})`,top:"363px"},initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:.2+e*.1,duration:.4},children:r.val},r.val)),y.jsxs("div",{className:"services-cards-container",children:[y.jsx("img",{className:"services-cards-video",src:"./img/clawfoot-bath.webp",alt:"",width:1200,height:900,loading:"lazy"}),y.jsxs("div",{className:"services-card services-card-1",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/well-tank.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Well pumps, pressure tanks, filters and burst well lines, dug out and fixed."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Well Lines & Water Treatment"})]}),y.jsxs("div",{className:"services-card services-card-2",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/freestanding-tub.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Showers, tubs, vanities, toilets and faucets, set and plumbed to finish."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Bathroom Remodels"})]}),y.jsxs("div",{className:"services-card services-card-3",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/sewer-line.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Clogs snaked out, broken lines dug up and old houses repiped."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Drains, Sewer Lines & Repiping"})]}),y.jsxs("div",{className:"services-card services-card-4",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/water-heater.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Water heater swaps, softeners and gas lines by a licensed gas fitter."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Water Heaters & Gas Fitting"})]})]})]}),Sh=()=>y.jsxs("section",{className:"testimonial-section",id:"reviews",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .testimonial-section {
          width: 1600px;
          height: 1209px;
          background: #D3262E;
          border-radius: 40px;
          overflow: hidden;
          flex: none;
          order: 5;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 30px 40px;
          box-sizing: border-box;
        }

        .testimonial-top-frame {
          position: absolute;
          width: 1520px;
          height: 652px;
          left: 40px;
          top: 40px;
          background: #FEFEFF;
          border-radius: 32px;
          overflow: hidden;
        }

        .testimonial-top-image {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          /* photo shown at its own height on the right so the crew's faces sit clear of the title and glass card */
          background:
            linear-gradient(180deg, #0F2A57 0, #0F2A57 15%, rgba(15,42,87,0) 26%),
            linear-gradient(90deg, #0F2A57 0, #0F2A57 calc(100% - 790px), rgba(15,42,87,0) calc(100% - 690px)),
            url('./img/team-shop.webp') right bottom / auto 85% no-repeat,
            #0F2A57;
        }
        @media (max-width: 900px) {
          .testimonial-top-image {
            background: linear-gradient(180deg, rgba(15,42,87,0.15) 0%, rgba(15,42,87,0.35) 55%, rgba(15,42,87,0.8) 100%), url('./img/owner-van.webp') center 30% / cover no-repeat, #0F2A57;
          }
        }

        .testimonial-title {
          position: absolute;
          width: 447px;
          height: 120px;
          left: 60px;
          top: 59px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #FEFEFF;
          margin: 0;
        }

        .testimonial-floating-card {
          position: absolute;
          width: 347px;
          height: 411px;
          left: 56px;
          top: 134px;
          background: rgba(0, 0, 0, 0.08);
          border-radius: 24px;
          backdrop-filter: blur(10px);
        }

        .floating-card-quote-large {
          position: absolute;
          width: 287px;
          height: auto;
          left: 30px;
          top: 30px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 24px;
          line-height: 28px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .floating-card-line {
          position: absolute;
          width: 287px;
          height: 1px;
          left: 30px;
          top: 186px;
          background: #FEFEFF;
        }

        .floating-card-quote-small {
          position: absolute;
          width: 287px;
          height: 72px;
          left: 30px;
          top: 207px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .author-info-group {
          display: flex;
          flex-direction: row;
          align-items: flex-start;
          padding: 0px;
          gap: 12px;
          position: absolute;
          width: 194px;
          height: 45px;
          left: 30px;
        }
        
        .floating-card-author {
          top: 336px;
        }
        
        .review-card-author {
          top: 342px;
        }

        .author-avatar {
          width: 45px;
          height: 45px;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Hubot Sans', sans-serif; font-weight: 700; font-size: 18px; color: #FEFEFF;
          background: #2E6FD6;
          background-size: cover;
          background-position: center;
          border-radius: 50%;
          flex: none;
          order: 0;
          flex-grow: 0;
        }

        .author-text-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          width: 137px;
          height: 42px;
          flex: none;
          order: 1;
          flex-grow: 0;
        }

        .author-name {
          width: 137px;
          height: 24px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 18px;
          line-height: 24px;
          text-transform: capitalize;
          flex: none;
          order: 0;
          align-self: stretch;
          flex-grow: 0;
        }
        
        .author-name-light { color: #FEFEFF; }
        .author-name-dark { color: #4D3130; }

        .author-role {
          width: 137px;
          height: 20px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 14px;
          line-height: 20px;
          text-transform: capitalize;
          flex: none;
          order: 1;
          align-self: stretch;
          flex-grow: 0;
        }
        
        .author-role-light { color: #FEFEFF; }
        .author-role-dark { color: #4D3130; }

        .rating-group {
          position: absolute;
          height: 146px;
          right: 60px;
          bottom: 60px;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          justify-content: flex-end;
        }

        .rating-score-row {
          display: flex;
          flex-direction: row;
          align-items: baseline;
        }

        .rating-score-large {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 104px;
          line-height: 120px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .rating-score-small {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 26px;
          line-height: 30px;
          text-transform: capitalize;
          color: #FEFEFF;
        }

        .rating-text {
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 26px;
          text-transform: capitalize;
          color: #FEFEFF;
          margin-top: 0px;
        }

        .review-card {
          position: absolute;
          width: 490px;
          height: 417px;
          top: 723px;
          background: #FEFEFF;
          border-radius: 16px;
        }
        
        .review-card-1 { left: 40px; }
        .review-card-2 { left: 555px; }
        .review-card-3 { left: 1070px; }

        .review-card-quote {
          position: absolute;
          width: 411px;
          height: 144px;
          left: 30px;
          top: 62px;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 400;
          font-size: 18px;
          line-height: 24px;
          text-transform: capitalize;
          color: #4D3130;
        }

        .stars-group {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 0px;
          gap: 2px;
          position: absolute;
          width: 68px;
          height: 12px;
          left: 30px;
          top: 30px;
        }

        .star-ellipse {
          width: 12px;
          height: 12px;
          background: #D3262E;
          border-radius: 50%;
          flex: none;
          flex-grow: 0;
        }

        .review-card-line {
          position: absolute;
          width: 404px;
          height: 1px;
          left: 30px;
          top: 276px;
          background: #FBE9EA;
        }
      `}),y.jsxs(vt.div,{className:"testimonial-top-frame",initial:{opacity:0,y:60},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{duration:.8,ease:"easeOut"},children:[y.jsx("div",{className:"testimonial-top-image"}),y.jsx("h2",{className:"testimonial-title",children:"Testimonials"}),y.jsxs(vt.div,{className:"testimonial-floating-card",initial:{opacity:0,x:-40},whileInView:{opacity:1,x:0},viewport:{once:!0,amount:.1},transition:{delay:.5,duration:.6,ease:"easeOut"},children:[y.jsx("div",{className:"floating-card-quote-large",children:`"I'm just so impressed with your whole team."`}),y.jsx("div",{className:"floating-card-line"}),y.jsx("div",{className:"floating-card-quote-small",children:"…first my well line bursting and then repiping my house. They worked so hard, in a very small crawlspace, digging dirt for hours…"}),y.jsxs("div",{className:"author-info-group floating-card-author",children:[y.jsx("div",{className:"author-avatar",style:{background:"#D3262E"},"aria-hidden":"true",children:"PP"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name",style:{color:"#FEFEFF"},children:"ProPlumb Customer"}),y.jsx("div",{className:"author-role",style:{color:"#FEFEFF"},children:"Well Line & Repipe"})]})]})]}),y.jsxs("div",{className:"rating-group",children:[y.jsxs("div",{className:"rating-score-row",children:[y.jsx("div",{className:"rating-score-large",children:"96%"}),y.jsx("div",{className:"rating-score-small"})]}),y.jsx("div",{className:"rating-text",children:"Recommend ProPlumb · 22 Facebook Reviews"})]})]}),y.jsxs(vt.div,{className:"review-card review-card-1",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.3,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[y.jsx("div",{className:"star-ellipse"}),y.jsx("div",{className:"star-ellipse",style:{background:"#2E6FD6"}})]}),y.jsx("div",{className:"review-card-quote",children:'"Danny the office manager guided me with which toilets I should get… John the owner came out promptly to provide me a very fair estimate. Bill the plumber that arrived was outstanding!"'}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"PP"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"ProPlumb Customer"}),y.jsx("div",{className:"author-role author-role-dark",children:"New Toilets"})]})]})]}),y.jsxs(vt.div,{className:"review-card review-card-2",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.5,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[y.jsx("div",{className:"star-ellipse"}),y.jsx("div",{className:"star-ellipse",style:{background:"#2E6FD6"}})]}),y.jsx("div",{className:"review-card-quote",children:'"Our Delta faucet is 31 years old. Danny was able to identify it via photos we sent him. He had the necessary parts & sent Mike who was knowledgeable, neat & efficient."'}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"PP"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"ProPlumb Customer"}),y.jsx("div",{className:"author-role author-role-dark",children:"Faucet Repair"})]})]})]}),y.jsxs(vt.div,{className:"review-card review-card-3",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.7,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[y.jsx("div",{className:"star-ellipse"}),y.jsx("div",{className:"star-ellipse",style:{background:"#2E6FD6"}})]}),y.jsx("div",{className:"review-card-quote",children:'"Good guys. Very helpful and great work. I will use them again! In fact I have already scheduled them for two more projects."'}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"R"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"Rick"}),y.jsx("div",{className:"author-role author-role-dark",children:"Hollywood, MD"})]})]})]})]}),ic=["./img/marble-shower.webp","./img/subway-shower.webp","./img/glass-shower.webp"],sc=["./img/double-vanity.webp","./img/water-filters.webp","./img/black-clawfoot.webp"],oc=["./img/freestanding-tub.webp","./img/farm-sink.webp","./img/walkin-shower.webp"],ac=["./img/excavation.webp","./img/sage-bath.webp","./img/tile-shower.webp"],lc={"./img/marble-shower.webp":"Marble-look walk-in shower with glass door","./img/subway-shower.webp":"White subway tile shower and tub","./img/glass-shower.webp":"Glass shower enclosure in a remodeled bathroom","./img/double-vanity.webp":"Double vanity with black fixtures and subway tile","./img/water-filters.webp":"Well tank and water filtration system","./img/black-clawfoot.webp":"Black clawfoot tub with floor-mounted filler","./img/freestanding-tub.webp":"Freestanding soaking tub","./img/farm-sink.webp":"Farmhouse sink with black faucet","./img/walkin-shower.webp":"Walk-in shower with handheld head","./img/excavation.webp":"Excavator digging out a broken line","./img/sage-bath.webp":"Remodeled bathroom with double vanity","./img/tile-shower.webp":"Tiled shower with pebble floor"},vP={enter:{y:"100%"},center:{y:0},exit:{y:"-100%"}},xP={enter:{y:"-100%"},center:{y:0},exit:{y:"100%"}},wP={enter:{x:"100%"},center:{x:0},exit:{x:"-100%"}},_P={enter:{x:"-100%"},center:{x:0},exit:{x:"100%"}},bh=()=>{const[r,e]=K.useState(!1),[n,i]=K.useState(0);return K.useEffect(()=>{let o;return r&&(o=setInterval(()=>{i(l=>l+1)},3e3)),()=>clearInterval(o)},[r]),y.jsxs(vt.section,{className:"projects-section",onViewportEnter:()=>e(!0),onViewportLeave:()=>e(!1),viewport:{amount:.3},children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .projects-section {
          width: 1600px;
          height: 1168px;
          background: #FEFEFF;
          flex: none;
          order: 6;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          overflow: hidden;
        }

        .projects-title {
          position: absolute;
          width: 1000px;
          height: 160px;
          left: calc(50% - 1000px/2);
          top: 80px;
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          text-align: center;
          text-transform: capitalize;
          color: #010000;
          margin: 0;
        }

        /* Center Cross Images */
        .project-frame-top {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 130px);
          top: 260px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-right {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% + 150px);
          top: 540px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-left {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 410px);
          top: 540px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-frame-bottom {
          position: absolute;
          width: 260px;
          height: 260px;
          left: calc(50% - 130px);
          top: 820px;
          background: #533E3F;
          border-radius: 16px;
          overflow: hidden;
          z-index: 2;
        }

        .project-img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          left: 0;
          top: 0;
        }

        /* Center Badge Group */
        .project-badge-group {
          position: absolute;
          width: 207px;
          height: 153px;
          left: calc(50% - 103.5px);
          top: 593.5px;
          z-index: 3;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .badge-svg {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
          object-fit: contain;
        }

        .badge-text {
          position: relative;
          z-index: 4;
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 13px;
          line-height: 21px;
          text-transform: capitalize;
          color: #181819;
          background: #FEFEFF;
          padding: 8px 16px;
          border-radius: 20px;
        }
      `}),y.jsxs("h2",{className:"projects-title",children:["Recent Jobs",y.jsx("br",{}),"From Our Crew"]}),y.jsx("div",{className:"project-frame-top",children:y.jsx(Ja,{initial:!1,children:y.jsx(vt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:ic[n%ic.length],alt:lc[ic[n%ic.length]],variants:vP,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-right",children:y.jsx(Ja,{initial:!1,children:y.jsx(vt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:sc[n%sc.length],alt:lc[sc[n%sc.length]],variants:_P,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-left",children:y.jsx(Ja,{initial:!1,children:y.jsx(vt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:oc[n%oc.length],alt:lc[oc[n%oc.length]],variants:wP,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-bottom",children:y.jsx(Ja,{initial:!1,children:y.jsx(vt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:ac[n%ac.length],alt:lc[ac[n%ac.length]],variants:xP,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsxs("div",{className:"project-badge-group",children:[y.jsx("svg",{className:"badge-svg",viewBox:"0 0 207 153","aria-hidden":"true",children:y.jsx("path",{d:"M103.5 4 C126 30 150 22 203 30 C190 60 190 93 203 123 C150 131 126 123 103.5 149 C81 123 57 131 4 123 C17 93 17 60 4 30 C57 22 81 30 103.5 4 Z",fill:"#D3262E"})}),y.jsxs("span",{className:"badge-text",children:[y.jsx("span",{className:"bt-long",children:"Photos From "}),"Our Jobs"]})]})]})},Xv=[{id:"repairs",tabTitle:"Repairs & Service Calls",tabSub:"Leaks, clogs, faucets, toilets",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"}),y.jsx("path",{d:"M12 8V12L15 15"})]}),priceAmount:"Repairs",priceMo:"",desc:"Call or send photos of the problem. One customer's 31-year-old Delta faucet was identified from photos, so the plumber showed up with the right parts.",features:["Drain Snaking & Clogs","Faucet & Toilet Repair","Leaks & Burst Pipes","Repiping Older Homes","Fair Estimates"]},{id:"remodel",tabTitle:"Bathroom Remodels",tabSub:"Showers, tubs, vanities",badge:"Full Remodels",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsx("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:y.jsx("path",{d:"M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"})}),priceAmount:"Remodels",priceMo:"",desc:"From rough-in behind the wall to the last fixture: walk-in showers, freestanding and clawfoot tubs, double vanities and laundry hookups.",features:["Rough-In Plumbing","Walk-In Showers","Freestanding & Clawfoot Tubs","Vanities, Sinks & Faucets","Laundry Hookups"]},{id:"water",tabTitle:"Wells, Water & Sewer",tabSub:"Tanks, filters, heaters, lines",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"}),y.jsx("path",{d:"M14 2V8H20"})]}),priceAmount:"Water",priceMo:"",desc:"Country homes run on wells. We fix burst well lines, set pressure tanks and filtration, swap water heaters and dig up broken sewer lines.",features:["Well Lines & Pressure Tanks","Water Filtration & Softeners","Water Heaters","Sewer Line Excavation","Gas Fitting"]}],Gv=()=>{const[r,e]=K.useState(0),n=Xv[r];return y.jsxs("section",{className:"pricing-section",id:"how",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .pricing-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 7;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 80px 0;
          display: flex;
          justify-content: center;
        }

        .pricing-container {
          width: 1440px;
          background: #242524;
          border-radius: 32px;
          padding: 80px;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          position: relative;
        }

        .pricing-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 60px;
        }

        .pricing-title-col {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .pricing-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          letter-spacing: -2px;
          color: #FEFEFF;
          margin: 0;
        }

        .pricing-title-gray {
          color: #8D8D8C;
        }

        .pricing-trusted {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 20px;
        }

        .trusted-avatars {
          display: flex;
          flex-direction: row;
        }

        .trusted-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 2px solid #242524;
          margin-left: -12px;
          background-size: cover;
          background-position: center;
        }
        
        .trusted-avatar:first-child {
          margin-left: 0;
        }

        .trusted-info {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .trusted-stars {
          display: flex;
          gap: 4px;
        }

        .trusted-star {
          width: 10px;
          height: 10px;
          background: #2E6FD6;
          border-radius: 50%;
        }

        .trusted-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #FEFEFF;
          font-weight: 500;
        }

        .pricing-content {
          display: flex;
          flex-direction: row;
          gap: 30px;
        }

        /* Left Column */
        .pricing-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 30px;
        }

        .pricing-options-card {
          background: #F7F5EA;
          border-radius: 24px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pricing-option {
          background: #FEFEFF;
          border-radius: 16px;
          padding: 20px 24px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          transition: box-shadow 0.2s ease;
        }

        .pricing-option-active {
          box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.05);
        }

        .option-left {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
        }

        .option-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s ease;
        }

        .option-text-col {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        
        .option-title-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .option-title {
          font-family: 'Inter', sans-serif;
          font-size: 20px;
          font-weight: 600;
          color: #1B1A1B;
        }

        .option-badge {
          background: #2E6FD6;
          border-radius: 20px;
          padding: 4px 10px;
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: #FEFEFF;
        }

        .option-price {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #676667;
        }

        .option-radio {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #EBEAEB;
        }

        .option-radio-active {
          background: #1B1A1B;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .discovery-call-info {
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 0 10px;
        }

        .discovery-text {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 24px;
          color: #FEFEFF;
          max-width: 350px;
        }

        .discovery-text span {
          color: #2E6FD6;
        }

        .discovery-author {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 12px;
        }

        .pricing-author-pic {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: url('./img/owner-van.webp');
          background-size: cover;
          position: relative;
        }
        
        .author-badge {
          position: absolute;
          width: 16px;
          height: 16px;
          background: #2E6FD6;
          border-radius: 50%;
          border: 2px solid #242524;
          bottom: -2px;
          right: -2px;
        }

        .pricing-author-details {
          display: flex;
          flex-direction: column;
        }

        .pricing-author-name {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          font-weight: 600;
          color: #FEFEFF;
        }

        .pricing-author-role {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #8D8D8C;
        }

        /* Right Column */
        .pricing-right {
          flex: 1.2;
          background: #373637;
          border-radius: 24px;
          padding: 50px;
          display: flex;
          flex-direction: column;
        }
        
        .right-top-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 30px;
        }

        .price-display {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .starts-at {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #E0E1E1;
        }

        .price-amount {
          font-family: 'Hubot Sans', sans-serif;
          font-size: 64px;
          font-weight: 600;
          color: #FEFEFF;
          display: flex;
          align-items: baseline;
          line-height: 1;
        }

        .price-mo {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          color: #E0E1E1;
          font-weight: 400;
          margin-left: 5px;
        }

        .pricing-get-started-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #F7F5EA;
          border-radius: 10px;
          cursor: pointer;
          border: none;
          text-decoration: none;
          transition: transform 0.2s;
          min-height: 49px;
        }
        
        .pricing-get-started-btn:hover {
          transform: scale(1.02);
        }

        .pricing-btn-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #D3262E;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .pricing-btn-icon svg {
          position: absolute;
          left: 11.5px;
          transition: left 0.3s ease;
        }
        
        .pricing-btn-text {
          font-family: 'Inter', sans-serif;
          font-style: normal;
          font-weight: 600;
          font-size: 16px;
          color: #1B1A1B;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
        }

        .pricing-get-started-btn:hover .pricing-btn-icon {
          width: calc(100% - 10px);
        }
        
        .pricing-get-started-btn:hover .pricing-btn-icon svg {
          left: calc(100% - 27.5px);
        }
        
        .pricing-get-started-btn:hover .pricing-btn-text {
          color: #FEFEFF;
        }

        .pricing-desc {
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 24px;
          color: #FEFEFF;
          max-width: 450px;
          margin-bottom: 50px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .feature-icon {
          width: 20px;
          height: 20px;
          background: #FEFEFF;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: none;
        }

        .feature-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #FEFEFF;
          line-height: 20px;
        }
      `}),y.jsxs("div",{className:"pricing-container",children:[y.jsxs("div",{className:"pricing-header",children:[y.jsxs("div",{className:"pricing-title-col",children:[y.jsx("h2",{className:"pricing-title",children:"What Do You"}),y.jsx("h2",{className:"pricing-title pricing-title-gray",children:"Need Fixed?"})]}),y.jsxs("div",{className:"pricing-trusted",children:[y.jsxs("div",{className:"trusted-avatars","aria-hidden":"true",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/van.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/marble-shower.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/water-heater.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/excavation.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/double-vanity.webp')"}})]}),y.jsxs("div",{className:"trusted-info",children:[y.jsxs("div",{className:"trusted-stars",children:[y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"})]}),y.jsx("div",{className:"trusted-text",children:"96% recommend · 22 Facebook reviews"})]})]})]}),y.jsxs("div",{className:"pricing-content",children:[y.jsxs("div",{className:"pricing-left",children:[y.jsx("div",{className:"pricing-options-card",children:Xv.map((i,o)=>{const l=r===o;return y.jsxs("div",{role:"button",tabIndex:0,"aria-pressed":l,onKeyDown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),e(o))},className:`pricing-option ${l?"pricing-option-active":""}`,onClick:()=>e(o),onMouseEnter:()=>e(o),children:[y.jsxs("div",{className:"option-left",children:[y.jsx("div",{className:"option-icon",style:{background:l?"#E3ECFB":i.iconBg},children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:Oc.cloneElement(i.iconPath,{stroke:l?"#2E6FD6":i.iconStroke})})}),y.jsxs("div",{className:"option-text-col",children:[y.jsxs("div",{className:"option-title-row",children:[y.jsx("span",{className:"option-title",children:i.tabTitle}),i.badge&&y.jsx("span",{className:"option-badge",children:i.badge})]}),y.jsx("span",{className:"option-price",children:i.tabSub})]})]}),y.jsx("div",{className:l?"option-radio-active":"option-radio",style:l?{width:"24px",height:"24px",borderRadius:"50%"}:{},children:l&&y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]},i.id)})}),y.jsxs("div",{className:"discovery-call-info",children:[y.jsxs("p",{className:"discovery-text",children:["Not sure what you need? ",y.jsx("span",{children:"Send photos"})," to proplumbmd@gmail.com or call, and the office will point you the right way."]}),y.jsxs("div",{className:"discovery-author",children:[y.jsx("div",{className:"pricing-author-pic",children:y.jsx("div",{className:"author-badge"})}),y.jsxs("div",{className:"pricing-author-details",children:[y.jsx("span",{className:"pricing-author-name",children:"ProPlumb, LLC"}),y.jsxs("span",{className:"pricing-author-role",children:["Valley Lee, MD · ",Yr]})]})]})]})]}),y.jsx("div",{className:"pricing-right",children:y.jsx(Ja,{mode:"wait",children:y.jsxs(vt.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.3,ease:"easeInOut"},style:{display:"flex",flexDirection:"column"},children:[y.jsxs("div",{className:"right-top-row",children:[y.jsxs("div",{className:"price-display",children:[y.jsx("span",{className:"starts-at",children:"We handle"}),y.jsxs("div",{className:"price-amount",children:[n.priceAmount,y.jsx("span",{className:"price-mo",children:n.priceMo})]})]}),y.jsxs("a",{href:Er,className:"pricing-get-started-btn",children:[y.jsx("div",{className:"pricing-btn-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"pricing-btn-text",children:"Call Us"})]})]}),y.jsx("p",{className:"pricing-desc",children:n.desc}),y.jsx("div",{className:"features-grid",children:n.features.map((i,o)=>y.jsxs("div",{className:"feature-item",children:[y.jsx("div",{className:"feature-icon",children:y.jsx("svg",{width:"10",height:"10",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"#373637",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),y.jsx("span",{className:"feature-text",children:i})]},o))})]},r)})})]})]})]})},SP={General:[{question:"What areas do you serve?",answer:"ProPlumb is based in Valley Lee, MD, and our vans say it plainly: serving all of Southern Maryland. Not sure if you are in range? Give us a call at (240) 434-3871."},{question:"Are you licensed?",answer:"Yes. ProPlumb is run by a Maryland master plumber and gas fitter. Our license numbers are on every van: MD 70428 and Calvert County 01415."},{question:"Do you work on wells and water treatment?",answer:"Yes. Burst well lines, pressure tanks, filtration and softener setups and water heaters are a big part of our work in Southern Maryland homes."},{question:"Can you plumb a full bathroom remodel?",answer:"Yes. From the rough-in behind the wall to walk-in showers, freestanding and clawfoot tubs, vanities and faucets. See the photos on our Services page."},{question:"Can I send photos of the problem first?",answer:"Please do. Email photos to proplumbmd@gmail.com. One customer had a 31-year-old Delta faucet that we identified from photos, so the plumber arrived with the right parts."}]},bP=Object.values(SP).flat().slice(0,5),kh=()=>{const[r,e]=K.useState(0);return y.jsxs("section",{className:"faq-section",id:"faq",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .faq-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 8;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 100px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .faq-title {
          font-family: 'Hubot Sans', sans-serif;
          font-style: normal;
          font-weight: 500;
          font-size: 80px;
          line-height: 80px;
          text-align: center;
          text-transform: capitalize;
          color: #010000;
          margin: 0 0 60px 0;
        }

        .faq-container {
          width: 800px;
          background: #F4F3EB;
          border-radius: 40px;
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }


        /* FAQ Items */
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .faq-item {
          background: #FEFEFF;
          border-radius: 20px;
          padding: 14px 32px;
          transition: all 0.3s ease;
        }

        .faq-question-row {
          width: 100%; background: none; border: 0; padding: 0; text-align: left; cursor: pointer; min-height: 44px; gap: 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .faq-question {
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #1B1A1B;
          margin: 0;
        }

        .faq-icon {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .faq-icon-active {
          background: #F0F1F0;
        }

        .faq-answer {
          margin-top: 16px;
          font-family: 'Inter', sans-serif;
          font-size: 16px;
          line-height: 25px;
          color: #5a595a;
          display: none;
          margin-bottom: 10px;
        }

        .faq-answer-active {
          display: block;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Bottom Banner */
        .faq-bottom-banner {
          background: #EBEBE0;
          border-radius: 30px;
          padding: 24px 32px;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          margin-top: 16px;
        }

        .banner-avatars {
          display: flex;
          flex-direction: row;
        }

        .banner-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 3px solid #EBEBE0;
          margin-left: -16px;
          background-size: cover;
          background-position: center;
        }
        
        .banner-avatar:first-child {
          margin-left: 0;
        }

        .banner-contact {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .banner-text {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #676667;
        }

        .banner-email-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .banner-email {
          text-decoration: none; display: inline-flex; min-height: 44px; align-items: center;
          font-family: 'Inter', sans-serif;
          font-size: 18px;
          font-weight: 500;
          color: #1B1A1B;
        }
      `}),y.jsx("h2",{className:"faq-title",children:"FAQ"}),y.jsxs("div",{className:"faq-container",children:[y.jsx("div",{className:"faq-list",children:bP.map((n,i)=>{const o=r===i;return y.jsxs("div",{className:"faq-item",children:[y.jsxs("button",{type:"button",className:"faq-question-row","aria-expanded":o,onClick:()=>e(o?null:i),children:[y.jsx("h3",{className:"faq-question",children:n.question}),y.jsx("div",{className:`faq-icon ${o?"faq-icon-active":""}`,children:o?y.jsx("svg",{width:"12",height:"2",viewBox:"0 0 12 2",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("rect",{width:"12",height:"2",fill:"#676667"})}):y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M5 5V0H7V5H12V7H7V12H5V7H0V5H5Z",fill:"#1B1A1B"})})})]}),y.jsx("div",{className:`faq-answer ${o?"faq-answer-active":""}`,children:n.answer})]},i)})}),y.jsxs("div",{className:"faq-bottom-banner",children:[y.jsxs("div",{className:"banner-avatars","aria-hidden":"true",children:[y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/owner-van.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/van.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/team-shop.webp')"}})]}),y.jsxs("div",{className:"banner-contact",children:[y.jsx("span",{className:"banner-text",children:"More questions? Reach out anytime."}),y.jsxs("div",{className:"banner-email-row",children:[y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#2E6FD6",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#2E6FD6",strokeWidth:"2"})]}),y.jsx("a",{className:"banner-email",href:"mailto:proplumbmd@gmail.com",children:"proplumbmd@gmail.com"})]})]})]})]})]})},Eh=r=>y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:r}),kP=[{label:"Phone",value:Yr,href:Er,external:!1,icon:Eh(y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}))},{label:"Email (send photos)",value:"proplumbmd@gmail.com",href:"mailto:proplumbmd@gmail.com",external:!1,icon:Eh(y.jsxs(y.Fragment,{children:[y.jsx("path",{d:"M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M22 6L12 13L2 6",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]}))},{label:"Facebook",value:"facebook.com/jwathenplumber",href:"https://www.facebook.com/jwathenplumber",external:!0,icon:Eh(y.jsx("path",{d:"M21 11.5C21 16.1944 16.9706 20 12 20C10.7441 20 9.54924 19.761 8.46162 19.3361C7.81724 19.0843 7.08581 19.1416 6.48627 19.4891L4.85503 20.4354C4.30058 20.7573 3.65595 20.183 3.88219 19.5694C4.05315 19.1056 4.12076 18.6655 4.09579 18.1963C4.05389 17.4093 3.75438 16.666 3.32785 16.0029C2.47402 14.675 2 13.136 2 11.5C2 6.80558 6.02944 3 11 3C15.9706 3 20 6.80558 20 11.5Z",stroke:"#FEFEFF",strokeWidth:"2"}))}],Xa=()=>y.jsxs("section",{className:"cta-section",id:"contact",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .cta-section {
          width: 1600px;
          height: auto;
          flex: none;
          order: 9;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 60px 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          /* photo is 1200px native: show it at its own height on the right, never stretched past 1.2x */
          background:
            linear-gradient(90deg, #0A0A0A 0%, #0A0A0A 40%, rgba(10,10,10,0) 62%),
            url('./img/clawfoot-bath.webp') right center / auto min(100%, 1080px) no-repeat,
            #0A0A0A;
          box-sizing: border-box;
          border-radius: 32px;
          overflow: hidden;
        }

        @media (max-width: 900px) {
          .cta-section { background: url('./img/clawfoot-bath.webp') center / cover no-repeat, #0A0A0A !important; }
        }

        .cta-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.6) 50%, rgba(10, 10, 10, 0.2) 100%);
          z-index: 1;
        }

        .cta-content {
          position: relative;
          z-index: 2;
          width: 1440px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          align-items: center;
          gap: 60px;
        }

        /* Left Column */
        .cta-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          max-width: 900px;
        }

        .cta-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 70px;
          line-height: 90px;
          color: #FEFEFF;
          margin: 0 0 24px 0;
          letter-spacing: -1px;
        }

        .cta-title span {
          color: rgba(255, 255, 255, 0.5);
        }

        .cta-desc {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 18px;
          line-height: 28px;
          color: rgba(255, 255, 255, 0.8);
          margin: 0 0 40px 0;
          max-width: 500px;
        }

        .cta-call-btn {
          position: relative;
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 5px 15px 5px 54px;
          background: #D3262E;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          outline: none;
          transition: transform 0.2s;
          margin-bottom: 120px;
          min-height: 49px;
        }
        
        .cta-call-btn:hover {
          transform: scale(1.02);
        }

        .call-icon {
          position: absolute;
          left: 5px;
          top: 5px;
          width: 39px;
          height: 39px;
          background: #FEFEFF;
          border-radius: 8px;
          display: flex;
          align-items: center;
          transition: width 0.3s ease;
        }

        .call-icon svg {
          position: absolute;
          left: 12.5px;
          transition: left 0.3s ease;
        }

        .call-text {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 18px;
          color: #FEFEFF;
          position: relative;
          z-index: 2;
          transition: all 0.3s ease;
          transform: translateX(0);
        }

        .cta-call-btn:hover .call-icon {
          width: calc(100% - 10px);
        }
        
        .cta-call-btn:hover .call-icon svg {
          left: calc(100% - 26.5px);
        }

        .cta-call-btn:hover .call-text {
          color: #D3262E;
          transform: translateX(-39px);
        }

        .cta-trusted {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 16px;
        }

        .trusted-avatars {
          display: flex;
          flex-direction: row;
        }

        .trusted-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid transparent;
          margin-left: -10px;
          background-size: cover;
          background-position: center;
        }
        
        .trusted-avatar:first-child {
          margin-left: 0;
        }

        .trusted-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .trusted-stars {
          display: flex;
          gap: 3px;
        }

        .trusted-star {
          width: 8px;
          height: 8px;
          background: #2E6FD6;
          border-radius: 50%;
        }

        .trusted-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #FEFEFF;
          font-weight: 500;
        }

        /* Right Column (Form) */
        .cta-right {
          flex: 1;
          display: flex;
          justify-content: flex-end;
        }

        .glass-form {
          width: 100%;
          max-width: 480px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 32px;
          padding: 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          box-sizing: border-box;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
        }

        .form-header {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 8px;
        }

        .form-header-icon {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.15);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex: none;
        }

        .form-header-text {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-title {
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 22px;
          color: #FEFEFF;
          margin: 0;
        }

        .form-subtitle {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }

        .form-row {
          display: flex;
          gap: 16px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
          flex: 1;
        }

        .form-label {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 13px;
          color: #FEFEFF;
        }

        .input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0.7;
        }
        
        .input-icon-right {
          left: auto;
          right: 14px;
        }

        .glass-input {
          width: 100%;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 12px 12px 12px 40px;
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: #FEFEFF;
          box-sizing: border-box;
          outline: none;
          transition: background 0.2s, border 0.2s;
        }
        
        .glass-input::placeholder {
          color: rgba(255, 255, 255, 0.6);
        }

        .glass-input:focus {
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }

        .glass-select {
          appearance: none;
          cursor: pointer;
        }
        
        .glass-select option {
          background: #2B2A2B;
          color: #FEFEFF;
        }

        .glass-textarea {
          padding-top: 12px;
          resize: vertical;
          min-height: 80px;
        }

        .form-checkbox {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: -4px;
        }

        .checkbox-custom {
          width: 16px;
          height: 16px;
          background: #FEFEFF;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .checkbox-text {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.7);
        }

        .submit-btn {
          width: 100%;
          background: #FEFEFF;
          border: none;
          border-radius: 8px;
          padding: 14px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 15px;
          color: #3B5ADB;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 4px;
        }

        .submit-btn:hover {
          background: #F0F1F0;
        }

        .secure-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-top: 4px;
        }

        a.cta-call-btn, a.submit-btn { text-decoration: none; }
        .glass-link { display: flex; align-items: center; min-height: 46px; font-size: 16px !important; text-decoration: none; position: relative; overflow-wrap: anywhere; }
        .glass-link:hover { background: rgba(255,255,255,0.2); }
        .form-label { font-size: 14px !important; }
        .secure-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }
      `}),y.jsx("div",{className:"cta-overlay"}),y.jsxs("div",{className:"cta-content",children:[y.jsxs("div",{className:"cta-left",children:[y.jsxs("h2",{className:"cta-title",children:["Need A Plumber?",y.jsx("br",{}),y.jsx("span",{children:"Give Us A Call."})]}),y.jsx("p",{className:"cta-desc",children:"Repairs, well lines, water heaters and bathroom remodels, anywhere in Southern Maryland. Call, or email photos of the problem."}),y.jsxs("a",{href:Er,className:"cta-call-btn",children:[y.jsx("div",{className:"call-icon",children:y.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#D3262E"})})}),y.jsxs("span",{className:"call-text",children:["Call ",Yr]})]}),y.jsxs("div",{className:"cta-trusted",children:[y.jsxs("div",{className:"trusted-avatars","aria-hidden":"true",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/van.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/marble-shower.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/water-heater.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/excavation.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/double-vanity.webp')"}})]}),y.jsxs("div",{className:"trusted-info",children:[y.jsxs("div",{className:"trusted-stars",children:[y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"})]}),y.jsx("div",{className:"trusted-text",children:"96% recommend ProPlumb on Facebook"})]})]})]}),y.jsx("div",{className:"cta-right",children:y.jsxs("div",{className:"glass-form",children:[y.jsxs("div",{className:"form-header",children:[y.jsx("div",{className:"form-header-icon",children:y.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M14.7 6.3L16.1 7.7L9.4 14.4C9.1 14.7 8.6 14.7 8.3 14.4L7.6 13.7C7.3 13.4 7.3 12.9 7.6 12.6L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M14.7 6.3L18.4 2.6C18.8 2.2 19.4 2.2 19.8 2.6L21.4 4.2C21.8 4.6 21.8 5.2 21.4 5.6L17.7 9.3L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M9.4 14.4L2.6 21.2C2.2 21.6 2.2 22.2 2.6 22.6L4.2 24.2C4.6 24.6 5.2 24.6 5.6 24.2L12.4 17.4L9.4 14.4Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsxs("div",{className:"form-header-text",children:[y.jsx("h3",{className:"form-title",children:"Reach ProPlumb"}),y.jsx("p",{className:"form-subtitle",children:"Call, email photos, or message us on Facebook."})]})]}),kP.map(r=>y.jsxs("div",{className:"form-group",children:[y.jsx("span",{className:"form-label",children:r.label}),y.jsxs("a",{className:"glass-input glass-link",href:r.href,...r.external?{target:"_blank",rel:"noopener noreferrer"}:{},children:[y.jsx("span",{className:"input-icon","aria-hidden":"true",children:r.icon}),r.value]})]},r.label)),y.jsxs("a",{href:Er,className:"submit-btn",children:["Call ",Yr,y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M5 12H19",stroke:"#2E6FD6",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M12 5L19 12L12 19",stroke:"#2E6FD6",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),y.jsx("div",{className:"secure-info",children:y.jsx("span",{className:"secure-text",children:"Valley Lee, MD 20692 · Serving all of Southern Maryland"})})]})})]})]}),EP=()=>y.jsxs("footer",{className:"footer-outer",children:[y.jsxs("div",{className:"footer-section",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

        .footer-section {
          width: 1600px;
          background: #FEFEFF;
          flex: none;
          order: 10;
          flex-grow: 0;
          position: relative;
          margin: 0 auto;
          padding: 100px 80px 60px 80px;
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          box-sizing: border-box;
          border-top: 1px solid #EBEAEB;
        }

        /* Left Column */
        .footer-left {
          display: flex;
          flex-direction: column;
          max-width: 500px;
        }

        .footer-logo-area {
          margin-bottom: 60px;
        }

        .footer-logo-img {
          height: 32px;
          width: auto;
          margin-bottom: 16px;
          display: block;
        }

        .footer-address {
          font-family: 'Inter', sans-serif;
          font-weight: 400;
          font-size: 14px;
          line-height: 22px;
          color: #676667;
        }

        .newsletter-section {
          margin-bottom: 80px;
        }

        .newsletter-title {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 500;
          font-size: 48px;
          line-height: 52px;
          color: #1B1A1B;
          margin: 0 0 24px 0;
          letter-spacing: -1px;
        }

        .newsletter-form {
          position: relative;
          display: flex;
          align-items: center;
          background: #F4F2ED;
          border-radius: 40px;
          padding: 6px;
          margin-bottom: 16px;
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 12px 20px;
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          color: #1B1A1B;
          outline: none;
        }

        .newsletter-input::placeholder {
          color: #8D8D8C;
        }

        .newsletter-btn {
          background: #D3262E;
          border: none;
          border-radius: 30px;
          padding: 12px 24px;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          font-size: 14px;
          color: #FEFEFF;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
        }
        
        .newsletter-btn:hover {
          background: #A81E25;
        }

        .newsletter-dot {
          width: 6px;
          height: 6px;
          background: #FEFEFF;
          border-radius: 50%;
        }

        .newsletter-agreement {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .agreement-checkbox {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #F4F2ED;
          border: 1px solid #E0E1E1;
        }

        .agreement-text {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #676667;
        }
        
        .agreement-text a {
          color: #D3262E;
          text-decoration: underline;
        }

        .footer-bottom-left {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        
        .footer-bottom-group {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .group-title {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          font-weight: 600;
          color: #8D8D8C;
          text-transform: capitalize;
        }

        .social-icons {
          display: flex;
          gap: 12px;
        }

        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #F4F2ED;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #1B1A1B;
          text-decoration: none;
          transition: background 0.2s, color 0.2s;
        }
        
        .social-icon:hover {
          background: #D3262E;
          color: #FEFEFF;
        }

        .legal-links {
          display: flex;
          gap: 24px;
        }

        .legal-link {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          color: #1B1A1B;
          text-decoration: none;
          font-weight: 500;
        }

        /* Right Column */
        .footer-right {
          display: flex;
          flex-direction: column;
          max-width: 500px;
          padding-top: 10px;
        }

        .footer-quote {
          font-family: 'Hubot Sans', sans-serif;
          font-weight: 400;
          font-size: 32px;
          line-height: 40px;
          color: #676667;
          margin: 0 0 40px 0;
          letter-spacing: -0.5px;
        }

        .footer-quote strong {
          color: #1B1A1B;
          font-weight: 500;
        }

        .footer-author {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 60px;
        }

        .footer-author-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: url('./img/owner-van.webp');
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .author-badge {
          position: absolute;
          width: 14px;
          height: 14px;
          background: #D3262E;
          border-radius: 50%;
          border: 2px solid #FEFEFF;
          bottom: -2px;
          right: -2px;
        }

        .author-info {
          display: flex;
          flex-direction: column;
        }

        .author-name {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #1B1A1B;
        }

        .author-role {
          font-family: 'Inter', sans-serif;
          font-size: 12px;
          color: #8D8D8C;
        }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 12px;
          margin-bottom: 80px;
        }

        .contact-phone {
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 500;
          color: #676667;
        }

        .contact-email-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .email-icon {
          width: 32px;
          height: 32px;
          background: #D3262E;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-email {
          font-family: 'Hubot Sans', sans-serif;
          font-size: 24px;
          font-weight: 500;
          color: #1B1A1B;
        }

        .nav-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .nav-bullet {
          width: 6px;
          height: 6px;
          background: #1B1A1B;
          border-radius: 50%;
        }

        .nav-link {
          font-family: 'Inter', sans-serif;
          font-size: 24px;
          font-weight: 500;
          color: #1B1A1B;
          text-decoration: none;
          letter-spacing: -0.5px;
          transition: color 0.2s;
        }
        
        .footer-wordmark { display: inline-flex; min-height: 44px; align-items: center; margin-bottom: 8px; font-family: 'Hubot Sans', sans-serif; font-weight: 800; font-style: italic; font-size: 28px; color: #1B1A1B; text-decoration: none; }
        a.newsletter-input, a.newsletter-btn, a.contact-phone, a.contact-email { text-decoration: none; }
        a.newsletter-input { display: flex; align-items: center; min-height: 44px; font-family: 'Hubot Sans', sans-serif; font-size: 22px; font-weight: 500; }
        a.newsletter-btn { min-height: 44px; }
        a.contact-phone { font-size: 18px; color: #1B1A1B; display: inline-flex; min-height: 44px; align-items: center; }
        .agreement-text { font-size: 15px !important; }
        .agreement-text a { color: #A81E25 !important; display: inline-block; padding: 4px 0; min-height: 24px; line-height: 16px; }
        .nav-link { display: inline-flex; min-height: 44px; align-items: center; }
        .footer-concept-note { width: 100%; font-family: 'Inter', sans-serif; font-size: 14px; color: #676667; border-top: 1px solid #EBEAEB; padding: 20px 80px 28px; box-sizing: border-box; max-width: 1600px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
        .nav-link:hover {
          color: #D3262E;
        }
      `}),y.jsxs("div",{className:"footer-left",children:[y.jsxs("div",{className:"footer-logo-area",children:[y.jsxs("a",{href:"#/",className:"footer-wordmark","aria-label":"ProPlumb, LLC home",children:[y.jsx("span",{style:{color:"#D3262E"},children:"Pro"}),y.jsx("span",{style:{color:"#2E6FD6"},children:"Plumb"}),", LLC"]}),y.jsxs("div",{className:"footer-address",children:["Valley Lee, MD 20692",y.jsx("br",{}),"Serving all of Southern Maryland"]})]}),y.jsxs("div",{className:"newsletter-section",children:[y.jsxs("h2",{className:"newsletter-title",children:["Give us a call for",y.jsx("br",{}),"all your plumbing needs."]}),y.jsxs("div",{className:"newsletter-form",children:[y.jsx("a",{href:Er,className:"newsletter-input",children:Yr}),y.jsxs("a",{href:Er,className:"newsletter-btn",children:["Call ",y.jsx("span",{className:"newsletter-dot"})]})]}),y.jsx("div",{className:"newsletter-agreement",children:y.jsxs("span",{className:"agreement-text",children:["Or email photos of the job to ",y.jsx("a",{href:"mailto:proplumbmd@gmail.com",children:"proplumbmd@gmail.com"}),"."]})})]}),y.jsxs("div",{className:"footer-bottom-left",children:[y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"Socials"}),y.jsx("div",{className:"social-icons",children:y.jsx("a",{href:"https://www.facebook.com/jwathenplumber",className:"social-icon",target:"_blank",rel:"noopener noreferrer","aria-label":"ProPlumb on Facebook",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 16.991 5.657 21.128 10.438 21.881V14.89H7.898V12H10.438V9.797C10.438 7.274 11.984 5.922 14.125 5.922C15.195 5.922 16.32 6.117 16.32 6.117V8.531H15.086C13.875 8.531 13.5 9.281 13.5 10.039V12H16.203L15.773 14.89H13.5V21.881C18.343 21.128 22 16.991 22 12Z",fill:"currentColor"})})})})]}),y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"Licences"}),y.jsxs("div",{className:"legal-links",children:[y.jsx("span",{className:"legal-link",children:"MD Master Plumber 70428"}),y.jsx("span",{className:"legal-link",children:"Calvert County 01415"})]})]})]})]}),y.jsxs("div",{className:"footer-right",children:[y.jsxs("h3",{className:"footer-quote",children:["Well lines, water heaters, clogged drains, new bathrooms. ",y.jsx("strong",{children:"One local crew, all over Southern Maryland."})]}),y.jsxs("div",{className:"footer-author",children:[y.jsx("div",{className:"footer-author-avatar",children:y.jsx("div",{className:"author-badge"})}),y.jsxs("div",{className:"author-info",children:[y.jsx("span",{className:"author-name",children:"ProPlumb, LLC"}),y.jsx("span",{className:"author-role",children:"Master Plumber & Gas Fitter"})]})]}),y.jsxs("div",{className:"footer-contact",children:[y.jsx("a",{className:"contact-phone",href:Er,children:Yr}),y.jsxs("div",{className:"contact-email-row",children:[y.jsx("div",{className:"email-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#FEFEFF",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#FEFEFF",strokeWidth:"2"})]})}),y.jsx("a",{className:"contact-email",href:"mailto:proplumbmd@gmail.com",children:"proplumbmd@gmail.com"})]})]}),y.jsxs("div",{className:"footer-nav",children:[y.jsx("span",{className:"group-title",style:{marginBottom:"16px",display:"block"},children:"Navigation"}),y.jsx("ul",{className:"nav-list",children:Cw.filter(r=>r.href!=="#/").map(r=>y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:r.href,className:"nav-link",children:r.label})]},r.href))})]})]})]}),y.jsxs("div",{className:"footer-concept-note",children:[y.jsx("span",{children:"Design concept by Websmith for ProPlumb, LLC. Not the official site."}),y.jsx("span",{children:"Photos and reviews from ProPlumb's Facebook page."})]})]});var Kv="1.3.32";function Pw(r,e,n){return Math.max(r,Math.min(e,n))}function TP(r,e,n){return(1-n)*r+n*e}function CP(r,e,n,i){return TP(r,e,1-Math.exp(-n*i))}function qv(r,e){return(r%e+e)%e}const PP=.05;var MP=class{constructor(){ne(this,"isRunning",!1);ne(this,"value",0);ne(this,"from",0);ne(this,"to",0);ne(this,"currentTime",0);ne(this,"lerp");ne(this,"duration");ne(this,"easing");ne(this,"onUpdate")}advance(r){var n;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const i=Pw(0,this.currentTime/this.duration,1);e=i>=1;const o=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=CP(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<PP&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(n=this.onUpdate)==null||n.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:n,duration:i,easing:o,onStart:l,onUpdate:u}){this.from=this.value=r,this.to=e,this.lerp=n,this.duration=i,this.easing=o,this.currentTime=0,this.isRunning=!0,l==null||l(),this.onUpdate=u}};function jP(r,e){let n;return function(...i){clearTimeout(n),n=setTimeout(()=>{n=void 0,r.apply(this,i)},e)}}var FP=class{constructor(r,e,{autoResize:n=!0,debounce:i=250}={}){ne(this,"wrapper");ne(this,"content");ne(this,"width",0);ne(this,"height",0);ne(this,"scrollHeight",0);ne(this,"scrollWidth",0);ne(this,"debouncedResize");ne(this,"wrapperResizeObserver");ne(this,"contentResizeObserver");ne(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ne(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ne(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,n&&(this.debouncedResize=jP(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Mw=class{constructor(){ne(this,"events",{})}emit(r,...e){var i;const n=this.events[r]||[];for(let o=0,l=n.length;o<l;o++)(i=n[o])==null||i.call(n,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}}off(r,e){var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}destroy(){this.events={}}};const Qv=40,NP=.875,DP=new Set(["button","checkbox","image","reset","submit"]);function RP(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&DP.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function LP({key:r,shiftKey:e},n,i,o){if(e&&r!==" ")return;const l=n*NP;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:Qv};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:Qv,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-l};if(r==="PageDown")return{deltaX:0,deltaY:l};if(r===" ")return{deltaX:0,deltaY:e?-l:l};if(r==="Home")return{deltaX:0,deltaY:-i};if(r==="End")return{deltaX:0,deltaY:o-i}}const AP=100/6,es={passive:!1};function Zv(r,e){return r===1?AP:r===2?e:1}var zP=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){ne(this,"element");ne(this,"options");ne(this,"touchStart",{x:0,y:0});ne(this,"lastDelta",{x:0,y:0});ne(this,"window",{width:0,height:0});ne(this,"emitter",new Mw);ne(this,"onTouchStart",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});ne(this,"onTouchMove",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:i,y:o},this.emitter.emit("scroll",{deltaX:i,deltaY:o,event:r})});ne(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});ne(this,"onWheel",r=>{const{deltaMode:e}=r;let{deltaX:n,deltaY:i}=r;const o=Zv(e,this.window.width),l=Zv(e,this.window.height);n*=o,i*=l,n*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});ne(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,es),this.element.addEventListener("touchstart",this.onTouchStart,es),this.element.addEventListener("touchmove",this.onTouchMove,es),this.element.addEventListener("touchend",this.onTouchEnd,es)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,es),this.element.removeEventListener("touchstart",this.onTouchStart,es),this.element.removeEventListener("touchmove",this.onTouchMove,es),this.element.removeEventListener("touchend",this.onTouchEnd,es)}};const Jv=r=>Math.min(1,1.001-2**(-10*r)),Ga=new WeakMap;var OP=class jw{constructor({wrapper:e=window,content:n=document.documentElement,eventsTarget:i=e,smoothWheel:o=!0,syncTouch:l=!1,syncTouchLerp:u=.075,touchInertiaExponent:c=1.7,duration:d,easing:p,lerp:m=.1,infinite:v=!1,orientation:x="vertical",gestureOrientation:w=x==="horizontal"?"both":"vertical",touchMultiplier:b=1,wheelMultiplier:S=1,autoResize:k=!0,prevent:C,virtualScroll:M,overscroll:j=!0,autoRaf:P=!1,anchors:L=!1,autoToggle:O=!1,allowNestedScroll:R=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:W=I,stopInertiaOnNavigate:z=!1,respectReducedMotion:J=!0,smoothKeyboard:Y=!1}={}){ne(this,"_isScrolling",!1);ne(this,"_isStopped",!1);ne(this,"_isLocked",!1);ne(this,"_isManuallyLocked",!1);ne(this,"_preventNextNativeScrollEvent",!1);ne(this,"_resetVelocityTimeout",null);ne(this,"_rafId",null);ne(this,"_isDraggingSelection",!1);ne(this,"_pressedNode",null);ne(this,"nestedInstances",new Set);ne(this,"_nestedSweepFrame",0);ne(this,"_adopter",null);ne(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ne(this,"isTouching");ne(this,"isIos");ne(this,"time",0);ne(this,"userData",{});ne(this,"lastVelocity",0);ne(this,"velocity",0);ne(this,"direction",0);ne(this,"options");ne(this,"targetScroll");ne(this,"animatedScroll");ne(this,"animate",new MP);ne(this,"emitter",new Mw);ne(this,"dimensions");ne(this,"virtualScroll");ne(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});ne(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ne(this,"onTransitionEnd",e=>{var n;(n=e.propertyName)!=null&&n.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});ne(this,"onClick",e=>{const n=e.composedPath().flatMap(o=>{if(!(o instanceof HTMLAnchorElement&&o.href))return[];try{return[new URL(o.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){const o=n.find(l=>i.host===l.host&&i.pathname===l.pathname&&l.hash);if(o){const l=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:u}=o,c=document.getElementById(u.slice(1))?u:u.replace(/(?:%[\da-f]{2})+/gi,d=>{try{return decodeURIComponent(d)}catch{return d}});this.scrollTo(c,l);return}}if(this.options.stopInertiaOnNavigate&&n.some(o=>i.host===o.host&&i.pathname!==o.pathname)){this.internalReset();return}});ne(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});ne(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});ne(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});ne(this,"onKeyDown",e=>{var l;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let n=e.composedPath();if(RP(n[0],e.key))return;const i=(l=this._pressedNode)==null?void 0:l.deref();if(n[0]===document.body&&(i!=null&&i.isConnected)){n=[];for(let u=i;u;u=u.parentNode??u.host??null)n.push(u)}if(!n.includes(this.rootElement)||this.prefersReducedMotion)return;const o=LP(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?qv(this.targetScroll,this.limit):this.targetScroll,this.limit);o&&this.onVirtualScroll({...o,event:e},n)});ne(this,"onVirtualScroll",(e,n=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:i,deltaY:o,event:l}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:o,event:l}),l.ctrlKey||l.lenisStopPropagation)return;const u=l.type.includes("touch"),c=l.type.includes("wheel"),d=l.type==="keydown";if(u&&this.isIos&&(l.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(l)),this._isDraggingSelection)){l.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=l.type==="touchstart"||l.type==="touchmove";const p=i===0&&o===0;if(this.options.syncTouch&&u&&l.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const m=this.options.gestureOrientation==="vertical"&&o===0||this.options.gestureOrientation==="horizontal"&&i===0,v=this.options.allowNestedScroll==="smooth";if(p||m&&!v)return;const x=Math.abs(i)>=Math.abs(o)?"horizontal":"vertical";if(this._adopter&&x!==(this.isHorizontal?"horizontal":"vertical"))return;const w=n.slice(0,n.indexOf(this.rootElement)),b=this.options.prevent,S=O=>{var R,I,W,z,J,Y;return typeof b=="function"&&(b==null?void 0:b(O))||((R=O.hasAttribute)==null?void 0:R.call(O,"data-lenis-prevent"))||x==="vertical"&&((I=O.hasAttribute)==null?void 0:I.call(O,"data-lenis-prevent-vertical"))||x==="horizontal"&&((W=O.hasAttribute)==null?void 0:W.call(O,"data-lenis-prevent-horizontal"))||u&&((z=O.hasAttribute)==null?void 0:z.call(O,"data-lenis-prevent-touch"))||c&&((J=O.hasAttribute)==null?void 0:J.call(O,"data-lenis-prevent-wheel"))||d&&((Y=O.hasAttribute)==null?void 0:Y.call(O,"data-lenis-prevent-keyboard"))},k=w.find(O=>O instanceof HTMLElement&&(S(O)||(this.options.allowNestedScroll||d)&&this.hasNestedScroll(O,{deltaX:i,deltaY:o})));if(k){v&&(c&&this.options.smoothWheel||u&&this.options.syncTouch)&&!w.slice(w.indexOf(k)).some(O=>O instanceof HTMLElement&&S(O))&&this.isNestedAdoptable(k)&&this.adoptNestedScroller(k,e);return}if(m)return;const C=this.options.syncTouch&&u||this.options.smoothWheel&&c||d,M=!C&&l.type==="touchmove"&&!l.cancelable;if(this.isStopped||this.isLocked&&!M){l.cancelable&&l.preventDefault();return}if(!C){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),l.lenisStopPropagation=!0;return}let j=o;this.options.gestureOrientation==="both"?j=Math.abs(o)>Math.abs(i)?o:i:this.options.gestureOrientation==="horizontal"&&(j=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?j:o)>0||this.animatedScroll===this.limit&&(this._adopter?j:o)<0))&&(l.lenisStopPropagation=!0),l.cancelable&&l.preventDefault();const P=u&&this.options.syncTouch,L=u&&l.type==="touchend";L&&(j=Math.sign(j)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+j,{programmatic:!1,...P?{lerp:L?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ne(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});ne(this,"raf",e=>{const n=this.time||e;if(this.time=e,this.animate.advance((e-n)*.001),this.nestedInstances.size>0){for(const i of this.nestedInstances)i.time=n,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Kv,window.lenis||(window.lenis={}),window.lenis.version=Kv,x==="horizontal"&&(window.lenis.horizontal=!0),l===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof d=="number"&&typeof p!="function"?p=Jv:typeof p=="function"&&typeof d!="number"&&(d=1),this.options={wrapper:e,content:n,eventsTarget:i,smoothWheel:o,syncTouch:l,syncTouchLerp:u,touchInertiaExponent:c,duration:d,easing:p,lerp:m,infinite:v,gestureOrientation:w,orientation:x,touchMultiplier:b,wheelMultiplier:S,autoResize:k,prevent:C,virtualScroll:M,overscroll:j,autoRaf:P,anchors:L,autoToggle:O,allowNestedScroll:R,naiveDimensions:W,stopInertiaOnNavigate:z,respectReducedMotion:J,smoothKeyboard:Y},this.dimensions=new FP(e,n,{autoResize:k}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new zP(i,{touchMultiplier:b,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ga.set(this.rootElement,this)}static get(e){return Ga.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ga.get(this.rootElement)===this&&Ga.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,n){return this.emitter.on(e,n)}off(e,n){return this.emitter.off(e,n)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const n=window.getSelection();if(!n||n.isCollapsed||n.rangeCount===0)return!1;const i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;const o=n.getRangeAt(0).getClientRects();if(o.length===0)return!1;const l=o[0],u=o[o.length-1],c=40,d=Math.hypot(i.clientX-l.left,i.clientY-l.top)<=c,p=Math.hypot(i.clientX-u.right,i.clientY-u.bottom)<=c;return d||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:n=0,immediate:i=!1,lock:o=!1,programmatic:l=!0,lerp:u=l?this.options.lerp:void 0,duration:c=l?this.options.duration:void 0,easing:d=l?this.options.easing:void 0,onStart:p,onComplete:m,force:v=!1,userData:x}={}){if(this.prefersReducedMotion&&(l?i=!0:(u=1,c=void 0,d=void 0)),(this.isStopped||this._isLocked)&&!v)return;let w=e,b=n;if(typeof w=="string"&&["top","left","start","#"].includes(w))w=0;else if(typeof w=="string"&&["bottom","right","end"].includes(w))w=this.limit;else{let S=null;if(typeof w=="string"?(S=w.startsWith("#")?document.getElementById(w.slice(1)):document.querySelector(w),S||(w==="#top"?w=0:console.warn("Lenis: Target not found",w))):w instanceof Element&&(S=w),S){if(this.options.wrapper!==window){const L=this.rootElement.getBoundingClientRect();b-=this.isHorizontal?L.left:L.top}const k=S.getBoundingClientRect(),C=getComputedStyle(S),M=this.isHorizontal?Number.parseFloat(C.scrollMarginLeft):Number.parseFloat(C.scrollMarginTop),j=getComputedStyle(this.rootElement),P=this.isHorizontal?Number.parseFloat(j.scrollPaddingLeft):Number.parseFloat(j.scrollPaddingTop);w=(this.isHorizontal?k.left:k.top)+this.animatedScroll-(Number.isNaN(M)?0:M)-(Number.isNaN(P)?0:P)}}if(typeof w=="number"){if(w+=b,this.options.infinite){if(l){this.targetScroll=this.animatedScroll=this.scroll;const S=w-this.animatedScroll;S>this.limit/2?w-=this.limit:S<-this.limit/2&&(w+=this.limit)}}else w=Pw(0,w,this.limit);if(w===this.targetScroll){p==null||p(this),m==null||m(this);return}if(this.userData=x??{},i){this.animatedScroll=this.targetScroll=w,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}l||(this.targetScroll=w),typeof c=="number"&&typeof d!="function"?d=Jv:typeof d=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,w,{duration:c,easing:d,lerp:u,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",p==null||p(this)},onUpdate:(S,k)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),l&&(this.targetScroll=S),k||this.emit(),k&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ga.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,n){var p;const i=getComputedStyle(e),o=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,l=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,u=o&&!l?"horizontal":"vertical",c=(p=window.lenis)==null?void 0:p.horizontal,d=new jw({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:u,gestureOrientation:u,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});d._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(d),n.event.type.includes("touch")&&(d.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,d.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,d.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,d.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),d.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:n,deltaY:i}){const o=Date.now();e._lenis||(e._lenis={});const l=e._lenis;let u,c,d,p,m,v,x,w,b,S;if(o-(l.time??0)>2e3){l.time=Date.now();const R=window.getComputedStyle(e);if(l.computedStyle=R,u=["auto","overlay","scroll"].includes(R.overflowX),c=["auto","overlay","scroll"].includes(R.overflowY),m=["auto"].includes(R.overscrollBehaviorX),v=["auto"].includes(R.overscrollBehaviorY),l.hasOverflowX=u,l.hasOverflowY=c,!(u||c))return!1;x=e.scrollWidth,w=e.scrollHeight,b=e.clientWidth,S=e.clientHeight,d=x>b,p=w>S,l.isScrollableX=d,l.isScrollableY=p,l.scrollWidth=x,l.scrollHeight=w,l.clientWidth=b,l.clientHeight=S,l.hasOverscrollBehaviorX=m,l.hasOverscrollBehaviorY=v}else d=l.isScrollableX,p=l.isScrollableY,u=l.hasOverflowX,c=l.hasOverflowY,x=l.scrollWidth,w=l.scrollHeight,b=l.clientWidth,S=l.clientHeight,m=l.hasOverscrollBehaviorX,v=l.hasOverscrollBehaviorY;if(!(u&&d||c&&p))return!1;const k=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";let C,M,j,P,L,O;if(k==="horizontal")C=Math.round(e.scrollLeft),M=x-b,j=n,P=u,L=d,O=m;else if(k==="vertical")C=Math.round(e.scrollTop),M=w-S,j=i,P=c,L=p,O=v;else return!1;return!O&&(C>=M||C<=0)?!0:(j>0?C<M:C>0)&&P&&L}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?qv(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Ei(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Fw(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ur={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ml={duration:.5,overwrite:!1,delay:0},hm,en,at,Tr=1e8,Ge=1/Tr,hp=Math.PI*2,IP=hp/4,VP=0,Nw=Math.sqrt,BP=Math.cos,WP=Math.sin,Gt=function(e){return typeof e=="string"},xt=function(e){return typeof e=="function"},Fi=function(e){return typeof e=="number"},pm=function(e){return typeof e>"u"},hi=function(e){return typeof e=="object"},Wn=function(e){return e!==!1},mm=function(){return typeof window<"u"},uc=function(e){return xt(e)||Gt(e)},Dw=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},hn=Array.isArray,HP=/random\([^)]+\)/g,UP=/,\s*/g,ex=/(?:-?\.?\d|\.)+/gi,Rw=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ho=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Th=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Lw=/[+-]=-?[.\d]+/,$P=/[^,'"\[\]\s]+/gi,YP=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dt,si,pp,gm,cr={},qc={},Aw,zw=function(e){return(qc=ra(e,cr))&&Yn},ym=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},jl=function(e,n){return!n&&console.warn(e)},Ow=function(e,n){return e&&(cr[e]=n)&&qc&&(qc[e]=n)||cr},Fl=function(){return 0},XP={suppressEvents:!0,isStart:!0,kill:!1},Mc={suppressEvents:!0,kill:!1},GP={suppressEvents:!0},vm={},us=[],mp={},Iw,rr={},Ch={},tx=30,jc=[],xm="",wm=function(e){var n=e[0],i,o;if(hi(n)||xt(n)||(e=[e]),!(i=(n._gsap||{}).harness)){for(o=jc.length;o--&&!jc[o].targetTest(n););i=jc[o]}for(o=e.length;o--;)e[o]&&(e[o]._gsap||(e[o]._gsap=new a_(e[o],i)))||e.splice(o,1);return e},Ks=function(e){return e._gsap||wm(Cr(e))[0]._gsap},Vw=function(e,n,i){return(i=e[n])&&xt(i)?e[n]():pm(i)&&e.getAttribute&&e.getAttribute(n)||i},Hn=function(e,n){return(e=e.split(",")).forEach(n)||e},kt=function(e){return Math.round(e*1e5)/1e5||0},ft=function(e){return Math.round(e*1e7)/1e7||0},Yo=function(e,n){var i=n.charAt(0),o=parseFloat(n.substr(2));return e=parseFloat(e),i==="+"?e+o:i==="-"?e-o:i==="*"?e*o:e/o},KP=function(e,n){for(var i=n.length,o=0;e.indexOf(n[o])<0&&++o<i;);return o<i},Qc=function(){var e=us.length,n=us.slice(0),i,o;for(mp={},us.length=0,i=0;i<e;i++)o=n[i],o&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)},_m=function(e){return!!(e._initted||e._startAt||e.add)},Bw=function(e,n,i,o){us.length&&!en&&Qc(),e.render(n,i,!!(en&&n<0&&_m(e))),us.length&&!en&&Qc()},Ww=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match($P).length<2?n:Gt(e)?e.trim():e},Hw=function(e){return e},fr=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},qP=function(e){return function(n,i){for(var o in i)o in n||o==="duration"&&e||o==="ease"||(n[o]=i[o])}},ra=function(e,n){for(var i in n)e[i]=n[i];return e},nx=function r(e,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=hi(n[i])?r(e[i]||(e[i]={}),n[i]):n[i]);return e},Zc=function(e,n){var i={},o;for(o in e)o in n||(i[o]=e[o]);return i},ml=function(e){var n=e.parent||dt,i=e.keyframes?qP(hn(e.keyframes)):fr;if(Wn(e.inherit))for(;n;)i(e,n.vars.defaults),n=n.parent||n._dp;return e},QP=function(e,n){for(var i=e.length,o=i===n.length;o&&i--&&e[i]===n[i];);return i<0},Uw=function(e,n,i,o,l){var u=e[o],c;if(l)for(c=n[l];u&&u[l]>c;)u=u._prev;return u?(n._next=u._next,u._next=n):(n._next=e[i],e[i]=n),n._next?n._next._prev=n:e[o]=n,n._prev=u,n.parent=n._dp=e,n},gf=function(e,n,i,o){i===void 0&&(i="_first"),o===void 0&&(o="_last");var l=n._prev,u=n._next;l?l._next=u:e[i]===n&&(e[i]=u),u?u._prev=l:e[o]===n&&(e[o]=l),n._next=n._prev=n.parent=null},ps=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qs=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},ZP=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},gp=function(e,n,i,o){return e._startAt&&(en?e._startAt.revert(Mc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,o))},JP=function r(e){return!e||e._ts&&r(e.parent)},rx=function(e){return e._repeat?ia(e._tTime,e=e.duration()+e._rDelay)*e:0},ia=function(e,n){var i=Math.floor(e=ft(e/n));return e&&i===e?i-1:i},Jc=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},yf=function(e){return e._end=ft(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ge)||0))},vf=function(e,n){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=ft(i._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),yf(e),i._dirty||qs(i,e)),e},$w=function(e,n){var i;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(i=Jc(e.rawTime(),n),(!n._dur||$l(0,n.totalDuration(),i)-n._tTime>Ge)&&n.render(i,!0)),qs(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ge}},li=function(e,n,i,o){return n.parent&&ps(n),n._start=ft((Fi(i)?i:!i&&ef(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==dt?_r(e,i,n):e._time)+n._delay),n._end=ft(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),Uw(e,n,"_first","_last",e._sort?"_start":0),ef(n)||(e._recent=n),o||$w(e,n),e._ts<0&&vf(e,e._tTime),e},Yw=function(e,n){return(cr.ScrollTrigger||ym("scrollTrigger",n))&&cr.ScrollTrigger.create(n,e)},Xw=function(e,n,i,o,l){if(bm(e,n,l),!e._initted)return 1;if(!i&&e._pt&&!en&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Iw!==sr.frame)return us.push(e),e._lazy=[l,o],1},e3=function r(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||r(n))},ef=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},t3=function(e,n,i,o){var l=e.ratio,u=n<0||!n&&(!e._start&&e3(e)&&!(!e._initted&&ef(e))||(e._ts<0||e._dp._ts<0)&&!ef(e))?0:1,c=e._rDelay,d=0,p,m,v;if(c&&e._repeat&&(d=$l(0,e._tDur,n),m=ia(d,c),e._yoyo&&m&1&&(u=1-u),m!==ia(e._tTime,c)&&(l=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==l||en||o||e._zTime===Ge||!n&&e._zTime){if(!e._initted&&Xw(e,n,o,i,d))return;for(v=e._zTime,e._zTime=n||(i?Ge:0),i||(i=n&&!v),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=d,p=e._pt;p;)p.r(u,p.d),p=p._next;n<0&&gp(e,n,i,!0),e._onUpdate&&!i&&or(e,"onUpdate"),d&&e._repeat&&!i&&e.parent&&or(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===u&&(u&&ps(e,1),!i&&!en&&(or(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},n3=function(e,n,i){var o;if(i>n)for(o=e._first;o&&o._start<=i;){if(o.data==="isPause"&&o._start>n)return o;o=o._next}else for(o=e._last;o&&o._start>=i;){if(o.data==="isPause"&&o._start<n)return o;o=o._prev}},sa=function(e,n,i,o){var l=e._repeat,u=ft(n)||0,c=e._tTime/e._tDur;return c&&!o&&(e._time*=u/e._dur),e._dur=u,e._tDur=l?l<0?1e10:ft(u*(l+1)+e._rDelay*l):u,c>0&&!o&&vf(e,e._tTime=e._tDur*c),e.parent&&yf(e),i||qs(e.parent,e),e},ix=function(e){return e instanceof In?qs(e):sa(e,e._dur)},r3={_start:0,endTime:Fl,totalDuration:Fl},_r=function r(e,n,i){var o=e.labels,l=e._recent||r3,u=e.duration()>=Tr?l.endTime(!1):e._dur,c,d,p;return Gt(n)&&(isNaN(n)||n in o)?(d=n.charAt(0),p=n.substr(-1)==="%",c=n.indexOf("="),d==="<"||d===">"?(c>=0&&(n=n.replace(/=/,"")),(d==="<"?l._start:l.endTime(l._repeat>=0))+(parseFloat(n.substr(1))||0)*(p?(c<0?l:i).totalDuration()/100:1)):c<0?(n in o||(o[n]=u),o[n]):(d=parseFloat(n.charAt(c-1)+n.substr(c+1)),p&&i&&(d=d/100*(hn(i)?i[0]:i).totalDuration()),c>1?r(e,n.substr(0,c-1),i)+d:u+d)):n==null?u:+n},gl=function(e,n,i){var o=Fi(n[1]),l=(o?2:1)+(e<2?0:1),u=n[l],c,d;if(o&&(u.duration=n[1]),u.parent=i,e){for(c=u,d=i;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=Wn(d.vars.inherit)&&d.parent;u.immediateRender=Wn(c.immediateRender),e<2?u.runBackwards=1:u.startAt=n[l-1]}return new Ft(n[0],u,n[l+1])},xs=function(e,n){return e||e===0?n(e):n},$l=function(e,n,i){return i<e?e:i>n?n:i},fn=function(e,n){return!Gt(e)||!(n=YP.exec(e))?"":n[1]},i3=function(e,n,i){return xs(i,function(o){return $l(e,n,o)})},yp=[].slice,Gw=function(e,n){return e&&hi(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&hi(e[0]))&&!e.nodeType&&e!==si},s3=function(e,n,i){return i===void 0&&(i=[]),e.forEach(function(o){var l;return Gt(o)&&!n||Gw(o,1)?(l=i).push.apply(l,Cr(o)):i.push(o)})||i},Cr=function(e,n,i){return at&&!n&&at.selector?at.selector(e):Gt(e)&&!i&&(pp||!oa())?yp.call((n||gm).querySelectorAll(e),0):hn(e)?s3(e,i):Gw(e)?yp.call(e,0):e?[e]:[]},vp=function(e){return e=Cr(e)[0]||jl("Invalid scope")||{},function(n){var i=e.current||e.nativeElement||e;return Cr(n,i.querySelectorAll?i:i===e?jl("Invalid scope")||gm.createElement("div"):e)}},Kw=function(e){return e.sort(function(){return .5-Math.random()})},qw=function(e){if(xt(e))return e;var n=hi(e)?e:{each:e},i=Qs(n.ease),o=n.from||0,l=parseFloat(n.base)||0,u={},c=o>0&&o<1,d=isNaN(o)||c,p=n.axis,m=o,v=o;return Gt(o)?m=v={center:.5,edges:.5,end:1}[o]||0:!c&&d&&(m=o[0],v=o[1]),function(x,w,b){var S=(b||n).length,k=u[S],C,M,j,P,L,O,R,I,W;if(!k){if(W=n.grid==="auto"?0:(n.grid||[1,Tr])[1],!W){for(R=-Tr;R<(R=b[W++].getBoundingClientRect().left)&&W<S;);W<S&&W--}for(k=u[S]=[],C=d?Math.min(W,S)*m-.5:o%W,M=W===Tr?0:d?S*v/W-.5:o/W|0,R=0,I=Tr,O=0;O<S;O++)j=O%W-C,P=M-(O/W|0),k[O]=L=p?Math.abs(p==="y"?P:j):Nw(j*j+P*P),L>R&&(R=L),L<I&&(I=L);o==="random"&&Kw(k),k.max=R-I,k.min=I,k.v=S=(parseFloat(n.amount)||parseFloat(n.each)*(W>S?S-1:p?p==="y"?S/W:W:Math.max(W,S/W))||0)*(o==="edges"?-1:1),k.b=S<0?l-S:l,k.u=fn(n.amount||n.each)||0,i=i&&S<0?v3(i):i}return S=(k[x]-k.min)/k.max||0,ft(k.b+(i?i(S):S)*k.v)+k.u}},xp=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var o=ft(Math.round(parseFloat(i)/e)*e*n);return(o-o%1)/n+(Fi(i)?0:fn(i))}},Qw=function(e,n){var i=hn(e),o,l;return!i&&hi(e)&&(o=i=e.radius||Tr,e.values?(e=Cr(e.values),(l=!Fi(e[0]))&&(o*=o)):e=xp(e.increment)),xs(n,i?xt(e)?function(u){return l=e(u),Math.abs(l-u)<=o?l:u}:function(u){for(var c=parseFloat(l?u.x:u),d=parseFloat(l?u.y:0),p=Tr,m=0,v=e.length,x,w;v--;)l?(x=e[v].x-c,w=e[v].y-d,x=x*x+w*w):x=Math.abs(e[v]-c),x<p&&(p=x,m=v);return m=!o||p<=o?e[m]:u,l||m===u||Fi(u)?m:m+fn(u)}:xp(e))},Zw=function(e,n,i,o){return xs(hn(e)?!n:i===!0?!!(i=0):!o,function(){return hn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(o=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(n-e+i*.99))/i)*i*o)/o})},o3=function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];return function(o){return n.reduce(function(l,u){return u(l)},o)}},a3=function(e,n){return function(i){return e(parseFloat(i))+(n||fn(i))}},l3=function(e,n,i){return e_(e,n,0,1,i)},Jw=function(e,n,i){return xs(i,function(o){return e[~~n(o)]})},u3=function r(e,n,i){var o=n-e;return hn(e)?Jw(e,r(0,e.length),n):xs(i,function(l){return(o+(l-e)%o)%o+e})},c3=function r(e,n,i){var o=n-e,l=o*2;return hn(e)?Jw(e,r(0,e.length-1),n):xs(i,function(u){return u=(l+(u-e)%l)%l||0,e+(u>o?l-u:u)})},Nl=function(e){return e.replace(HP,function(n){var i=n.indexOf("[")+1,o=n.substring(i||7,i?n.indexOf("]"):n.length-1).split(UP);return Zw(i?o:+o[0],i?0:+o[1],+o[2]||1e-5)})},e_=function(e,n,i,o,l){var u=n-e,c=o-i;return xs(l,function(d){return i+((d-e)/u*c||0)})},f3=function r(e,n,i,o){var l=isNaN(e+n)?0:function(w){return(1-w)*e+w*n};if(!l){var u=Gt(e),c={},d,p,m,v,x;if(i===!0&&(o=1)&&(i=null),u)e={p:e},n={p:n};else if(hn(e)&&!hn(n)){for(m=[],v=e.length,x=v-2,p=1;p<v;p++)m.push(r(e[p-1],e[p]));v--,l=function(b){b*=v;var S=Math.min(x,~~b);return m[S](b-S)},i=n}else o||(e=ra(hn(e)?[]:{},e));if(!m){for(d in n)Sm.call(c,e,d,"get",n[d]);l=function(b){return Tm(b,c)||(u?e.p:e)}}}return xs(i,l)},sx=function(e,n,i){var o=e.labels,l=Tr,u,c,d;for(u in o)c=o[u]-n,c<0==!!i&&c&&l>(c=Math.abs(c))&&(d=u,l=c);return d},or=function(e,n,i){var o=e.vars,l=o[n],u=at,c=e._ctx,d,p,m;if(l)return d=o[n+"Params"],p=o.callbackScope||e,i&&us.length&&Qc(),c&&(at=c),m=d?l.apply(p,d):l.call(p),at=u,m},tl=function(e){return ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!en),e.progress()<1&&or(e,"onInterrupt"),e},Uo,t_=[],n_=function(e){if(e)if(e=!e.name&&e.default||e,mm()||e.headless){var n=e.name,i=xt(e),o=n&&!i&&e.init?function(){this._props=[]}:e,l={init:Fl,render:Tm,add:Sm,kill:P3,modifier:C3,rawVars:0},u={targetTest:0,get:0,getSetter:Em,aliases:{},register:0};if(oa(),e!==o){if(rr[n])return;fr(o,fr(Zc(e,l),u)),ra(o.prototype,ra(l,Zc(e,u))),rr[o.prop=n]=o,e.targetTest&&(jc.push(o),vm[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}Ow(n,o),e.register&&e.register(Yn,o,Un)}else t_.push(e)},Ke=255,nl={aqua:[0,Ke,Ke],lime:[0,Ke,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ke],navy:[0,0,128],white:[Ke,Ke,Ke],olive:[128,128,0],yellow:[Ke,Ke,0],orange:[Ke,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ke,0,0],pink:[Ke,192,203],cyan:[0,Ke,Ke],transparent:[Ke,Ke,Ke,0]},Ph=function(e,n,i){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(i-n)*e*6:e<.5?i:e*3<2?n+(i-n)*(2/3-e)*6:n)*Ke+.5|0},r_=function(e,n,i){var o=e?Fi(e)?[e>>16,e>>8&Ke,e&Ke]:0:nl.black,l,u,c,d,p,m,v,x,w,b;if(!o){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),nl[e])o=nl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(l=e.charAt(1),u=e.charAt(2),c=e.charAt(3),e="#"+l+l+u+u+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return o=parseInt(e.substr(1,6),16),[o>>16,o>>8&Ke,o&Ke,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),o=[e>>16,e>>8&Ke,e&Ke]}else if(e.substr(0,3)==="hsl"){if(o=b=e.match(ex),!n)d=+o[0]%360/360,p=+o[1]/100,m=+o[2]/100,u=m<=.5?m*(p+1):m+p-m*p,l=m*2-u,o.length>3&&(o[3]*=1),o[0]=Ph(d+1/3,l,u),o[1]=Ph(d,l,u),o[2]=Ph(d-1/3,l,u);else if(~e.indexOf("="))return o=e.match(Rw),i&&o.length<4&&(o[3]=1),o}else o=e.match(ex)||nl.transparent;o=o.map(Number)}return n&&!b&&(l=o[0]/Ke,u=o[1]/Ke,c=o[2]/Ke,v=Math.max(l,u,c),x=Math.min(l,u,c),m=(v+x)/2,v===x?d=p=0:(w=v-x,p=m>.5?w/(2-v-x):w/(v+x),d=v===l?(u-c)/w+(u<c?6:0):v===u?(c-l)/w+2:(l-u)/w+4,d*=60),o[0]=~~(d+.5),o[1]=~~(p*100+.5),o[2]=~~(m*100+.5)),i&&o.length<4&&(o[3]=1),o},i_=function(e){var n=[],i=[],o=-1;return e.split(cs).forEach(function(l){var u=l.match(Ho)||[];n.push.apply(n,u),i.push(o+=u.length+1)}),n.c=i,n},ox=function(e,n,i){var o="",l=(e+o).match(cs),u=n?"hsla(":"rgba(",c=0,d,p,m,v;if(!l)return e;if(l=l.map(function(x){return(x=r_(x,n,1))&&u+(n?x[0]+","+x[1]+"%,"+x[2]+"%,"+x[3]:x.join(","))+")"}),i&&(m=i_(e),d=i.c,d.join(o)!==m.c.join(o)))for(p=e.replace(cs,"1").split(Ho),v=p.length-1;c<v;c++)o+=p[c]+(~d.indexOf(c)?l.shift()||u+"0,0,0,0)":(m.length?m:l.length?l:i).shift());if(!p)for(p=e.split(cs),v=p.length-1;c<v;c++)o+=p[c]+l[c];return o+p[v]},cs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in nl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),d3=/hsl[a]?\(/,s_=function(e){var n=e.join(" "),i;if(cs.lastIndex=0,cs.test(n))return i=d3.test(n),e[1]=ox(e[1],i),e[0]=ox(e[0],i,i_(e[1])),!0},Dl,sr=(function(){var r=Date.now,e=500,n=33,i=r(),o=i,l=1e3/240,u=l,c=[],d,p,m,v,x,w,b=function S(k){var C=r()-o,M=k===!0,j,P,L,O;if((C>e||C<0)&&(i+=C-n),o+=C,L=o-i,j=L-u,(j>0||M)&&(O=++v.frame,x=L-v.time*1e3,v.time=L=L/1e3,u+=j+(j>=l?0:l-j),P=1),M||(d=p(S)),P)for(w=0;w<c.length;w++)c[w](L,x,O,k)};return v={time:0,frame:0,tick:function(){b(!0)},deltaRatio:function(k){return x/(1e3/(k||60))},wake:function(){Aw&&(!pp&&mm()&&(si=pp=window,gm=si.document||{},cr.gsap=Yn,(si.gsapVersions||(si.gsapVersions=[])).push(Yn.version),zw(qc||si.GreenSockGlobals||!si.gsap&&si||{}),t_.forEach(n_)),m=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&v.sleep(),p=m||function(k){return setTimeout(k,u-v.time*1e3+1|0)},Dl=1,b(2))},sleep:function(){(m?cancelAnimationFrame:clearTimeout)(d),Dl=0,p=Fl},lagSmoothing:function(k,C){e=k||1/0,n=Math.min(C||33,e)},fps:function(k){l=1e3/(k||240),u=v.time*1e3+l},add:function(k,C,M){var j=C?function(P,L,O,R){k(P,L,O,R),v.remove(j)}:k;return v.remove(k),c[M?"unshift":"push"](j),oa(),j},remove:function(k,C){~(C=c.indexOf(k))&&c.splice(C,1)&&w>=C&&w--},_listeners:c},v})(),oa=function(){return!Dl&&sr.wake()},Ve={},h3=/^[\d.\-M][\d.\-,\s]/,p3=/["']/g,m3=function(e){for(var n={},i=e.substr(1,e.length-3).split(":"),o=i[0],l=1,u=i.length,c,d,p;l<u;l++)d=i[l],c=l!==u-1?d.lastIndexOf(","):d.length,p=d.substr(0,c),n[o]=isNaN(p)?p.replace(p3,"").trim():+p,o=d.substr(c+1).trim();return n},g3=function(e){var n=e.indexOf("(")+1,i=e.indexOf(")"),o=e.indexOf("(",n);return e.substring(n,~o&&o<i?e.indexOf(")",i+1):i)},y3=function(e){var n=(e+"").split("("),i=Ve[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[m3(n[1])]:g3(e).split(",").map(Ww)):Ve._CE&&h3.test(e)?Ve._CE("",e):i},v3=function(e){return function(n){return 1-e(1-n)}},Qs=function(e,n){return e&&(xt(e)?e:Ve[e]||y3(e))||n},so=function(e,n,i,o){i===void 0&&(i=function(d){return 1-n(1-d)}),o===void 0&&(o=function(d){return d<.5?n(d*2)/2:1-n((1-d)*2)/2});var l={easeIn:n,easeOut:i,easeInOut:o},u;return Hn(e,function(c){Ve[c]=cr[c]=l,Ve[u=c.toLowerCase()]=i;for(var d in l)Ve[u+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=Ve[c+"."+d]=l[d]}),l},o_=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},Mh=function r(e,n,i){var o=n>=1?n:1,l=(i||(e?.3:.45))/(n<1?n:1),u=l/hp*(Math.asin(1/o)||0),c=function(m){return m===1?1:o*Math.pow(2,-10*m)*WP((m-u)*l)+1},d=e==="out"?c:e==="in"?function(p){return 1-c(1-p)}:o_(c);return l=hp/l,d.config=function(p,m){return r(e,p,m)},d},jh=function r(e,n){n===void 0&&(n=1.70158);var i=function(u){return u?--u*u*((n+1)*u+n)+1:0},o=e==="out"?i:e==="in"?function(l){return 1-i(1-l)}:o_(i);return o.config=function(l){return r(e,l)},o};Hn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var n=e<5?e+1:e;so(r+",Power"+(n-1),e?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});Ve.Linear.easeNone=Ve.none=Ve.Linear.easeIn;so("Elastic",Mh("in"),Mh("out"),Mh());(function(r,e){var n=1/e,i=2*n,o=2.5*n,l=function(c){return c<n?r*c*c:c<i?r*Math.pow(c-1.5/e,2)+.75:c<o?r*(c-=2.25/e)*c+.9375:r*Math.pow(c-2.625/e,2)+.984375};so("Bounce",function(u){return 1-l(1-u)},l)})(7.5625,2.75);so("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});so("Circ",function(r){return-(Nw(1-r*r)-1)});so("Sine",function(r){return r===1?1:-BP(r*IP)+1});so("Back",jh("in"),jh("out"),jh());Ve.SteppedEase=Ve.steps=cr.SteppedEase={config:function(e,n){e===void 0&&(e=1);var i=1/e,o=e+(n?0:1),l=n?1:0,u=1-Ge;return function(c){return((o*$l(0,u,c)|0)+l)*i}}};Ml.ease=Ve["quad.out"];Hn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return xm+=r+","+r+"Params,"});var a_=function(e,n){this.id=VP++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:Vw,this.set=n?n.getSetter:Em},Rl=(function(){function r(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,sa(this,+n.duration,1,1),this.data=n.data,at&&(this._ctx=at,at.data.push(this)),Dl||sr.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,sa(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,o){if(oa(),!arguments.length)return this._tTime;var l=this._dp;if(l&&l.smoothChildTiming&&this._ts){for(vf(this,i),!l._dp||l.parent||$w(l,this);l&&l.parent;)l.parent._time!==l._start+(l._ts>=0?l._tTime/l._ts:(l.totalDuration()-l._tTime)/-l._ts)&&l.totalTime(l._tTime,!0),l=l.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&li(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!o||this._initted&&Math.abs(this._zTime)===Ge||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Bw(this,i,o)),this},e.time=function(i,o){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+rx(this))%(this._dur+this._rDelay)||(i?this._dur:0),o):this._time},e.totalProgress=function(i,o){return arguments.length?this.totalTime(this.totalDuration()*i,o):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,o){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+rx(this),o):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,o){var l=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*l,o):this._repeat?ia(this._tTime,l)+1:1},e.timeScale=function(i,o){if(!arguments.length)return this._rts===-Ge?0:this._rts;if(this._rts===i)return this;var l=this.parent&&this._ts?Jc(this.parent._time,this):this._tTime,u=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ge?0:this._rts;var c=this.totalDuration();return(u!==this._rts<0||l>0&&l<c)&&this.totalTime($l(-Math.abs(this._delay),c,l),o!==!1),yf(this),ZP(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{oa(),this._ts=this._rts;var o=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,l=this.progress()===1&&Math.abs(this._zTime)!==Ge,u;if(l)for(this._tTime-=Ge,u=this._first;u;){if(!u._dur&&u._zTime<0&&u._ts&&u._start<=o+Ge){l=!1;break}u=u._next}this.totalTime(o,l)}return this},e.startTime=function(i){if(arguments.length){this._start=ft(i);var o=this.parent||this._dp;return o&&(o._sort||!this.parent)&&li(o,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Wn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var o=this.parent||this._dp;return o?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Jc(o.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=GP);var o=en;return en=i,_m(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),en=o,this},e.globalTime=function(i){for(var o=this,l=arguments.length?i:o.rawTime();o;)l=o._start+l/(Math.abs(o._ts)||1),o=o._dp;return!this.parent&&this._sat?this._sat.globalTime(i):l},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,ix(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var o=this._time;return this._rDelay=i,ix(this),o?this.time(o):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,o){return this.totalTime(_r(this,i),Wn(o))},e.restart=function(i,o){return this.play().totalTime(i?-this._delay:0,Wn(o)),this._dur||(this._zTime=-Ge),this},e.play=function(i,o){return i!=null&&this.seek(i,o),this.reversed(!1).paused(!1)},e.reverse=function(i,o){return i!=null&&this.seek(i||this.totalDuration(),o),this.reversed(!0).paused(!1)},e.pause=function(i,o){return i!=null&&this.seek(i,o),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ge:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ge,this},e.isActive=function(){var i=this.parent||this._dp,o=this._start,l;return!!(!i||this._ts&&this._initted&&i.isActive()&&(l=i.rawTime(!0))>=o&&l<this.endTime(!0)-Ge)},e.eventCallback=function(i,o,l){var u=this.vars;return arguments.length>1?(o?(u[i]=o,l&&(u[i+"Params"]=l),i==="onUpdate"&&(this._onUpdate=o)):delete u[i],this):u[i]},e.then=function(i){var o=this,l=o._prom;return new Promise(function(u){var c=xt(i)?i:Hw,d=function(){var m=o.then;o.then=null,l&&l(),xt(c)&&(c=c(o))&&(c.then||c===o)&&(o.then=m),u(c),o.then=m};o._initted&&o.totalProgress()===1&&o._ts>=0||!o._tTime&&o._ts<0?d():o._prom=d})},e.kill=function(){tl(this)},r})();fr(Rl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ge,_prom:0,_ps:!1,_rts:1});var In=(function(r){Fw(e,r);function e(i,o){var l;return i===void 0&&(i={}),l=r.call(this,i)||this,l.labels={},l.smoothChildTiming=!!i.smoothChildTiming,l.autoRemoveChildren=!!i.autoRemoveChildren,l._sort=Wn(i.sortChildren),dt&&li(i.parent||dt,Ei(l),o),i.reversed&&l.reverse(),i.paused&&l.paused(!0),i.scrollTrigger&&Yw(Ei(l),i.scrollTrigger),l}var n=e.prototype;return n.to=function(o,l,u){return gl(0,arguments,this),this},n.from=function(o,l,u){return gl(1,arguments,this),this},n.fromTo=function(o,l,u,c){return gl(2,arguments,this),this},n.set=function(o,l,u){return l.duration=0,l.parent=this,ml(l).repeatDelay||(l.repeat=0),l.immediateRender=!!l.immediateRender,new Ft(o,l,_r(this,u),1),this},n.call=function(o,l,u){return li(this,Ft.delayedCall(0,o,l),u)},n.staggerTo=function(o,l,u,c,d,p,m){return u.duration=l,u.stagger=u.stagger||c,u.onComplete=p,u.onCompleteParams=m,u.parent=this,new Ft(o,u,_r(this,d)),this},n.staggerFrom=function(o,l,u,c,d,p,m){return u.runBackwards=1,ml(u).immediateRender=Wn(u.immediateRender),this.staggerTo(o,l,u,c,d,p,m)},n.staggerFromTo=function(o,l,u,c,d,p,m,v){return c.startAt=u,ml(c).immediateRender=Wn(c.immediateRender),this.staggerTo(o,l,c,d,p,m,v)},n.render=function(o,l,u){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,p=this._dur,m=o<=0?0:ft(o),v=this._zTime<0!=o<0&&(this._initted||!p),x,w,b,S,k,C,M,j,P,L,O,R;if(this!==dt&&m>d&&o>=0&&(m=d),m!==this._tTime||u||v){if(c!==this._time&&p&&(m+=this._time-c,o+=this._time-c),x=m,P=this._start,j=this._ts,C=!j,v&&(p||(c=this._zTime),(o||!l)&&(this._zTime=o)),this._repeat){if(O=this._yoyo,k=p+this._rDelay,this._repeat<-1&&o<0)return this.totalTime(k*100+o,l,u);if(x=ft(m%k),m===d?(S=this._repeat,x=p):(L=ft(m/k),S=~~L,S&&S===L&&(x=p,S--),x>p&&(x=p)),L=ia(this._tTime,k),!c&&this._tTime&&L!==S&&this._tTime-L*k-this._dur<=0&&(L=S),O&&S&1&&(x=p-x,R=1),S!==L&&!this._lock){var I=O&&L&1,W=I===(O&&S&1);if(S<L&&(I=!I),c=I?0:m%p?p:m,this._lock=1,this.render(c||(R?0:ft(S*k)),l,!p)._lock=0,this._tTime=m,!l&&this.parent&&or(this,"onRepeat"),this.vars.repeatRefresh&&!R&&(this.invalidate()._lock=1,L=S),c&&c!==this._time||C!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(p=this._dur,d=this._tDur,W&&(this._lock=2,c=I?p:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!R&&this.invalidate()),this._lock=0,!this._ts&&!C)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=n3(this,ft(c),ft(x)),M&&(m-=x-(x=M._start))),this._tTime=m,this._time=x,this._act=!!j,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=o,c=0),!c&&m&&p&&!l&&!L&&(or(this,"onStart"),this._tTime!==m))return this;if(x>=c&&o>=0)for(w=this._first;w;){if(b=w._next,(w._act||x>=w._start)&&w._ts&&M!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(x-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(x-w._start)*w._ts,l,u),x!==this._time||!this._ts&&!C){M=0,b&&(m+=this._zTime=-Ge);break}}w=b}else{w=this._last;for(var z=o<0?o:x;w;){if(b=w._prev,(w._act||z<=w._end)&&w._ts&&M!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(z-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(z-w._start)*w._ts,l,u||en&&_m(w)),x!==this._time||!this._ts&&!C){M=0,b&&(m+=this._zTime=z?-Ge:Ge);break}}w=b}}if(M&&!l&&(this.pause(),M.render(x>=c?0:-Ge)._zTime=x>=c?1:-1,this._ts))return this._start=P,yf(this),this.render(o,l,u);this._onUpdate&&!l&&or(this,"onUpdate",!0),(m===d&&this._tTime>=this.totalDuration()||!m&&c)&&(P===this._start||Math.abs(j)!==Math.abs(this._ts))&&(this._lock||((o||!p)&&(m===d&&this._ts>0||!m&&this._ts<0)&&ps(this,1),!l&&!(o<0&&!c)&&(m||c||!d)&&(or(this,m===d&&o>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(m<d&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(o,l){var u=this;if(Fi(l)||(l=_r(this,l,o)),!(o instanceof Rl)){if(hn(o))return o.forEach(function(c){return u.add(c,l)}),this;if(Gt(o))return this.addLabel(o,l);if(xt(o))o=Ft.delayedCall(0,o);else return this}return this!==o?li(this,o,l):this},n.getChildren=function(o,l,u,c){o===void 0&&(o=!0),l===void 0&&(l=!0),u===void 0&&(u=!0),c===void 0&&(c=-Tr);for(var d=[],p=this._first;p;)p._start>=c&&(p instanceof Ft?l&&d.push(p):(u&&d.push(p),o&&d.push.apply(d,p.getChildren(!0,l,u)))),p=p._next;return d},n.getById=function(o){for(var l=this.getChildren(1,1,1),u=l.length;u--;)if(l[u].vars.id===o)return l[u]},n.remove=function(o){return Gt(o)?this.removeLabel(o):xt(o)?this.killTweensOf(o):(o.parent===this&&gf(this,o),o===this._recent&&(this._recent=this._last),qs(this))},n.totalTime=function(o,l){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ft(sr.time-(this._ts>0?o/this._ts:(this.totalDuration()-o)/-this._ts))),r.prototype.totalTime.call(this,o,l),this._forcing=0,this):this._tTime},n.addLabel=function(o,l){return this.labels[o]=_r(this,l),this},n.removeLabel=function(o){return delete this.labels[o],this},n.addPause=function(o,l,u){var c=Ft.delayedCall(0,l||Fl,u);return c.data="isPause",this._hasPause=1,li(this,c,_r(this,o))},n.removePause=function(o){var l=this._first;for(o=_r(this,o);l;)l._start===o&&l.data==="isPause"&&ps(l),l=l._next},n.killTweensOf=function(o,l,u){for(var c=this.getTweensOf(o,u),d=c.length;d--;)is!==c[d]&&c[d].kill(o,l);return this},n.getTweensOf=function(o,l){for(var u=[],c=Cr(o),d=this._first,p=Fi(l),m;d;)d instanceof Ft?KP(d._targets,c)&&(p?(!is||d._initted&&d._ts)&&d.globalTime(0)<=l&&d.globalTime(d.totalDuration())>l:!l||d.isActive())&&u.push(d):(m=d.getTweensOf(c,l)).length&&u.push.apply(u,m),d=d._next;return u},n.tweenTo=function(o,l){l=l||{};var u=this,c=_r(u,o),d=l,p=d.startAt,m=d.onStart,v=d.onStartParams,x=d.immediateRender,w,b=Ft.to(u,fr({ease:l.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale())||Ge,onStart:function(){if(u.pause(),!w){var k=l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale());b._dur!==k&&sa(b,k,0,1).render(b._time,!0,!0),w=1}m&&m.apply(b,v||[])}},l));return x?b.render(0):b},n.tweenFromTo=function(o,l,u){return this.tweenTo(l,fr({startAt:{time:_r(this,o)}},u))},n.recent=function(){return this._recent},n.nextLabel=function(o){return o===void 0&&(o=this._time),sx(this,_r(this,o))},n.previousLabel=function(o){return o===void 0&&(o=this._time),sx(this,_r(this,o),1)},n.currentLabel=function(o){return arguments.length?this.seek(o,!0):this.previousLabel(this._time+Ge)},n.shiftChildren=function(o,l,u){u===void 0&&(u=0);var c=this._first,d=this.labels,p;for(o=ft(o);c;)c._start>=u&&(c._start+=o,c._end+=o),c=c._next;if(l)for(p in d)d[p]>=u&&(d[p]+=o);return qs(this)},n.invalidate=function(o){var l=this._first;for(this._lock=0;l;)l.invalidate(o),l=l._next;return r.prototype.invalidate.call(this,o)},n.clear=function(o){o===void 0&&(o=!0);for(var l=this._first,u;l;)u=l._next,this.remove(l),l=u;return this._dp&&(this._time=this._tTime=this._pTime=0),o&&(this.labels={}),qs(this)},n.totalDuration=function(o){var l=0,u=this,c=u._last,d=Tr,p,m,v;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-o:o));if(u._dirty){for(v=u.parent;c;)p=c._prev,c._dirty&&c.totalDuration(),m=c._start,m>d&&u._sort&&c._ts&&!u._lock?(u._lock=1,li(u,c,m-c._delay,1)._lock=0):d=m,m<0&&c._ts&&(l-=m,(!v&&!u._dp||v&&v.smoothChildTiming)&&(u._start+=ft(m/u._ts),u._time-=m,u._tTime-=m),u.shiftChildren(-m,!1,-1/0),d=0),c._end>l&&c._ts&&(l=c._end),c=p;sa(u,u===dt&&u._time>l?u._time:l,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(o){if(dt._ts&&(Bw(dt,Jc(o,dt)),Iw=sr.frame),sr.frame>=tx){tx+=ur.autoSleep||120;var l=dt._first;if((!l||!l._ts)&&ur.autoSleep&&sr._listeners.length<2){for(;l&&!l._ts;)l=l._next;l||sr.sleep()}}},e})(Rl);fr(In.prototype,{_lock:0,_hasPause:0,_forcing:0});var x3=function(e,n,i,o,l,u,c){var d=new Un(this._pt,e,n,0,1,d_,null,l),p=0,m=0,v,x,w,b,S,k,C,M;for(d.b=i,d.e=o,i+="",o+="",(C=~o.indexOf("random("))&&(o=Nl(o)),u&&(M=[i,o],u(M,e,n),i=M[0],o=M[1]),x=i.match(Th)||[];v=Th.exec(o);)b=v[0],S=o.substring(p,v.index),w?w=(w+1)%5:S.substr(-5)==="rgba("&&(w=1),b!==x[m++]&&(k=parseFloat(x[m-1])||0,d._pt={_next:d._pt,p:S||m===1?S:",",s:k,c:b.charAt(1)==="="?Yo(k,b)-k:parseFloat(b)-k,m:w&&w<4?Math.round:0},p=Th.lastIndex);return d.c=p<o.length?o.substring(p,o.length):"",d.fp=c,(Lw.test(o)||C)&&(d.e=0),this._pt=d,d},Sm=function(e,n,i,o,l,u,c,d,p,m){xt(o)&&(o=o(l||0,e,u));var v=e[n],x=i!=="get"?i:xt(v)?p?e[n.indexOf("set")||!xt(e["get"+n.substr(3)])?n:"get"+n.substr(3)](p):e[n]():v,w=xt(v)?p?k3:c_:km,b;if(Gt(o)&&(~o.indexOf("random(")&&(o=Nl(o)),o.charAt(1)==="="&&(b=Yo(x,o)+(fn(x)||0),(b||b===0)&&(o=b))),!m||x!==o||wp)return!isNaN(x*o)&&o!==""?(b=new Un(this._pt,e,n,+x||0,o-(x||0),typeof v=="boolean"?T3:f_,0,w),p&&(b.fp=p),c&&b.modifier(c,this,e),this._pt=b):(!v&&!(n in e)&&ym(n,o),x3.call(this,e,n,x,o,w,d||ur.stringFilter,p))},w3=function(e,n,i,o,l){if(xt(e)&&(e=yl(e,l,n,i,o)),!hi(e)||e.style&&e.nodeType||hn(e)||Dw(e))return Gt(e)?yl(e,l,n,i,o):e;var u={},c;for(c in e)u[c]=yl(e[c],l,n,i,o);return u},l_=function(e,n,i,o,l,u){var c,d,p,m;if(rr[e]&&(c=new rr[e]).init(l,c.rawVars?n[e]:w3(n[e],o,l,u,i),i,o,u)!==!1&&(i._pt=d=new Un(i._pt,l,e,0,1,c.render,c,0,c.priority),i!==Uo))for(p=i._ptLookup[i._targets.indexOf(l)],m=c._props.length;m--;)p[c._props[m]]=d;return c},is,wp,bm=function r(e,n,i){var o=e.vars,l=o.ease,u=o.startAt,c=o.immediateRender,d=o.lazy,p=o.onUpdate,m=o.runBackwards,v=o.yoyoEase,x=o.keyframes,w=o.autoRevert,b=e._dur,S=e._startAt,k=e._targets,C=e.parent,M=C&&C.data==="nested"?C.vars.targets:k,j=e._overwrite==="auto"&&!hm,P=e.timeline,L=o.easeReverse||v,O,R,I,W,z,J,Y,he,se,pe,ce,te,U;if(P&&(!x||!l)&&(l="none"),e._ease=Qs(l,Ml.ease),e._rEase=L&&(Qs(L)||e._ease),e._from=!P&&!!o.runBackwards,e._from&&(e.ratio=1),!P||x&&!o.stagger){if(he=k[0]?Ks(k[0]).harness:0,te=he&&o[he.prop],O=Zc(o,vm),S&&(S._zTime<0&&S.progress(1),n<0&&m&&c&&!w?S.render(-1,!0):S.revert(m&&b?Mc:XP),S._lazy=0),u){if(ps(e._startAt=Ft.set(k,fr({data:"isStart",overwrite:!1,parent:C,immediateRender:!0,lazy:!S&&Wn(d),startAt:null,delay:0,onUpdate:p&&function(){return or(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en||!c&&!w)&&e._startAt.revert(Mc),c&&b&&n<=0&&i<=0){n&&(e._zTime=n);return}}else if(m&&b&&!S){if(n&&(c=!1),I=fr({overwrite:!1,data:"isFromStart",lazy:c&&!S&&Wn(d),immediateRender:c,stagger:0,parent:C},O),te&&(I[he.prop]=te),ps(e._startAt=Ft.set(k,I)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en?e._startAt.revert(Mc):e._startAt.render(-1,!0)),e._zTime=n,!c)r(e._startAt,Ge,Ge);else if(!n)return}for(e._pt=e._ptCache=0,d=b&&Wn(d)||d&&!b,R=0;R<k.length;R++){if(z=k[R],Y=z._gsap||wm(k)[R]._gsap,e._ptLookup[R]=pe={},mp[Y.id]&&us.length&&Qc(),ce=M===k?R:M.indexOf(z),he&&(se=new he).init(z,te||O,e,ce,M)!==!1&&(e._pt=W=new Un(e._pt,z,se.name,0,1,se.render,se,0,se.priority),se._props.forEach(function(Q){pe[Q]=W}),se.priority&&(J=1)),!he||te)for(I in O)rr[I]&&(se=l_(I,O,e,ce,z,M))?se.priority&&(J=1):pe[I]=W=Sm.call(e,z,I,"get",O[I],ce,M,0,o.stringFilter);e._op&&e._op[R]&&e.kill(z,e._op[R]),j&&e._pt&&(is=e,dt.killTweensOf(z,pe,e.globalTime(n)),U=!e.parent,is=0),e._pt&&d&&(mp[Y.id]=1)}J&&h_(e),e._onInit&&e._onInit(e)}e._onUpdate=p,e._initted=(!e._op||e._pt)&&!U,x&&n<=0&&P.render(Tr,!0,!0)},_3=function(e,n,i,o,l,u,c,d){var p=(e._pt&&e._ptCache||(e._ptCache={}))[n],m,v,x,w;if(!p)for(p=e._ptCache[n]=[],x=e._ptLookup,w=e._targets.length;w--;){if(m=x[w][n],m&&m.d&&m.d._pt)for(m=m.d._pt;m&&m.p!==n&&m.fp!==n;)m=m._next;if(!m)return wp=1,e.vars[n]="+=0",bm(e,c),wp=0,d?jl(n+" not eligible for reset. Try splitting into individual properties"):1;p.push(m)}for(w=p.length;w--;)v=p[w],m=v._pt||v,m.s=(o||o===0)&&!l?o:m.s+(o||0)+u*m.c,m.c=i-m.s,v.e&&(v.e=kt(i)+fn(v.e)),v.b&&(v.b=m.s+fn(v.b))},S3=function(e,n){var i=e[0]?Ks(e[0]).harness:0,o=i&&i.aliases,l,u,c,d;if(!o)return n;l=ra({},n);for(u in o)if(u in l)for(d=o[u].split(","),c=d.length;c--;)l[d[c]]=l[u];return l},b3=function(e,n,i,o){var l=n.ease||o||"power1.inOut",u,c;if(hn(n))c=i[e]||(i[e]=[]),n.forEach(function(d,p){return c.push({t:p/(n.length-1)*100,v:d,e:l})});else for(u in n)c=i[u]||(i[u]=[]),u==="ease"||c.push({t:parseFloat(e),v:n[u],e:l})},yl=function(e,n,i,o,l){return xt(e)?e.call(n,i,o,l):Gt(e)&&~e.indexOf("random(")?Nl(e):e},tf=xm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",u_={};Hn(tf+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return u_[r]=1});tf=tf.split(",");var Ft=(function(r){Fw(e,r);function e(i,o,l,u){var c;typeof o=="number"&&(l.duration=o,o=l,l=null),c=r.call(this,u?o:ml(o))||this;var d=c.vars,p=d.duration,m=d.delay,v=d.immediateRender,x=d.stagger,w=d.overwrite,b=d.keyframes,S=d.defaults,k=d.scrollTrigger,C=o.parent||dt,M=(hn(i)||Dw(i)?Fi(i[0]):"length"in o)?[i]:Cr(i),j,P,L,O,R,I,W,z;if(c._targets=M.length?wm(M):jl("GSAP target "+i+" not found. https://gsap.com",!ur.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=w,b||x||uc(p)||uc(m)){o=c.vars;var J=o.easeReverse||o.yoyoEase;if(j=c.timeline=new In({data:"nested",defaults:S||{},targets:C&&C.data==="nested"?C.vars.targets:M}),j.kill(),j.parent=j._dp=Ei(c),j._start=0,x||uc(p)||uc(m)){if(O=M.length,W=x&&qw(x),hi(x))for(R in x)~tf.indexOf(R)&&(z||(z={}),z[R]=x[R]);for(P=0;P<O;P++)L=Zc(o,u_),L.stagger=0,J&&(L.easeReverse=J),z&&ra(L,z),I=M[P],L.duration=+yl(p,Ei(c),P,I,M),L.delay=(+yl(m,Ei(c),P,I,M)||0)-c._delay,!x&&O===1&&L.delay&&(c._delay=m=L.delay,c._start+=m,L.delay=0),j.to(I,L,W?W(P,I,M):0),j._ease=Ve.none;j.duration()?p=m=0:c.timeline=0}else if(b){ml(fr(j.vars.defaults,{ease:"none"})),j._ease=Qs(b.ease||o.ease||"none");var Y=0,he,se,pe;if(hn(b))b.forEach(function(ce){return j.to(M,ce,">")}),j.duration();else{L={};for(R in b)R==="ease"||R==="easeEach"||b3(R,b[R],L,b.easeEach);for(R in L)for(he=L[R].sort(function(ce,te){return ce.t-te.t}),Y=0,P=0;P<he.length;P++)se=he[P],pe={ease:se.e,duration:(se.t-(P?he[P-1].t:0))/100*p},pe[R]=se.v,j.to(M,pe,Y),Y+=pe.duration;j.duration()<p&&j.to({},{duration:p-j.duration()})}}p||c.duration(p=j.duration())}else c.timeline=0;return w===!0&&!hm&&(is=Ei(c),dt.killTweensOf(M),is=0),li(C,Ei(c),l),o.reversed&&c.reverse(),o.paused&&c.paused(!0),(v||!p&&!b&&c._start===ft(C._time)&&Wn(v)&&JP(Ei(c))&&C.data!=="nested")&&(c._tTime=-Ge,c.render(Math.max(0,-m)||0)),k&&Yw(Ei(c),k),c}var n=e.prototype;return n.render=function(o,l,u){var c=this._time,d=this._tDur,p=this._dur,m=o<0,v=o>d-Ge&&!m?d:o<Ge?0:o,x,w,b,S,k,C,M,j;if(!p)t3(this,o,l,u);else if(v!==this._tTime||!o||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==m||this._lazy){if(x=v,j=this.timeline,this._repeat){if(S=p+this._rDelay,this._repeat<-1&&m)return this.totalTime(S*100+o,l,u);if(x=ft(v%S),v===d?(b=this._repeat,x=p):(k=ft(v/S),b=~~k,b&&b===k?(x=p,b--):x>p&&(x=p)),C=this._yoyo&&b&1,C&&(x=p-x),k=ia(this._tTime,S),x===c&&!u&&this._initted&&b===k)return this._tTime=v,this;b!==k&&this.vars.repeatRefresh&&!C&&!this._lock&&x!==S&&this._initted&&(this._lock=u=1,this.render(ft(S*b),!0).invalidate()._lock=0)}if(!this._initted){if(Xw(this,m?o:x,u,l,v))return this._tTime=0,this;if(c!==this._time&&!(u&&this.vars.repeatRefresh&&b!==k))return this;if(p!==this._dur)return this.render(o,l,u)}if(this._rEase){var P=x<c;if(P!==this._inv){var L=P?c:p-c;this._inv=P,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=L?(P?-1:1)/L:0,this._invScale=P?-this.ratio:1-this.ratio,this._invEase=P?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((x-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(x/p);if(this._from&&(this.ratio=M=1-M),this._tTime=v,this._time=x,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&v&&!l&&!k&&(or(this,"onStart"),this._tTime!==v))return this;for(w=this._pt;w;)w.r(M,w.d),w=w._next;j&&j.render(o<0?o:j._dur*j._ease(x/this._dur),l,u)||this._startAt&&(this._zTime=o),this._onUpdate&&!l&&(m&&gp(this,o,l,u),or(this,"onUpdate")),this._repeat&&b!==k&&this.vars.onRepeat&&!l&&this.parent&&or(this,"onRepeat"),(v===this._tDur||!v)&&this._tTime===v&&(m&&!this._onUpdate&&gp(this,o,!0,!0),(o||!p)&&(v===this._tDur&&this._ts>0||!v&&this._ts<0)&&ps(this,1),!l&&!(m&&!c)&&(v||c||C)&&(or(this,v===d?"onComplete":"onReverseComplete",!0),this._prom&&!(v<d&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(o){return(!o||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(o),r.prototype.invalidate.call(this,o)},n.resetTo=function(o,l,u,c,d){Dl||sr.wake(),this._ts||this.play();var p=Math.min(this._dur,(this._dp._time-this._start)*this._ts),m;return this._initted||bm(this,p),m=this._ease(p/this._dur),_3(this,o,l,u,c,m,p,d)?this.resetTo(o,l,u,c,1):(vf(this,0),this.parent||Uw(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(o,l){if(l===void 0&&(l="all"),!o&&(!l||l==="all"))return this._lazy=this._pt=0,this.parent?tl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!en),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(o,l,is&&is.vars.overwrite!==!0)._first||tl(this),this.parent&&u!==this.timeline.totalDuration()&&sa(this,this._dur*this.timeline._tDur/u,0,1),this}var c=this._targets,d=o?Cr(o):c,p=this._ptLookup,m=this._pt,v,x,w,b,S,k,C;if((!l||l==="all")&&QP(c,d))return l==="all"&&(this._pt=0),tl(this);for(v=this._op=this._op||[],l!=="all"&&(Gt(l)&&(S={},Hn(l,function(M){return S[M]=1}),l=S),l=S3(c,l)),C=c.length;C--;)if(~d.indexOf(c[C])){x=p[C],l==="all"?(v[C]=l,b=x,w={}):(w=v[C]=v[C]||{},b=l);for(S in b)k=x&&x[S],k&&((!("kill"in k.d)||k.d.kill(S)===!0)&&gf(this,k,"_pt"),delete x[S]),w!=="all"&&(w[S]=1)}return this._initted&&!this._pt&&m&&tl(this),this},e.to=function(o,l){return new e(o,l,arguments[2])},e.from=function(o,l){return gl(1,arguments)},e.delayedCall=function(o,l,u,c){return new e(l,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:o,onComplete:l,onReverseComplete:l,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:c})},e.fromTo=function(o,l,u){return gl(2,arguments)},e.set=function(o,l){return l.duration=0,l.repeatDelay||(l.repeat=0),new e(o,l)},e.killTweensOf=function(o,l,u){return dt.killTweensOf(o,l,u)},e})(Rl);fr(Ft.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Hn("staggerTo,staggerFrom,staggerFromTo",function(r){Ft[r]=function(){var e=new In,n=yp.call(arguments,0);return n.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,n)}});var km=function(e,n,i){return e[n]=i},c_=function(e,n,i){return e[n](i)},k3=function(e,n,i,o){return e[n](o.fp,i)},E3=function(e,n,i){return e.setAttribute(n,i)},Em=function(e,n){return xt(e[n])?c_:pm(e[n])&&e.setAttribute?E3:km},f_=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},T3=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},d_=function(e,n){var i=n._pt,o="";if(!e&&n.b)o=n.b;else if(e===1&&n.e)o=n.e;else{for(;i;)o=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+o,i=i._next;o+=n.c}n.set(n.t,n.p,o,n)},Tm=function(e,n){for(var i=n._pt;i;)i.r(e,i.d),i=i._next},C3=function(e,n,i,o){for(var l=this._pt,u;l;)u=l._next,l.p===o&&l.modifier(e,n,i),l=u},P3=function(e){for(var n=this._pt,i,o;n;)o=n._next,n.p===e&&!n.op||n.op===e?gf(this,n,"_pt"):n.dep||(i=1),n=o;return!i},M3=function(e,n,i,o){o.mSet(e,n,o.m.call(o.tween,i,o.mt),o)},h_=function(e){for(var n=e._pt,i,o,l,u;n;){for(i=n._next,o=l;o&&o.pr>n.pr;)o=o._next;(n._prev=o?o._prev:u)?n._prev._next=n:l=n,(n._next=o)?o._prev=n:u=n,n=i}e._pt=l},Un=(function(){function r(n,i,o,l,u,c,d,p,m){this.t=i,this.s=l,this.c=u,this.p=o,this.r=c||f_,this.d=d||this,this.set=p||km,this.pr=m||0,this._next=n,n&&(n._prev=this)}var e=r.prototype;return e.modifier=function(i,o,l){this.mSet=this.mSet||this.set,this.set=M3,this.m=i,this.mt=l,this.tween=o},r})();Hn(xm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return vm[r]=1});cr.TweenMax=cr.TweenLite=Ft;cr.TimelineLite=cr.TimelineMax=In;dt=new In({sortChildren:!1,defaults:Ml,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ur.stringFilter=s_;var Zs=[],Fc={},j3=[],ax=0,F3=0,Fh=function(e){return(Fc[e]||j3).map(function(n){return n()})},Ll=function(){var e=Date.now(),n=[];e-ax>2&&(Fh("matchMediaInit"),Zs.forEach(function(i){var o=i.queries,l=i.conditions,u,c,d,p;for(c in o)u=si.matchMedia(o[c]).matches,u&&(d=1),u!==l[c]&&(l[c]=u,p=1);p&&(i.revert(),d&&n.push(i))}),Fh("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(o){return i.add(null,o)})}),ax=e,Fh("matchMedia"))},p_=(function(){function r(n,i){this.selector=i&&vp(i),this.data=[],this._r=[],this.isReverted=!1,this.id=F3++,n&&this.add(n)}var e=r.prototype;return e.add=function(i,o,l){xt(i)&&(l=o,o=i,i=xt);var u=this,c=function(){var p=at,m=u.selector,v;return p&&p!==u&&p.data.push(u),l&&(u.selector=vp(l)),at=u,v=o.apply(u,arguments),xt(v)&&u._r.push(v),at=p,u.selector=m,u.isReverted=!1,v};return u.last=c,i===xt?c(u,function(d){return u.add(null,d)}):i?u[i]=c:c},e.ignore=function(i){var o=at;at=null,i(this),at=o},e.getTweens=function(){var i=[];return this.data.forEach(function(o){return o instanceof r?i.push.apply(i,o.getTweens()):o instanceof Ft&&!(o.parent&&o.parent.data==="nested")&&i.push(o)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,o){var l=this;if(i?(function(){for(var c=l.getTweens(),d=l.data.length,p;d--;)p=l.data[d],p.data==="isFlip"&&(p.revert(),p.getChildren(!0,!0,!1).forEach(function(m){return c.splice(c.indexOf(m),1)}));for(c.map(function(m){return{g:m._dur||m._delay||m._sat&&!m._sat.vars.immediateRender?m.globalTime(0):-1/0,t:m}}).sort(function(m,v){return v.g-m.g||-1/0}).forEach(function(m){return m.t.revert(i)}),d=l.data.length;d--;)p=l.data[d],p instanceof In?p.data!=="nested"&&(p.scrollTrigger&&p.scrollTrigger.revert(),p.kill()):!(p instanceof Ft)&&p.revert&&p.revert(i);l._r.forEach(function(m){return m(i,l)}),l.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),o){for(var u=Zs.length;u--;)Zs[u].id===this.id&&Zs.splice(u,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(Ll):c.removeEventListener("change",Ll)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),N3=(function(){function r(n){this.contexts=[],this.scope=n,at&&at.data.push(this)}var e=r.prototype;return e.add=function(i,o,l){hi(i)||(i={matches:i});var u=new p_(0,l||this.scope),c=u.conditions={},d,p,m;at&&!u.selector&&(u.selector=at.selector),this.contexts.push(u),o=u.add("onMatch",o),u.queries=i;for(p in i)p==="all"?m=1:(d=si.matchMedia(i[p]),d&&(Zs.indexOf(u)<0&&Zs.push(u),(c[p]=d.matches)&&(m=1),d.addListener?d.addListener(Ll):d.addEventListener("change",Ll),(u._mqs||(u._mqs=[])).push(d)));return m&&o(u,function(v){return u.add(null,v)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(o){return o.kill(i,!0)})},r})(),nf={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];n.forEach(function(o){return n_(o)})},timeline:function(e){return new In(e)},getTweensOf:function(e,n){return dt.getTweensOf(e,n)},getProperty:function(e,n,i,o){Gt(e)&&(e=Cr(e)[0]);var l=Ks(e||{}).get,u=i?Hw:Ww;return i==="native"&&(i=""),e&&(n?u((rr[n]&&rr[n].get||l)(e,n,i,o)):function(c,d,p){return u((rr[c]&&rr[c].get||l)(e,c,d,p))})},quickSetter:function(e,n,i){if(e=Cr(e),e.length>1){var o=e.map(function(m){return Yn.quickSetter(m,n,i)}),l=o.length;return function(m){for(var v=l;v--;)o[v](m)}}e=e[0]||{};var u=rr[n],c=Ks(e),d=c.harness&&(c.harness.aliases||{})[n]||n,p=u?function(m){var v=new u;Uo._pt=0,v.init(e,i?m+i:m,Uo,0,[e]),v.render(1,v),Uo._pt&&Tm(1,Uo)}:c.set(e,d);return u?p:function(m){return p(e,d,i?m+i:m,c,1)}},quickTo:function(e,n,i){var o,l=Yn.to(e,fr((o={},o[n]="+=0.1",o.paused=!0,o.stagger=0,o),i||{})),u=function(d,p,m){return l.resetTo(n,d,p,m)};return u.tween=l,u},isTweening:function(e){return dt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Qs(e.ease,Ml.ease)),nx(Ml,e||{})},config:function(e){return nx(ur,e||{})},registerEffect:function(e){var n=e.name,i=e.effect,o=e.plugins,l=e.defaults,u=e.extendTimeline;(o||"").split(",").forEach(function(c){return c&&!rr[c]&&!cr[c]&&jl(n+" effect requires "+c+" plugin.")}),Ch[n]=function(c,d,p){return i(Cr(c),fr(d||{},l),p)},u&&(In.prototype[n]=function(c,d,p){return this.add(Ch[n](c,hi(d)?d:(p=d)&&{},this),p)})},registerEase:function(e,n){Ve[e]=Qs(n)},parseEase:function(e,n){return arguments.length?Qs(e,n):Ve},getById:function(e){return dt.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var i=new In(e),o,l;for(i.smoothChildTiming=Wn(e.smoothChildTiming),dt.remove(i),i._dp=0,i._time=i._tTime=dt._time,o=dt._first;o;)l=o._next,(n||!(!o._dur&&o instanceof Ft&&o.vars.onComplete===o._targets[0]))&&li(i,o,o._start-o._delay),o=l;return li(dt,i,0),i},context:function(e,n){return e?new p_(e,n):at},matchMedia:function(e){return new N3(e)},matchMediaRefresh:function(){return Zs.forEach(function(e){var n=e.conditions,i,o;for(o in n)n[o]&&(n[o]=!1,i=1);i&&e.revert()})||Ll()},addEventListener:function(e,n){var i=Fc[e]||(Fc[e]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(e,n){var i=Fc[e],o=i&&i.indexOf(n);o>=0&&i.splice(o,1)},utils:{wrap:u3,wrapYoyo:c3,distribute:qw,random:Zw,snap:Qw,normalize:l3,getUnit:fn,clamp:i3,splitColor:r_,toArray:Cr,selector:vp,mapRange:e_,pipe:o3,unitize:a3,interpolate:f3,shuffle:Kw},install:zw,effects:Ch,ticker:sr,updateRoot:In.updateRoot,plugins:rr,globalTimeline:dt,core:{PropTween:Un,globals:Ow,Tween:Ft,Timeline:In,Animation:Rl,getCache:Ks,_removeLinkedListItem:gf,reverting:function(){return en},context:function(e){return e&&at&&(at.data.push(e),e._ctx=at),at},suppressOverwrites:function(e){return hm=e}}};Hn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return nf[r]=Ft[r]});sr.add(In.updateRoot);Uo=nf.to({},{duration:0});var D3=function(e,n){for(var i=e._pt;i&&i.p!==n&&i.op!==n&&i.fp!==n;)i=i._next;return i},R3=function(e,n){var i=e._targets,o,l,u;for(o in n)for(l=i.length;l--;)u=e._ptLookup[l][o],u&&(u=u.d)&&(u._pt&&(u=D3(u,o)),u&&u.modifier&&u.modifier(n[o],e,i[l],o))},Nh=function(e,n){return{name:e,headless:1,rawVars:1,init:function(o,l,u){u._onInit=function(c){var d,p;if(Gt(l)&&(d={},Hn(l,function(m){return d[m]=1}),l=d),n){d={};for(p in l)d[p]=n(l[p]);l=d}R3(c,l)}}}},Yn=nf.registerPlugin({name:"attr",init:function(e,n,i,o,l){var u,c,d;this.tween=i;for(u in n)d=e.getAttribute(u)||"",c=this.add(e,"setAttribute",(d||0)+"",n[u],o,l,0,0,u),c.op=u,c.b=d,this._props.push(u)},render:function(e,n){for(var i=n._pt;i;)en?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,n){for(var i=n.length;i--;)this.add(e,i,e[i]||0,n[i],0,0,0,0,0,1)}},Nh("roundProps",xp),Nh("modifiers"),Nh("snap",Qw))||nf;Ft.version=In.version=Yn.version="3.15.1";Aw=1;mm()&&oa();Ve.Power0;Ve.Power1;Ve.Power2;Ve.Power3;Ve.Power4;Ve.Linear;Ve.Quad;Ve.Cubic;Ve.Quart;Ve.Quint;Ve.Strong;Ve.Elastic;Ve.Back;Ve.SteppedEase;Ve.Bounce;Ve.Sine;Ve.Expo;Ve.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var lx,ss,Xo,Cm,$s,ux,Pm,L3=function(){return typeof window<"u"},Ni={},Vs=180/Math.PI,Go=Math.PI/180,No=Math.atan2,cx=1e8,Mm=/([A-Z])/g,A3=/(left|right|width|margin|padding|x)/i,z3=/[\s,\(]\S/,ui={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},_p=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},O3=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},I3=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},V3=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},B3=function(e,n){var i=n.s+n.c*e;n.set(n.t,n.p,~~(i+(i<0?-.5:.5))+n.u,n)},m_=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},g_=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},W3=function(e,n,i){return e.style[n]=i},H3=function(e,n,i){return e.style.setProperty(n,i)},U3=function(e,n,i){return e._gsap[n]=i},$3=function(e,n,i){return e._gsap.scaleX=e._gsap.scaleY=i},Y3=function(e,n,i,o,l){var u=e._gsap;u.scaleX=u.scaleY=i,u.renderTransform(l,u)},X3=function(e,n,i,o,l){var u=e._gsap;u[n]=i,u.renderTransform(l,u)},ht="transform",$n=ht+"Origin",G3=function r(e,n){var i=this,o=this.target,l=o.style,u=o._gsap;if(e in Ni&&l){if(this.tfm=this.tfm||{},e!=="transform")e=ui[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return i.tfm[c]=Ti(o,c)}):this.tfm[e]=u.x?u[e]:Ti(o,e),e===$n&&(this.tfm.zOrigin=u.zOrigin);else return ui.transform.split(",").forEach(function(c){return r.call(i,c,n)});if(this.props.indexOf(ht)>=0)return;u.svg&&(this.svgo=o.getAttribute("data-svg-origin"),this.props.push($n,n,"")),e=ht}(l||n)&&this.props.push(e,n,l[e])},y_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},K3=function(){var e=this.props,n=this.target,i=n.style,o=n._gsap,l,u;for(l=0;l<e.length;l+=3)e[l+1]?e[l+1]===2?n[e[l]](e[l+2]):n[e[l]]=e[l+2]:e[l+2]?i[e[l]]=e[l+2]:i.removeProperty(e[l].substr(0,2)==="--"?e[l]:e[l].replace(Mm,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)o[u]=this.tfm[u];o.svg&&(o.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),l=Pm(),(!l||!l.isStart)&&!i[ht]&&(y_(i),o.zOrigin&&i[$n]&&(i[$n]+=" "+o.zOrigin+"px",o.zOrigin=0,o.renderTransform()),o.uncache=1)}},v_=function(e,n){var i={target:e,props:[],revert:K3,save:G3};return e._gsap||Yn.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(o){return i.save(o)}),i},x_,Sp=function(e,n){var i=ss.createElementNS?ss.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ss.createElement(e);return i&&i.style?i:ss.createElement(e)},ar=function r(e,n,i){var o=getComputedStyle(e);return o[n]||o.getPropertyValue(n.replace(Mm,"-$1").toLowerCase())||o.getPropertyValue(n)||!i&&r(e,aa(n)||n,1)||""},fx="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,n,i){var o=n||$s,l=o.style,u=5;if(e in l&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(fx[u]+e in l););return u<0?null:(u===3?"ms":u>=0?fx[u]:"")+e},bp=function(){L3()&&window.document&&(lx=window,ss=lx.document,Xo=ss.documentElement,$s=Sp("div")||{style:{}},Sp("div"),ht=aa(ht),$n=ht+"Origin",$s.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",x_=!!aa("perspective"),Pm=Yn.core.reverting,Cm=1)},dx=function(e){var n=e.ownerSVGElement,i=Sp("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),o=e.cloneNode(!0),l;o.style.display="block",i.appendChild(o),Xo.appendChild(i);try{l=o.getBBox()}catch{}return i.removeChild(o),Xo.removeChild(i),l},hx=function(e,n){for(var i=n.length;i--;)if(e.hasAttribute(n[i]))return e.getAttribute(n[i])},w_=function(e){var n,i;try{n=e.getBBox()}catch{n=dx(e),i=1}return n&&(n.width||n.height)||i||(n=dx(e)),n&&!n.width&&!n.x&&!n.y?{x:+hx(e,["x","cx","x1"])||0,y:+hx(e,["y","cy","y1"])||0,width:0,height:0}:n},__=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&w_(e))},ms=function(e,n){if(n){var i=e.style,o;n in Ni&&n!==$n&&(n=ht),i.removeProperty?(o=n.substr(0,2),(o==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),i.removeProperty(o==="--"?n:n.replace(Mm,"-$1").toLowerCase())):i.removeAttribute(n)}},os=function(e,n,i,o,l,u){var c=new Un(e._pt,n,i,0,1,u?g_:m_);return e._pt=c,c.b=o,c.e=l,e._props.push(i),c},px={deg:1,rad:1,turn:1},q3={grid:1,flex:1},gs=function r(e,n,i,o){var l=parseFloat(i)||0,u=(i+"").trim().substr((l+"").length)||"px",c=$s.style,d=A3.test(n),p=e.tagName.toLowerCase()==="svg",m=(p?"client":"offset")+(d?"Width":"Height"),v=100,x=o==="px",w=o==="%",b,S,k,C;if(o===u||!l||px[o]||px[u])return l;if(u!=="px"&&!x&&(l=r(e,n,i,"px")),C=e.getCTM&&__(e),(w||u==="%")&&(Ni[n]||~n.indexOf("adius")))return b=C?e.getBBox()[d?"width":"height"]:e[m],kt(w?l/b*v:l/100*b);if(c[d?"width":"height"]=v+(x?u:o),S=o!=="rem"&&~n.indexOf("adius")||o==="em"&&e.appendChild&&!p?e:e.parentNode,C&&(S=(e.ownerSVGElement||{}).parentNode),(!S||S===ss||!S.appendChild)&&(S=ss.body),k=S._gsap,k&&w&&k.width&&d&&k.time===sr.time&&!k.uncache)return kt(l/k.width*v);if(w&&(n==="height"||n==="width")){var M=e.style[n];e.style[n]=v+o,b=e[m],M?e.style[n]=M:ms(e,n)}else(w||u==="%")&&!q3[ar(S,"display")]&&(c.position=ar(e,"position")),S===e&&(c.position="static"),S.appendChild($s),b=$s[m],S.removeChild($s),c.position="absolute";return d&&w&&(k=Ks(S),k.time=sr.time,k.width=S[m]),kt(x?b*l/v:b&&l?v/b*l:0)},Ti=function(e,n,i,o){var l;return Cm||bp(),n in ui&&n!=="transform"&&(n=ui[n],~n.indexOf(",")&&(n=n.split(",")[0])),Ni[n]&&n!=="transform"?(l=zl(e,o),l=n!=="transformOrigin"?l[n]:l.svg?l.origin:sf(ar(e,$n))+" "+l.zOrigin+"px"):(l=e.style[n],(!l||l==="auto"||o||~(l+"").indexOf("calc("))&&(l=rf[n]&&rf[n](e,n,i)||ar(e,n)||Vw(e,n)||(n==="opacity"?1:0))),i&&!~(l+"").trim().indexOf(" ")?gs(e,n,l,i)+i:l},Q3=function(e,n,i,o){if(!i||i==="none"){var l=aa(n,e,1),u=l&&ar(e,l,1);u&&u!==i?(n=l,i=u):n==="borderColor"&&(i=ar(e,"borderTopColor"))}var c=new Un(this._pt,e.style,n,0,1,d_),d=0,p=0,m,v,x,w,b,S,k,C,M,j,P,L;if(c.b=i,c.e=o,i+="",o+="",o.substring(0,6)==="var(--"&&(o=ar(e,o.substring(4,o.indexOf(")")))),o==="auto"&&(S=e.style[n],e.style[n]=o,o=ar(e,n)||o,S?e.style[n]=S:ms(e,n)),m=[i,o],s_(m),i=m[0],o=m[1],x=i.match(Ho)||[],L=o.match(Ho)||[],L.length){for(;v=Ho.exec(o);)k=v[0],M=o.substring(d,v.index),b?b=(b+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(b=1),k!==(S=x[p++]||"")&&(w=parseFloat(S)||0,P=S.substr((w+"").length),k.charAt(1)==="="&&(k=Yo(w,k)+P),C=parseFloat(k),j=k.substr((C+"").length),d=Ho.lastIndex-j.length,j||(j=j||ur.units[n]||P,d===o.length&&(o+=j,c.e+=j)),P!==j&&(w=gs(e,n,S,j)||0),c._pt={_next:c._pt,p:M||p===1?M:",",s:w,c:C-w,m:b&&b<4||n==="zIndex"?Math.round:0});c.c=d<o.length?o.substring(d,o.length):""}else c.r=n==="display"&&o==="none"?g_:m_;return Lw.test(o)&&(c.e=0),this._pt=c,c},mx={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Z3=function(e){var n=e.split(" "),i=n[0],o=n[1]||"50%";return(i==="top"||i==="bottom"||o==="left"||o==="right")&&(e=i,i=o,o=e),n[0]=mx[i]||i,n[1]=mx[o]||o,n.join(" ")},J3=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,o=i.style,l=n.u,u=i._gsap,c,d,p;if(l==="all"||l===!0)o.cssText="",d=1;else for(l=l.split(","),p=l.length;--p>-1;)c=l[p],Ni[c]&&(d=1,c=c==="transformOrigin"?$n:ht),ms(i,c);d&&(ms(i,ht),u&&(u.svg&&i.removeAttribute("transform"),o.scale=o.rotate=o.translate="none",zl(i,1),u.uncache=1,y_(o)))}},rf={clearProps:function(e,n,i,o,l){if(l.data!=="isFromStart"){var u=e._pt=new Un(e._pt,n,i,0,0,J3);return u.u=o,u.pr=-10,u.tween=l,e._props.push(i),1}}},Al=[1,0,0,1,0,0],S_={},b_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},gx=function(e){var n=ar(e,ht);return b_(n)?Al:n.substr(7).match(Rw).map(kt)},jm=function(e,n){var i=e._gsap||Ks(e),o=e.style,l=gx(e),u,c,d,p;return i.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,l=[d.a,d.b,d.c,d.d,d.e,d.f],l.join(",")==="1,0,0,1,0,0"?Al:l):(l===Al&&!e.offsetParent&&e!==Xo&&!i.svg&&(d=o.display,o.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(p=1,c=e.nextElementSibling,Xo.appendChild(e)),l=gx(e),d?o.display=d:ms(e,"display"),p&&(c?u.insertBefore(e,c):u?u.appendChild(e):Xo.removeChild(e))),n&&l.length>6?[l[0],l[1],l[4],l[5],l[12],l[13]]:l)},kp=function(e,n,i,o,l,u){var c=e._gsap,d=l||jm(e,!0),p=c.xOrigin||0,m=c.yOrigin||0,v=c.xOffset||0,x=c.yOffset||0,w=d[0],b=d[1],S=d[2],k=d[3],C=d[4],M=d[5],j=n.split(" "),P=parseFloat(j[0])||0,L=parseFloat(j[1])||0,O,R,I,W;i?d!==Al&&(R=w*k-b*S)&&(I=P*(k/R)+L*(-S/R)+(S*M-k*C)/R,W=P*(-b/R)+L*(w/R)-(w*M-b*C)/R,P=I,L=W):(O=w_(e),P=O.x+(~j[0].indexOf("%")?P/100*O.width:P),L=O.y+(~(j[1]||j[0]).indexOf("%")?L/100*O.height:L)),o||o!==!1&&c.smooth?(C=P-p,M=L-m,c.xOffset=v+(C*w+M*S)-C,c.yOffset=x+(C*b+M*k)-M):c.xOffset=c.yOffset=0,c.xOrigin=P,c.yOrigin=L,c.smooth=!!o,c.origin=n,c.originIsAbsolute=!!i,e.style[$n]="0px 0px",u&&(os(u,c,"xOrigin",p,P),os(u,c,"yOrigin",m,L),os(u,c,"xOffset",v,c.xOffset),os(u,c,"yOffset",x,c.yOffset)),e.setAttribute("data-svg-origin",P+" "+L)},zl=function(e,n){var i=e._gsap||new a_(e);if("x"in i&&!n&&!i.uncache)return i;var o=e.style,l=i.scaleX<0,u="px",c="deg",d=getComputedStyle(e),p=ar(e,$n)||"0",m,v,x,w,b,S,k,C,M,j,P,L,O,R,I,W,z,J,Y,he,se,pe,ce,te,U,Q,T,N,$,xe,fe,we;return m=v=x=S=k=C=M=j=P=0,w=b=1,i.svg=!!(e.getCTM&&__(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(o[ht]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[ht]!=="none"?d[ht]:"")),o.scale=o.rotate=o.translate="none"),R=jm(e,i.svg),i.svg&&(i.uncache?(U=e.getBBox(),p=i.xOrigin-U.x+"px "+(i.yOrigin-U.y)+"px",te=""):te=!n&&e.getAttribute("data-svg-origin"),kp(e,te||p,!!te||i.originIsAbsolute,i.smooth!==!1,R)),L=i.xOrigin||0,O=i.yOrigin||0,R!==Al&&(J=R[0],Y=R[1],he=R[2],se=R[3],m=pe=R[4],v=ce=R[5],R.length===6?(w=Math.sqrt(J*J+Y*Y),b=Math.sqrt(se*se+he*he),S=J||Y?No(Y,J)*Vs:0,M=he||se?No(he,se)*Vs+S:0,M&&(b*=Math.abs(Math.cos(M*Go))),i.svg&&(m-=L-(L*J+O*he),v-=O-(L*Y+O*se))):(we=R[6],xe=R[7],T=R[8],N=R[9],$=R[10],fe=R[11],m=R[12],v=R[13],x=R[14],I=No(we,$),k=I*Vs,I&&(W=Math.cos(-I),z=Math.sin(-I),te=pe*W+T*z,U=ce*W+N*z,Q=we*W+$*z,T=pe*-z+T*W,N=ce*-z+N*W,$=we*-z+$*W,fe=xe*-z+fe*W,pe=te,ce=U,we=Q),I=No(-he,$),C=I*Vs,I&&(W=Math.cos(-I),z=Math.sin(-I),te=J*W-T*z,U=Y*W-N*z,Q=he*W-$*z,fe=se*z+fe*W,J=te,Y=U,he=Q),I=No(Y,J),S=I*Vs,I&&(W=Math.cos(I),z=Math.sin(I),te=J*W+Y*z,U=pe*W+ce*z,Y=Y*W-J*z,ce=ce*W-pe*z,J=te,pe=U),k&&Math.abs(k)+Math.abs(S)>359.9&&(k=S=0,C=180-C),w=kt(Math.sqrt(J*J+Y*Y+he*he)),b=kt(Math.sqrt(ce*ce+we*we)),I=No(pe,ce),M=Math.abs(I)>2e-4?I*Vs:0,P=fe?1/(fe<0?-fe:fe):0),i.svg&&(te=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!b_(ar(e,ht)),te&&e.setAttribute("transform",te))),Math.abs(M)>90&&Math.abs(M)<270&&(l?(w*=-1,M+=S<=0?180:-180,S+=S<=0?180:-180):(b*=-1,M+=M<=0?180:-180)),n=n||i.uncache,i.x=m-((i.xPercent=m&&(!n&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-m)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+u,i.y=v-((i.yPercent=v&&(!n&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-v)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+u,i.z=x+u,i.scaleX=kt(w),i.scaleY=kt(b),i.rotation=kt(S)+c,i.rotationX=kt(k)+c,i.rotationY=kt(C)+c,i.skewX=M+c,i.skewY=j+c,i.transformPerspective=P+u,(i.zOrigin=parseFloat(p.split(" ")[2])||!n&&i.zOrigin||0)&&(o[$n]=sf(p)),i.xOffset=i.yOffset=0,i.force3D=ur.force3D,i.renderTransform=i.svg?t4:x_?k_:e4,i.uncache=0,i},sf=function(e){return(e=e.split(" "))[0]+" "+e[1]},Dh=function(e,n,i){var o=fn(n);return kt(parseFloat(n)+parseFloat(gs(e,"x",i+"px",o)))+o},e4=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,k_(e,n)},As="0deg",Ka="0px",zs=") ",k_=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.z,p=i.rotation,m=i.rotationY,v=i.rotationX,x=i.skewX,w=i.skewY,b=i.scaleX,S=i.scaleY,k=i.transformPerspective,C=i.force3D,M=i.target,j=i.zOrigin,P="",L=C==="auto"&&e&&e!==1||C===!0;if(j&&(v!==As||m!==As)){var O=parseFloat(m)*Go,R=Math.sin(O),I=Math.cos(O),W;O=parseFloat(v)*Go,W=Math.cos(O),u=Dh(M,u,R*W*-j),c=Dh(M,c,-Math.sin(O)*-j),d=Dh(M,d,I*W*-j+j)}k!==Ka&&(P+="perspective("+k+zs),(o||l)&&(P+="translate("+o+"%, "+l+"%) "),(L||u!==Ka||c!==Ka||d!==Ka)&&(P+=d!==Ka||L?"translate3d("+u+", "+c+", "+d+") ":"translate("+u+", "+c+zs),p!==As&&(P+="rotate("+p+zs),m!==As&&(P+="rotateY("+m+zs),v!==As&&(P+="rotateX("+v+zs),(x!==As||w!==As)&&(P+="skew("+x+", "+w+zs),(b!==1||S!==1)&&(P+="scale("+b+", "+S+zs),M.style[ht]=P||"translate(0, 0)"},t4=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.rotation,p=i.skewX,m=i.skewY,v=i.scaleX,x=i.scaleY,w=i.target,b=i.xOrigin,S=i.yOrigin,k=i.xOffset,C=i.yOffset,M=i.forceCSS,j=parseFloat(u),P=parseFloat(c),L,O,R,I,W;d=parseFloat(d),p=parseFloat(p),m=parseFloat(m),m&&(m=parseFloat(m),p+=m,d+=m),d||p?(d*=Go,p*=Go,L=Math.cos(d)*v,O=Math.sin(d)*v,R=Math.sin(d-p)*-x,I=Math.cos(d-p)*x,p&&(m*=Go,W=Math.tan(p-m),W=Math.sqrt(1+W*W),R*=W,I*=W,m&&(W=Math.tan(m),W=Math.sqrt(1+W*W),L*=W,O*=W)),L=kt(L),O=kt(O),R=kt(R),I=kt(I)):(L=v,I=x,O=R=0),(j&&!~(u+"").indexOf("px")||P&&!~(c+"").indexOf("px"))&&(j=gs(w,"x",u,"px"),P=gs(w,"y",c,"px")),(b||S||k||C)&&(j=kt(j+b-(b*L+S*R)+k),P=kt(P+S-(b*O+S*I)+C)),(o||l)&&(W=w.getBBox(),j=kt(j+o/100*W.width),P=kt(P+l/100*W.height)),W="matrix("+L+","+O+","+R+","+I+","+j+","+P+")",w.setAttribute("transform",W),M&&(w.style[ht]=W)},n4=function(e,n,i,o,l){var u=360,c=Gt(l),d=parseFloat(l)*(c&&~l.indexOf("rad")?Vs:1),p=d-o,m=o+p+"deg",v,x;return c&&(v=l.split("_")[1],v==="short"&&(p%=u,p!==p%(u/2)&&(p+=p<0?u:-u)),v==="cw"&&p<0?p=(p+u*cx)%u-~~(p/u)*u:v==="ccw"&&p>0&&(p=(p-u*cx)%u-~~(p/u)*u)),e._pt=x=new Un(e._pt,n,i,o,p,O3),x.e=m,x.u="deg",e._props.push(i),x},yx=function(e,n){for(var i in n)e[i]=n[i];return e},r4=function(e,n,i){var o=yx({},i._gsap),l="perspective,force3D,transformOrigin,svgOrigin",u=i.style,c,d,p,m,v,x,w,b;o.svg?(p=i.getAttribute("transform"),i.setAttribute("transform",""),u[ht]=n,c=zl(i,1),ms(i,ht),i.setAttribute("transform",p)):(p=getComputedStyle(i)[ht],u[ht]=n,c=zl(i,1),u[ht]=p);for(d in Ni)p=o[d],m=c[d],p!==m&&l.indexOf(d)<0&&(w=fn(p),b=fn(m),v=w!==b?gs(i,d,p,b):parseFloat(p),x=parseFloat(m),e._pt=new Un(e._pt,c,d,v,x-v,_p),e._pt.u=b||0,e._props.push(d));yx(c,o)};Hn("padding,margin,Width,Radius",function(r,e){var n="Top",i="Right",o="Bottom",l="Left",u=(e<3?[n,i,o,l]:[n+l,n+i,o+i,o+l]).map(function(c){return e<2?r+c:"border"+c+r});rf[e>1?"border"+r:r]=function(c,d,p,m,v){var x,w;if(arguments.length<4)return x=u.map(function(b){return Ti(c,b,p)}),w=x.join(" "),w.split(x[0]).length===5?x[0]:w;x=(m+"").split(" "),w={},u.forEach(function(b,S){return w[b]=x[S]=x[S]||x[(S-1)/2|0]}),c.init(d,w,v)}});var E_={name:"css",register:bp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,i,o,l){var u=this._props,c=e.style,d=i.vars.startAt,p,m,v,x,w,b,S,k,C,M,j,P,L,O,R,I,W;Cm||bp(),this.styles=this.styles||v_(e),I=this.styles.props,this.tween=i;for(S in n)if(S!=="autoRound"&&(m=n[S],!(rr[S]&&l_(S,n,i,o,e,l)))){if(w=typeof m,b=rf[S],w==="function"&&(m=m.call(i,o,e,l),w=typeof m),w==="string"&&~m.indexOf("random(")&&(m=Nl(m)),b)b(this,e,S,m,i)&&(R=1);else if(S.substr(0,2)==="--")p=(getComputedStyle(e).getPropertyValue(S)+"").trim(),m+="",cs.lastIndex=0,cs.test(p)||(k=fn(p),C=fn(m),C?k!==C&&(p=gs(e,S,p,C)+C):k&&(m+=k)),this.add(c,"setProperty",p,m,o,l,0,0,S),u.push(S),I.push(S,0,c[S]);else if(w!=="undefined"){if(d&&S in d?(p=typeof d[S]=="function"?d[S].call(i,o,e,l):d[S],Gt(p)&&~p.indexOf("random(")&&(p=Nl(p)),fn(p+"")||p==="auto"||(p+=ur.units[S]||fn(Ti(e,S))||""),(p+"").charAt(1)==="="&&(p=Ti(e,S))):p=Ti(e,S),x=parseFloat(p),M=w==="string"&&m.charAt(1)==="="&&m.substr(0,2),M&&(m=m.substr(2)),v=parseFloat(m),S in ui&&(S==="autoAlpha"&&(x===1&&Ti(e,"visibility")==="hidden"&&v&&(x=0),I.push("visibility",0,c.visibility),os(this,c,"visibility",x?"inherit":"hidden",v?"inherit":"hidden",!v)),S!=="scale"&&S!=="transform"&&(S=ui[S],~S.indexOf(",")&&(S=S.split(",")[0]))),j=S in Ni,j){if(this.styles.save(S),W=m,w==="string"&&m.substring(0,6)==="var(--"){if(m=ar(e,m.substring(4,m.indexOf(")"))),m.substring(0,5)==="calc("){var z=e.style.perspective;e.style.perspective=m,m=ar(e,"perspective"),z?e.style.perspective=z:ms(e,"perspective")}v=parseFloat(m)}if(P||(L=e._gsap,L.renderTransform&&!n.parseTransform||zl(e,n.parseTransform),O=n.smoothOrigin!==!1&&L.smooth,P=this._pt=new Un(this._pt,c,ht,0,1,L.renderTransform,L,0,-1),P.dep=1),S==="scale")this._pt=new Un(this._pt,L,"scaleY",L.scaleY,(M?Yo(L.scaleY,M+v):v)-L.scaleY||0,_p),this._pt.u=0,u.push("scaleY",S),S+="X";else if(S==="transformOrigin"){I.push($n,0,c[$n]),m=Z3(m),L.svg?kp(e,m,0,O,0,this):(C=parseFloat(m.split(" ")[2])||0,C!==L.zOrigin&&os(this,L,"zOrigin",L.zOrigin,C),os(this,c,S,sf(p),sf(m)));continue}else if(S==="svgOrigin"){kp(e,m,1,O,0,this);continue}else if(S in S_){n4(this,L,S,x,M?Yo(x,M+m):m);continue}else if(S==="smoothOrigin"){os(this,L,"smooth",L.smooth,m);continue}else if(S==="force3D"){L[S]=m;continue}else if(S==="transform"){r4(this,m,e);continue}}else S in c||(S=aa(S)||S);if(j||(v||v===0)&&(x||x===0)&&!z3.test(m)&&S in c)k=(p+"").substr((x+"").length),v||(v=0),C=fn(m)||(S in ur.units?ur.units[S]:k),k!==C&&(x=gs(e,S,p,C)),this._pt=new Un(this._pt,j?L:c,S,x,(M?Yo(x,M+v):v)-x,!j&&(C==="px"||S==="zIndex")&&n.autoRound!==!1?B3:_p),this._pt.u=C||0,j&&W!==m?(this._pt.b=p,this._pt.e=W,this._pt.r=V3):k!==C&&C!=="%"&&(this._pt.b=p,this._pt.r=I3);else if(S in c)Q3.call(this,e,S,p,M?M+m:m);else if(S in e)this.add(e,S,p||e[S],M?M+m:m,o,l);else if(S!=="parseTransform"){ym(S,m);continue}j||(S in c?I.push(S,0,c[S]):typeof e[S]=="function"?I.push(S,2,e[S]()):I.push(S,1,p||e[S])),u.push(S)}}R&&h_(this)},render:function(e,n){if(n.tween._time||!Pm())for(var i=n._pt;i;)i.r(e,i.d),i=i._next;else n.styles.revert()},get:Ti,aliases:ui,getSetter:function(e,n,i){var o=ui[n];return o&&o.indexOf(",")<0&&(n=o),n in Ni&&n!==$n&&(e._gsap.x||Ti(e,"x"))?i&&ux===i?n==="scale"?$3:U3:(ux=i||{})&&(n==="scale"?Y3:X3):e.style&&!pm(e.style[n])?W3:~n.indexOf("-")?H3:Em(e,n)},core:{_removeProperty:ms,_getMatrix:jm}};Yn.utils.checkPrefix=aa;Yn.core.getStyleSaver=v_;(function(r,e,n,i){var o=Hn(r+","+e+","+n,function(l){Ni[l]=1});Hn(e,function(l){ur.units[l]="deg",S_[l]=1}),ui[o[13]]=r+","+e,Hn(i,function(l){var u=l.split(":");ui[u[1]]=o[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Hn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ur.units[r]="px"});Yn.registerPlugin(E_);var rl=Yn.registerPlugin(E_)||Yn;rl.core.Tween;function i4(r,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function s4(r,e,n){return e&&i4(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Jt,Nc,Vn,as,ls,Ko,T_,Bs,qo,C_,Pi,Hr,P_,M_=function(){return Jt||typeof window<"u"&&(Jt=window.gsap)&&Jt.registerPlugin&&Jt},j_=1,$o=[],Re=[],di=[],vl=Date.now,Ep=function(e,n){return n},o4=function(){var e=qo.core,n=e.bridge||{},i=e._scrollers,o=e._proxies;i.push.apply(i,Re),o.push.apply(o,di),Re=i,di=o,Ep=function(u,c){return n[u](c)}},fs=function(e,n){return~di.indexOf(e)&&di[di.indexOf(e)+1][n]},xl=function(e){return!!~C_.indexOf(e)},_n=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:o!==!1,capture:!!l})},wn=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},cc="scrollLeft",fc="scrollTop",Tp=function(){return Pi&&Pi.isPressed||Re.cache++},of=function(e,n){var i=function o(l){if(l||l===0){j_&&Vn.history.scrollRestoration!=="manual"&&(Vn.history.scrollRestoration="manual");var u=Pi&&Pi.isPressed;l=o.v=Math.round(l)||(Pi&&Pi.iOS?1:0),e(l),o.cacheID=Re.cache,u&&Ep("ss",l)}else(n||Re.cache!==o.cacheID||Ep("ref"))&&(o.cacheID=Re.cache,o.v=e());return o.v+o.offset};return i.offset=0,e&&i},En={s:cc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:of(function(r){return arguments.length?Vn.scrollTo(r,zt.sc()):Vn.pageXOffset||as[cc]||ls[cc]||Ko[cc]||0})},zt={s:fc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:En,sc:of(function(r){return arguments.length?Vn.scrollTo(En.sc(),r):Vn.pageYOffset||as[fc]||ls[fc]||Ko[fc]||0})},On=function(e,n){return(n&&n._ctx&&n._ctx.selector||Jt.utils.toArray)(e)[0]||(typeof e=="string"&&Jt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},a4=function(e,n){for(var i=n.length;i--;)if(n[i]===e||n[i].contains(e))return!0;return!1},ys=function(e,n){var i=n.s,o=n.sc;xl(e)&&(e=as.scrollingElement||ls);var l=Re.indexOf(e),u=o===zt.sc?1:2;!~l&&(l=Re.push(e)-1),Re[l+u]||_n(e,"scroll",Tp);var c=Re[l+u],d=c||(Re[l+u]=of(fs(e,i),!0)||(xl(e)?o:of(function(p){return arguments.length?e[i]=p:e[i]})));return d.target=e,c||(d.smooth=Jt.getProperty(e,"scrollBehavior")==="smooth"),d},Cp=function(e,n,i){var o=e,l=e,u=vl(),c=u,d=n||50,p=Math.max(500,d*3),m=function(b,S){var k=vl();S||k-u>d?(l=o,o=b,c=u,u=k):i?o+=b:o=l+(b-l)/(k-c)*(u-c)},v=function(){l=o=i?0:o,c=u=0},x=function(b){var S=c,k=l,C=vl();return(b||b===0)&&b!==o&&m(b),u===c||C-c>p?0:(o+(i?k:-k))/((i?C:u)-S)*1e3};return{update:m,reset:v,getVelocity:x}},qa=function(e,n){return n&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},vx=function(e){var n=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(n)>=Math.abs(i)?n:i},F_=function(){qo=Jt.core.globals().ScrollTrigger,qo&&qo.core&&o4()},N_=function(e){return Jt=e||M_(),!Nc&&Jt&&typeof document<"u"&&document.body&&(Vn=window,as=document,ls=as.documentElement,Ko=as.body,C_=[Vn,as,ls,Ko],Jt.utils.clamp,P_=Jt.core.context||function(){},Bs="onpointerenter"in Ko?"pointer":"mouse",T_=Et.isTouch=Vn.matchMedia&&Vn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Vn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Hr=Et.eventTypes=("ontouchstart"in ls?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ls?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return j_=0},500),Nc=1),qo||F_(),Nc};En.op=zt;Re.cache=0;var Et=(function(){function r(n){this.init(n)}var e=r.prototype;return e.init=function(i){Nc||N_(Jt)||console.warn("Please gsap.registerPlugin(Observer)"),qo||F_();var o=i.tolerance,l=i.dragMinimum,u=i.type,c=i.target,d=i.lineHeight,p=i.debounce,m=i.preventDefault,v=i.onStop,x=i.onStopDelay,w=i.ignore,b=i.wheelSpeed,S=i.event,k=i.onDragStart,C=i.onDragEnd,M=i.onDrag,j=i.onPress,P=i.onRelease,L=i.onRight,O=i.onLeft,R=i.onUp,I=i.onDown,W=i.onChangeX,z=i.onChangeY,J=i.onChange,Y=i.onToggleX,he=i.onToggleY,se=i.onHover,pe=i.onHoverEnd,ce=i.onMove,te=i.ignoreCheck,U=i.isNormalizer,Q=i.onGestureStart,T=i.onGestureEnd,N=i.onWheel,$=i.onEnable,xe=i.onDisable,fe=i.onClick,we=i.scrollSpeed,_e=i.capture,Se=i.allowClicks,Ce=i.lockAxis,Pe=i.onLockAxis;this.target=c=On(c)||ls,this.vars=i,w&&(w=Jt.utils.toArray(w)),o=o||1e-9,l=l||0,b=b||1,we=we||1,u=u||"wheel,touch,pointer",p=p!==!1,d||(d=parseFloat(Vn.getComputedStyle(Ko).lineHeight)||22);var pt,wt,Ot,Le,et,Kt,tn,H=this,nn=0,Xn=0,Pn=i.passive||!m&&i.passive!==!1,$e=ys(c,En),Gn=ys(c,zt),jr=$e(),Kr=Gn(),_t=~u.indexOf("touch")&&!~u.indexOf("pointer")&&Hr[0]==="pointerdown",Fr=xl(c),tt=c.ownerDocument||as,rn=[0,0,0],pn=[0,0,0],mn=0,Nr=function(){return mn=vl()},mt=function(ge,Oe){return(H.event=ge)&&w&&a4(ge.target,w)||Oe&&_t&&ge.pointerType!=="touch"||te&&te(ge,Oe)},ws=function(){H._vx.reset(),H._vy.reset(),wt.pause(),v&&v(H)},dr=function(){var ge=H.deltaX=vx(rn),Oe=H.deltaY=vx(pn),ee=Math.abs(ge)>=o,be=Math.abs(Oe)>=o;J&&(ee||be)&&J(H,ge,Oe,rn,pn),ee&&(L&&H.deltaX>0&&L(H),O&&H.deltaX<0&&O(H),W&&W(H),Y&&H.deltaX<0!=nn<0&&Y(H),nn=H.deltaX,rn[0]=rn[1]=rn[2]=0),be&&(I&&H.deltaY>0&&I(H),R&&H.deltaY<0&&R(H),z&&z(H),he&&H.deltaY<0!=Xn<0&&he(H),Xn=H.deltaY,pn[0]=pn[1]=pn[2]=0),(Le||Ot)&&(ce&&ce(H),Ot&&(k&&Ot===1&&k(H),M&&M(H),Ot=0),Le=!1),Kt&&!(Kt=!1)&&Pe&&Pe(H),et&&(N(H),et=!1),pt=0},Di=function(ge,Oe,ee){rn[ee]+=ge,pn[ee]+=Oe,H._vx.update(ge),H._vy.update(Oe),p?pt||(pt=requestAnimationFrame(dr)):dr()},qr=function(ge,Oe){Ce&&!tn&&(H.axis=tn=Math.abs(ge)>Math.abs(Oe)?"x":"y",Kt=!0),tn!=="y"&&(rn[2]+=ge,H._vx.update(ge,!0)),tn!=="x"&&(pn[2]+=Oe,H._vy.update(Oe,!0)),p?pt||(pt=requestAnimationFrame(dr)):dr()},hr=function(ge){if(!mt(ge,1)){ge=qa(ge,m);var Oe=ge.clientX,ee=ge.clientY,be=Oe-H.x,me=ee-H.y,ke=H.isDragging;H.x=Oe,H.y=ee,(ke||(be||me)&&(Math.abs(H.startX-Oe)>=l||Math.abs(H.startY-ee)>=l))&&(Ot||(Ot=ke?2:1),ke||(H.isDragging=!0),qr(be,me))}},Dr=H.onPress=function(Te){mt(Te,1)||Te&&Te.button||(H.axis=tn=null,wt.pause(),H.isPressed=!0,Te=qa(Te),nn=Xn=0,H.startX=H.x=Te.clientX,H.startY=H.y=Te.clientY,H._vx.reset(),H._vy.reset(),_n(U?c:tt,Hr[1],hr,Pn,!0),H.deltaX=H.deltaY=0,j&&j(H))},Me=H.onRelease=function(Te){if(!mt(Te,1)){wn(U?c:tt,Hr[1],hr,!0);var ge=!isNaN(H.y-H.startY),Oe=H.isDragging,ee=Oe&&(Math.abs(H.x-H.startX)>3||Math.abs(H.y-H.startY)>3),be=qa(Te);!ee&&ge&&(H._vx.reset(),H._vy.reset(),m&&Se&&Jt.delayedCall(.08,function(){if(vl()-mn>300&&!Te.defaultPrevented){if(Te.target.click)Te.target.click();else if(tt.createEvent){var me=tt.createEvent("MouseEvents");me.initMouseEvent("click",!0,!0,Vn,1,be.screenX,be.screenY,be.clientX,be.clientY,!1,!1,!1,!1,0,null),Te.target.dispatchEvent(me)}}})),H.isDragging=H.isGesturing=H.isPressed=!1,v&&Oe&&!U&&wt.restart(!0),Ot&&dr(),C&&Oe&&C(H),P&&P(H,ee)}},Rr=function(ge){return ge.touches&&ge.touches.length>1&&(H.isGesturing=!0)&&Q(ge,H.isDragging)},It=function(){return(H.isGesturing=!1)||T(H)},Vt=function(ge){if(!mt(ge)){var Oe=$e(),ee=Gn();Di((Oe-jr)*we,(ee-Kr)*we,1),jr=Oe,Kr=ee,v&&wt.restart(!0)}},Mn=function(ge){if(!mt(ge)){ge=qa(ge,m),N&&(et=!0);var Oe=(ge.deltaMode===1?d:ge.deltaMode===2?Vn.innerHeight:1)*b;Di(ge.deltaX*Oe,ge.deltaY*Oe,0),v&&!U&&wt.restart(!0)}},Qr=function(ge){if(!mt(ge)){var Oe=ge.clientX,ee=ge.clientY,be=Oe-H.x,me=ee-H.y;H.x=Oe,H.y=ee,Le=!0,v&&wt.restart(!0),(be||me)&&qr(be,me)}},pi=function(ge){H.event=ge,se(H)},pr=function(ge){H.event=ge,pe(H)},Ri=function(ge){return mt(ge)||qa(ge,m)&&fe(H)};wt=H._dc=Jt.delayedCall(x||.25,ws).pause(),H.deltaX=H.deltaY=0,H._vx=Cp(0,50,!0),H._vy=Cp(0,50,!0),H.scrollX=$e,H.scrollY=Gn,H.isDragging=H.isGesturing=H.isPressed=!1,P_(this),H.enable=function(Te){return H.isEnabled||(_n(Fr?tt:c,"scroll",Tp),u.indexOf("scroll")>=0&&_n(Fr?tt:c,"scroll",Vt,Pn,_e),u.indexOf("wheel")>=0&&_n(c,"wheel",Mn,Pn,_e),(u.indexOf("touch")>=0&&T_||u.indexOf("pointer")>=0)&&(_n(c,Hr[0],Dr,Pn,_e),_n(tt,Hr[2],Me),_n(tt,Hr[3],Me),Se&&_n(c,"click",Nr,!0,!0),fe&&_n(c,"click",Ri),Q&&_n(tt,"gesturestart",Rr),T&&_n(tt,"gestureend",It),se&&_n(c,Bs+"enter",pi),pe&&_n(c,Bs+"leave",pr),ce&&_n(c,Bs+"move",Qr)),H.isEnabled=!0,H.isDragging=H.isGesturing=H.isPressed=Le=Ot=!1,H._vx.reset(),H._vy.reset(),jr=$e(),Kr=Gn(),Te&&Te.type&&Dr(Te),$&&$(H)),H},H.disable=function(){H.isEnabled&&($o.filter(function(Te){return Te!==H&&xl(Te.target)}).length||wn(Fr?tt:c,"scroll",Tp),H.isPressed&&(H._vx.reset(),H._vy.reset(),wn(U?c:tt,Hr[1],hr,!0)),wn(Fr?tt:c,"scroll",Vt,_e),wn(c,"wheel",Mn,_e),wn(c,Hr[0],Dr,_e),wn(tt,Hr[2],Me),wn(tt,Hr[3],Me),wn(c,"click",Nr,!0),wn(c,"click",Ri),wn(tt,"gesturestart",Rr),wn(tt,"gestureend",It),wn(c,Bs+"enter",pi),wn(c,Bs+"leave",pr),wn(c,Bs+"move",Qr),H.isEnabled=H.isPressed=H.isDragging=!1,xe&&xe(H))},H.kill=H.revert=function(){H.disable();var Te=$o.indexOf(H);Te>=0&&$o.splice(Te,1),Pi===H&&(Pi=0)},$o.push(H),U&&xl(c)&&(Pi=H),H.enable(S)},s4(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Et.version="3.15.1";Et.create=function(r){return new Et(r)};Et.register=N_;Et.getAll=function(){return $o.slice()};Et.getById=function(r){return $o.filter(function(e){return e.vars.id===r})[0]};M_()&&Jt.registerPlugin(Et);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oe,zo,De,Xe,ir,Ue,Fm,af,Ol,wl,il,dc,un,xf,Pp,bn,xx,wx,Oo,D_,Rh,R_,Sn,Mp,L_,A_,ns,jp,Nm,Qo,Dm,ds,Fp,Lh,hc=1,cn=Date.now,Ah=cn(),Pr=0,sl=0,_x=function(e,n,i){var o=nr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+n+"Clamp"]=o,o?e.substr(6,e.length-7):e},Sx=function(e,n){return n&&(!nr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},l4=function r(){return sl&&requestAnimationFrame(r)},bx=function(){return xf=1},kx=function(){return xf=0},oi=function(e){return e},ol=function(e){return Math.round(e*1e5)/1e5||0},z_=function(){return typeof window<"u"},O_=function(){return oe||z_()&&(oe=window.gsap)&&oe.registerPlugin&&oe},no=function(e){return!!~Fm.indexOf(e)},I_=function(e){return(e==="Height"?Dm:De["inner"+e])||ir["client"+e]||Ue["client"+e]},V_=function(e){return fs(e,"getBoundingClientRect")||(no(e)?function(){return zc.width=De.innerWidth,zc.height=Dm,zc}:function(){return Ci(e)})},u4=function(e,n,i){var o=i.d,l=i.d2,u=i.a;return(u=fs(e,"getBoundingClientRect"))?function(){return u()[o]}:function(){return(n?I_(l):e["client"+l])||0}},c4=function(e,n){return!n||~di.indexOf(e)?V_(e):function(){return zc}},ci=function(e,n){var i=n.s,o=n.d2,l=n.d,u=n.a;return Math.max(0,(i="scroll"+o)&&(u=fs(e,i))?u()-V_(e)()[l]:no(e)?(ir[i]||Ue[i])-I_(o):e[i]-e["offset"+o])},pc=function(e,n){for(var i=0;i<Oo.length;i+=3)(!n||~n.indexOf(Oo[i+1]))&&e(Oo[i],Oo[i+1],Oo[i+2])},nr=function(e){return typeof e=="string"},dn=function(e){return typeof e=="function"},al=function(e){return typeof e=="number"},Ws=function(e){return typeof e=="object"},Qa=function(e,n,i){return e&&e.progress(n?0:1)&&i&&e.pause()},Do=function(e,n,i){if(e.enabled){var o=e._ctx?e._ctx.add(function(){return n(e,i)}):n(e,i);o&&o.totalTime&&(e.callbackAnimation=o)}},Ro=Math.abs,B_="left",W_="top",Rm="right",Lm="bottom",Js="width",eo="height",_l="Right",Sl="Left",bl="Top",kl="Bottom",Mt="padding",Sr="margin",la="Width",Am="Height",Lt="px",br=function(e){return De.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},f4=function(e){var n=br(e).position;e.style.position=n==="absolute"||n==="fixed"?n:"relative"},Ex=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},Ci=function(e,n){var i=n&&br(e)[Pp]!=="matrix(1, 0, 0, 1, 0, 0)"&&oe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),o=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),o},lf=function(e,n){var i=n.d2;return e["offset"+i]||e["client"+i]||0},H_=function(e){var n=[],i=e.labels,o=e.duration(),l;for(l in i)n.push(i[l]/o);return n},d4=function(e){return function(n){return oe.utils.snap(H_(e),n)}},zm=function(e){var n=oe.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(o,l){return o-l});return i?function(o,l,u){u===void 0&&(u=.001);var c;if(!l)return n(o);if(l>0){for(o-=u,c=0;c<i.length;c++)if(i[c]>=o)return i[c];return i[c-1]}else for(c=i.length,o+=u;c--;)if(i[c]<=o)return i[c];return i[0]}:function(o,l,u){u===void 0&&(u=.001);var c=n(o);return!l||Math.abs(c-o)<u||c-o<0==l<0?c:n(l<0?o-e:o+e)}},h4=function(e){return function(n,i){return zm(H_(e))(n,i.direction)}},mc=function(e,n,i,o){return i.split(",").forEach(function(l){return e(n,l,o)})},Yt=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:!o,capture:!!l})},$t=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},gc=function(e,n,i){i=i&&i.wheelHandler,i&&(e(n,"wheel",i),e(n,"touchmove",i))},Tx={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},yc={toggleActions:"play",anticipatePin:0},uf={top:0,left:0,center:.5,bottom:1,right:1},Dc=function(e,n){if(nr(e)){var i=e.indexOf("="),o=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(o*=n/100),e=e.substr(0,i-1)),e=o+(e in uf?uf[e]*n:~e.indexOf("%")?parseFloat(e)*n/100:parseFloat(e)||0)}return e},vc=function(e,n,i,o,l,u,c,d){var p=l.startColor,m=l.endColor,v=l.fontSize,x=l.indent,w=l.fontWeight,b=Xe.createElement("div"),S=no(i)||fs(i,"pinType")==="fixed",k=e.indexOf("scroller")!==-1,C=S?Ue:i.tagName==="IFRAME"?i.contentDocument.body:i,M=e.indexOf("start")!==-1,j=M?p:m,P="border-color:"+j+";font-size:"+v+";color:"+j+";font-weight:"+w+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return P+="position:"+((k||d)&&S?"fixed;":"absolute;"),(k||d||!S)&&(P+=(o===zt?Rm:Lm)+":"+(u+parseFloat(x))+"px;"),c&&(P+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),b._isStart=M,b.setAttribute("class","gsap-marker-"+e+(n?" marker-"+n:"")),b.style.cssText=P,b.innerText=n||n===0?e+"-"+n:e,C.children[0]?C.insertBefore(b,C.children[0]):C.appendChild(b),b._offset=b["offset"+o.op.d2],Rc(b,0,o,M),b},Rc=function(e,n,i,o){var l={display:"block"},u=i[o?"os2":"p2"],c=i[o?"p2":"os2"];e._isFlipped=o,l[i.a+"Percent"]=o?-100:0,l[i.a]=o?"1px":0,l["border"+u+la]=1,l["border"+c+la]=0,l[i.p]=n+"px",oe.set(e,l)},Ne=[],Np={},Il,Cx=function(){return cn()-Pr>34&&(Il||(Il=requestAnimationFrame(Mi)))},Lo=function(){(!Sn||!Sn.isPressed||Sn.startX>Ue.clientWidth)&&(Re.cache++,Sn?Il||(Il=requestAnimationFrame(Mi)):Mi(),Pr||io("scrollStart"),Pr=cn())},zh=function(){A_=De.innerWidth,L_=De.innerHeight},ll=function(e){Re.cache++,(e===!0||!un&&!R_&&!Xe.fullscreenElement&&!Xe.webkitFullscreenElement&&(!Mp||A_!==De.innerWidth||Math.abs(De.innerHeight-L_)>De.innerHeight*.25))&&af.restart(!0)},ro={},p4=[],U_=function r(){return $t(je,"scrollEnd",r)||Ys(!0)},io=function(e){return ro[e]&&ro[e].map(function(n){return n()})||p4},tr=[],$_=function(e){for(var n=0;n<tr.length;n+=5)(!e||tr[n+4]&&tr[n+4].query===e)&&(tr[n].style.cssText=tr[n+1],tr[n].getBBox&&tr[n].setAttribute("transform",tr[n+2]||""),tr[n+3].uncache=1)},Y_=function(){Re.cache++,Re.forEach(function(e){return dn(e)&&(e.rec=e())})},Om=function(e,n){var i;for(bn=0;bn<Ne.length;bn++)i=Ne[bn],i&&(!n||i._ctx===n)&&(e?i.kill(1):i.revert(!0,!0));ds=!0,n&&$_(n),n||io("revert")},X_=function(e,n){Re.cache++,(n||!kn)&&Re.forEach(function(i){return dn(i)&&i.cacheID++&&(i.rec=0)}),nr(e)&&(Nm=e,De.history.scrollRestoration!==e&&(De.history.scrollRestoration=e))},kn,to=0,Px,m4=function(){if(Px!==to){var e=Px=to;requestAnimationFrame(function(){return e===to&&Ys(!0)})}},G_=function(){Ue.appendChild(Qo),Dm=!Sn&&Qo.offsetHeight||De.innerHeight,Ue.removeChild(Qo)},Mx=function(e){return Ol(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=e?"none":"block"})},Ys=function(e,n){if(ir=Xe.documentElement,Ue=Xe.body,Fm=[De,Xe,ir,Ue],Pr&&!e&&!ds){Yt(je,"scrollEnd",U_);return}G_(),kn=je.isRefreshing=!0,ds||Y_();var i=io("refreshInit");D_&&je.sort(),n||Om(),Re.forEach(function(o){dn(o)&&(o.smooth&&(o.target.style.scrollBehavior="auto"),o(0))}),Ne.slice(0).forEach(function(o){return o.refresh()}),ds=!1,Ne.forEach(function(o){if(o._subPinOffset&&o.pin){var l=o.vars.horizontal?"offsetWidth":"offsetHeight",u=o.pin[l];o.revert(!0,1),o.adjustPinSpacing(o.pin[l]-u),o.refresh()}}),Fp=1,Mx(!0),Ne.forEach(function(o){var l=ci(o.scroller,o._dir),u=o.vars.end==="max"||o._endClamp&&o.end>l,c=o._startClamp&&o.start>=l;(u||c)&&o.setPositions(c?l-1:o.start,u?Math.max(c?l:o.start+1,l):o.end,!0)}),Mx(!1),Fp=0,i.forEach(function(o){return o&&o.render&&o.render(-1)}),Re.forEach(function(o){dn(o)&&(o.smooth&&requestAnimationFrame(function(){return o.target.style.scrollBehavior="smooth"}),o.rec&&o(o.rec))}),X_(Nm,1),af.pause(),to++,kn=2,Mi(2),Ne.forEach(function(o){return dn(o.vars.onRefresh)&&o.vars.onRefresh(o)}),kn=je.isRefreshing=!1,io("refresh")},Dp=0,Lc=1,El,Mi=function(e){if(e===2||!kn&&!ds){je.isUpdating=!0,El&&El.update(0);var n=Ne.length,i=cn(),o=i-Ah>=50,l=n&&Ne[0].scroll();if(Lc=Dp>l?-1:1,kn||(Dp=l),o&&(Pr&&!xf&&i-Pr>200&&(Pr=0,io("scrollEnd")),il=Ah,Ah=i),Lc<0){for(bn=n;bn-- >0;)Ne[bn]&&Ne[bn].update(0,o);Lc=1}else for(bn=0;bn<n;bn++)Ne[bn]&&Ne[bn].update(0,o);je.isUpdating=!1}Il=0},Rp=[B_,W_,Lm,Rm,Sr+kl,Sr+_l,Sr+bl,Sr+Sl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Ac=Rp.concat([Js,eo,"boxSizing","max"+la,"max"+Am,"position",Sr,Mt,Mt+bl,Mt+_l,Mt+kl,Mt+Sl]),g4=function(e,n,i){Zo(i);var o=e._gsap;if(o.spacerIsNative)Zo(o.spacerState);else if(e._gsap.swappedIn){var l=n.parentNode;l&&(l.insertBefore(e,n),l.removeChild(n))}e._gsap.swappedIn=!1},Oh=function(e,n,i,o){if(!e._gsap.swappedIn){for(var l=Rp.length,u=n.style,c=e.style,d;l--;)d=Rp[l],u[d]=i[d];u.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(u.display="inline-block"),c[Lm]=c[Rm]="auto",u.flexBasis=i.flexBasis||"auto",u.overflow="visible",u.boxSizing="border-box",u[Js]=lf(e,En)+Lt,u[eo]=lf(e,zt)+Lt,u[Mt]=c[Sr]=c[W_]=c[B_]="0",Zo(o),c[Js]=c["max"+la]=i[Js],c[eo]=c["max"+Am]=i[eo],c[Mt]=i[Mt],e.parentNode!==n&&(e.parentNode.insertBefore(n,e),n.appendChild(e)),e._gsap.swappedIn=!0}},y4=/([A-Z])/g,Zo=function(e){if(e){var n=e.t.style,i=e.length,o=0,l,u;for((e.t._gsap||oe.core.getCache(e.t)).uncache=1;o<i;o+=2)u=e[o+1],l=e[o],u?n[l]=u:n[l]&&n.removeProperty(l.replace(y4,"-$1").toLowerCase())}},xc=function(e){for(var n=Ac.length,i=e.style,o=[],l=0;l<n;l++)o.push(Ac[l],i[Ac[l]]);return o.t=e,o},v4=function(e,n,i){for(var o=[],l=e.length,u=i?8:0,c;u<l;u+=2)c=e[u],o.push(c,c in n?n[c]:e[u+1]);return o.t=e.t,o},zc={left:0,top:0},jx=function(e,n,i,o,l,u,c,d,p,m,v,x,w,b){dn(e)&&(e=e(d)),nr(e)&&e.substr(0,3)==="max"&&(e=x+(e.charAt(4)==="="?Dc("0"+e.substr(3),i):0));var S=w?w.time():0,k,C,M;if(w&&w.seek(0),isNaN(e)||(e=+e),al(e))w&&(e=oe.utils.mapRange(w.scrollTrigger.start,w.scrollTrigger.end,0,x,e)),c&&Rc(c,i,o,!0);else{dn(n)&&(n=n(d));var j=(e||"0").split(" "),P,L,O,R;M=On(n,d)||Ue,P=Ci(M)||{},(!P||!P.left&&!P.top)&&br(M).display==="none"&&(R=M.style.display,M.style.display="block",P=Ci(M),R?M.style.display=R:M.style.removeProperty("display")),L=Dc(j[0],P[o.d]),O=Dc(j[1]||"0",i),e=P[o.p]-p[o.p]-m+L+l-O,c&&Rc(c,O,o,i-O<20||c._isStart&&O>20),i-=i-O}if(b&&(d[b]=e||-.001,e<0&&(e=0)),u){var I=e+i,W=u._isStart;k="scroll"+o.d2,Rc(u,I,o,W&&I>20||!W&&(v?Math.max(Ue[k],ir[k]):u.parentNode[k])<=I+1),v&&(p=Ci(c),v&&(u.style[o.op.p]=p[o.op.p]-o.op.m-u._offset+Lt))}return w&&M&&(k=Ci(M),w.seek(x),C=Ci(M),w._caScrollDist=k[o.p]-C[o.p],e=e/w._caScrollDist*x),w&&w.seek(S),w?e:Math.round(e)},x4=/(webkit|moz|length|cssText|inset)/i,Fx=function(e,n,i,o){if(e.parentNode!==n){var l=e.style,u,c;if(n===Ue){e._stOrig=l.cssText,c=br(e);for(u in c)!+u&&!x4.test(u)&&c[u]&&typeof l[u]=="string"&&u!=="0"&&(l[u]=c[u]);l.top=i,l.left=o}else l.cssText=e._stOrig;oe.core.getCache(e).uncache=1,n.appendChild(e)}},K_=function(e,n,i){var o=n,l=o;return function(u){var c=Math.round(e());return c!==o&&c!==l&&Math.abs(c-o)>3&&Math.abs(c-l)>3&&(u=c,i&&i()),l=o,o=Math.round(u),o}},wc=function(e,n,i){var o={};o[n.p]="+="+i,oe.set(e,o)},Nx=function(e,n){var i=ys(e,n),o="_scroll"+n.p2,l=function u(c,d,p,m,v){var x=u.tween,w=d.onComplete,b={};p=p||i();var S=K_(i,p,function(){x.kill(),u.tween=0});return v=m&&v||0,m=m||c-p,x&&x.kill(),d[o]=c,d.inherit=!1,d.modifiers=b,b[o]=function(){return S(p+m*x.ratio+v*x.ratio*x.ratio)},d.onUpdate=function(){Re.cache++,u.tween&&Mi()},d.onComplete=function(){u.tween=0,w&&w.call(x)},x=u.tween=oe.to(e,d),x};return e[o]=i,i.wheelHandler=function(){return l.tween&&l.tween.kill()&&(l.tween=0)},Yt(e,"wheel",i.wheelHandler),je.isTouch&&Yt(e,"touchmove",i.wheelHandler),l},je=(function(){function r(n,i){zo||r.register(oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),jp(this),this.init(n,i)}var e=r.prototype;return e.init=function(i,o){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!sl){this.update=this.refresh=this.kill=oi;return}i=Ex(nr(i)||al(i)||i.nodeType?{trigger:i}:i,yc);var l=i,u=l.onUpdate,c=l.toggleClass,d=l.id,p=l.onToggle,m=l.onRefresh,v=l.scrub,x=l.trigger,w=l.pin,b=l.pinSpacing,S=l.invalidateOnRefresh,k=l.anticipatePin,C=l.onScrubComplete,M=l.onSnapComplete,j=l.once,P=l.snap,L=l.pinReparent,O=l.pinSpacer,R=l.containerAnimation,I=l.fastScrollEnd,W=l.preventOverlaps,z=i.horizontal||i.containerAnimation&&i.horizontal!==!1?En:zt,J=!v&&v!==0,Y=On(i.scroller||De),he=oe.core.getCache(Y),se=no(Y),pe=("pinType"in i?i.pinType:fs(Y,"pinType")||se&&"fixed")==="fixed",ce=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],te=J&&i.toggleActions.split(" "),U="markers"in i?i.markers:yc.markers,Q=se?0:parseFloat(br(Y)["border"+z.p2+la])||0,T=this,N=i.onRefreshInit&&function(){return i.onRefreshInit(T)},$=u4(Y,se,z),xe=c4(Y,se),fe=0,we=0,_e=0,Se=ys(Y,z),Ce,Pe,pt,wt,Ot,Le,et,Kt,tn,H,nn,Xn,Pn,$e,Gn,jr,Kr,_t,Fr,tt,rn,pn,mn,Nr,mt,ws,dr,Di,qr,hr,Dr,Me,Rr,It,Vt,Mn,Qr,pi,pr;if(T._startClamp=T._endClamp=!1,T._dir=z,k*=45,T.scroller=Y,T.scroll=R?R.time.bind(R):Se,wt=Se(),ds&&Se.rec==null&&(Se.rec=wt),T.vars=i,o=o||i.animation,"refreshPriority"in i&&(D_=1,i.refreshPriority===-9999&&(El=T)),he.tweenScroll=he.tweenScroll||{top:Nx(Y,zt),left:Nx(Y,En)},T.tweenTo=Ce=he.tweenScroll[z.p],T.scrubDuration=function(ee){Rr=al(ee)&&ee,Rr?Me?Me.duration(ee):Me=oe.to(o,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Rr,paused:!0,onComplete:function(){return C&&C(T)}}):(Me&&Me.progress(1).kill(),Me=0)},o&&(o.vars.lazy=!1,o._initted&&!T.isReverted||o.vars.immediateRender!==!1&&i.immediateRender!==!1&&o.duration()&&o.render(0,!0,!0),T.animation=o.pause(),o.scrollTrigger=T,T.scrubDuration(v),hr=0,d||(d=o.vars.id)),P&&((!Ws(P)||P.push)&&(P={snapTo:P}),"scrollBehavior"in Ue.style&&oe.set(se?[Ue,ir]:Y,{scrollBehavior:"auto"}),Re.forEach(function(ee){return dn(ee)&&ee.target===(se?Xe.scrollingElement||ir:Y)&&(ee.smooth=!1)}),pt=dn(P.snapTo)?P.snapTo:P.snapTo==="labels"?d4(o):P.snapTo==="labelsDirectional"?h4(o):P.directional!==!1?function(ee,be){return zm(P.snapTo)(ee,cn()-we<500?0:be.direction)}:oe.utils.snap(P.snapTo),It=P.duration||{min:.1,max:2},It=Ws(It)?wl(It.min,It.max):wl(It,It),Vt=oe.delayedCall(P.delay||Rr/2||.1,function(){var ee=Se(),be=cn()-we<500,me=Ce.tween;if((be||Math.abs(T.getVelocity())<10)&&!me&&!xf&&fe!==ee){var ke=(ee-Le)/$e,lt=o&&!J?o.totalProgress():ke,Fe=be?0:(lt-Dr)/(cn()-il)*1e3||0,nt=oe.utils.clamp(-ke,1-ke,Ro(Fe/2)*Fe/.185),Bt=ke+(P.inertia===!1?0:nt),st,Qe,Ie=P,jn=Ie.onStart,Ze=Ie.onInterrupt,gn=Ie.onComplete;if(st=pt(Bt,T),al(st)||(st=Bt),Qe=Math.max(0,Math.round(Le+st*$e)),ee<=et&&ee>=Le&&Qe!==ee){if(me&&!me._initted&&me.data<=Ro(Qe-ee))return;P.inertia===!1&&(nt=st-ke),Ce(Qe,{duration:It(Ro(Math.max(Ro(Bt-lt),Ro(st-lt))*.185/Fe/.05||0)),ease:P.ease||"power3",data:Ro(Qe-ee),onInterrupt:function(){return Vt.restart(!0)&&Ze&&Do(T,Ze)},onComplete:function(){T.update(),fe=Se(),o&&!J&&(Me?Me.resetTo("totalProgress",st,o._tTime/o._tDur):o.progress(st)),hr=Dr=o&&!J?o.totalProgress():T.progress,M&&M(T),gn&&Do(T,gn)}},ee,nt*$e,Qe-ee-nt*$e),jn&&Do(T,jn,Ce.tween)}}else T.isActive&&fe!==ee&&Vt.restart(!0)}).pause()),d&&(Np[d]=T),x=T.trigger=On(x||w!==!0&&w),pr=x&&x._gsap&&x._gsap.stRevert,pr&&(pr=pr(T)),w=w===!0?x:On(w),nr(c)&&(c={targets:x,className:c}),w&&(b===!1||b===Sr||(b=!b&&w.parentNode&&w.parentNode.style&&br(w.parentNode).display==="flex"?!1:Mt),T.pin=w,Pe=oe.core.getCache(w),Pe.spacer?Gn=Pe.pinState:(O&&(O=On(O),O&&!O.nodeType&&(O=O.current||O.nativeElement),Pe.spacerIsNative=!!O,O&&(Pe.spacerState=xc(O))),Pe.spacer=_t=O||Xe.createElement("div"),_t.classList.add("pin-spacer"),d&&_t.classList.add("pin-spacer-"+d),Pe.pinState=Gn=xc(w)),i.force3D!==!1&&oe.set(w,{force3D:!0}),T.spacer=_t=Pe.spacer,qr=br(w),Nr=qr[b+z.os2],tt=oe.getProperty(w),rn=oe.quickSetter(w,z.a,Lt),Oh(w,_t,qr),Kr=xc(w)),U){Xn=Ws(U)?Ex(U,Tx):Tx,H=vc("scroller-start",d,Y,z,Xn,0),nn=vc("scroller-end",d,Y,z,Xn,0,H),Fr=H["offset"+z.op.d2];var Ri=On(fs(Y,"content")||Y);Kt=this.markerStart=vc("start",d,Ri,z,Xn,Fr,0,R),tn=this.markerEnd=vc("end",d,Ri,z,Xn,Fr,0,R),R&&(pi=oe.quickSetter([Kt,tn],z.a,Lt)),!pe&&!(di.length&&fs(Y,"fixedMarkers")===!0)&&(f4(se?Ue:Y),oe.set([H,nn],{force3D:!0}),ws=oe.quickSetter(H,z.a,Lt),Di=oe.quickSetter(nn,z.a,Lt))}if(R){var Te=R.vars.onUpdate,ge=R.vars.onUpdateParams;R.eventCallback("onUpdate",function(){T.update(0,0,1),Te&&Te.apply(R,ge||[])})}if(T.previous=function(){return Ne[Ne.indexOf(T)-1]},T.next=function(){return Ne[Ne.indexOf(T)+1]},T.revert=function(ee,be){if(!be)return T.kill(!0);var me=ee!==!1||!T.enabled,ke=un;me!==T.isReverted&&(me&&(Mn=Math.max(Se(),T.scroll.rec||0),_e=T.progress,Qr=o&&o.progress()),Kt&&[Kt,tn,H,nn].forEach(function(lt){return lt.style.display=me?"none":"block"}),me&&(un=T,T.update(me)),w&&(!L||!T.isActive)&&(me?g4(w,_t,Gn):Oh(w,_t,br(w),mt)),me||T.update(me),un=ke,T.isReverted=me)},T.refresh=function(ee,be,me,ke){if(!((un||!T.enabled)&&!be)){if(w&&ee&&Pr){Yt(r,"scrollEnd",U_);return}!kn&&N&&N(T),un=T,Ce.tween&&!me&&(Ce.tween.kill(),Ce.tween=0),Me&&Me.pause(),S&&o&&(o.revert({kill:!1}).invalidate(),o.getChildren?o.getChildren(!0,!0,!1).forEach(function(Jr){return Jr.vars.immediateRender&&Jr.render(0,!0,!0)}):o.vars.immediateRender&&o.render(0,!0,!0)),T.isReverted||T.revert(!0,!0),T._subPinOffset=!1;var lt=$(),Fe=xe(),nt=R?R.duration():ci(Y,z),Bt=$e<=.01||!$e,st=0,Qe=ke||0,Ie=Ws(me)?me.end:i.end,jn=i.endTrigger||x,Ze=Ws(me)?me.start:i.start||(i.start===0||!x?0:w?"0 0":"0 100%"),gn=T.pinnedContainer=i.pinnedContainer&&On(i.pinnedContainer,T),Kn=x&&Math.max(0,Ne.indexOf(T))||0,Tt=Kn,Ct,Nt,mi,oo,Ae,St,Fn,ao,_s,Ss,qn,Zr,yn;for(U&&Ws(me)&&(Zr=oe.getProperty(H,z.p),yn=oe.getProperty(nn,z.p));Tt-- >0;)St=Ne[Tt],St.end||St.refresh(0,1)||(un=T),Fn=St.pin,Fn&&(Fn===x||Fn===w||Fn===gn)&&!St.isReverted&&(Ss||(Ss=[]),Ss.unshift(St),St.revert(!0,!0)),St!==Ne[Tt]&&(Kn--,Tt--);for(dn(Ze)&&(Ze=Ze(T)),Ze=_x(Ze,"start",T),Le=jx(Ze,x,lt,z,Se(),Kt,H,T,Fe,Q,pe,nt,R,T._startClamp&&"_startClamp")||(w?-.001:0),dn(Ie)&&(Ie=Ie(T)),nr(Ie)&&!Ie.indexOf("+=")&&(~Ie.indexOf(" ")?Ie=(nr(Ze)?Ze.split(" ")[0]:"")+Ie:(st=Dc(Ie.substr(2),lt),Ie=nr(Ze)?Ze:(R?oe.utils.mapRange(0,R.duration(),R.scrollTrigger.start,R.scrollTrigger.end,Le):Le)+st,jn=x)),Ie=_x(Ie,"end",T),et=Math.max(Le,jx(Ie||(jn?"100% 0":nt),jn,lt,z,Se()+st,tn,nn,T,Fe,Q,pe,nt,R,T._endClamp&&"_endClamp"))||-.001,st=0,Tt=Kn;Tt--;)St=Ne[Tt]||{},Fn=St.pin,Fn&&St.start-St._pinPush<=Le&&!R&&St.end>0&&(Ct=St.end-(T._startClamp?Math.max(0,St.start):St.start),(Fn===x&&St.start-St._pinPush<Le||Fn===gn)&&isNaN(Ze)&&(st+=Ct*(1-St.progress)),Fn===w&&(Qe+=Ct));if(Le+=st,et+=st,T._startClamp&&(T._startClamp+=st),T._endClamp&&!kn&&(T._endClamp=et||-.001,et=Math.min(et,ci(Y,z))),$e=et-Le||(Le-=.01)&&.001,Bt&&(_e=oe.utils.clamp(0,1,oe.utils.normalize(Le,et,Mn))),T._pinPush=Qe,Kt&&st&&(Ct={},Ct[z.a]="+="+st,gn&&(Ct[z.p]="-="+Se()),oe.set([Kt,tn],Ct)),w&&!(Fp&&T.end>=ci(Y,z)))Ct=br(w),oo=z===zt,mi=Se(),pn=parseFloat(tt(z.a))+Qe,!nt&&et>1&&(qn=(se?Xe.scrollingElement||ir:Y).style,qn={style:qn,value:qn["overflow"+z.a.toUpperCase()]},se&&br(Ue)["overflow"+z.a.toUpperCase()]!=="scroll"&&(qn.style["overflow"+z.a.toUpperCase()]="scroll")),Oh(w,_t,Ct),Kr=xc(w),Nt=Ci(w,!0),ao=pe&&ys(Y,oo?En:zt)(),b?(mt=[b+z.os2,$e+Qe+Lt],mt.t=_t,Tt=b===Mt?lf(w,z)+$e+Qe:0,Tt&&(mt.push(z.d,Tt+Lt),_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Tt+Lt)),Zo(mt),gn&&Ne.forEach(function(Jr){Jr.pin===gn&&Jr.vars.pinSpacing!==!1&&(Jr._subPinOffset=!0)}),pe&&Se(Mn)):(Tt=lf(w,z),Tt&&_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Tt+Lt)),pe&&(Ae={top:Nt.top+(oo?mi-Le:ao)+Lt,left:Nt.left+(oo?ao:mi-Le)+Lt,boxSizing:"border-box",position:"fixed"},Ae[Js]=Ae["max"+la]=Math.ceil(Nt.width)+Lt,Ae[eo]=Ae["max"+Am]=Math.ceil(Nt.height)+Lt,Ae[Sr]=Ae[Sr+bl]=Ae[Sr+_l]=Ae[Sr+kl]=Ae[Sr+Sl]="0",Ae[Mt]=Ct[Mt],Ae[Mt+bl]=Ct[Mt+bl],Ae[Mt+_l]=Ct[Mt+_l],Ae[Mt+kl]=Ct[Mt+kl],Ae[Mt+Sl]=Ct[Mt+Sl],jr=v4(Gn,Ae,L),kn&&Se(0)),o?(_s=o._initted,Rh(1),o.render(o.duration(),!0,!0),mn=tt(z.a)-pn+$e+Qe,dr=Math.abs($e-mn)>1,pe&&dr&&jr.splice(jr.length-2,2),o.render(0,!0,!0),_s||o.invalidate(!0),o.parent||o.totalTime(o.totalTime()),Rh(0)):mn=$e,qn&&(qn.value?qn.style["overflow"+z.a.toUpperCase()]=qn.value:qn.style.removeProperty("overflow-"+z.a));else if(x&&Se()&&!R)for(Nt=x.parentNode;Nt&&Nt!==Ue;)Nt._pinOffset&&(Le-=Nt._pinOffset,et-=Nt._pinOffset),Nt=Nt.parentNode;Ss&&Ss.forEach(function(Jr){return Jr.revert(!1,!0)}),T.start=Le,T.end=et,wt=Ot=kn?Mn:Se(),!R&&!kn&&!ds&&(wt<Mn&&Se(Mn),T.scroll.rec=0),T.revert(!1,!0),we=cn(),Vt&&(fe=-1,Vt.restart(!0)),un=0,o&&J&&(o._initted||Qr)&&o.progress()!==Qr&&o.progress(Qr||0,!0).render(o.time(),!0,!0),(Bt||_e!==T.progress||R||S||o&&!o._initted)&&(o&&!J&&(o._initted||_e||o.vars.immediateRender!==!1)&&o.totalProgress(R&&Le<-.001&&!_e?oe.utils.normalize(Le,et,0):_e,!0),T.progress=Bt||(wt-Le)/$e===_e?0:_e),w&&b&&(_t._pinOffset=Math.round(T.progress*mn)),Me&&Me.invalidate(),isNaN(Zr)||(Zr-=oe.getProperty(H,z.p),yn-=oe.getProperty(nn,z.p),wc(H,z,Zr),wc(Kt,z,Zr-(ke||0)),wc(nn,z,yn),wc(tn,z,yn-(ke||0))),Bt&&!kn&&T.update(),m&&!kn&&!Pn&&(Pn=!0,m(T),Pn=!1)}},T.getVelocity=function(){return(Se()-Ot)/(cn()-il)*1e3||0},T.endAnimation=function(){Qa(T.callbackAnimation),o&&(Me?Me.progress(1):o.paused()?J||Qa(o,T.direction<0,1):Qa(o,o.reversed()))},T.labelToScroll=function(ee){return o&&o.labels&&(Le||T.refresh()||Le)+o.labels[ee]/o.duration()*$e||0},T.getTrailing=function(ee){var be=Ne.indexOf(T),me=T.direction>0?Ne.slice(0,be).reverse():Ne.slice(be+1);return(nr(ee)?me.filter(function(ke){return ke.vars.preventOverlaps===ee}):me).filter(function(ke){return T.direction>0?ke.end<=Le:ke.start>=et})},T.update=function(ee,be,me){if(!(R&&!me&&!ee)){var ke=kn===!0?Mn:T.scroll(),lt=ee?0:(ke-Le)/$e,Fe=lt<0?0:lt>1?1:lt||0,nt=T.progress,Bt,st,Qe,Ie,jn,Ze,gn,Kn;if(be&&(Ot=wt,wt=R?Se():ke,P&&(Dr=hr,hr=o&&!J?o.totalProgress():Fe)),k&&w&&!un&&!hc&&Pr&&(!Fe&&Le<ke+(ke-Ot)/(cn()-il)*k?Fe=1e-4:Fe===1&&et>ke+(ke-Ot)/(cn()-il)*k&&(Fe=.9999)),Fe!==nt&&T.enabled){if(Bt=T.isActive=!!Fe&&Fe<1,st=!!nt&&nt<1,Ze=Bt!==st,jn=Ze||!!Fe!=!!nt,T.direction=Fe>nt?1:-1,T.progress=Fe,jn&&!un&&(Qe=Fe&&!nt?0:Fe===1?1:nt===1?2:3,J&&(Ie=!Ze&&te[Qe+1]!=="none"&&te[Qe+1]||te[Qe],Kn=o&&(Ie==="complete"||Ie==="reset"||Ie in o))),W&&(Ze||Kn)&&(Kn||v||!o)&&(dn(W)?W(T):T.getTrailing(W).forEach(function(mi){return mi.endAnimation()})),J||(Me&&!un&&!hc?(Me._dp._time-Me._start!==Me._time&&Me.render(Me._dp._time-Me._start),Me.resetTo?Me.resetTo("totalProgress",Fe,o._tTime/o._tDur):(Me.vars.totalProgress=Fe,Me.invalidate().restart())):o&&o.totalProgress(Fe,!!(un&&(we||ee)))),w){if(ee&&b&&(_t.style[b+z.os2]=Nr),!pe)rn(ol(pn+mn*Fe));else if(jn){if(gn=!ee&&Fe>nt&&et+1>ke&&ke+1>=ci(Y,z),L)if(!ee&&(Bt||gn)){var Tt=Ci(w,!0),Ct=ke-Le;Fx(w,Ue,Tt.top+(z===zt?Ct:0)+Lt,Tt.left+(z===zt?0:Ct)+Lt)}else Fx(w,_t);Zo(Bt||gn?jr:Kr),dr&&Fe<1&&Bt||rn(pn+(Fe===1&&!gn?mn:0))}}P&&!Ce.tween&&!un&&!hc&&Vt.restart(!0),c&&(Ze||j&&Fe&&(Fe<1||!Lh))&&Ol(c.targets).forEach(function(mi){return mi.classList[Bt||j?"add":"remove"](c.className)}),u&&!J&&!ee&&u(T),jn&&!un?(J&&(Kn&&(Ie==="complete"?o.pause().totalProgress(1):Ie==="reset"?o.restart(!0).pause():Ie==="restart"?o.restart(!0):o[Ie]()),u&&u(T)),(Ze||!Lh)&&(p&&Ze&&Do(T,p),ce[Qe]&&Do(T,ce[Qe]),j&&(Fe===1?T.kill(!1,1):ce[Qe]=0),Ze||(Qe=Fe===1?1:3,ce[Qe]&&Do(T,ce[Qe]))),I&&!Bt&&Math.abs(T.getVelocity())>(al(I)?I:2500)&&(Qa(T.callbackAnimation),Me?Me.progress(1):Qa(o,Ie==="reverse"?1:!Fe,1))):J&&u&&!un&&u(T)}if(Di){var Nt=R?ke/R.duration()*(R._caScrollDist||0):ke;ws(Nt+(H._isFlipped?1:0)),Di(Nt)}pi&&pi(-ke/R.duration()*(R._caScrollDist||0))}},T.enable=function(ee,be){T.enabled||(T.enabled=!0,Yt(Y,"resize",ll),se||Yt(Y,"scroll",Lo),N&&Yt(r,"refreshInit",N),ee!==!1&&(T.progress=_e=0,wt=Ot=fe=Se()),be!==!1&&T.refresh())},T.getTween=function(ee){return ee&&Ce?Ce.tween:Me},T.setPositions=function(ee,be,me,ke){if(R){var lt=R.scrollTrigger,Fe=R.duration(),nt=lt.end-lt.start;ee=lt.start+nt*ee/Fe,be=lt.start+nt*be/Fe}T.refresh(!1,!1,{start:Sx(ee,me&&!!T._startClamp),end:Sx(be,me&&!!T._endClamp)},ke),T.update()},T.adjustPinSpacing=function(ee){if(mt&&ee){var be=mt.indexOf(z.d)+1;mt[be]=parseFloat(mt[be])+ee+Lt,mt[1]=parseFloat(mt[1])+ee+Lt,Zo(mt)}},T.disable=function(ee,be){if(ee!==!1&&T.revert(!0,!0),T.enabled&&(T.enabled=T.isActive=!1,be||Me&&Me.pause(),Mn=0,Pe&&(Pe.uncache=1),N&&$t(r,"refreshInit",N),Vt&&(Vt.pause(),Ce.tween&&Ce.tween.kill()&&(Ce.tween=0)),!se)){for(var me=Ne.length;me--;)if(Ne[me].scroller===Y&&Ne[me]!==T)return;$t(Y,"resize",ll),se||$t(Y,"scroll",Lo)}},T.kill=function(ee,be){T.disable(ee,be),Me&&!be&&Me.kill(),d&&delete Np[d];var me=Ne.indexOf(T);me>=0&&Ne.splice(me,1),me===bn&&Lc>0&&bn--,me=0,Ne.forEach(function(ke){return ke.scroller===T.scroller&&(me=1)}),me||kn||ds||(T.scroll.rec=0),o&&(o.scrollTrigger=null,ee&&o.revert({kill:!1}),be||o.kill()),Kt&&[Kt,tn,H,nn].forEach(function(ke){return ke.parentNode&&ke.parentNode.removeChild(ke)}),El===T&&(El=0),w&&(Pe&&(Pe.uncache=1),me=0,Ne.forEach(function(ke){return ke.pin===w&&me++}),me||(Pe.spacer=0)),i.onKill&&i.onKill(T)},Ne.push(T),T.enable(!1,!1),pr&&pr(T),o&&o.add&&!$e){var Oe=T.update;T.update=function(){T.update=Oe,Re.cache++,Le||et||T.refresh()},oe.delayedCall(.01,T.update),$e=.01,Le=et=0}else T.refresh();w&&m4()},r.register=function(i){return zo||(oe=i||O_(),z_()&&window.document&&r.enable(),zo=sl),zo},r.defaults=function(i){if(i)for(var o in i)yc[o]=i[o];return yc},r.disable=function(i,o){sl=0,Ne.forEach(function(u){return u[o?"kill":"disable"](i)}),$t(De,"wheel",Lo),$t(Xe,"scroll",Lo),clearInterval(dc),$t(Xe,"touchcancel",oi),$t(Ue,"touchstart",oi),mc($t,Xe,"pointerdown,touchstart,mousedown",bx),mc($t,Xe,"pointerup,touchend,mouseup",kx),af.kill(),pc($t);for(var l=0;l<Re.length;l+=3)gc($t,Re[l],Re[l+1]),gc($t,Re[l],Re[l+2])},r.enable=function(){if(De=window,Xe=document,ir=Xe.documentElement,Ue=Xe.body,oe){if(Ol=oe.utils.toArray,wl=oe.utils.clamp,jp=oe.core.context||oi,Rh=oe.core.suppressOverwrites||oi,Nm=De.history.scrollRestoration||"auto",Dp=De.pageYOffset||0,oe.core.globals("ScrollTrigger",r),Ue){sl=1,Qo=document.createElement("div"),Qo.style.height="100vh",Qo.style.position="absolute",G_(),l4(),Et.register(oe),r.isTouch=Et.isTouch,ns=Et.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Mp=Et.isTouch===1,Yt(De,"wheel",Lo),Fm=[De,Xe,ir,Ue],oe.matchMedia?(r.matchMedia=function(m){var v=oe.matchMedia(),x;for(x in m)v.add(x,m[x]);return v},oe.addEventListener("matchMediaInit",function(){Y_(),Om()}),oe.addEventListener("matchMediaRevert",function(){return $_()}),oe.addEventListener("matchMedia",function(){Ys(0,1),io("matchMedia")}),oe.matchMedia().add("(orientation: portrait)",function(){return zh(),zh})):console.warn("Requires GSAP 3.11.0 or later"),zh(),Yt(Xe,"scroll",Lo);var i=Ue.hasAttribute("style"),o=Ue.style,l=o.borderTopStyle,u=oe.core.Animation.prototype,c,d;for(u.revert||Object.defineProperty(u,"revert",{value:function(){return this.time(-.01,!0)}}),o.borderTopStyle="solid",c=Ci(Ue),zt.m=Math.round(c.top+zt.sc())||0,En.m=Math.round(c.left+En.sc())||0,l?o.borderTopStyle=l:o.removeProperty("border-top-style"),i||(Ue.setAttribute("style",""),Ue.removeAttribute("style")),dc=setInterval(Cx,250),oe.delayedCall(.5,function(){return hc=0}),Yt(Xe,"touchcancel",oi),Yt(Ue,"touchstart",oi),mc(Yt,Xe,"pointerdown,touchstart,mousedown",bx),mc(Yt,Xe,"pointerup,touchend,mouseup",kx),Pp=oe.utils.checkPrefix("transform"),Ac.push(Pp),zo=cn(),af=oe.delayedCall(.2,Ys).pause(),Oo=[Xe,"visibilitychange",function(){var m=De.innerWidth,v=De.innerHeight;Xe.hidden?(xx=m,wx=v):(xx!==m||wx!==v)&&ll()},Xe,"DOMContentLoaded",Ys,De,"load",Ys,De,"resize",ll],pc(Yt),Ne.forEach(function(m){return m.enable(0,1)}),d=0;d<Re.length;d+=3)gc($t,Re[d],Re[d+1]),gc($t,Re[d],Re[d+2])}else if(Xe){var p=function m(){r.enable(),Xe.removeEventListener("DOMContentLoaded",m)};Xe.addEventListener("DOMContentLoaded",p)}}},r.config=function(i){"limitCallbacks"in i&&(Lh=!!i.limitCallbacks);var o=i.syncInterval;o&&clearInterval(dc)||(dc=o)&&setInterval(Cx,o),"ignoreMobileResize"in i&&(Mp=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(pc($t)||pc(Yt,i.autoRefreshEvents||"none"),R_=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,o){var l=On(i),u=Re.indexOf(l),c=no(l);~u&&Re.splice(u,c?6:2),o&&(c?di.unshift(De,o,Ue,o,ir,o):di.unshift(l,o))},r.clearMatchMedia=function(i){Ne.forEach(function(o){return o._ctx&&o._ctx.query===i&&o._ctx.kill(!0,!0)})},r.isInViewport=function(i,o,l){var u=(nr(i)?On(i):i).getBoundingClientRect(),c=u[l?Js:eo]*o||0;return l?u.right-c>0&&u.left+c<De.innerWidth:u.bottom-c>0&&u.top+c<De.innerHeight},r.positionInViewport=function(i,o,l){nr(i)&&(i=On(i));var u=i.getBoundingClientRect(),c=u[l?Js:eo],d=o==null?c/2:o in uf?uf[o]*c:~o.indexOf("%")?parseFloat(o)*c/100:parseFloat(o)||0;return l?(u.left+d)/De.innerWidth:(u.top+d)/De.innerHeight},r.killAll=function(i){if(Ne.slice(0).forEach(function(l){return l.vars.id!=="ScrollSmoother"&&l.kill()}),i!==!0){var o=ro.killAll||[];ro={},o.forEach(function(l){return l()})}},r})();je.version="3.15.1";je.saveStyles=function(r){return r?Ol(r).forEach(function(e){if(e&&e.style){var n=tr.indexOf(e);n>=0&&tr.splice(n,5),tr.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),oe.core.getCache(e),jp())}}):tr};je.revert=function(r,e){return Om(!r,e)};je.create=function(r,e){return new je(r,e)};je.refresh=function(r){return r?ll(!0):(zo||je.register())&&Ys(!0)};je.update=function(r){return++Re.cache&&Mi(r===!0?2:0)};je.clearScrollMemory=X_;je.maxScroll=function(r,e){return ci(r,e?En:zt)};je.getScrollFunc=function(r,e){return ys(On(r),e?En:zt)};je.getById=function(r){return Np[r]};je.getAll=function(){return Ne.filter(function(r){return r.vars.id!=="ScrollSmoother"})};je.isScrolling=function(){return!!Pr};je.snapDirectional=zm;je.addEventListener=function(r,e){var n=ro[r]||(ro[r]=[]);~n.indexOf(e)||n.push(e)};je.removeEventListener=function(r,e){var n=ro[r],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)};je.batch=function(r,e){var n=[],i={},o=e.interval||.016,l=e.batchMax||1e9,u=function(p,m){var v=[],x=[],w=oe.delayedCall(o,function(){m(v,x),v=[],x=[]}).pause();return function(b){v.length||w.restart(!0),v.push(b.trigger),x.push(b),l<=v.length&&w.progress(1)}},c;for(c in e)i[c]=c.substr(0,2)==="on"&&dn(e[c])&&c!=="onRefreshInit"?u(c,e[c]):e[c];return dn(l)&&(l=l(),Yt(je,"refresh",function(){return l=e.batchMax()})),Ol(r).forEach(function(d){var p={};for(c in i)p[c]=i[c];p.trigger=d,n.push(je.create(p))}),n};var Dx=function(e,n,i,o){return n>o?e(o):n<0&&e(0),i>o?(o-n)/(i-n):i<0?n/(n-i):1},Ih=function r(e,n){n===!0?e.style.removeProperty("touch-action"):e.style.touchAction=n===!0?"auto":n?"pan-"+n+(Et.isTouch?" pinch-zoom":""):"none",e===ir&&r(Ue,n)},_c={auto:1,scroll:1},w4=function(e){var n=e.event,i=e.target,o=e.axis,l=(n.changedTouches?n.changedTouches[0]:n).target,u=l._gsap||oe.core.getCache(l),c=cn(),d;if(!u._isScrollT||c-u._isScrollT>2e3){for(;l&&l!==Ue&&(l.scrollHeight<=l.clientHeight&&l.scrollWidth<=l.clientWidth||!(_c[(d=br(l)).overflowY]||_c[d.overflowX]));)l=l.parentNode;u._isScroll=l&&l!==i&&!no(l)&&(_c[(d=br(l)).overflowY]||_c[d.overflowX]),u._isScrollT=c}(u._isScroll||o==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},q_=function(e,n,i,o){return Et.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:o=o&&w4,onPress:o,onDrag:o,onScroll:o,onEnable:function(){return i&&Yt(Xe,Et.eventTypes[0],Lx,!1,!0)},onDisable:function(){return $t(Xe,Et.eventTypes[0],Lx,!0)}})},_4=/(input|label|select|textarea)/i,Rx,Lx=function(e){var n=_4.test(e.target.tagName);(n||Rx)&&(e._gsapAllow=!0,Rx=n)},S4=function(e){Ws(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n=e,i=n.normalizeScrollX,o=n.momentum,l=n.allowNestedScroll,u=n.onRelease,c,d,p=On(e.target)||ir,m=oe.core.globals().ScrollSmoother,v=m&&m.get(),x=ns&&(e.content&&On(e.content)||v&&e.content!==!1&&!v.smooth()&&v.content()),w=ys(p,zt),b=ys(p,En),S=1,k=(Et.isTouch&&De.visualViewport?De.visualViewport.scale*De.visualViewport.width:De.outerWidth)/De.innerWidth,C=0,M=dn(o)?function(){return o(c)}:function(){return o||2.8},j,P,L=q_(p,e.type,!0,l),O=function(){return P=!1},R=oi,I=oi,W=function(){d=ci(p,zt),I=wl(ns?1:0,d),i&&(R=wl(0,ci(p,En))),j=to},z=function(){x._gsap.y=ol(parseFloat(x._gsap.y)+w.offset)+"px",x.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(x._gsap.y)+", 0, 1)",w.offset=w.cacheID=0},J=function(){if(P){requestAnimationFrame(O);var U=ol(c.deltaY/2),Q=I(w.v-U);if(x&&Q!==w.v+w.offset){w.offset=Q-w.v;var T=ol((parseFloat(x&&x._gsap.y)||0)-w.offset);x.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+T+", 0, 1)",x._gsap.y=T+"px",w.cacheID=Re.cache,Mi()}return!0}w.offset&&z(),P=!0},Y,he,se,pe,ce=function(){W(),Y.isActive()&&Y.vars.scrollY>d&&(w()>d?Y.progress(1)&&w(d):Y.resetTo("scrollY",d))};return x&&oe.set(x,{y:"+=0"}),e.ignoreCheck=function(te){return ns&&te.type==="touchmove"&&J()||S>1.05&&te.type!=="touchstart"||c.isGesturing||te.touches&&te.touches.length>1},e.onPress=function(){P=!1;var te=S;S=ol((De.visualViewport&&De.visualViewport.scale||1)/k),Y.pause(),te!==S&&Ih(p,S>1.01?!0:i?!1:"x"),he=b(),se=w(),W(),j=to},e.onRelease=e.onGestureStart=function(te,U){if(w.offset&&z(),!U)pe.restart(!0);else{Re.cache++;var Q=M(),T,N;i&&(T=b(),N=T+Q*.05*-te.velocityX/.227,Q*=Dx(b,T,N,ci(p,En)),Y.vars.scrollX=R(N)),T=w(),N=T+Q*.05*-te.velocityY/.227,Q*=Dx(w,T,N,ci(p,zt)),Y.vars.scrollY=I(N),Y.invalidate().duration(Q).play(.01),(ns&&Y.vars.scrollY>=d||T>=d-1)&&oe.to({},{onUpdate:ce,duration:Q})}u&&u(te)},e.onWheel=function(){Y._ts&&Y.pause(),cn()-C>1e3&&(j=0,C=cn())},e.onChange=function(te,U,Q,T,N){if(to!==j&&W(),U&&i&&b(R(T[2]===U?he+(te.startX-te.x):b()+U-T[1])),Q){w.offset&&z();var $=N[2]===Q,xe=$?se+te.startY-te.y:w()+Q-N[1],fe=I(xe);$&&xe!==fe&&(se+=fe-xe),w(fe)}(Q||U)&&Mi()},e.onEnable=function(){Ih(p,i?!1:"x"),je.addEventListener("refresh",ce),Yt(De,"resize",ce),w.smooth&&(w.target.style.scrollBehavior="auto",w.smooth=b.smooth=!1),L.enable()},e.onDisable=function(){Ih(p,!0),$t(De,"resize",ce),je.removeEventListener("refresh",ce),L.kill()},e.lockAxis=e.lockAxis!==!1,c=new Et(e),c.iOS=ns,ns&&!w()&&w(1),ns&&oe.ticker.add(oi),pe=c._dc,Y=oe.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:K_(w,w(),function(){return Y.pause()})},onUpdate:Mi,onComplete:pe.vars.onComplete}),c};je.sort=function(r){if(dn(r))return Ne.sort(r);var e=De.pageYOffset||0;return je.getAll().forEach(function(n){return n._sortY=n.trigger?e+n.trigger.getBoundingClientRect().top:n.start+De.innerHeight}),Ne.sort(r||function(n,i){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};je.observe=function(r){return new Et(r)};je.normalizeScroll=function(r){if(typeof r>"u")return Sn;if(r===!0&&Sn)return Sn.enable();if(r===!1){Sn&&Sn.kill(),Sn=r;return}var e=r instanceof Et?r:S4(r);return Sn&&Sn.target===e.target&&Sn.kill(),no(e.target)&&(Sn=e),e};je.core={_getVelocityProp:Cp,_inputObserver:q_,_scrollers:Re,_proxies:di,bridge:{ss:function(){Pr||io("scrollStart"),Pr=cn()},ref:function(){return un}}};O_()&&oe.registerPlugin(je);function b4(){return typeof window>"u"?void 0:window.__lenis}function k4(r=!0){const e=b4();e?e.scrollTo(0,{immediate:r,force:!0}):window.scrollTo({top:0,behavior:"auto"})}function E4(){K.useEffect(()=>{rl.registerPlugin(je);const r=window.matchMedia("(prefers-reduced-motion: reduce)");let e=null,n=null;const i=()=>{if(e||r.matches)return;e=new OP({autoRaf:!1,smoothWheel:!0,lerp:.1,anchors:!1});const u=e;window.__lenis=u,window.__kxLenis=u,u.on("scroll",je.update),n=c=>u.raf(c*1e3),rl.ticker.add(n),rl.ticker.lagSmoothing(0),je.refresh()},o=()=>{n&&rl.ticker.remove(n),n=null,e&&e.destroy(),e=null,delete window.__lenis,delete window.__kxLenis},l=()=>{r.matches?o():i(),je.refresh()};return i(),r.addEventListener("change",l),()=>{r.removeEventListener("change",l),o()}},[])}const T4=["#/","#/services","#/about","#/reviews","#/contact"],Ax={"#/services":{kicker:"Services",title:"Plumbing, Wells & Remodels,",titleDark:"Handled By One Local Crew.",sub:"What we do for homes across Southern Maryland, shown with photos from our own jobs.",image:"./img/clawfoot-bath.webp",position:"75% 55%",doc:"Services"},"#/about":{kicker:"About ProPlumb",title:"A Master Plumber's Crew,",titleDark:"Based In Valley Lee, MD.",sub:"Licensed in Maryland (70428) and Calvert County (01415), with an office team and lettered vans you will spot all over Southern Maryland.",image:"./img/team-shop.webp",position:"65% 35%",doc:"About"},"#/reviews":{kicker:"Reviews",title:"What Customers Say,",titleDark:"In Their Own Words.",sub:"96% of 22 Facebook reviewers recommend ProPlumb. Below are quotes from feedback customers sent us.",image:"./img/team-shop.webp",position:"60% 30%",doc:"Reviews"},"#/contact":{kicker:"Contact",title:"Call, Email Or",titleDark:"Send Us Photos.",sub:"(240) 434-3871 · proplumbmd@gmail.com · Valley Lee, MD 20692. Serving all of Southern Maryland.",image:"./img/hero.webp",position:"72% 40%",doc:"Contact"}};function zx(){const r=window.location.hash||"#/";return T4.includes(r)?r:"#/"}function C4(){const[r,e]=K.useState(zx);K.useEffect(()=>{const i=()=>{e(zx()),k4(!0)};return window.addEventListener("hashchange",i),()=>window.removeEventListener("hashchange",i)},[]),K.useEffect(()=>{const i=r==="#/"?null:Ax[r];document.title=i?`${i.doc} · ProPlumb, LLC · Valley Lee, MD`:"ProPlumb, LLC · Master Plumber & Gas Fitter · Valley Lee, MD";const o=window.setTimeout(()=>je.refresh(),400);return()=>window.clearTimeout(o)},[r]);const n=r==="#/"?void 0:Ax[r];return y.jsxs("div",{className:"pp-root",children:[y.jsx(gP,{route:r,page:n}),y.jsxs("main",{children:[r==="#/"&&y.jsxs(y.Fragment,{children:[y.jsx($v,{}),y.jsx(yP,{}),y.jsx(Yv,{}),y.jsx(Sh,{}),y.jsx(bh,{}),y.jsx(Gv,{}),y.jsx(kh,{}),y.jsx(Xa,{})]}),r==="#/services"&&y.jsxs(y.Fragment,{children:[y.jsx(Yv,{}),y.jsx(Gv,{}),y.jsx(bh,{}),y.jsx(Xa,{})]}),r==="#/about"&&y.jsxs(y.Fragment,{children:[y.jsx($v,{}),y.jsx(bh,{}),y.jsx(Sh,{}),y.jsx(Xa,{})]}),r==="#/reviews"&&y.jsxs(y.Fragment,{children:[y.jsx(Sh,{}),y.jsx(kh,{}),y.jsx(Xa,{})]}),r==="#/contact"&&y.jsxs(y.Fragment,{children:[y.jsx(Xa,{}),y.jsx(kh,{})]})]},r),y.jsx(EP,{})]})}function P4(){return E4(),y.jsx(IT,{reducedMotion:"user",children:y.jsx(C4,{})})}YS.createRoot(document.getElementById("root")).render(y.jsx(K.StrictMode,{children:y.jsx(P4,{})}));
