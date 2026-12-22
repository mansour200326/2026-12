var RS=Object.defineProperty;var LS=(r,e,n)=>e in r?RS(r,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):r[e]=n;var ne=(r,e,n)=>LS(r,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&i(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();function zS(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Jd={exports:{}},$a={},eh={exports:{}},ze={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ly;function OS(){if(ly)return ze;ly=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),c=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),x=Symbol.iterator;function v(F){return F===null||typeof F!="object"?null:(F=x&&F[x]||F["@@iterator"],typeof F=="function"?F:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},k=Object.assign,S={};function b(F,$,ve){this.props=F,this.context=$,this.refs=S,this.updater=ve||w}b.prototype.isReactComponent={},b.prototype.setState=function(F,$){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,$,"setState")},b.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function C(){}C.prototype=b.prototype;function M(F,$,ve){this.props=F,this.context=$,this.refs=S,this.updater=ve||w}var j=M.prototype=new C;j.constructor=M,k(j,b.prototype),j.isPureReactComponent=!0;var P=Array.isArray,R=Object.prototype.hasOwnProperty,O={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function I(F,$,ve){var fe,we={},_e=null,Se=null;if($!=null)for(fe in $.ref!==void 0&&(Se=$.ref),$.key!==void 0&&(_e=""+$.key),$)R.call($,fe)&&!D.hasOwnProperty(fe)&&(we[fe]=$[fe]);var Ce=arguments.length-2;if(Ce===1)we.children=ve;else if(1<Ce){for(var Pe=Array(Ce),pt=0;pt<Ce;pt++)Pe[pt]=arguments[pt+2];we.children=Pe}if(F&&F.defaultProps)for(fe in Ce=F.defaultProps,Ce)we[fe]===void 0&&(we[fe]=Ce[fe]);return{$$typeof:r,type:F,key:_e,ref:Se,props:we,_owner:O.current}}function H(F,$){return{$$typeof:r,type:F.type,key:$,ref:F.ref,props:F.props,_owner:F._owner}}function z(F){return typeof F=="object"&&F!==null&&F.$$typeof===r}function J(F){var $={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(ve){return $[ve]})}var Y=/\/+/g;function he(F,$){return typeof F=="object"&&F!==null&&F.key!=null?J(""+F.key):$.toString(36)}function se(F,$,ve,fe,we){var _e=typeof F;(_e==="undefined"||_e==="boolean")&&(F=null);var Se=!1;if(F===null)Se=!0;else switch(_e){case"string":case"number":Se=!0;break;case"object":switch(F.$$typeof){case r:case e:Se=!0}}if(Se)return Se=F,we=we(Se),F=fe===""?"."+he(Se,0):fe,P(we)?(ve="",F!=null&&(ve=F.replace(Y,"$&/")+"/"),se(we,$,ve,"",function(pt){return pt})):we!=null&&(z(we)&&(we=H(we,ve+(!we.key||Se&&Se.key===we.key?"":(""+we.key).replace(Y,"$&/")+"/")+F)),$.push(we)),1;if(Se=0,fe=fe===""?".":fe+":",P(F))for(var Ce=0;Ce<F.length;Ce++){_e=F[Ce];var Pe=fe+he(_e,Ce);Se+=se(_e,$,ve,Pe,we)}else if(Pe=v(F),typeof Pe=="function")for(F=Pe.call(F),Ce=0;!(_e=F.next()).done;)_e=_e.value,Pe=fe+he(_e,Ce++),Se+=se(_e,$,ve,Pe,we);else if(_e==="object")throw $=String(F),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return Se}function pe(F,$,ve){if(F==null)return F;var fe=[],we=0;return se(F,fe,"","",function(_e){return $.call(ve,_e,we++)}),fe}function ce(F){if(F._status===-1){var $=F._result;$=$(),$.then(function(ve){(F._status===0||F._status===-1)&&(F._status=1,F._result=ve)},function(ve){(F._status===0||F._status===-1)&&(F._status=2,F._result=ve)}),F._status===-1&&(F._status=0,F._result=$)}if(F._status===1)return F._result.default;throw F._result}var te={current:null},U={transition:null},Q={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:U,ReactCurrentOwner:O};function E(){throw Error("act(...) is not supported in production builds of React.")}return ze.Children={map:pe,forEach:function(F,$,ve){pe(F,function(){$.apply(this,arguments)},ve)},count:function(F){var $=0;return pe(F,function(){$++}),$},toArray:function(F){return pe(F,function($){return $})||[]},only:function(F){if(!z(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},ze.Component=b,ze.Fragment=n,ze.Profiler=o,ze.PureComponent=M,ze.StrictMode=i,ze.Suspense=d,ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Q,ze.act=E,ze.cloneElement=function(F,$,ve){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var fe=k({},F.props),we=F.key,_e=F.ref,Se=F._owner;if($!=null){if($.ref!==void 0&&(_e=$.ref,Se=O.current),$.key!==void 0&&(we=""+$.key),F.type&&F.type.defaultProps)var Ce=F.type.defaultProps;for(Pe in $)R.call($,Pe)&&!D.hasOwnProperty(Pe)&&(fe[Pe]=$[Pe]===void 0&&Ce!==void 0?Ce[Pe]:$[Pe])}var Pe=arguments.length-2;if(Pe===1)fe.children=ve;else if(1<Pe){Ce=Array(Pe);for(var pt=0;pt<Pe;pt++)Ce[pt]=arguments[pt+2];fe.children=Ce}return{$$typeof:r,type:F.type,key:we,ref:_e,props:fe,_owner:Se}},ze.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},ze.createElement=I,ze.createFactory=function(F){var $=I.bind(null,F);return $.type=F,$},ze.createRef=function(){return{current:null}},ze.forwardRef=function(F){return{$$typeof:c,render:F}},ze.isValidElement=z,ze.lazy=function(F){return{$$typeof:m,_payload:{_status:-1,_result:F},_init:ce}},ze.memo=function(F,$){return{$$typeof:p,type:F,compare:$===void 0?null:$}},ze.startTransition=function(F){var $=U.transition;U.transition={};try{F()}finally{U.transition=$}},ze.unstable_act=E,ze.useCallback=function(F,$){return te.current.useCallback(F,$)},ze.useContext=function(F){return te.current.useContext(F)},ze.useDebugValue=function(){},ze.useDeferredValue=function(F){return te.current.useDeferredValue(F)},ze.useEffect=function(F,$){return te.current.useEffect(F,$)},ze.useId=function(){return te.current.useId()},ze.useImperativeHandle=function(F,$,ve){return te.current.useImperativeHandle(F,$,ve)},ze.useInsertionEffect=function(F,$){return te.current.useInsertionEffect(F,$)},ze.useLayoutEffect=function(F,$){return te.current.useLayoutEffect(F,$)},ze.useMemo=function(F,$){return te.current.useMemo(F,$)},ze.useReducer=function(F,$,ve){return te.current.useReducer(F,$,ve)},ze.useRef=function(F){return te.current.useRef(F)},ze.useState=function(F){return te.current.useState(F)},ze.useSyncExternalStore=function(F,$,ve){return te.current.useSyncExternalStore(F,$,ve)},ze.useTransition=function(){return te.current.useTransition()},ze.version="18.3.1",ze}var uy;function Rp(){return uy||(uy=1,eh.exports=OS()),eh.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cy;function IS(){if(cy)return $a;cy=1;var r=Rp(),e=Symbol.for("react.element"),n=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(c,d,p){var m,x={},v=null,w=null;p!==void 0&&(v=""+p),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(w=d.ref);for(m in d)i.call(d,m)&&!l.hasOwnProperty(m)&&(x[m]=d[m]);if(c&&c.defaultProps)for(m in d=c.defaultProps,d)x[m]===void 0&&(x[m]=d[m]);return{$$typeof:e,type:c,key:v,ref:w,props:x,_owner:o.current}}return $a.Fragment=n,$a.jsx=u,$a.jsxs=u,$a}var fy;function VS(){return fy||(fy=1,Jd.exports=IS()),Jd.exports}var y=VS(),G=Rp();const Oc=zS(G);var Gu={},th={exports:{}},zn={},nh={exports:{}},rh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dy;function BS(){return dy||(dy=1,(function(r){function e(U,Q){var E=U.length;U.push(Q);e:for(;0<E;){var F=E-1>>>1,$=U[F];if(0<o($,Q))U[F]=Q,U[E]=$,E=F;else break e}}function n(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var Q=U[0],E=U.pop();if(E!==Q){U[0]=E;e:for(var F=0,$=U.length,ve=$>>>1;F<ve;){var fe=2*(F+1)-1,we=U[fe],_e=fe+1,Se=U[_e];if(0>o(we,E))_e<$&&0>o(Se,we)?(U[F]=Se,U[_e]=E,F=_e):(U[F]=we,U[fe]=E,F=fe);else if(_e<$&&0>o(Se,E))U[F]=Se,U[_e]=E,F=_e;else break e}}return Q}function o(U,Q){var E=U.sortIndex-Q.sortIndex;return E!==0?E:U.id-Q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,c=u.now();r.unstable_now=function(){return u.now()-c}}var d=[],p=[],m=1,x=null,v=3,w=!1,k=!1,S=!1,b=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function j(U){for(var Q=n(p);Q!==null;){if(Q.callback===null)i(p);else if(Q.startTime<=U)i(p),Q.sortIndex=Q.expirationTime,e(d,Q);else break;Q=n(p)}}function P(U){if(S=!1,j(U),!k)if(n(d)!==null)k=!0,ce(R);else{var Q=n(p);Q!==null&&te(P,Q.startTime-U)}}function R(U,Q){k=!1,S&&(S=!1,C(I),I=-1),w=!0;var E=v;try{for(j(Q),x=n(d);x!==null&&(!(x.expirationTime>Q)||U&&!J());){var F=x.callback;if(typeof F=="function"){x.callback=null,v=x.priorityLevel;var $=F(x.expirationTime<=Q);Q=r.unstable_now(),typeof $=="function"?x.callback=$:x===n(d)&&i(d),j(Q)}else i(d);x=n(d)}if(x!==null)var ve=!0;else{var fe=n(p);fe!==null&&te(P,fe.startTime-Q),ve=!1}return ve}finally{x=null,v=E,w=!1}}var O=!1,D=null,I=-1,H=5,z=-1;function J(){return!(r.unstable_now()-z<H)}function Y(){if(D!==null){var U=r.unstable_now();z=U;var Q=!0;try{Q=D(!0,U)}finally{Q?he():(O=!1,D=null)}}else O=!1}var he;if(typeof M=="function")he=function(){M(Y)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,pe=se.port2;se.port1.onmessage=Y,he=function(){pe.postMessage(null)}}else he=function(){b(Y,0)};function ce(U){D=U,O||(O=!0,he())}function te(U,Q){I=b(function(){U(r.unstable_now())},Q)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(U){U.callback=null},r.unstable_continueExecution=function(){k||w||(k=!0,ce(R))},r.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<U?Math.floor(1e3/U):5},r.unstable_getCurrentPriorityLevel=function(){return v},r.unstable_getFirstCallbackNode=function(){return n(d)},r.unstable_next=function(U){switch(v){case 1:case 2:case 3:var Q=3;break;default:Q=v}var E=v;v=Q;try{return U()}finally{v=E}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(U,Q){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var E=v;v=U;try{return Q()}finally{v=E}},r.unstable_scheduleCallback=function(U,Q,E){var F=r.unstable_now();switch(typeof E=="object"&&E!==null?(E=E.delay,E=typeof E=="number"&&0<E?F+E:F):E=F,U){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=E+$,U={id:m++,callback:Q,priorityLevel:U,startTime:E,expirationTime:$,sortIndex:-1},E>F?(U.sortIndex=E,e(p,U),n(d)===null&&U===n(p)&&(S?(C(I),I=-1):S=!0,te(P,E-F))):(U.sortIndex=$,e(d,U),k||w||(k=!0,ce(R))),U},r.unstable_shouldYield=J,r.unstable_wrapCallback=function(U){var Q=v;return function(){var E=v;v=Q;try{return U.apply(this,arguments)}finally{v=E}}}})(rh)),rh}var hy;function HS(){return hy||(hy=1,nh.exports=BS()),nh.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var py;function WS(){if(py)return zn;py=1;var r=Rp(),e=HS();function n(t){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+t,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+t+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function l(t,s){u(t,s),u(t+"Capture",s)}function u(t,s){for(o[t]=s,t=0;t<s.length;t++)i.add(s[t])}var c=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},x={};function v(t){return d.call(x,t)?!0:d.call(m,t)?!1:p.test(t)?x[t]=!0:(m[t]=!0,!1)}function w(t,s,a,f){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:a!==null?!a.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function k(t,s,a,f){if(s===null||typeof s>"u"||w(t,s,a,f))return!0;if(f)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function S(t,s,a,f,h,g,_){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=t,this.type=s,this.sanitizeURL=g,this.removeEmptyString=_}var b={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){b[t]=new S(t,0,!1,t,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var s=t[0];b[s]=new S(s,1,!1,t[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(t){b[t]=new S(t,2,!1,t.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){b[t]=new S(t,2,!1,t,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){b[t]=new S(t,3,!1,t.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(t){b[t]=new S(t,3,!0,t,null,!1,!1)}),["capture","download"].forEach(function(t){b[t]=new S(t,4,!1,t,null,!1,!1)}),["cols","rows","size","span"].forEach(function(t){b[t]=new S(t,6,!1,t,null,!1,!1)}),["rowSpan","start"].forEach(function(t){b[t]=new S(t,5,!1,t.toLowerCase(),null,!1,!1)});var C=/[\-:]([a-z])/g;function M(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var s=t.replace(C,M);b[s]=new S(s,1,!1,t,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var s=t.replace(C,M);b[s]=new S(s,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(t){var s=t.replace(C,M);b[s]=new S(s,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(t){b[t]=new S(t,1,!1,t.toLowerCase(),null,!1,!1)}),b.xlinkHref=new S("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(t){b[t]=new S(t,1,!1,t.toLowerCase(),null,!0,!0)});function j(t,s,a,f){var h=b.hasOwnProperty(s)?b[s]:null;(h!==null?h.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(k(s,a,h,f)&&(a=null),f||h===null?v(s)&&(a===null?t.removeAttribute(s):t.setAttribute(s,""+a)):h.mustUseProperty?t[h.propertyName]=a===null?h.type===3?!1:"":a:(s=h.attributeName,f=h.attributeNamespace,a===null?t.removeAttribute(s):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,f?t.setAttributeNS(f,s,a):t.setAttribute(s,a))))}var P=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,R=Symbol.for("react.element"),O=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),I=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),J=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),he=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),pe=Symbol.for("react.memo"),ce=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),U=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=U&&t[U]||t["@@iterator"],typeof t=="function"?t:null)}var E=Object.assign,F;function $(t){if(F===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);F=s&&s[1]||""}return`
`+F+t}var ve=!1;function fe(t,s){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(B){var f=B}Reflect.construct(t,[],s)}else{try{s.call()}catch(B){f=B}t.call(s.prototype)}else{try{throw Error()}catch(B){f=B}t()}}catch(B){if(B&&f&&typeof B.stack=="string"){for(var h=B.stack.split(`
`),g=f.stack.split(`
`),_=h.length-1,T=g.length-1;1<=_&&0<=T&&h[_]!==g[T];)T--;for(;1<=_&&0<=T;_--,T--)if(h[_]!==g[T]){if(_!==1||T!==1)do if(_--,T--,0>T||h[_]!==g[T]){var N=`
`+h[_].replace(" at new "," at ");return t.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",t.displayName)),N}while(1<=_&&0<=T);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(t=t?t.displayName||t.name:"")?$(t):""}function we(t){switch(t.tag){case 5:return $(t.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return t=fe(t.type,!1),t;case 11:return t=fe(t.type.render,!1),t;case 1:return t=fe(t.type,!0),t;default:return""}}function _e(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case D:return"Fragment";case O:return"Portal";case H:return"Profiler";case I:return"StrictMode";case he:return"Suspense";case se:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case J:return(t.displayName||"Context")+".Consumer";case z:return(t._context.displayName||"Context")+".Provider";case Y:var s=t.render;return t=t.displayName,t||(t=s.displayName||s.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pe:return s=t.displayName||null,s!==null?s:_e(t.type)||"Memo";case ce:s=t._payload,t=t._init;try{return _e(t(s))}catch{}}return null}function Se(t){var s=t.type;switch(t.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=s.render,t=t.displayName||t.name||"",s.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _e(s);case 8:return s===I?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pe(t){var s=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function pt(t){var s=Pe(t)?"checked":"value",a=Object.getOwnPropertyDescriptor(t.constructor.prototype,s),f=""+t[s];if(!t.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,g=a.set;return Object.defineProperty(t,s,{configurable:!0,get:function(){return h.call(this)},set:function(_){f=""+_,g.call(this,_)}}),Object.defineProperty(t,s,{enumerable:a.enumerable}),{getValue:function(){return f},setValue:function(_){f=""+_},stopTracking:function(){t._valueTracker=null,delete t[s]}}}}function wt(t){t._valueTracker||(t._valueTracker=pt(t))}function Ot(t){if(!t)return!1;var s=t._valueTracker;if(!s)return!0;var a=s.getValue(),f="";return t&&(f=Pe(t)?t.checked?"true":"false":t.value),t=f,t!==a?(s.setValue(t),!0):!1}function Re(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function et(t,s){var a=s.checked;return E({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??t._wrapperState.initialChecked})}function Gt(t,s){var a=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;a=Ce(s.value!=null?s.value:a),t._wrapperState={initialChecked:f,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function tn(t,s){s=s.checked,s!=null&&j(t,"checked",s,!1)}function W(t,s){tn(t,s);var a=Ce(s.value),f=s.type;if(a!=null)f==="number"?(a===0&&t.value===""||t.value!=a)&&(t.value=""+a):t.value!==""+a&&(t.value=""+a);else if(f==="submit"||f==="reset"){t.removeAttribute("value");return}s.hasOwnProperty("value")?Xn(t,s.type,a):s.hasOwnProperty("defaultValue")&&Xn(t,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(t.defaultChecked=!!s.defaultChecked)}function nn(t,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+t._wrapperState.initialValue,a||s===t.value||(t.value=s),t.defaultValue=s}a=t.name,a!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,a!==""&&(t.name=a)}function Xn(t,s,a){(s!=="number"||Re(t.ownerDocument)!==t)&&(a==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+a&&(t.defaultValue=""+a))}var Pn=Array.isArray;function $e(t,s,a,f){if(t=t.options,s){s={};for(var h=0;h<a.length;h++)s["$"+a[h]]=!0;for(a=0;a<t.length;a++)h=s.hasOwnProperty("$"+t[a].value),t[a].selected!==h&&(t[a].selected=h),h&&f&&(t[a].defaultSelected=!0)}else{for(a=""+Ce(a),s=null,h=0;h<t.length;h++){if(t[h].value===a){t[h].selected=!0,f&&(t[h].defaultSelected=!0);return}s!==null||t[h].disabled||(s=t[h])}s!==null&&(s.selected=!0)}}function Kn(t,s){if(s.dangerouslySetInnerHTML!=null)throw Error(n(91));return E({},s,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jr(t,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(n(92));if(Pn(a)){if(1<a.length)throw Error(n(93));a=a[0]}s=a}s==null&&(s=""),a=s}t._wrapperState={initialValue:Ce(a)}}function Gr(t,s){var a=Ce(s.value),f=Ce(s.defaultValue);a!=null&&(a=""+a,a!==t.value&&(t.value=a),s.defaultValue==null&&t.defaultValue!==a&&(t.defaultValue=a)),f!=null&&(t.defaultValue=""+f)}function _t(t){var s=t.textContent;s===t._wrapperState.initialValue&&s!==""&&s!==null&&(t.value=s)}function Nr(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function tt(t,s){return t==null||t==="http://www.w3.org/1999/xhtml"?Nr(s):t==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var rn,pn=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,f,h){MSApp.execUnsafeLocalFunction(function(){return t(s,a,f,h)})}:t})(function(t,s){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=s;else{for(rn=rn||document.createElement("div"),rn.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=rn.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;s.firstChild;)t.appendChild(s.firstChild)}});function mn(t,s){if(s){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=s;return}}t.textContent=s}var Fr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},mt=["Webkit","ms","Moz","O"];Object.keys(Fr).forEach(function(t){mt.forEach(function(s){s=s+t.charAt(0).toUpperCase()+t.substring(1),Fr[s]=Fr[t]})});function ws(t,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||Fr.hasOwnProperty(t)&&Fr[t]?(""+s).trim():s+"px"}function dr(t,s){t=t.style;for(var a in s)if(s.hasOwnProperty(a)){var f=a.indexOf("--")===0,h=ws(a,s[a],f);a==="float"&&(a="cssFloat"),f?t.setProperty(a,h):t[a]=h}}var Ai=E({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qr(t,s){if(s){if(Ai[t]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(n(137,t));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(n(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(n(61))}if(s.style!=null&&typeof s.style!="object")throw Error(n(62))}}function hr(t,s){if(t.indexOf("-")===-1)return typeof s.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ar=null;function Me(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Dr=null,It=null,Vt=null;function Mn(t){if(t=ja(t)){if(typeof Dr!="function")throw Error(n(280));var s=t.stateNode;s&&(s=cu(s),Dr(t.stateNode,t.type,s))}}function Qr(t){It?Vt?Vt.push(t):Vt=[t]:It=t}function pi(){if(It){var t=It,s=Vt;if(Vt=It=null,Mn(t),s)for(t=0;t<s.length;t++)Mn(s[t])}}function pr(t,s){return t(s)}function Di(){}var Ee=!1;function ge(t,s,a){if(Ee)return t(s,a);Ee=!0;try{return pr(t,s,a)}finally{Ee=!1,(It!==null||Vt!==null)&&(Di(),pi())}}function Oe(t,s){var a=t.stateNode;if(a===null)return null;var f=cu(a);if(f===null)return null;a=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(t=t.type,f=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!f;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(n(231,s,typeof a));return a}var ee=!1;if(c)try{var ke={};Object.defineProperty(ke,"passive",{get:function(){ee=!0}}),window.addEventListener("test",ke,ke),window.removeEventListener("test",ke,ke)}catch{ee=!1}function me(t,s,a,f,h,g,_,T,N){var B=Array.prototype.slice.call(arguments,3);try{s.apply(a,B)}catch(K){this.onError(K)}}var be=!1,lt=null,Ne=!1,nt=null,Bt={onError:function(t){be=!0,lt=t}};function st(t,s,a,f,h,g,_,T,N){be=!1,lt=null,me.apply(Bt,arguments)}function Qe(t,s,a,f,h,g,_,T,N){if(st.apply(this,arguments),be){if(be){var B=lt;be=!1,lt=null}else throw Error(n(198));Ne||(Ne=!0,nt=B)}}function Ie(t){var s=t,a=t;if(t.alternate)for(;s.return;)s=s.return;else{t=s;do s=t,(s.flags&4098)!==0&&(a=s.return),t=s.return;while(t)}return s.tag===3?a:null}function jn(t){if(t.tag===13){var s=t.memoizedState;if(s===null&&(t=t.alternate,t!==null&&(s=t.memoizedState)),s!==null)return s.dehydrated}return null}function Ze(t){if(Ie(t)!==t)throw Error(n(188))}function gn(t){var s=t.alternate;if(!s){if(s=Ie(t),s===null)throw Error(n(188));return s!==t?null:t}for(var a=t,f=s;;){var h=a.return;if(h===null)break;var g=h.alternate;if(g===null){if(f=h.return,f!==null){a=f;continue}break}if(h.child===g.child){for(g=h.child;g;){if(g===a)return Ze(h),t;if(g===f)return Ze(h),s;g=g.sibling}throw Error(n(188))}if(a.return!==f.return)a=h,f=g;else{for(var _=!1,T=h.child;T;){if(T===a){_=!0,a=h,f=g;break}if(T===f){_=!0,f=h,a=g;break}T=T.sibling}if(!_){for(T=g.child;T;){if(T===a){_=!0,a=g,f=h;break}if(T===f){_=!0,f=g,a=h;break}T=T.sibling}if(!_)throw Error(n(189))}}if(a.alternate!==f)throw Error(n(190))}if(a.tag!==3)throw Error(n(188));return a.stateNode.current===a?t:s}function Gn(t){return t=gn(t),t!==null?Et(t):null}function Et(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var s=Et(t);if(s!==null)return s;t=t.sibling}return null}var Ct=e.unstable_scheduleCallback,Ft=e.unstable_cancelCallback,mi=e.unstable_shouldYield,oo=e.unstable_requestPaint,Le=e.unstable_now,St=e.unstable_getCurrentPriorityLevel,Nn=e.unstable_ImmediatePriority,ao=e.unstable_UserBlockingPriority,_s=e.unstable_NormalPriority,Ss=e.unstable_LowPriority,qn=e.unstable_IdlePriority,Zr=null,yn=null;function Jr(t){if(yn&&typeof yn.onCommitFiberRoot=="function")try{yn.onCommitFiberRoot(Zr,t,void 0,(t.current.flags&128)===128)}catch{}}var Rr=Math.clz32?Math.clz32:J_,Q_=Math.log,Z_=Math.LN2;function J_(t){return t>>>=0,t===0?32:31-(Q_(t)/Z_|0)|0}var Yl=64,Xl=4194304;function da(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Kl(t,s){var a=t.pendingLanes;if(a===0)return 0;var f=0,h=t.suspendedLanes,g=t.pingedLanes,_=a&268435455;if(_!==0){var T=_&~h;T!==0?f=da(T):(g&=_,g!==0&&(f=da(g)))}else _=a&~h,_!==0?f=da(_):g!==0&&(f=da(g));if(f===0)return 0;if(s!==0&&s!==f&&(s&h)===0&&(h=f&-f,g=s&-s,h>=g||h===16&&(g&4194240)!==0))return s;if((f&4)!==0&&(f|=a&16),s=t.entangledLanes,s!==0)for(t=t.entanglements,s&=f;0<s;)a=31-Rr(s),h=1<<a,f|=t[a],s&=~h;return f}function e2(t,s){switch(t){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function t2(t,s){for(var a=t.suspendedLanes,f=t.pingedLanes,h=t.expirationTimes,g=t.pendingLanes;0<g;){var _=31-Rr(g),T=1<<_,N=h[_];N===-1?((T&a)===0||(T&f)!==0)&&(h[_]=e2(T,s)):N<=s&&(t.expiredLanes|=T),g&=~T}}function wf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Im(){var t=Yl;return Yl<<=1,(Yl&4194240)===0&&(Yl=64),t}function _f(t){for(var s=[],a=0;31>a;a++)s.push(t);return s}function ha(t,s,a){t.pendingLanes|=s,s!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,s=31-Rr(s),t[s]=a}function n2(t,s){var a=t.pendingLanes&~s;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=s,t.mutableReadLanes&=s,t.entangledLanes&=s,s=t.entanglements;var f=t.eventTimes;for(t=t.expirationTimes;0<a;){var h=31-Rr(a),g=1<<h;s[h]=0,f[h]=-1,t[h]=-1,a&=~g}}function Sf(t,s){var a=t.entangledLanes|=s;for(t=t.entanglements;a;){var f=31-Rr(a),h=1<<f;h&s|t[f]&s&&(t[f]|=s),a&=~h}}var Ye=0;function Vm(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Bm,kf,Hm,Wm,Um,bf=!1,Gl=[],Ri=null,Li=null,zi=null,pa=new Map,ma=new Map,Oi=[],r2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $m(t,s){switch(t){case"focusin":case"focusout":Ri=null;break;case"dragenter":case"dragleave":Li=null;break;case"mouseover":case"mouseout":zi=null;break;case"pointerover":case"pointerout":pa.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":ma.delete(s.pointerId)}}function ga(t,s,a,f,h,g){return t===null||t.nativeEvent!==g?(t={blockedOn:s,domEventName:a,eventSystemFlags:f,nativeEvent:g,targetContainers:[h]},s!==null&&(s=ja(s),s!==null&&kf(s)),t):(t.eventSystemFlags|=f,s=t.targetContainers,h!==null&&s.indexOf(h)===-1&&s.push(h),t)}function i2(t,s,a,f,h){switch(s){case"focusin":return Ri=ga(Ri,t,s,a,f,h),!0;case"dragenter":return Li=ga(Li,t,s,a,f,h),!0;case"mouseover":return zi=ga(zi,t,s,a,f,h),!0;case"pointerover":var g=h.pointerId;return pa.set(g,ga(pa.get(g)||null,t,s,a,f,h)),!0;case"gotpointercapture":return g=h.pointerId,ma.set(g,ga(ma.get(g)||null,t,s,a,f,h)),!0}return!1}function Ym(t){var s=ks(t.target);if(s!==null){var a=Ie(s);if(a!==null){if(s=a.tag,s===13){if(s=jn(a),s!==null){t.blockedOn=s,Um(t.priority,function(){Hm(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ql(t){if(t.blockedOn!==null)return!1;for(var s=t.targetContainers;0<s.length;){var a=Ef(t.domEventName,t.eventSystemFlags,s[0],t.nativeEvent);if(a===null){a=t.nativeEvent;var f=new a.constructor(a.type,a);Ar=f,a.target.dispatchEvent(f),Ar=null}else return s=ja(a),s!==null&&kf(s),t.blockedOn=a,!1;s.shift()}return!0}function Xm(t,s,a){ql(t)&&a.delete(s)}function s2(){bf=!1,Ri!==null&&ql(Ri)&&(Ri=null),Li!==null&&ql(Li)&&(Li=null),zi!==null&&ql(zi)&&(zi=null),pa.forEach(Xm),ma.forEach(Xm)}function ya(t,s){t.blockedOn===s&&(t.blockedOn=null,bf||(bf=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,s2)))}function xa(t){function s(h){return ya(h,t)}if(0<Gl.length){ya(Gl[0],t);for(var a=1;a<Gl.length;a++){var f=Gl[a];f.blockedOn===t&&(f.blockedOn=null)}}for(Ri!==null&&ya(Ri,t),Li!==null&&ya(Li,t),zi!==null&&ya(zi,t),pa.forEach(s),ma.forEach(s),a=0;a<Oi.length;a++)f=Oi[a],f.blockedOn===t&&(f.blockedOn=null);for(;0<Oi.length&&(a=Oi[0],a.blockedOn===null);)Ym(a),a.blockedOn===null&&Oi.shift()}var lo=P.ReactCurrentBatchConfig,Ql=!0;function o2(t,s,a,f){var h=Ye,g=lo.transition;lo.transition=null;try{Ye=1,Tf(t,s,a,f)}finally{Ye=h,lo.transition=g}}function a2(t,s,a,f){var h=Ye,g=lo.transition;lo.transition=null;try{Ye=4,Tf(t,s,a,f)}finally{Ye=h,lo.transition=g}}function Tf(t,s,a,f){if(Ql){var h=Ef(t,s,a,f);if(h===null)Wf(t,s,f,Zl,a),$m(t,f);else if(i2(h,t,s,a,f))f.stopPropagation();else if($m(t,f),s&4&&-1<r2.indexOf(t)){for(;h!==null;){var g=ja(h);if(g!==null&&Bm(g),g=Ef(t,s,a,f),g===null&&Wf(t,s,f,Zl,a),g===h)break;h=g}h!==null&&f.stopPropagation()}else Wf(t,s,f,null,a)}}var Zl=null;function Ef(t,s,a,f){if(Zl=null,t=Me(f),t=ks(t),t!==null)if(s=Ie(t),s===null)t=null;else if(a=s.tag,a===13){if(t=jn(s),t!==null)return t;t=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;t=null}else s!==t&&(t=null);return Zl=t,null}function Km(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(St()){case Nn:return 1;case ao:return 4;case _s:case Ss:return 16;case qn:return 536870912;default:return 16}default:return 16}}var Ii=null,Cf=null,Jl=null;function Gm(){if(Jl)return Jl;var t,s=Cf,a=s.length,f,h="value"in Ii?Ii.value:Ii.textContent,g=h.length;for(t=0;t<a&&s[t]===h[t];t++);var _=a-t;for(f=1;f<=_&&s[a-f]===h[g-f];f++);return Jl=h.slice(t,1<f?1-f:void 0)}function eu(t){var s=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&s===13&&(t=13)):t=s,t===10&&(t=13),32<=t||t===13?t:0}function tu(){return!0}function qm(){return!1}function Qn(t){function s(a,f,h,g,_){this._reactName=a,this._targetInst=h,this.type=f,this.nativeEvent=g,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(g):g[T]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?tu:qm,this.isPropagationStopped=qm,this}return E(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=tu)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=tu)},persist:function(){},isPersistent:tu}),s}var uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pf=Qn(uo),va=E({},uo,{view:0,detail:0}),l2=Qn(va),Mf,jf,wa,nu=E({},va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ff,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wa&&(wa&&t.type==="mousemove"?(Mf=t.screenX-wa.screenX,jf=t.screenY-wa.screenY):jf=Mf=0,wa=t),Mf)},movementY:function(t){return"movementY"in t?t.movementY:jf}}),Qm=Qn(nu),u2=E({},nu,{dataTransfer:0}),c2=Qn(u2),f2=E({},va,{relatedTarget:0}),Nf=Qn(f2),d2=E({},uo,{animationName:0,elapsedTime:0,pseudoElement:0}),h2=Qn(d2),p2=E({},uo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),m2=Qn(p2),g2=E({},uo,{data:0}),Zm=Qn(g2),y2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},x2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},v2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function w2(t){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(t):(t=v2[t])?!!s[t]:!1}function Ff(){return w2}var _2=E({},va,{key:function(t){if(t.key){var s=y2[t.key]||t.key;if(s!=="Unidentified")return s}return t.type==="keypress"?(t=eu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?x2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ff,charCode:function(t){return t.type==="keypress"?eu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?eu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),S2=Qn(_2),k2=E({},nu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jm=Qn(k2),b2=E({},va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ff}),T2=Qn(b2),E2=E({},uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),C2=Qn(E2),P2=E({},nu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),M2=Qn(P2),j2=[9,13,27,32],Af=c&&"CompositionEvent"in window,_a=null;c&&"documentMode"in document&&(_a=document.documentMode);var N2=c&&"TextEvent"in window&&!_a,eg=c&&(!Af||_a&&8<_a&&11>=_a),tg=" ",ng=!1;function rg(t,s){switch(t){case"keyup":return j2.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ig(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var co=!1;function F2(t,s){switch(t){case"compositionend":return ig(s);case"keypress":return s.which!==32?null:(ng=!0,tg);case"textInput":return t=s.data,t===tg&&ng?null:t;default:return null}}function A2(t,s){if(co)return t==="compositionend"||!Af&&rg(t,s)?(t=Gm(),Jl=Cf=Ii=null,co=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return eg&&s.locale!=="ko"?null:s.data;default:return null}}var D2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function sg(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s==="input"?!!D2[t.type]:s==="textarea"}function og(t,s,a,f){Qr(f),s=au(s,"onChange"),0<s.length&&(a=new Pf("onChange","change",null,a,f),t.push({event:a,listeners:s}))}var Sa=null,ka=null;function R2(t){bg(t,0)}function ru(t){var s=go(t);if(Ot(s))return t}function L2(t,s){if(t==="change")return s}var ag=!1;if(c){var Df;if(c){var Rf="oninput"in document;if(!Rf){var lg=document.createElement("div");lg.setAttribute("oninput","return;"),Rf=typeof lg.oninput=="function"}Df=Rf}else Df=!1;ag=Df&&(!document.documentMode||9<document.documentMode)}function ug(){Sa&&(Sa.detachEvent("onpropertychange",cg),ka=Sa=null)}function cg(t){if(t.propertyName==="value"&&ru(ka)){var s=[];og(s,ka,t,Me(t)),ge(R2,s)}}function z2(t,s,a){t==="focusin"?(ug(),Sa=s,ka=a,Sa.attachEvent("onpropertychange",cg)):t==="focusout"&&ug()}function O2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ru(ka)}function I2(t,s){if(t==="click")return ru(s)}function V2(t,s){if(t==="input"||t==="change")return ru(s)}function B2(t,s){return t===s&&(t!==0||1/t===1/s)||t!==t&&s!==s}var Lr=typeof Object.is=="function"?Object.is:B2;function ba(t,s){if(Lr(t,s))return!0;if(typeof t!="object"||t===null||typeof s!="object"||s===null)return!1;var a=Object.keys(t),f=Object.keys(s);if(a.length!==f.length)return!1;for(f=0;f<a.length;f++){var h=a[f];if(!d.call(s,h)||!Lr(t[h],s[h]))return!1}return!0}function fg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function dg(t,s){var a=fg(t);t=0;for(var f;a;){if(a.nodeType===3){if(f=t+a.textContent.length,t<=s&&f>=s)return{node:a,offset:s-t};t=f}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=fg(a)}}function hg(t,s){return t&&s?t===s?!0:t&&t.nodeType===3?!1:s&&s.nodeType===3?hg(t,s.parentNode):"contains"in t?t.contains(s):t.compareDocumentPosition?!!(t.compareDocumentPosition(s)&16):!1:!1}function pg(){for(var t=window,s=Re();s instanceof t.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)t=s.contentWindow;else break;s=Re(t.document)}return s}function Lf(t){var s=t&&t.nodeName&&t.nodeName.toLowerCase();return s&&(s==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||s==="textarea"||t.contentEditable==="true")}function H2(t){var s=pg(),a=t.focusedElem,f=t.selectionRange;if(s!==a&&a&&a.ownerDocument&&hg(a.ownerDocument.documentElement,a)){if(f!==null&&Lf(a)){if(s=f.start,t=f.end,t===void 0&&(t=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(t,a.value.length);else if(t=(s=a.ownerDocument||document)&&s.defaultView||window,t.getSelection){t=t.getSelection();var h=a.textContent.length,g=Math.min(f.start,h);f=f.end===void 0?g:Math.min(f.end,h),!t.extend&&g>f&&(h=f,f=g,g=h),h=dg(a,g);var _=dg(a,f);h&&_&&(t.rangeCount!==1||t.anchorNode!==h.node||t.anchorOffset!==h.offset||t.focusNode!==_.node||t.focusOffset!==_.offset)&&(s=s.createRange(),s.setStart(h.node,h.offset),t.removeAllRanges(),g>f?(t.addRange(s),t.extend(_.node,_.offset)):(s.setEnd(_.node,_.offset),t.addRange(s)))}}for(s=[],t=a;t=t.parentNode;)t.nodeType===1&&s.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)t=s[a],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var W2=c&&"documentMode"in document&&11>=document.documentMode,fo=null,zf=null,Ta=null,Of=!1;function mg(t,s,a){var f=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Of||fo==null||fo!==Re(f)||(f=fo,"selectionStart"in f&&Lf(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Ta&&ba(Ta,f)||(Ta=f,f=au(zf,"onSelect"),0<f.length&&(s=new Pf("onSelect","select",null,s,a),t.push({event:s,listeners:f}),s.target=fo)))}function iu(t,s){var a={};return a[t.toLowerCase()]=s.toLowerCase(),a["Webkit"+t]="webkit"+s,a["Moz"+t]="moz"+s,a}var ho={animationend:iu("Animation","AnimationEnd"),animationiteration:iu("Animation","AnimationIteration"),animationstart:iu("Animation","AnimationStart"),transitionend:iu("Transition","TransitionEnd")},If={},gg={};c&&(gg=document.createElement("div").style,"AnimationEvent"in window||(delete ho.animationend.animation,delete ho.animationiteration.animation,delete ho.animationstart.animation),"TransitionEvent"in window||delete ho.transitionend.transition);function su(t){if(If[t])return If[t];if(!ho[t])return t;var s=ho[t],a;for(a in s)if(s.hasOwnProperty(a)&&a in gg)return If[t]=s[a];return t}var yg=su("animationend"),xg=su("animationiteration"),vg=su("animationstart"),wg=su("transitionend"),_g=new Map,Sg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vi(t,s){_g.set(t,s),l(s,[t])}for(var Vf=0;Vf<Sg.length;Vf++){var Bf=Sg[Vf],U2=Bf.toLowerCase(),$2=Bf[0].toUpperCase()+Bf.slice(1);Vi(U2,"on"+$2)}Vi(yg,"onAnimationEnd"),Vi(xg,"onAnimationIteration"),Vi(vg,"onAnimationStart"),Vi("dblclick","onDoubleClick"),Vi("focusin","onFocus"),Vi("focusout","onBlur"),Vi(wg,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ea="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Y2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ea));function kg(t,s,a){var f=t.type||"unknown-event";t.currentTarget=a,Qe(f,s,void 0,t),t.currentTarget=null}function bg(t,s){s=(s&4)!==0;for(var a=0;a<t.length;a++){var f=t[a],h=f.event;f=f.listeners;e:{var g=void 0;if(s)for(var _=f.length-1;0<=_;_--){var T=f[_],N=T.instance,B=T.currentTarget;if(T=T.listener,N!==g&&h.isPropagationStopped())break e;kg(h,T,B),g=N}else for(_=0;_<f.length;_++){if(T=f[_],N=T.instance,B=T.currentTarget,T=T.listener,N!==g&&h.isPropagationStopped())break e;kg(h,T,B),g=N}}}if(Ne)throw t=nt,Ne=!1,nt=null,t}function rt(t,s){var a=s[Gf];a===void 0&&(a=s[Gf]=new Set);var f=t+"__bubble";a.has(f)||(Tg(s,t,2,!1),a.add(f))}function Hf(t,s,a){var f=0;s&&(f|=4),Tg(a,t,f,s)}var ou="_reactListening"+Math.random().toString(36).slice(2);function Ca(t){if(!t[ou]){t[ou]=!0,i.forEach(function(a){a!=="selectionchange"&&(Y2.has(a)||Hf(a,!1,t),Hf(a,!0,t))});var s=t.nodeType===9?t:t.ownerDocument;s===null||s[ou]||(s[ou]=!0,Hf("selectionchange",!1,s))}}function Tg(t,s,a,f){switch(Km(s)){case 1:var h=o2;break;case 4:h=a2;break;default:h=Tf}a=h.bind(null,s,a,t),h=void 0,!ee||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(h=!0),f?h!==void 0?t.addEventListener(s,a,{capture:!0,passive:h}):t.addEventListener(s,a,!0):h!==void 0?t.addEventListener(s,a,{passive:h}):t.addEventListener(s,a,!1)}function Wf(t,s,a,f,h){var g=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var _=f.tag;if(_===3||_===4){var T=f.stateNode.containerInfo;if(T===h||T.nodeType===8&&T.parentNode===h)break;if(_===4)for(_=f.return;_!==null;){var N=_.tag;if((N===3||N===4)&&(N=_.stateNode.containerInfo,N===h||N.nodeType===8&&N.parentNode===h))return;_=_.return}for(;T!==null;){if(_=ks(T),_===null)return;if(N=_.tag,N===5||N===6){f=g=_;continue e}T=T.parentNode}}f=f.return}ge(function(){var B=g,K=Me(a),q=[];e:{var X=_g.get(t);if(X!==void 0){var re=Pf,ae=t;switch(t){case"keypress":if(eu(a)===0)break e;case"keydown":case"keyup":re=S2;break;case"focusin":ae="focus",re=Nf;break;case"focusout":ae="blur",re=Nf;break;case"beforeblur":case"afterblur":re=Nf;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":re=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":re=c2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":re=T2;break;case yg:case xg:case vg:re=h2;break;case wg:re=C2;break;case"scroll":re=l2;break;case"wheel":re=M2;break;case"copy":case"cut":case"paste":re=m2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":re=Jm}var ue=(s&4)!==0,kt=!ue&&t==="scroll",L=ue?X!==null?X+"Capture":null:X;ue=[];for(var A=B,V;A!==null;){V=A;var Z=V.stateNode;if(V.tag===5&&Z!==null&&(V=Z,L!==null&&(Z=Oe(A,L),Z!=null&&ue.push(Pa(A,Z,V)))),kt)break;A=A.return}0<ue.length&&(X=new re(X,ae,null,a,K),q.push({event:X,listeners:ue}))}}if((s&7)===0){e:{if(X=t==="mouseover"||t==="pointerover",re=t==="mouseout"||t==="pointerout",X&&a!==Ar&&(ae=a.relatedTarget||a.fromElement)&&(ks(ae)||ae[gi]))break e;if((re||X)&&(X=K.window===K?K:(X=K.ownerDocument)?X.defaultView||X.parentWindow:window,re?(ae=a.relatedTarget||a.toElement,re=B,ae=ae?ks(ae):null,ae!==null&&(kt=Ie(ae),ae!==kt||ae.tag!==5&&ae.tag!==6)&&(ae=null)):(re=null,ae=B),re!==ae)){if(ue=Qm,Z="onMouseLeave",L="onMouseEnter",A="mouse",(t==="pointerout"||t==="pointerover")&&(ue=Jm,Z="onPointerLeave",L="onPointerEnter",A="pointer"),kt=re==null?X:go(re),V=ae==null?X:go(ae),X=new ue(Z,A+"leave",re,a,K),X.target=kt,X.relatedTarget=V,Z=null,ks(K)===B&&(ue=new ue(L,A+"enter",ae,a,K),ue.target=V,ue.relatedTarget=kt,Z=ue),kt=Z,re&&ae)t:{for(ue=re,L=ae,A=0,V=ue;V;V=po(V))A++;for(V=0,Z=L;Z;Z=po(Z))V++;for(;0<A-V;)ue=po(ue),A--;for(;0<V-A;)L=po(L),V--;for(;A--;){if(ue===L||L!==null&&ue===L.alternate)break t;ue=po(ue),L=po(L)}ue=null}else ue=null;re!==null&&Eg(q,X,re,ue,!1),ae!==null&&kt!==null&&Eg(q,kt,ae,ue,!0)}}e:{if(X=B?go(B):window,re=X.nodeName&&X.nodeName.toLowerCase(),re==="select"||re==="input"&&X.type==="file")var de=L2;else if(sg(X))if(ag)de=V2;else{de=O2;var ye=z2}else(re=X.nodeName)&&re.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(de=I2);if(de&&(de=de(t,B))){og(q,de,a,K);break e}ye&&ye(t,X,B),t==="focusout"&&(ye=X._wrapperState)&&ye.controlled&&X.type==="number"&&Xn(X,"number",X.value)}switch(ye=B?go(B):window,t){case"focusin":(sg(ye)||ye.contentEditable==="true")&&(fo=ye,zf=B,Ta=null);break;case"focusout":Ta=zf=fo=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,mg(q,a,K);break;case"selectionchange":if(W2)break;case"keydown":case"keyup":mg(q,a,K)}var xe;if(Af)e:{switch(t){case"compositionstart":var Te="onCompositionStart";break e;case"compositionend":Te="onCompositionEnd";break e;case"compositionupdate":Te="onCompositionUpdate";break e}Te=void 0}else co?rg(t,a)&&(Te="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(Te="onCompositionStart");Te&&(eg&&a.locale!=="ko"&&(co||Te!=="onCompositionStart"?Te==="onCompositionEnd"&&co&&(xe=Gm()):(Ii=K,Cf="value"in Ii?Ii.value:Ii.textContent,co=!0)),ye=au(B,Te),0<ye.length&&(Te=new Zm(Te,t,null,a,K),q.push({event:Te,listeners:ye}),xe?Te.data=xe:(xe=ig(a),xe!==null&&(Te.data=xe)))),(xe=N2?F2(t,a):A2(t,a))&&(B=au(B,"onBeforeInput"),0<B.length&&(K=new Zm("onBeforeInput","beforeinput",null,a,K),q.push({event:K,listeners:B}),K.data=xe))}bg(q,s)})}function Pa(t,s,a){return{instance:t,listener:s,currentTarget:a}}function au(t,s){for(var a=s+"Capture",f=[];t!==null;){var h=t,g=h.stateNode;h.tag===5&&g!==null&&(h=g,g=Oe(t,a),g!=null&&f.unshift(Pa(t,g,h)),g=Oe(t,s),g!=null&&f.push(Pa(t,g,h))),t=t.return}return f}function po(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Eg(t,s,a,f,h){for(var g=s._reactName,_=[];a!==null&&a!==f;){var T=a,N=T.alternate,B=T.stateNode;if(N!==null&&N===f)break;T.tag===5&&B!==null&&(T=B,h?(N=Oe(a,g),N!=null&&_.unshift(Pa(a,N,T))):h||(N=Oe(a,g),N!=null&&_.push(Pa(a,N,T)))),a=a.return}_.length!==0&&t.push({event:s,listeners:_})}var X2=/\r\n?/g,K2=/\u0000|\uFFFD/g;function Cg(t){return(typeof t=="string"?t:""+t).replace(X2,`
`).replace(K2,"")}function lu(t,s,a){if(s=Cg(s),Cg(t)!==s&&a)throw Error(n(425))}function uu(){}var Uf=null,$f=null;function Yf(t,s){return t==="textarea"||t==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Xf=typeof setTimeout=="function"?setTimeout:void 0,G2=typeof clearTimeout=="function"?clearTimeout:void 0,Pg=typeof Promise=="function"?Promise:void 0,q2=typeof queueMicrotask=="function"?queueMicrotask:typeof Pg<"u"?function(t){return Pg.resolve(null).then(t).catch(Q2)}:Xf;function Q2(t){setTimeout(function(){throw t})}function Kf(t,s){var a=s,f=0;do{var h=a.nextSibling;if(t.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(f===0){t.removeChild(h),xa(s);return}f--}else a!=="$"&&a!=="$?"&&a!=="$!"||f++;a=h}while(a);xa(s)}function Bi(t){for(;t!=null;t=t.nextSibling){var s=t.nodeType;if(s===1||s===3)break;if(s===8){if(s=t.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return t}function Mg(t){t=t.previousSibling;for(var s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return t;s--}else a==="/$"&&s++}t=t.previousSibling}return null}var mo=Math.random().toString(36).slice(2),ei="__reactFiber$"+mo,Ma="__reactProps$"+mo,gi="__reactContainer$"+mo,Gf="__reactEvents$"+mo,Z2="__reactListeners$"+mo,J2="__reactHandles$"+mo;function ks(t){var s=t[ei];if(s)return s;for(var a=t.parentNode;a;){if(s=a[gi]||a[ei]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(t=Mg(t);t!==null;){if(a=t[ei])return a;t=Mg(t)}return s}t=a,a=t.parentNode}return null}function ja(t){return t=t[ei]||t[gi],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function go(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(n(33))}function cu(t){return t[Ma]||null}var qf=[],yo=-1;function Hi(t){return{current:t}}function it(t){0>yo||(t.current=qf[yo],qf[yo]=null,yo--)}function Je(t,s){yo++,qf[yo]=t.current,t.current=s}var Wi={},sn=Hi(Wi),Fn=Hi(!1),bs=Wi;function xo(t,s){var a=t.type.contextTypes;if(!a)return Wi;var f=t.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var h={},g;for(g in a)h[g]=s[g];return f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=h),h}function An(t){return t=t.childContextTypes,t!=null}function fu(){it(Fn),it(sn)}function jg(t,s,a){if(sn.current!==Wi)throw Error(n(168));Je(sn,s),Je(Fn,a)}function Ng(t,s,a){var f=t.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return a;f=f.getChildContext();for(var h in f)if(!(h in s))throw Error(n(108,Se(t)||"Unknown",h));return E({},a,f)}function du(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wi,bs=sn.current,Je(sn,t),Je(Fn,Fn.current),!0}function Fg(t,s,a){var f=t.stateNode;if(!f)throw Error(n(169));a?(t=Ng(t,s,bs),f.__reactInternalMemoizedMergedChildContext=t,it(Fn),it(sn),Je(sn,t)):it(Fn),Je(Fn,a)}var yi=null,hu=!1,Qf=!1;function Ag(t){yi===null?yi=[t]:yi.push(t)}function eS(t){hu=!0,Ag(t)}function Ui(){if(!Qf&&yi!==null){Qf=!0;var t=0,s=Ye;try{var a=yi;for(Ye=1;t<a.length;t++){var f=a[t];do f=f(!0);while(f!==null)}yi=null,hu=!1}catch(h){throw yi!==null&&(yi=yi.slice(t+1)),Ct(Nn,Ui),h}finally{Ye=s,Qf=!1}}return null}var vo=[],wo=0,pu=null,mu=0,mr=[],gr=0,Ts=null,xi=1,vi="";function Es(t,s){vo[wo++]=mu,vo[wo++]=pu,pu=t,mu=s}function Dg(t,s,a){mr[gr++]=xi,mr[gr++]=vi,mr[gr++]=Ts,Ts=t;var f=xi;t=vi;var h=32-Rr(f)-1;f&=~(1<<h),a+=1;var g=32-Rr(s)+h;if(30<g){var _=h-h%5;g=(f&(1<<_)-1).toString(32),f>>=_,h-=_,xi=1<<32-Rr(s)+h|a<<h|f,vi=g+t}else xi=1<<g|a<<h|f,vi=t}function Zf(t){t.return!==null&&(Es(t,1),Dg(t,1,0))}function Jf(t){for(;t===pu;)pu=vo[--wo],vo[wo]=null,mu=vo[--wo],vo[wo]=null;for(;t===Ts;)Ts=mr[--gr],mr[gr]=null,vi=mr[--gr],mr[gr]=null,xi=mr[--gr],mr[gr]=null}var Zn=null,Jn=null,ot=!1,zr=null;function Rg(t,s){var a=wr(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=t,s=t.deletions,s===null?(t.deletions=[a],t.flags|=16):s.push(a)}function Lg(t,s){switch(t.tag){case 5:var a=t.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=Bi(s.firstChild),!0):!1;case 6:return s=t.pendingProps===""||s.nodeType!==3?null:s,s!==null?(t.stateNode=s,Zn=t,Jn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=Ts!==null?{id:xi,overflow:vi}:null,t.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=wr(18,null,null,0),a.stateNode=s,a.return=t,t.child=a,Zn=t,Jn=null,!0):!1;default:return!1}}function ed(t){return(t.mode&1)!==0&&(t.flags&128)===0}function td(t){if(ot){var s=Jn;if(s){var a=s;if(!Lg(t,s)){if(ed(t))throw Error(n(418));s=Bi(a.nextSibling);var f=Zn;s&&Lg(t,s)?Rg(f,a):(t.flags=t.flags&-4097|2,ot=!1,Zn=t)}}else{if(ed(t))throw Error(n(418));t.flags=t.flags&-4097|2,ot=!1,Zn=t}}}function zg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Zn=t}function gu(t){if(t!==Zn)return!1;if(!ot)return zg(t),ot=!0,!1;var s;if((s=t.tag!==3)&&!(s=t.tag!==5)&&(s=t.type,s=s!=="head"&&s!=="body"&&!Yf(t.type,t.memoizedProps)),s&&(s=Jn)){if(ed(t))throw Og(),Error(n(418));for(;s;)Rg(t,s),s=Bi(s.nextSibling)}if(zg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(n(317));e:{for(t=t.nextSibling,s=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"){if(s===0){Jn=Bi(t.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}t=t.nextSibling}Jn=null}}else Jn=Zn?Bi(t.stateNode.nextSibling):null;return!0}function Og(){for(var t=Jn;t;)t=Bi(t.nextSibling)}function _o(){Jn=Zn=null,ot=!1}function nd(t){zr===null?zr=[t]:zr.push(t)}var tS=P.ReactCurrentBatchConfig;function Na(t,s,a){if(t=a.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(n(309));var f=a.stateNode}if(!f)throw Error(n(147,t));var h=f,g=""+t;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===g?s.ref:(s=function(_){var T=h.refs;_===null?delete T[g]:T[g]=_},s._stringRef=g,s)}if(typeof t!="string")throw Error(n(284));if(!a._owner)throw Error(n(290,t))}return t}function yu(t,s){throw t=Object.prototype.toString.call(s),Error(n(31,t==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":t))}function Ig(t){var s=t._init;return s(t._payload)}function Vg(t){function s(L,A){if(t){var V=L.deletions;V===null?(L.deletions=[A],L.flags|=16):V.push(A)}}function a(L,A){if(!t)return null;for(;A!==null;)s(L,A),A=A.sibling;return null}function f(L,A){for(L=new Map;A!==null;)A.key!==null?L.set(A.key,A):L.set(A.index,A),A=A.sibling;return L}function h(L,A){return L=Zi(L,A),L.index=0,L.sibling=null,L}function g(L,A,V){return L.index=V,t?(V=L.alternate,V!==null?(V=V.index,V<A?(L.flags|=2,A):V):(L.flags|=2,A)):(L.flags|=1048576,A)}function _(L){return t&&L.alternate===null&&(L.flags|=2),L}function T(L,A,V,Z){return A===null||A.tag!==6?(A=Xd(V,L.mode,Z),A.return=L,A):(A=h(A,V),A.return=L,A)}function N(L,A,V,Z){var de=V.type;return de===D?K(L,A,V.props.children,Z,V.key):A!==null&&(A.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Ig(de)===A.type)?(Z=h(A,V.props),Z.ref=Na(L,A,V),Z.return=L,Z):(Z=Bu(V.type,V.key,V.props,null,L.mode,Z),Z.ref=Na(L,A,V),Z.return=L,Z)}function B(L,A,V,Z){return A===null||A.tag!==4||A.stateNode.containerInfo!==V.containerInfo||A.stateNode.implementation!==V.implementation?(A=Kd(V,L.mode,Z),A.return=L,A):(A=h(A,V.children||[]),A.return=L,A)}function K(L,A,V,Z,de){return A===null||A.tag!==7?(A=Ds(V,L.mode,Z,de),A.return=L,A):(A=h(A,V),A.return=L,A)}function q(L,A,V){if(typeof A=="string"&&A!==""||typeof A=="number")return A=Xd(""+A,L.mode,V),A.return=L,A;if(typeof A=="object"&&A!==null){switch(A.$$typeof){case R:return V=Bu(A.type,A.key,A.props,null,L.mode,V),V.ref=Na(L,null,A),V.return=L,V;case O:return A=Kd(A,L.mode,V),A.return=L,A;case ce:var Z=A._init;return q(L,Z(A._payload),V)}if(Pn(A)||Q(A))return A=Ds(A,L.mode,V,null),A.return=L,A;yu(L,A)}return null}function X(L,A,V,Z){var de=A!==null?A.key:null;if(typeof V=="string"&&V!==""||typeof V=="number")return de!==null?null:T(L,A,""+V,Z);if(typeof V=="object"&&V!==null){switch(V.$$typeof){case R:return V.key===de?N(L,A,V,Z):null;case O:return V.key===de?B(L,A,V,Z):null;case ce:return de=V._init,X(L,A,de(V._payload),Z)}if(Pn(V)||Q(V))return de!==null?null:K(L,A,V,Z,null);yu(L,V)}return null}function re(L,A,V,Z,de){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return L=L.get(V)||null,T(A,L,""+Z,de);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case R:return L=L.get(Z.key===null?V:Z.key)||null,N(A,L,Z,de);case O:return L=L.get(Z.key===null?V:Z.key)||null,B(A,L,Z,de);case ce:var ye=Z._init;return re(L,A,V,ye(Z._payload),de)}if(Pn(Z)||Q(Z))return L=L.get(V)||null,K(A,L,Z,de,null);yu(A,Z)}return null}function ae(L,A,V,Z){for(var de=null,ye=null,xe=A,Te=A=0,Ut=null;xe!==null&&Te<V.length;Te++){xe.index>Te?(Ut=xe,xe=null):Ut=xe.sibling;var We=X(L,xe,V[Te],Z);if(We===null){xe===null&&(xe=Ut);break}t&&xe&&We.alternate===null&&s(L,xe),A=g(We,A,Te),ye===null?de=We:ye.sibling=We,ye=We,xe=Ut}if(Te===V.length)return a(L,xe),ot&&Es(L,Te),de;if(xe===null){for(;Te<V.length;Te++)xe=q(L,V[Te],Z),xe!==null&&(A=g(xe,A,Te),ye===null?de=xe:ye.sibling=xe,ye=xe);return ot&&Es(L,Te),de}for(xe=f(L,xe);Te<V.length;Te++)Ut=re(xe,L,Te,V[Te],Z),Ut!==null&&(t&&Ut.alternate!==null&&xe.delete(Ut.key===null?Te:Ut.key),A=g(Ut,A,Te),ye===null?de=Ut:ye.sibling=Ut,ye=Ut);return t&&xe.forEach(function(Ji){return s(L,Ji)}),ot&&Es(L,Te),de}function ue(L,A,V,Z){var de=Q(V);if(typeof de!="function")throw Error(n(150));if(V=de.call(V),V==null)throw Error(n(151));for(var ye=de=null,xe=A,Te=A=0,Ut=null,We=V.next();xe!==null&&!We.done;Te++,We=V.next()){xe.index>Te?(Ut=xe,xe=null):Ut=xe.sibling;var Ji=X(L,xe,We.value,Z);if(Ji===null){xe===null&&(xe=Ut);break}t&&xe&&Ji.alternate===null&&s(L,xe),A=g(Ji,A,Te),ye===null?de=Ji:ye.sibling=Ji,ye=Ji,xe=Ut}if(We.done)return a(L,xe),ot&&Es(L,Te),de;if(xe===null){for(;!We.done;Te++,We=V.next())We=q(L,We.value,Z),We!==null&&(A=g(We,A,Te),ye===null?de=We:ye.sibling=We,ye=We);return ot&&Es(L,Te),de}for(xe=f(L,xe);!We.done;Te++,We=V.next())We=re(xe,L,Te,We.value,Z),We!==null&&(t&&We.alternate!==null&&xe.delete(We.key===null?Te:We.key),A=g(We,A,Te),ye===null?de=We:ye.sibling=We,ye=We);return t&&xe.forEach(function(DS){return s(L,DS)}),ot&&Es(L,Te),de}function kt(L,A,V,Z){if(typeof V=="object"&&V!==null&&V.type===D&&V.key===null&&(V=V.props.children),typeof V=="object"&&V!==null){switch(V.$$typeof){case R:e:{for(var de=V.key,ye=A;ye!==null;){if(ye.key===de){if(de=V.type,de===D){if(ye.tag===7){a(L,ye.sibling),A=h(ye,V.props.children),A.return=L,L=A;break e}}else if(ye.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===ce&&Ig(de)===ye.type){a(L,ye.sibling),A=h(ye,V.props),A.ref=Na(L,ye,V),A.return=L,L=A;break e}a(L,ye);break}else s(L,ye);ye=ye.sibling}V.type===D?(A=Ds(V.props.children,L.mode,Z,V.key),A.return=L,L=A):(Z=Bu(V.type,V.key,V.props,null,L.mode,Z),Z.ref=Na(L,A,V),Z.return=L,L=Z)}return _(L);case O:e:{for(ye=V.key;A!==null;){if(A.key===ye)if(A.tag===4&&A.stateNode.containerInfo===V.containerInfo&&A.stateNode.implementation===V.implementation){a(L,A.sibling),A=h(A,V.children||[]),A.return=L,L=A;break e}else{a(L,A);break}else s(L,A);A=A.sibling}A=Kd(V,L.mode,Z),A.return=L,L=A}return _(L);case ce:return ye=V._init,kt(L,A,ye(V._payload),Z)}if(Pn(V))return ae(L,A,V,Z);if(Q(V))return ue(L,A,V,Z);yu(L,V)}return typeof V=="string"&&V!==""||typeof V=="number"?(V=""+V,A!==null&&A.tag===6?(a(L,A.sibling),A=h(A,V),A.return=L,L=A):(a(L,A),A=Xd(V,L.mode,Z),A.return=L,L=A),_(L)):a(L,A)}return kt}var So=Vg(!0),Bg=Vg(!1),xu=Hi(null),vu=null,ko=null,rd=null;function id(){rd=ko=vu=null}function sd(t){var s=xu.current;it(xu),t._currentValue=s}function od(t,s,a){for(;t!==null;){var f=t.alternate;if((t.childLanes&s)!==s?(t.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),t===a)break;t=t.return}}function bo(t,s){vu=t,rd=ko=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&s)!==0&&(Dn=!0),t.firstContext=null)}function yr(t){var s=t._currentValue;if(rd!==t)if(t={context:t,memoizedValue:s,next:null},ko===null){if(vu===null)throw Error(n(308));ko=t,vu.dependencies={lanes:0,firstContext:t}}else ko=ko.next=t;return s}var Cs=null;function ad(t){Cs===null?Cs=[t]:Cs.push(t)}function Hg(t,s,a,f){var h=s.interleaved;return h===null?(a.next=a,ad(s)):(a.next=h.next,h.next=a),s.interleaved=a,wi(t,f)}function wi(t,s){t.lanes|=s;var a=t.alternate;for(a!==null&&(a.lanes|=s),a=t,t=t.return;t!==null;)t.childLanes|=s,a=t.alternate,a!==null&&(a.childLanes|=s),a=t,t=t.return;return a.tag===3?a.stateNode:null}var $i=!1;function ld(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Wg(t,s){t=t.updateQueue,s.updateQueue===t&&(s.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function _i(t,s){return{eventTime:t,lane:s,tag:0,payload:null,callback:null,next:null}}function Yi(t,s,a){var f=t.updateQueue;if(f===null)return null;if(f=f.shared,(Be&2)!==0){var h=f.pending;return h===null?s.next=s:(s.next=h.next,h.next=s),f.pending=s,wi(t,a)}return h=f.interleaved,h===null?(s.next=s,ad(f)):(s.next=h.next,h.next=s),f.interleaved=s,wi(t,a)}function wu(t,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,Sf(t,a)}}function Ug(t,s){var a=t.updateQueue,f=t.alternate;if(f!==null&&(f=f.updateQueue,a===f)){var h=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var _={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?h=g=_:g=g.next=_,a=a.next}while(a!==null);g===null?h=g=s:g=g.next=s}else h=g=s;a={baseState:f.baseState,firstBaseUpdate:h,lastBaseUpdate:g,shared:f.shared,effects:f.effects},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=s:t.next=s,a.lastBaseUpdate=s}function _u(t,s,a,f){var h=t.updateQueue;$i=!1;var g=h.firstBaseUpdate,_=h.lastBaseUpdate,T=h.shared.pending;if(T!==null){h.shared.pending=null;var N=T,B=N.next;N.next=null,_===null?g=B:_.next=B,_=N;var K=t.alternate;K!==null&&(K=K.updateQueue,T=K.lastBaseUpdate,T!==_&&(T===null?K.firstBaseUpdate=B:T.next=B,K.lastBaseUpdate=N))}if(g!==null){var q=h.baseState;_=0,K=B=N=null,T=g;do{var X=T.lane,re=T.eventTime;if((f&X)===X){K!==null&&(K=K.next={eventTime:re,lane:0,tag:T.tag,payload:T.payload,callback:T.callback,next:null});e:{var ae=t,ue=T;switch(X=s,re=a,ue.tag){case 1:if(ae=ue.payload,typeof ae=="function"){q=ae.call(re,q,X);break e}q=ae;break e;case 3:ae.flags=ae.flags&-65537|128;case 0:if(ae=ue.payload,X=typeof ae=="function"?ae.call(re,q,X):ae,X==null)break e;q=E({},q,X);break e;case 2:$i=!0}}T.callback!==null&&T.lane!==0&&(t.flags|=64,X=h.effects,X===null?h.effects=[T]:X.push(T))}else re={eventTime:re,lane:X,tag:T.tag,payload:T.payload,callback:T.callback,next:null},K===null?(B=K=re,N=q):K=K.next=re,_|=X;if(T=T.next,T===null){if(T=h.shared.pending,T===null)break;X=T,T=X.next,X.next=null,h.lastBaseUpdate=X,h.shared.pending=null}}while(!0);if(K===null&&(N=q),h.baseState=N,h.firstBaseUpdate=B,h.lastBaseUpdate=K,s=h.shared.interleaved,s!==null){h=s;do _|=h.lane,h=h.next;while(h!==s)}else g===null&&(h.shared.lanes=0);js|=_,t.lanes=_,t.memoizedState=q}}function $g(t,s,a){if(t=s.effects,s.effects=null,t!==null)for(s=0;s<t.length;s++){var f=t[s],h=f.callback;if(h!==null){if(f.callback=null,f=a,typeof h!="function")throw Error(n(191,h));h.call(f)}}}var Fa={},ti=Hi(Fa),Aa=Hi(Fa),Da=Hi(Fa);function Ps(t){if(t===Fa)throw Error(n(174));return t}function ud(t,s){switch(Je(Da,s),Je(Aa,t),Je(ti,Fa),t=s.nodeType,t){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:tt(null,"");break;default:t=t===8?s.parentNode:s,s=t.namespaceURI||null,t=t.tagName,s=tt(s,t)}it(ti),Je(ti,s)}function To(){it(ti),it(Aa),it(Da)}function Yg(t){Ps(Da.current);var s=Ps(ti.current),a=tt(s,t.type);s!==a&&(Je(Aa,t),Je(ti,a))}function cd(t){Aa.current===t&&(it(ti),it(Aa))}var ut=Hi(0);function Su(t){for(var s=t;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var fd=[];function dd(){for(var t=0;t<fd.length;t++)fd[t]._workInProgressVersionPrimary=null;fd.length=0}var ku=P.ReactCurrentDispatcher,hd=P.ReactCurrentBatchConfig,Ms=0,ct=null,At=null,Ht=null,bu=!1,Ra=!1,La=0,nS=0;function on(){throw Error(n(321))}function pd(t,s){if(s===null)return!1;for(var a=0;a<s.length&&a<t.length;a++)if(!Lr(t[a],s[a]))return!1;return!0}function md(t,s,a,f,h,g){if(Ms=g,ct=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,ku.current=t===null||t.memoizedState===null?oS:aS,t=a(f,h),Ra){g=0;do{if(Ra=!1,La=0,25<=g)throw Error(n(301));g+=1,Ht=At=null,s.updateQueue=null,ku.current=lS,t=a(f,h)}while(Ra)}if(ku.current=Cu,s=At!==null&&At.next!==null,Ms=0,Ht=At=ct=null,bu=!1,s)throw Error(n(300));return t}function gd(){var t=La!==0;return La=0,t}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ht===null?ct.memoizedState=Ht=t:Ht=Ht.next=t,Ht}function xr(){if(At===null){var t=ct.alternate;t=t!==null?t.memoizedState:null}else t=At.next;var s=Ht===null?ct.memoizedState:Ht.next;if(s!==null)Ht=s,At=t;else{if(t===null)throw Error(n(310));At=t,t={memoizedState:At.memoizedState,baseState:At.baseState,baseQueue:At.baseQueue,queue:At.queue,next:null},Ht===null?ct.memoizedState=Ht=t:Ht=Ht.next=t}return Ht}function za(t,s){return typeof s=="function"?s(t):s}function yd(t){var s=xr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=At,h=f.baseQueue,g=a.pending;if(g!==null){if(h!==null){var _=h.next;h.next=g.next,g.next=_}f.baseQueue=h=g,a.pending=null}if(h!==null){g=h.next,f=f.baseState;var T=_=null,N=null,B=g;do{var K=B.lane;if((Ms&K)===K)N!==null&&(N=N.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),f=B.hasEagerState?B.eagerState:t(f,B.action);else{var q={lane:K,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};N===null?(T=N=q,_=f):N=N.next=q,ct.lanes|=K,js|=K}B=B.next}while(B!==null&&B!==g);N===null?_=f:N.next=T,Lr(f,s.memoizedState)||(Dn=!0),s.memoizedState=f,s.baseState=_,s.baseQueue=N,a.lastRenderedState=f}if(t=a.interleaved,t!==null){h=t;do g=h.lane,ct.lanes|=g,js|=g,h=h.next;while(h!==t)}else h===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function xd(t){var s=xr(),a=s.queue;if(a===null)throw Error(n(311));a.lastRenderedReducer=t;var f=a.dispatch,h=a.pending,g=s.memoizedState;if(h!==null){a.pending=null;var _=h=h.next;do g=t(g,_.action),_=_.next;while(_!==h);Lr(g,s.memoizedState)||(Dn=!0),s.memoizedState=g,s.baseQueue===null&&(s.baseState=g),a.lastRenderedState=g}return[g,f]}function Xg(){}function Kg(t,s){var a=ct,f=xr(),h=s(),g=!Lr(f.memoizedState,h);if(g&&(f.memoizedState=h,Dn=!0),f=f.queue,vd(Qg.bind(null,a,f,t),[t]),f.getSnapshot!==s||g||Ht!==null&&Ht.memoizedState.tag&1){if(a.flags|=2048,Oa(9,qg.bind(null,a,f,h,s),void 0,null),Wt===null)throw Error(n(349));(Ms&30)!==0||Gg(a,s,h)}return h}function Gg(t,s,a){t.flags|=16384,t={getSnapshot:s,value:a},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.stores=[t]):(a=s.stores,a===null?s.stores=[t]:a.push(t))}function qg(t,s,a,f){s.value=a,s.getSnapshot=f,Zg(s)&&Jg(t)}function Qg(t,s,a){return a(function(){Zg(s)&&Jg(t)})}function Zg(t){var s=t.getSnapshot;t=t.value;try{var a=s();return!Lr(t,a)}catch{return!0}}function Jg(t){var s=wi(t,1);s!==null&&Br(s,t,1,-1)}function e0(t){var s=ni();return typeof t=="function"&&(t=t()),s.memoizedState=s.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:t},s.queue=t,t=t.dispatch=sS.bind(null,ct,t),[s.memoizedState,t]}function Oa(t,s,a,f){return t={tag:t,create:s,destroy:a,deps:f,next:null},s=ct.updateQueue,s===null?(s={lastEffect:null,stores:null},ct.updateQueue=s,s.lastEffect=t.next=t):(a=s.lastEffect,a===null?s.lastEffect=t.next=t:(f=a.next,a.next=t,t.next=f,s.lastEffect=t)),t}function t0(){return xr().memoizedState}function Tu(t,s,a,f){var h=ni();ct.flags|=t,h.memoizedState=Oa(1|s,a,void 0,f===void 0?null:f)}function Eu(t,s,a,f){var h=xr();f=f===void 0?null:f;var g=void 0;if(At!==null){var _=At.memoizedState;if(g=_.destroy,f!==null&&pd(f,_.deps)){h.memoizedState=Oa(s,a,g,f);return}}ct.flags|=t,h.memoizedState=Oa(1|s,a,g,f)}function n0(t,s){return Tu(8390656,8,t,s)}function vd(t,s){return Eu(2048,8,t,s)}function r0(t,s){return Eu(4,2,t,s)}function i0(t,s){return Eu(4,4,t,s)}function s0(t,s){if(typeof s=="function")return t=t(),s(t),function(){s(null)};if(s!=null)return t=t(),s.current=t,function(){s.current=null}}function o0(t,s,a){return a=a!=null?a.concat([t]):null,Eu(4,4,s0.bind(null,s,t),a)}function wd(){}function a0(t,s){var a=xr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&pd(s,f[1])?f[0]:(a.memoizedState=[t,s],t)}function l0(t,s){var a=xr();s=s===void 0?null:s;var f=a.memoizedState;return f!==null&&s!==null&&pd(s,f[1])?f[0]:(t=t(),a.memoizedState=[t,s],t)}function u0(t,s,a){return(Ms&21)===0?(t.baseState&&(t.baseState=!1,Dn=!0),t.memoizedState=a):(Lr(a,s)||(a=Im(),ct.lanes|=a,js|=a,t.baseState=!0),s)}function rS(t,s){var a=Ye;Ye=a!==0&&4>a?a:4,t(!0);var f=hd.transition;hd.transition={};try{t(!1),s()}finally{Ye=a,hd.transition=f}}function c0(){return xr().memoizedState}function iS(t,s,a){var f=qi(t);if(a={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null},f0(t))d0(s,a);else if(a=Hg(t,s,a,f),a!==null){var h=vn();Br(a,t,f,h),h0(a,s,f)}}function sS(t,s,a){var f=qi(t),h={lane:f,action:a,hasEagerState:!1,eagerState:null,next:null};if(f0(t))d0(s,h);else{var g=t.alternate;if(t.lanes===0&&(g===null||g.lanes===0)&&(g=s.lastRenderedReducer,g!==null))try{var _=s.lastRenderedState,T=g(_,a);if(h.hasEagerState=!0,h.eagerState=T,Lr(T,_)){var N=s.interleaved;N===null?(h.next=h,ad(s)):(h.next=N.next,N.next=h),s.interleaved=h;return}}catch{}finally{}a=Hg(t,s,h,f),a!==null&&(h=vn(),Br(a,t,f,h),h0(a,s,f))}}function f0(t){var s=t.alternate;return t===ct||s!==null&&s===ct}function d0(t,s){Ra=bu=!0;var a=t.pending;a===null?s.next=s:(s.next=a.next,a.next=s),t.pending=s}function h0(t,s,a){if((a&4194240)!==0){var f=s.lanes;f&=t.pendingLanes,a|=f,s.lanes=a,Sf(t,a)}}var Cu={readContext:yr,useCallback:on,useContext:on,useEffect:on,useImperativeHandle:on,useInsertionEffect:on,useLayoutEffect:on,useMemo:on,useReducer:on,useRef:on,useState:on,useDebugValue:on,useDeferredValue:on,useTransition:on,useMutableSource:on,useSyncExternalStore:on,useId:on,unstable_isNewReconciler:!1},oS={readContext:yr,useCallback:function(t,s){return ni().memoizedState=[t,s===void 0?null:s],t},useContext:yr,useEffect:n0,useImperativeHandle:function(t,s,a){return a=a!=null?a.concat([t]):null,Tu(4194308,4,s0.bind(null,s,t),a)},useLayoutEffect:function(t,s){return Tu(4194308,4,t,s)},useInsertionEffect:function(t,s){return Tu(4,2,t,s)},useMemo:function(t,s){var a=ni();return s=s===void 0?null:s,t=t(),a.memoizedState=[t,s],t},useReducer:function(t,s,a){var f=ni();return s=a!==void 0?a(s):s,f.memoizedState=f.baseState=s,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:s},f.queue=t,t=t.dispatch=iS.bind(null,ct,t),[f.memoizedState,t]},useRef:function(t){var s=ni();return t={current:t},s.memoizedState=t},useState:e0,useDebugValue:wd,useDeferredValue:function(t){return ni().memoizedState=t},useTransition:function(){var t=e0(!1),s=t[0];return t=rS.bind(null,t[1]),ni().memoizedState=t,[s,t]},useMutableSource:function(){},useSyncExternalStore:function(t,s,a){var f=ct,h=ni();if(ot){if(a===void 0)throw Error(n(407));a=a()}else{if(a=s(),Wt===null)throw Error(n(349));(Ms&30)!==0||Gg(f,s,a)}h.memoizedState=a;var g={value:a,getSnapshot:s};return h.queue=g,n0(Qg.bind(null,f,g,t),[t]),f.flags|=2048,Oa(9,qg.bind(null,f,g,a,s),void 0,null),a},useId:function(){var t=ni(),s=Wt.identifierPrefix;if(ot){var a=vi,f=xi;a=(f&~(1<<32-Rr(f)-1)).toString(32)+a,s=":"+s+"R"+a,a=La++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=nS++,s=":"+s+"r"+a.toString(32)+":";return t.memoizedState=s},unstable_isNewReconciler:!1},aS={readContext:yr,useCallback:a0,useContext:yr,useEffect:vd,useImperativeHandle:o0,useInsertionEffect:r0,useLayoutEffect:i0,useMemo:l0,useReducer:yd,useRef:t0,useState:function(){return yd(za)},useDebugValue:wd,useDeferredValue:function(t){var s=xr();return u0(s,At.memoizedState,t)},useTransition:function(){var t=yd(za)[0],s=xr().memoizedState;return[t,s]},useMutableSource:Xg,useSyncExternalStore:Kg,useId:c0,unstable_isNewReconciler:!1},lS={readContext:yr,useCallback:a0,useContext:yr,useEffect:vd,useImperativeHandle:o0,useInsertionEffect:r0,useLayoutEffect:i0,useMemo:l0,useReducer:xd,useRef:t0,useState:function(){return xd(za)},useDebugValue:wd,useDeferredValue:function(t){var s=xr();return At===null?s.memoizedState=t:u0(s,At.memoizedState,t)},useTransition:function(){var t=xd(za)[0],s=xr().memoizedState;return[t,s]},useMutableSource:Xg,useSyncExternalStore:Kg,useId:c0,unstable_isNewReconciler:!1};function Or(t,s){if(t&&t.defaultProps){s=E({},s),t=t.defaultProps;for(var a in t)s[a]===void 0&&(s[a]=t[a]);return s}return s}function _d(t,s,a,f){s=t.memoizedState,a=a(f,s),a=a==null?s:E({},s,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Pu={isMounted:function(t){return(t=t._reactInternals)?Ie(t)===t:!1},enqueueSetState:function(t,s,a){t=t._reactInternals;var f=vn(),h=qi(t),g=_i(f,h);g.payload=s,a!=null&&(g.callback=a),s=Yi(t,g,h),s!==null&&(Br(s,t,h,f),wu(s,t,h))},enqueueReplaceState:function(t,s,a){t=t._reactInternals;var f=vn(),h=qi(t),g=_i(f,h);g.tag=1,g.payload=s,a!=null&&(g.callback=a),s=Yi(t,g,h),s!==null&&(Br(s,t,h,f),wu(s,t,h))},enqueueForceUpdate:function(t,s){t=t._reactInternals;var a=vn(),f=qi(t),h=_i(a,f);h.tag=2,s!=null&&(h.callback=s),s=Yi(t,h,f),s!==null&&(Br(s,t,f,a),wu(s,t,f))}};function p0(t,s,a,f,h,g,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(f,g,_):s.prototype&&s.prototype.isPureReactComponent?!ba(a,f)||!ba(h,g):!0}function m0(t,s,a){var f=!1,h=Wi,g=s.contextType;return typeof g=="object"&&g!==null?g=yr(g):(h=An(s)?bs:sn.current,f=s.contextTypes,g=(f=f!=null)?xo(t,h):Wi),s=new s(a,g),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Pu,t.stateNode=s,s._reactInternals=t,f&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=h,t.__reactInternalMemoizedMaskedChildContext=g),s}function g0(t,s,a,f){t=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,f),s.state!==t&&Pu.enqueueReplaceState(s,s.state,null)}function Sd(t,s,a,f){var h=t.stateNode;h.props=a,h.state=t.memoizedState,h.refs={},ld(t);var g=s.contextType;typeof g=="object"&&g!==null?h.context=yr(g):(g=An(s)?bs:sn.current,h.context=xo(t,g)),h.state=t.memoizedState,g=s.getDerivedStateFromProps,typeof g=="function"&&(_d(t,s,g,a),h.state=t.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(s=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),s!==h.state&&Pu.enqueueReplaceState(h,h.state,null),_u(t,a,h,f),h.state=t.memoizedState),typeof h.componentDidMount=="function"&&(t.flags|=4194308)}function Eo(t,s){try{var a="",f=s;do a+=we(f),f=f.return;while(f);var h=a}catch(g){h=`
Error generating stack: `+g.message+`
`+g.stack}return{value:t,source:s,stack:h,digest:null}}function kd(t,s,a){return{value:t,source:null,stack:a??null,digest:s??null}}function bd(t,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var uS=typeof WeakMap=="function"?WeakMap:Map;function y0(t,s,a){a=_i(-1,a),a.tag=3,a.payload={element:null};var f=s.value;return a.callback=function(){Ru||(Ru=!0,Id=f),bd(t,s)},a}function x0(t,s,a){a=_i(-1,a),a.tag=3;var f=t.type.getDerivedStateFromError;if(typeof f=="function"){var h=s.value;a.payload=function(){return f(h)},a.callback=function(){bd(t,s)}}var g=t.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){bd(t,s),typeof f!="function"&&(Ki===null?Ki=new Set([this]):Ki.add(this));var _=s.stack;this.componentDidCatch(s.value,{componentStack:_!==null?_:""})}),a}function v0(t,s,a){var f=t.pingCache;if(f===null){f=t.pingCache=new uS;var h=new Set;f.set(s,h)}else h=f.get(s),h===void 0&&(h=new Set,f.set(s,h));h.has(a)||(h.add(a),t=kS.bind(null,t,s,a),s.then(t,t))}function w0(t){do{var s;if((s=t.tag===13)&&(s=t.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return t;t=t.return}while(t!==null);return null}function _0(t,s,a,f,h){return(t.mode&1)===0?(t===s?t.flags|=65536:(t.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=_i(-1,1),s.tag=2,Yi(a,s,1))),a.lanes|=1),t):(t.flags|=65536,t.lanes=h,t)}var cS=P.ReactCurrentOwner,Dn=!1;function xn(t,s,a,f){s.child=t===null?Bg(s,null,a,f):So(s,t.child,a,f)}function S0(t,s,a,f,h){a=a.render;var g=s.ref;return bo(s,h),f=md(t,s,a,f,g,h),a=gd(),t!==null&&!Dn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,Si(t,s,h)):(ot&&a&&Zf(s),s.flags|=1,xn(t,s,f,h),s.child)}function k0(t,s,a,f,h){if(t===null){var g=a.type;return typeof g=="function"&&!Yd(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=g,b0(t,s,g,f,h)):(t=Bu(a.type,null,f,s,s.mode,h),t.ref=s.ref,t.return=s,s.child=t)}if(g=t.child,(t.lanes&h)===0){var _=g.memoizedProps;if(a=a.compare,a=a!==null?a:ba,a(_,f)&&t.ref===s.ref)return Si(t,s,h)}return s.flags|=1,t=Zi(g,f),t.ref=s.ref,t.return=s,s.child=t}function b0(t,s,a,f,h){if(t!==null){var g=t.memoizedProps;if(ba(g,f)&&t.ref===s.ref)if(Dn=!1,s.pendingProps=f=g,(t.lanes&h)!==0)(t.flags&131072)!==0&&(Dn=!0);else return s.lanes=t.lanes,Si(t,s,h)}return Td(t,s,a,f,h)}function T0(t,s,a){var f=s.pendingProps,h=f.children,g=t!==null?t.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(Po,er),er|=a;else{if((a&1073741824)===0)return t=g!==null?g.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:t,cachePool:null,transitions:null},s.updateQueue=null,Je(Po,er),er|=t,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=g!==null?g.baseLanes:a,Je(Po,er),er|=f}else g!==null?(f=g.baseLanes|a,s.memoizedState=null):f=a,Je(Po,er),er|=f;return xn(t,s,h,a),s.child}function E0(t,s){var a=s.ref;(t===null&&a!==null||t!==null&&t.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function Td(t,s,a,f,h){var g=An(a)?bs:sn.current;return g=xo(s,g),bo(s,h),a=md(t,s,a,f,g,h),f=gd(),t!==null&&!Dn?(s.updateQueue=t.updateQueue,s.flags&=-2053,t.lanes&=~h,Si(t,s,h)):(ot&&f&&Zf(s),s.flags|=1,xn(t,s,a,h),s.child)}function C0(t,s,a,f,h){if(An(a)){var g=!0;du(s)}else g=!1;if(bo(s,h),s.stateNode===null)ju(t,s),m0(s,a,f),Sd(s,a,f,h),f=!0;else if(t===null){var _=s.stateNode,T=s.memoizedProps;_.props=T;var N=_.context,B=a.contextType;typeof B=="object"&&B!==null?B=yr(B):(B=An(a)?bs:sn.current,B=xo(s,B));var K=a.getDerivedStateFromProps,q=typeof K=="function"||typeof _.getSnapshotBeforeUpdate=="function";q||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(T!==f||N!==B)&&g0(s,_,f,B),$i=!1;var X=s.memoizedState;_.state=X,_u(s,f,_,h),N=s.memoizedState,T!==f||X!==N||Fn.current||$i?(typeof K=="function"&&(_d(s,a,K,f),N=s.memoizedState),(T=$i||p0(s,a,T,f,X,N,B))?(q||typeof _.UNSAFE_componentWillMount!="function"&&typeof _.componentWillMount!="function"||(typeof _.componentWillMount=="function"&&_.componentWillMount(),typeof _.UNSAFE_componentWillMount=="function"&&_.UNSAFE_componentWillMount()),typeof _.componentDidMount=="function"&&(s.flags|=4194308)):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=N),_.props=f,_.state=N,_.context=B,f=T):(typeof _.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{_=s.stateNode,Wg(t,s),T=s.memoizedProps,B=s.type===s.elementType?T:Or(s.type,T),_.props=B,q=s.pendingProps,X=_.context,N=a.contextType,typeof N=="object"&&N!==null?N=yr(N):(N=An(a)?bs:sn.current,N=xo(s,N));var re=a.getDerivedStateFromProps;(K=typeof re=="function"||typeof _.getSnapshotBeforeUpdate=="function")||typeof _.UNSAFE_componentWillReceiveProps!="function"&&typeof _.componentWillReceiveProps!="function"||(T!==q||X!==N)&&g0(s,_,f,N),$i=!1,X=s.memoizedState,_.state=X,_u(s,f,_,h);var ae=s.memoizedState;T!==q||X!==ae||Fn.current||$i?(typeof re=="function"&&(_d(s,a,re,f),ae=s.memoizedState),(B=$i||p0(s,a,B,f,X,ae,N)||!1)?(K||typeof _.UNSAFE_componentWillUpdate!="function"&&typeof _.componentWillUpdate!="function"||(typeof _.componentWillUpdate=="function"&&_.componentWillUpdate(f,ae,N),typeof _.UNSAFE_componentWillUpdate=="function"&&_.UNSAFE_componentWillUpdate(f,ae,N)),typeof _.componentDidUpdate=="function"&&(s.flags|=4),typeof _.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof _.componentDidUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=ae),_.props=f,_.state=ae,_.context=N,f=B):(typeof _.componentDidUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=4),typeof _.getSnapshotBeforeUpdate!="function"||T===t.memoizedProps&&X===t.memoizedState||(s.flags|=1024),f=!1)}return Ed(t,s,a,f,g,h)}function Ed(t,s,a,f,h,g){E0(t,s);var _=(s.flags&128)!==0;if(!f&&!_)return h&&Fg(s,a,!1),Si(t,s,g);f=s.stateNode,cS.current=s;var T=_&&typeof a.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,t!==null&&_?(s.child=So(s,t.child,null,g),s.child=So(s,null,T,g)):xn(t,s,T,g),s.memoizedState=f.state,h&&Fg(s,a,!0),s.child}function P0(t){var s=t.stateNode;s.pendingContext?jg(t,s.pendingContext,s.pendingContext!==s.context):s.context&&jg(t,s.context,!1),ud(t,s.containerInfo)}function M0(t,s,a,f,h){return _o(),nd(h),s.flags|=256,xn(t,s,a,f),s.child}var Cd={dehydrated:null,treeContext:null,retryLane:0};function Pd(t){return{baseLanes:t,cachePool:null,transitions:null}}function j0(t,s,a){var f=s.pendingProps,h=ut.current,g=!1,_=(s.flags&128)!==0,T;if((T=_)||(T=t!==null&&t.memoizedState===null?!1:(h&2)!==0),T?(g=!0,s.flags&=-129):(t===null||t.memoizedState!==null)&&(h|=1),Je(ut,h&1),t===null)return td(s),t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((s.mode&1)===0?s.lanes=1:t.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(_=f.children,t=f.fallback,g?(f=s.mode,g=s.child,_={mode:"hidden",children:_},(f&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=_):g=Hu(_,f,0,null),t=Ds(t,f,a,null),g.return=s,t.return=s,g.sibling=t,s.child=g,s.child.memoizedState=Pd(a),s.memoizedState=Cd,t):Md(s,_));if(h=t.memoizedState,h!==null&&(T=h.dehydrated,T!==null))return fS(t,s,_,f,T,h,a);if(g){g=f.fallback,_=s.mode,h=t.child,T=h.sibling;var N={mode:"hidden",children:f.children};return(_&1)===0&&s.child!==h?(f=s.child,f.childLanes=0,f.pendingProps=N,s.deletions=null):(f=Zi(h,N),f.subtreeFlags=h.subtreeFlags&14680064),T!==null?g=Zi(T,g):(g=Ds(g,_,a,null),g.flags|=2),g.return=s,f.return=s,f.sibling=g,s.child=f,f=g,g=s.child,_=t.child.memoizedState,_=_===null?Pd(a):{baseLanes:_.baseLanes|a,cachePool:null,transitions:_.transitions},g.memoizedState=_,g.childLanes=t.childLanes&~a,s.memoizedState=Cd,f}return g=t.child,t=g.sibling,f=Zi(g,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=a),f.return=s,f.sibling=null,t!==null&&(a=s.deletions,a===null?(s.deletions=[t],s.flags|=16):a.push(t)),s.child=f,s.memoizedState=null,f}function Md(t,s){return s=Hu({mode:"visible",children:s},t.mode,0,null),s.return=t,t.child=s}function Mu(t,s,a,f){return f!==null&&nd(f),So(s,t.child,null,a),t=Md(s,s.pendingProps.children),t.flags|=2,s.memoizedState=null,t}function fS(t,s,a,f,h,g,_){if(a)return s.flags&256?(s.flags&=-257,f=kd(Error(n(422))),Mu(t,s,_,f)):s.memoizedState!==null?(s.child=t.child,s.flags|=128,null):(g=f.fallback,h=s.mode,f=Hu({mode:"visible",children:f.children},h,0,null),g=Ds(g,h,_,null),g.flags|=2,f.return=s,g.return=s,f.sibling=g,s.child=f,(s.mode&1)!==0&&So(s,t.child,null,_),s.child.memoizedState=Pd(_),s.memoizedState=Cd,g);if((s.mode&1)===0)return Mu(t,s,_,null);if(h.data==="$!"){if(f=h.nextSibling&&h.nextSibling.dataset,f)var T=f.dgst;return f=T,g=Error(n(419)),f=kd(g,f,void 0),Mu(t,s,_,f)}if(T=(_&t.childLanes)!==0,Dn||T){if(f=Wt,f!==null){switch(_&-_){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(f.suspendedLanes|_))!==0?0:h,h!==0&&h!==g.retryLane&&(g.retryLane=h,wi(t,h),Br(f,t,h,-1))}return $d(),f=kd(Error(n(421))),Mu(t,s,_,f)}return h.data==="$?"?(s.flags|=128,s.child=t.child,s=bS.bind(null,t),h._reactRetry=s,null):(t=g.treeContext,Jn=Bi(h.nextSibling),Zn=s,ot=!0,zr=null,t!==null&&(mr[gr++]=xi,mr[gr++]=vi,mr[gr++]=Ts,xi=t.id,vi=t.overflow,Ts=s),s=Md(s,f.children),s.flags|=4096,s)}function N0(t,s,a){t.lanes|=s;var f=t.alternate;f!==null&&(f.lanes|=s),od(t.return,s,a)}function jd(t,s,a,f,h){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:a,tailMode:h}:(g.isBackwards=s,g.rendering=null,g.renderingStartTime=0,g.last=f,g.tail=a,g.tailMode=h)}function F0(t,s,a){var f=s.pendingProps,h=f.revealOrder,g=f.tail;if(xn(t,s,f.children,a),f=ut.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=s.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&N0(t,a,s);else if(t.tag===19)N0(t,a,s);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===s)break e;for(;t.sibling===null;){if(t.return===null||t.return===s)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}f&=1}if(Je(ut,f),(s.mode&1)===0)s.memoizedState=null;else switch(h){case"forwards":for(a=s.child,h=null;a!==null;)t=a.alternate,t!==null&&Su(t)===null&&(h=a),a=a.sibling;a=h,a===null?(h=s.child,s.child=null):(h=a.sibling,a.sibling=null),jd(s,!1,h,a,g);break;case"backwards":for(a=null,h=s.child,s.child=null;h!==null;){if(t=h.alternate,t!==null&&Su(t)===null){s.child=h;break}t=h.sibling,h.sibling=a,a=h,h=t}jd(s,!0,a,null,g);break;case"together":jd(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function ju(t,s){(s.mode&1)===0&&t!==null&&(t.alternate=null,s.alternate=null,s.flags|=2)}function Si(t,s,a){if(t!==null&&(s.dependencies=t.dependencies),js|=s.lanes,(a&s.childLanes)===0)return null;if(t!==null&&s.child!==t.child)throw Error(n(153));if(s.child!==null){for(t=s.child,a=Zi(t,t.pendingProps),s.child=a,a.return=s;t.sibling!==null;)t=t.sibling,a=a.sibling=Zi(t,t.pendingProps),a.return=s;a.sibling=null}return s.child}function dS(t,s,a){switch(s.tag){case 3:P0(s),_o();break;case 5:Yg(s);break;case 1:An(s.type)&&du(s);break;case 4:ud(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,h=s.memoizedProps.value;Je(xu,f._currentValue),f._currentValue=h;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Je(ut,ut.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?j0(t,s,a):(Je(ut,ut.current&1),t=Si(t,s,a),t!==null?t.sibling:null);Je(ut,ut.current&1);break;case 19:if(f=(a&s.childLanes)!==0,(t.flags&128)!==0){if(f)return F0(t,s,a);s.flags|=128}if(h=s.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Je(ut,ut.current),f)break;return null;case 22:case 23:return s.lanes=0,T0(t,s,a)}return Si(t,s,a)}var A0,Nd,D0,R0;A0=function(t,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Nd=function(){},D0=function(t,s,a,f){var h=t.memoizedProps;if(h!==f){t=s.stateNode,Ps(ti.current);var g=null;switch(a){case"input":h=et(t,h),f=et(t,f),g=[];break;case"select":h=E({},h,{value:void 0}),f=E({},f,{value:void 0}),g=[];break;case"textarea":h=Kn(t,h),f=Kn(t,f),g=[];break;default:typeof h.onClick!="function"&&typeof f.onClick=="function"&&(t.onclick=uu)}qr(a,f);var _;a=null;for(B in h)if(!f.hasOwnProperty(B)&&h.hasOwnProperty(B)&&h[B]!=null)if(B==="style"){var T=h[B];for(_ in T)T.hasOwnProperty(_)&&(a||(a={}),a[_]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(o.hasOwnProperty(B)?g||(g=[]):(g=g||[]).push(B,null));for(B in f){var N=f[B];if(T=h!=null?h[B]:void 0,f.hasOwnProperty(B)&&N!==T&&(N!=null||T!=null))if(B==="style")if(T){for(_ in T)!T.hasOwnProperty(_)||N&&N.hasOwnProperty(_)||(a||(a={}),a[_]="");for(_ in N)N.hasOwnProperty(_)&&T[_]!==N[_]&&(a||(a={}),a[_]=N[_])}else a||(g||(g=[]),g.push(B,a)),a=N;else B==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,T=T?T.__html:void 0,N!=null&&T!==N&&(g=g||[]).push(B,N)):B==="children"?typeof N!="string"&&typeof N!="number"||(g=g||[]).push(B,""+N):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(o.hasOwnProperty(B)?(N!=null&&B==="onScroll"&&rt("scroll",t),g||T===N||(g=[])):(g=g||[]).push(B,N))}a&&(g=g||[]).push("style",a);var B=g;(s.updateQueue=B)&&(s.flags|=4)}},R0=function(t,s,a,f){a!==f&&(s.flags|=4)};function Ia(t,s){if(!ot)switch(t.tailMode){case"hidden":s=t.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?t.tail=null:a.sibling=null;break;case"collapsed":a=t.tail;for(var f=null;a!==null;)a.alternate!==null&&(f=a),a=a.sibling;f===null?s||t.tail===null?t.tail=null:t.tail.sibling=null:f.sibling=null}}function an(t){var s=t.alternate!==null&&t.alternate.child===t.child,a=0,f=0;if(s)for(var h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags&14680064,f|=h.flags&14680064,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)a|=h.lanes|h.childLanes,f|=h.subtreeFlags,f|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=f,t.childLanes=a,s}function hS(t,s,a){var f=s.pendingProps;switch(Jf(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return an(s),null;case 1:return An(s.type)&&fu(),an(s),null;case 3:return f=s.stateNode,To(),it(Fn),it(sn),dd(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(t===null||t.child===null)&&(gu(s)?s.flags|=4:t===null||t.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,zr!==null&&(Hd(zr),zr=null))),Nd(t,s),an(s),null;case 5:cd(s);var h=Ps(Da.current);if(a=s.type,t!==null&&s.stateNode!=null)D0(t,s,a,f,h),t.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(n(166));return an(s),null}if(t=Ps(ti.current),gu(s)){f=s.stateNode,a=s.type;var g=s.memoizedProps;switch(f[ei]=s,f[Ma]=g,t=(s.mode&1)!==0,a){case"dialog":rt("cancel",f),rt("close",f);break;case"iframe":case"object":case"embed":rt("load",f);break;case"video":case"audio":for(h=0;h<Ea.length;h++)rt(Ea[h],f);break;case"source":rt("error",f);break;case"img":case"image":case"link":rt("error",f),rt("load",f);break;case"details":rt("toggle",f);break;case"input":Gt(f,g),rt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!g.multiple},rt("invalid",f);break;case"textarea":jr(f,g),rt("invalid",f)}qr(a,g),h=null;for(var _ in g)if(g.hasOwnProperty(_)){var T=g[_];_==="children"?typeof T=="string"?f.textContent!==T&&(g.suppressHydrationWarning!==!0&&lu(f.textContent,T,t),h=["children",T]):typeof T=="number"&&f.textContent!==""+T&&(g.suppressHydrationWarning!==!0&&lu(f.textContent,T,t),h=["children",""+T]):o.hasOwnProperty(_)&&T!=null&&_==="onScroll"&&rt("scroll",f)}switch(a){case"input":wt(f),nn(f,g,!0);break;case"textarea":wt(f),_t(f);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(f.onclick=uu)}f=h,s.updateQueue=f,f!==null&&(s.flags|=4)}else{_=h.nodeType===9?h:h.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Nr(a)),t==="http://www.w3.org/1999/xhtml"?a==="script"?(t=_.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof f.is=="string"?t=_.createElement(a,{is:f.is}):(t=_.createElement(a),a==="select"&&(_=t,f.multiple?_.multiple=!0:f.size&&(_.size=f.size))):t=_.createElementNS(t,a),t[ei]=s,t[Ma]=f,A0(t,s,!1,!1),s.stateNode=t;e:{switch(_=hr(a,f),a){case"dialog":rt("cancel",t),rt("close",t),h=f;break;case"iframe":case"object":case"embed":rt("load",t),h=f;break;case"video":case"audio":for(h=0;h<Ea.length;h++)rt(Ea[h],t);h=f;break;case"source":rt("error",t),h=f;break;case"img":case"image":case"link":rt("error",t),rt("load",t),h=f;break;case"details":rt("toggle",t),h=f;break;case"input":Gt(t,f),h=et(t,f),rt("invalid",t);break;case"option":h=f;break;case"select":t._wrapperState={wasMultiple:!!f.multiple},h=E({},f,{value:void 0}),rt("invalid",t);break;case"textarea":jr(t,f),h=Kn(t,f),rt("invalid",t);break;default:h=f}qr(a,h),T=h;for(g in T)if(T.hasOwnProperty(g)){var N=T[g];g==="style"?dr(t,N):g==="dangerouslySetInnerHTML"?(N=N?N.__html:void 0,N!=null&&pn(t,N)):g==="children"?typeof N=="string"?(a!=="textarea"||N!=="")&&mn(t,N):typeof N=="number"&&mn(t,""+N):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?N!=null&&g==="onScroll"&&rt("scroll",t):N!=null&&j(t,g,N,_))}switch(a){case"input":wt(t),nn(t,f,!1);break;case"textarea":wt(t),_t(t);break;case"option":f.value!=null&&t.setAttribute("value",""+Ce(f.value));break;case"select":t.multiple=!!f.multiple,g=f.value,g!=null?$e(t,!!f.multiple,g,!1):f.defaultValue!=null&&$e(t,!!f.multiple,f.defaultValue,!0);break;default:typeof h.onClick=="function"&&(t.onclick=uu)}switch(a){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return an(s),null;case 6:if(t&&s.stateNode!=null)R0(t,s,t.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(n(166));if(a=Ps(Da.current),Ps(ti.current),gu(s)){if(f=s.stateNode,a=s.memoizedProps,f[ei]=s,(g=f.nodeValue!==a)&&(t=Zn,t!==null))switch(t.tag){case 3:lu(f.nodeValue,a,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&lu(f.nodeValue,a,(t.mode&1)!==0)}g&&(s.flags|=4)}else f=(a.nodeType===9?a:a.ownerDocument).createTextNode(f),f[ei]=s,s.stateNode=f}return an(s),null;case 13:if(it(ut),f=s.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ot&&Jn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Og(),_o(),s.flags|=98560,g=!1;else if(g=gu(s),f!==null&&f.dehydrated!==null){if(t===null){if(!g)throw Error(n(318));if(g=s.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(n(317));g[ei]=s}else _o(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;an(s),g=!1}else zr!==null&&(Hd(zr),zr=null),g=!0;if(!g)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(f=f!==null,f!==(t!==null&&t.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(t===null||(ut.current&1)!==0?Dt===0&&(Dt=3):$d())),s.updateQueue!==null&&(s.flags|=4),an(s),null);case 4:return To(),Nd(t,s),t===null&&Ca(s.stateNode.containerInfo),an(s),null;case 10:return sd(s.type._context),an(s),null;case 17:return An(s.type)&&fu(),an(s),null;case 19:if(it(ut),g=s.memoizedState,g===null)return an(s),null;if(f=(s.flags&128)!==0,_=g.rendering,_===null)if(f)Ia(g,!1);else{if(Dt!==0||t!==null&&(t.flags&128)!==0)for(t=s.child;t!==null;){if(_=Su(t),_!==null){for(s.flags|=128,Ia(g,!1),f=_.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=a,a=s.child;a!==null;)g=a,t=f,g.flags&=14680066,_=g.alternate,_===null?(g.childLanes=0,g.lanes=t,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=_.childLanes,g.lanes=_.lanes,g.child=_.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=_.memoizedProps,g.memoizedState=_.memoizedState,g.updateQueue=_.updateQueue,g.type=_.type,t=_.dependencies,g.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),a=a.sibling;return Je(ut,ut.current&1|2),s.child}t=t.sibling}g.tail!==null&&Le()>Mo&&(s.flags|=128,f=!0,Ia(g,!1),s.lanes=4194304)}else{if(!f)if(t=Su(_),t!==null){if(s.flags|=128,f=!0,a=t.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),Ia(g,!0),g.tail===null&&g.tailMode==="hidden"&&!_.alternate&&!ot)return an(s),null}else 2*Le()-g.renderingStartTime>Mo&&a!==1073741824&&(s.flags|=128,f=!0,Ia(g,!1),s.lanes=4194304);g.isBackwards?(_.sibling=s.child,s.child=_):(a=g.last,a!==null?a.sibling=_:s.child=_,g.last=_)}return g.tail!==null?(s=g.tail,g.rendering=s,g.tail=s.sibling,g.renderingStartTime=Le(),s.sibling=null,a=ut.current,Je(ut,f?a&1|2:a&1),s):(an(s),null);case 22:case 23:return Ud(),f=s.memoizedState!==null,t!==null&&t.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(er&1073741824)!==0&&(an(s),s.subtreeFlags&6&&(s.flags|=8192)):an(s),null;case 24:return null;case 25:return null}throw Error(n(156,s.tag))}function pS(t,s){switch(Jf(s),s.tag){case 1:return An(s.type)&&fu(),t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 3:return To(),it(Fn),it(sn),dd(),t=s.flags,(t&65536)!==0&&(t&128)===0?(s.flags=t&-65537|128,s):null;case 5:return cd(s),null;case 13:if(it(ut),t=s.memoizedState,t!==null&&t.dehydrated!==null){if(s.alternate===null)throw Error(n(340));_o()}return t=s.flags,t&65536?(s.flags=t&-65537|128,s):null;case 19:return it(ut),null;case 4:return To(),null;case 10:return sd(s.type._context),null;case 22:case 23:return Ud(),null;case 24:return null;default:return null}}var Nu=!1,ln=!1,mS=typeof WeakSet=="function"?WeakSet:Set,ie=null;function Co(t,s){var a=t.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(f){gt(t,s,f)}else a.current=null}function Fd(t,s,a){try{a()}catch(f){gt(t,s,f)}}var L0=!1;function gS(t,s){if(Uf=Ql,t=pg(),Lf(t)){if("selectionStart"in t)var a={start:t.selectionStart,end:t.selectionEnd};else e:{a=(a=t.ownerDocument)&&a.defaultView||window;var f=a.getSelection&&a.getSelection();if(f&&f.rangeCount!==0){a=f.anchorNode;var h=f.anchorOffset,g=f.focusNode;f=f.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var _=0,T=-1,N=-1,B=0,K=0,q=t,X=null;t:for(;;){for(var re;q!==a||h!==0&&q.nodeType!==3||(T=_+h),q!==g||f!==0&&q.nodeType!==3||(N=_+f),q.nodeType===3&&(_+=q.nodeValue.length),(re=q.firstChild)!==null;)X=q,q=re;for(;;){if(q===t)break t;if(X===a&&++B===h&&(T=_),X===g&&++K===f&&(N=_),(re=q.nextSibling)!==null)break;q=X,X=q.parentNode}q=re}a=T===-1||N===-1?null:{start:T,end:N}}else a=null}a=a||{start:0,end:0}}else a=null;for($f={focusedElem:t,selectionRange:a},Ql=!1,ie=s;ie!==null;)if(s=ie,t=s.child,(s.subtreeFlags&1028)!==0&&t!==null)t.return=s,ie=t;else for(;ie!==null;){s=ie;try{var ae=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(ae!==null){var ue=ae.memoizedProps,kt=ae.memoizedState,L=s.stateNode,A=L.getSnapshotBeforeUpdate(s.elementType===s.type?ue:Or(s.type,ue),kt);L.__reactInternalSnapshotBeforeUpdate=A}break;case 3:var V=s.stateNode.containerInfo;V.nodeType===1?V.textContent="":V.nodeType===9&&V.documentElement&&V.removeChild(V.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(n(163))}}catch(Z){gt(s,s.return,Z)}if(t=s.sibling,t!==null){t.return=s.return,ie=t;break}ie=s.return}return ae=L0,L0=!1,ae}function Va(t,s,a){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var h=f=f.next;do{if((h.tag&t)===t){var g=h.destroy;h.destroy=void 0,g!==void 0&&Fd(s,a,g)}h=h.next}while(h!==f)}}function Fu(t,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&t)===t){var f=a.create;a.destroy=f()}a=a.next}while(a!==s)}}function Ad(t){var s=t.ref;if(s!==null){var a=t.stateNode;switch(t.tag){case 5:t=a;break;default:t=a}typeof s=="function"?s(t):s.current=t}}function z0(t){var s=t.alternate;s!==null&&(t.alternate=null,z0(s)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(s=t.stateNode,s!==null&&(delete s[ei],delete s[Ma],delete s[Gf],delete s[Z2],delete s[J2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function O0(t){return t.tag===5||t.tag===3||t.tag===4}function I0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||O0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dd(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(t,s):a.insertBefore(t,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(t,a)):(s=a,s.appendChild(t)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=uu));else if(f!==4&&(t=t.child,t!==null))for(Dd(t,s,a),t=t.sibling;t!==null;)Dd(t,s,a),t=t.sibling}function Rd(t,s,a){var f=t.tag;if(f===5||f===6)t=t.stateNode,s?a.insertBefore(t,s):a.appendChild(t);else if(f!==4&&(t=t.child,t!==null))for(Rd(t,s,a),t=t.sibling;t!==null;)Rd(t,s,a),t=t.sibling}var qt=null,Ir=!1;function Xi(t,s,a){for(a=a.child;a!==null;)V0(t,s,a),a=a.sibling}function V0(t,s,a){if(yn&&typeof yn.onCommitFiberUnmount=="function")try{yn.onCommitFiberUnmount(Zr,a)}catch{}switch(a.tag){case 5:ln||Co(a,s);case 6:var f=qt,h=Ir;qt=null,Xi(t,s,a),qt=f,Ir=h,qt!==null&&(Ir?(t=qt,a=a.stateNode,t.nodeType===8?t.parentNode.removeChild(a):t.removeChild(a)):qt.removeChild(a.stateNode));break;case 18:qt!==null&&(Ir?(t=qt,a=a.stateNode,t.nodeType===8?Kf(t.parentNode,a):t.nodeType===1&&Kf(t,a),xa(t)):Kf(qt,a.stateNode));break;case 4:f=qt,h=Ir,qt=a.stateNode.containerInfo,Ir=!0,Xi(t,s,a),qt=f,Ir=h;break;case 0:case 11:case 14:case 15:if(!ln&&(f=a.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){h=f=f.next;do{var g=h,_=g.destroy;g=g.tag,_!==void 0&&((g&2)!==0||(g&4)!==0)&&Fd(a,s,_),h=h.next}while(h!==f)}Xi(t,s,a);break;case 1:if(!ln&&(Co(a,s),f=a.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=a.memoizedProps,f.state=a.memoizedState,f.componentWillUnmount()}catch(T){gt(a,s,T)}Xi(t,s,a);break;case 21:Xi(t,s,a);break;case 22:a.mode&1?(ln=(f=ln)||a.memoizedState!==null,Xi(t,s,a),ln=f):Xi(t,s,a);break;default:Xi(t,s,a)}}function B0(t){var s=t.updateQueue;if(s!==null){t.updateQueue=null;var a=t.stateNode;a===null&&(a=t.stateNode=new mS),s.forEach(function(f){var h=TS.bind(null,t,f);a.has(f)||(a.add(f),f.then(h,h))})}}function Vr(t,s){var a=s.deletions;if(a!==null)for(var f=0;f<a.length;f++){var h=a[f];try{var g=t,_=s,T=_;e:for(;T!==null;){switch(T.tag){case 5:qt=T.stateNode,Ir=!1;break e;case 3:qt=T.stateNode.containerInfo,Ir=!0;break e;case 4:qt=T.stateNode.containerInfo,Ir=!0;break e}T=T.return}if(qt===null)throw Error(n(160));V0(g,_,h),qt=null,Ir=!1;var N=h.alternate;N!==null&&(N.return=null),h.return=null}catch(B){gt(h,s,B)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)H0(s,t),s=s.sibling}function H0(t,s){var a=t.alternate,f=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Vr(s,t),ri(t),f&4){try{Va(3,t,t.return),Fu(3,t)}catch(ue){gt(t,t.return,ue)}try{Va(5,t,t.return)}catch(ue){gt(t,t.return,ue)}}break;case 1:Vr(s,t),ri(t),f&512&&a!==null&&Co(a,a.return);break;case 5:if(Vr(s,t),ri(t),f&512&&a!==null&&Co(a,a.return),t.flags&32){var h=t.stateNode;try{mn(h,"")}catch(ue){gt(t,t.return,ue)}}if(f&4&&(h=t.stateNode,h!=null)){var g=t.memoizedProps,_=a!==null?a.memoizedProps:g,T=t.type,N=t.updateQueue;if(t.updateQueue=null,N!==null)try{T==="input"&&g.type==="radio"&&g.name!=null&&tn(h,g),hr(T,_);var B=hr(T,g);for(_=0;_<N.length;_+=2){var K=N[_],q=N[_+1];K==="style"?dr(h,q):K==="dangerouslySetInnerHTML"?pn(h,q):K==="children"?mn(h,q):j(h,K,q,B)}switch(T){case"input":W(h,g);break;case"textarea":Gr(h,g);break;case"select":var X=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!g.multiple;var re=g.value;re!=null?$e(h,!!g.multiple,re,!1):X!==!!g.multiple&&(g.defaultValue!=null?$e(h,!!g.multiple,g.defaultValue,!0):$e(h,!!g.multiple,g.multiple?[]:"",!1))}h[Ma]=g}catch(ue){gt(t,t.return,ue)}}break;case 6:if(Vr(s,t),ri(t),f&4){if(t.stateNode===null)throw Error(n(162));h=t.stateNode,g=t.memoizedProps;try{h.nodeValue=g}catch(ue){gt(t,t.return,ue)}}break;case 3:if(Vr(s,t),ri(t),f&4&&a!==null&&a.memoizedState.isDehydrated)try{xa(s.containerInfo)}catch(ue){gt(t,t.return,ue)}break;case 4:Vr(s,t),ri(t);break;case 13:Vr(s,t),ri(t),h=t.child,h.flags&8192&&(g=h.memoizedState!==null,h.stateNode.isHidden=g,!g||h.alternate!==null&&h.alternate.memoizedState!==null||(Od=Le())),f&4&&B0(t);break;case 22:if(K=a!==null&&a.memoizedState!==null,t.mode&1?(ln=(B=ln)||K,Vr(s,t),ln=B):Vr(s,t),ri(t),f&8192){if(B=t.memoizedState!==null,(t.stateNode.isHidden=B)&&!K&&(t.mode&1)!==0)for(ie=t,K=t.child;K!==null;){for(q=ie=K;ie!==null;){switch(X=ie,re=X.child,X.tag){case 0:case 11:case 14:case 15:Va(4,X,X.return);break;case 1:Co(X,X.return);var ae=X.stateNode;if(typeof ae.componentWillUnmount=="function"){f=X,a=X.return;try{s=f,ae.props=s.memoizedProps,ae.state=s.memoizedState,ae.componentWillUnmount()}catch(ue){gt(f,a,ue)}}break;case 5:Co(X,X.return);break;case 22:if(X.memoizedState!==null){$0(q);continue}}re!==null?(re.return=X,ie=re):$0(q)}K=K.sibling}e:for(K=null,q=t;;){if(q.tag===5){if(K===null){K=q;try{h=q.stateNode,B?(g=h.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(T=q.stateNode,N=q.memoizedProps.style,_=N!=null&&N.hasOwnProperty("display")?N.display:null,T.style.display=ws("display",_))}catch(ue){gt(t,t.return,ue)}}}else if(q.tag===6){if(K===null)try{q.stateNode.nodeValue=B?"":q.memoizedProps}catch(ue){gt(t,t.return,ue)}}else if((q.tag!==22&&q.tag!==23||q.memoizedState===null||q===t)&&q.child!==null){q.child.return=q,q=q.child;continue}if(q===t)break e;for(;q.sibling===null;){if(q.return===null||q.return===t)break e;K===q&&(K=null),q=q.return}K===q&&(K=null),q.sibling.return=q.return,q=q.sibling}}break;case 19:Vr(s,t),ri(t),f&4&&B0(t);break;case 21:break;default:Vr(s,t),ri(t)}}function ri(t){var s=t.flags;if(s&2){try{e:{for(var a=t.return;a!==null;){if(O0(a)){var f=a;break e}a=a.return}throw Error(n(160))}switch(f.tag){case 5:var h=f.stateNode;f.flags&32&&(mn(h,""),f.flags&=-33);var g=I0(t);Rd(t,g,h);break;case 3:case 4:var _=f.stateNode.containerInfo,T=I0(t);Dd(t,T,_);break;default:throw Error(n(161))}}catch(N){gt(t,t.return,N)}t.flags&=-3}s&4096&&(t.flags&=-4097)}function yS(t,s,a){ie=t,W0(t)}function W0(t,s,a){for(var f=(t.mode&1)!==0;ie!==null;){var h=ie,g=h.child;if(h.tag===22&&f){var _=h.memoizedState!==null||Nu;if(!_){var T=h.alternate,N=T!==null&&T.memoizedState!==null||ln;T=Nu;var B=ln;if(Nu=_,(ln=N)&&!B)for(ie=h;ie!==null;)_=ie,N=_.child,_.tag===22&&_.memoizedState!==null?Y0(h):N!==null?(N.return=_,ie=N):Y0(h);for(;g!==null;)ie=g,W0(g),g=g.sibling;ie=h,Nu=T,ln=B}U0(t)}else(h.subtreeFlags&8772)!==0&&g!==null?(g.return=h,ie=g):U0(t)}}function U0(t){for(;ie!==null;){var s=ie;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:ln||Fu(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!ln)if(a===null)f.componentDidMount();else{var h=s.elementType===s.type?a.memoizedProps:Or(s.type,a.memoizedProps);f.componentDidUpdate(h,a.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var g=s.updateQueue;g!==null&&$g(s,g,f);break;case 3:var _=s.updateQueue;if(_!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}$g(s,_,a)}break;case 5:var T=s.stateNode;if(a===null&&s.flags&4){a=T;var N=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":N.autoFocus&&a.focus();break;case"img":N.src&&(a.src=N.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var B=s.alternate;if(B!==null){var K=B.memoizedState;if(K!==null){var q=K.dehydrated;q!==null&&xa(q)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(n(163))}ln||s.flags&512&&Ad(s)}catch(X){gt(s,s.return,X)}}if(s===t){ie=null;break}if(a=s.sibling,a!==null){a.return=s.return,ie=a;break}ie=s.return}}function $0(t){for(;ie!==null;){var s=ie;if(s===t){ie=null;break}var a=s.sibling;if(a!==null){a.return=s.return,ie=a;break}ie=s.return}}function Y0(t){for(;ie!==null;){var s=ie;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Fu(4,s)}catch(N){gt(s,a,N)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var h=s.return;try{f.componentDidMount()}catch(N){gt(s,h,N)}}var g=s.return;try{Ad(s)}catch(N){gt(s,g,N)}break;case 5:var _=s.return;try{Ad(s)}catch(N){gt(s,_,N)}}}catch(N){gt(s,s.return,N)}if(s===t){ie=null;break}var T=s.sibling;if(T!==null){T.return=s.return,ie=T;break}ie=s.return}}var xS=Math.ceil,Au=P.ReactCurrentDispatcher,Ld=P.ReactCurrentOwner,vr=P.ReactCurrentBatchConfig,Be=0,Wt=null,Pt=null,Qt=0,er=0,Po=Hi(0),Dt=0,Ba=null,js=0,Du=0,zd=0,Ha=null,Rn=null,Od=0,Mo=1/0,ki=null,Ru=!1,Id=null,Ki=null,Lu=!1,Gi=null,zu=0,Wa=0,Vd=null,Ou=-1,Iu=0;function vn(){return(Be&6)!==0?Le():Ou!==-1?Ou:Ou=Le()}function qi(t){return(t.mode&1)===0?1:(Be&2)!==0&&Qt!==0?Qt&-Qt:tS.transition!==null?(Iu===0&&(Iu=Im()),Iu):(t=Ye,t!==0||(t=window.event,t=t===void 0?16:Km(t.type)),t)}function Br(t,s,a,f){if(50<Wa)throw Wa=0,Vd=null,Error(n(185));ha(t,a,f),((Be&2)===0||t!==Wt)&&(t===Wt&&((Be&2)===0&&(Du|=a),Dt===4&&Qi(t,Qt)),Ln(t,f),a===1&&Be===0&&(s.mode&1)===0&&(Mo=Le()+500,hu&&Ui()))}function Ln(t,s){var a=t.callbackNode;t2(t,s);var f=Kl(t,t===Wt?Qt:0);if(f===0)a!==null&&Ft(a),t.callbackNode=null,t.callbackPriority=0;else if(s=f&-f,t.callbackPriority!==s){if(a!=null&&Ft(a),s===1)t.tag===0?eS(K0.bind(null,t)):Ag(K0.bind(null,t)),q2(function(){(Be&6)===0&&Ui()}),a=null;else{switch(Vm(f)){case 1:a=Nn;break;case 4:a=ao;break;case 16:a=_s;break;case 536870912:a=qn;break;default:a=_s}a=ny(a,X0.bind(null,t))}t.callbackPriority=s,t.callbackNode=a}}function X0(t,s){if(Ou=-1,Iu=0,(Be&6)!==0)throw Error(n(327));var a=t.callbackNode;if(jo()&&t.callbackNode!==a)return null;var f=Kl(t,t===Wt?Qt:0);if(f===0)return null;if((f&30)!==0||(f&t.expiredLanes)!==0||s)s=Vu(t,f);else{s=f;var h=Be;Be|=2;var g=q0();(Wt!==t||Qt!==s)&&(ki=null,Mo=Le()+500,Fs(t,s));do try{_S();break}catch(T){G0(t,T)}while(!0);id(),Au.current=g,Be=h,Pt!==null?s=0:(Wt=null,Qt=0,s=Dt)}if(s!==0){if(s===2&&(h=wf(t),h!==0&&(f=h,s=Bd(t,h))),s===1)throw a=Ba,Fs(t,0),Qi(t,f),Ln(t,Le()),a;if(s===6)Qi(t,f);else{if(h=t.current.alternate,(f&30)===0&&!vS(h)&&(s=Vu(t,f),s===2&&(g=wf(t),g!==0&&(f=g,s=Bd(t,g))),s===1))throw a=Ba,Fs(t,0),Qi(t,f),Ln(t,Le()),a;switch(t.finishedWork=h,t.finishedLanes=f,s){case 0:case 1:throw Error(n(345));case 2:As(t,Rn,ki);break;case 3:if(Qi(t,f),(f&130023424)===f&&(s=Od+500-Le(),10<s)){if(Kl(t,0)!==0)break;if(h=t.suspendedLanes,(h&f)!==f){vn(),t.pingedLanes|=t.suspendedLanes&h;break}t.timeoutHandle=Xf(As.bind(null,t,Rn,ki),s);break}As(t,Rn,ki);break;case 4:if(Qi(t,f),(f&4194240)===f)break;for(s=t.eventTimes,h=-1;0<f;){var _=31-Rr(f);g=1<<_,_=s[_],_>h&&(h=_),f&=~g}if(f=h,f=Le()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*xS(f/1960))-f,10<f){t.timeoutHandle=Xf(As.bind(null,t,Rn,ki),f);break}As(t,Rn,ki);break;case 5:As(t,Rn,ki);break;default:throw Error(n(329))}}}return Ln(t,Le()),t.callbackNode===a?X0.bind(null,t):null}function Bd(t,s){var a=Ha;return t.current.memoizedState.isDehydrated&&(Fs(t,s).flags|=256),t=Vu(t,s),t!==2&&(s=Rn,Rn=a,s!==null&&Hd(s)),t}function Hd(t){Rn===null?Rn=t:Rn.push.apply(Rn,t)}function vS(t){for(var s=t;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var f=0;f<a.length;f++){var h=a[f],g=h.getSnapshot;h=h.value;try{if(!Lr(g(),h))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Qi(t,s){for(s&=~zd,s&=~Du,t.suspendedLanes|=s,t.pingedLanes&=~s,t=t.expirationTimes;0<s;){var a=31-Rr(s),f=1<<a;t[a]=-1,s&=~f}}function K0(t){if((Be&6)!==0)throw Error(n(327));jo();var s=Kl(t,0);if((s&1)===0)return Ln(t,Le()),null;var a=Vu(t,s);if(t.tag!==0&&a===2){var f=wf(t);f!==0&&(s=f,a=Bd(t,f))}if(a===1)throw a=Ba,Fs(t,0),Qi(t,s),Ln(t,Le()),a;if(a===6)throw Error(n(345));return t.finishedWork=t.current.alternate,t.finishedLanes=s,As(t,Rn,ki),Ln(t,Le()),null}function Wd(t,s){var a=Be;Be|=1;try{return t(s)}finally{Be=a,Be===0&&(Mo=Le()+500,hu&&Ui())}}function Ns(t){Gi!==null&&Gi.tag===0&&(Be&6)===0&&jo();var s=Be;Be|=1;var a=vr.transition,f=Ye;try{if(vr.transition=null,Ye=1,t)return t()}finally{Ye=f,vr.transition=a,Be=s,(Be&6)===0&&Ui()}}function Ud(){er=Po.current,it(Po)}function Fs(t,s){t.finishedWork=null,t.finishedLanes=0;var a=t.timeoutHandle;if(a!==-1&&(t.timeoutHandle=-1,G2(a)),Pt!==null)for(a=Pt.return;a!==null;){var f=a;switch(Jf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&fu();break;case 3:To(),it(Fn),it(sn),dd();break;case 5:cd(f);break;case 4:To();break;case 13:it(ut);break;case 19:it(ut);break;case 10:sd(f.type._context);break;case 22:case 23:Ud()}a=a.return}if(Wt=t,Pt=t=Zi(t.current,null),Qt=er=s,Dt=0,Ba=null,zd=Du=js=0,Rn=Ha=null,Cs!==null){for(s=0;s<Cs.length;s++)if(a=Cs[s],f=a.interleaved,f!==null){a.interleaved=null;var h=f.next,g=a.pending;if(g!==null){var _=g.next;g.next=h,f.next=_}a.pending=f}Cs=null}return t}function G0(t,s){do{var a=Pt;try{if(id(),ku.current=Cu,bu){for(var f=ct.memoizedState;f!==null;){var h=f.queue;h!==null&&(h.pending=null),f=f.next}bu=!1}if(Ms=0,Ht=At=ct=null,Ra=!1,La=0,Ld.current=null,a===null||a.return===null){Dt=1,Ba=s,Pt=null;break}e:{var g=t,_=a.return,T=a,N=s;if(s=Qt,T.flags|=32768,N!==null&&typeof N=="object"&&typeof N.then=="function"){var B=N,K=T,q=K.tag;if((K.mode&1)===0&&(q===0||q===11||q===15)){var X=K.alternate;X?(K.updateQueue=X.updateQueue,K.memoizedState=X.memoizedState,K.lanes=X.lanes):(K.updateQueue=null,K.memoizedState=null)}var re=w0(_);if(re!==null){re.flags&=-257,_0(re,_,T,g,s),re.mode&1&&v0(g,B,s),s=re,N=B;var ae=s.updateQueue;if(ae===null){var ue=new Set;ue.add(N),s.updateQueue=ue}else ae.add(N);break e}else{if((s&1)===0){v0(g,B,s),$d();break e}N=Error(n(426))}}else if(ot&&T.mode&1){var kt=w0(_);if(kt!==null){(kt.flags&65536)===0&&(kt.flags|=256),_0(kt,_,T,g,s),nd(Eo(N,T));break e}}g=N=Eo(N,T),Dt!==4&&(Dt=2),Ha===null?Ha=[g]:Ha.push(g),g=_;do{switch(g.tag){case 3:g.flags|=65536,s&=-s,g.lanes|=s;var L=y0(g,N,s);Ug(g,L);break e;case 1:T=N;var A=g.type,V=g.stateNode;if((g.flags&128)===0&&(typeof A.getDerivedStateFromError=="function"||V!==null&&typeof V.componentDidCatch=="function"&&(Ki===null||!Ki.has(V)))){g.flags|=65536,s&=-s,g.lanes|=s;var Z=x0(g,T,s);Ug(g,Z);break e}}g=g.return}while(g!==null)}Z0(a)}catch(de){s=de,Pt===a&&a!==null&&(Pt=a=a.return);continue}break}while(!0)}function q0(){var t=Au.current;return Au.current=Cu,t===null?Cu:t}function $d(){(Dt===0||Dt===3||Dt===2)&&(Dt=4),Wt===null||(js&268435455)===0&&(Du&268435455)===0||Qi(Wt,Qt)}function Vu(t,s){var a=Be;Be|=2;var f=q0();(Wt!==t||Qt!==s)&&(ki=null,Fs(t,s));do try{wS();break}catch(h){G0(t,h)}while(!0);if(id(),Be=a,Au.current=f,Pt!==null)throw Error(n(261));return Wt=null,Qt=0,Dt}function wS(){for(;Pt!==null;)Q0(Pt)}function _S(){for(;Pt!==null&&!mi();)Q0(Pt)}function Q0(t){var s=ty(t.alternate,t,er);t.memoizedProps=t.pendingProps,s===null?Z0(t):Pt=s,Ld.current=null}function Z0(t){var s=t;do{var a=s.alternate;if(t=s.return,(s.flags&32768)===0){if(a=hS(a,s,er),a!==null){Pt=a;return}}else{if(a=pS(a,s),a!==null){a.flags&=32767,Pt=a;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Dt=6,Pt=null;return}}if(s=s.sibling,s!==null){Pt=s;return}Pt=s=t}while(s!==null);Dt===0&&(Dt=5)}function As(t,s,a){var f=Ye,h=vr.transition;try{vr.transition=null,Ye=1,SS(t,s,a,f)}finally{vr.transition=h,Ye=f}return null}function SS(t,s,a,f){do jo();while(Gi!==null);if((Be&6)!==0)throw Error(n(327));a=t.finishedWork;var h=t.finishedLanes;if(a===null)return null;if(t.finishedWork=null,t.finishedLanes=0,a===t.current)throw Error(n(177));t.callbackNode=null,t.callbackPriority=0;var g=a.lanes|a.childLanes;if(n2(t,g),t===Wt&&(Pt=Wt=null,Qt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Lu||(Lu=!0,ny(_s,function(){return jo(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=vr.transition,vr.transition=null;var _=Ye;Ye=1;var T=Be;Be|=4,Ld.current=null,gS(t,a),H0(a,t),H2($f),Ql=!!Uf,$f=Uf=null,t.current=a,yS(a),oo(),Be=T,Ye=_,vr.transition=g}else t.current=a;if(Lu&&(Lu=!1,Gi=t,zu=h),g=t.pendingLanes,g===0&&(Ki=null),Jr(a.stateNode),Ln(t,Le()),s!==null)for(f=t.onRecoverableError,a=0;a<s.length;a++)h=s[a],f(h.value,{componentStack:h.stack,digest:h.digest});if(Ru)throw Ru=!1,t=Id,Id=null,t;return(zu&1)!==0&&t.tag!==0&&jo(),g=t.pendingLanes,(g&1)!==0?t===Vd?Wa++:(Wa=0,Vd=t):Wa=0,Ui(),null}function jo(){if(Gi!==null){var t=Vm(zu),s=vr.transition,a=Ye;try{if(vr.transition=null,Ye=16>t?16:t,Gi===null)var f=!1;else{if(t=Gi,Gi=null,zu=0,(Be&6)!==0)throw Error(n(331));var h=Be;for(Be|=4,ie=t.current;ie!==null;){var g=ie,_=g.child;if((ie.flags&16)!==0){var T=g.deletions;if(T!==null){for(var N=0;N<T.length;N++){var B=T[N];for(ie=B;ie!==null;){var K=ie;switch(K.tag){case 0:case 11:case 15:Va(8,K,g)}var q=K.child;if(q!==null)q.return=K,ie=q;else for(;ie!==null;){K=ie;var X=K.sibling,re=K.return;if(z0(K),K===B){ie=null;break}if(X!==null){X.return=re,ie=X;break}ie=re}}}var ae=g.alternate;if(ae!==null){var ue=ae.child;if(ue!==null){ae.child=null;do{var kt=ue.sibling;ue.sibling=null,ue=kt}while(ue!==null)}}ie=g}}if((g.subtreeFlags&2064)!==0&&_!==null)_.return=g,ie=_;else e:for(;ie!==null;){if(g=ie,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:Va(9,g,g.return)}var L=g.sibling;if(L!==null){L.return=g.return,ie=L;break e}ie=g.return}}var A=t.current;for(ie=A;ie!==null;){_=ie;var V=_.child;if((_.subtreeFlags&2064)!==0&&V!==null)V.return=_,ie=V;else e:for(_=A;ie!==null;){if(T=ie,(T.flags&2048)!==0)try{switch(T.tag){case 0:case 11:case 15:Fu(9,T)}}catch(de){gt(T,T.return,de)}if(T===_){ie=null;break e}var Z=T.sibling;if(Z!==null){Z.return=T.return,ie=Z;break e}ie=T.return}}if(Be=h,Ui(),yn&&typeof yn.onPostCommitFiberRoot=="function")try{yn.onPostCommitFiberRoot(Zr,t)}catch{}f=!0}return f}finally{Ye=a,vr.transition=s}}return!1}function J0(t,s,a){s=Eo(a,s),s=y0(t,s,1),t=Yi(t,s,1),s=vn(),t!==null&&(ha(t,1,s),Ln(t,s))}function gt(t,s,a){if(t.tag===3)J0(t,t,a);else for(;s!==null;){if(s.tag===3){J0(s,t,a);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Ki===null||!Ki.has(f))){t=Eo(a,t),t=x0(s,t,1),s=Yi(s,t,1),t=vn(),s!==null&&(ha(s,1,t),Ln(s,t));break}}s=s.return}}function kS(t,s,a){var f=t.pingCache;f!==null&&f.delete(s),s=vn(),t.pingedLanes|=t.suspendedLanes&a,Wt===t&&(Qt&a)===a&&(Dt===4||Dt===3&&(Qt&130023424)===Qt&&500>Le()-Od?Fs(t,0):zd|=a),Ln(t,s)}function ey(t,s){s===0&&((t.mode&1)===0?s=1:(s=Xl,Xl<<=1,(Xl&130023424)===0&&(Xl=4194304)));var a=vn();t=wi(t,s),t!==null&&(ha(t,s,a),Ln(t,a))}function bS(t){var s=t.memoizedState,a=0;s!==null&&(a=s.retryLane),ey(t,a)}function TS(t,s){var a=0;switch(t.tag){case 13:var f=t.stateNode,h=t.memoizedState;h!==null&&(a=h.retryLane);break;case 19:f=t.stateNode;break;default:throw Error(n(314))}f!==null&&f.delete(s),ey(t,a)}var ty;ty=function(t,s,a){if(t!==null)if(t.memoizedProps!==s.pendingProps||Fn.current)Dn=!0;else{if((t.lanes&a)===0&&(s.flags&128)===0)return Dn=!1,dS(t,s,a);Dn=(t.flags&131072)!==0}else Dn=!1,ot&&(s.flags&1048576)!==0&&Dg(s,mu,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;ju(t,s),t=s.pendingProps;var h=xo(s,sn.current);bo(s,a),h=md(null,s,f,t,h,a);var g=gd();return s.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,An(f)?(g=!0,du(s)):g=!1,s.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,ld(s),h.updater=Pu,s.stateNode=h,h._reactInternals=s,Sd(s,f,t,a),s=Ed(null,s,f,!0,g,a)):(s.tag=0,ot&&g&&Zf(s),xn(null,s,h,a),s=s.child),s;case 16:f=s.elementType;e:{switch(ju(t,s),t=s.pendingProps,h=f._init,f=h(f._payload),s.type=f,h=s.tag=CS(f),t=Or(f,t),h){case 0:s=Td(null,s,f,t,a);break e;case 1:s=C0(null,s,f,t,a);break e;case 11:s=S0(null,s,f,t,a);break e;case 14:s=k0(null,s,f,Or(f.type,t),a);break e}throw Error(n(306,f,""))}return s;case 0:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),Td(t,s,f,h,a);case 1:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),C0(t,s,f,h,a);case 3:e:{if(P0(s),t===null)throw Error(n(387));f=s.pendingProps,g=s.memoizedState,h=g.element,Wg(t,s),_u(s,f,null,a);var _=s.memoizedState;if(f=_.element,g.isDehydrated)if(g={element:f,isDehydrated:!1,cache:_.cache,pendingSuspenseBoundaries:_.pendingSuspenseBoundaries,transitions:_.transitions},s.updateQueue.baseState=g,s.memoizedState=g,s.flags&256){h=Eo(Error(n(423)),s),s=M0(t,s,f,a,h);break e}else if(f!==h){h=Eo(Error(n(424)),s),s=M0(t,s,f,a,h);break e}else for(Jn=Bi(s.stateNode.containerInfo.firstChild),Zn=s,ot=!0,zr=null,a=Bg(s,null,f,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(_o(),f===h){s=Si(t,s,a);break e}xn(t,s,f,a)}s=s.child}return s;case 5:return Yg(s),t===null&&td(s),f=s.type,h=s.pendingProps,g=t!==null?t.memoizedProps:null,_=h.children,Yf(f,h)?_=null:g!==null&&Yf(f,g)&&(s.flags|=32),E0(t,s),xn(t,s,_,a),s.child;case 6:return t===null&&td(s),null;case 13:return j0(t,s,a);case 4:return ud(s,s.stateNode.containerInfo),f=s.pendingProps,t===null?s.child=So(s,null,f,a):xn(t,s,f,a),s.child;case 11:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),S0(t,s,f,h,a);case 7:return xn(t,s,s.pendingProps,a),s.child;case 8:return xn(t,s,s.pendingProps.children,a),s.child;case 12:return xn(t,s,s.pendingProps.children,a),s.child;case 10:e:{if(f=s.type._context,h=s.pendingProps,g=s.memoizedProps,_=h.value,Je(xu,f._currentValue),f._currentValue=_,g!==null)if(Lr(g.value,_)){if(g.children===h.children&&!Fn.current){s=Si(t,s,a);break e}}else for(g=s.child,g!==null&&(g.return=s);g!==null;){var T=g.dependencies;if(T!==null){_=g.child;for(var N=T.firstContext;N!==null;){if(N.context===f){if(g.tag===1){N=_i(-1,a&-a),N.tag=2;var B=g.updateQueue;if(B!==null){B=B.shared;var K=B.pending;K===null?N.next=N:(N.next=K.next,K.next=N),B.pending=N}}g.lanes|=a,N=g.alternate,N!==null&&(N.lanes|=a),od(g.return,a,s),T.lanes|=a;break}N=N.next}}else if(g.tag===10)_=g.type===s.type?null:g.child;else if(g.tag===18){if(_=g.return,_===null)throw Error(n(341));_.lanes|=a,T=_.alternate,T!==null&&(T.lanes|=a),od(_,a,s),_=g.sibling}else _=g.child;if(_!==null)_.return=g;else for(_=g;_!==null;){if(_===s){_=null;break}if(g=_.sibling,g!==null){g.return=_.return,_=g;break}_=_.return}g=_}xn(t,s,h.children,a),s=s.child}return s;case 9:return h=s.type,f=s.pendingProps.children,bo(s,a),h=yr(h),f=f(h),s.flags|=1,xn(t,s,f,a),s.child;case 14:return f=s.type,h=Or(f,s.pendingProps),h=Or(f.type,h),k0(t,s,f,h,a);case 15:return b0(t,s,s.type,s.pendingProps,a);case 17:return f=s.type,h=s.pendingProps,h=s.elementType===f?h:Or(f,h),ju(t,s),s.tag=1,An(f)?(t=!0,du(s)):t=!1,bo(s,a),m0(s,f,h),Sd(s,f,h,a),Ed(null,s,f,!0,t,a);case 19:return F0(t,s,a);case 22:return T0(t,s,a)}throw Error(n(156,s.tag))};function ny(t,s){return Ct(t,s)}function ES(t,s,a,f){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wr(t,s,a,f){return new ES(t,s,a,f)}function Yd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function CS(t){if(typeof t=="function")return Yd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Y)return 11;if(t===pe)return 14}return 2}function Zi(t,s){var a=t.alternate;return a===null?(a=wr(t.tag,s,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=s,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&14680064,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,s=t.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a}function Bu(t,s,a,f,h,g){var _=2;if(f=t,typeof t=="function")Yd(t)&&(_=1);else if(typeof t=="string")_=5;else e:switch(t){case D:return Ds(a.children,h,g,s);case I:_=8,h|=8;break;case H:return t=wr(12,a,s,h|2),t.elementType=H,t.lanes=g,t;case he:return t=wr(13,a,s,h),t.elementType=he,t.lanes=g,t;case se:return t=wr(19,a,s,h),t.elementType=se,t.lanes=g,t;case te:return Hu(a,h,g,s);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case z:_=10;break e;case J:_=9;break e;case Y:_=11;break e;case pe:_=14;break e;case ce:_=16,f=null;break e}throw Error(n(130,t==null?t:typeof t,""))}return s=wr(_,a,s,h),s.elementType=t,s.type=f,s.lanes=g,s}function Ds(t,s,a,f){return t=wr(7,t,f,s),t.lanes=a,t}function Hu(t,s,a,f){return t=wr(22,t,f,s),t.elementType=te,t.lanes=a,t.stateNode={isHidden:!1},t}function Xd(t,s,a){return t=wr(6,t,null,s),t.lanes=a,t}function Kd(t,s,a){return s=wr(4,t.children!==null?t.children:[],t.key,s),s.lanes=a,s.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},s}function PS(t,s,a,f,h){this.tag=s,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=_f(0),this.expirationTimes=_f(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_f(0),this.identifierPrefix=f,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Gd(t,s,a,f,h,g,_,T,N){return t=new PS(t,s,a,T,N),s===1?(s=1,g===!0&&(s|=8)):s=0,g=wr(3,null,null,s),t.current=g,g.stateNode=t,g.memoizedState={element:f,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ld(g),t}function MS(t,s,a){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:f==null?null:""+f,children:t,containerInfo:s,implementation:a}}function ry(t){if(!t)return Wi;t=t._reactInternals;e:{if(Ie(t)!==t||t.tag!==1)throw Error(n(170));var s=t;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(An(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(n(171))}if(t.tag===1){var a=t.type;if(An(a))return Ng(t,a,s)}return s}function iy(t,s,a,f,h,g,_,T,N){return t=Gd(a,f,!0,t,h,g,_,T,N),t.context=ry(null),a=t.current,f=vn(),h=qi(a),g=_i(f,h),g.callback=s??null,Yi(a,g,h),t.current.lanes=h,ha(t,h,f),Ln(t,f),t}function Wu(t,s,a,f){var h=s.current,g=vn(),_=qi(h);return a=ry(a),s.context===null?s.context=a:s.pendingContext=a,s=_i(g,_),s.payload={element:t},f=f===void 0?null:f,f!==null&&(s.callback=f),t=Yi(h,s,_),t!==null&&(Br(t,h,_,g),wu(t,h,_)),_}function Uu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function sy(t,s){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<s?a:s}}function qd(t,s){sy(t,s),(t=t.alternate)&&sy(t,s)}function jS(){return null}var oy=typeof reportError=="function"?reportError:function(t){console.error(t)};function Qd(t){this._internalRoot=t}$u.prototype.render=Qd.prototype.render=function(t){var s=this._internalRoot;if(s===null)throw Error(n(409));Wu(t,s,null,null)},$u.prototype.unmount=Qd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var s=t.containerInfo;Ns(function(){Wu(null,t,null,null)}),s[gi]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var s=Wm();t={blockedOn:null,target:t,priority:s};for(var a=0;a<Oi.length&&s!==0&&s<Oi[a].priority;a++);Oi.splice(a,0,t),a===0&&Ym(t)}};function Zd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Yu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function ay(){}function NS(t,s,a,f,h){if(h){if(typeof f=="function"){var g=f;f=function(){var B=Uu(_);g.call(B)}}var _=iy(s,f,t,0,null,!1,!1,"",ay);return t._reactRootContainer=_,t[gi]=_.current,Ca(t.nodeType===8?t.parentNode:t),Ns(),_}for(;h=t.lastChild;)t.removeChild(h);if(typeof f=="function"){var T=f;f=function(){var B=Uu(N);T.call(B)}}var N=Gd(t,0,!1,null,null,!1,!1,"",ay);return t._reactRootContainer=N,t[gi]=N.current,Ca(t.nodeType===8?t.parentNode:t),Ns(function(){Wu(s,N,a,f)}),N}function Xu(t,s,a,f,h){var g=a._reactRootContainer;if(g){var _=g;if(typeof h=="function"){var T=h;h=function(){var N=Uu(_);T.call(N)}}Wu(s,_,t,h)}else _=NS(a,s,t,h,f);return Uu(_)}Bm=function(t){switch(t.tag){case 3:var s=t.stateNode;if(s.current.memoizedState.isDehydrated){var a=da(s.pendingLanes);a!==0&&(Sf(s,a|1),Ln(s,Le()),(Be&6)===0&&(Mo=Le()+500,Ui()))}break;case 13:Ns(function(){var f=wi(t,1);if(f!==null){var h=vn();Br(f,t,1,h)}}),qd(t,1)}},kf=function(t){if(t.tag===13){var s=wi(t,134217728);if(s!==null){var a=vn();Br(s,t,134217728,a)}qd(t,134217728)}},Hm=function(t){if(t.tag===13){var s=qi(t),a=wi(t,s);if(a!==null){var f=vn();Br(a,t,s,f)}qd(t,s)}},Wm=function(){return Ye},Um=function(t,s){var a=Ye;try{return Ye=t,s()}finally{Ye=a}},Dr=function(t,s,a){switch(s){case"input":if(W(t,a),s=a.name,a.type==="radio"&&s!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var f=a[s];if(f!==t&&f.form===t.form){var h=cu(f);if(!h)throw Error(n(90));Ot(f),W(f,h)}}}break;case"textarea":Gr(t,a);break;case"select":s=a.value,s!=null&&$e(t,!!a.multiple,s,!1)}},pr=Wd,Di=Ns;var FS={usingClientEntryPoint:!1,Events:[ja,go,cu,Qr,pi,Wd]},Ua={findFiberByHostInstance:ks,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},AS={bundleType:Ua.bundleType,version:Ua.version,rendererPackageName:Ua.rendererPackageName,rendererConfig:Ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Gn(t),t===null?null:t.stateNode},findFiberByHostInstance:Ua.findFiberByHostInstance||jS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ku=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ku.isDisabled&&Ku.supportsFiber)try{Zr=Ku.inject(AS),yn=Ku}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=FS,zn.createPortal=function(t,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zd(s))throw Error(n(200));return MS(t,s,null,a)},zn.createRoot=function(t,s){if(!Zd(t))throw Error(n(299));var a=!1,f="",h=oy;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(h=s.onRecoverableError)),s=Gd(t,1,!1,null,null,a,!1,f,h),t[gi]=s.current,Ca(t.nodeType===8?t.parentNode:t),new Qd(s)},zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var s=t._reactInternals;if(s===void 0)throw typeof t.render=="function"?Error(n(188)):(t=Object.keys(t).join(","),Error(n(268,t)));return t=Gn(s),t=t===null?null:t.stateNode,t},zn.flushSync=function(t){return Ns(t)},zn.hydrate=function(t,s,a){if(!Yu(s))throw Error(n(200));return Xu(null,t,s,!0,a)},zn.hydrateRoot=function(t,s,a){if(!Zd(t))throw Error(n(405));var f=a!=null&&a.hydratedSources||null,h=!1,g="",_=oy;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(_=a.onRecoverableError)),s=iy(s,null,t,1,a??null,h,!1,g,_),t[gi]=s.current,Ca(t),f)for(t=0;t<f.length;t++)a=f[t],h=a._getVersion,h=h(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,h]:s.mutableSourceEagerHydrationData.push(a,h);return new $u(s)},zn.render=function(t,s,a){if(!Yu(s))throw Error(n(200));return Xu(null,t,s,!1,a)},zn.unmountComponentAtNode=function(t){if(!Yu(t))throw Error(n(40));return t._reactRootContainer?(Ns(function(){Xu(null,null,t,!1,function(){t._reactRootContainer=null,t[gi]=null})}),!0):!1},zn.unstable_batchedUpdates=Wd,zn.unstable_renderSubtreeIntoContainer=function(t,s,a,f){if(!Yu(a))throw Error(n(200));if(t==null||t._reactInternals===void 0)throw Error(n(38));return Xu(t,s,a,!1,f)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var my;function US(){if(my)return th.exports;my=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),th.exports=WS(),th.exports}var gy;function $S(){if(gy)return Gu;gy=1;var r=US();return Gu.createRoot=r.createRoot,Gu.hydrateRoot=r.hydrateRoot,Gu}var YS=$S();const Lp=G.createContext({});function ji(r){const e=G.useRef(null);return e.current===null&&(e.current=r()),e.current}const XS=typeof window<"u",Vl=XS?G.useLayoutEffect:G.useEffect,cf=G.createContext(null);function zp(r,e){r.indexOf(e)===-1&&r.push(e)}function Ic(r,e){const n=r.indexOf(e);n>-1&&r.splice(n,1)}const Kr=(r,e,n)=>n>e?e:n<r?r:n;let ff=()=>{};const hs={},Ov=r=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(r),Iv=r=>typeof r=="object"&&r!==null,Vv=r=>/^0[^.\s]+$/u.test(r);function Bv(r){let e;return()=>(e===void 0&&(e=r()),e)}const Bn=r=>r,Bl=(...r)=>r.reduce((e,n)=>i=>n(e(i))),Jo=(r,e,n)=>{const i=e-r;return i?(n-r)/i:1};class Op{constructor(){this.subscriptions=[]}add(e){return zp(this.subscriptions,e),()=>Ic(this.subscriptions,e)}notify(e,n,i){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](e,n,i);else for(let l=0;l<o;l++){const u=this.subscriptions[l];u&&u(e,n,i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const lr=r=>r*1e3,br=r=>r/1e3,Ip=(r,e)=>e?r*(1e3/e):0,Hv=(r,e,n)=>(((1-3*n+3*e)*r+(3*n-6*e))*r+3*e)*r,KS=1e-7,GS=12;function qS(r,e,n,i,o){let l,u,c=0;do u=e+(n-e)/2,l=Hv(u,i,o)-r,l>0?n=u:e=u;while(Math.abs(l)>KS&&++c<GS);return u}function Hl(r,e,n,i){if(r===e&&n===i)return Bn;const o=l=>qS(l,0,1,r,n);return l=>l===0||l===1?l:Hv(o(l),e,i)}const Wv=r=>e=>e<=.5?r(2*e)/2:(2-r(2*(1-e)))/2,Uv=r=>e=>1-r(1-e),$v=Hl(.33,1.53,.69,.99),Vp=Uv($v),Yv=Wv(Vp),Xv=r=>r>=1?1:(r*=2)<1?.5*Vp(r):.5*(2-Math.pow(2,-10*(r-1))),Bp=r=>1-Math.sin(Math.acos(r)),Kv=Uv(Bp),Gv=Wv(Bp),QS=Hl(.42,0,1,1),ZS=Hl(0,0,.58,1),qv=Hl(.42,0,.58,1),JS=r=>Array.isArray(r)&&typeof r[0]!="number",Qv=r=>Array.isArray(r)&&typeof r[0]=="number",ek={linear:Bn,easeIn:QS,easeInOut:qv,easeOut:ZS,circIn:Bp,circInOut:Gv,circOut:Kv,backIn:Vp,backInOut:Yv,backOut:$v,anticipate:Xv},tk=r=>typeof r=="string",yy=r=>{if(Qv(r)){ff(r.length===4);const[e,n,i,o]=r;return Hl(e,n,i,o)}else if(tk(r))return ek[r];return r},qu=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function nk(r){let e=new Set,n=new Set,i=!1,o=!1;const l=new WeakSet;let u={delta:0,timestamp:0,isProcessing:!1};function c(p){l.has(p)&&(d.schedule(p),r()),p(u)}const d={schedule:(p,m=!1,x=!1)=>{const w=x&&i?e:n;return m&&l.add(p),w.add(p),p},cancel:p=>{n.delete(p),l.delete(p)},process:p=>{if(u=p,i){o=!0;return}i=!0;const m=e;e=n,n=m,e.forEach(c),e.clear(),i=!1,o&&(o=!1,d.process(p))}};return d}const rk=40;function Zv(r,e){let n=!1,i=!0;const o={delta:0,timestamp:0,isProcessing:!1},l=()=>n=!0,u=qu.reduce((j,P)=>(j[P]=nk(l),j),{}),{setup:c,read:d,resolveKeyframes:p,preUpdate:m,update:x,preRender:v,render:w,postRender:k}=u,S=()=>{const j=hs.useManualTiming,P=j?o.timestamp:performance.now();n=!1,j||(o.delta=i?1e3/60:Math.max(Math.min(P-o.timestamp,rk),1)),o.timestamp=P,o.isProcessing=!0,c.process(o),d.process(o),p.process(o),m.process(o),x.process(o),v.process(o),w.process(o),k.process(o),o.isProcessing=!1,n&&e&&(i=!1,r(S))},b=()=>{n=!0,i=!0,o.isProcessing||r(S)};return{schedule:qu.reduce((j,P)=>{const R=u[P];return j[P]=(O,D=!1,I=!1)=>(n||b(),R.schedule(O,D,I)),j},{}),cancel:j=>{for(let P=0;P<qu.length;P++)u[qu[P]].cancel(j)},state:o,steps:u}}const{schedule:He,cancel:Mr,state:Xt,steps:ih}=Zv(typeof requestAnimationFrame<"u"?requestAnimationFrame:Bn,!0);let Sc;function ik(){Sc=void 0}const En={now:()=>(Sc===void 0&&En.set(Xt.isProcessing||hs.useManualTiming?Xt.timestamp:performance.now()),Sc),set:r=>{Sc=r,queueMicrotask(ik)}},Jv=r=>e=>typeof e=="string"&&e.startsWith(r),e1=Jv("--"),sk=Jv("var(--"),Hp=r=>sk(r)?ok.test(r.split("/*")[0].trim()):!1,ok=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function xy(r){return typeof r!="string"?!1:r.split("/*")[0].includes("var(--")}const ua={test:r=>typeof r=="number",parse:parseFloat,transform:r=>r},El={...ua,transform:r=>Kr(0,1,r)},Qu={...ua,default:1},ul=r=>Math.round(r*1e5)/1e5,Wp=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function ak(r){return r==null}const lk=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Up=(r,e)=>n=>!!(typeof n=="string"&&lk.test(n)&&n.startsWith(r)||e&&!ak(n)&&Object.prototype.hasOwnProperty.call(n,e)),t1=(r,e,n)=>i=>{if(typeof i!="string")return i;const[o,l,u,c]=i.match(Wp);return{[r]:parseFloat(o),[e]:parseFloat(l),[n]:parseFloat(u),alpha:c!==void 0?parseFloat(c):1}},uk=r=>Kr(0,255,r),sh={...ua,transform:r=>Math.round(uk(r))},Ws={test:Up("rgb","red"),parse:t1("red","green","blue"),transform:({red:r,green:e,blue:n,alpha:i=1})=>"rgba("+sh.transform(r)+", "+sh.transform(e)+", "+sh.transform(n)+", "+ul(El.transform(i))+")"};function ck(r){let e="",n="",i="",o="";return r.length>5?(e=r.substring(1,3),n=r.substring(3,5),i=r.substring(5,7),o=r.substring(7,9)):(e=r.substring(1,2),n=r.substring(2,3),i=r.substring(3,4),o=r.substring(4,5),e+=e,n+=n,i+=i,o+=o),{red:parseInt(e,16),green:parseInt(n,16),blue:parseInt(i,16),alpha:o?parseInt(o,16)/255:1}}const Vh={test:Up("#"),parse:ck,transform:Ws.transform},Wl=r=>({test:e=>typeof e=="string"&&e.endsWith(r)&&e.split(" ").length===1,parse:parseFloat,transform:e=>`${e}${r}`}),bi=Wl("deg"),fi=Wl("%"),le=Wl("px"),fk=Wl("vh"),dk=Wl("vw"),vy={...fi,parse:r=>fi.parse(r)/100,transform:r=>fi.transform(r*100)},Io={test:Up("hsl","hue"),parse:t1("hue","saturation","lightness"),transform:({hue:r,saturation:e,lightness:n,alpha:i=1})=>"hsla("+Math.round(r)+", "+fi.transform(ul(e))+", "+fi.transform(ul(n))+", "+ul(El.transform(i))+")"},jt={test:r=>Ws.test(r)||Vh.test(r)||Io.test(r),parse:r=>Ws.test(r)?Ws.parse(r):Io.test(r)?Io.parse(r):Vh.parse(r),transform:r=>typeof r=="string"?r:r.hasOwnProperty("red")?Ws.transform(r):Io.transform(r),getAnimatableNone:r=>{const e=jt.parse(r);return e.alpha=0,jt.transform(e)}},hk=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function pk(r){var e,n;return isNaN(r)&&typeof r=="string"&&(((e=r.match(Wp))==null?void 0:e.length)||0)+(((n=r.match(hk))==null?void 0:n.length)||0)>0}const n1="number",r1="color",mk="var",gk="var(",wy="${}",yk=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function ea(r){const e=r.toString(),n=[],i={color:[],number:[],var:[]},o=[];let l=0;const c=e.replace(yk,d=>(jt.test(d)?(i.color.push(l),o.push(r1),n.push(jt.parse(d))):d.startsWith(gk)?(i.var.push(l),o.push(mk),n.push(d)):(i.number.push(l),o.push(n1),n.push(parseFloat(d))),++l,wy)).split(wy);return{values:n,split:c,indexes:i,types:o}}function xk(r){return ea(r).values}function i1({split:r,types:e}){const n=r.length;return i=>{let o="";for(let l=0;l<n;l++)if(o+=r[l],i[l]!==void 0){const u=e[l];u===n1?o+=ul(i[l]):u===r1?o+=jt.transform(i[l]):o+=i[l]}return o}}function vk(r){return i1(ea(r))}const wk=r=>typeof r=="number"?0:jt.test(r)?jt.getAnimatableNone(r):r,_k=(r,e)=>typeof r=="number"?e!=null&&e.trim().endsWith("/")?r:0:wk(r);function Sk(r){const e=ea(r);return i1(e)(e.values.map((i,o)=>_k(i,e.split[o])))}const Xr={test:pk,parse:xk,createTransformer:vk,getAnimatableNone:Sk};function oh(r,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(e-r)*6*n:n<1/2?e:n<2/3?r+(e-r)*(2/3-n)*6:r}function kk({hue:r,saturation:e,lightness:n,alpha:i}){r/=360,e/=100,n/=100;let o=0,l=0,u=0;if(!e)o=l=u=n;else{const c=n<.5?n*(1+e):n+e-n*e,d=2*n-c;o=oh(d,c,r+1/3),l=oh(d,c,r),u=oh(d,c,r-1/3)}return{red:Math.round(o*255),green:Math.round(l*255),blue:Math.round(u*255),alpha:i}}function Vc(r,e){return n=>n>0?e:r}const qe=(r,e,n)=>r+(e-r)*n,ah=(r,e,n)=>{const i=r*r,o=n*(e*e-i)+i;return o<0?0:Math.sqrt(o)},bk=[Vh,Ws,Io],Tk=r=>bk.find(e=>e.test(r));function _y(r){const e=Tk(r);if(!e)return!1;let n=e.parse(r);return e===Io&&(n=kk(n)),n}const Sy=(r,e)=>{const n=_y(r),i=_y(e);if(!n||!i)return Vc(r,e);const o={...n};return l=>(o.red=ah(n.red,i.red,l),o.green=ah(n.green,i.green,l),o.blue=ah(n.blue,i.blue,l),o.alpha=qe(n.alpha,i.alpha,l),Ws.transform(o))},Bh=new Set(["none","hidden"]);function Ek(r,e){return Bh.has(r)?n=>n<=0?r:e:n=>n>=1?e:r}function Ck(r,e){return n=>qe(r,e,n)}function $p(r){return typeof r=="number"?Ck:typeof r=="string"?Hp(r)?Vc:jt.test(r)?Sy:jk:Array.isArray(r)?s1:typeof r=="object"?jt.test(r)?Sy:Pk:Vc}function s1(r,e){const n=[...r],i=n.length,o=r.map((l,u)=>$p(l)(l,e[u]));return l=>{for(let u=0;u<i;u++)n[u]=o[u](l);return n}}function Pk(r,e){const n={...r,...e},i={};for(const o in n)r[o]!==void 0&&e[o]!==void 0&&(i[o]=$p(r[o])(r[o],e[o]));return o=>{for(const l in i)n[l]=i[l](o);return n}}function Mk(r,e){const n=[],i={color:0,var:0,number:0};for(let o=0;o<e.values.length;o++){const l=e.types[o],u=r.indexes[l][i[l]],c=r.values[u]??0;n[o]=c,i[l]++}return n}const jk=(r,e)=>{const n=Xr.createTransformer(e),i=ea(r),o=ea(e);return i.indexes.var.length===o.indexes.var.length&&i.indexes.color.length===o.indexes.color.length&&i.indexes.number.length>=o.indexes.number.length?Bh.has(r)&&!o.values.length||Bh.has(e)&&!i.values.length?Ek(r,e):Bl(s1(Mk(i,o),o.values),n):Vc(r,e)};function o1(r,e,n){return typeof r=="number"&&typeof e=="number"&&typeof n=="number"?qe(r,e,n):$p(r)(r,e)}const Nk=r=>{const e=({timestamp:n})=>r(n);return{start:(n=!0)=>He.update(e,n),stop:()=>Mr(e),now:()=>Xt.isProcessing?Xt.timestamp:En.now()}},a1=(r,e,n=10)=>{let i="";const o=Math.max(Math.round(e/n),2);for(let l=0;l<o;l++)i+=Math.round(r(l/(o-1))*1e4)/1e4+", ";return`linear(${i.substring(0,i.length-2)})`},Bc=2e4;function Yp(r){let e=0;const n=50;let i=r.next(e);for(;!i.done&&e<Bc;)e+=n,i=r.next(e);return e>=Bc?1/0:e}function Fk(r,e=100,n){const i=n({...r,keyframes:[0,e]}),o=Math.min(Yp(i),Bc);return{type:"keyframes",ease:l=>i.next(o*l).value/e,duration:br(o)}}const yt={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function Hh(r,e){return r*Math.sqrt(1-e*e)}const Ak=12;function Dk(r,e,n){let i=n;for(let o=1;o<Ak;o++)i=i-r(i)/e(i);return i}const lh=.001;function Rk({duration:r=yt.duration,bounce:e=yt.bounce,velocity:n=yt.velocity,mass:i=yt.mass}){let o,l,u=1-e;u=Kr(yt.minDamping,yt.maxDamping,u),r=Kr(yt.minDuration,yt.maxDuration,br(r)),u<1?(o=p=>{const m=p*u,x=m*r,v=m-n,w=Hh(p,u),k=Math.exp(-x);return lh-v/w*k},l=p=>{const x=p*u*r,v=x*n+n,w=Math.pow(u,2)*Math.pow(p,2)*r,k=Math.exp(-x),S=Hh(Math.pow(p,2),u);return(-o(p)+lh>0?-1:1)*((v-w)*k)/S}):(o=p=>{const m=Math.exp(-p*r),x=(p-n)*r+1;return-lh+m*x},l=p=>{const m=Math.exp(-p*r),x=(n-p)*(r*r);return m*x});const c=5/r,d=Dk(o,l,c);if(r=lr(r),isNaN(d))return{stiffness:yt.stiffness,damping:yt.damping,duration:r};{const p=Math.pow(d,2)*i;return{stiffness:p,damping:u*2*Math.sqrt(i*p),duration:r}}}const Lk=["duration","bounce"],zk=["stiffness","damping","mass"];function ky(r,e){return e.some(n=>r[n]!==void 0)}function Ok(r){let e={velocity:yt.velocity,stiffness:yt.stiffness,damping:yt.damping,mass:yt.mass,isResolvedFromDuration:!1,...r};if(!ky(r,zk)&&ky(r,Lk))if(e.velocity=0,r.visualDuration){const n=r.visualDuration,i=2*Math.PI/(n*1.2),o=i*i,l=2*Kr(.05,1,1-(r.bounce||0))*Math.sqrt(o);e={...e,mass:yt.mass,stiffness:o,damping:l}}else{const n=Rk({...r,velocity:0});e={...e,...n,mass:yt.mass},e.isResolvedFromDuration=!0}return e}function Hc(r=yt.visualDuration,e=yt.bounce){const n=typeof r!="object"?{visualDuration:r,keyframes:[0,1],bounce:e}:r;let{restSpeed:i,restDelta:o}=n;const l=n.keyframes[0],u=n.keyframes[n.keyframes.length-1],c={done:!1,value:l},{stiffness:d,damping:p,mass:m,duration:x,velocity:v,isResolvedFromDuration:w}=Ok({...n,velocity:-br(n.velocity||0)}),k=v||0,S=p/(2*Math.sqrt(d*m)),b=u-l,C=br(Math.sqrt(d/m)),M=Math.abs(b)<5;i||(i=M?yt.restSpeed.granular:yt.restSpeed.default),o||(o=M?yt.restDelta.granular:yt.restDelta.default);let j,P,R,O,D,I;if(S<1)R=Hh(C,S),O=(k+S*C*b)/R,j=z=>{const J=Math.exp(-S*C*z);return u-J*(O*Math.sin(R*z)+b*Math.cos(R*z))},D=S*C*O+b*R,I=S*C*b-O*R,P=z=>Math.exp(-S*C*z)*(D*Math.sin(R*z)+I*Math.cos(R*z));else if(S===1){j=J=>u-Math.exp(-C*J)*(b+(k+C*b)*J);const z=k+C*b;P=J=>Math.exp(-C*J)*(C*z*J-k)}else{const z=C*Math.sqrt(S*S-1);j=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(z*se,300);return u-pe*((k+S*C*b)*Math.sinh(ce)+z*b*Math.cosh(ce))/z};const J=(k+S*C*b)/z,Y=S*C*J-b*z,he=S*C*b-J*z;P=se=>{const pe=Math.exp(-S*C*se),ce=Math.min(z*se,300);return pe*(Y*Math.sinh(ce)+he*Math.cosh(ce))}}const H={calculatedDuration:w&&x||null,velocity:z=>lr(P(z)),next:z=>{if(!w&&S<1){const Y=Math.exp(-S*C*z),he=Math.sin(R*z),se=Math.cos(R*z),pe=u-Y*(O*he+b*se),ce=lr(Y*(D*he+I*se));return c.done=Math.abs(ce)<=i&&Math.abs(u-pe)<=o,c.value=c.done?u:pe,c}const J=j(z);if(w)c.done=z>=x;else{const Y=lr(P(z));c.done=Math.abs(Y)<=i&&Math.abs(u-J)<=o}return c.value=c.done?u:J,c},toString:()=>{const z=Math.min(Yp(H),Bc),J=a1(Y=>H.next(z*Y).value,z,30);return z+"ms "+J},toTransition:()=>{}};return H}Hc.applyToOptions=r=>{const e=Fk(r,100,Hc);return r.ease=e.ease,r.duration=lr(e.duration),r.type="keyframes",r};const Ik=5;function l1(r,e,n){const i=Math.max(e-Ik,0);return Ip(n-r(i),e-i)}function Wh({keyframes:r,velocity:e=0,power:n=.8,timeConstant:i=325,bounceDamping:o=10,bounceStiffness:l=500,modifyTarget:u,min:c,max:d,restDelta:p=.5,restSpeed:m}){const x=r[0],v={done:!1,value:x},w=I=>c!==void 0&&I<c||d!==void 0&&I>d,k=I=>c===void 0?d:d===void 0||Math.abs(c-I)<Math.abs(d-I)?c:d;let S=n*e;const b=x+S,C=u===void 0?b:u(b);C!==b&&(S=C-x);const M=I=>-S*Math.exp(-I/i),j=I=>C+M(I),P=I=>{const H=M(I),z=j(I);v.done=Math.abs(H)<=p,v.value=v.done?C:z};let R,O;const D=I=>{w(v.value)&&(R=I,O=Hc({keyframes:[v.value,k(v.value)],velocity:l1(j,I,v.value),damping:o,stiffness:l,restDelta:p,restSpeed:m}))};return D(0),{calculatedDuration:null,next:I=>{let H=!1;return!O&&R===void 0&&(H=!0,P(I),D(I)),R!==void 0&&I>=R?O.next(I-R):(!H&&P(I),v)}}}function Vk(r,e,n){const i=[],o=n||hs.mix||o1,l=r.length-1;for(let u=0;u<l;u++){let c=o(r[u],r[u+1]);if(e){const d=Array.isArray(e)?e[u]||Bn:e;c=Bl(d,c)}i.push(c)}return i}function Xp(r,e,{clamp:n=!0,ease:i,mixer:o}={}){const l=r.length;if(ff(l===e.length),l===1)return()=>e[0];if(l===2&&e[0]===e[1])return()=>e[1];const u=r[0]===r[1];r[0]>r[l-1]&&(r=[...r].reverse(),e=[...e].reverse());const c=Vk(e,i,o),d=c.length,p=m=>{if(u&&m<r[0])return e[0];let x=0;if(d>1)for(;x<r.length-2&&!(m<r[x+1]);x++);const v=Jo(r[x],r[x+1],m);return c[x](v)};return n?m=>p(Kr(r[0],r[l-1],m)):p}function Bk(r,e){const n=r[r.length-1];for(let i=1;i<=e;i++){const o=Jo(0,e,i);r.push(qe(n,1,o))}}function u1(r){const e=[0];return Bk(e,r.length-1),e}function Hk(r,e){return r.map(n=>n*e)}function Wk(r,e){return r.map(()=>e||qv).splice(0,r.length-1)}function cl({duration:r=300,keyframes:e,times:n,ease:i="easeInOut"}){const o=JS(i)?i.map(yy):yy(i),l={done:!1,value:e[0]},u=Hk(n&&n.length===e.length?n:u1(e),r),c=Xp(u,e,{ease:Array.isArray(o)?o:Wk(e,o)});return{calculatedDuration:r,next:d=>(l.value=c(d),l.done=d>=r,l)}}const Uk=r=>r!==null;function df(r,{repeat:e,repeatType:n="loop"},i,o=1){const l=r.filter(Uk),c=o<0||e&&n!=="loop"&&e%2===1?0:l.length-1;return!c||i===void 0?l[c]:i}const $k={decay:Wh,inertia:Wh,tween:cl,keyframes:cl,spring:Hc};function c1(r){typeof r.type=="string"&&(r.type=$k[r.type])}class Kp{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,n){return this.finished.then(e,n)}}const Yk=r=>r/100;class Wc extends Kp{constructor(e){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{var i,o;const{motionValue:n}=this.options;n&&n.updatedAt!==En.now()&&this.tick(En.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),(o=(i=this.options).onStop)==null||o.call(i))},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){const{options:e}=this;c1(e);const{type:n=cl,repeat:i=0,repeatDelay:o=0,repeatType:l,velocity:u=0}=e;let{keyframes:c}=e;const d=n||cl;d!==cl&&typeof c[0]!="number"&&(this.mixKeyframes=Bl(Yk,o1(c[0],c[1])),c=[0,100]);const p=d({...e,keyframes:c});l==="mirror"&&(this.mirroredGenerator=d({...e,keyframes:[...c].reverse(),velocity:-u})),p.calculatedDuration===null&&(p.calculatedDuration=Yp(p));const{calculatedDuration:m}=p;this.calculatedDuration=m,this.resolvedDuration=m+o,this.totalDuration=this.resolvedDuration*(i+1)-o,this.generator=p}updateTime(e){const n=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(e,n=!1){const{generator:i,totalDuration:o,mixKeyframes:l,mirroredGenerator:u,resolvedDuration:c,calculatedDuration:d}=this;if(this.startTime===null)return i.next(0);const{delay:p=0,keyframes:m,repeat:x,repeatType:v,repeatDelay:w,type:k,onUpdate:S,finalKeyframe:b}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-o/this.speed,this.startTime)),n?this.currentTime=e:this.updateTime(e);const C=this.currentTime-p*(this.playbackSpeed>=0?1:-1),M=this.playbackSpeed>=0?C<0:C>o;this.currentTime=Math.max(C,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let j=this.currentTime,P=i;if(x){const I=Math.min(this.currentTime,o)/c;let H=Math.floor(I),z=I%1;!z&&I>=1&&(z=1),z===1&&H--,H=Math.min(H,x+1),!!(H%2)&&(v==="reverse"?(z=1-z,w&&(z-=w/c)):v==="mirror"&&(P=u)),j=Kr(0,1,z)*c}let R;M?(this.delayState.value=m[0],R=this.delayState):R=P.next(j),l&&!M&&(R.value=l(R.value));let{done:O}=R;!M&&d!==null&&(O=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const D=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&O);return D&&k!==Wh&&(R.value=df(m,this.options,b,this.speed)),S&&S(R.value),D&&this.finish(),R}then(e,n){return this.finished.then(e,n)}get duration(){return br(this.calculatedDuration)}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+br(e)}get time(){return br(this.currentTime)}set time(e){e=lr(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state="paused",this.holdTime=e,this.tick(e))}getGeneratorVelocity(){const e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);const n=this.generator.next(e).value;return l1(i=>this.generator.next(i).value,e,n)}get speed(){return this.playbackSpeed}set speed(e){const n=this.playbackSpeed!==e;n&&this.driver&&this.updateTime(En.now()),this.playbackSpeed=e,n&&this.driver&&(this.time=br(this.currentTime))}play(){var o,l;if(this.isStopped)return;const{driver:e=Nk,startTime:n}=this.options;this.driver||(this.driver=e(u=>this.tick(u))),(l=(o=this.options).onPlay)==null||l.call(o);const i=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=i):this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime||(this.startTime=n??i),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(En.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){var e,n;this.notifyFinished(),this.teardown(),this.state="finished",(n=(e=this.options).onComplete)==null||n.call(e)}cancel(){var e,n;this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),(n=(e=this.options).onCancel)==null||n.call(e)}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){var n;return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),(n=this.driver)==null||n.stop(),e.observe(this)}}function Xk(r){for(let e=1;e<r.length;e++)r[e]??(r[e]=r[e-1])}const Us=r=>r*180/Math.PI,Uh=r=>{const e=Us(Math.atan2(r[1],r[0]));return $h(e)},Kk={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:r=>(Math.abs(r[0])+Math.abs(r[3]))/2,rotate:Uh,rotateZ:Uh,skewX:r=>Us(Math.atan(r[1])),skewY:r=>Us(Math.atan(r[2])),skew:r=>(Math.abs(r[1])+Math.abs(r[2]))/2},$h=r=>(r=r%360,r<0&&(r+=360),r),by=Uh,Ty=r=>Math.sqrt(r[0]*r[0]+r[1]*r[1]),Ey=r=>Math.sqrt(r[4]*r[4]+r[5]*r[5]),Gk={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ty,scaleY:Ey,scale:r=>(Ty(r)+Ey(r))/2,rotateX:r=>$h(Us(Math.atan2(r[6],r[5]))),rotateY:r=>$h(Us(Math.atan2(-r[2],r[0]))),rotateZ:by,rotate:by,skewX:r=>Us(Math.atan(r[4])),skewY:r=>Us(Math.atan(r[1])),skew:r=>(Math.abs(r[1])+Math.abs(r[4]))/2};function Yh(r){return r.includes("scale")?1:0}function Xh(r,e){if(!r||r==="none")return Yh(e);const n=r.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let i,o;if(n)i=Gk,o=n;else{const c=r.match(/^matrix\(([-\d.e\s,]+)\)$/u);i=Kk,o=c}if(!o)return Yh(e);const l=i[e],u=o[1].split(",").map(Qk);return typeof l=="function"?l(u):u[l]}const qk=(r,e)=>{const{transform:n="none"}=getComputedStyle(r);return Xh(n,e)};function Qk(r){return parseFloat(r.trim())}const ca=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],fa=new Set([...ca,"pathRotation"]),Cy=r=>r===ua||r===le,Zk=new Set(["x","y","z"]),Jk=ca.filter(r=>!Zk.has(r));function eb(r){const e=[];return Jk.forEach(n=>{const i=r.getValue(n);i!==void 0&&(e.push([n,i.get()]),i.set(n.startsWith("scale")?1:0))}),e}const rs={width:({x:r},{paddingLeft:e="0",paddingRight:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},height:({y:r},{paddingTop:e="0",paddingBottom:n="0",boxSizing:i})=>{const o=r.max-r.min;return i==="border-box"?o:o-parseFloat(e)-parseFloat(n)},top:(r,{top:e})=>parseFloat(e),left:(r,{left:e})=>parseFloat(e),bottom:({y:r},{top:e})=>parseFloat(e)+(r.max-r.min),right:({x:r},{left:e})=>parseFloat(e)+(r.max-r.min),x:(r,{transform:e})=>Xh(e,"x"),y:(r,{transform:e})=>Xh(e,"y")};rs.translateX=rs.x;rs.translateY=rs.y;const Xs=new Set;let Kh=!1,Gh=!1,qh=!1;function f1(){if(Gh){const r=Array.from(Xs).filter(i=>i.needsMeasurement),e=new Set(r.map(i=>i.element)),n=new Map;e.forEach(i=>{const o=eb(i);o.length&&(n.set(i,o),i.render())}),r.forEach(i=>i.measureInitialState()),e.forEach(i=>{i.render();const o=n.get(i);o&&o.forEach(([l,u])=>{var c;(c=i.getValue(l))==null||c.set(u)})}),r.forEach(i=>i.measureEndState()),r.forEach(i=>{i.suspendedScrollY!==void 0&&window.scrollTo(0,i.suspendedScrollY)})}Gh=!1,Kh=!1,Xs.forEach(r=>r.complete(qh)),Xs.clear()}function d1(){Xs.forEach(r=>{r.readKeyframes(),r.needsMeasurement&&(Gh=!0)})}function tb(){qh=!0,d1(),f1(),qh=!1}class Gp{constructor(e,n,i,o,l,u=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=n,this.name=i,this.motionValue=o,this.element=l,this.isAsync=u}scheduleResolve(){this.state="scheduled",this.isAsync?(Xs.add(this),Kh||(Kh=!0,He.read(d1),He.resolveKeyframes(f1))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:e,name:n,element:i,motionValue:o}=this;if(e[0]===null){const l=o==null?void 0:o.get(),u=e[e.length-1];if(l!==void 0)e[0]=l;else if(i&&n){const c=i.readValue(n,u);c!=null&&(e[0]=c)}e[0]===void 0&&(e[0]=u),o&&l===void 0&&o.set(e[0])}Xk(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),Xs.delete(this)}cancel(){this.state==="scheduled"&&(Xs.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const nb=r=>r.startsWith("--");function h1(r,e,n){nb(e)?r.style.setProperty(e,n):r.style[e]=n}const rb={};function qp(r,e){const n=Bv(r);return()=>rb[e]??n()}const Qp=qp(()=>window.ScrollTimeline!==void 0,"scrollTimeline"),p1=qp(()=>window.ViewTimeline!==void 0,"viewTimeline"),m1=qp(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Za=([r,e,n,i])=>`cubic-bezier(${r}, ${e}, ${n}, ${i})`,Py={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:Za([0,.65,.55,1]),circOut:Za([.55,0,1,.45]),backIn:Za([.31,.01,.66,-.59]),backOut:Za([.33,1.53,.69,.99])};function g1(r,e){if(r)return typeof r=="function"?m1()?a1(r,e):"ease-out":Qv(r)?Za(r):Array.isArray(r)?r.map(n=>g1(n,e)||Py.easeOut):Py[r]}function ib(r,e,n,{delay:i=0,duration:o=300,repeat:l=0,repeatType:u="loop",ease:c="easeOut",times:d}={},p=void 0){const m={[e]:n};d&&(m.offset=d);const x=g1(c,o);Array.isArray(x)&&(m.easing=x);const v={delay:i,duration:o,easing:Array.isArray(x)?"linear":x,fill:"both",iterations:l+1,direction:u==="reverse"?"alternate":"normal"};return p&&(v.pseudoElement=p),r.animate(m,v)}function y1(r){return typeof r=="function"&&"applyToOptions"in r}function sb({type:r,...e}){return y1(r)&&m1()?r.applyToOptions(e):(e.duration??(e.duration=300),e.ease??(e.ease="easeOut"),e)}class x1 extends Kp{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;const{element:n,name:i,keyframes:o,pseudoElement:l,allowFlatten:u=!1,finalKeyframe:c,onComplete:d}=e;this.isPseudoElement=!!l,this.allowFlatten=u,this.options=e,ff(typeof e.type!="string");const p=sb(e);this.animation=ib(n,i,o,p,l),p.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!l){const m=df(o,this.options,c,this.speed);this.updateMotionValue&&this.updateMotionValue(m),h1(n,i,m),this.animation.cancel()}d==null||d(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){var e,n;(n=(e=this.animation).finish)==null||n.call(e)}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:e}=this;e==="idle"||e==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){var n,i,o;const e=(n=this.options)==null?void 0:n.element;!this.isPseudoElement&&(e!=null&&e.isConnected)&&((o=(i=this.animation).commitStyles)==null||o.call(i))}get duration(){var n,i;const e=((i=(n=this.animation.effect)==null?void 0:n.getComputedTiming)==null?void 0:i.call(n).duration)||0;return br(Number(e))}get iterationDuration(){const{delay:e=0}=this.options||{};return this.duration+br(e)}get time(){return br(Number(this.animation.currentTime)||0)}set time(e){const n=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=lr(e),n&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:n,rangeEnd:i,observe:o}){var l;return this.allowFlatten&&((l=this.animation.effect)==null||l.updateTiming({easing:"linear"})),this.animation.onfinish=null,e&&Qp()?(this.animation.timeline=e,n&&(this.animation.rangeStart=n),i&&(this.animation.rangeEnd=i),Bn):o(this)}}const v1={anticipate:Xv,backInOut:Yv,circInOut:Gv};function ob(r){return r in v1}function ab(r){typeof r.ease=="string"&&ob(r.ease)&&(r.ease=v1[r.ease])}const uh=10;class lb extends x1{constructor(e){ab(e),c1(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){const{motionValue:n,onUpdate:i,onComplete:o,element:l,...u}=this.options;if(!n)return;if(e!==void 0){n.set(e);return}const c=new Wc({...u,autoplay:!1}),d=Math.max(uh,En.now()-this.startTime),p=Kr(0,uh,d-uh),m=c.sample(d).value,{name:x}=this.options;l&&x&&h1(l,x,m),n.setWithVelocity(c.sample(Math.max(0,d-p)).value,m,p),c.stop()}}const My=(r,e)=>e==="zIndex"?!1:!!(typeof r=="number"||Array.isArray(r)||typeof r=="string"&&(Xr.test(r)||r==="0")&&!r.startsWith("url("));function ub(r){const e=r[0];if(r.length===1)return!0;for(let n=0;n<r.length;n++)if(r[n]!==e)return!0}function cb(r,e,n,i){const o=r[0];if(o===null)return!1;if(e==="display"||e==="visibility")return!0;const l=r[r.length-1],u=My(o,e),c=My(l,e);return!u||!c?!1:ub(r)||(n==="spring"||y1(n))&&i}function Qh(r){r.duration=0,r.type="keyframes"}const w1=new Set(["opacity","clipPath","filter","transform","backgroundColor"]),fb=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function db(r){for(let e=0;e<r.length;e++)if(typeof r[e]=="string"&&fb.test(r[e]))return!0;return!1}const hb=new Set(["color","backgroundColor","outlineColor","fill","stroke","borderColor","borderTopColor","borderRightColor","borderBottomColor","borderLeftColor"]),pb=Bv(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function mb(r){var x;const{motionValue:e,name:n,repeatDelay:i,repeatType:o,damping:l,type:u,keyframes:c}=r,d=(x=e==null?void 0:e.owner)==null?void 0:x.current;if(!(d instanceof HTMLElement)&&!(d instanceof SVGElement))return!1;const{onUpdate:p,transformTemplate:m}=e.owner.getProps();return pb()&&n&&(w1.has(n)||hb.has(n)&&db(c))&&(n!=="transform"||!m)&&!p&&!i&&o!=="mirror"&&l!==0&&u!=="inertia"}const gb=40;class yb extends Kp{constructor({autoplay:e=!0,delay:n=0,type:i="keyframes",repeat:o=0,repeatDelay:l=0,repeatType:u="loop",keyframes:c,name:d,motionValue:p,element:m,...x}){var k;super(),this.stop=()=>{var S,b;this._animation&&(this._animation.stop(),(S=this.stopTimeline)==null||S.call(this)),(b=this.keyframeResolver)==null||b.cancel()},this.createdAt=En.now();const v={autoplay:e,delay:n,type:i,repeat:o,repeatDelay:l,repeatType:u,name:d,motionValue:p,element:m,...x},w=(m==null?void 0:m.KeyframeResolver)||Gp;this.keyframeResolver=new w(c,(S,b,C)=>this.onKeyframesResolved(S,b,v,!C),d,p,m),(k=this.keyframeResolver)==null||k.scheduleResolve()}onKeyframesResolved(e,n,i,o){var C,M;this.keyframeResolver=void 0;const{name:l,type:u,velocity:c,delay:d,isHandoff:p,onUpdate:m}=i;this.resolvedAt=En.now();let x=!0;cb(e,l,u,c)||(x=!1,(hs.instantAnimations||!d)&&(m==null||m(df(e,i,n))),e[0]=e[e.length-1],Qh(i),i.repeat=0);const w={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>gb?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...i,keyframes:e},k=x&&!p&&mb(w),S=(M=(C=w.motionValue)==null?void 0:C.owner)==null?void 0:M.current;let b;if(k)try{b=new lb({...w,element:S})}catch{b=new Wc(w)}else b=new Wc(w);b.finished.then(()=>{this.notifyFinished()}).catch(Bn),this.pendingTimeline&&(this.stopTimeline=b.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=b}get finished(){return this._animation?this.animation.finished:this._finished}then(e,n){return this.finished.finally(e).then(()=>{})}get animation(){var e;return this._animation||((e=this.keyframeResolver)==null||e.resume(),tb()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){var e;this._animation&&this.animation.cancel(),(e=this.keyframeResolver)==null||e.cancel()}}function _1(r,e,n,i=0,o=1){const l=Array.from(r).sort((p,m)=>p.sortNodePosition(m)).indexOf(e),u=r.size,c=(u-1)*i;return typeof n=="function"?n(l,u):o===1?l*i:c-l*i}const jy=30,xb=r=>!isNaN(parseFloat(r)),fl={current:void 0};class vb{constructor(e,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=i=>{var l;const o=En.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(i),this.current!==this.prev&&((l=this.events.change)==null||l.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=n.owner}setCurrent(e){this.current=e,this.updatedAt=En.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=xb(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on("change",e)}on(e,n){this.events[e]||(this.events[e]=new Op);const i=this.events[e].add(n);return e==="change"?()=>{i(),He.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(const e in this.events)this.events[e].clear()}attach(e,n){this.passiveEffect=e,this.stopPassiveEffect=n}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,n,i){this.set(n),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-i}jump(e,n=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){var e;(e=this.events.change)==null||e.notify(this.current)}addDependent(e){this.dependents||(this.dependents=new Set),this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return fl.current&&fl.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const e=En.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>jy)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,jy);return Ip(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(e){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=e(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){var e,n;(e=this.dependents)==null||e.clear(),(n=this.events.destroy)==null||n.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function $r(r,e){return new vb(r,e)}function Zp(r,e){if(r!=null&&r.inherit&&e){const{inherit:n,...i}=r;return{...e,...i}}return r}function Jp(r,e){const n=(r==null?void 0:r[e])??(r==null?void 0:r.default)??r;return n!==r?Zp(n,r):n}const wb={type:"spring",stiffness:500,damping:25,restSpeed:10},_b=r=>({type:"spring",stiffness:550,damping:r===0?2*Math.sqrt(550):30,restSpeed:10}),Sb={type:"keyframes",duration:.8},kb={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},bb=(r,{keyframes:e})=>e.length>2?Sb:fa.has(r)?r.startsWith("scale")?_b(e[1]):wb:kb,Tb=new Set(["when","delay","delayChildren","staggerChildren","staggerDirection","repeat","repeatType","repeatDelay","from","elapsed"]);function Eb(r){for(const e in r)if(!Tb.has(e))return!0;return!1}const em=(r,e,n,i={},o,l)=>u=>{const c=Jp(i,r)||{},d=c.delay||i.delay||0;let{elapsed:p=0}=i;p=p-lr(d);const m={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:e.getVelocity(),...c,delay:-p,onUpdate:v=>{e.set(v),c.onUpdate&&c.onUpdate(v)},onComplete:()=>{u(),c.onComplete&&c.onComplete()},name:r,motionValue:e,element:l?void 0:o};Eb(c)||Object.assign(m,bb(r,m)),m.duration&&(m.duration=lr(m.duration)),m.repeatDelay&&(m.repeatDelay=lr(m.repeatDelay)),m.from!==void 0&&(m.keyframes[0]=m.from);let x=!1;if((m.type===!1||m.duration===0&&!m.repeatDelay)&&(Qh(m),m.delay===0&&(x=!0)),(hs.instantAnimations||hs.skipAnimations||o!=null&&o.shouldSkipAnimations||c.skipAnimations)&&(x=!0,Qh(m),m.delay=0),m.allowFlatten=!c.type&&!c.ease,x&&!l&&e.get()!==void 0){const v=df(m.keyframes,c);if(v!==void 0){He.update(()=>{m.onUpdate(v),m.onComplete()});return}}return c.isSync?new Wc(m):new yb(m)},Cb=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Pb(r){const e=Cb.exec(r);if(!e)return[,];const[,n,i,o]=e;return[`--${n??i}`,o]}function S1(r,e,n=1){const[i,o]=Pb(r);if(!i)return;const l=window.getComputedStyle(e).getPropertyValue(i);if(l){const u=l.trim();return Ov(u)?parseFloat(u):u}return Hp(o)?S1(o,e,n+1):o}function Ny(r){const e=[{},{}];return r==null||r.values.forEach((n,i)=>{e[0][i]=n.get(),e[1][i]=n.getVelocity()}),e}function tm(r,e,n,i){if(typeof e=="function"){const[o,l]=Ny(i);e=e(n!==void 0?n:r.custom,o,l)}if(typeof e=="string"&&(e=r.variants&&r.variants[e]),typeof e=="function"){const[o,l]=Ny(i);e=e(n!==void 0?n:r.custom,o,l)}return e}function Ks(r,e,n){const i=r.getProps();return tm(i,e,n!==void 0?n:i.custom,r)}const k1=new Set(["width","height","top","left","right","bottom",...ca]),Zh=r=>Array.isArray(r);function Mb(r,e,n){r.hasValue(e)?r.getValue(e).set(n):r.addValue(e,$r(n))}function jb(r){return Zh(r)?r[r.length-1]||0:r}function Nb(r,e){const n=Ks(r,e);let{transitionEnd:i={},transition:o={},...l}=n||{};l={...l,...i};for(const u in l){const c=jb(l[u]);Mb(r,u,c)}}const Zt=r=>!!(r&&r.getVelocity);function Fb(r){return!!(Zt(r)&&r.add)}function Jh(r,e){const n=r.getValue("willChange");if(Fb(n))return n.add(e);if(!n&&hs.WillChange){const i=new hs.WillChange("auto");r.addValue("willChange",i),i.add(e)}}function nm(r){return r.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}const Ab="framerAppearId",b1="data-"+nm(Ab);function T1(r){return r.props[b1]}function Db({protectedKeys:r,needsAnimating:e},n){const i=r.hasOwnProperty(n)&&e[n]!==!0;return e[n]=!1,i}function E1(r,e,{delay:n=0,transitionOverride:i,type:o}={}){let{transition:l,transitionEnd:u,...c}=e;const d=r.getDefaultTransition();l=l?Zp(l,d):d;const p=l==null?void 0:l.reduceMotion,m=l==null?void 0:l.skipAnimations;i&&(l=i);const x=[],v=o&&r.animationState&&r.animationState.getState()[o],w=l==null?void 0:l.path;w&&w.animateVisualElement(r,c,l,n,x);for(const k in c){const S=r.getValue(k,r.latestValues[k]??null),b=c[k];if(b===void 0||v&&Db(v,k))continue;const C={delay:n,...Jp(l||{},k)};m&&(C.skipAnimations=!0);const M=S.get();if(M!==void 0&&!S.isAnimating()&&!Array.isArray(b)&&b===M&&!C.velocity){He.update(()=>S.set(b));continue}let j=!1;if(window.MotionHandoffAnimation){const O=T1(r);if(O){const D=window.MotionHandoffAnimation(O,k,He);D!==null&&(C.startTime=D,j=!0)}}Jh(r,k);const P=p??r.shouldReduceMotion;S.start(em(k,S,b,P&&k1.has(k)?{type:!1}:C,r,j));const R=S.animation;R&&x.push(R)}if(u){const k=()=>He.update(()=>{u&&Nb(r,u)});x.length?Promise.all(x).then(k):k()}return x}function ep(r,e,n={}){var d;const i=Ks(r,e,n.type==="exit"?(d=r.presenceContext)==null?void 0:d.custom:void 0);let{transition:o=r.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(o=n.transitionOverride);const l=i?()=>Promise.all(E1(r,i,n)):()=>Promise.resolve(),u=r.variantChildren&&r.variantChildren.size?(p=0)=>{const{delayChildren:m=0,staggerChildren:x,staggerDirection:v}=o;return Rb(r,e,p,m,x,v,n)}:()=>Promise.resolve(),{when:c}=o;if(c){const[p,m]=c==="beforeChildren"?[l,u]:[u,l];return p().then(()=>m())}else return Promise.all([l(),u(n.delay)])}function Rb(r,e,n=0,i=0,o=0,l=1,u){const c=[];for(const d of r.variantChildren)d.notify("AnimationStart",e),c.push(ep(d,e,{...u,delay:n+(typeof i=="function"?0:i)+_1(r.variantChildren,d,i,o,l)}).then(()=>d.notify("AnimationComplete",e)));return Promise.all(c)}function Lb(r,e,n={}){r.notify("AnimationStart",e);let i;if(Array.isArray(e)){const o=e.map(l=>ep(r,l,n));i=Promise.all(o)}else if(typeof e=="string")i=ep(r,e,n);else{const o=typeof e=="function"?Ks(r,e,n.custom):e;i=Promise.all(E1(r,o,n))}return i.then(()=>{r.notify("AnimationComplete",e)})}const zb={test:r=>r==="auto",parse:r=>r},C1=r=>e=>e.test(r),P1=[ua,le,fi,bi,dk,fk,zb],Fy=r=>P1.find(C1(r));function Ob(r){return typeof r=="number"?r===0:r!==null?r==="none"||r==="0"||Vv(r):!0}const Ib=new Set(["brightness","contrast","saturate","opacity"]);function Vb(r){const[e,n]=r.slice(0,-1).split("(");if(e==="drop-shadow")return r;const[i]=n.match(Wp)||[];if(!i)return r;const o=n.replace(i,"");let l=Ib.has(e)?1:0;return i!==n&&(l*=100),e+"("+l+o+")"}const Bb=/\b([a-z-]*)\(.*?\)/gu,tp={...Xr,getAnimatableNone:r=>{const e=r.match(Bb);return e?e.map(Vb).join(" "):r}},np={...Xr,getAnimatableNone:r=>{const e=Xr.parse(r);return Xr.createTransformer(r)(e.map(i=>typeof i=="number"?0:typeof i=="object"?{...i,alpha:1}:i))}},Ay={...ua,transform:Math.round},Hb={rotate:bi,pathRotation:bi,rotateX:bi,rotateY:bi,rotateZ:bi,scale:Qu,scaleX:Qu,scaleY:Qu,scaleZ:Qu,skew:bi,skewX:bi,skewY:bi,distance:le,translateX:le,translateY:le,translateZ:le,x:le,y:le,z:le,perspective:le,transformPerspective:le,opacity:El,originX:vy,originY:vy,originZ:le},Uc={borderWidth:le,borderTopWidth:le,borderRightWidth:le,borderBottomWidth:le,borderLeftWidth:le,borderRadius:le,borderTopLeftRadius:le,borderTopRightRadius:le,borderBottomRightRadius:le,borderBottomLeftRadius:le,width:le,maxWidth:le,height:le,maxHeight:le,top:le,right:le,bottom:le,left:le,inset:le,insetBlock:le,insetBlockStart:le,insetBlockEnd:le,insetInline:le,insetInlineStart:le,insetInlineEnd:le,padding:le,paddingTop:le,paddingRight:le,paddingBottom:le,paddingLeft:le,paddingBlock:le,paddingBlockStart:le,paddingBlockEnd:le,paddingInline:le,paddingInlineStart:le,paddingInlineEnd:le,margin:le,marginTop:le,marginRight:le,marginBottom:le,marginLeft:le,marginBlock:le,marginBlockStart:le,marginBlockEnd:le,marginInline:le,marginInlineStart:le,marginInlineEnd:le,fontSize:le,backgroundPositionX:le,backgroundPositionY:le,...Hb,zIndex:Ay,fillOpacity:El,strokeOpacity:El,numOctaves:Ay},Wb={...Uc,color:jt,backgroundColor:jt,outlineColor:jt,fill:jt,stroke:jt,borderColor:jt,borderTopColor:jt,borderRightColor:jt,borderBottomColor:jt,borderLeftColor:jt,filter:tp,WebkitFilter:tp,mask:np,WebkitMask:np},M1=r=>Wb[r],Ub=new Set([tp,np]);function j1(r,e){let n=M1(r);return Ub.has(n)||(n=Xr),n.getAnimatableNone?n.getAnimatableNone(e):void 0}const $b=new Set(["auto","none","0"]);function Yb(r,e,n){let i=0,o;for(;i<r.length&&!o;){const l=r[i];typeof l=="string"&&!$b.has(l)&&ea(l).values.length&&(o=r[i]),i++}if(o&&n)for(const l of e)r[l]=j1(n,o)}class Xb extends Gp{constructor(e,n,i,o,l){super(e,n,i,o,l,!0)}readKeyframes(){const{unresolvedKeyframes:e,element:n,name:i}=this;if(!n||!n.current)return;super.readKeyframes();for(let m=0;m<e.length;m++){let x=e[m];if(typeof x=="string"&&(x=x.trim(),Hp(x))){const v=S1(x,n.current);v!==void 0&&(e[m]=v),m===e.length-1&&(this.finalKeyframe=x)}}if(this.resolveNoneKeyframes(),!k1.has(i)||e.length!==2)return;const[o,l]=e,u=Fy(o),c=Fy(l),d=xy(o),p=xy(l);if(d!==p&&rs[i]){this.needsMeasurement=!0;return}if(u!==c)if(Cy(u)&&Cy(c))for(let m=0;m<e.length;m++){const x=e[m];typeof x=="string"&&(e[m]=parseFloat(x))}else rs[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:e,name:n}=this,i=[];for(let o=0;o<e.length;o++)(e[o]===null||Ob(e[o]))&&i.push(o);i.length&&Yb(e,i,n)}measureInitialState(){const{element:e,unresolvedKeyframes:n,name:i}=this;if(!e||!e.current)return;i==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=rs[i](e.measureViewportBox(),window.getComputedStyle(e.current)),n[0]=this.measuredOrigin;const o=n[n.length-1];o!==void 0&&e.getValue(i,o).jump(o,!1)}measureEndState(){var c;const{element:e,name:n,unresolvedKeyframes:i}=this;if(!e||!e.current)return;const o=e.getValue(n);o&&o.jump(this.measuredOrigin,!1);const l=i.length-1,u=i[l];i[l]=rs[n](e.measureViewportBox(),window.getComputedStyle(e.current)),u!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=u),(c=this.removedTransforms)!=null&&c.length&&this.removedTransforms.forEach(([d,p])=>{e.getValue(d).set(p)}),this.resolveNoneKeyframes()}}const rm=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"];function N1(r,e,n){if(r==null)return[];if(r instanceof EventTarget)return[r];if(typeof r=="string"){const o=document.querySelectorAll(r);return o?Array.from(o):[]}return Array.from(r).filter(i=>i!=null)}const rp=(r,e)=>e&&typeof r=="number"?e.transform(r):r;function dl(r){return Iv(r)&&"offsetHeight"in r&&!("ownerSVGElement"in r)}const{schedule:ta,cancel:F1}=Zv(queueMicrotask,!1),Ur={x:!1,y:!1};function A1(){return Ur.x||Ur.y}function Kb(r){return r==="x"||r==="y"?Ur[r]?null:(Ur[r]=!0,()=>{Ur[r]=!1}):Ur.x||Ur.y?null:(Ur.x=Ur.y=!0,()=>{Ur.x=Ur.y=!1})}function D1(r,e){const n=N1(r),i=new AbortController,o={passive:!0,...e,signal:i.signal};return[n,o,()=>i.abort()]}function Gb(r){return!(r.pointerType==="touch"||A1())}function qb(r,e,n={}){const[i,o,l]=D1(r,n);return i.forEach(u=>{let c=!1,d=!1,p;const m=()=>{u.removeEventListener("pointerleave",k)},x=b=>{p&&(p(b),p=void 0),m()},v=b=>{c=!1,window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),d&&(d=!1,x(b))},w=()=>{c=!0,window.addEventListener("pointerup",v,o),window.addEventListener("pointercancel",v,o)},k=b=>{if(b.pointerType!=="touch"){if(c){d=!0;return}x(b)}},S=b=>{if(!Gb(b))return;d=!1;const C=e(u,b);typeof C=="function"&&(p=C,u.addEventListener("pointerleave",k,o))};u.addEventListener("pointerenter",S,o),u.addEventListener("pointerdown",w,o)}),l}const R1=(r,e)=>e?r===e?!0:R1(r,e.parentElement):!1,im=r=>r.pointerType==="mouse"?typeof r.button!="number"||r.button<=0:r.isPrimary!==!1,Qb=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Zb(r){return Qb.has(r.tagName)||r.isContentEditable===!0}const Jb=new Set(["INPUT","SELECT","TEXTAREA"]);function eT(r){return Jb.has(r.tagName)||r.isContentEditable===!0}const kc=new WeakSet;function Dy(r){return e=>{e.key==="Enter"&&r(e)}}function ch(r,e){r.dispatchEvent(new PointerEvent("pointer"+e,{isPrimary:!0,bubbles:!0}))}const tT=(r,e)=>{const n=r.currentTarget;if(!n)return;const i=Dy(()=>{if(kc.has(n))return;ch(n,"down");const o=Dy(()=>{ch(n,"up")}),l=()=>ch(n,"cancel");n.addEventListener("keyup",o,e),n.addEventListener("blur",l,e)});n.addEventListener("keydown",i,e),n.addEventListener("blur",()=>n.removeEventListener("keydown",i),e)};function Ry(r){return im(r)&&!A1()}const Ly=new WeakSet;function nT(r,e,n={}){const[i,o,l]=D1(r,n),u=c=>{const d=c.currentTarget;if(!Ry(c)||Ly.has(c))return;kc.add(d),n.stopPropagation&&Ly.add(c);const p=e(d,c),m={...o,capture:!0},x=(k,S)=>{window.removeEventListener("pointerup",v,m),window.removeEventListener("pointercancel",w,m),kc.has(d)&&kc.delete(d),Ry(k)&&typeof p=="function"&&p(k,{success:S})},v=k=>{x(k,d===window||d===document||n.useGlobalTarget||R1(d,k.target))},w=k=>{x(k,!1)};window.addEventListener("pointerup",v,m),window.addEventListener("pointercancel",w,m)};return i.forEach(c=>{(n.useGlobalTarget?window:c).addEventListener("pointerdown",u,o),dl(c)&&(c.addEventListener("focus",p=>tT(p,o)),!Zb(c)&&!c.hasAttribute("tabindex")&&(c.tabIndex=0))}),l}function sm(r){return Iv(r)&&"ownerSVGElement"in r}const bc=new WeakMap;let ts;const L1=(r,e,n)=>(i,o)=>o&&o[0]?o[0][r+"Size"]:sm(i)&&"getBBox"in i?i.getBBox()[e]:i[n],rT=L1("inline","width","offsetWidth"),iT=L1("block","height","offsetHeight");function sT({target:r,borderBoxSize:e}){var n;(n=bc.get(r))==null||n.forEach(i=>{i(r,{get width(){return rT(r,e)},get height(){return iT(r,e)}})})}function oT(r){r.forEach(sT)}function aT(){typeof ResizeObserver>"u"||(ts=new ResizeObserver(oT))}function lT(r,e){ts||aT();const n=N1(r);return n.forEach(i=>{let o=bc.get(i);o||(o=new Set,bc.set(i,o)),o.add(e),ts==null||ts.observe(i)}),()=>{n.forEach(i=>{const o=bc.get(i);o==null||o.delete(e),o!=null&&o.size||ts==null||ts.unobserve(i)})}}const Tc=new Set;let Vo;function uT(){Vo=()=>{const r={get width(){return window.innerWidth},get height(){return window.innerHeight}};Tc.forEach(e=>e(r))},window.addEventListener("resize",Vo)}function cT(r){return Tc.add(r),Vo||uT(),()=>{Tc.delete(r),!Tc.size&&typeof Vo=="function"&&(window.removeEventListener("resize",Vo),Vo=void 0)}}function ip(r,e){return typeof r=="function"?cT(r):lT(r,e)}function z1(r,e){let n;const i=()=>{const{currentTime:o}=e,u=(o===null?0:o.value)/100;n!==u&&r(u),n=u};return He.preUpdate(i,!0),()=>Mr(i)}function fT(r){return sm(r)&&r.tagName==="svg"}function dT(...r){const e=!Array.isArray(r[0]),n=e?0:-1,i=r[0+n],o=r[1+n],l=r[2+n],u=r[3+n],c=Xp(o,l,u);return e?c(i):c}const hT=[...P1,jt,Xr],pT=r=>hT.find(C1(r)),zy=()=>({translate:0,scale:1,origin:0,originPoint:0}),Bo=()=>({x:zy(),y:zy()}),Oy=()=>({min:0,max:0}),Lt=()=>({x:Oy(),y:Oy()}),mT=new WeakMap;function hf(r){return r!==null&&typeof r=="object"&&typeof r.start=="function"}function Cl(r){return typeof r=="string"||Array.isArray(r)}const om=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],am=["initial",...om];function pf(r){return hf(r.animate)||am.some(e=>Cl(r[e]))}function O1(r){return!!(pf(r)||r.variants)}function gT(r,e,n){for(const i in e){const o=e[i],l=n[i];if(Zt(o))r.addValue(i,o);else if(Zt(l))r.addValue(i,$r(o,{owner:r}));else if(l!==o)if(r.hasValue(i)){const u=r.getValue(i);u.liveStyle===!0?u.jump(o):u.hasAnimated||u.set(o)}else{const u=r.getStaticValue(i);r.addValue(i,$r(u!==void 0?u:o,{owner:r}))}}for(const i in n)e[i]===void 0&&r.removeValue(i);return e}const sp={current:null},I1={current:!1},yT=typeof window<"u";function xT(){if(I1.current=!0,!!yT)if(window.matchMedia){const r=window.matchMedia("(prefers-reduced-motion)"),e=()=>sp.current=r.matches;r.addEventListener("change",e),e()}else sp.current=!1}const Iy=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];let $c={};function V1(r){$c=r}function vT(){return $c}class wT{scrapeMotionValuesFromProps(e,n,i){return{}}constructor({parent:e,props:n,presenceContext:i,reducedMotionConfig:o,skipAnimations:l,blockInitialAnimation:u,visualState:c},d={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=Gp,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const w=En.now();this.renderScheduledAt<w&&(this.renderScheduledAt=w,He.render(this.render,!1,!0))};const{latestValues:p,renderState:m}=c;this.latestValues=p,this.baseTarget={...p},this.initialValues=n.initial?{...p}:{},this.renderState=m,this.parent=e,this.props=n,this.presenceContext=i,this.depth=e?e.depth+1:0,this.reducedMotionConfig=o,this.skipAnimationsConfig=l,this.options=d,this.blockInitialAnimation=!!u,this.isControllingVariants=pf(n),this.isVariantNode=O1(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);const{willChange:x,...v}=this.scrapeMotionValuesFromProps(n,{},this);for(const w in v){const k=v[w];p[w]!==void 0&&Zt(k)&&k.set(p[w])}}mount(e){var n,i;if(this.hasBeenMounted)for(const o in this.initialValues)(n=this.values.get(o))==null||n.jump(this.initialValues[o]),this.latestValues[o]=this.initialValues[o];this.current=e,mT.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((o,l)=>this.bindToMotionValue(l,o)),this.reducedMotionConfig==="never"?this.shouldReduceMotion=!1:this.reducedMotionConfig==="always"?this.shouldReduceMotion=!0:(I1.current||xT(),this.shouldReduceMotion=sp.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,(i=this.parent)==null||i.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){var e;this.projection&&this.projection.unmount(),Mr(this.notifyUpdate),Mr(this.render),this.valueSubscriptions.forEach(n=>n()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),(e=this.parent)==null||e.removeChild(this);for(const n in this.events)this.events[n].clear();for(const n in this.features){const i=this.features[n];i&&(i.unmount(),i.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,n){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),n.accelerate&&w1.has(e)&&this.current instanceof HTMLElement){const{factory:u,keyframes:c,times:d,ease:p,duration:m}=n.accelerate,x=new x1({element:this.current,name:e,keyframes:c,times:d,ease:p,duration:lr(m)}),v=u(x);this.valueSubscriptions.set(e,()=>{v(),x.cancel()});return}const i=fa.has(e);i&&this.onBindTransform&&this.onBindTransform();const o=n.on("change",u=>{this.latestValues[e]=u,this.props.onUpdate&&He.preRender(this.notifyUpdate),i&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let l;typeof window<"u"&&window.MotionCheckAppearSync&&(l=window.MotionCheckAppearSync(this,e,n)),this.valueSubscriptions.set(e,()=>{o(),l&&l()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e="animation";for(e in $c){const n=$c[e];if(!n)continue;const{isEnabled:i,Feature:o}=n;if(!this.features[e]&&o&&i(this.props)&&(this.features[e]=new o(this)),this.features[e]){const l=this.features[e];l.isMounted?l.update():(l.mount(),l.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):Lt()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,n){this.latestValues[e]=n}update(e,n){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let i=0;i<Iy.length;i++){const o=Iy[i];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const l="on"+o,u=e[l];u&&(this.propEventSubscriptions[o]=this.on(o,u))}this.prevMotionValues=gT(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(e),()=>n.variantChildren.delete(e)}addValue(e,n){const i=this.values.get(e);n!==i&&(i&&this.removeValue(e),this.bindToMotionValue(e,n),this.values.set(e,n),this.latestValues[e]=n.get())}removeValue(e){this.values.delete(e);const n=this.valueSubscriptions.get(e);n&&(n(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,n){if(this.props.values&&this.props.values[e])return this.props.values[e];let i=this.values.get(e);return i===void 0&&n!==void 0&&(i=$r(n===null?void 0:n,{owner:this}),this.addValue(e,i)),i}readValue(e,n){let i=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return i!=null&&(typeof i=="string"&&(Ov(i)||Vv(i))?i=parseFloat(i):!pT(i)&&Xr.test(n)&&(i=j1(e,n)),this.setBaseTarget(e,Zt(i)?i.get():i)),Zt(i)?i.get():i}setBaseTarget(e,n){this.baseTarget[e]=n}getBaseTarget(e){var l;const{initial:n}=this.props;let i;if(typeof n=="string"||typeof n=="object"){const u=tm(this.props,n,(l=this.presenceContext)==null?void 0:l.custom);u&&(i=u[e])}if(n&&i!==void 0)return i;const o=this.getBaseTargetFromProps(this.props,e);return o!==void 0&&!Zt(o)?o:this.initialValues[e]!==void 0&&i===void 0?void 0:this.baseTarget[e]}on(e,n){return this.events[e]||(this.events[e]=new Op),this.events[e].add(n)}notify(e,...n){this.events[e]&&this.events[e].notify(...n)}scheduleRenderMicrotask(){ta.render(this.render)}}class B1 extends wT{constructor(){super(...arguments),this.KeyframeResolver=Xb}sortInstanceNodePosition(e,n){return e.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(e,n){const i=e.style;return i?i[n]:void 0}removeValueFromRenderState(e,{vars:n,style:i}){delete n[e],delete i[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:e}=this.props;Zt(e)&&(this.childSubscription=e.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}class xs{constructor(e){this.isMounted=!1,this.node=e}update(){}}function H1({top:r,left:e,right:n,bottom:i}){return{x:{min:e,max:n},y:{min:r,max:i}}}function _T({x:r,y:e}){return{top:e.min,right:r.max,bottom:e.max,left:r.min}}function ST(r,e){if(!e)return r;const n=e({x:r.left,y:r.top}),i=e({x:r.right,y:r.bottom});return{top:n.y,left:n.x,bottom:i.y,right:i.x}}function fh(r){return r===void 0||r===1}function op({scale:r,scaleX:e,scaleY:n}){return!fh(r)||!fh(e)||!fh(n)}function Os(r){return op(r)||W1(r)||r.z||r.rotate||r.rotateX||r.rotateY||r.skewX||r.skewY}function W1(r){return Vy(r.x)||Vy(r.y)}function Vy(r){return r&&r!=="0%"}function Yc(r,e,n){const i=r-n,o=e*i;return n+o}function By(r,e,n,i,o){return o!==void 0&&(r=Yc(r,o,i)),Yc(r,n,i)+e}function ap(r,e=0,n=1,i,o){r.min=By(r.min,e,n,i,o),r.max=By(r.max,e,n,i,o)}function U1(r,{x:e,y:n}){ap(r.x,e.translate,e.scale,e.originPoint),ap(r.y,n.translate,n.scale,n.originPoint)}const Hy=.999999999999,Wy=1.0000000000001;function kT(r,e,n,i=!1){var c;const o=n.length;if(!o)return;e.x=e.y=1;let l,u;for(let d=0;d<o;d++){l=n[d],u=l.projectionDelta;const{visualElement:p}=l.options;p&&p.props.style&&p.props.style.display==="contents"||(i&&l.options.layoutScroll&&l.scroll&&l!==l.root&&(ai(r.x,-l.scroll.offset.x),ai(r.y,-l.scroll.offset.y)),u&&(e.x*=u.x.scale,e.y*=u.y.scale,U1(r,u)),i&&Os(l.latestValues)&&Ec(r,l.latestValues,(c=l.layout)==null?void 0:c.layoutBox))}e.x<Wy&&e.x>Hy&&(e.x=1),e.y<Wy&&e.y>Hy&&(e.y=1)}function ai(r,e){r.min+=e,r.max+=e}function Uy(r,e,n,i,o=.5){const l=qe(r.min,r.max,o);ap(r,e,n,l,i)}function $y(r,e){return typeof r=="string"?parseFloat(r)/100*(e.max-e.min):r}function Ec(r,e,n){const i=n??r;Uy(r.x,$y(e.x,i.x),e.scaleX,e.scale,e.originX),Uy(r.y,$y(e.y,i.y),e.scaleY,e.scale,e.originY)}function $1(r,e){return H1(ST(r.getBoundingClientRect(),e))}function bT(r,e,n){const i=$1(r,n),{scroll:o}=e;return o&&(ai(i.x,o.offset.x),ai(i.y,o.offset.y)),i}const TT={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},ET=ca.length;function CT(r,e,n){let i="",o=!0;for(let u=0;u<ET;u++){const c=ca[u],d=r[c];if(d===void 0)continue;let p=!0;if(typeof d=="number")p=d===(c.startsWith("scale")?1:0);else{const m=parseFloat(d);p=c.startsWith("scale")?m===1:m===0}if(!p||n){const m=rp(d,Uc[c]);if(!p){o=!1;const x=TT[c]||c;i+=`${x}(${m}) `}n&&(e[c]=m)}}const l=r.pathRotation;return l&&(o=!1,i+=`rotate(${rp(l,Uc.pathRotation)}) `),i=i.trim(),n?i=n(e,o?"":i):o&&(i="none"),i}function lm(r,e,n){const{style:i,vars:o,transformOrigin:l}=r;let u=!1,c=!1;for(const d in e){const p=e[d];if(fa.has(d)){u=!0;continue}else if(e1(d)){o[d]=p;continue}else{const m=rp(p,Uc[d]);d.startsWith("origin")?(c=!0,l[d]=m):i[d]=m}}if(e.transform||(u||n?i.transform=CT(e,r.transform,n):i.transform&&(i.transform="none")),c){const{originX:d="50%",originY:p="50%",originZ:m=0}=l;i.transformOrigin=`${d} ${p} ${m}`}}function Y1(r,{style:e,vars:n},i,o){const l=r.style;let u;for(u in e)l[u]=e[u];o==null||o.applyProjectionStyles(l,i);for(u in n)l.setProperty(u,n[u])}function Yy(r,e){return e.max===e.min?0:r/(e.max-e.min)*100}const Ya={correct:(r,e)=>{if(!e.target)return r;if(typeof r=="string")if(le.test(r))r=parseFloat(r);else return r;const n=Yy(r,e.target.x),i=Yy(r,e.target.y);return`${n}% ${i}%`}},PT={correct:(r,{treeScale:e,projectionDelta:n})=>{const i=r,o=Xr.parse(r);if(o.length>5)return i;const l=Xr.createTransformer(r),u=typeof o[0]!="number"?1:0,c=n.x.scale*e.x,d=n.y.scale*e.y;o[0+u]/=c,o[1+u]/=d;const p=qe(c,d,.5);return typeof o[2+u]=="number"&&(o[2+u]/=p),typeof o[3+u]=="number"&&(o[3+u]/=p),l(o)}},lp={borderRadius:{...Ya,applyTo:[...rm]},borderTopLeftRadius:Ya,borderTopRightRadius:Ya,borderBottomLeftRadius:Ya,borderBottomRightRadius:Ya,boxShadow:PT};function X1(r,{layout:e,layoutId:n}){return fa.has(r)||r.startsWith("origin")||(e||n!==void 0)&&(!!lp[r]||r==="opacity")}function um(r,e,n){var u;const i=r.style,o=e==null?void 0:e.style,l={};if(!i)return l;for(const c in i)(Zt(i[c])||o&&Zt(o[c])||X1(c,r)||((u=n==null?void 0:n.getValue(c))==null?void 0:u.liveStyle)!==void 0)&&(l[c]=i[c]);return l}function MT(r){return window.getComputedStyle(r)}class jT extends B1{constructor(){super(...arguments),this.type="html",this.renderInstance=Y1}mount(e){ff(!!e.style),super.mount(e)}readValueFromInstance(e,n){var i;if(fa.has(n))return(i=this.projection)!=null&&i.isProjecting?Yh(n):qk(e,n);{const o=MT(e),l=(e1(n)?o.getPropertyValue(n):o[n])||0;return typeof l=="string"?l.trim():l}}measureInstanceViewportBox(e,{transformPagePoint:n}){return $1(e,n)}build(e,n,i){lm(e,n,i.transformTemplate)}scrapeMotionValuesFromProps(e,n,i){return um(e,n,i)}}const NT={offset:"stroke-dashoffset",array:"stroke-dasharray"},FT={offset:"strokeDashoffset",array:"strokeDasharray"};function AT(r,e,n=1,i=0,o=!0){r.pathLength=1;const l=o?NT:FT;r[l.offset]=`${-i}`,r[l.array]=`${e} ${n}`}const DT=["offsetDistance","offsetPath","offsetRotate","offsetAnchor"];function K1(r,{attrX:e,attrY:n,attrScale:i,pathLength:o,pathSpacing:l=1,pathOffset:u=0,...c},d,p,m){if(lm(r,c,p),d){r.style.viewBox&&(r.attrs.viewBox=r.style.viewBox);return}r.attrs=r.style,r.style={};const{attrs:x,style:v}=r;x.transform&&(v.transform=x.transform,delete x.transform),(v.transform||x.transformOrigin)&&(v.transformOrigin=x.transformOrigin??"50% 50%",delete x.transformOrigin),v.transform&&(v.transformBox=(m==null?void 0:m.transformBox)??"fill-box",delete x.transformBox);for(const w of DT)x[w]!==void 0&&(v[w]=x[w],delete x[w]);e!==void 0&&(x.x=e),n!==void 0&&(x.y=n),i!==void 0&&(x.scale=i),o!==void 0&&AT(x,o,l,u,!1)}const G1=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]),q1=r=>typeof r=="string"&&r.toLowerCase()==="svg";function RT(r,e,n,i){Y1(r,e,void 0,i);for(const o in e.attrs)r.setAttribute(G1.has(o)?o:nm(o),e.attrs[o])}function Q1(r,e,n){const i=um(r,e,n);for(const o in r)if(Zt(r[o])||Zt(e[o])){const l=ca.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;i[l]=r[o]}return i}class LT extends B1{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=Lt}getBaseTargetFromProps(e,n){return e[n]}readValueFromInstance(e,n){if(fa.has(n)){const i=M1(n);return i&&i.default||0}return n=G1.has(n)?n:nm(n),e.getAttribute(n)}scrapeMotionValuesFromProps(e,n,i){return Q1(e,n,i)}build(e,n,i){K1(e,n,this.isSVGTag,i.transformTemplate,i.style)}renderInstance(e,n,i,o){RT(e,n,i,o)}mount(e){this.isSVGTag=q1(e.tagName),super.mount(e)}}const zT=am.length;function Z1(r){if(!r)return;if(!r.isControllingVariants){const n=r.parent?Z1(r.parent)||{}:{};return r.props.initial!==void 0&&(n.initial=r.props.initial),n}const e={};for(let n=0;n<zT;n++){const i=am[n],o=r.props[i];(Cl(o)||o===!1)&&(e[i]=o)}return e}function J1(r,e){if(!Array.isArray(e))return!1;const n=e.length;if(n!==r.length)return!1;for(let i=0;i<n;i++)if(e[i]!==r[i])return!1;return!0}const OT=[...om].reverse(),IT=om.length;function VT(r){return e=>Promise.all(e.map(({animation:n,options:i})=>Lb(r,n,i)))}function BT(r){let e=VT(r),n=Xy(),i=!0,o=!1;const l=p=>(m,x)=>{var w;const v=Ks(r,x,p==="exit"?(w=r.presenceContext)==null?void 0:w.custom:void 0);if(v){const{transition:k,transitionEnd:S,...b}=v;m={...m,...b,...S}}return m};function u(p){e=p(r)}function c(p){const{props:m}=r,x=Z1(r.parent)||{},v=[],w=new Set;let k={},S=1/0;for(let C=0;C<IT;C++){const M=OT[C],j=n[M],P=m[M]!==void 0?m[M]:x[M],R=Cl(P),O=M===p?j.isActive:null;O===!1&&(S=C);let D=P===x[M]&&P!==m[M]&&R;if(D&&(i||o)&&r.manuallyAnimateOnMount&&(D=!1),j.protectedKeys={...k},!j.isActive&&O===null||!P&&!j.prevProp||hf(P)||typeof P=="boolean")continue;if(M==="exit"&&j.isActive&&O!==!0){j.prevResolvedValues&&(k={...k,...j.prevResolvedValues});continue}const I=HT(j.prevProp,P);let H=I||M===p&&j.isActive&&!D&&R||C>S&&R,z=!1;const J=Array.isArray(P)?P:[P];let Y=J.reduce(l(M),{});O===!1&&(Y={});const{prevResolvedValues:he={}}=j,se={...he,...Y},pe=U=>{H=!0,w.has(U)&&(z=!0,w.delete(U)),j.needsAnimating[U]=!0;const Q=r.getValue(U);Q&&(Q.liveStyle=!1)};for(const U in se){const Q=Y[U],E=he[U];if(k.hasOwnProperty(U))continue;let F=!1;Zh(Q)&&Zh(E)?F=!J1(Q,E)||I:F=Q!==E,F?Q!=null?pe(U):w.add(U):Q!==void 0&&w.has(U)?pe(U):j.protectedKeys[U]=!0}j.prevProp=P,j.prevResolvedValues=Y,j.isActive&&(k={...k,...Y}),(i||o)&&r.blockInitialAnimation&&(H=!1);const ce=D&&I;H&&(!ce||z)&&v.push(...J.map(U=>{const Q={type:M};if(typeof U=="string"&&(i||o)&&!ce&&r.manuallyAnimateOnMount&&r.parent){const{parent:E}=r,F=Ks(E,U);if(E.enteringChildren&&F){const{delayChildren:$}=F.transition||{};Q.delay=_1(E.enteringChildren,r,$)}}return{animation:U,options:Q}}))}if(w.size){const C={};if(typeof m.initial!="boolean"){const M=Ks(r,Array.isArray(m.initial)?m.initial[0]:m.initial);M&&M.transition&&(C.transition=M.transition)}w.forEach(M=>{const j=r.getBaseTarget(M),P=r.getValue(M);P&&(P.liveStyle=!0),C[M]=j??null}),v.push({animation:C})}let b=!!v.length;return i&&(m.initial===!1||m.initial===m.animate)&&!r.manuallyAnimateOnMount&&(b=!1),i=!1,o=!1,b?e(v):Promise.resolve()}function d(p,m){var v;if(n[p].isActive===m)return Promise.resolve();(v=r.variantChildren)==null||v.forEach(w=>{var k;return(k=w.animationState)==null?void 0:k.setActive(p,m)}),n[p].isActive=m;const x=c(p);for(const w in n)n[w].protectedKeys={};return x}return{animateChanges:c,setActive:d,setAnimateFunction:u,getState:()=>n,reset:()=>{n=Xy(),o=!0}}}function HT(r,e){return typeof e=="string"?e!==r:Array.isArray(e)?!J1(e,r):!1}function Rs(r=!1){return{isActive:r,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Xy(){return{animate:Rs(!0),whileInView:Rs(),whileHover:Rs(),whileTap:Rs(),whileDrag:Rs(),whileFocus:Rs(),exit:Rs()}}function up(r,e){r.min=e.min,r.max=e.max}function Hr(r,e){up(r.x,e.x),up(r.y,e.y)}function Ky(r,e){r.translate=e.translate,r.scale=e.scale,r.originPoint=e.originPoint,r.origin=e.origin}const ew=1e-4,WT=1-ew,UT=1+ew,tw=.01,$T=0-tw,YT=0+tw;function Cn(r){return r.max-r.min}function XT(r,e,n){return Math.abs(r-e)<=n}function Gy(r,e,n,i=.5){r.origin=i,r.originPoint=qe(e.min,e.max,r.origin),r.scale=Cn(n)/Cn(e),r.translate=qe(n.min,n.max,r.origin)-r.originPoint,(r.scale>=WT&&r.scale<=UT||isNaN(r.scale))&&(r.scale=1),(r.translate>=$T&&r.translate<=YT||isNaN(r.translate))&&(r.translate=0)}function hl(r,e,n,i){Gy(r.x,e.x,n.x,i?i.originX:void 0),Gy(r.y,e.y,n.y,i?i.originY:void 0)}function qy(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=o+e.min,r.max=r.min+Cn(e)}function KT(r,e,n,i){qy(r.x,e.x,n.x,i==null?void 0:i.x),qy(r.y,e.y,n.y,i==null?void 0:i.y)}function Qy(r,e,n,i=0){const o=i?qe(n.min,n.max,i):n.min;r.min=e.min-o,r.max=r.min+Cn(e)}function Xc(r,e,n,i){Qy(r.x,e.x,n.x,i==null?void 0:i.x),Qy(r.y,e.y,n.y,i==null?void 0:i.y)}function Zy(r,e,n,i,o){return r-=e,r=Yc(r,1/n,i),o!==void 0&&(r=Yc(r,1/o,i)),r}function GT(r,e=0,n=1,i=.5,o,l=r,u=r){if(fi.test(e)&&(e=parseFloat(e),e=qe(u.min,u.max,e/100)-u.min),typeof e!="number")return;let c=qe(l.min,l.max,i);r===l&&(c-=e),r.min=Zy(r.min,e,n,c,o),r.max=Zy(r.max,e,n,c,o)}function Jy(r,e,[n,i,o],l,u){GT(r,e[n],e[i],e[o],e.scale,l,u)}const qT=["x","scaleX","originX"],QT=["y","scaleY","originY"];function ex(r,e,n,i){Jy(r.x,e,qT,n?n.x:void 0,i?i.x:void 0),Jy(r.y,e,QT,n?n.y:void 0,i?i.y:void 0)}function tx(r){return r.translate===0&&r.scale===1}function nw(r){return tx(r.x)&&tx(r.y)}function nx(r,e){return r.min===e.min&&r.max===e.max}function ZT(r,e){return nx(r.x,e.x)&&nx(r.y,e.y)}function rx(r,e){return Math.round(r.min)===Math.round(e.min)&&Math.round(r.max)===Math.round(e.max)}function rw(r,e){return rx(r.x,e.x)&&rx(r.y,e.y)}function ix(r){return Cn(r.x)/Cn(r.y)}function sx(r,e){return r.translate===e.translate&&r.scale===e.scale&&r.originPoint===e.originPoint}function ii(r){return[r("x"),r("y")]}function JT(r,e,n){let i="";const o=r.x.translate/e.x,l=r.y.translate/e.y,u=(n==null?void 0:n.z)||0;if((o||l||u)&&(i=`translate3d(${o}px, ${l}px, ${u}px) `),(e.x!==1||e.y!==1)&&(i+=`scale(${1/e.x}, ${1/e.y}) `),n){const{transformPerspective:p,rotate:m,pathRotation:x,rotateX:v,rotateY:w,skewX:k,skewY:S}=n;p&&(i=`perspective(${p}px) ${i}`),m&&(i+=`rotate(${m}deg) `),x&&(i+=`rotate(${x}deg) `),v&&(i+=`rotateX(${v}deg) `),w&&(i+=`rotateY(${w}deg) `),k&&(i+=`skewX(${k}deg) `),S&&(i+=`skewY(${S}deg) `)}const c=r.x.scale*e.x,d=r.y.scale*e.y;return(c!==1||d!==1)&&(i+=`scale(${c}, ${d})`),i||"none"}const eE=rm.length,ox=r=>typeof r=="string"?parseFloat(r):r,ax=r=>typeof r=="number"||le.test(r);function tE(r,e,n,i,o,l){o?(r.opacity=qe(0,n.opacity??1,nE(i)),r.opacityExit=qe(e.opacity??1,0,rE(i))):l&&(r.opacity=qe(e.opacity??1,n.opacity??1,i));for(let u=0;u<eE;u++){const c=rm[u];let d=lx(e,c),p=lx(n,c);if(d===void 0&&p===void 0)continue;d||(d=0),p||(p=0),d===0||p===0||ax(d)===ax(p)?(r[c]=Math.max(qe(ox(d),ox(p),i),0),(fi.test(p)||fi.test(d))&&(r[c]+="%")):r[c]=p}(e.rotate||n.rotate)&&(r.rotate=qe(e.rotate||0,n.rotate||0,i))}function lx(r,e){return r[e]!==void 0?r[e]:r.borderRadius}const nE=iw(0,.5,Kv),rE=iw(.5,.95,Bn);function iw(r,e,n){return i=>i<r?0:i>e?1:n(Jo(r,e,i))}function iE(r,e,n){const i=Zt(r)?r:$r(r);return i.start(em("",i,e,n)),i.animation}function Pl(r,e,n,i={passive:!0}){return r.addEventListener(e,n,i),()=>r.removeEventListener(e,n,i)}const sE=(r,e)=>r.depth-e.depth;class oE{constructor(){this.children=[],this.isDirty=!1}add(e){zp(this.children,e),this.isDirty=!0}remove(e){Ic(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(sE),this.isDirty=!1,this.children.forEach(e)}}function aE(r,e){const n=En.now(),i=({timestamp:o})=>{const l=o-n;l>=e&&(Mr(i),r(l-e))};return He.setup(i,!0),()=>Mr(i)}function Cc(r){return Zt(r)?r.get():r}class lE{constructor(){this.members=[]}add(e){zp(this.members,e);for(let n=this.members.length-1;n>=0;n--){const i=this.members[n];if(i===e||i===this.lead||i===this.prevLead)continue;const o=i.instance;(!o||o.isConnected===!1)&&!i.snapshot&&(Ic(this.members,i),i.unmount())}e.scheduleRender()}remove(e){if(Ic(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(e){var n;for(let i=this.members.indexOf(e)-1;i>=0;i--){const o=this.members[i];if(o.isPresent!==!1&&((n=o.instance)==null?void 0:n.isConnected)!==!1)return this.promote(o),!0}return!1}promote(e,n){var o;const i=this.lead;if(e!==i&&(this.prevLead=i,this.lead=e,e.show(),i)){i.updateSnapshot(),e.scheduleRender();const{layoutDependency:l}=i.options,{layoutDependency:u}=e.options;(l===void 0||l!==u)&&(e.resumeFrom=i,n&&(i.preserveOpacity=!0),i.snapshot&&(e.snapshot=i.snapshot,e.snapshot.latestValues=i.animationValues||i.latestValues),(o=e.root)!=null&&o.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&i.hide()}}exitAnimationComplete(){this.members.forEach(e=>{var n,i,o,l,u;(i=(n=e.options).onExitComplete)==null||i.call(n),(u=(o=e.resumingFrom)==null?void 0:(l=o.options).onExitComplete)==null||u.call(l)})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){var e;(e=this.lead)!=null&&e.snapshot&&(this.lead.snapshot=void 0)}}const Pc={hasAnimatedSinceResize:!0,hasEverUpdated:!1},dh=["","X","Y","Z"],uE=1e3;let cE=0;function hh(r,e,n,i){const{latestValues:o}=e;o[r]&&(n[r]=o[r],e.setStaticValue(r,0),i&&(i[r]=0))}function sw(r){if(r.hasCheckedOptimisedAppear=!0,r.root===r)return;const{visualElement:e}=r.options;if(!e)return;const n=T1(e);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:o,layoutId:l}=r.options;window.MotionCancelOptimisedAnimation(n,"transform",He,!(o||l))}const{parent:i}=r;i&&!i.hasCheckedOptimisedAppear&&sw(i)}function ow({attachResizeListener:r,defaultParent:e,measureScroll:n,checkIsScrollRoot:i,resetTransform:o}){return class{constructor(u={},c=e==null?void 0:e()){this.id=cE++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(hE),this.nodes.forEach(vE),this.nodes.forEach(wE),this.nodes.forEach(pE)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=u,this.root=c?c.root||c:this,this.path=c?[...c.path,c]:[],this.parent=c,this.depth=c?c.depth+1:0;for(let d=0;d<this.path.length;d++)this.path[d].shouldResetTransform=!0;this.root===this&&(this.nodes=new oE)}addEventListener(u,c){return this.eventHandlers.has(u)||this.eventHandlers.set(u,new Op),this.eventHandlers.get(u).add(c)}notifyListeners(u,...c){const d=this.eventHandlers.get(u);d&&d.notify(...c)}hasListeners(u){return this.eventHandlers.has(u)}mount(u){if(this.instance)return;this.isSVG=sm(u)&&!fT(u),this.instance=u;const{layoutId:c,layout:d,visualElement:p}=this.options;if(p&&!p.current&&p.mount(u),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(d||c)&&(this.isLayoutDirty=!0),r){let m,x=0;const v=()=>this.root.updateBlockedByResize=!1;He.read(()=>{x=window.innerWidth}),r(u,()=>{const w=window.innerWidth;w!==x&&(x=w,this.root.updateBlockedByResize=!0,m&&m(),m=aE(v,250),Pc.hasAnimatedSinceResize&&(Pc.hasAnimatedSinceResize=!1,this.nodes.forEach(fx)))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&p&&(c||d)&&this.addEventListener("didUpdate",({delta:m,hasLayoutChanged:x,hasRelativeLayoutChanged:v,layout:w})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const k=this.options.transition||p.getDefaultTransition()||TE,{onLayoutAnimationStart:S,onLayoutAnimationComplete:b}=p.getProps(),C=!this.targetLayout||!rw(this.targetLayout,w),M=!x&&v;if(this.options.layoutRoot||this.resumeFrom||M||x&&(C||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const j={...Jp(k,"layout"),onPlay:S,onComplete:b};(p.shouldReduceMotion||this.options.layoutRoot)&&(j.delay=0,j.type=!1),this.startAnimation(j),this.setAnimationOrigin(m,M,j.path)}else x||fx(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=w})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const u=this.getStack();u&&u.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Mr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(_E),this.animationId++)}getTransformTemplate(){const{visualElement:u}=this.options;return u&&u.getProps().transformTemplate}willUpdate(u=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&sw(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let m=0;m<this.path.length;m++){const x=this.path[m];x.shouldResetTransform=!0,(typeof x.latestValues.x=="string"||typeof x.latestValues.y=="string")&&(x.isLayoutDirty=!0),x.updateScroll("snapshot"),x.options.layoutRoot&&x.willUpdate(!1)}const{layoutId:c,layout:d}=this.options;if(c===void 0&&!d)return;const p=this.getTransformTemplate();this.prevTransformTemplateValue=p?p(this.latestValues,""):void 0,this.updateSnapshot(),u&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){const d=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),d&&this.nodes.forEach(gE),this.nodes.forEach(ux);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(cx);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(yE),this.nodes.forEach(xE),this.nodes.forEach(fE),this.nodes.forEach(dE)):this.nodes.forEach(cx),this.clearAllSnapshots();const c=En.now();Xt.delta=Kr(0,1e3/60,c-Xt.timestamp),Xt.timestamp=c,Xt.isProcessing=!0,ih.update.process(Xt),ih.preRender.process(Xt),ih.render.process(Xt),Xt.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,ta.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(mE),this.sharedNodes.forEach(SE)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,He.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){He.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Cn(this.snapshot.measuredBox.x)&&!Cn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let d=0;d<this.path.length;d++)this.path[d].updateScroll();const u=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||(this.layoutCorrected=Lt()),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:c}=this.options;c&&c.notify("LayoutMeasure",this.layout.layoutBox,u?u.layoutBox:void 0)}updateScroll(u="measure"){let c=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===u&&(c=!1),c&&this.instance){const d=i(this.instance);this.scroll={animationId:this.root.animationId,phase:u,isRoot:d,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:d}}}resetTransform(){if(!o)return;const u=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,c=this.projectionDelta&&!nw(this.projectionDelta),d=this.getTransformTemplate(),p=d?d(this.latestValues,""):void 0,m=p!==this.prevTransformTemplateValue;u&&this.instance&&(c||Os(this.latestValues)||m)&&(o(this.instance,p),this.shouldResetTransform=!1,this.scheduleRender())}measure(u=!0){const c=this.measurePageBox();let d=this.removeElementScroll(c);return u&&(d=this.removeTransform(d)),EE(d),{animationId:this.root.animationId,measuredBox:c,layoutBox:d,latestValues:{},source:this.id}}measurePageBox(){var p;const{visualElement:u}=this.options;if(!u)return Lt();const c=u.measureViewportBox();if(!(((p=this.scroll)==null?void 0:p.wasRoot)||this.path.some(CE))){const{scroll:m}=this.root;m&&(ai(c.x,m.offset.x),ai(c.y,m.offset.y))}return c}removeElementScroll(u){var d;const c=Lt();if(Hr(c,u),(d=this.scroll)!=null&&d.wasRoot)return c;for(let p=0;p<this.path.length;p++){const m=this.path[p],{scroll:x,options:v}=m;m!==this.root&&x&&v.layoutScroll&&(x.wasRoot&&Hr(c,u),ai(c.x,x.offset.x),ai(c.y,x.offset.y))}return c}applyTransform(u,c=!1,d){var m,x;const p=d||Lt();Hr(p,u);for(let v=0;v<this.path.length;v++){const w=this.path[v];!c&&w.options.layoutScroll&&w.scroll&&w!==w.root&&(ai(p.x,-w.scroll.offset.x),ai(p.y,-w.scroll.offset.y)),Os(w.latestValues)&&Ec(p,w.latestValues,(m=w.layout)==null?void 0:m.layoutBox)}return Os(this.latestValues)&&Ec(p,this.latestValues,(x=this.layout)==null?void 0:x.layoutBox),p}removeTransform(u){var d;const c=Lt();Hr(c,u);for(let p=0;p<this.path.length;p++){const m=this.path[p];if(!Os(m.latestValues))continue;let x;m.instance&&(op(m.latestValues)&&m.updateSnapshot(),x=Lt(),Hr(x,m.measurePageBox())),ex(c,m.latestValues,(d=m.snapshot)==null?void 0:d.layoutBox,x)}return Os(this.latestValues)&&ex(c,this.latestValues),c}setTargetDelta(u){this.targetDelta=u,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(u){this.options={...this.options,...u,crossfade:u.crossfade!==void 0?u.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Xt.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(u=!1){var w;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const d=!!this.resumingFrom||this!==c;if(!(u||d&&this.isSharedProjectionDirty||this.isProjectionDirty||(w=this.parent)!=null&&w.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:m,layoutId:x}=this.options;if(!this.layout||!(m||x))return;this.resolvedRelativeTargetAt=Xt.timestamp;const v=this.getClosestProjectingParent();v&&this.linkedParentVersion!==v.layoutVersion&&!v.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&v&&v.layout?this.createRelativeTarget(v,this.layout.layoutBox,v.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=Lt(),this.targetWithTransforms=Lt()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),KT(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):Hr(this.target,this.layout.layoutBox),U1(this.target,this.targetDelta)):Hr(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&v&&!!v.resumingFrom==!!this.resumingFrom&&!v.options.layoutScroll&&v.target&&this.animationProgress!==1?this.createRelativeTarget(v,this.target,v.target):this.relativeParent=this.relativeTarget=void 0))}getClosestProjectingParent(){if(!(!this.parent||op(this.parent.latestValues)||W1(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(u,c,d){this.relativeParent=u,this.linkedParentVersion=u.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=Lt(),this.relativeTargetOrigin=Lt(),Xc(this.relativeTargetOrigin,c,d,this.options.layoutAnchor||void 0),Hr(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){var k;const u=this.getLead(),c=!!this.resumingFrom||this!==u;let d=!0;if((this.isProjectionDirty||(k=this.parent)!=null&&k.isProjectionDirty)&&(d=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(d=!1),this.resolvedRelativeTargetAt===Xt.timestamp&&(d=!1),d)return;const{layout:p,layoutId:m}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(p||m))return;Hr(this.layoutCorrected,this.layout.layoutBox);const x=this.treeScale.x,v=this.treeScale.y;kT(this.layoutCorrected,this.treeScale,this.path,c),u.layout&&!u.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(u.target=u.layout.layoutBox,u.targetWithTransforms=Lt());const{target:w}=u;if(!w){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(Ky(this.prevProjectionDelta.x,this.projectionDelta.x),Ky(this.prevProjectionDelta.y,this.projectionDelta.y)),hl(this.projectionDelta,this.layoutCorrected,w,this.latestValues),(this.treeScale.x!==x||this.treeScale.y!==v||!sx(this.projectionDelta.x,this.prevProjectionDelta.x)||!sx(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",w))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(u=!0){var c;if((c=this.options.visualElement)==null||c.scheduleRender(),u){const d=this.getStack();d&&d.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Bo(),this.projectionDelta=Bo(),this.projectionDeltaWithTransform=Bo()}setAnimationOrigin(u,c=!1,d){const p=this.snapshot,m=p?p.latestValues:{},x={...this.latestValues},v=Bo();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!c;const w=Lt(),k=p?p.source:void 0,S=this.layout?this.layout.source:void 0,b=k!==S,C=this.getStack(),M=!C||C.members.length<=1,j=!!(b&&!M&&this.options.crossfade===!0&&!this.path.some(bE));this.animationProgress=0;let P;const R=d==null?void 0:d.interpolateProjection(u);this.mixTargetDelta=O=>{const D=O/1e3,I=R==null?void 0:R(D);I?(v.x.translate=I.x,v.x.scale=qe(u.x.scale,1,D),v.x.origin=u.x.origin,v.x.originPoint=u.x.originPoint,v.y.translate=I.y,v.y.scale=qe(u.y.scale,1,D),v.y.origin=u.y.origin,v.y.originPoint=u.y.originPoint):(dx(v.x,u.x,D),dx(v.y,u.y,D)),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(Xc(w,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),kE(this.relativeTarget,this.relativeTargetOrigin,w,D),P&&ZT(this.relativeTarget,P)&&(this.isProjectionDirty=!1),P||(P=Lt()),Hr(P,this.relativeTarget)),b&&(this.animationValues=x,tE(x,m,this.latestValues,D,j,M)),I&&I.rotate!==void 0&&(this.animationValues||(this.animationValues=x),this.animationValues.pathRotation=I.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=D},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(u){var c,d,p;this.notifyListeners("animationStart"),(c=this.currentAnimation)==null||c.stop(),(p=(d=this.resumingFrom)==null?void 0:d.currentAnimation)==null||p.stop(),this.pendingAnimation&&(Mr(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=He.update(()=>{Pc.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=$r(0)),this.motionValue.jump(0,!1),this.currentAnimation=iE(this.motionValue,[0,1e3],{...u,velocity:0,isSync:!0,onUpdate:m=>{this.mixTargetDelta(m),u.onUpdate&&u.onUpdate(m)},onComplete:()=>{u.onComplete&&u.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const u=this.getStack();u&&u.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(uE),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const u=this.getLead();let{targetWithTransforms:c,target:d,layout:p,latestValues:m}=u;if(!(!c||!d||!p)){if(this!==u&&this.layout&&p&&aw(this.options.animationType,this.layout.layoutBox,p.layoutBox)){d=this.target||Lt();const x=Cn(this.layout.layoutBox.x);d.x.min=u.target.x.min,d.x.max=d.x.min+x;const v=Cn(this.layout.layoutBox.y);d.y.min=u.target.y.min,d.y.max=d.y.min+v}Hr(c,d),Ec(c,m),hl(this.projectionDeltaWithTransform,this.layoutCorrected,c,m)}}registerSharedNode(u,c){this.sharedNodes.has(u)||this.sharedNodes.set(u,new lE),this.sharedNodes.get(u).add(c);const p=c.options.initialPromotionConfig;c.promote({transition:p?p.transition:void 0,preserveFollowOpacity:p&&p.shouldPreserveFollowOpacity?p.shouldPreserveFollowOpacity(c):void 0})}isLead(){const u=this.getStack();return u?u.lead===this:!0}getLead(){var c;const{layoutId:u}=this.options;return u?((c=this.getStack())==null?void 0:c.lead)||this:this}getPrevLead(){var c;const{layoutId:u}=this.options;return u?(c=this.getStack())==null?void 0:c.prevLead:void 0}getStack(){const{layoutId:u}=this.options;if(u)return this.root.sharedNodes.get(u)}promote({needsReset:u,transition:c,preserveFollowOpacity:d}={}){const p=this.getStack();p&&p.promote(this,d),u&&(this.projectionDelta=void 0,this.needsReset=!0),c&&this.setOptions({transition:c})}relegate(){const u=this.getStack();return u?u.relegate(this):!1}resetSkewAndRotation(){const{visualElement:u}=this.options;if(!u)return;let c=!1;const{latestValues:d}=u;if((d.z||d.rotate||d.rotateX||d.rotateY||d.rotateZ||d.skewX||d.skewY)&&(c=!0),!c)return;const p={};d.z&&hh("z",u,p,this.animationValues);for(let m=0;m<dh.length;m++)hh(`rotate${dh[m]}`,u,p,this.animationValues),hh(`skew${dh[m]}`,u,p,this.animationValues);u.render();for(const m in p)u.setStaticValue(m,p[m]),this.animationValues&&(this.animationValues[m]=p[m]);u.scheduleRender()}applyProjectionStyles(u,c){if(!this.instance||this.isSVG)return;if(!this.isVisible){u.visibility="hidden";return}const d=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,u.visibility="",u.opacity="",u.pointerEvents=Cc(c==null?void 0:c.pointerEvents)||"",u.transform=d?d(this.latestValues,""):"none";return}const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){this.options.layoutId&&(u.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,u.pointerEvents=Cc(c==null?void 0:c.pointerEvents)||""),this.hasProjected&&!Os(this.latestValues)&&(u.transform=d?d({},""):"none",this.hasProjected=!1);return}u.visibility="";const m=p.animationValues||p.latestValues;this.applyTransformsToTarget();let x=JT(this.projectionDeltaWithTransform,this.treeScale,m);d&&(x=d(m,x)),u.transform=x;const{x:v,y:w}=this.projectionDelta;u.transformOrigin=`${v.origin*100}% ${w.origin*100}% 0`,p.animationValues?u.opacity=p===this?m.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:m.opacityExit:u.opacity=p===this?m.opacity!==void 0?m.opacity:"":m.opacityExit!==void 0?m.opacityExit:0;for(const k in lp){if(m[k]===void 0)continue;const{correct:S,applyTo:b,isCSSVariable:C}=lp[k],M=x==="none"?m[k]:S(m[k],p);if(b){const j=b.length;for(let P=0;P<j;P++)u[b[P]]=M}else C?this.options.visualElement.renderState.vars[k]=M:u[k]=M}this.options.layoutId&&(u.pointerEvents=p===this?Cc(c==null?void 0:c.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(u=>{var c;return(c=u.currentAnimation)==null?void 0:c.stop()}),this.root.nodes.forEach(ux),this.root.sharedNodes.clear()}}}function fE(r){r.updateLayout()}function dE(r){var n;const e=((n=r.resumeFrom)==null?void 0:n.snapshot)||r.snapshot;if(r.isLead()&&r.layout&&e&&r.hasListeners("didUpdate")){const{layoutBox:i,measuredBox:o}=r.layout,{animationType:l}=r.options,u=e.source!==r.layout.source;if(l==="size")ii(x=>{const v=u?e.measuredBox[x]:e.layoutBox[x],w=Cn(v);v.min=i[x].min,v.max=v.min+w});else if(l==="x"||l==="y"){const x=l==="x"?"y":"x";up(u?e.measuredBox[x]:e.layoutBox[x],i[x])}else aw(l,e.layoutBox,i)&&ii(x=>{const v=u?e.measuredBox[x]:e.layoutBox[x],w=Cn(i[x]);v.max=v.min+w,r.relativeTarget&&!r.currentAnimation&&(r.isProjectionDirty=!0,r.relativeTarget[x].max=r.relativeTarget[x].min+w)});const c=Bo();hl(c,i,e.layoutBox);const d=Bo();u?hl(d,r.applyTransform(o,!0),e.measuredBox):hl(d,i,e.layoutBox);const p=!nw(c);let m=!1;if(!r.resumeFrom){const x=r.getClosestProjectingParent();if(x&&!x.resumeFrom){const{snapshot:v,layout:w}=x;if(v&&w){const k=r.options.layoutAnchor||void 0,S=Lt();Xc(S,e.layoutBox,v.layoutBox,k);const b=Lt();Xc(b,i,w.layoutBox,k),rw(S,b)||(m=!0),x.options.layoutRoot&&(r.relativeTarget=b,r.relativeTargetOrigin=S,r.relativeParent=x)}}}r.notifyListeners("didUpdate",{layout:i,snapshot:e,delta:d,layoutDelta:c,hasLayoutChanged:p,hasRelativeLayoutChanged:m})}else if(r.isLead()){const{onExitComplete:i}=r.options;i&&i()}r.options.transition=void 0}function hE(r){r.parent&&(r.isProjecting()||(r.isProjectionDirty=r.parent.isProjectionDirty),r.isSharedProjectionDirty||(r.isSharedProjectionDirty=!!(r.isProjectionDirty||r.parent.isProjectionDirty||r.parent.isSharedProjectionDirty)),r.isTransformDirty||(r.isTransformDirty=r.parent.isTransformDirty))}function pE(r){r.isProjectionDirty=r.isSharedProjectionDirty=r.isTransformDirty=!1}function mE(r){r.clearSnapshot()}function ux(r){r.clearMeasurements()}function gE(r){r.isLayoutDirty=!0,r.updateLayout()}function cx(r){r.isLayoutDirty=!1}function yE(r){r.isAnimationBlocked&&r.layout&&!r.isLayoutDirty&&(r.snapshot=r.layout,r.isLayoutDirty=!0)}function xE(r){const{visualElement:e}=r.options;e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),r.resetTransform()}function fx(r){r.finishAnimation(),r.targetDelta=r.relativeTarget=r.target=void 0,r.isProjectionDirty=!0}function vE(r){r.resolveTargetDelta()}function wE(r){r.calcProjection()}function _E(r){r.resetSkewAndRotation()}function SE(r){r.removeLeadSnapshot()}function dx(r,e,n){r.translate=qe(e.translate,0,n),r.scale=qe(e.scale,1,n),r.origin=e.origin,r.originPoint=e.originPoint}function hx(r,e,n,i){r.min=qe(e.min,n.min,i),r.max=qe(e.max,n.max,i)}function kE(r,e,n,i){hx(r.x,e.x,n.x,i),hx(r.y,e.y,n.y,i)}function bE(r){return r.animationValues&&r.animationValues.opacityExit!==void 0}const TE={duration:.45,ease:[.4,0,.1,1]},px=r=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(r),mx=px("applewebkit/")&&!px("chrome/")?Math.round:Bn;function gx(r){r.min=mx(r.min),r.max=mx(r.max)}function EE(r){gx(r.x),gx(r.y)}function aw(r,e,n){return r==="position"||r==="preserve-aspect"&&!XT(ix(e),ix(n),.2)}function CE(r){var e;return r!==r.root&&((e=r.scroll)==null?void 0:e.wasRoot)}const PE=ow({attachResizeListener:(r,e)=>Pl(r,"resize",e),measureScroll:()=>{var r,e;return{x:document.documentElement.scrollLeft||((r=document.body)==null?void 0:r.scrollLeft)||0,y:document.documentElement.scrollTop||((e=document.body)==null?void 0:e.scrollTop)||0}},checkIsScrollRoot:()=>!0}),ph={current:void 0},lw=ow({measureScroll:r=>({x:r.scrollLeft,y:r.scrollTop}),defaultParent:()=>{if(!ph.current){const r=new PE({});r.mount(window),r.setOptions({layoutScroll:!0}),ph.current=r}return ph.current},resetTransform:(r,e)=>{r.style.transform=e!==void 0?e:"none"},checkIsScrollRoot:r=>window.getComputedStyle(r).position==="fixed"}),na=G.createContext({transformPagePoint:r=>r,isStatic:!1,reducedMotion:"never"});function yx(r,e){if(typeof r=="function")return r(e);r!=null&&(r.current=e)}function ME(...r){return e=>{let n=!1;const i=r.map(o=>{const l=yx(o,e);return!n&&typeof l=="function"&&(n=!0),l});if(n)return()=>{for(let o=0;o<i.length;o++){const l=i[o];typeof l=="function"?l():yx(r[o],null)}}}}function jE(...r){return G.useCallback(ME(...r),r)}class NE extends G.Component{getSnapshotBeforeUpdate(e){const n=this.props.childRef.current;if(dl(n)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const i=n.offsetParent,o=dl(i)&&i.offsetWidth||0,l=dl(i)&&i.offsetHeight||0,u=getComputedStyle(n),c=this.props.sizeRef.current;c.height=parseFloat(u.height),c.width=parseFloat(u.width),c.top=n.offsetTop,c.left=n.offsetLeft,c.right=o-c.width-c.left,c.bottom=l-c.height-c.top,c.direction=u.direction}return null}componentDidUpdate(){}render(){return this.props.children}}function FE({children:r,isPresent:e,anchorX:n,anchorY:i,root:o,pop:l}){var v;const u=G.useId(),c=G.useRef(null),d=G.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:p}=G.useContext(na),m=l!==!1?((v=r.props)==null?void 0:v.ref)??(r==null?void 0:r.ref):void 0,x=jE(c,m);return G.useInsertionEffect(()=>{const{width:w,height:k,top:S,left:b,right:C,bottom:M,direction:j}=d.current;if(e||l===!1||!c.current||!w||!k)return;const P=j==="rtl",R=n==="left"?P?`right: ${C}`:`left: ${b}`:P?`left: ${b}`:`right: ${C}`,O=i==="bottom"?`bottom: ${M}`:`top: ${S}`;c.current.dataset.motionPopId=u;const D=document.createElement("style");p&&(D.nonce=p);const I=o??document.head;return I.appendChild(D),D.sheet&&D.sheet.insertRule(`
          [data-motion-pop-id="${u}"] {
            position: absolute !important;
            width: ${w}px !important;
            height: ${k}px !important;
            ${R}px !important;
            ${O}px !important;
          }
        `),()=>{var H;(H=c.current)==null||H.removeAttribute("data-motion-pop-id"),I.contains(D)&&I.removeChild(D)}},[e]),y.jsx(NE,{isPresent:e,childRef:c,sizeRef:d,pop:l,children:l===!1?r:G.cloneElement(r,{ref:x})})}const AE=({children:r,initial:e,isPresent:n,onExitComplete:i,custom:o,presenceAffectsLayout:l,mode:u,anchorX:c,anchorY:d,root:p})=>{const m=ji(DE),x=G.useId(),v=G.useRef(n),w=G.useRef(i);Vl(()=>{v.current=n,w.current=i});let k=!0,S=G.useMemo(()=>(k=!1,{id:x,initial:e,isPresent:n,custom:o,onExitComplete:b=>{m.set(b,!0);for(const C of m.values())if(!C)return;i&&i()},register:b=>(m.set(b,!1),()=>{var C;m.delete(b),!v.current&&!m.size&&((C=w.current)==null||C.call(w))})}),[n,m,i]);return l&&k&&(S={...S}),G.useMemo(()=>{m.forEach((b,C)=>m.set(C,!1))},[n]),G.useEffect(()=>{!n&&!m.size&&i&&i()},[n]),r=y.jsx(FE,{pop:u==="popLayout",isPresent:n,anchorX:c,anchorY:d,root:p,children:r}),y.jsx(cf.Provider,{value:S,children:r})};function DE(){return new Map}function uw(r=!0){const e=G.useContext(cf);if(e===null)return[!0,null];const{isPresent:n,onExitComplete:i,register:o}=e,l=G.useId();G.useEffect(()=>{if(r)return o(l)},[r]);const u=G.useCallback(()=>r&&i&&i(l),[l,i,r]);return!n&&i?[!1,u]:[!0]}const Zu=r=>r.key||"";function xx(r){const e=[];return G.Children.forEach(r,n=>{G.isValidElement(n)&&e.push(n)}),e}const Ja=({children:r,custom:e,initial:n=!0,onExitComplete:i,presenceAffectsLayout:o=!0,mode:l="sync",propagate:u=!1,anchorX:c="left",anchorY:d="top",root:p})=>{const[m,x]=uw(u),v=G.useMemo(()=>xx(r),[r]),w=u&&!m?[]:v.map(Zu),k=G.useRef(!0),S=G.useRef(v),b=ji(()=>new Map),C=G.useRef(new Set),[M,j]=G.useState(v),[P,R]=G.useState(v);Vl(()=>{k.current=!1,S.current=v;for(let I=0;I<P.length;I++){const H=Zu(P[I]);w.includes(H)?(b.delete(H),C.current.delete(H)):b.get(H)!==!0&&b.set(H,!1)}},[P,w.length,w.join("-")]);const O=[];if(v!==M){let I=[...v];for(let H=0;H<P.length;H++){const z=P[H],J=Zu(z);w.includes(J)||(I.splice(H,0,z),O.push(z))}return l==="wait"&&O.length&&(I=O),R(xx(I)),j(v),null}const{forceRender:D}=G.useContext(Lp);return y.jsx(y.Fragment,{children:P.map(I=>{const H=Zu(I),z=u&&!m?!1:v===P||w.includes(H),J=()=>{if(C.current.has(H))return;if(b.has(H))C.current.add(H),b.set(H,!0);else return;let Y=!0;b.forEach(he=>{he||(Y=!1)}),Y&&(D==null||D(),R(S.current),u&&(x==null||x()),i&&i())};return y.jsx(AE,{isPresent:z,initial:!k.current||n?void 0:!1,custom:e,presenceAffectsLayout:o,mode:l,root:p,onExitComplete:z?void 0:J,anchorX:c,anchorY:d,children:I},H)})})},cw=G.createContext({strict:!1}),vx={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]};let wx=!1;function RE(){if(wx)return;const r={};for(const e in vx)r[e]={isEnabled:n=>vx[e].some(i=>!!n[i])};V1(r),wx=!0}function fw(){return RE(),vT()}function LE(r){const e=fw();for(const n in r)e[n]={...e[n],...r[n]};V1(e)}const zE=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","propagate","ignoreStrict","viewport"]);function Kc(r){return r.startsWith("while")||r.startsWith("drag")&&r!=="draggable"||r.startsWith("layout")||r.startsWith("onTap")||r.startsWith("onPan")||r.startsWith("onLayout")||zE.has(r)}let dw=r=>!Kc(r);function hw(r){typeof r=="function"&&(dw=e=>e.startsWith("on")?!Kc(e):r(e))}try{hw(require("@emotion/is-prop-valid").default)}catch{}function OE(r,e,n){const i={};for(const o in r)o==="values"&&typeof r.values=="object"||Zt(r[o])||(dw(o)||n===!0&&Kc(o)||!e&&!Kc(o)||r.draggable&&o.startsWith("onDrag"))&&(i[o]=r[o]);return i}function IE({children:r,isValidProp:e,...n}){e&&hw(e);const i=G.useContext(na);n={...i,...n},n.transition=Zp(n.transition,i.transition),n.isStatic=ji(()=>n.isStatic);const o=G.useMemo(()=>n,[JSON.stringify(n.transition),n.transformPagePoint,n.reducedMotion,n.skipAnimations]);return y.jsx(na.Provider,{value:o,children:r})}const mf=G.createContext({});function VE(r,e){if(pf(r)){const{initial:n,animate:i}=r;return{initial:n===!1||Cl(n)?n:void 0,animate:Cl(i)?i:void 0}}return r.inherit!==!1?e:{}}function BE(r){const{initial:e,animate:n}=VE(r,G.useContext(mf));return G.useMemo(()=>({initial:e,animate:n}),[_x(e),_x(n)])}function _x(r){return Array.isArray(r)?r.join(" "):r}const cm=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function pw(r,e,n){for(const i in e)!Zt(e[i])&&!X1(i,n)&&(r[i]=e[i])}function HE({transformTemplate:r},e){return G.useMemo(()=>{const n=cm();return lm(n,e,r),Object.assign({},n.vars,n.style)},[e])}function WE(r,e){const n=r.style||{},i={};return pw(i,n,r),Object.assign(i,HE(r,e)),i}function UE(r,e){const n={},i=WE(r,e);return r.drag&&r.dragListener!==!1&&(n.draggable=!1,i.userSelect=i.WebkitUserSelect=i.WebkitTouchCallout="none",i.touchAction=r.drag===!0?"none":`pan-${r.drag==="x"?"y":"x"}`),r.tabIndex===void 0&&(r.onTap||r.onTapStart||r.whileTap)&&(n.tabIndex=0),n.style=i,n}const mw=()=>({...cm(),attrs:{}});function $E(r,e,n,i){const o=G.useMemo(()=>{const l=mw();return K1(l,e,q1(i),r.transformTemplate,r.style),{...l.attrs,style:{...l.style}}},[e]);if(r.style){const l={};pw(l,r.style,r),o.style={...l,...o.style}}return o}const YE=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function fm(r){return typeof r!="string"||r.includes("-")?!1:!!(YE.indexOf(r)>-1||/[A-Z]/u.test(r))}function XE(r,e,n,{latestValues:i},o,l=!1,u){const d=(u??fm(r)?$E:UE)(e,i,o,r),p=OE(e,typeof r=="string",l),m=r!==G.Fragment?{...p,...d,ref:n}:{},{children:x}=e,v=G.useMemo(()=>Zt(x)?x.get():x,[x]);return G.createElement(r,{...m,children:v})}function KE({scrapeMotionValuesFromProps:r,createRenderState:e},n,i,o){return{latestValues:GE(n,i,o,r),renderState:e()}}function GE(r,e,n,i){const o={},l=i(r,{});for(const v in l)o[v]=Cc(l[v]);let{initial:u,animate:c}=r;const d=pf(r),p=O1(r);e&&p&&!d&&r.inherit!==!1&&(u===void 0&&(u=e.initial),c===void 0&&(c=e.animate));let m=n?n.initial===!1:!1;m=m||u===!1;const x=m?c:u;if(x&&typeof x!="boolean"&&!hf(x)){const v=Array.isArray(x)?x:[x];for(let w=0;w<v.length;w++){const k=tm(r,v[w]);if(k){const{transitionEnd:S,transition:b,...C}=k;for(const M in C){let j=C[M];if(Array.isArray(j)){const P=m?j.length-1:0;j=j[P]}j!==null&&(o[M]=j)}for(const M in S)o[M]=S[M]}}}return o}const gw=r=>(e,n)=>{const i=G.useContext(mf),o=G.useContext(cf),l=()=>KE(r,e,i,o);return n?l():ji(l)},qE=gw({scrapeMotionValuesFromProps:um,createRenderState:cm}),QE=gw({scrapeMotionValuesFromProps:Q1,createRenderState:mw}),ZE=Symbol.for("motionComponentSymbol");function JE(r,e,n){const i=G.useRef(n);G.useInsertionEffect(()=>{i.current=n});const o=G.useRef(null);return G.useCallback(l=>{var c;l&&((c=r.onMount)==null||c.call(r,l)),e&&(l?e.mount(l):e.unmount());const u=i.current;if(typeof u=="function")if(l){const d=u(l);typeof d=="function"&&(o.current=d)}else o.current?(o.current(),o.current=null):u(l);else u&&(u.current=l)},[e])}const yw=G.createContext({});function Lo(r){return r&&typeof r=="object"&&Object.prototype.hasOwnProperty.call(r,"current")}function eC(r,e,n,i,o,l){var j,P;const{visualElement:u}=G.useContext(mf),c=G.useContext(cw),d=G.useContext(cf),p=G.useContext(na),m=p.reducedMotion,x=p.skipAnimations,v=G.useRef(null),w=G.useRef(!1);i=i||c.renderer,!v.current&&i&&(v.current=i(r,{visualState:e,parent:u,props:n,presenceContext:d,blockInitialAnimation:d?d.initial===!1:!1,reducedMotionConfig:m,skipAnimations:x,isSVG:l}),w.current&&v.current&&(v.current.manuallyAnimateOnMount=!0));const k=v.current,S=G.useContext(yw);k&&!k.projection&&o&&(k.type==="html"||k.type==="svg")&&tC(v.current,n,o,S);const b=G.useRef(!1);G.useInsertionEffect(()=>{k&&b.current&&k.update(n,d)});const C=n[b1],M=G.useRef(!!C&&typeof window<"u"&&!((j=window.MotionHandoffIsComplete)!=null&&j.call(window,C))&&((P=window.MotionHasOptimisedAnimation)==null?void 0:P.call(window,C)));return Vl(()=>{w.current=!0,k&&(b.current=!0,window.MotionIsMounted=!0,k.updateFeatures(),k.scheduleRenderMicrotask(),M.current&&k.animationState&&k.animationState.animateChanges())}),G.useEffect(()=>{k&&(!M.current&&k.animationState&&k.animationState.animateChanges(),M.current&&(queueMicrotask(()=>{var R;(R=window.MotionHandoffMarkAsComplete)==null||R.call(window,C)}),M.current=!1),k.enteringChildren=void 0)}),k}function tC(r,e,n,i){const{layoutId:o,layout:l,drag:u,dragConstraints:c,layoutScroll:d,layoutRoot:p,layoutAnchor:m,layoutCrossfade:x}=e;r.projection=new n(r.latestValues,e["data-framer-portal-id"]?void 0:xw(r.parent)),r.projection.setOptions({layoutId:o,layout:l,alwaysMeasureLayout:!!u||c&&Lo(c),visualElement:r,animationType:typeof l=="string"?l:"both",initialPromotionConfig:i,crossfade:x,layoutScroll:d,layoutRoot:p,layoutAnchor:m})}function xw(r){if(r)return r.options.allowProjection!==!1?r.projection:xw(r.parent)}function mh(r,{forwardMotionProps:e=!1,type:n}={},i,o){i&&LE(i);const l=n?n==="svg":fm(r),u=l?QE:qE;function c(p,m){let x;const v={...G.useContext(na),...p,layoutId:nC(p)},{isStatic:w}=v,k=BE(p),S=u(p,w);if(!w&&typeof window<"u"){rC();const b=iC(v);x=b.MeasureLayout,k.visualElement=eC(r,S,v,o,b.ProjectionNode,l)}return y.jsxs(mf.Provider,{value:k,children:[x&&k.visualElement?y.jsx(x,{visualElement:k.visualElement,...v}):null,XE(r,p,JE(S,k.visualElement,m),S,w,e,l)]})}c.displayName=`motion.${typeof r=="string"?r:`create(${r.displayName??r.name??""})`}`;const d=G.forwardRef(c);return d[ZE]=r,d}function nC({layoutId:r}){const e=G.useContext(Lp).id;return e&&r!==void 0?e+"-"+r:r}function rC(r,e){G.useContext(cw).strict}function iC(r){const e=fw(),{drag:n,layout:i}=e;if(!n&&!i)return{};const o={...n,...i};return{MeasureLayout:n!=null&&n.isEnabled(r)||i!=null&&i.isEnabled(r)?o.MeasureLayout:void 0,ProjectionNode:o.ProjectionNode}}function sC(r,e){if(typeof Proxy>"u")return mh;const n=new Map,i=(l,u)=>mh(l,u,r,e),o=(l,u)=>i(l,u);return new Proxy(o,{get:(l,u)=>u==="create"?i:(n.has(u)||n.set(u,mh(u,void 0,r,e)),n.get(u))})}const oC=(r,e)=>e.isSVG??fm(r)?new LT(e):new jT(e,{allowProjection:r!==G.Fragment});class aC extends xs{constructor(e){super(e),e.animationState||(e.animationState=BT(e))}updateAnimationControlsSubscription(){const{animate:e}=this.node.getProps();hf(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:e}=this.node.getProps(),{animate:n}=this.node.prevProps||{};e!==n&&this.updateAnimationControlsSubscription()}unmount(){var e;this.node.animationState.reset(),(e=this.unmountControls)==null||e.call(this)}}let lC=0;class uC extends xs{constructor(){super(...arguments),this.id=lC++,this.isExitComplete=!1}update(){var l;if(!this.node.presenceContext)return;const{isPresent:e,onExitComplete:n}=this.node.presenceContext,{isPresent:i}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===i)return;if(e&&i===!1){if(this.isExitComplete){const{initial:u,custom:c}=this.node.getProps();if(typeof u=="string"||typeof u=="object"&&u!==null&&!Array.isArray(u)){const d=Ks(this.node,u,c);if(d){const{transition:p,transitionEnd:m,...x}=d;for(const v in x)(l=this.node.getValue(v))==null||l.jump(x[v])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive("exit",!1);this.isExitComplete=!1;return}const o=this.node.animationState.setActive("exit",!e);n&&!e&&o.then(()=>{this.isExitComplete=!0,n(this.id)})}mount(){const{register:e,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),e&&(this.unmount=e(this.id))}unmount(){}}const cC={animation:{Feature:aC},exit:{Feature:uC}};function Ul(r){return{point:{x:r.pageX,y:r.pageY}}}const fC=r=>e=>im(e)&&r(e,Ul(e));function pl(r,e,n,i){return Pl(r,e,fC(n),i)}const vw=({current:r})=>r?r.ownerDocument.defaultView:null,Sx=(r,e)=>Math.abs(r-e);function dC(r,e){const n=Sx(r.x,e.x),i=Sx(r.y,e.y);return Math.sqrt(n**2+i**2)}const kx=new Set(["auto","scroll"]);class ww{constructor(e,n,{transformPagePoint:i,contextWindow:o=window,dragSnapToOrigin:l=!1,distanceThreshold:u=3,element:c}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=k=>{this.handleScroll(k.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Ju(this.lastRawMoveEventInfo,this.transformPagePoint));const k=gh(this.lastMoveEventInfo,this.history),S=this.startEvent!==null,b=dC(k.offset,{x:0,y:0})>=this.distanceThreshold;if(!S&&!b)return;const{point:C}=k,{timestamp:M}=Xt;this.history.push({...C,timestamp:M});const{onStart:j,onMove:P}=this.handlers;S||(j&&j(this.lastMoveEvent,k),this.startEvent=this.lastMoveEvent),P&&P(this.lastMoveEvent,k)},this.handlePointerMove=(k,S)=>{this.lastMoveEvent=k,this.lastRawMoveEventInfo=S,this.lastMoveEventInfo=Ju(S,this.transformPagePoint),He.update(this.updatePoint,!0)},this.handlePointerUp=(k,S)=>{this.end();const{onEnd:b,onSessionEnd:C,resumeAnimation:M}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&M&&M(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const j=gh(k.type==="pointercancel"?this.lastMoveEventInfo:Ju(S,this.transformPagePoint),this.history);this.startEvent&&b&&b(k,j),C&&C(k,j)},!im(e))return;this.dragSnapToOrigin=l,this.handlers=n,this.transformPagePoint=i,this.distanceThreshold=u,this.contextWindow=o||window;const d=Ul(e),p=Ju(d,this.transformPagePoint),{point:m}=p,{timestamp:x}=Xt;this.history=[{...m,timestamp:x}];const{onSessionStart:v}=n;v&&v(e,gh(p,this.history));const w={passive:!0,capture:!0};this.removeListeners=Bl(pl(this.contextWindow,"pointermove",this.handlePointerMove,w),pl(this.contextWindow,"pointerup",this.handlePointerUp,w),pl(this.contextWindow,"pointercancel",this.handlePointerUp,w)),c&&this.startScrollTracking(c)}startScrollTracking(e){let n=e.parentElement;for(;n;){const i=getComputedStyle(n);(kx.has(i.overflowX)||kx.has(i.overflowY))&&this.scrollPositions.set(n,{x:n.scrollLeft,y:n.scrollTop}),n=n.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener("scroll",this.onElementScroll,{capture:!0}),window.addEventListener("scroll",this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener("scroll",this.onElementScroll,{capture:!0}),window.removeEventListener("scroll",this.onWindowScroll)}}handleScroll(e){const n=this.scrollPositions.get(e);if(!n)return;const i=e===window,o=i?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},l={x:o.x-n.x,y:o.y-n.y};l.x===0&&l.y===0||(i?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=l.x,this.lastMoveEventInfo.point.y+=l.y):this.history.length>0&&(this.history[0].x-=l.x,this.history[0].y-=l.y),this.scrollPositions.set(e,o),He.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Mr(this.updatePoint)}}function Ju(r,e){return e?{point:e(r.point)}:r}function bx(r,e){return{x:r.x-e.x,y:r.y-e.y}}function gh({point:r},e){return{point:r,delta:bx(r,_w(e)),offset:bx(r,hC(e)),velocity:pC(e,.1)}}function hC(r){return r[0]}function _w(r){return r[r.length-1]}function pC(r,e){if(r.length<2)return{x:0,y:0};let n=r.length-1,i=null;const o=_w(r);for(;n>=0&&(i=r[n],!(o.timestamp-i.timestamp>lr(e)));)n--;if(!i)return{x:0,y:0};i===r[0]&&r.length>2&&o.timestamp-i.timestamp>lr(e)*2&&(i=r[1]);const l=br(o.timestamp-i.timestamp);if(l===0)return{x:0,y:0};const u={x:(o.x-i.x)/l,y:(o.y-i.y)/l};return u.x===1/0&&(u.x=0),u.y===1/0&&(u.y=0),u}function mC(r,{min:e,max:n},i){return e!==void 0&&r<e?r=i?qe(e,r,i.min):Math.max(r,e):n!==void 0&&r>n&&(r=i?qe(n,r,i.max):Math.min(r,n)),r}function Tx(r,e,n){return{min:e!==void 0?r.min+e:void 0,max:n!==void 0?r.max+n-(r.max-r.min):void 0}}function gC(r,{top:e,left:n,bottom:i,right:o}){return{x:Tx(r.x,n,o),y:Tx(r.y,e,i)}}function Ex(r,e){let n=e.min-r.min,i=e.max-r.max;return e.max-e.min<r.max-r.min&&([n,i]=[i,n]),{min:n,max:i}}function yC(r,e){return{x:Ex(r.x,e.x),y:Ex(r.y,e.y)}}function xC(r,e){let n=.5;const i=Cn(r),o=Cn(e);return o>i?n=Jo(e.min,e.max-i,r.min):i>o&&(n=Jo(r.min,r.max-o,e.min)),Kr(0,1,n)}function vC(r,e){const n={};return e.min!==void 0&&(n.min=e.min-r.min),e.max!==void 0&&(n.max=e.max-r.min),n}const cp=.35;function wC(r=cp){return r===!1?r=0:r===!0&&(r=cp),{x:Cx(r,"left","right"),y:Cx(r,"top","bottom")}}function Cx(r,e,n){return{min:Px(r,e),max:Px(r,n)}}function Px(r,e){return typeof r=="number"?r:r[e]||0}const _C=new WeakMap;class SC{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=Lt(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:n=!1,distanceThreshold:i}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const l=x=>{n&&this.snapToCursor(Ul(x).point),this.stopAnimation()},u=(x,v)=>{const{drag:w,dragPropagation:k,onDragStart:S}=this.getProps();if(w&&!k&&(this.openDragLock&&this.openDragLock(),this.openDragLock=Kb(w),!this.openDragLock))return;this.latestPointerEvent=x,this.latestPanInfo=v,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),ii(C=>{let M=this.getAxisMotionValue(C).get()||0;if(fi.test(M)){const{projection:j}=this.visualElement;if(j&&j.layout){const P=j.layout.layoutBox[C];P&&(M=Cn(P)*(parseFloat(M)/100))}}this.originPoint[C]=M}),S&&He.update(()=>S(x,v),!1,!0),Jh(this.visualElement,"transform");const{animationState:b}=this.visualElement;b&&b.setActive("whileDrag",!0)},c=(x,v)=>{this.latestPointerEvent=x,this.latestPanInfo=v;const{dragPropagation:w,dragDirectionLock:k,onDirectionLock:S,onDrag:b}=this.getProps();if(!w&&!this.openDragLock)return;const{offset:C}=v;if(k&&this.currentDirection===null){this.currentDirection=bC(C),this.currentDirection!==null&&S&&S(this.currentDirection);return}this.updateAxis("x",v.point,C),this.updateAxis("y",v.point,C),this.visualElement.render(),b&&He.update(()=>b(x,v),!1,!0)},d=(x,v)=>{this.latestPointerEvent=x,this.latestPanInfo=v,this.stop(x,v),this.latestPointerEvent=null,this.latestPanInfo=null},p=()=>{const{dragSnapToOrigin:x}=this.getProps();(x||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:m}=this.getProps();this.panSession=new ww(e,{onSessionStart:l,onStart:u,onMove:c,onSessionEnd:d,resumeAnimation:p},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:m,distanceThreshold:i,contextWindow:vw(this.visualElement),element:this.visualElement.current})}stop(e,n){const i=e||this.latestPointerEvent,o=n||this.latestPanInfo,l=this.isDragging;if(this.cancel(),!l||!o||!i)return;const{velocity:u}=o;this.startAnimation(u);const{onDragEnd:c}=this.getProps();c&&He.postRender(()=>c(i,o))}cancel(){this.isDragging=!1;const{projection:e,animationState:n}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();const{dragPropagation:i}=this.getProps();!i&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,n,i){const{drag:o}=this.getProps();if(!i||!ec(e,o,this.currentDirection))return;const l=this.getAxisMotionValue(e);let u=this.originPoint[e]+i[e];this.constraints&&this.constraints[e]&&(u=mC(u,this.constraints[e],this.elastic[e])),l.set(u)}resolveConstraints(){var l;const{dragConstraints:e,dragElastic:n}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(l=this.visualElement.projection)==null?void 0:l.layout,o=this.constraints;e&&Lo(e)?this.constraints||(this.constraints=this.resolveRefConstraints()):e&&i?this.constraints=gC(i.layoutBox,e):this.constraints=!1,this.elastic=wC(n),o!==this.constraints&&!Lo(e)&&i&&this.constraints&&!this.hasMutatedConstraints&&ii(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=vC(i.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:e,onMeasureDragConstraints:n}=this.getProps();if(!e||!Lo(e))return!1;const i=e.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;o.root&&(o.root.scroll=void 0,o.root.updateScroll());const l=bT(i,o.root,this.visualElement.getTransformPagePoint());let u=yC(o.layout.layoutBox,l);if(n){const c=n(_T(u));this.hasMutatedConstraints=!!c,c&&(u=H1(c))}return u}startAnimation(e){const{drag:n,dragMomentum:i,dragElastic:o,dragTransition:l,dragSnapToOrigin:u,onDragTransitionEnd:c}=this.getProps(),d=this.constraints||{},p=ii(m=>{if(!ec(m,n,this.currentDirection))return;let x=d&&d[m]||{};(u===!0||u===m)&&(x={min:0,max:0});const v=o?200:1e6,w=o?40:1e7,k={type:"inertia",velocity:i?e[m]:0,bounceStiffness:v,bounceDamping:w,timeConstant:750,restDelta:1,restSpeed:10,...l,...x};return this.startAxisValueAnimation(m,k)});return Promise.all(p).then(c)}startAxisValueAnimation(e,n){const i=this.getAxisMotionValue(e);return Jh(this.visualElement,e),i.start(em(e,i,0,n,this.visualElement,!1))}stopAnimation(){ii(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){const n=`_drag${e.toUpperCase()}`,o=this.visualElement.getProps()[n];return o||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){ii(n=>{const{drag:i}=this.getProps();if(!ec(n,i,this.currentDirection))return;const{projection:o}=this.visualElement,l=this.getAxisMotionValue(n);if(o&&o.layout){const{min:u,max:c}=o.layout.layoutBox[n],d=l.get()||0;l.set(e[n]-qe(u,c,.5)+d)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:e,dragConstraints:n}=this.getProps(),{projection:i}=this.visualElement;if(!Lo(n)||!i||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};ii(u=>{const c=this.getAxisMotionValue(u);if(c&&this.constraints!==!1){const d=c.get();o[u]=xC({min:d,max:d},this.constraints[u])}});const{transformTemplate:l}=this.visualElement.getProps();this.visualElement.current.style.transform=l?l({},""):"none",i.root&&i.root.updateScroll(),i.updateLayout(),this.constraints=!1,this.resolveConstraints(),ii(u=>{if(!ec(u,e,null))return;const c=this.getAxisMotionValue(u),{min:d,max:p}=this.constraints[u];c.set(qe(d,p,o[u]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;_C.set(this.visualElement,this);const e=this.visualElement.current,n=pl(e,"pointerdown",p=>{const{drag:m,dragListener:x=!0}=this.getProps(),v=p.target,w=v!==e&&eT(v);m&&x&&!w&&this.start(p)});let i;const o=()=>{const{dragConstraints:p}=this.getProps();Lo(p)&&p.current&&(this.constraints=this.resolveRefConstraints(),i||(i=kC(e,p.current,()=>this.scalePositionWithinConstraints())))},{projection:l}=this.visualElement,u=l.addEventListener("measure",o);l&&!l.layout&&(l.root&&l.root.updateScroll(),l.updateLayout()),He.read(o);const c=Pl(window,"resize",()=>this.scalePositionWithinConstraints()),d=l.addEventListener("didUpdate",(({delta:p,hasLayoutChanged:m})=>{this.isDragging&&m&&(ii(x=>{const v=this.getAxisMotionValue(x);v&&(this.originPoint[x]+=p[x].translate,v.set(v.get()+p[x].translate))}),this.visualElement.render())}));return()=>{c(),n(),u(),d&&d(),i&&i()}}getProps(){const e=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:i=!1,dragPropagation:o=!1,dragConstraints:l=!1,dragElastic:u=cp,dragMomentum:c=!0}=e;return{...e,drag:n,dragDirectionLock:i,dragPropagation:o,dragConstraints:l,dragElastic:u,dragMomentum:c}}}function Mx(r){let e=!0;return()=>{if(e){e=!1;return}r()}}function kC(r,e,n){const i=ip(r,Mx(n)),o=ip(e,Mx(n));return()=>{i(),o()}}function ec(r,e,n){return(e===!0||e===r)&&(n===null||n===r)}function bC(r,e=10){let n=null;return Math.abs(r.y)>e?n="y":Math.abs(r.x)>e&&(n="x"),n}class TC extends xs{constructor(e){super(e),this.removeGroupControls=Bn,this.removeListeners=Bn,this.controls=new SC(e)}mount(){const{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||Bn}update(){const{dragControls:e}=this.node.getProps(),{dragControls:n}=this.node.prevProps||{};e!==n&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}}const yh=r=>(e,n)=>{r&&He.update(()=>r(e,n),!1,!0)};class EC extends xs{constructor(){super(...arguments),this.removePointerDownListener=Bn}onPointerDown(e){this.session=new ww(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:vw(this.node)})}createPanHandlers(){const{onPanSessionStart:e,onPanStart:n,onPan:i,onPanEnd:o}=this.node.getProps();return{onSessionStart:yh(e),onStart:yh(n),onMove:yh(i),onEnd:(l,u)=>{delete this.session,o&&He.postRender(()=>o(l,u))}}}mount(){this.removePointerDownListener=pl(this.node.current,"pointerdown",e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}let xh=!1;class CC extends G.Component{componentDidMount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i,layoutId:o}=this.props,{projection:l}=e;l&&(n.group&&n.group.add(l),i&&i.register&&o&&i.register(l),xh&&l.root.didUpdate(),l.addEventListener("animationComplete",()=>{this.safeToRemove()}),l.setOptions({...l.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Pc.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){const{layoutDependency:n,visualElement:i,drag:o,isPresent:l}=this.props,{projection:u}=i;return u&&(u.isPresent=l,e.layoutDependency!==n&&u.setOptions({...u.options,layoutDependency:n}),xh=!0,o||e.layoutDependency!==n||n===void 0||e.isPresent!==l?u.willUpdate():this.safeToRemove(),e.isPresent!==l&&(l?u.promote():u.relegate()||He.postRender(()=>{const c=u.getStack();(!c||!c.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{visualElement:e,layoutAnchor:n}=this.props,{projection:i}=e;i&&(i.options.layoutAnchor=n,i.root.didUpdate(),ta.postRender(()=>{!i.currentAnimation&&i.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:e,layoutGroup:n,switchLayoutGroup:i}=this.props,{projection:o}=e;xh=!0,o&&(o.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(o),i&&i.deregister&&i.deregister(o))}safeToRemove(){const{safeToRemove:e}=this.props;e&&e()}render(){return null}}function Sw(r){const[e,n]=uw(),i=G.useContext(Lp);return y.jsx(CC,{...r,layoutGroup:i,switchLayoutGroup:G.useContext(yw),isPresent:e,safeToRemove:n})}const PC={pan:{Feature:EC},drag:{Feature:TC,ProjectionNode:lw,MeasureLayout:Sw}};function jx(r,e,n){const{props:i}=r;r.animationState&&i.whileHover&&r.animationState.setActive("whileHover",n==="Start");const o="onHover"+n,l=i[o];l&&He.postRender(()=>l(e,Ul(e)))}class MC extends xs{mount(){const{current:e}=this.node;e&&(this.unmount=qb(e,(n,i)=>(jx(this.node,i,"Start"),o=>jx(this.node,o,"End"))))}unmount(){}}class jC extends xs{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(":focus-visible")}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Bl(Pl(this.node.current,"focus",()=>this.onFocus()),Pl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Nx(r,e,n){const{props:i}=r;if(r.current instanceof HTMLButtonElement&&r.current.disabled)return;r.animationState&&i.whileTap&&r.animationState.setActive("whileTap",n==="Start");const o="onTap"+(n==="End"?"":n),l=i[o];l&&He.postRender(()=>l(e,Ul(e)))}class NC extends xs{mount(){const{current:e}=this.node;if(!e)return;const{globalTapTarget:n,propagate:i}=this.node.props;this.unmount=nT(e,(o,l)=>(Nx(this.node,l,"Start"),(u,{success:c})=>Nx(this.node,u,c?"End":"Cancel")),{useGlobalTarget:n,stopPropagation:(i==null?void 0:i.tap)===!1})}unmount(){}}const fp=new WeakMap,vh=new WeakMap,FC=r=>{const e=fp.get(r.target);e&&e(r)},AC=r=>{r.forEach(FC)};function DC({root:r,...e}){const n=r||document;vh.has(n)||vh.set(n,{});const i=vh.get(n),o=JSON.stringify(e);return i[o]||(i[o]=new IntersectionObserver(AC,{root:r,...e})),i[o]}function RC(r,e,n){const i=DC(e);return fp.set(r,n),i.observe(r),()=>{fp.delete(r),i.unobserve(r)}}const LC={some:0,all:1};class zC extends xs{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){var d;(d=this.stopObserver)==null||d.call(this);const{viewport:e={}}=this.node.getProps(),{root:n,margin:i,amount:o="some",once:l}=e,u={root:n?n.current:void 0,rootMargin:i,threshold:typeof o=="number"?o:LC[o]},c=p=>{const{isIntersecting:m}=p;if(this.isInView===m||(this.isInView=m,l&&!m&&this.hasEnteredView))return;m&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",m);const{onViewportEnter:x,onViewportLeave:v}=this.node.getProps(),w=m?x:v;w&&w(p)};this.stopObserver=RC(this.node.current,u,c)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:e,prevProps:n}=this.node;["amount","margin","root"].some(OC(e,n))&&this.startObserver()}unmount(){var e;(e=this.stopObserver)==null||e.call(this),this.hasEnteredView=!1,this.isInView=!1}}function OC({viewport:r={}},{viewport:e={}}={}){return n=>r[n]!==e[n]}const IC={inView:{Feature:zC},tap:{Feature:NC},focus:{Feature:jC},hover:{Feature:MC}},VC={layout:{ProjectionNode:lw,MeasureLayout:Sw}},BC={...cC,...IC,...PC,...VC},xt=sC(BC,oC);function HC(r,e,n){G.useInsertionEffect(()=>r.on(e,n),[r,e,n])}function Gc(r){return typeof window>"u"?!1:r?p1():Qp()}const WC=50,Fx=()=>({current:0,offset:[],progress:0,scrollLength:0,targetOffset:0,targetLength:0,containerLength:0,velocity:0}),UC=()=>({time:0,x:Fx(),y:Fx()}),$C={x:{length:"Width",position:"Left"},y:{length:"Height",position:"Top"}};function Ax(r,e,n,i){const o=n[e],{length:l,position:u}=$C[e],c=o.current,d=n.time;o.current=Math.abs(r[`scroll${u}`]),o.scrollLength=r[`scroll${l}`]-r[`client${l}`],o.offset.length=0,o.offset[0]=0,o.offset[1]=o.scrollLength,o.progress=Jo(0,o.scrollLength,o.current);const p=i-d;o.velocity=p>WC?0:Ip(o.current-c,p)}function YC(r,e,n){Ax(r,"x",e,n),Ax(r,"y",e,n),e.time=n}function XC(r,e){const n={x:0,y:0};let i=r;for(;i&&i!==e;)if(dl(i))n.x+=i.offsetLeft,n.y+=i.offsetTop,i=i.offsetParent;else if(i.tagName==="svg"){const o=i.getBoundingClientRect();i=i.parentElement;const l=i.getBoundingClientRect();n.x+=o.left-l.left,n.y+=o.top-l.top}else if(i instanceof SVGGraphicsElement){const{x:o,y:l}=i.getBBox();n.x+=o,n.y+=l;let u=null,c=i.parentNode;for(;!u;)c.tagName==="svg"&&(u=c),c=i.parentNode;i=u}else break;return n}const dp={start:0,center:.5,end:1};function Dx(r,e,n=0){let i=0;if(r in dp&&(r=dp[r]),typeof r=="string"){const o=parseFloat(r);r.endsWith("px")?i=o:r.endsWith("%")?r=o/100:r.endsWith("vw")?i=o/100*document.documentElement.clientWidth:r.endsWith("vh")?i=o/100*document.documentElement.clientHeight:r=o}return typeof r=="number"&&(i=e*r),n+i}const KC=[0,0];function GC(r,e,n,i){let o=Array.isArray(r)?r:KC,l=0,u=0;return typeof r=="number"?o=[r,r]:typeof r=="string"&&(r=r.trim(),r.includes(" ")?o=r.split(" "):o=[r,dp[r]?r:"0"]),l=Dx(o[0],n,i),u=Dx(o[1],e),l-u}const el={Enter:[[0,1],[1,1]],Exit:[[0,0],[1,0]],Any:[[1,0],[0,1]],All:[[0,0],[1,1]]},qC={x:0,y:0};function QC(r){return"getBBox"in r&&r.tagName!=="svg"?r.getBBox():{width:r.clientWidth,height:r.clientHeight}}function ZC(r,e,n){const{offset:i=el.All}=n,{target:o=r,axis:l="y"}=n,u=l==="y"?"height":"width",c=o!==r?XC(o,r):qC,d=o===r?{width:r.scrollWidth,height:r.scrollHeight}:QC(o),p={width:r.clientWidth,height:r.clientHeight};e[l].offset.length=0;let m=!e[l].interpolate;const x=i.length;for(let v=0;v<x;v++){const w=GC(i[v],p[u],d[u],c[l]);!m&&w!==e[l].interpolatorOffsets[v]&&(m=!0),e[l].offset[v]=w}m&&(e[l].interpolate=Xp(e[l].offset,u1(i),{clamp:!1}),e[l].interpolatorOffsets=[...e[l].offset]),e[l].progress=Kr(0,1,e[l].interpolate(e[l].current))}function JC(r,e=r,n){if(n.x.targetOffset=0,n.y.targetOffset=0,e!==r){let i=e;for(;i&&i!==r;)n.x.targetOffset+=i.offsetLeft,n.y.targetOffset+=i.offsetTop,i=i.offsetParent}n.x.targetLength=e===r?e.scrollWidth:e.clientWidth,n.y.targetLength=e===r?e.scrollHeight:e.clientHeight,n.x.containerLength=r.clientWidth,n.y.containerLength=r.clientHeight}function eP(r,e,n,i={}){return{measure:o=>{JC(r,i.target,n),YC(r,n,o),(i.offset||i.target)&&ZC(r,n,i)},notify:()=>e(n)}}const No=new WeakMap,Rx=new WeakMap,wh=new WeakMap,Lx=new WeakMap,tc=new WeakMap,zx=r=>r===document.scrollingElement?window:r;function kw(r,{container:e=document.scrollingElement,trackContentSize:n=!1,...i}={}){if(!e)return Bn;let o=wh.get(e);o||(o=new Set,wh.set(e,o));const l=UC(),u=eP(e,r,l,i);if(o.add(u),!No.has(e)){const d=()=>{for(const v of o)v.measure(Xt.timestamp);He.preUpdate(p)},p=()=>{for(const v of o)v.notify()},m=()=>He.read(d);No.set(e,m);const x=zx(e);window.addEventListener("resize",m),e!==document.documentElement&&Rx.set(e,ip(e,m)),x.addEventListener("scroll",m),m()}if(n&&!tc.has(e)){const d=No.get(e),p={width:e.scrollWidth,height:e.scrollHeight};Lx.set(e,p);const m=()=>{const v=e.scrollWidth,w=e.scrollHeight;(p.width!==v||p.height!==w)&&(d(),p.width=v,p.height=w)},x=He.read(m,!0);tc.set(e,x)}const c=No.get(e);return He.read(c,!1,!0),()=>{var x;Mr(c);const d=wh.get(e);if(!d||(d.delete(u),d.size))return;const p=No.get(e);No.delete(e),p&&(zx(e).removeEventListener("scroll",p),(x=Rx.get(e))==null||x(),window.removeEventListener("resize",p));const m=tc.get(e);m&&(Mr(m),tc.delete(e)),Lx.delete(e)}}const tP=[[el.Enter,"entry"],[el.Exit,"exit"],[el.Any,"cover"],[el.All,"contain"]],Ox={start:0,end:1};function nP(r){const e=r.trim().split(/\s+/);if(e.length!==2)return;const n=Ox[e[0]],i=Ox[e[1]];if(!(n===void 0||i===void 0))return[n,i]}function rP(r){if(r.length!==2)return;const e=[];for(const n of r)if(Array.isArray(n))e.push(n);else if(typeof n=="string"){const i=nP(n);if(!i)return;e.push(i)}else return;return e}function iP(r,e){const n=rP(r);if(!n)return!1;for(let i=0;i<2;i++){const o=n[i],l=e[i];if(o[0]!==l[0]||o[1]!==l[1])return!1}return!0}function dm(r){if(!r)return{rangeStart:"contain 0%",rangeEnd:"contain 100%"};for(const[e,n]of tP)if(iP(r,e))return{rangeStart:`${n} 0%`,rangeEnd:`${n} 100%`}}const Ix=new Map;function Vx(r){const e={value:0},n=kw(i=>{e.value=i[r.axis].progress*100},r);return{currentTime:e,cancel:n}}function bw({source:r,container:e,...n}){const{axis:i}=n;r&&(e=r);let o=Ix.get(e);o||(o=new Map,Ix.set(e,o));const l=n.target??"self";let u=o.get(l);u||(u={},o.set(l,u));const c=i+(n.offset??[]).join(",");return u[c]||(n.target&&Gc(n.target)?dm(n.offset)?u[c]=new ViewTimeline({subject:n.target,axis:i}):u[c]=Vx({container:e,...n}):Gc()?u[c]=new ScrollTimeline({source:e,axis:i}):u[c]=Vx({container:e,...n})),u[c]}function sP(r,e){const n=bw(e),i=e.target?dm(e.offset):void 0,o=e.target?Gc(e.target)&&!!i:Gc();return r.attachTimeline({timeline:o?n:void 0,...i&&o&&{rangeStart:i.rangeStart,rangeEnd:i.rangeEnd},observe:l=>(l.pause(),z1(u=>{l.time=l.iterationDuration*u},n))})}function oP(r){return r&&(r.target||r.offset)}function aP(r){return r.length===2}function lP(r,e){return aP(r)||oP(e)?kw(n=>{r(n[e.axis].progress,n)},e):z1(r,bw(e))}function Tw(r,{axis:e="y",container:n=document.scrollingElement,...i}={}){if(!n)return Bn;const o={axis:e,container:n,...i};return typeof r=="function"?lP(r,o):sP(r,o)}const uP=()=>({scrollX:$r(0),scrollY:$r(0),scrollXProgress:$r(0),scrollYProgress:$r(0)}),Ho=r=>r?!r.current:!1;function Bx(r,e,n,i){return{factory:o=>{let l;const u=()=>{if(Ho(n)||Ho(i)){ta.read(u);return}l=Tw(o,{...e,axis:r,container:(n==null?void 0:n.current)||void 0,target:(i==null?void 0:i.current)||void 0})};return ta.read(u),()=>{F1(u),l==null||l()}},times:[0,1],keyframes:[0,1],ease:o=>o,duration:1}}function cP(r,e){return typeof window>"u"?!1:r?p1()&&!!dm(e):Qp()}function fP({container:r,target:e,...n}={}){const i=ji(uP);cP(e,n.offset)&&(i.scrollXProgress.accelerate=Bx("x",n,r,e),i.scrollYProgress.accelerate=Bx("y",n,r,e));const o=G.useRef(null),l=G.useRef(!1),u=G.useCallback(()=>(o.current=Tw((c,{x:d,y:p})=>{i.scrollX.set(d.current),i.scrollXProgress.set(d.progress),i.scrollY.set(p.current),i.scrollYProgress.set(p.progress)},{...n,container:(r==null?void 0:r.current)||void 0,target:(e==null?void 0:e.current)||void 0}),()=>{var c;(c=o.current)==null||c.call(o)}),[r,e,JSON.stringify(n.offset)]);return Vl(()=>{if(l.current=!1,Ho(r)||Ho(e)){l.current=!0;return}else return u()},[u]),G.useEffect(()=>{if(!l.current)return;let c;const d=()=>{const p=Ho(r),m=Ho(e);!p&&!m&&(c=u())};return ta.read(d),()=>{F1(d),c==null||c()}},[u]),i}function dP(r){const e=ji(()=>$r(r)),{isStatic:n}=G.useContext(na);if(n){const[,i]=G.useState(r);G.useEffect(()=>e.on("change",i),[])}return e}function Ew(r,e){const n=dP(e()),i=()=>n.set(e());return i(),Vl(()=>{const o=()=>He.preRender(i,!1,!0),l=r.map(u=>u.on("change",o));return()=>{l.forEach(u=>u()),Mr(i)}}),n}function hP(r){fl.current=[],r();const e=Ew(fl.current,r);return fl.current=void 0,e}function Is(r,e,n,i){if(typeof r=="function")return hP(r);if(n!==void 0&&!Array.isArray(n)&&typeof e!="function")return pP(r,e,n,i);const u=typeof e=="function"?e:dT(e,n,i),c=Array.isArray(r)?Hx(r,u):Hx([r],([p])=>u(p)),d=Array.isArray(r)?void 0:r.accelerate;return d&&!d.isTransformed&&typeof e!="function"&&Array.isArray(n)&&(i==null?void 0:i.clamp)!==!1&&(c.accelerate={...d,times:e,keyframes:n,isTransformed:!0,...i!=null&&i.ease?{ease:i.ease}:{}}),c}function Hx(r,e){const n=ji(()=>[]);return Ew(r,()=>{n.length=0;const i=r.length;for(let o=0;o<i;o++)n[o]=r[o].get();return e(n)})}function pP(r,e,n,i){const o=ji(()=>Object.keys(n)),l=ji(()=>({}));for(const u of o)l[u]=Is(r,e,n[u],i);return l}const Wx=({text:r,delayOffset:e=0})=>y.jsx("span",{children:r.split(" ").map((n,i,o)=>y.jsxs(Oc.Fragment,{children:[y.jsx("span",{className:"char-reveal",style:{animationDelay:`${e+i*.04}s`,display:"inline-block"},children:n}),i<o.length-1?" ":""]},i))}),nc=({text:r,delayOffset:e=0,color:n})=>{const i=r.split(" ");let o=0;return y.jsx("span",{style:{color:n},children:i.map((l,u)=>{const c=y.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.015;return o++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<i.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<i.length-1&&o++,c})})},_h=()=>y.jsx(y.Fragment,{children:mP.map(r=>y.jsxs("div",{className:"plumber-partner-logo",children:[y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:r.shape}),y.jsx("span",{className:"plumber-partner-text",style:{color:r.color},children:r.text})]},r.text))}),mP=[{text:"Plumbing & Heating",color:"#0F2A57",shape:y.jsxs(y.Fragment,{children:[y.jsx("rect",{x:"2",y:"6",width:"10",height:"12",fill:"#D03A15"}),y.jsx("path",{d:"M12 6L22 12L12 18V6Z",fill:"#1E5CC8"})]})},{text:"HVAC/R",color:"#0F2A57",shape:y.jsx("path",{d:"M2 12L12 2L22 12L12 22L2 12Z",fill:"#1E5CC8"})},{text:"Electrical & Remodeling",color:"#5A1A08",shape:y.jsx("polygon",{points:"12,2 22,20 2,20",fill:"#D03A15"})},{text:"Always Open",color:"#0F2A57",shape:y.jsxs(y.Fragment,{children:[y.jsx("circle",{cx:"12",cy:"12",r:"8",fill:"#1E5CC8"}),y.jsx("circle",{cx:"16",cy:"12",r:"8",fill:"#D03A15",fillOpacity:"0.8"})]})},{text:"Falls Creek, PA 15840",color:"#5A1A08",shape:y.jsxs(y.Fragment,{children:[y.jsx("rect",{x:"2",y:"6",width:"10",height:"12",fill:"#1E5CC8"}),y.jsx("path",{d:"M12 6L22 12L12 18V6Z",fill:"#D03A15"})]})},{text:"Visa · Mastercard · Discover · Amex",color:"#0F2A57",shape:y.jsxs(y.Fragment,{children:[y.jsx("rect",{x:"2",y:"5",width:"20",height:"14",rx:"2",fill:"#1E5CC8"}),y.jsx("rect",{x:"2",y:"9",width:"20",height:"3",fill:"#D03A15"})]})}],Cw=[{label:"Home",href:"#/"},{label:"Services",href:"#/services"},{label:"About Us",href:"#/about"},{label:"Reviews",href:"#/reviews"},{label:"Contact",href:"#/contact"}],Tr="tel:+18145908288",gP="davekohn1972@gmail.com",Yr="814-590-8288",yP=({route:r,page:e})=>{const[n,i]=Oc.useState(!1);return Oc.useEffect(()=>{i(!1)},[r]),y.jsxs("header",{className:`plumber-header-section ${e?"is-page":""}`,children:[y.jsx("style",{children:`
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
          background: #D03A15;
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
            top: auto; bottom: 0; height: calc(100% - 430px);
            -webkit-mask-image: linear-gradient(180deg, transparent 0%, #000 16%); mask-image: linear-gradient(180deg, transparent 0%, #000 16%);
          }
          .plumber-header-section:not(.is-page) .plumber-header-video { object-position: 62% 60% !important; }
          .plumber-header-section .plumber-hero-body { gap: 28px; }
          .plumber-header-section, .plumber-header-section.is-page { min-height: max(100svh, 820px) !important; }
        }
        .plumber-wordmark {
          font-family: 'Hubot Sans'; font-weight: 800; font-style: italic; font-size: 24px; line-height: 32px;
          letter-spacing: -0.5px; text-decoration: none; text-transform: uppercase; display: inline-flex; min-height: 44px; align-items: center;
        }
        .wm-long { font-size: 17px; letter-spacing: -0.2px; }
        @media (max-width: 1180px) { .wm-long { display: none; } }
        .plumber-nav-item { padding: 9px 0; line-height: 26px; }
        .plumber-nav-item::before, .plumber-nav-item::after { top: 9px; }
        .plumber-nav-item::after { top: calc(100% + 9px); }
        .plumber-nav-item.is-active::before, .plumber-nav-item.is-active::after { color: #D03A15; }
        .plumber-nav-item.is-active { box-shadow: inset 0 -2px 0 #D03A15; }
        a.plumber-book-btn, a.plumber-view-services-btn { text-decoration: none; }
        .plumber-page-kicker {
          font-family: 'Inter'; font-weight: 500; font-size: 16px; line-height: 26px; color: #D03A15; text-transform: capitalize;
        }
        .mobile-call { display: none; }
        @media (max-width: 768px) {
          .plumber-header-section.is-page { height: auto; min-height: 0; }
          .plumber-nav-links { padding: 4px 8px 4px 16px; gap: 6px; }
          .plumber-wordmark { margin-right: auto; }
          .mobile-call {
            display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px;
            border-radius: 10px; background: #D03A15;
          }
          .mobile-hamburger { width: 44px; height: 44px; }
          .plumber-nav-item { font-size: 17px !important; min-height: 44px; display: flex; align-items: center; }
          .plumber-hero-subtitle { font-size: 16px !important; }
        }
      `}),y.jsx("img",{className:"plumber-header-video",src:e?e.image:"./img/hero.webp",alt:e?"":"A kitchen DTM remodeled: grey shaker cabinets, dark counters and a new range",width:1600,height:1200,style:{objectPosition:(e==null?void 0:e.position)??"70% 50%"},fetchPriority:"high"}),y.jsx("div",{className:"plumber-header-overlay","aria-hidden":"true"}),y.jsxs("div",{className:"plumber-header-content",children:[y.jsxs("nav",{className:"plumber-nav","aria-label":"Main",children:[y.jsxs("div",{className:"plumber-nav-links",children:[y.jsxs("a",{href:"#/",className:"plumber-wordmark","aria-label":"DTM Plumbing and Heating home",children:[y.jsx("span",{style:{color:"#D03A15"},children:"DTM"}),y.jsx("span",{className:"wm-long",style:{color:"#1E5CC8"},children:" Plumbing & Heating"})]}),y.jsxs("div",{id:"main-menu",className:`plumber-nav-items-container ${n?"open":""}`,children:[Cw.map(o=>{const l=r===o.href||o.href==="#/"&&(r===""||r==="#");return y.jsx("a",{href:o.href,className:`plumber-nav-item ${l?"is-active":""}`,"data-text":o.label,"aria-current":l?"page":void 0,children:o.label},o.href)}),y.jsxs("a",{href:Tr,className:"plumber-book-btn mobile-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsxs("span",{className:"plumber-book-text",children:["Call ",Yr]})]})]}),y.jsx("a",{href:Tr,className:"mobile-call","aria-label":`Call DTM Plumbing and Heating at ${Yr}`,children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#FEFEFF"})})}),y.jsx("button",{className:"mobile-hamburger","aria-label":n?"Close menu":"Open menu","aria-expanded":n,"aria-controls":"main-menu",onClick:()=>i(!n),children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M4 12H20M4 6H20M4 18H20",stroke:"#000",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]}),y.jsxs("a",{href:Tr,className:"plumber-book-btn desktop-only",children:[y.jsx("div",{className:"plumber-book-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsxs("span",{className:"plumber-book-text",children:["Call ",Yr]})]})]}),y.jsxs("div",{className:"plumber-hero-body",children:[y.jsx("div",{className:"plumber-hero-text",children:e?y.jsxs(y.Fragment,{children:[y.jsx("span",{className:"plumber-page-kicker",children:e.kicker}),y.jsxs("h1",{className:"plumber-hero-title",children:[y.jsx(nc,{text:e.title,delayOffset:0}),y.jsx("br",{}),y.jsx(nc,{text:e.titleDark,delayOffset:.3,color:"#010000"})]},e.title),y.jsx("p",{className:"plumber-hero-subtitle",children:y.jsx(Wx,{text:e.sub,delayOffset:.6})})]}):y.jsxs(y.Fragment,{children:[y.jsxs("h1",{className:"plumber-hero-title",children:[y.jsx(nc,{text:"Heating & Plumbing,",delayOffset:0}),y.jsx("br",{}),y.jsx(nc,{text:"We’re Just A Phone Call Away.",delayOffset:.3,color:"#010000"})]}),y.jsx("p",{className:"plumber-hero-subtitle",children:y.jsx(Wx,{text:"Heating, air conditioning, plumbing, electrical, and kitchen and bathroom remodels, from Falls Creek, PA.",delayOffset:.7})})]})}),y.jsx("div",{className:"plumber-hero-ctas",children:y.jsxs("a",{href:Tr,className:"plumber-view-services-btn",children:[y.jsx("div",{className:"plumber-view-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"black",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"plumber-view-text",children:`Call ${Yr}`})]})}),y.jsxs("div",{className:"plumber-partners-container",children:[y.jsx("div",{className:"plumber-partners-sizer",children:y.jsx(_h,{})}),y.jsxs("div",{className:"plumber-partners-track","aria-hidden":"true",children:[y.jsx("div",{className:"plumber-partners-group",children:y.jsx(_h,{})}),y.jsx("div",{className:"plumber-partners-group",children:y.jsx(_h,{})})]})]})]})]})]})},Ux=({target:r,suffix:e=""})=>{const[n,i]=G.useState(0),[o,l]=G.useState(!1),u=G.useRef(null);return G.useEffect(()=>{const c=new IntersectionObserver(([d])=>{d.isIntersecting&&l(!0)},{threshold:.1});return u.current&&c.observe(u.current),()=>c.disconnect()},[]),G.useEffect(()=>{if(!o)return;let c=0;const p=r/(2e3/16),m=setInterval(()=>{c+=p,c>=r?(i(r),clearInterval(m)):i(Math.ceil(c))},16);return()=>clearInterval(m)},[o,r]),y.jsxs("span",{ref:u,children:[n,e]})},rc=({text:r,delayOffset:e=0,color:n})=>{const i=r.split(" ");let o=0;return y.jsx("span",{style:{color:n},children:i.map((l,u)=>{const c=y.jsxs("span",{style:{display:"inline-block"},children:[l.split("").map((d,p)=>{const m=e+o*.015;return o++,y.jsx("span",{className:"char-reveal",style:{animationDelay:`${m}s`,display:"inline-block"},children:d},p)}),u<i.length-1&&y.jsx("span",{style:{display:"inline-block"},children:" "})]},u);return u<i.length-1&&o++,c})})},$x=()=>{const[r,e]=G.useState(!1),n=G.useRef(null);return G.useEffect(()=>{const i=new IntersectionObserver(([o])=>{o.isIntersecting&&e(!0)},{threshold:.2});return n.current&&i.observe(n.current),()=>i.disconnect()},[]),y.jsxs("section",{ref:n,className:`about-us-section ${r?"is-visible":""}`,children:[y.jsx("style",{children:`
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
          color: #D03A15;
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
          background-image: url('./img/sign.webp');
          transform: rotate(-6deg);
          margin-right: -15px;
          z-index: 1;
        }
        
        .about-rectangle-2 {
          background-image: url('./img/kitchen-2.webp');
          transform: rotate(4.67deg);
          z-index: 2;
        }

        .about-frame-183 {
          position: relative;
          width: 100%;
          max-width: 1600px;
          margin: 60px auto 0 auto;
          height: 689px;
          background: #D03A15;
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
        .about-card-img-1 { background-image: url('./img/boiler-board.webp'); background-position: center 40%; }
        .about-card-img-2 { background-image: url('./img/crew-crawlspace.webp'); background-position: center 35%; }
        .about-card-img-3 { background-image: url('./img/sign.webp'); background-position: 30% center; }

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
          color: #D03A15;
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
      `}),y.jsxs("div",{className:"about-frame-131",children:[y.jsx("div",{className:"about-why-choose-us reveal-up",style:{transitionDelay:"0.1s"},children:"Why Call DTM"}),y.jsx("div",{className:"about-group-3",children:y.jsxs("div",{className:"about-main-text",children:[y.jsx(rc,{text:"One Call, ",delayOffset:.3}),y.jsxs("span",{className:"about-image-wrapper",children:[y.jsx("span",{role:"img","aria-label":"The DTM Plumbing and Heating sign: Dave Kohn, Owner",className:"about-rectangle-1 reveal-up",style:{transitionDelay:"0.4s"}}),y.jsx("span",{role:"img","aria-label":"A kitchen DTM remodeled",className:"about-rectangle-2 reveal-up",style:{transitionDelay:"0.5s"}})]}),y.jsx(rc,{text:" From A Cold Furnace To",delayOffset:.45}),y.jsx("br",{}),y.jsx(rc,{text:" A Leaking Pipe Or A Whole New Kitchen,",delayOffset:.84}),y.jsx("br",{}),y.jsx(rc,{text:" Handled By Dave Kohn’s Crew.",delayOffset:1.6})]})})]}),y.jsxs("div",{className:"about-frame-183 reveal-up",style:{transitionDelay:"0.5s"},children:[y.jsxs("div",{className:"about-card-1",children:[y.jsx("div",{className:"about-card-img-1"}),y.jsxs("div",{className:"about-card-content-1",children:[y.jsx("div",{className:"about-card-title-1",children:y.jsx(Ux,{target:5,suffix:""})}),y.jsx("div",{className:"about-card-desc-1",children:"Trades, one number: heating, A/C, plumbing, electrical, remodels"})]})]}),y.jsxs("div",{className:"about-card-2",children:[y.jsx("div",{className:"about-card-img-2"}),y.jsxs("div",{className:"about-card-content-2",children:[y.jsx("div",{className:"about-card-title-2",children:"Always"}),y.jsx("div",{className:"about-card-desc-2",children:"Open. Call any time at 814-590-8288"})]})]}),y.jsxs("div",{className:"about-card-3",children:[y.jsx("div",{className:"about-card-img-3"}),y.jsxs("div",{className:"about-card-content-3",children:[y.jsx("div",{className:"about-card-title-3",children:y.jsx(Ux,{target:4,suffix:""})}),y.jsx("div",{className:"about-card-desc-3",children:"Cards accepted: Visa, Mastercard, Discover and Amex"})]})]})]})]})},xP=()=>{const r=G.useRef(null),{scrollYProgress:e}=fP({target:r,offset:["start start","end end"]}),n=Is(e,[0,.5],[0,-1500],{clamp:!0}),i=Is(e,[0,.5],[0,1500],{clamp:!0}),o=Is(e,[.1,.25],[1,0],{clamp:!0}),l=Is(e,[.1,.25],[0,50],{clamp:!0}),u=Is(e,m=>m>=.25?"none":"flex"),c=Is(e,[.15,.5],[0,1],{clamp:!0}),[d,p]=G.useState(!1);return HC(e,"change",m=>{m>=.55&&!d&&p(!0)}),y.jsxs("section",{ref:r,className:"emergency-section",children:[y.jsx("style",{children:`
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
          color: #D03A15;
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
          background-image: url('./img/furnace.webp');
          background-position: center 45% !important;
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
          background: #F0602E;
          box-shadow: 0 0 8px #F0602E, 0 0 16px #F0602E;
          animation: emergency-pulse 1s ease-in-out infinite alternate;
          flex: none;
        }

        @keyframes emergency-pulse {
          0% {
            transform: scale(0.8);
            box-shadow: 0 0 4px #F0602E, 0 0 8px #F0602E;
            opacity: 0.7;
          }
          100% {
            transform: scale(1.2);
            box-shadow: 0 0 12px #F0602E, 0 0 24px #F0602E;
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
          background: #D03A15;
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
          color: #D03A15;
          transform: translateX(-31.34px);
        }
      `}),y.jsxs("div",{className:"emergency-sticky-container",children:[y.jsx(xt.div,{className:"emergency-frame-142",children:y.jsxs("div",{className:"emergency-frame-141",children:[y.jsx(xt.div,{className:"emergency-title-top",style:{x:n},children:"No Heat? Leaking Pipe?"}),y.jsx(xt.div,{className:"emergency-title-bottom",style:{x:i},children:"We’re Just A Phone Call Away."})]})}),y.jsxs(xt.div,{className:"emergency-frame-140",style:{opacity:o,y:l,display:u,pointerEvents:"none"},children:[y.jsx("div",{className:"emergency-mouse-icon",children:y.jsxs("svg",{width:"64",height:"64",viewBox:"0 0 64 64",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"14",y:"8",width:"36",height:"48",rx:"18",stroke:"black",strokeWidth:"1.5"}),y.jsx("path",{d:"M32 20.5V26",stroke:"black",strokeWidth:"1.5",strokeLinecap:"round"})]})}),y.jsx("div",{className:"emergency-scroll-text",children:"Scroll Down"})]}),y.jsxs(xt.div,{className:"emergency-popup-card-wrapper",style:{scale:c},children:[y.jsxs("div",{className:"emergency-popup-card",children:[y.jsx("div",{className:"emergency-popup-image",role:"img","aria-label":"A furnace and duct system DTM installed in Treasure Lake"}),y.jsxs("div",{className:"emergency-popup-services",children:[y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Furnace & Duct Installs"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Central Air & Heating Service"}),y.jsx("div",{className:"emergency-light"})]}),y.jsxs("div",{className:"emergency-service-row",children:[y.jsx("div",{className:"emergency-light"}),y.jsx("div",{className:"emergency-service-text",children:"Leaks, Water Lines & Heaters"}),y.jsx("div",{className:"emergency-light"})]})]})]}),y.jsxs(xt.a,{href:Tr,className:"emergency-btn-wrapper",initial:{y:50,opacity:0},animate:d?{y:0,opacity:1}:{y:50,opacity:0},transition:{duration:.5,ease:"easeOut"},children:[y.jsx("div",{className:"emergency-btn-icon-bg",children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 20 20",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M17.065 14.0733C16.89 14.0733 16.715 14.04 16.5483 13.9733L13.8817 12.9067C13.4317 12.7233 12.915 12.8483 12.59 13.2067L11.3733 14.54C9.17333 13.415 7.02333 11.3817 5.79 9.07333L6.965 7.69833C7.265 7.34 7.365 6.84833 7.20667 6.39833L6.14 3.73167C5.92333 3.19 5.39 2.83167 4.815 2.83167H3.94833C3.17333 2.83167 2.47333 3.42333 2.50667 4.215C2.69 8.78167 4.965 12.8983 8.32333 15.6567C11.165 17.9733 14.615 19.1483 18.1567 19.1483C18.2317 19.1483 18.315 19.1483 18.3983 19.14C19.165 19.0817 19.74 18.4233 19.74 17.64V16.69C19.74 15.2233 18.54 14.0733 17.065 14.0733Z",fill:"#D03A15"})})}),y.jsxs("div",{className:"emergency-btn-text",children:["Call DTM ",Yr]})]})]})]})]})},Yx=()=>y.jsxs("section",{className:"services-section",id:"services",children:[y.jsx("style",{children:`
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
          color: #D03A15;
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
          background: #D03A15;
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
      `}),y.jsxs("div",{className:"services-header-frame",children:[y.jsxs(xt.div,{className:"services-title-frame",initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{duration:.6},children:[y.jsx("h2",{className:"services-title",children:"Services"}),y.jsxs("p",{className:"services-description",children:["Heating, air conditioning, plumbing and electrical, plus ",y.jsx("span",{className:"services-highlight",children:"Complete Kitchen And Bathroom Remodels"}),", from Dave Kohn and the DTM crew in Falls Creek, PA."]})]}),y.jsxs("div",{className:"services-progress-group",children:[y.jsx(xt.div,{className:"services-progress-bar",initial:{scaleX:0},whileInView:{scaleX:1},viewport:{once:!0,amount:.1},transition:{duration:1.2,ease:"easeInOut"}}),y.jsx(xt.div,{className:"services-progress-text-left",initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.1},transition:{delay:.8,duration:.5},children:"One number"}),y.jsx(xt.div,{className:"services-progress-text-right",initial:{opacity:0},whileInView:{opacity:1},viewport:{once:!0,amount:.1},transition:{delay:1,duration:.5},children:"Always Open · 814-590-8288"})]})]}),y.jsx("div",{className:"services-dashed-line"}),[{val:"01",f:0},{val:"02",f:.25},{val:"03",f:.5},{val:"04",f:.75}].map((r,e)=>y.jsx(xt.div,{className:"services-number",style:{width:"18px",left:`calc(80px + (100% - 160px) * ${r.f})`,top:"363px"},initial:{opacity:0,y:10},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:.2+e*.1,duration:.4},children:r.val},r.val)),y.jsxs("div",{className:"services-cards-container",children:[y.jsx("img",{className:"services-cards-video",src:"./img/pex-board.webp",alt:"",width:1600,height:1200,loading:"lazy"}),y.jsxs("div",{className:"services-card services-card-1",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/boiler-board.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Boilers and the copper and PEX piping that feeds them, laid out neat on the board."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Heating & Boilers"})]}),y.jsxs("div",{className:"services-card services-card-2",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/furnace.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"New furnaces, duct systems and central air, installed and hooked up."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Furnaces & Central Air"})]}),y.jsxs("div",{className:"services-card services-card-3",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/softener.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Water lines, PEX manifolds, pressure tanks, softeners and water heaters."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Plumbing & Water"})]}),y.jsxs("div",{className:"services-card services-card-4",children:[y.jsx("div",{className:"services-card-image",style:{backgroundImage:"url('./img/tile-shower.webp')"}}),y.jsx("div",{className:"services-hidden-text",children:"Complete kitchen and bathroom remodels, from the studs to the last fixture."}),y.jsx("div",{className:"services-card-gradient"}),y.jsx("div",{className:"services-card-title",children:"Kitchen & Bath Remodels"})]})]})]}),Sh=()=>y.jsxs("section",{className:"testimonial-section",id:"reviews",children:[y.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Hubot+Sans:ital,wght@0,200..900;1,200..900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap');

        .testimonial-section {
          width: 1600px;
          height: 1209px;
          background: #D03A15;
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
          /* portrait photo shown at its own height on the right so it sits clear of the title and glass card */
          background:
            linear-gradient(180deg, #0F2A57 0, #0F2A57 15%, rgba(15,42,87,0) 26%),
            linear-gradient(90deg, #0F2A57 0, #0F2A57 calc(100% - 620px), rgba(15,42,87,0) calc(100% - 520px)),
            url('./img/furnace.webp') right 40px bottom / auto 88% no-repeat,
            #0F2A57;
        }
        @media (max-width: 900px) {
          .testimonial-top-image {
            background: linear-gradient(180deg, rgba(15,42,87,0.15) 0%, rgba(15,42,87,0.35) 55%, rgba(15,42,87,0.8) 100%), url('./img/furnace.webp') center 35% / cover no-repeat, #0F2A57;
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
          background: #1E5CC8;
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

        .review-card-quote.review-card-quote-short { font-family: 'Hubot Sans', sans-serif; font-weight: 500; font-size: 44px; line-height: 50px; letter-spacing: -1px; color: #1B1A1B; }
        @media (max-width: 900px) { .pp-root .review-card-quote.review-card-quote-short { font-size: 34px; line-height: 40px; } }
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
          background: #D03A15;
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
          background: #FCECE5;
        }
      `}),y.jsxs(xt.div,{className:"testimonial-top-frame",initial:{opacity:0,y:60},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{duration:.8,ease:"easeOut"},children:[y.jsx("div",{className:"testimonial-top-image"}),y.jsx("h2",{className:"testimonial-title",children:"Testimonials"}),y.jsxs(xt.div,{className:"testimonial-floating-card",initial:{opacity:0,x:-40},whileInView:{opacity:1,x:0},viewport:{once:!0,amount:.1},transition:{delay:.5,duration:.6,ease:"easeOut"},children:[y.jsx("div",{className:"floating-card-quote-large",children:"“These guys are awesome.”"}),y.jsx("div",{className:"floating-card-line"}),y.jsx("div",{className:"floating-card-quote-small",children:"Thank you DTM Plumbing and Heating (Dave Kohn and Dennis Pierce) for doing an excellent job installing our new furnace and central air."}),y.jsxs("div",{className:"author-info-group floating-card-author",children:[y.jsx("div",{className:"author-avatar",style:{background:"#D03A15"},"aria-hidden":"true",children:"TK"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name",style:{color:"#FEFEFF"},children:"Ted K."}),y.jsx("div",{className:"author-role",style:{color:"#FEFEFF"},children:"New Furnace & Central Air"})]})]})]}),y.jsxs("div",{className:"rating-group",children:[y.jsxs("div",{className:"rating-score-row",children:[y.jsx("div",{className:"rating-score-large",children:"787"}),y.jsx("div",{className:"rating-score-small"})]}),y.jsx("div",{className:"rating-text",children:"People Follow DTM On Facebook"})]})]}),y.jsxs(xt.div,{className:"review-card review-card-1",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.3,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[y.jsx("div",{className:"star-ellipse"}),y.jsx("div",{className:"star-ellipse",style:{background:"#1E5CC8"}})]}),y.jsx("div",{className:"review-card-quote",children:"“They were thorough and did a great job. They also answered all my questions and believe me I had a lot of questions. Definitely would recommend these guys above anyone else in the area.”"}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"TK"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"Ted K."}),y.jsx("div",{className:"author-role author-role-dark",children:"Furnace & Central Air"})]})]})]}),y.jsxs(xt.div,{className:"review-card review-card-2",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.5,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[y.jsx("div",{className:"star-ellipse"}),y.jsx("div",{className:"star-ellipse",style:{background:"#1E5CC8"}})]}),y.jsx("div",{className:"review-card-quote review-card-quote-short",children:"“Clean tight job!”"}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"JB"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"Jack B."}),y.jsx("div",{className:"author-role author-role-dark",children:"On our PEX manifold board"})]})]})]}),y.jsxs(xt.div,{className:"review-card review-card-3",initial:{opacity:0,y:40},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.1},transition:{delay:.7,duration:.5,ease:"easeOut"},children:[y.jsxs("div",{className:"stars-group","aria-hidden":"true",children:[y.jsx("div",{className:"star-ellipse"}),y.jsx("div",{className:"star-ellipse",style:{background:"#1E5CC8"}})]}),y.jsx("div",{className:"review-card-quote review-card-quote-short",children:"“Beautiful”"}),y.jsx("div",{className:"review-card-line"}),y.jsxs("div",{className:"author-info-group review-card-author",children:[y.jsx("div",{className:"author-avatar","aria-hidden":"true",children:"AM"}),y.jsxs("div",{className:"author-text-col",children:[y.jsx("div",{className:"author-name author-name-dark",children:"Ann M."}),y.jsx("div",{className:"author-role author-role-dark",children:"On a complete bathroom remodel"})]})]})]})]}),ic=["./img/tile-shower.webp","./img/bath-white.webp","./img/glass-shower.webp"],sc=["./img/kitchen-2.webp","./img/copper-manifold.webp","./img/kitchen-wide.webp"],oc=["./img/pex-manifold.webp","./img/green-vanity.webp","./img/water-heater.webp"],ac=["./img/furnace-2.webp","./img/bath-mirror.webp","./img/pressure-tank.webp"],lc={"./img/tile-shower.webp":"Marble-look tiled shower with a brushed nickel handheld head","./img/bath-white.webp":"Bright white bathroom remodel with vanity and tub surround","./img/glass-shower.webp":"Sliding glass shower door in a green bathroom","./img/kitchen-2.webp":"Remodeled kitchen with grey shaker cabinets and dark counters","./img/copper-manifold.webp":"Copper heating manifold with zone valves on a plywood board","./img/kitchen-wide.webp":"Remodeled kitchen with peninsula and stainless range","./img/pex-manifold.webp":"PEX hot and cold lines running into a manifold","./img/green-vanity.webp":"Marble-top vanity and mirror in a green bathroom","./img/water-heater.webp":"Water heater with new copper and PVC piping","./img/furnace-2.webp":"Furnace with humidifier and new ductwork","./img/bath-mirror.webp":"Finished white bathroom with arched mirror","./img/pressure-tank.webp":"Blue pressure tank set on new PVC piping"},vP={enter:{y:"100%"},center:{y:0},exit:{y:"-100%"}},wP={enter:{y:"-100%"},center:{y:0},exit:{y:"100%"}},_P={enter:{x:"100%"},center:{x:0},exit:{x:"-100%"}},SP={enter:{x:"-100%"},center:{x:0},exit:{x:"100%"}},kh=()=>{const[r,e]=G.useState(!1),[n,i]=G.useState(0);return G.useEffect(()=>{let o;return r&&(o=setInterval(()=>{i(l=>l+1)},3e3)),()=>clearInterval(o)},[r]),y.jsxs(xt.section,{className:"projects-section",onViewportEnter:()=>e(!0),onViewportLeave:()=>e(!1),viewport:{amount:.3},children:[y.jsx("style",{children:`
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
      `}),y.jsxs("h2",{className:"projects-title",children:["Recent Jobs",y.jsx("br",{}),"From Our Crew"]}),y.jsx("div",{className:"project-frame-top",children:y.jsx(Ja,{initial:!1,children:y.jsx(xt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:ic[n%ic.length],alt:lc[ic[n%ic.length]],variants:vP,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-right",children:y.jsx(Ja,{initial:!1,children:y.jsx(xt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:sc[n%sc.length],alt:lc[sc[n%sc.length]],variants:SP,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-left",children:y.jsx(Ja,{initial:!1,children:y.jsx(xt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:oc[n%oc.length],alt:lc[oc[n%oc.length]],variants:_P,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsx("div",{className:"project-frame-bottom",children:y.jsx(Ja,{initial:!1,children:y.jsx(xt.img,{className:"project-img",width:260,height:260,loading:"lazy",src:ac[n%ac.length],alt:lc[ac[n%ac.length]],variants:wP,initial:"enter",animate:"center",exit:"exit",transition:{duration:.8,ease:"easeInOut"}},n)})}),y.jsxs("div",{className:"project-badge-group",children:[y.jsx("svg",{className:"badge-svg",viewBox:"0 0 207 153","aria-hidden":"true",children:y.jsx("path",{d:"M103.5 4 C126 30 150 22 203 30 C190 60 190 93 203 123 C150 131 126 123 103.5 149 C81 123 57 131 4 123 C17 93 17 60 4 30 C57 22 81 30 103.5 4 Z",fill:"#D03A15"})}),y.jsxs("span",{className:"badge-text",children:[y.jsx("span",{className:"bt-long",children:"Photos From "}),"Our Jobs"]})]})]})},Xx=[{id:"heat",tabTitle:"Heating & Air",tabSub:"Furnaces, boilers, central air",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"}),y.jsx("path",{d:"M12 8V12L15 15"})]}),priceAmount:"Heating",priceMo:"",desc:"Furnaces and duct systems, central air, boilers and the copper and PEX piping behind them. We also book fall heating service visits before the cold sets in.",features:["Furnace & Duct Installs","Central Air","Boilers & Zone Valves","Fall Heating Service","HVAC/R"]},{id:"remodel",tabTitle:"Kitchen & Bath Remodels",tabSub:"Complete, from the studs out",badge:"Complete Remodels",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsx("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:y.jsx("path",{d:"M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z"})}),priceAmount:"Remodels",priceMo:"",desc:"Complete bathroom and kitchen remodels: framing and rough-in behind the wall, then floors, showers and tub surrounds, vanities, cabinets and the last fixture.",features:["Framing & Rough-In","Tiled & Glass Showers","Tub Surrounds","Vanities & Fixtures","Kitchen Cabinets & Sinks"]},{id:"plumb",tabTitle:"Plumbing & Electrical",tabSub:"Water lines, heaters, outlets",iconStroke:"#676667",iconBg:"#F2F3F3",iconPath:y.jsxs("g",{strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",fill:"none",children:[y.jsx("path",{d:"M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"}),y.jsx("path",{d:"M14 2V8H20"})]}),priceAmount:"Plumbing",priceMo:"",desc:"PEX water lines and manifolds, pressure tanks, softeners and water heaters, plus the electrical work that goes with them, down to swapping out worn outlets.",features:["PEX Lines & Manifolds","Pressure Tanks","Water Softeners & Filters","Water Heaters","Electrical & Outlets"]}],Kx=()=>{const[r,e]=G.useState(0),n=Xx[r];return y.jsxs("section",{className:"pricing-section",id:"how",children:[y.jsx("style",{children:`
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
          background: #1E5CC8;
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
          background: #1E5CC8;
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
          color: #1E5CC8;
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
          background: url('./img/sign.webp') 22% center;
          background-size: cover;
          position: relative;
        }
        
        .author-badge {
          position: absolute;
          width: 16px;
          height: 16px;
          background: #1E5CC8;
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
          background: #D03A15;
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
      `}),y.jsxs("div",{className:"pricing-container",children:[y.jsxs("div",{className:"pricing-header",children:[y.jsxs("div",{className:"pricing-title-col",children:[y.jsx("h2",{className:"pricing-title",children:"What Do You"}),y.jsx("h2",{className:"pricing-title pricing-title-gray",children:"Need Done?"})]}),y.jsxs("div",{className:"pricing-trusted",children:[y.jsxs("div",{className:"trusted-avatars","aria-hidden":"true",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/pex-board.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/tile-shower.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/furnace.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/kitchen-2.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/boiler-board.webp')"}})]}),y.jsxs("div",{className:"trusted-info",children:[y.jsxs("div",{className:"trusted-stars",children:[y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"})]}),y.jsx("div",{className:"trusted-text",children:"Photos from our own jobs"})]})]})]}),y.jsxs("div",{className:"pricing-content",children:[y.jsxs("div",{className:"pricing-left",children:[y.jsx("div",{className:"pricing-options-card",children:Xx.map((i,o)=>{const l=r===o;return y.jsxs("div",{role:"button",tabIndex:0,"aria-pressed":l,onKeyDown:u=>{(u.key==="Enter"||u.key===" ")&&(u.preventDefault(),e(o))},className:`pricing-option ${l?"pricing-option-active":""}`,onClick:()=>e(o),onMouseEnter:()=>e(o),children:[y.jsxs("div",{className:"option-left",children:[y.jsx("div",{className:"option-icon",style:{background:l?"#E2EAF9":i.iconBg},children:y.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:Oc.cloneElement(i.iconPath,{stroke:l?"#1E5CC8":i.iconStroke})})}),y.jsxs("div",{className:"option-text-col",children:[y.jsxs("div",{className:"option-title-row",children:[y.jsx("span",{className:"option-title",children:i.tabTitle}),i.badge&&y.jsx("span",{className:"option-badge",children:i.badge})]}),y.jsx("span",{className:"option-price",children:i.tabSub})]})]}),y.jsx("div",{className:l?"option-radio-active":"option-radio",style:l?{width:"24px",height:"24px",borderRadius:"50%"}:{},children:l&&y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})})]},i.id)})}),y.jsxs("div",{className:"discovery-call-info",children:[y.jsxs("p",{className:"discovery-text",children:["Not sure what you need? ",y.jsx("span",{children:"Just call."})," Or email ",gP," with a photo of the job."]}),y.jsxs("div",{className:"discovery-author",children:[y.jsx("div",{className:"pricing-author-pic",children:y.jsx("div",{className:"author-badge"})}),y.jsxs("div",{className:"pricing-author-details",children:[y.jsx("span",{className:"pricing-author-name",children:"Dave Kohn, Owner"}),y.jsxs("span",{className:"pricing-author-role",children:["Falls Creek, PA · ",Yr]})]})]})]})]}),y.jsx("div",{className:"pricing-right",children:y.jsx(Ja,{mode:"wait",children:y.jsxs(xt.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.3,ease:"easeInOut"},style:{display:"flex",flexDirection:"column"},children:[y.jsxs("div",{className:"right-top-row",children:[y.jsxs("div",{className:"price-display",children:[y.jsx("span",{className:"starts-at",children:"We handle"}),y.jsxs("div",{className:"price-amount",children:[n.priceAmount,y.jsx("span",{className:"price-mo",children:n.priceMo})]})]}),y.jsxs("a",{href:Tr,className:"pricing-get-started-btn",children:[y.jsx("div",{className:"pricing-btn-icon",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M2 8H14M14 8L8 2M14 8L8 14",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:"2 2"})})}),y.jsx("span",{className:"pricing-btn-text",children:"Call Us"})]})]}),y.jsx("p",{className:"pricing-desc",children:n.desc}),y.jsx("div",{className:"features-grid",children:n.features.map((i,o)=>y.jsxs("div",{className:"feature-item",children:[y.jsx("div",{className:"feature-icon",children:y.jsx("svg",{width:"10",height:"10",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M10 3L4.5 8.5L2 6",stroke:"#373637",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),y.jsx("span",{className:"feature-text",children:i})]},o))})]},r)})})]})]})]})},kP={General:[{question:"What do you work on?",answer:"Heating, air conditioning, plumbing and electrical, as well as kitchen and bathroom remodels. Our sign says it plainly: plumbing and heating, electrical and remodeling, HVAC/R."},{question:"Where are you based, and how far do you go?",answer:"DTM is based in Falls Creek, PA 15840. We have installed furnaces as far as Treasure Lake and service the Brookville, Clarion and Cook Forest area. Not sure about your address? Call 814-590-8288."},{question:"When can I call?",answer:"Any time. Our Facebook page lists us as always open, and as the sign says, we are just a phone call away: 814-590-8288."},{question:"Do you install new furnaces and central air?",answer:"Yes. Furnaces, duct systems and central air units, plus boilers and the copper and PEX piping that goes with them. We also book fall heating service visits."},{question:"How can I pay?",answer:"We take Visa, Mastercard, Discover and American Express."}]},bP=Object.values(kP).flat().slice(0,5),bh=()=>{const[r,e]=G.useState(0);return y.jsxs("section",{className:"faq-section",id:"faq",children:[y.jsx("style",{children:`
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
      `}),y.jsx("h2",{className:"faq-title",children:"FAQ"}),y.jsxs("div",{className:"faq-container",children:[y.jsx("div",{className:"faq-list",children:bP.map((n,i)=>{const o=r===i;return y.jsxs("div",{className:"faq-item",children:[y.jsxs("button",{type:"button",className:"faq-question-row","aria-expanded":o,onClick:()=>e(o?null:i),children:[y.jsx("h3",{className:"faq-question",children:n.question}),y.jsx("div",{className:`faq-icon ${o?"faq-icon-active":""}`,children:o?y.jsx("svg",{width:"12",height:"2",viewBox:"0 0 12 2",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("rect",{width:"12",height:"2",fill:"#676667"})}):y.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M5 5V0H7V5H12V7H7V12H5V7H0V5H5Z",fill:"#1B1A1B"})})})]}),y.jsx("div",{className:`faq-answer ${o?"faq-answer-active":""}`,children:n.answer})]},i)})}),y.jsxs("div",{className:"faq-bottom-banner",children:[y.jsxs("div",{className:"banner-avatars","aria-hidden":"true",children:[y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/sign.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/crew-demo.webp')"}}),y.jsx("div",{className:"banner-avatar",style:{backgroundImage:"url('./img/pex-board.webp')"}})]}),y.jsxs("div",{className:"banner-contact",children:[y.jsx("span",{className:"banner-text",children:"More questions? Email Dave any time."}),y.jsxs("div",{className:"banner-email-row",children:[y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#1E5CC8",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#1E5CC8",strokeWidth:"2"})]}),y.jsx("a",{className:"banner-email",href:"mailto:davekohn1972@gmail.com",children:"davekohn1972@gmail.com"})]})]})]})]})]})},Th=r=>y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:r}),TP=[{label:"Phone",value:Yr,href:Tr,external:!1,icon:Th(y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}))},{label:"Email",value:"davekohn1972@gmail.com",href:"mailto:davekohn1972@gmail.com",external:!1,icon:Th(y.jsxs(y.Fragment,{children:[y.jsx("path",{d:"M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M22 6L12 13L2 6",stroke:"#FEFEFF",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]}))},{label:"Facebook",value:"facebook.com/dtmplumbingandheating",href:"https://www.facebook.com/dtmplumbingandheating/",external:!0,icon:Th(y.jsx("path",{d:"M21 11.5C21 16.1944 16.9706 20 12 20C10.7441 20 9.54924 19.761 8.46162 19.3361C7.81724 19.0843 7.08581 19.1416 6.48627 19.4891L4.85503 20.4354C4.30058 20.7573 3.65595 20.183 3.88219 19.5694C4.05315 19.1056 4.12076 18.6655 4.09579 18.1963C4.05389 17.4093 3.75438 16.666 3.32785 16.0029C2.47402 14.675 2 13.136 2 11.5C2 6.80558 6.02944 3 11 3C15.9706 3 20 6.80558 20 11.5Z",stroke:"#FEFEFF",strokeWidth:"2"}))}],Xa=()=>y.jsxs("section",{className:"cta-section",id:"contact",children:[y.jsx("style",{children:`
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
          background: url('./img/pex-board.webp') center 55% / cover no-repeat, #0A0A0A;
          box-sizing: border-box;
          border-radius: 32px;
          overflow: hidden;
        }

        @media (max-width: 900px) {
          .cta-section { background: url('./img/pex-board.webp') 60% center / cover no-repeat, #0A0A0A !important; }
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
          background: #D03A15;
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
          color: #D03A15;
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
          background: #1E5CC8;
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
      `}),y.jsx("div",{className:"cta-overlay"}),y.jsxs("div",{className:"cta-content",children:[y.jsxs("div",{className:"cta-left",children:[y.jsxs("h2",{className:"cta-title",children:["No Heat? A Leak?",y.jsx("br",{}),y.jsx("span",{children:"We’re A Phone Call Away."})]}),y.jsx("p",{className:"cta-desc",children:"Heating, air conditioning, plumbing, electrical and remodels from Falls Creek, PA. Always open, so call any time."}),y.jsxs("a",{href:Tr,className:"cta-call-btn",children:[y.jsx("div",{className:"call-icon",children:y.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 16.92V21C22 21.5523 21.5523 22 21 22C10.5066 22 2 13.4934 2 3C2 2.44772 2.44772 2 3 2H7.08C7.5878 2 8.01639 2.3769 8.07342 2.88049L8.52843 6.8998C8.57143 7.27964 8.42398 7.65349 8.13845 7.91572L5.80806 10.0559C7.38799 13.4243 10.5757 16.612 13.9441 18.1919L16.0843 15.8615C16.3465 15.576 16.7204 15.4286 17.1002 15.4716L21.1195 15.9266C21.6231 15.9836 22 16.4122 22 16.92Z",fill:"#D03A15"})})}),y.jsxs("span",{className:"call-text",children:["Call ",Yr]})]}),y.jsxs("div",{className:"cta-trusted",children:[y.jsxs("div",{className:"trusted-avatars","aria-hidden":"true",children:[y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/pex-board.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/tile-shower.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/furnace.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/kitchen-2.webp')"}}),y.jsx("div",{className:"trusted-avatar",style:{backgroundImage:"url('./img/boiler-board.webp')"}})]}),y.jsxs("div",{className:"trusted-info",children:[y.jsxs("div",{className:"trusted-stars",children:[y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"}),y.jsx("div",{className:"trusted-star"})]}),y.jsx("div",{className:"trusted-text",children:"787 people follow DTM on Facebook"})]})]})]}),y.jsx("div",{className:"cta-right",children:y.jsxs("div",{className:"glass-form",children:[y.jsxs("div",{className:"form-header",children:[y.jsx("div",{className:"form-header-icon",children:y.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M14.7 6.3L16.1 7.7L9.4 14.4C9.1 14.7 8.6 14.7 8.3 14.4L7.6 13.7C7.3 13.4 7.3 12.9 7.6 12.6L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M14.7 6.3L18.4 2.6C18.8 2.2 19.4 2.2 19.8 2.6L21.4 4.2C21.8 4.6 21.8 5.2 21.4 5.6L17.7 9.3L14.7 6.3Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M9.4 14.4L2.6 21.2C2.2 21.6 2.2 22.2 2.6 22.6L4.2 24.2C4.6 24.6 5.2 24.6 5.6 24.2L12.4 17.4L9.4 14.4Z",stroke:"#FEFEFF",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]})}),y.jsxs("div",{className:"form-header-text",children:[y.jsx("h3",{className:"form-title",children:"Reach DTM"}),y.jsx("p",{className:"form-subtitle",children:"Call, email, or message us on Facebook."})]})]}),TP.map(r=>y.jsxs("div",{className:"form-group",children:[y.jsx("span",{className:"form-label",children:r.label}),y.jsxs("a",{className:"glass-input glass-link",href:r.href,...r.external?{target:"_blank",rel:"noopener noreferrer"}:{},children:[y.jsx("span",{className:"input-icon","aria-hidden":"true",children:r.icon}),r.value]})]},r.label)),y.jsxs("a",{href:Tr,className:"submit-btn",children:["Call ",Yr,y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("path",{d:"M5 12H19",stroke:"#1E5CC8",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M12 5L19 12L12 19",stroke:"#1E5CC8",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})]})]}),y.jsx("div",{className:"secure-info",children:y.jsx("span",{className:"secure-text",children:"Falls Creek, PA 15840 · Visa, Mastercard, Discover, Amex"})})]})})]})]}),EP=()=>y.jsxs("footer",{className:"footer-outer",children:[y.jsxs("div",{className:"footer-section",children:[y.jsx("style",{children:`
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
          background: #D03A15;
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
          background: #B0310F;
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
          color: #D03A15;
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
          background: #D03A15;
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
          background: url('./img/sign.webp') 22% center;
          background-size: cover;
          background-position: center;
          position: relative;
        }

        .author-badge {
          position: absolute;
          width: 14px;
          height: 14px;
          background: #D03A15;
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
          background: #D03A15;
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
        .agreement-text a { color: #B0310F !important; display: inline-block; padding: 4px 0; min-height: 24px; line-height: 16px; }
        .nav-link { display: inline-flex; min-height: 44px; align-items: center; }
        .footer-concept-note { width: 100%; font-family: 'Inter', sans-serif; font-size: 14px; color: #676667; border-top: 1px solid #EBEAEB; padding: 20px 80px 28px; box-sizing: border-box; max-width: 1600px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; }
        .nav-link:hover {
          color: #D03A15;
        }
      `}),y.jsxs("div",{className:"footer-left",children:[y.jsxs("div",{className:"footer-logo-area",children:[y.jsxs("a",{href:"#/",className:"footer-wordmark","aria-label":"DTM Plumbing and Heating home",children:[y.jsx("span",{style:{color:"#D03A15"},children:"DTM"})," ",y.jsx("span",{style:{color:"#1E5CC8"},children:"Plumbing & Heating"})]}),y.jsxs("div",{className:"footer-address",children:["Falls Creek, PA 15840",y.jsx("br",{}),"Plumbing & Heating, Electrical & Remodeling"]})]}),y.jsxs("div",{className:"newsletter-section",children:[y.jsxs("h2",{className:"newsletter-title",children:["We’re just a",y.jsx("br",{}),"phone call away."]}),y.jsxs("div",{className:"newsletter-form",children:[y.jsx("a",{href:Tr,className:"newsletter-input",children:Yr}),y.jsxs("a",{href:Tr,className:"newsletter-btn",children:["Call ",y.jsx("span",{className:"newsletter-dot"})]})]}),y.jsx("div",{className:"newsletter-agreement",children:y.jsxs("span",{className:"agreement-text",children:["Or email ",y.jsx("a",{href:"mailto:davekohn1972@gmail.com",children:"davekohn1972@gmail.com"}),"."]})})]}),y.jsxs("div",{className:"footer-bottom-left",children:[y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"Socials"}),y.jsx("div",{className:"social-icons",children:y.jsx("a",{href:"https://www.facebook.com/dtmplumbingandheating/",className:"social-icon",target:"_blank",rel:"noopener noreferrer","aria-label":"DTM Plumbing and Heating on Facebook",children:y.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:y.jsx("path",{d:"M22 12C22 6.477 17.523 2 12 2C6.477 2 2 6.477 2 12C2 16.991 5.657 21.128 10.438 21.881V14.89H7.898V12H10.438V9.797C10.438 7.274 11.984 5.922 14.125 5.922C15.195 5.922 16.32 6.117 16.32 6.117V8.531H15.086C13.875 8.531 13.5 9.281 13.5 10.039V12H16.203L15.773 14.89H13.5V21.881C18.343 21.128 22 16.991 22 12Z",fill:"currentColor"})})})})]}),y.jsxs("div",{className:"footer-bottom-group",children:[y.jsx("span",{className:"group-title",children:"We Accept"}),y.jsxs("div",{className:"legal-links",children:[y.jsx("span",{className:"legal-link",children:"Visa · Mastercard"}),y.jsx("span",{className:"legal-link",children:"Discover · Amex"})]})]})]})]}),y.jsxs("div",{className:"footer-right",children:[y.jsxs("h3",{className:"footer-quote",children:["Furnaces, central air, water lines, outlets, new kitchens and baths. ",y.jsx("strong",{children:"One phone call to DTM in Falls Creek."})]}),y.jsxs("div",{className:"footer-author",children:[y.jsx("div",{className:"footer-author-avatar",children:y.jsx("div",{className:"author-badge"})}),y.jsxs("div",{className:"author-info",children:[y.jsx("span",{className:"author-name",children:"Dave Kohn"}),y.jsx("span",{className:"author-role",children:"Owner, DTM Plumbing and Heating"})]})]}),y.jsxs("div",{className:"footer-contact",children:[y.jsx("a",{className:"contact-phone",href:Tr,children:Yr}),y.jsxs("div",{className:"contact-email-row",children:[y.jsx("div",{className:"email-icon",children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[y.jsx("rect",{x:"4",y:"6",width:"16",height:"12",rx:"2",stroke:"#FEFEFF",strokeWidth:"2"}),y.jsx("path",{d:"M4 8L12 13L20 8",stroke:"#FEFEFF",strokeWidth:"2"})]})}),y.jsx("a",{className:"contact-email",href:"mailto:davekohn1972@gmail.com",children:"davekohn1972@gmail.com"})]})]}),y.jsxs("div",{className:"footer-nav",children:[y.jsx("span",{className:"group-title",style:{marginBottom:"16px",display:"block"},children:"Navigation"}),y.jsx("ul",{className:"nav-list",children:Cw.filter(r=>r.href!=="#/").map(r=>y.jsxs("li",{className:"nav-item",children:[y.jsx("div",{className:"nav-bullet"}),y.jsx("a",{href:r.href,className:"nav-link",children:r.label})]},r.href))})]})]})]}),y.jsxs("div",{className:"footer-concept-note",children:[y.jsx("span",{children:"Design concept by Websmith for DTM Plumbing and Heating. Not the official site."}),y.jsx("span",{children:"Photos and customer words from DTM’s Facebook page."})]})]});var Gx="1.3.32";function Pw(r,e,n){return Math.max(r,Math.min(e,n))}function CP(r,e,n){return(1-n)*r+n*e}function PP(r,e,n,i){return CP(r,e,1-Math.exp(-n*i))}function qx(r,e){return(r%e+e)%e}const MP=.05;var jP=class{constructor(){ne(this,"isRunning",!1);ne(this,"value",0);ne(this,"from",0);ne(this,"to",0);ne(this,"currentTime",0);ne(this,"lerp");ne(this,"duration");ne(this,"easing");ne(this,"onUpdate")}advance(r){var n;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const i=Pw(0,this.currentTime/this.duration,1);e=i>=1;const o=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=PP(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<MP&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(n=this.onUpdate)==null||n.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:n,duration:i,easing:o,onStart:l,onUpdate:u}){this.from=this.value=r,this.to=e,this.lerp=n,this.duration=i,this.easing=o,this.currentTime=0,this.isRunning=!0,l==null||l(),this.onUpdate=u}};function NP(r,e){let n;return function(...i){clearTimeout(n),n=setTimeout(()=>{n=void 0,r.apply(this,i)},e)}}var FP=class{constructor(r,e,{autoResize:n=!0,debounce:i=250}={}){ne(this,"wrapper");ne(this,"content");ne(this,"width",0);ne(this,"height",0);ne(this,"scrollHeight",0);ne(this,"scrollWidth",0);ne(this,"debouncedResize");ne(this,"wrapperResizeObserver");ne(this,"contentResizeObserver");ne(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ne(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ne(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,n&&(this.debouncedResize=NP(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Mw=class{constructor(){ne(this,"events",{})}emit(r,...e){var i;const n=this.events[r]||[];for(let o=0,l=n.length;o<l;o++)(i=n[o])==null||i.call(n,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}}off(r,e){var n;this.events[r]=(n=this.events[r])==null?void 0:n.filter(i=>e!==i)}destroy(){this.events={}}};const Qx=40,AP=.875,DP=new Set(["button","checkbox","image","reset","submit"]);function RP(r,e){return r instanceof HTMLElement?r.matches("button, summary")||r instanceof HTMLInputElement&&DP.has(r.type)?e===" ":r.isContentEditable||r.matches("input, textarea, select, video, audio, embed, object")||r.localName.includes("-")&&!r.shadowRoot:!1}function LP({key:r,shiftKey:e},n,i,o){if(e&&r!==" ")return;const l=n*AP;if(r==="ArrowUp")return{deltaX:0,deltaY:-40};if(r==="ArrowDown")return{deltaX:0,deltaY:Qx};if(r==="ArrowLeft")return{deltaX:-40,deltaY:0};if(r==="ArrowRight")return{deltaX:Qx,deltaY:0};if(r==="PageUp")return{deltaX:0,deltaY:-l};if(r==="PageDown")return{deltaX:0,deltaY:l};if(r===" ")return{deltaX:0,deltaY:e?-l:l};if(r==="Home")return{deltaX:0,deltaY:-i};if(r==="End")return{deltaX:0,deltaY:o-i}}const zP=100/6,es={passive:!1};function Zx(r,e){return r===1?zP:r===2?e:1}var OP=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){ne(this,"element");ne(this,"options");ne(this,"touchStart",{x:0,y:0});ne(this,"lastDelta",{x:0,y:0});ne(this,"window",{width:0,height:0});ne(this,"emitter",new Mw);ne(this,"onTouchStart",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});ne(this,"onTouchMove",r=>{const{clientX:e,clientY:n}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=n,this.lastDelta={x:i,y:o},this.emitter.emit("scroll",{deltaX:i,deltaY:o,event:r})});ne(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});ne(this,"onWheel",r=>{const{deltaMode:e}=r;let{deltaX:n,deltaY:i}=r;const o=Zx(e,this.window.width),l=Zx(e,this.window.height);n*=o,i*=l,n*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});ne(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,es),this.element.addEventListener("touchstart",this.onTouchStart,es),this.element.addEventListener("touchmove",this.onTouchMove,es),this.element.addEventListener("touchend",this.onTouchEnd,es)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,es),this.element.removeEventListener("touchstart",this.onTouchStart,es),this.element.removeEventListener("touchmove",this.onTouchMove,es),this.element.removeEventListener("touchend",this.onTouchEnd,es)}};const Jx=r=>Math.min(1,1.001-2**(-10*r)),Ka=new WeakMap;var IP=class jw{constructor({wrapper:e=window,content:n=document.documentElement,eventsTarget:i=e,smoothWheel:o=!0,syncTouch:l=!1,syncTouchLerp:u=.075,touchInertiaExponent:c=1.7,duration:d,easing:p,lerp:m=.1,infinite:x=!1,orientation:v="vertical",gestureOrientation:w=v==="horizontal"?"both":"vertical",touchMultiplier:k=1,wheelMultiplier:S=1,autoResize:b=!0,prevent:C,virtualScroll:M,overscroll:j=!0,autoRaf:P=!1,anchors:R=!1,autoToggle:O=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:I=!1,naiveDimensions:H=I,stopInertiaOnNavigate:z=!1,respectReducedMotion:J=!0,smoothKeyboard:Y=!1}={}){ne(this,"_isScrolling",!1);ne(this,"_isStopped",!1);ne(this,"_isLocked",!1);ne(this,"_isManuallyLocked",!1);ne(this,"_preventNextNativeScrollEvent",!1);ne(this,"_resetVelocityTimeout",null);ne(this,"_rafId",null);ne(this,"_isDraggingSelection",!1);ne(this,"_pressedNode",null);ne(this,"nestedInstances",new Set);ne(this,"_nestedSweepFrame",0);ne(this,"_adopter",null);ne(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));ne(this,"isTouching");ne(this,"isIos");ne(this,"time",0);ne(this,"userData",{});ne(this,"lastVelocity",0);ne(this,"velocity",0);ne(this,"direction",0);ne(this,"options");ne(this,"targetScroll");ne(this,"animatedScroll");ne(this,"animate",new jP);ne(this,"emitter",new Mw);ne(this,"dimensions");ne(this,"virtualScroll");ne(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});ne(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});ne(this,"onTransitionEnd",e=>{var n;(n=e.propertyName)!=null&&n.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});ne(this,"onClick",e=>{const n=e.composedPath().flatMap(o=>{if(!(o instanceof HTMLAnchorElement&&o.href))return[];try{return[new URL(o.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){const o=n.find(l=>i.host===l.host&&i.pathname===l.pathname&&l.hash);if(o){const l=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:u}=o,c=document.getElementById(u.slice(1))?u:u.replace(/(?:%[\da-f]{2})+/gi,d=>{try{return decodeURIComponent(d)}catch{return d}});this.scrollTo(c,l);return}}if(this.options.stopInertiaOnNavigate&&n.some(o=>i.host===o.host&&i.pathname!==o.pathname)){this.internalReset();return}});ne(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});ne(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});ne(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});ne(this,"onKeyDown",e=>{var l;if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let n=e.composedPath();if(RP(n[0],e.key))return;const i=(l=this._pressedNode)==null?void 0:l.deref();if(n[0]===document.body&&(i!=null&&i.isConnected)){n=[];for(let u=i;u;u=u.parentNode??u.host??null)n.push(u)}if(!n.includes(this.rootElement)||this.prefersReducedMotion)return;const o=LP(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?qx(this.targetScroll,this.limit):this.targetScroll,this.limit);o&&this.onVirtualScroll({...o,event:e},n)});ne(this,"onVirtualScroll",(e,n=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:i,deltaY:o,event:l}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:o,event:l}),l.ctrlKey||l.lenisStopPropagation)return;const u=l.type.includes("touch"),c=l.type.includes("wheel"),d=l.type==="keydown";if(u&&this.isIos&&(l.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(l)),this._isDraggingSelection)){l.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=l.type==="touchstart"||l.type==="touchmove";const p=i===0&&o===0;if(this.options.syncTouch&&u&&l.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const m=this.options.gestureOrientation==="vertical"&&o===0||this.options.gestureOrientation==="horizontal"&&i===0,x=this.options.allowNestedScroll==="smooth";if(p||m&&!x)return;const v=Math.abs(i)>=Math.abs(o)?"horizontal":"vertical";if(this._adopter&&v!==(this.isHorizontal?"horizontal":"vertical"))return;const w=n.slice(0,n.indexOf(this.rootElement)),k=this.options.prevent,S=O=>{var D,I,H,z,J,Y;return typeof k=="function"&&(k==null?void 0:k(O))||((D=O.hasAttribute)==null?void 0:D.call(O,"data-lenis-prevent"))||v==="vertical"&&((I=O.hasAttribute)==null?void 0:I.call(O,"data-lenis-prevent-vertical"))||v==="horizontal"&&((H=O.hasAttribute)==null?void 0:H.call(O,"data-lenis-prevent-horizontal"))||u&&((z=O.hasAttribute)==null?void 0:z.call(O,"data-lenis-prevent-touch"))||c&&((J=O.hasAttribute)==null?void 0:J.call(O,"data-lenis-prevent-wheel"))||d&&((Y=O.hasAttribute)==null?void 0:Y.call(O,"data-lenis-prevent-keyboard"))},b=w.find(O=>O instanceof HTMLElement&&(S(O)||(this.options.allowNestedScroll||d)&&this.hasNestedScroll(O,{deltaX:i,deltaY:o})));if(b){x&&(c&&this.options.smoothWheel||u&&this.options.syncTouch)&&!w.slice(w.indexOf(b)).some(O=>O instanceof HTMLElement&&S(O))&&this.isNestedAdoptable(b)&&this.adoptNestedScroller(b,e);return}if(m)return;const C=this.options.syncTouch&&u||this.options.smoothWheel&&c||d,M=!C&&l.type==="touchmove"&&!l.cancelable;if(this.isStopped||this.isLocked&&!M){l.cancelable&&l.preventDefault();return}if(!C){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),l.lenisStopPropagation=!0;return}let j=o;this.options.gestureOrientation==="both"?j=Math.abs(o)>Math.abs(i)?o:i:this.options.gestureOrientation==="horizontal"&&(j=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?j:o)>0||this.animatedScroll===this.limit&&(this._adopter?j:o)<0))&&(l.lenisStopPropagation=!0),l.cancelable&&l.preventDefault();const P=u&&this.options.syncTouch,R=u&&l.type==="touchend";R&&(j=Math.sign(j)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+j,{programmatic:!1,...P?{lerp:R?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});ne(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});ne(this,"raf",e=>{const n=this.time||e;if(this.time=e,this.animate.advance((e-n)*.001),this.nestedInstances.size>0){for(const i of this.nestedInstances)i.time=n,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Gx,window.lenis||(window.lenis={}),window.lenis.version=Gx,v==="horizontal"&&(window.lenis.horizontal=!0),l===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof d=="number"&&typeof p!="function"?p=Jx:typeof p=="function"&&typeof d!="number"&&(d=1),this.options={wrapper:e,content:n,eventsTarget:i,smoothWheel:o,syncTouch:l,syncTouchLerp:u,touchInertiaExponent:c,duration:d,easing:p,lerp:m,infinite:x,gestureOrientation:w,orientation:v,touchMultiplier:k,wheelMultiplier:S,autoResize:b,prevent:C,virtualScroll:M,overscroll:j,autoRaf:P,anchors:R,autoToggle:O,allowNestedScroll:D,naiveDimensions:H,stopInertiaOnNavigate:z,respectReducedMotion:J,smoothKeyboard:Y},this.dimensions=new FP(e,n,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new OP(i,{touchMultiplier:k,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ka.set(this.rootElement,this)}static get(e){return Ka.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ka.get(this.rootElement)===this&&Ka.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,n){return this.emitter.on(e,n)}off(e,n){return this.emitter.off(e,n)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const n=window.getSelection();if(!n||n.isCollapsed||n.rangeCount===0)return!1;const i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;const o=n.getRangeAt(0).getClientRects();if(o.length===0)return!1;const l=o[0],u=o[o.length-1],c=40,d=Math.hypot(i.clientX-l.left,i.clientY-l.top)<=c,p=Math.hypot(i.clientX-u.right,i.clientY-u.bottom)<=c;return d||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:n=0,immediate:i=!1,lock:o=!1,programmatic:l=!0,lerp:u=l?this.options.lerp:void 0,duration:c=l?this.options.duration:void 0,easing:d=l?this.options.easing:void 0,onStart:p,onComplete:m,force:x=!1,userData:v}={}){if(this.prefersReducedMotion&&(l?i=!0:(u=1,c=void 0,d=void 0)),(this.isStopped||this._isLocked)&&!x)return;let w=e,k=n;if(typeof w=="string"&&["top","left","start","#"].includes(w))w=0;else if(typeof w=="string"&&["bottom","right","end"].includes(w))w=this.limit;else{let S=null;if(typeof w=="string"?(S=w.startsWith("#")?document.getElementById(w.slice(1)):document.querySelector(w),S||(w==="#top"?w=0:console.warn("Lenis: Target not found",w))):w instanceof Element&&(S=w),S){if(this.options.wrapper!==window){const R=this.rootElement.getBoundingClientRect();k-=this.isHorizontal?R.left:R.top}const b=S.getBoundingClientRect(),C=getComputedStyle(S),M=this.isHorizontal?Number.parseFloat(C.scrollMarginLeft):Number.parseFloat(C.scrollMarginTop),j=getComputedStyle(this.rootElement),P=this.isHorizontal?Number.parseFloat(j.scrollPaddingLeft):Number.parseFloat(j.scrollPaddingTop);w=(this.isHorizontal?b.left:b.top)+this.animatedScroll-(Number.isNaN(M)?0:M)-(Number.isNaN(P)?0:P)}}if(typeof w=="number"){if(w+=k,this.options.infinite){if(l){this.targetScroll=this.animatedScroll=this.scroll;const S=w-this.animatedScroll;S>this.limit/2?w-=this.limit:S<-this.limit/2&&(w+=this.limit)}}else w=Pw(0,w,this.limit);if(w===this.targetScroll){p==null||p(this),m==null||m(this);return}if(this.userData=v??{},i){this.animatedScroll=this.targetScroll=w,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}l||(this.targetScroll=w),typeof c=="number"&&typeof d!="function"?d=Jx:typeof d=="function"&&typeof c!="number"&&(c=1),this.animate.fromTo(this.animatedScroll,w,{duration:c,easing:d,lerp:u,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",p==null||p(this)},onUpdate:(S,b)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=S-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=S,this.setScroll(this.scroll),l&&(this.targetScroll=S),b||this.emit(),b&&(this.internalReset(),this.emit(),m==null||m(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ka.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,n){var p;const i=getComputedStyle(e),o=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,l=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,u=o&&!l?"horizontal":"vertical",c=(p=window.lenis)==null?void 0:p.horizontal,d=new jw({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:u,gestureOrientation:u,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});d._adopter=this,window.lenis&&(window.lenis.horizontal=c),this.nestedInstances.add(d),n.event.type.includes("touch")&&(d.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,d.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,d.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,d.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),d.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:n,deltaY:i}){const o=Date.now();e._lenis||(e._lenis={});const l=e._lenis;let u,c,d,p,m,x,v,w,k,S;if(o-(l.time??0)>2e3){l.time=Date.now();const D=window.getComputedStyle(e);if(l.computedStyle=D,u=["auto","overlay","scroll"].includes(D.overflowX),c=["auto","overlay","scroll"].includes(D.overflowY),m=["auto"].includes(D.overscrollBehaviorX),x=["auto"].includes(D.overscrollBehaviorY),l.hasOverflowX=u,l.hasOverflowY=c,!(u||c))return!1;v=e.scrollWidth,w=e.scrollHeight,k=e.clientWidth,S=e.clientHeight,d=v>k,p=w>S,l.isScrollableX=d,l.isScrollableY=p,l.scrollWidth=v,l.scrollHeight=w,l.clientWidth=k,l.clientHeight=S,l.hasOverscrollBehaviorX=m,l.hasOverscrollBehaviorY=x}else d=l.isScrollableX,p=l.isScrollableY,u=l.hasOverflowX,c=l.hasOverflowY,v=l.scrollWidth,w=l.scrollHeight,k=l.clientWidth,S=l.clientHeight,m=l.hasOverscrollBehaviorX,x=l.hasOverscrollBehaviorY;if(!(u&&d||c&&p))return!1;const b=Math.abs(n)>=Math.abs(i)?"horizontal":"vertical";let C,M,j,P,R,O;if(b==="horizontal")C=Math.round(e.scrollLeft),M=v-k,j=n,P=u,R=d,O=m;else if(b==="vertical")C=Math.round(e.scrollTop),M=w-S,j=i,P=c,R=p,O=x;else return!1;return!O&&(C>=M||C<=0)?!0:(j>0?C<M:C>0)&&P&&R}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?qx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};function Ti(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Nw(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ur={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Ml={duration:.5,overwrite:!1,delay:0},hm,en,at,Er=1e8,Ke=1/Er,hp=Math.PI*2,VP=hp/4,BP=0,Fw=Math.sqrt,HP=Math.cos,WP=Math.sin,Kt=function(e){return typeof e=="string"},vt=function(e){return typeof e=="function"},Ni=function(e){return typeof e=="number"},pm=function(e){return typeof e>"u"},hi=function(e){return typeof e=="object"},Hn=function(e){return e!==!1},mm=function(){return typeof window<"u"},uc=function(e){return vt(e)||Kt(e)},Aw=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},hn=Array.isArray,UP=/random\([^)]+\)/g,$P=/,\s*/g,ev=/(?:-?\.?\d|\.)+/gi,Dw=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Wo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Eh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Rw=/[+-]=-?[.\d]+/,YP=/[^,'"\[\]\s]+/gi,XP=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,dt,si,pp,gm,cr={},qc={},Lw,zw=function(e){return(qc=ra(e,cr))&&Yn},ym=function(e,n){return console.warn("Invalid property",e,"set to",n,"Missing plugin? gsap.registerPlugin()")},jl=function(e,n){return!n&&console.warn(e)},Ow=function(e,n){return e&&(cr[e]=n)&&qc&&(qc[e]=n)||cr},Nl=function(){return 0},KP={suppressEvents:!0,isStart:!0,kill:!1},Mc={suppressEvents:!0,kill:!1},GP={suppressEvents:!0},xm={},us=[],mp={},Iw,rr={},Ch={},tv=30,jc=[],vm="",wm=function(e){var n=e[0],i,o;if(hi(n)||vt(n)||(e=[e]),!(i=(n._gsap||{}).harness)){for(o=jc.length;o--&&!jc[o].targetTest(n););i=jc[o]}for(o=e.length;o--;)e[o]&&(e[o]._gsap||(e[o]._gsap=new a_(e[o],i)))||e.splice(o,1);return e},Gs=function(e){return e._gsap||wm(Cr(e))[0]._gsap},Vw=function(e,n,i){return(i=e[n])&&vt(i)?e[n]():pm(i)&&e.getAttribute&&e.getAttribute(n)||i},Wn=function(e,n){return(e=e.split(",")).forEach(n)||e},bt=function(e){return Math.round(e*1e5)/1e5||0},ft=function(e){return Math.round(e*1e7)/1e7||0},Yo=function(e,n){var i=n.charAt(0),o=parseFloat(n.substr(2));return e=parseFloat(e),i==="+"?e+o:i==="-"?e-o:i==="*"?e*o:e/o},qP=function(e,n){for(var i=n.length,o=0;e.indexOf(n[o])<0&&++o<i;);return o<i},Qc=function(){var e=us.length,n=us.slice(0),i,o;for(mp={},us.length=0,i=0;i<e;i++)o=n[i],o&&o._lazy&&(o.render(o._lazy[0],o._lazy[1],!0)._lazy=0)},_m=function(e){return!!(e._initted||e._startAt||e.add)},Bw=function(e,n,i,o){us.length&&!en&&Qc(),e.render(n,i,!!(en&&n<0&&_m(e))),us.length&&!en&&Qc()},Hw=function(e){var n=parseFloat(e);return(n||n===0)&&(e+"").match(YP).length<2?n:Kt(e)?e.trim():e},Ww=function(e){return e},fr=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},QP=function(e){return function(n,i){for(var o in i)o in n||o==="duration"&&e||o==="ease"||(n[o]=i[o])}},ra=function(e,n){for(var i in n)e[i]=n[i];return e},nv=function r(e,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=hi(n[i])?r(e[i]||(e[i]={}),n[i]):n[i]);return e},Zc=function(e,n){var i={},o;for(o in e)o in n||(i[o]=e[o]);return i},ml=function(e){var n=e.parent||dt,i=e.keyframes?QP(hn(e.keyframes)):fr;if(Hn(e.inherit))for(;n;)i(e,n.vars.defaults),n=n.parent||n._dp;return e},ZP=function(e,n){for(var i=e.length,o=i===n.length;o&&i--&&e[i]===n[i];);return i<0},Uw=function(e,n,i,o,l){var u=e[o],c;if(l)for(c=n[l];u&&u[l]>c;)u=u._prev;return u?(n._next=u._next,u._next=n):(n._next=e[i],e[i]=n),n._next?n._next._prev=n:e[o]=n,n._prev=u,n.parent=n._dp=e,n},gf=function(e,n,i,o){i===void 0&&(i="_first"),o===void 0&&(o="_last");var l=n._prev,u=n._next;l?l._next=u:e[i]===n&&(e[i]=u),u?u._prev=l:e[o]===n&&(e[o]=l),n._next=n._prev=n.parent=null},ps=function(e,n){e.parent&&(!n||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},qs=function(e,n){if(e&&(!n||n._end>e._dur||n._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},JP=function(e){for(var n=e.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return e},gp=function(e,n,i,o){return e._startAt&&(en?e._startAt.revert(Mc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(n,!0,o))},e5=function r(e){return!e||e._ts&&r(e.parent)},rv=function(e){return e._repeat?ia(e._tTime,e=e.duration()+e._rDelay)*e:0},ia=function(e,n){var i=Math.floor(e=ft(e/n));return e&&i===e?i-1:i},Jc=function(e,n){return(e-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},yf=function(e){return e._end=ft(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ke)||0))},xf=function(e,n){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=ft(i._time-(e._ts>0?n/e._ts:((e._dirty?e.totalDuration():e._tDur)-n)/-e._ts)),yf(e),i._dirty||qs(i,e)),e},$w=function(e,n){var i;if((n._time||!n._dur&&n._initted||n._start<e._time&&(n._dur||!n.add))&&(i=Jc(e.rawTime(),n),(!n._dur||$l(0,n.totalDuration(),i)-n._tTime>Ke)&&n.render(i,!0)),qs(e,n)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ke}},li=function(e,n,i,o){return n.parent&&ps(n),n._start=ft((Ni(i)?i:!i&&ef(n)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==dt?_r(e,i,n):e._time)+n._delay),n._end=ft(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),Uw(e,n,"_first","_last",e._sort?"_start":0),ef(n)||(e._recent=n),o||$w(e,n),e._ts<0&&xf(e,e._tTime),e},Yw=function(e,n){return(cr.ScrollTrigger||ym("scrollTrigger",n))&&cr.ScrollTrigger.create(n,e)},Xw=function(e,n,i,o,l){if(km(e,n,l),!e._initted)return 1;if(!i&&e._pt&&!en&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Iw!==sr.frame)return us.push(e),e._lazy=[l,o],1},t5=function r(e){var n=e.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||r(n))},ef=function(e){var n=e.data;return n==="isFromStart"||n==="isStart"},n5=function(e,n,i,o){var l=e.ratio,u=n<0||!n&&(!e._start&&t5(e)&&!(!e._initted&&ef(e))||(e._ts<0||e._dp._ts<0)&&!ef(e))?0:1,c=e._rDelay,d=0,p,m,x;if(c&&e._repeat&&(d=$l(0,e._tDur,n),m=ia(d,c),e._yoyo&&m&1&&(u=1-u),m!==ia(e._tTime,c)&&(l=1-u,e.vars.repeatRefresh&&e._initted&&e.invalidate())),u!==l||en||o||e._zTime===Ke||!n&&e._zTime){if(!e._initted&&Xw(e,n,o,i,d))return;for(x=e._zTime,e._zTime=n||(i?Ke:0),i||(i=n&&!x),e.ratio=u,e._from&&(u=1-u),e._time=0,e._tTime=d,p=e._pt;p;)p.r(u,p.d),p=p._next;n<0&&gp(e,n,i,!0),e._onUpdate&&!i&&or(e,"onUpdate"),d&&e._repeat&&!i&&e.parent&&or(e,"onRepeat"),(n>=e._tDur||n<0)&&e.ratio===u&&(u&&ps(e,1),!i&&!en&&(or(e,u?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=n)},r5=function(e,n,i){var o;if(i>n)for(o=e._first;o&&o._start<=i;){if(o.data==="isPause"&&o._start>n)return o;o=o._next}else for(o=e._last;o&&o._start>=i;){if(o.data==="isPause"&&o._start<n)return o;o=o._prev}},sa=function(e,n,i,o){var l=e._repeat,u=ft(n)||0,c=e._tTime/e._tDur;return c&&!o&&(e._time*=u/e._dur),e._dur=u,e._tDur=l?l<0?1e10:ft(u*(l+1)+e._rDelay*l):u,c>0&&!o&&xf(e,e._tTime=e._tDur*c),e.parent&&yf(e),i||qs(e.parent,e),e},iv=function(e){return e instanceof In?qs(e):sa(e,e._dur)},i5={_start:0,endTime:Nl,totalDuration:Nl},_r=function r(e,n,i){var o=e.labels,l=e._recent||i5,u=e.duration()>=Er?l.endTime(!1):e._dur,c,d,p;return Kt(n)&&(isNaN(n)||n in o)?(d=n.charAt(0),p=n.substr(-1)==="%",c=n.indexOf("="),d==="<"||d===">"?(c>=0&&(n=n.replace(/=/,"")),(d==="<"?l._start:l.endTime(l._repeat>=0))+(parseFloat(n.substr(1))||0)*(p?(c<0?l:i).totalDuration()/100:1)):c<0?(n in o||(o[n]=u),o[n]):(d=parseFloat(n.charAt(c-1)+n.substr(c+1)),p&&i&&(d=d/100*(hn(i)?i[0]:i).totalDuration()),c>1?r(e,n.substr(0,c-1),i)+d:u+d)):n==null?u:+n},gl=function(e,n,i){var o=Ni(n[1]),l=(o?2:1)+(e<2?0:1),u=n[l],c,d;if(o&&(u.duration=n[1]),u.parent=i,e){for(c=u,d=i;d&&!("immediateRender"in c);)c=d.vars.defaults||{},d=Hn(d.vars.inherit)&&d.parent;u.immediateRender=Hn(c.immediateRender),e<2?u.runBackwards=1:u.startAt=n[l-1]}return new Nt(n[0],u,n[l+1])},vs=function(e,n){return e||e===0?n(e):n},$l=function(e,n,i){return i<e?e:i>n?n:i},fn=function(e,n){return!Kt(e)||!(n=XP.exec(e))?"":n[1]},s5=function(e,n,i){return vs(i,function(o){return $l(e,n,o)})},yp=[].slice,Kw=function(e,n){return e&&hi(e)&&"length"in e&&(!n&&!e.length||e.length-1 in e&&hi(e[0]))&&!e.nodeType&&e!==si},o5=function(e,n,i){return i===void 0&&(i=[]),e.forEach(function(o){var l;return Kt(o)&&!n||Kw(o,1)?(l=i).push.apply(l,Cr(o)):i.push(o)})||i},Cr=function(e,n,i){return at&&!n&&at.selector?at.selector(e):Kt(e)&&!i&&(pp||!oa())?yp.call((n||gm).querySelectorAll(e),0):hn(e)?o5(e,i):Kw(e)?yp.call(e,0):e?[e]:[]},xp=function(e){return e=Cr(e)[0]||jl("Invalid scope")||{},function(n){var i=e.current||e.nativeElement||e;return Cr(n,i.querySelectorAll?i:i===e?jl("Invalid scope")||gm.createElement("div"):e)}},Gw=function(e){return e.sort(function(){return .5-Math.random()})},qw=function(e){if(vt(e))return e;var n=hi(e)?e:{each:e},i=Qs(n.ease),o=n.from||0,l=parseFloat(n.base)||0,u={},c=o>0&&o<1,d=isNaN(o)||c,p=n.axis,m=o,x=o;return Kt(o)?m=x={center:.5,edges:.5,end:1}[o]||0:!c&&d&&(m=o[0],x=o[1]),function(v,w,k){var S=(k||n).length,b=u[S],C,M,j,P,R,O,D,I,H;if(!b){if(H=n.grid==="auto"?0:(n.grid||[1,Er])[1],!H){for(D=-Er;D<(D=k[H++].getBoundingClientRect().left)&&H<S;);H<S&&H--}for(b=u[S]=[],C=d?Math.min(H,S)*m-.5:o%H,M=H===Er?0:d?S*x/H-.5:o/H|0,D=0,I=Er,O=0;O<S;O++)j=O%H-C,P=M-(O/H|0),b[O]=R=p?Math.abs(p==="y"?P:j):Fw(j*j+P*P),R>D&&(D=R),R<I&&(I=R);o==="random"&&Gw(b),b.max=D-I,b.min=I,b.v=S=(parseFloat(n.amount)||parseFloat(n.each)*(H>S?S-1:p?p==="y"?S/H:H:Math.max(H,S/H))||0)*(o==="edges"?-1:1),b.b=S<0?l-S:l,b.u=fn(n.amount||n.each)||0,i=i&&S<0?v5(i):i}return S=(b[v]-b.min)/b.max||0,ft(b.b+(i?i(S):S)*b.v)+b.u}},vp=function(e){var n=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var o=ft(Math.round(parseFloat(i)/e)*e*n);return(o-o%1)/n+(Ni(i)?0:fn(i))}},Qw=function(e,n){var i=hn(e),o,l;return!i&&hi(e)&&(o=i=e.radius||Er,e.values?(e=Cr(e.values),(l=!Ni(e[0]))&&(o*=o)):e=vp(e.increment)),vs(n,i?vt(e)?function(u){return l=e(u),Math.abs(l-u)<=o?l:u}:function(u){for(var c=parseFloat(l?u.x:u),d=parseFloat(l?u.y:0),p=Er,m=0,x=e.length,v,w;x--;)l?(v=e[x].x-c,w=e[x].y-d,v=v*v+w*w):v=Math.abs(e[x]-c),v<p&&(p=v,m=x);return m=!o||p<=o?e[m]:u,l||m===u||Ni(u)?m:m+fn(u)}:vp(e))},Zw=function(e,n,i,o){return vs(hn(e)?!n:i===!0?!!(i=0):!o,function(){return hn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(o=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(n-e+i*.99))/i)*i*o)/o})},a5=function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];return function(o){return n.reduce(function(l,u){return u(l)},o)}},l5=function(e,n){return function(i){return e(parseFloat(i))+(n||fn(i))}},u5=function(e,n,i){return e_(e,n,0,1,i)},Jw=function(e,n,i){return vs(i,function(o){return e[~~n(o)]})},c5=function r(e,n,i){var o=n-e;return hn(e)?Jw(e,r(0,e.length),n):vs(i,function(l){return(o+(l-e)%o)%o+e})},f5=function r(e,n,i){var o=n-e,l=o*2;return hn(e)?Jw(e,r(0,e.length-1),n):vs(i,function(u){return u=(l+(u-e)%l)%l||0,e+(u>o?l-u:u)})},Fl=function(e){return e.replace(UP,function(n){var i=n.indexOf("[")+1,o=n.substring(i||7,i?n.indexOf("]"):n.length-1).split($P);return Zw(i?o:+o[0],i?0:+o[1],+o[2]||1e-5)})},e_=function(e,n,i,o,l){var u=n-e,c=o-i;return vs(l,function(d){return i+((d-e)/u*c||0)})},d5=function r(e,n,i,o){var l=isNaN(e+n)?0:function(w){return(1-w)*e+w*n};if(!l){var u=Kt(e),c={},d,p,m,x,v;if(i===!0&&(o=1)&&(i=null),u)e={p:e},n={p:n};else if(hn(e)&&!hn(n)){for(m=[],x=e.length,v=x-2,p=1;p<x;p++)m.push(r(e[p-1],e[p]));x--,l=function(k){k*=x;var S=Math.min(v,~~k);return m[S](k-S)},i=n}else o||(e=ra(hn(e)?[]:{},e));if(!m){for(d in n)Sm.call(c,e,d,"get",n[d]);l=function(k){return Em(k,c)||(u?e.p:e)}}}return vs(i,l)},sv=function(e,n,i){var o=e.labels,l=Er,u,c,d;for(u in o)c=o[u]-n,c<0==!!i&&c&&l>(c=Math.abs(c))&&(d=u,l=c);return d},or=function(e,n,i){var o=e.vars,l=o[n],u=at,c=e._ctx,d,p,m;if(l)return d=o[n+"Params"],p=o.callbackScope||e,i&&us.length&&Qc(),c&&(at=c),m=d?l.apply(p,d):l.call(p),at=u,m},tl=function(e){return ps(e),e.scrollTrigger&&e.scrollTrigger.kill(!!en),e.progress()<1&&or(e,"onInterrupt"),e},Uo,t_=[],n_=function(e){if(e)if(e=!e.name&&e.default||e,mm()||e.headless){var n=e.name,i=vt(e),o=n&&!i&&e.init?function(){this._props=[]}:e,l={init:Nl,render:Em,add:Sm,kill:M5,modifier:P5,rawVars:0},u={targetTest:0,get:0,getSetter:Tm,aliases:{},register:0};if(oa(),e!==o){if(rr[n])return;fr(o,fr(Zc(e,l),u)),ra(o.prototype,ra(l,Zc(e,u))),rr[o.prop=n]=o,e.targetTest&&(jc.push(o),xm[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}Ow(n,o),e.register&&e.register(Yn,o,Un)}else t_.push(e)},Ge=255,nl={aqua:[0,Ge,Ge],lime:[0,Ge,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ge],navy:[0,0,128],white:[Ge,Ge,Ge],olive:[128,128,0],yellow:[Ge,Ge,0],orange:[Ge,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ge,0,0],pink:[Ge,192,203],cyan:[0,Ge,Ge],transparent:[Ge,Ge,Ge,0]},Ph=function(e,n,i){return e+=e<0?1:e>1?-1:0,(e*6<1?n+(i-n)*e*6:e<.5?i:e*3<2?n+(i-n)*(2/3-e)*6:n)*Ge+.5|0},r_=function(e,n,i){var o=e?Ni(e)?[e>>16,e>>8&Ge,e&Ge]:0:nl.black,l,u,c,d,p,m,x,v,w,k;if(!o){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),nl[e])o=nl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(l=e.charAt(1),u=e.charAt(2),c=e.charAt(3),e="#"+l+l+u+u+c+c+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return o=parseInt(e.substr(1,6),16),[o>>16,o>>8&Ge,o&Ge,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),o=[e>>16,e>>8&Ge,e&Ge]}else if(e.substr(0,3)==="hsl"){if(o=k=e.match(ev),!n)d=+o[0]%360/360,p=+o[1]/100,m=+o[2]/100,u=m<=.5?m*(p+1):m+p-m*p,l=m*2-u,o.length>3&&(o[3]*=1),o[0]=Ph(d+1/3,l,u),o[1]=Ph(d,l,u),o[2]=Ph(d-1/3,l,u);else if(~e.indexOf("="))return o=e.match(Dw),i&&o.length<4&&(o[3]=1),o}else o=e.match(ev)||nl.transparent;o=o.map(Number)}return n&&!k&&(l=o[0]/Ge,u=o[1]/Ge,c=o[2]/Ge,x=Math.max(l,u,c),v=Math.min(l,u,c),m=(x+v)/2,x===v?d=p=0:(w=x-v,p=m>.5?w/(2-x-v):w/(x+v),d=x===l?(u-c)/w+(u<c?6:0):x===u?(c-l)/w+2:(l-u)/w+4,d*=60),o[0]=~~(d+.5),o[1]=~~(p*100+.5),o[2]=~~(m*100+.5)),i&&o.length<4&&(o[3]=1),o},i_=function(e){var n=[],i=[],o=-1;return e.split(cs).forEach(function(l){var u=l.match(Wo)||[];n.push.apply(n,u),i.push(o+=u.length+1)}),n.c=i,n},ov=function(e,n,i){var o="",l=(e+o).match(cs),u=n?"hsla(":"rgba(",c=0,d,p,m,x;if(!l)return e;if(l=l.map(function(v){return(v=r_(v,n,1))&&u+(n?v[0]+","+v[1]+"%,"+v[2]+"%,"+v[3]:v.join(","))+")"}),i&&(m=i_(e),d=i.c,d.join(o)!==m.c.join(o)))for(p=e.replace(cs,"1").split(Wo),x=p.length-1;c<x;c++)o+=p[c]+(~d.indexOf(c)?l.shift()||u+"0,0,0,0)":(m.length?m:l.length?l:i).shift());if(!p)for(p=e.split(cs),x=p.length-1;c<x;c++)o+=p[c]+l[c];return o+p[x]},cs=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in nl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),h5=/hsl[a]?\(/,s_=function(e){var n=e.join(" "),i;if(cs.lastIndex=0,cs.test(n))return i=h5.test(n),e[1]=ov(e[1],i),e[0]=ov(e[0],i,i_(e[1])),!0},Al,sr=(function(){var r=Date.now,e=500,n=33,i=r(),o=i,l=1e3/240,u=l,c=[],d,p,m,x,v,w,k=function S(b){var C=r()-o,M=b===!0,j,P,R,O;if((C>e||C<0)&&(i+=C-n),o+=C,R=o-i,j=R-u,(j>0||M)&&(O=++x.frame,v=R-x.time*1e3,x.time=R=R/1e3,u+=j+(j>=l?0:l-j),P=1),M||(d=p(S)),P)for(w=0;w<c.length;w++)c[w](R,v,O,b)};return x={time:0,frame:0,tick:function(){k(!0)},deltaRatio:function(b){return v/(1e3/(b||60))},wake:function(){Lw&&(!pp&&mm()&&(si=pp=window,gm=si.document||{},cr.gsap=Yn,(si.gsapVersions||(si.gsapVersions=[])).push(Yn.version),zw(qc||si.GreenSockGlobals||!si.gsap&&si||{}),t_.forEach(n_)),m=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&x.sleep(),p=m||function(b){return setTimeout(b,u-x.time*1e3+1|0)},Al=1,k(2))},sleep:function(){(m?cancelAnimationFrame:clearTimeout)(d),Al=0,p=Nl},lagSmoothing:function(b,C){e=b||1/0,n=Math.min(C||33,e)},fps:function(b){l=1e3/(b||240),u=x.time*1e3+l},add:function(b,C,M){var j=C?function(P,R,O,D){b(P,R,O,D),x.remove(j)}:b;return x.remove(b),c[M?"unshift":"push"](j),oa(),j},remove:function(b,C){~(C=c.indexOf(b))&&c.splice(C,1)&&w>=C&&w--},_listeners:c},x})(),oa=function(){return!Al&&sr.wake()},Ve={},p5=/^[\d.\-M][\d.\-,\s]/,m5=/["']/g,g5=function(e){for(var n={},i=e.substr(1,e.length-3).split(":"),o=i[0],l=1,u=i.length,c,d,p;l<u;l++)d=i[l],c=l!==u-1?d.lastIndexOf(","):d.length,p=d.substr(0,c),n[o]=isNaN(p)?p.replace(m5,"").trim():+p,o=d.substr(c+1).trim();return n},y5=function(e){var n=e.indexOf("(")+1,i=e.indexOf(")"),o=e.indexOf("(",n);return e.substring(n,~o&&o<i?e.indexOf(")",i+1):i)},x5=function(e){var n=(e+"").split("("),i=Ve[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[g5(n[1])]:y5(e).split(",").map(Hw)):Ve._CE&&p5.test(e)?Ve._CE("",e):i},v5=function(e){return function(n){return 1-e(1-n)}},Qs=function(e,n){return e&&(vt(e)?e:Ve[e]||x5(e))||n},so=function(e,n,i,o){i===void 0&&(i=function(d){return 1-n(1-d)}),o===void 0&&(o=function(d){return d<.5?n(d*2)/2:1-n((1-d)*2)/2});var l={easeIn:n,easeOut:i,easeInOut:o},u;return Wn(e,function(c){Ve[c]=cr[c]=l,Ve[u=c.toLowerCase()]=i;for(var d in l)Ve[u+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=Ve[c+"."+d]=l[d]}),l},o_=function(e){return function(n){return n<.5?(1-e(1-n*2))/2:.5+e((n-.5)*2)/2}},Mh=function r(e,n,i){var o=n>=1?n:1,l=(i||(e?.3:.45))/(n<1?n:1),u=l/hp*(Math.asin(1/o)||0),c=function(m){return m===1?1:o*Math.pow(2,-10*m)*WP((m-u)*l)+1},d=e==="out"?c:e==="in"?function(p){return 1-c(1-p)}:o_(c);return l=hp/l,d.config=function(p,m){return r(e,p,m)},d},jh=function r(e,n){n===void 0&&(n=1.70158);var i=function(u){return u?--u*u*((n+1)*u+n)+1:0},o=e==="out"?i:e==="in"?function(l){return 1-i(1-l)}:o_(i);return o.config=function(l){return r(e,l)},o};Wn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var n=e<5?e+1:e;so(r+",Power"+(n-1),e?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});Ve.Linear.easeNone=Ve.none=Ve.Linear.easeIn;so("Elastic",Mh("in"),Mh("out"),Mh());(function(r,e){var n=1/e,i=2*n,o=2.5*n,l=function(c){return c<n?r*c*c:c<i?r*Math.pow(c-1.5/e,2)+.75:c<o?r*(c-=2.25/e)*c+.9375:r*Math.pow(c-2.625/e,2)+.984375};so("Bounce",function(u){return 1-l(1-u)},l)})(7.5625,2.75);so("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});so("Circ",function(r){return-(Fw(1-r*r)-1)});so("Sine",function(r){return r===1?1:-HP(r*VP)+1});so("Back",jh("in"),jh("out"),jh());Ve.SteppedEase=Ve.steps=cr.SteppedEase={config:function(e,n){e===void 0&&(e=1);var i=1/e,o=e+(n?0:1),l=n?1:0,u=1-Ke;return function(c){return((o*$l(0,u,c)|0)+l)*i}}};Ml.ease=Ve["quad.out"];Wn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return vm+=r+","+r+"Params,"});var a_=function(e,n){this.id=BP++,e._gsap=this,this.target=e,this.harness=n,this.get=n?n.get:Vw,this.set=n?n.getSetter:Tm},Dl=(function(){function r(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,sa(this,+n.duration,1,1),this.data=n.data,at&&(this._ctx=at,at.data.push(this)),Al||sr.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,sa(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,o){if(oa(),!arguments.length)return this._tTime;var l=this._dp;if(l&&l.smoothChildTiming&&this._ts){for(xf(this,i),!l._dp||l.parent||$w(l,this);l&&l.parent;)l.parent._time!==l._start+(l._ts>=0?l._tTime/l._ts:(l.totalDuration()-l._tTime)/-l._ts)&&l.totalTime(l._tTime,!0),l=l.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&li(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!o||this._initted&&Math.abs(this._zTime)===Ke||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Bw(this,i,o)),this},e.time=function(i,o){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+rv(this))%(this._dur+this._rDelay)||(i?this._dur:0),o):this._time},e.totalProgress=function(i,o){return arguments.length?this.totalTime(this.totalDuration()*i,o):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,o){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+rv(this),o):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,o){var l=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*l,o):this._repeat?ia(this._tTime,l)+1:1},e.timeScale=function(i,o){if(!arguments.length)return this._rts===-Ke?0:this._rts;if(this._rts===i)return this;var l=this.parent&&this._ts?Jc(this.parent._time,this):this._tTime,u=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Ke?0:this._rts;var c=this.totalDuration();return(u!==this._rts<0||l>0&&l<c)&&this.totalTime($l(-Math.abs(this._delay),c,l),o!==!1),yf(this),JP(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{oa(),this._ts=this._rts;var o=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,l=this.progress()===1&&Math.abs(this._zTime)!==Ke,u;if(l)for(this._tTime-=Ke,u=this._first;u;){if(!u._dur&&u._zTime<0&&u._ts&&u._start<=o+Ke){l=!1;break}u=u._next}this.totalTime(o,l)}return this},e.startTime=function(i){if(arguments.length){this._start=ft(i);var o=this.parent||this._dp;return o&&(o._sort||!this.parent)&&li(o,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(Hn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var o=this.parent||this._dp;return o?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Jc(o.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=GP);var o=en;return en=i,_m(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),en=o,this},e.globalTime=function(i){for(var o=this,l=arguments.length?i:o.rawTime();o;)l=o._start+l/(Math.abs(o._ts)||1),o=o._dp;return!this.parent&&this._sat?this._sat.globalTime(i):l},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,iv(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var o=this._time;return this._rDelay=i,iv(this),o?this.time(o):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,o){return this.totalTime(_r(this,i),Hn(o))},e.restart=function(i,o){return this.play().totalTime(i?-this._delay:0,Hn(o)),this._dur||(this._zTime=-Ke),this},e.play=function(i,o){return i!=null&&this.seek(i,o),this.reversed(!1).paused(!1)},e.reverse=function(i,o){return i!=null&&this.seek(i||this.totalDuration(),o),this.reversed(!0).paused(!1)},e.pause=function(i,o){return i!=null&&this.seek(i,o),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ke:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ke,this},e.isActive=function(){var i=this.parent||this._dp,o=this._start,l;return!!(!i||this._ts&&this._initted&&i.isActive()&&(l=i.rawTime(!0))>=o&&l<this.endTime(!0)-Ke)},e.eventCallback=function(i,o,l){var u=this.vars;return arguments.length>1?(o?(u[i]=o,l&&(u[i+"Params"]=l),i==="onUpdate"&&(this._onUpdate=o)):delete u[i],this):u[i]},e.then=function(i){var o=this,l=o._prom;return new Promise(function(u){var c=vt(i)?i:Ww,d=function(){var m=o.then;o.then=null,l&&l(),vt(c)&&(c=c(o))&&(c.then||c===o)&&(o.then=m),u(c),o.then=m};o._initted&&o.totalProgress()===1&&o._ts>=0||!o._tTime&&o._ts<0?d():o._prom=d})},e.kill=function(){tl(this)},r})();fr(Dl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ke,_prom:0,_ps:!1,_rts:1});var In=(function(r){Nw(e,r);function e(i,o){var l;return i===void 0&&(i={}),l=r.call(this,i)||this,l.labels={},l.smoothChildTiming=!!i.smoothChildTiming,l.autoRemoveChildren=!!i.autoRemoveChildren,l._sort=Hn(i.sortChildren),dt&&li(i.parent||dt,Ti(l),o),i.reversed&&l.reverse(),i.paused&&l.paused(!0),i.scrollTrigger&&Yw(Ti(l),i.scrollTrigger),l}var n=e.prototype;return n.to=function(o,l,u){return gl(0,arguments,this),this},n.from=function(o,l,u){return gl(1,arguments,this),this},n.fromTo=function(o,l,u,c){return gl(2,arguments,this),this},n.set=function(o,l,u){return l.duration=0,l.parent=this,ml(l).repeatDelay||(l.repeat=0),l.immediateRender=!!l.immediateRender,new Nt(o,l,_r(this,u),1),this},n.call=function(o,l,u){return li(this,Nt.delayedCall(0,o,l),u)},n.staggerTo=function(o,l,u,c,d,p,m){return u.duration=l,u.stagger=u.stagger||c,u.onComplete=p,u.onCompleteParams=m,u.parent=this,new Nt(o,u,_r(this,d)),this},n.staggerFrom=function(o,l,u,c,d,p,m){return u.runBackwards=1,ml(u).immediateRender=Hn(u.immediateRender),this.staggerTo(o,l,u,c,d,p,m)},n.staggerFromTo=function(o,l,u,c,d,p,m,x){return c.startAt=u,ml(c).immediateRender=Hn(c.immediateRender),this.staggerTo(o,l,c,d,p,m,x)},n.render=function(o,l,u){var c=this._time,d=this._dirty?this.totalDuration():this._tDur,p=this._dur,m=o<=0?0:ft(o),x=this._zTime<0!=o<0&&(this._initted||!p),v,w,k,S,b,C,M,j,P,R,O,D;if(this!==dt&&m>d&&o>=0&&(m=d),m!==this._tTime||u||x){if(c!==this._time&&p&&(m+=this._time-c,o+=this._time-c),v=m,P=this._start,j=this._ts,C=!j,x&&(p||(c=this._zTime),(o||!l)&&(this._zTime=o)),this._repeat){if(O=this._yoyo,b=p+this._rDelay,this._repeat<-1&&o<0)return this.totalTime(b*100+o,l,u);if(v=ft(m%b),m===d?(S=this._repeat,v=p):(R=ft(m/b),S=~~R,S&&S===R&&(v=p,S--),v>p&&(v=p)),R=ia(this._tTime,b),!c&&this._tTime&&R!==S&&this._tTime-R*b-this._dur<=0&&(R=S),O&&S&1&&(v=p-v,D=1),S!==R&&!this._lock){var I=O&&R&1,H=I===(O&&S&1);if(S<R&&(I=!I),c=I?0:m%p?p:m,this._lock=1,this.render(c||(D?0:ft(S*b)),l,!p)._lock=0,this._tTime=m,!l&&this.parent&&or(this,"onRepeat"),this.vars.repeatRefresh&&!D&&(this.invalidate()._lock=1,R=S),c&&c!==this._time||C!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(p=this._dur,d=this._tDur,H&&(this._lock=2,c=I?p:-1e-4,this.render(c,!0),this.vars.repeatRefresh&&!D&&this.invalidate()),this._lock=0,!this._ts&&!C)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(M=r5(this,ft(c),ft(v)),M&&(m-=v-(v=M._start))),this._tTime=m,this._time=v,this._act=!!j,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=o,c=0),!c&&m&&p&&!l&&!R&&(or(this,"onStart"),this._tTime!==m))return this;if(v>=c&&o>=0)for(w=this._first;w;){if(k=w._next,(w._act||v>=w._start)&&w._ts&&M!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(v-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(v-w._start)*w._ts,l,u),v!==this._time||!this._ts&&!C){M=0,k&&(m+=this._zTime=-Ke);break}}w=k}else{w=this._last;for(var z=o<0?o:v;w;){if(k=w._prev,(w._act||z<=w._end)&&w._ts&&M!==w){if(w.parent!==this)return this.render(o,l,u);if(w.render(w._ts>0?(z-w._start)*w._ts:(w._dirty?w.totalDuration():w._tDur)+(z-w._start)*w._ts,l,u||en&&_m(w)),v!==this._time||!this._ts&&!C){M=0,k&&(m+=this._zTime=z?-Ke:Ke);break}}w=k}}if(M&&!l&&(this.pause(),M.render(v>=c?0:-Ke)._zTime=v>=c?1:-1,this._ts))return this._start=P,yf(this),this.render(o,l,u);this._onUpdate&&!l&&or(this,"onUpdate",!0),(m===d&&this._tTime>=this.totalDuration()||!m&&c)&&(P===this._start||Math.abs(j)!==Math.abs(this._ts))&&(this._lock||((o||!p)&&(m===d&&this._ts>0||!m&&this._ts<0)&&ps(this,1),!l&&!(o<0&&!c)&&(m||c||!d)&&(or(this,m===d&&o>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(m<d&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(o,l){var u=this;if(Ni(l)||(l=_r(this,l,o)),!(o instanceof Dl)){if(hn(o))return o.forEach(function(c){return u.add(c,l)}),this;if(Kt(o))return this.addLabel(o,l);if(vt(o))o=Nt.delayedCall(0,o);else return this}return this!==o?li(this,o,l):this},n.getChildren=function(o,l,u,c){o===void 0&&(o=!0),l===void 0&&(l=!0),u===void 0&&(u=!0),c===void 0&&(c=-Er);for(var d=[],p=this._first;p;)p._start>=c&&(p instanceof Nt?l&&d.push(p):(u&&d.push(p),o&&d.push.apply(d,p.getChildren(!0,l,u)))),p=p._next;return d},n.getById=function(o){for(var l=this.getChildren(1,1,1),u=l.length;u--;)if(l[u].vars.id===o)return l[u]},n.remove=function(o){return Kt(o)?this.removeLabel(o):vt(o)?this.killTweensOf(o):(o.parent===this&&gf(this,o),o===this._recent&&(this._recent=this._last),qs(this))},n.totalTime=function(o,l){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ft(sr.time-(this._ts>0?o/this._ts:(this.totalDuration()-o)/-this._ts))),r.prototype.totalTime.call(this,o,l),this._forcing=0,this):this._tTime},n.addLabel=function(o,l){return this.labels[o]=_r(this,l),this},n.removeLabel=function(o){return delete this.labels[o],this},n.addPause=function(o,l,u){var c=Nt.delayedCall(0,l||Nl,u);return c.data="isPause",this._hasPause=1,li(this,c,_r(this,o))},n.removePause=function(o){var l=this._first;for(o=_r(this,o);l;)l._start===o&&l.data==="isPause"&&ps(l),l=l._next},n.killTweensOf=function(o,l,u){for(var c=this.getTweensOf(o,u),d=c.length;d--;)is!==c[d]&&c[d].kill(o,l);return this},n.getTweensOf=function(o,l){for(var u=[],c=Cr(o),d=this._first,p=Ni(l),m;d;)d instanceof Nt?qP(d._targets,c)&&(p?(!is||d._initted&&d._ts)&&d.globalTime(0)<=l&&d.globalTime(d.totalDuration())>l:!l||d.isActive())&&u.push(d):(m=d.getTweensOf(c,l)).length&&u.push.apply(u,m),d=d._next;return u},n.tweenTo=function(o,l){l=l||{};var u=this,c=_r(u,o),d=l,p=d.startAt,m=d.onStart,x=d.onStartParams,v=d.immediateRender,w,k=Nt.to(u,fr({ease:l.ease||"none",lazy:!1,immediateRender:!1,time:c,overwrite:"auto",duration:l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale())||Ke,onStart:function(){if(u.pause(),!w){var b=l.duration||Math.abs((c-(p&&"time"in p?p.time:u._time))/u.timeScale());k._dur!==b&&sa(k,b,0,1).render(k._time,!0,!0),w=1}m&&m.apply(k,x||[])}},l));return v?k.render(0):k},n.tweenFromTo=function(o,l,u){return this.tweenTo(l,fr({startAt:{time:_r(this,o)}},u))},n.recent=function(){return this._recent},n.nextLabel=function(o){return o===void 0&&(o=this._time),sv(this,_r(this,o))},n.previousLabel=function(o){return o===void 0&&(o=this._time),sv(this,_r(this,o),1)},n.currentLabel=function(o){return arguments.length?this.seek(o,!0):this.previousLabel(this._time+Ke)},n.shiftChildren=function(o,l,u){u===void 0&&(u=0);var c=this._first,d=this.labels,p;for(o=ft(o);c;)c._start>=u&&(c._start+=o,c._end+=o),c=c._next;if(l)for(p in d)d[p]>=u&&(d[p]+=o);return qs(this)},n.invalidate=function(o){var l=this._first;for(this._lock=0;l;)l.invalidate(o),l=l._next;return r.prototype.invalidate.call(this,o)},n.clear=function(o){o===void 0&&(o=!0);for(var l=this._first,u;l;)u=l._next,this.remove(l),l=u;return this._dp&&(this._time=this._tTime=this._pTime=0),o&&(this.labels={}),qs(this)},n.totalDuration=function(o){var l=0,u=this,c=u._last,d=Er,p,m,x;if(arguments.length)return u.timeScale((u._repeat<0?u.duration():u.totalDuration())/(u.reversed()?-o:o));if(u._dirty){for(x=u.parent;c;)p=c._prev,c._dirty&&c.totalDuration(),m=c._start,m>d&&u._sort&&c._ts&&!u._lock?(u._lock=1,li(u,c,m-c._delay,1)._lock=0):d=m,m<0&&c._ts&&(l-=m,(!x&&!u._dp||x&&x.smoothChildTiming)&&(u._start+=ft(m/u._ts),u._time-=m,u._tTime-=m),u.shiftChildren(-m,!1,-1/0),d=0),c._end>l&&c._ts&&(l=c._end),c=p;sa(u,u===dt&&u._time>l?u._time:l,1,1),u._dirty=0}return u._tDur},e.updateRoot=function(o){if(dt._ts&&(Bw(dt,Jc(o,dt)),Iw=sr.frame),sr.frame>=tv){tv+=ur.autoSleep||120;var l=dt._first;if((!l||!l._ts)&&ur.autoSleep&&sr._listeners.length<2){for(;l&&!l._ts;)l=l._next;l||sr.sleep()}}},e})(Dl);fr(In.prototype,{_lock:0,_hasPause:0,_forcing:0});var w5=function(e,n,i,o,l,u,c){var d=new Un(this._pt,e,n,0,1,d_,null,l),p=0,m=0,x,v,w,k,S,b,C,M;for(d.b=i,d.e=o,i+="",o+="",(C=~o.indexOf("random("))&&(o=Fl(o)),u&&(M=[i,o],u(M,e,n),i=M[0],o=M[1]),v=i.match(Eh)||[];x=Eh.exec(o);)k=x[0],S=o.substring(p,x.index),w?w=(w+1)%5:S.substr(-5)==="rgba("&&(w=1),k!==v[m++]&&(b=parseFloat(v[m-1])||0,d._pt={_next:d._pt,p:S||m===1?S:",",s:b,c:k.charAt(1)==="="?Yo(b,k)-b:parseFloat(k)-b,m:w&&w<4?Math.round:0},p=Eh.lastIndex);return d.c=p<o.length?o.substring(p,o.length):"",d.fp=c,(Rw.test(o)||C)&&(d.e=0),this._pt=d,d},Sm=function(e,n,i,o,l,u,c,d,p,m){vt(o)&&(o=o(l||0,e,u));var x=e[n],v=i!=="get"?i:vt(x)?p?e[n.indexOf("set")||!vt(e["get"+n.substr(3)])?n:"get"+n.substr(3)](p):e[n]():x,w=vt(x)?p?T5:c_:bm,k;if(Kt(o)&&(~o.indexOf("random(")&&(o=Fl(o)),o.charAt(1)==="="&&(k=Yo(v,o)+(fn(v)||0),(k||k===0)&&(o=k))),!m||v!==o||wp)return!isNaN(v*o)&&o!==""?(k=new Un(this._pt,e,n,+v||0,o-(v||0),typeof x=="boolean"?C5:f_,0,w),p&&(k.fp=p),c&&k.modifier(c,this,e),this._pt=k):(!x&&!(n in e)&&ym(n,o),w5.call(this,e,n,v,o,w,d||ur.stringFilter,p))},_5=function(e,n,i,o,l){if(vt(e)&&(e=yl(e,l,n,i,o)),!hi(e)||e.style&&e.nodeType||hn(e)||Aw(e))return Kt(e)?yl(e,l,n,i,o):e;var u={},c;for(c in e)u[c]=yl(e[c],l,n,i,o);return u},l_=function(e,n,i,o,l,u){var c,d,p,m;if(rr[e]&&(c=new rr[e]).init(l,c.rawVars?n[e]:_5(n[e],o,l,u,i),i,o,u)!==!1&&(i._pt=d=new Un(i._pt,l,e,0,1,c.render,c,0,c.priority),i!==Uo))for(p=i._ptLookup[i._targets.indexOf(l)],m=c._props.length;m--;)p[c._props[m]]=d;return c},is,wp,km=function r(e,n,i){var o=e.vars,l=o.ease,u=o.startAt,c=o.immediateRender,d=o.lazy,p=o.onUpdate,m=o.runBackwards,x=o.yoyoEase,v=o.keyframes,w=o.autoRevert,k=e._dur,S=e._startAt,b=e._targets,C=e.parent,M=C&&C.data==="nested"?C.vars.targets:b,j=e._overwrite==="auto"&&!hm,P=e.timeline,R=o.easeReverse||x,O,D,I,H,z,J,Y,he,se,pe,ce,te,U;if(P&&(!v||!l)&&(l="none"),e._ease=Qs(l,Ml.ease),e._rEase=R&&(Qs(R)||e._ease),e._from=!P&&!!o.runBackwards,e._from&&(e.ratio=1),!P||v&&!o.stagger){if(he=b[0]?Gs(b[0]).harness:0,te=he&&o[he.prop],O=Zc(o,xm),S&&(S._zTime<0&&S.progress(1),n<0&&m&&c&&!w?S.render(-1,!0):S.revert(m&&k?Mc:KP),S._lazy=0),u){if(ps(e._startAt=Nt.set(b,fr({data:"isStart",overwrite:!1,parent:C,immediateRender:!0,lazy:!S&&Hn(d),startAt:null,delay:0,onUpdate:p&&function(){return or(e,"onUpdate")},stagger:0},u))),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en||!c&&!w)&&e._startAt.revert(Mc),c&&k&&n<=0&&i<=0){n&&(e._zTime=n);return}}else if(m&&k&&!S){if(n&&(c=!1),I=fr({overwrite:!1,data:"isFromStart",lazy:c&&!S&&Hn(d),immediateRender:c,stagger:0,parent:C},O),te&&(I[he.prop]=te),ps(e._startAt=Nt.set(b,I)),e._startAt._dp=0,e._startAt._sat=e,n<0&&(en?e._startAt.revert(Mc):e._startAt.render(-1,!0)),e._zTime=n,!c)r(e._startAt,Ke,Ke);else if(!n)return}for(e._pt=e._ptCache=0,d=k&&Hn(d)||d&&!k,D=0;D<b.length;D++){if(z=b[D],Y=z._gsap||wm(b)[D]._gsap,e._ptLookup[D]=pe={},mp[Y.id]&&us.length&&Qc(),ce=M===b?D:M.indexOf(z),he&&(se=new he).init(z,te||O,e,ce,M)!==!1&&(e._pt=H=new Un(e._pt,z,se.name,0,1,se.render,se,0,se.priority),se._props.forEach(function(Q){pe[Q]=H}),se.priority&&(J=1)),!he||te)for(I in O)rr[I]&&(se=l_(I,O,e,ce,z,M))?se.priority&&(J=1):pe[I]=H=Sm.call(e,z,I,"get",O[I],ce,M,0,o.stringFilter);e._op&&e._op[D]&&e.kill(z,e._op[D]),j&&e._pt&&(is=e,dt.killTweensOf(z,pe,e.globalTime(n)),U=!e.parent,is=0),e._pt&&d&&(mp[Y.id]=1)}J&&h_(e),e._onInit&&e._onInit(e)}e._onUpdate=p,e._initted=(!e._op||e._pt)&&!U,v&&n<=0&&P.render(Er,!0,!0)},S5=function(e,n,i,o,l,u,c,d){var p=(e._pt&&e._ptCache||(e._ptCache={}))[n],m,x,v,w;if(!p)for(p=e._ptCache[n]=[],v=e._ptLookup,w=e._targets.length;w--;){if(m=v[w][n],m&&m.d&&m.d._pt)for(m=m.d._pt;m&&m.p!==n&&m.fp!==n;)m=m._next;if(!m)return wp=1,e.vars[n]="+=0",km(e,c),wp=0,d?jl(n+" not eligible for reset. Try splitting into individual properties"):1;p.push(m)}for(w=p.length;w--;)x=p[w],m=x._pt||x,m.s=(o||o===0)&&!l?o:m.s+(o||0)+u*m.c,m.c=i-m.s,x.e&&(x.e=bt(i)+fn(x.e)),x.b&&(x.b=m.s+fn(x.b))},k5=function(e,n){var i=e[0]?Gs(e[0]).harness:0,o=i&&i.aliases,l,u,c,d;if(!o)return n;l=ra({},n);for(u in o)if(u in l)for(d=o[u].split(","),c=d.length;c--;)l[d[c]]=l[u];return l},b5=function(e,n,i,o){var l=n.ease||o||"power1.inOut",u,c;if(hn(n))c=i[e]||(i[e]=[]),n.forEach(function(d,p){return c.push({t:p/(n.length-1)*100,v:d,e:l})});else for(u in n)c=i[u]||(i[u]=[]),u==="ease"||c.push({t:parseFloat(e),v:n[u],e:l})},yl=function(e,n,i,o,l){return vt(e)?e.call(n,i,o,l):Kt(e)&&~e.indexOf("random(")?Fl(e):e},tf=vm+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",u_={};Wn(tf+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return u_[r]=1});tf=tf.split(",");var Nt=(function(r){Nw(e,r);function e(i,o,l,u){var c;typeof o=="number"&&(l.duration=o,o=l,l=null),c=r.call(this,u?o:ml(o))||this;var d=c.vars,p=d.duration,m=d.delay,x=d.immediateRender,v=d.stagger,w=d.overwrite,k=d.keyframes,S=d.defaults,b=d.scrollTrigger,C=o.parent||dt,M=(hn(i)||Aw(i)?Ni(i[0]):"length"in o)?[i]:Cr(i),j,P,R,O,D,I,H,z;if(c._targets=M.length?wm(M):jl("GSAP target "+i+" not found. https://gsap.com",!ur.nullTargetWarn)||[],c._ptLookup=[],c._overwrite=w,k||v||uc(p)||uc(m)){o=c.vars;var J=o.easeReverse||o.yoyoEase;if(j=c.timeline=new In({data:"nested",defaults:S||{},targets:C&&C.data==="nested"?C.vars.targets:M}),j.kill(),j.parent=j._dp=Ti(c),j._start=0,v||uc(p)||uc(m)){if(O=M.length,H=v&&qw(v),hi(v))for(D in v)~tf.indexOf(D)&&(z||(z={}),z[D]=v[D]);for(P=0;P<O;P++)R=Zc(o,u_),R.stagger=0,J&&(R.easeReverse=J),z&&ra(R,z),I=M[P],R.duration=+yl(p,Ti(c),P,I,M),R.delay=(+yl(m,Ti(c),P,I,M)||0)-c._delay,!v&&O===1&&R.delay&&(c._delay=m=R.delay,c._start+=m,R.delay=0),j.to(I,R,H?H(P,I,M):0),j._ease=Ve.none;j.duration()?p=m=0:c.timeline=0}else if(k){ml(fr(j.vars.defaults,{ease:"none"})),j._ease=Qs(k.ease||o.ease||"none");var Y=0,he,se,pe;if(hn(k))k.forEach(function(ce){return j.to(M,ce,">")}),j.duration();else{R={};for(D in k)D==="ease"||D==="easeEach"||b5(D,k[D],R,k.easeEach);for(D in R)for(he=R[D].sort(function(ce,te){return ce.t-te.t}),Y=0,P=0;P<he.length;P++)se=he[P],pe={ease:se.e,duration:(se.t-(P?he[P-1].t:0))/100*p},pe[D]=se.v,j.to(M,pe,Y),Y+=pe.duration;j.duration()<p&&j.to({},{duration:p-j.duration()})}}p||c.duration(p=j.duration())}else c.timeline=0;return w===!0&&!hm&&(is=Ti(c),dt.killTweensOf(M),is=0),li(C,Ti(c),l),o.reversed&&c.reverse(),o.paused&&c.paused(!0),(x||!p&&!k&&c._start===ft(C._time)&&Hn(x)&&e5(Ti(c))&&C.data!=="nested")&&(c._tTime=-Ke,c.render(Math.max(0,-m)||0)),b&&Yw(Ti(c),b),c}var n=e.prototype;return n.render=function(o,l,u){var c=this._time,d=this._tDur,p=this._dur,m=o<0,x=o>d-Ke&&!m?d:o<Ke?0:o,v,w,k,S,b,C,M,j;if(!p)n5(this,o,l,u);else if(x!==this._tTime||!o||u||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==m||this._lazy){if(v=x,j=this.timeline,this._repeat){if(S=p+this._rDelay,this._repeat<-1&&m)return this.totalTime(S*100+o,l,u);if(v=ft(x%S),x===d?(k=this._repeat,v=p):(b=ft(x/S),k=~~b,k&&k===b?(v=p,k--):v>p&&(v=p)),C=this._yoyo&&k&1,C&&(v=p-v),b=ia(this._tTime,S),v===c&&!u&&this._initted&&k===b)return this._tTime=x,this;k!==b&&this.vars.repeatRefresh&&!C&&!this._lock&&v!==S&&this._initted&&(this._lock=u=1,this.render(ft(S*k),!0).invalidate()._lock=0)}if(!this._initted){if(Xw(this,m?o:v,u,l,x))return this._tTime=0,this;if(c!==this._time&&!(u&&this.vars.repeatRefresh&&k!==b))return this;if(p!==this._dur)return this.render(o,l,u)}if(this._rEase){var P=v<c;if(P!==this._inv){var R=P?c:p-c;this._inv=P,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=c,this._invRecip=R?(P?-1:1)/R:0,this._invScale=P?-this.ratio:1-this.ratio,this._invEase=P?this._rEase:this._ease}this.ratio=M=this._invRatio+this._invScale*this._invEase((v-this._invTime)*this._invRecip)}else this.ratio=M=this._ease(v/p);if(this._from&&(this.ratio=M=1-M),this._tTime=x,this._time=v,!this._act&&this._ts&&(this._act=1,this._lazy=0),!c&&x&&!l&&!b&&(or(this,"onStart"),this._tTime!==x))return this;for(w=this._pt;w;)w.r(M,w.d),w=w._next;j&&j.render(o<0?o:j._dur*j._ease(v/this._dur),l,u)||this._startAt&&(this._zTime=o),this._onUpdate&&!l&&(m&&gp(this,o,l,u),or(this,"onUpdate")),this._repeat&&k!==b&&this.vars.onRepeat&&!l&&this.parent&&or(this,"onRepeat"),(x===this._tDur||!x)&&this._tTime===x&&(m&&!this._onUpdate&&gp(this,o,!0,!0),(o||!p)&&(x===this._tDur&&this._ts>0||!x&&this._ts<0)&&ps(this,1),!l&&!(m&&!c)&&(x||c||C)&&(or(this,x===d?"onComplete":"onReverseComplete",!0),this._prom&&!(x<d&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(o){return(!o||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(o),r.prototype.invalidate.call(this,o)},n.resetTo=function(o,l,u,c,d){Al||sr.wake(),this._ts||this.play();var p=Math.min(this._dur,(this._dp._time-this._start)*this._ts),m;return this._initted||km(this,p),m=this._ease(p/this._dur),S5(this,o,l,u,c,m,p,d)?this.resetTo(o,l,u,c,1):(xf(this,0),this.parent||Uw(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(o,l){if(l===void 0&&(l="all"),!o&&(!l||l==="all"))return this._lazy=this._pt=0,this.parent?tl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!en),this;if(this.timeline){var u=this.timeline.totalDuration();return this.timeline.killTweensOf(o,l,is&&is.vars.overwrite!==!0)._first||tl(this),this.parent&&u!==this.timeline.totalDuration()&&sa(this,this._dur*this.timeline._tDur/u,0,1),this}var c=this._targets,d=o?Cr(o):c,p=this._ptLookup,m=this._pt,x,v,w,k,S,b,C;if((!l||l==="all")&&ZP(c,d))return l==="all"&&(this._pt=0),tl(this);for(x=this._op=this._op||[],l!=="all"&&(Kt(l)&&(S={},Wn(l,function(M){return S[M]=1}),l=S),l=k5(c,l)),C=c.length;C--;)if(~d.indexOf(c[C])){v=p[C],l==="all"?(x[C]=l,k=v,w={}):(w=x[C]=x[C]||{},k=l);for(S in k)b=v&&v[S],b&&((!("kill"in b.d)||b.d.kill(S)===!0)&&gf(this,b,"_pt"),delete v[S]),w!=="all"&&(w[S]=1)}return this._initted&&!this._pt&&m&&tl(this),this},e.to=function(o,l){return new e(o,l,arguments[2])},e.from=function(o,l){return gl(1,arguments)},e.delayedCall=function(o,l,u,c){return new e(l,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:o,onComplete:l,onReverseComplete:l,onCompleteParams:u,onReverseCompleteParams:u,callbackScope:c})},e.fromTo=function(o,l,u){return gl(2,arguments)},e.set=function(o,l){return l.duration=0,l.repeatDelay||(l.repeat=0),new e(o,l)},e.killTweensOf=function(o,l,u){return dt.killTweensOf(o,l,u)},e})(Dl);fr(Nt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Wn("staggerTo,staggerFrom,staggerFromTo",function(r){Nt[r]=function(){var e=new In,n=yp.call(arguments,0);return n.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,n)}});var bm=function(e,n,i){return e[n]=i},c_=function(e,n,i){return e[n](i)},T5=function(e,n,i,o){return e[n](o.fp,i)},E5=function(e,n,i){return e.setAttribute(n,i)},Tm=function(e,n){return vt(e[n])?c_:pm(e[n])&&e.setAttribute?E5:bm},f_=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e6)/1e6,n)},C5=function(e,n){return n.set(n.t,n.p,!!(n.s+n.c*e),n)},d_=function(e,n){var i=n._pt,o="";if(!e&&n.b)o=n.b;else if(e===1&&n.e)o=n.e;else{for(;i;)o=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+o,i=i._next;o+=n.c}n.set(n.t,n.p,o,n)},Em=function(e,n){for(var i=n._pt;i;)i.r(e,i.d),i=i._next},P5=function(e,n,i,o){for(var l=this._pt,u;l;)u=l._next,l.p===o&&l.modifier(e,n,i),l=u},M5=function(e){for(var n=this._pt,i,o;n;)o=n._next,n.p===e&&!n.op||n.op===e?gf(this,n,"_pt"):n.dep||(i=1),n=o;return!i},j5=function(e,n,i,o){o.mSet(e,n,o.m.call(o.tween,i,o.mt),o)},h_=function(e){for(var n=e._pt,i,o,l,u;n;){for(i=n._next,o=l;o&&o.pr>n.pr;)o=o._next;(n._prev=o?o._prev:u)?n._prev._next=n:l=n,(n._next=o)?o._prev=n:u=n,n=i}e._pt=l},Un=(function(){function r(n,i,o,l,u,c,d,p,m){this.t=i,this.s=l,this.c=u,this.p=o,this.r=c||f_,this.d=d||this,this.set=p||bm,this.pr=m||0,this._next=n,n&&(n._prev=this)}var e=r.prototype;return e.modifier=function(i,o,l){this.mSet=this.mSet||this.set,this.set=j5,this.m=i,this.mt=l,this.tween=o},r})();Wn(vm+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return xm[r]=1});cr.TweenMax=cr.TweenLite=Nt;cr.TimelineLite=cr.TimelineMax=In;dt=new In({sortChildren:!1,defaults:Ml,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ur.stringFilter=s_;var Zs=[],Nc={},N5=[],av=0,F5=0,Nh=function(e){return(Nc[e]||N5).map(function(n){return n()})},Rl=function(){var e=Date.now(),n=[];e-av>2&&(Nh("matchMediaInit"),Zs.forEach(function(i){var o=i.queries,l=i.conditions,u,c,d,p;for(c in o)u=si.matchMedia(o[c]).matches,u&&(d=1),u!==l[c]&&(l[c]=u,p=1);p&&(i.revert(),d&&n.push(i))}),Nh("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(o){return i.add(null,o)})}),av=e,Nh("matchMedia"))},p_=(function(){function r(n,i){this.selector=i&&xp(i),this.data=[],this._r=[],this.isReverted=!1,this.id=F5++,n&&this.add(n)}var e=r.prototype;return e.add=function(i,o,l){vt(i)&&(l=o,o=i,i=vt);var u=this,c=function(){var p=at,m=u.selector,x;return p&&p!==u&&p.data.push(u),l&&(u.selector=xp(l)),at=u,x=o.apply(u,arguments),vt(x)&&u._r.push(x),at=p,u.selector=m,u.isReverted=!1,x};return u.last=c,i===vt?c(u,function(d){return u.add(null,d)}):i?u[i]=c:c},e.ignore=function(i){var o=at;at=null,i(this),at=o},e.getTweens=function(){var i=[];return this.data.forEach(function(o){return o instanceof r?i.push.apply(i,o.getTweens()):o instanceof Nt&&!(o.parent&&o.parent.data==="nested")&&i.push(o)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,o){var l=this;if(i?(function(){for(var c=l.getTweens(),d=l.data.length,p;d--;)p=l.data[d],p.data==="isFlip"&&(p.revert(),p.getChildren(!0,!0,!1).forEach(function(m){return c.splice(c.indexOf(m),1)}));for(c.map(function(m){return{g:m._dur||m._delay||m._sat&&!m._sat.vars.immediateRender?m.globalTime(0):-1/0,t:m}}).sort(function(m,x){return x.g-m.g||-1/0}).forEach(function(m){return m.t.revert(i)}),d=l.data.length;d--;)p=l.data[d],p instanceof In?p.data!=="nested"&&(p.scrollTrigger&&p.scrollTrigger.revert(),p.kill()):!(p instanceof Nt)&&p.revert&&p.revert(i);l._r.forEach(function(m){return m(i,l)}),l.isReverted=!0})():this.data.forEach(function(c){return c.kill&&c.kill()}),this.clear(),o){for(var u=Zs.length;u--;)Zs[u].id===this.id&&Zs.splice(u,1);this._mqs&&this._mqs.forEach(function(c){return c.removeListener?c.removeListener(Rl):c.removeEventListener("change",Rl)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),A5=(function(){function r(n){this.contexts=[],this.scope=n,at&&at.data.push(this)}var e=r.prototype;return e.add=function(i,o,l){hi(i)||(i={matches:i});var u=new p_(0,l||this.scope),c=u.conditions={},d,p,m;at&&!u.selector&&(u.selector=at.selector),this.contexts.push(u),o=u.add("onMatch",o),u.queries=i;for(p in i)p==="all"?m=1:(d=si.matchMedia(i[p]),d&&(Zs.indexOf(u)<0&&Zs.push(u),(c[p]=d.matches)&&(m=1),d.addListener?d.addListener(Rl):d.addEventListener("change",Rl),(u._mqs||(u._mqs=[])).push(d)));return m&&o(u,function(x){return u.add(null,x)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(o){return o.kill(i,!0)})},r})(),nf={registerPlugin:function(){for(var e=arguments.length,n=new Array(e),i=0;i<e;i++)n[i]=arguments[i];n.forEach(function(o){return n_(o)})},timeline:function(e){return new In(e)},getTweensOf:function(e,n){return dt.getTweensOf(e,n)},getProperty:function(e,n,i,o){Kt(e)&&(e=Cr(e)[0]);var l=Gs(e||{}).get,u=i?Ww:Hw;return i==="native"&&(i=""),e&&(n?u((rr[n]&&rr[n].get||l)(e,n,i,o)):function(c,d,p){return u((rr[c]&&rr[c].get||l)(e,c,d,p))})},quickSetter:function(e,n,i){if(e=Cr(e),e.length>1){var o=e.map(function(m){return Yn.quickSetter(m,n,i)}),l=o.length;return function(m){for(var x=l;x--;)o[x](m)}}e=e[0]||{};var u=rr[n],c=Gs(e),d=c.harness&&(c.harness.aliases||{})[n]||n,p=u?function(m){var x=new u;Uo._pt=0,x.init(e,i?m+i:m,Uo,0,[e]),x.render(1,x),Uo._pt&&Em(1,Uo)}:c.set(e,d);return u?p:function(m){return p(e,d,i?m+i:m,c,1)}},quickTo:function(e,n,i){var o,l=Yn.to(e,fr((o={},o[n]="+=0.1",o.paused=!0,o.stagger=0,o),i||{})),u=function(d,p,m){return l.resetTo(n,d,p,m)};return u.tween=l,u},isTweening:function(e){return dt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Qs(e.ease,Ml.ease)),nv(Ml,e||{})},config:function(e){return nv(ur,e||{})},registerEffect:function(e){var n=e.name,i=e.effect,o=e.plugins,l=e.defaults,u=e.extendTimeline;(o||"").split(",").forEach(function(c){return c&&!rr[c]&&!cr[c]&&jl(n+" effect requires "+c+" plugin.")}),Ch[n]=function(c,d,p){return i(Cr(c),fr(d||{},l),p)},u&&(In.prototype[n]=function(c,d,p){return this.add(Ch[n](c,hi(d)?d:(p=d)&&{},this),p)})},registerEase:function(e,n){Ve[e]=Qs(n)},parseEase:function(e,n){return arguments.length?Qs(e,n):Ve},getById:function(e){return dt.getById(e)},exportRoot:function(e,n){e===void 0&&(e={});var i=new In(e),o,l;for(i.smoothChildTiming=Hn(e.smoothChildTiming),dt.remove(i),i._dp=0,i._time=i._tTime=dt._time,o=dt._first;o;)l=o._next,(n||!(!o._dur&&o instanceof Nt&&o.vars.onComplete===o._targets[0]))&&li(i,o,o._start-o._delay),o=l;return li(dt,i,0),i},context:function(e,n){return e?new p_(e,n):at},matchMedia:function(e){return new A5(e)},matchMediaRefresh:function(){return Zs.forEach(function(e){var n=e.conditions,i,o;for(o in n)n[o]&&(n[o]=!1,i=1);i&&e.revert()})||Rl()},addEventListener:function(e,n){var i=Nc[e]||(Nc[e]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(e,n){var i=Nc[e],o=i&&i.indexOf(n);o>=0&&i.splice(o,1)},utils:{wrap:c5,wrapYoyo:f5,distribute:qw,random:Zw,snap:Qw,normalize:u5,getUnit:fn,clamp:s5,splitColor:r_,toArray:Cr,selector:xp,mapRange:e_,pipe:a5,unitize:l5,interpolate:d5,shuffle:Gw},install:zw,effects:Ch,ticker:sr,updateRoot:In.updateRoot,plugins:rr,globalTimeline:dt,core:{PropTween:Un,globals:Ow,Tween:Nt,Timeline:In,Animation:Dl,getCache:Gs,_removeLinkedListItem:gf,reverting:function(){return en},context:function(e){return e&&at&&(at.data.push(e),e._ctx=at),at},suppressOverwrites:function(e){return hm=e}}};Wn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return nf[r]=Nt[r]});sr.add(In.updateRoot);Uo=nf.to({},{duration:0});var D5=function(e,n){for(var i=e._pt;i&&i.p!==n&&i.op!==n&&i.fp!==n;)i=i._next;return i},R5=function(e,n){var i=e._targets,o,l,u;for(o in n)for(l=i.length;l--;)u=e._ptLookup[l][o],u&&(u=u.d)&&(u._pt&&(u=D5(u,o)),u&&u.modifier&&u.modifier(n[o],e,i[l],o))},Fh=function(e,n){return{name:e,headless:1,rawVars:1,init:function(o,l,u){u._onInit=function(c){var d,p;if(Kt(l)&&(d={},Wn(l,function(m){return d[m]=1}),l=d),n){d={};for(p in l)d[p]=n(l[p]);l=d}R5(c,l)}}}},Yn=nf.registerPlugin({name:"attr",init:function(e,n,i,o,l){var u,c,d;this.tween=i;for(u in n)d=e.getAttribute(u)||"",c=this.add(e,"setAttribute",(d||0)+"",n[u],o,l,0,0,u),c.op=u,c.b=d,this._props.push(u)},render:function(e,n){for(var i=n._pt;i;)en?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,n){for(var i=n.length;i--;)this.add(e,i,e[i]||0,n[i],0,0,0,0,0,1)}},Fh("roundProps",vp),Fh("modifiers"),Fh("snap",Qw))||nf;Nt.version=In.version=Yn.version="3.15.1";Lw=1;mm()&&oa();Ve.Power0;Ve.Power1;Ve.Power2;Ve.Power3;Ve.Power4;Ve.Linear;Ve.Quad;Ve.Cubic;Ve.Quart;Ve.Quint;Ve.Strong;Ve.Elastic;Ve.Back;Ve.SteppedEase;Ve.Bounce;Ve.Sine;Ve.Expo;Ve.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var lv,ss,Xo,Cm,$s,uv,Pm,L5=function(){return typeof window<"u"},Fi={},Vs=180/Math.PI,Ko=Math.PI/180,Fo=Math.atan2,cv=1e8,Mm=/([A-Z])/g,z5=/(left|right|width|margin|padding|x)/i,O5=/[\s,\(]\S/,ui={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},_p=function(e,n){return n.set(n.t,n.p,Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},I5=function(e,n){return n.set(n.t,n.p,e===1?n.e:Math.round((n.s+n.c*e)*1e4)/1e4+n.u,n)},V5=function(e,n){return n.set(n.t,n.p,e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},B5=function(e,n){return n.set(n.t,n.p,e===1?n.e:e?Math.round((n.s+n.c*e)*1e4)/1e4+n.u:n.b,n)},H5=function(e,n){var i=n.s+n.c*e;n.set(n.t,n.p,~~(i+(i<0?-.5:.5))+n.u,n)},m_=function(e,n){return n.set(n.t,n.p,e?n.e:n.b,n)},g_=function(e,n){return n.set(n.t,n.p,e!==1?n.b:n.e,n)},W5=function(e,n,i){return e.style[n]=i},U5=function(e,n,i){return e.style.setProperty(n,i)},$5=function(e,n,i){return e._gsap[n]=i},Y5=function(e,n,i){return e._gsap.scaleX=e._gsap.scaleY=i},X5=function(e,n,i,o,l){var u=e._gsap;u.scaleX=u.scaleY=i,u.renderTransform(l,u)},K5=function(e,n,i,o,l){var u=e._gsap;u[n]=i,u.renderTransform(l,u)},ht="transform",$n=ht+"Origin",G5=function r(e,n){var i=this,o=this.target,l=o.style,u=o._gsap;if(e in Fi&&l){if(this.tfm=this.tfm||{},e!=="transform")e=ui[e]||e,~e.indexOf(",")?e.split(",").forEach(function(c){return i.tfm[c]=Ei(o,c)}):this.tfm[e]=u.x?u[e]:Ei(o,e),e===$n&&(this.tfm.zOrigin=u.zOrigin);else return ui.transform.split(",").forEach(function(c){return r.call(i,c,n)});if(this.props.indexOf(ht)>=0)return;u.svg&&(this.svgo=o.getAttribute("data-svg-origin"),this.props.push($n,n,"")),e=ht}(l||n)&&this.props.push(e,n,l[e])},y_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},q5=function(){var e=this.props,n=this.target,i=n.style,o=n._gsap,l,u;for(l=0;l<e.length;l+=3)e[l+1]?e[l+1]===2?n[e[l]](e[l+2]):n[e[l]]=e[l+2]:e[l+2]?i[e[l]]=e[l+2]:i.removeProperty(e[l].substr(0,2)==="--"?e[l]:e[l].replace(Mm,"-$1").toLowerCase());if(this.tfm){for(u in this.tfm)o[u]=this.tfm[u];o.svg&&(o.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),l=Pm(),(!l||!l.isStart)&&!i[ht]&&(y_(i),o.zOrigin&&i[$n]&&(i[$n]+=" "+o.zOrigin+"px",o.zOrigin=0,o.renderTransform()),o.uncache=1)}},x_=function(e,n){var i={target:e,props:[],revert:q5,save:G5};return e._gsap||Yn.core.getCache(e),n&&e.style&&e.nodeType&&n.split(",").forEach(function(o){return i.save(o)}),i},v_,Sp=function(e,n){var i=ss.createElementNS?ss.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ss.createElement(e);return i&&i.style?i:ss.createElement(e)},ar=function r(e,n,i){var o=getComputedStyle(e);return o[n]||o.getPropertyValue(n.replace(Mm,"-$1").toLowerCase())||o.getPropertyValue(n)||!i&&r(e,aa(n)||n,1)||""},fv="O,Moz,ms,Ms,Webkit".split(","),aa=function(e,n,i){var o=n||$s,l=o.style,u=5;if(e in l&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);u--&&!(fv[u]+e in l););return u<0?null:(u===3?"ms":u>=0?fv[u]:"")+e},kp=function(){L5()&&window.document&&(lv=window,ss=lv.document,Xo=ss.documentElement,$s=Sp("div")||{style:{}},Sp("div"),ht=aa(ht),$n=ht+"Origin",$s.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",v_=!!aa("perspective"),Pm=Yn.core.reverting,Cm=1)},dv=function(e){var n=e.ownerSVGElement,i=Sp("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),o=e.cloneNode(!0),l;o.style.display="block",i.appendChild(o),Xo.appendChild(i);try{l=o.getBBox()}catch{}return i.removeChild(o),Xo.removeChild(i),l},hv=function(e,n){for(var i=n.length;i--;)if(e.hasAttribute(n[i]))return e.getAttribute(n[i])},w_=function(e){var n,i;try{n=e.getBBox()}catch{n=dv(e),i=1}return n&&(n.width||n.height)||i||(n=dv(e)),n&&!n.width&&!n.x&&!n.y?{x:+hv(e,["x","cx","x1"])||0,y:+hv(e,["y","cy","y1"])||0,width:0,height:0}:n},__=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&w_(e))},ms=function(e,n){if(n){var i=e.style,o;n in Fi&&n!==$n&&(n=ht),i.removeProperty?(o=n.substr(0,2),(o==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),i.removeProperty(o==="--"?n:n.replace(Mm,"-$1").toLowerCase())):i.removeAttribute(n)}},os=function(e,n,i,o,l,u){var c=new Un(e._pt,n,i,0,1,u?g_:m_);return e._pt=c,c.b=o,c.e=l,e._props.push(i),c},pv={deg:1,rad:1,turn:1},Q5={grid:1,flex:1},gs=function r(e,n,i,o){var l=parseFloat(i)||0,u=(i+"").trim().substr((l+"").length)||"px",c=$s.style,d=z5.test(n),p=e.tagName.toLowerCase()==="svg",m=(p?"client":"offset")+(d?"Width":"Height"),x=100,v=o==="px",w=o==="%",k,S,b,C;if(o===u||!l||pv[o]||pv[u])return l;if(u!=="px"&&!v&&(l=r(e,n,i,"px")),C=e.getCTM&&__(e),(w||u==="%")&&(Fi[n]||~n.indexOf("adius")))return k=C?e.getBBox()[d?"width":"height"]:e[m],bt(w?l/k*x:l/100*k);if(c[d?"width":"height"]=x+(v?u:o),S=o!=="rem"&&~n.indexOf("adius")||o==="em"&&e.appendChild&&!p?e:e.parentNode,C&&(S=(e.ownerSVGElement||{}).parentNode),(!S||S===ss||!S.appendChild)&&(S=ss.body),b=S._gsap,b&&w&&b.width&&d&&b.time===sr.time&&!b.uncache)return bt(l/b.width*x);if(w&&(n==="height"||n==="width")){var M=e.style[n];e.style[n]=x+o,k=e[m],M?e.style[n]=M:ms(e,n)}else(w||u==="%")&&!Q5[ar(S,"display")]&&(c.position=ar(e,"position")),S===e&&(c.position="static"),S.appendChild($s),k=$s[m],S.removeChild($s),c.position="absolute";return d&&w&&(b=Gs(S),b.time=sr.time,b.width=S[m]),bt(v?k*l/x:k&&l?x/k*l:0)},Ei=function(e,n,i,o){var l;return Cm||kp(),n in ui&&n!=="transform"&&(n=ui[n],~n.indexOf(",")&&(n=n.split(",")[0])),Fi[n]&&n!=="transform"?(l=zl(e,o),l=n!=="transformOrigin"?l[n]:l.svg?l.origin:sf(ar(e,$n))+" "+l.zOrigin+"px"):(l=e.style[n],(!l||l==="auto"||o||~(l+"").indexOf("calc("))&&(l=rf[n]&&rf[n](e,n,i)||ar(e,n)||Vw(e,n)||(n==="opacity"?1:0))),i&&!~(l+"").trim().indexOf(" ")?gs(e,n,l,i)+i:l},Z5=function(e,n,i,o){if(!i||i==="none"){var l=aa(n,e,1),u=l&&ar(e,l,1);u&&u!==i?(n=l,i=u):n==="borderColor"&&(i=ar(e,"borderTopColor"))}var c=new Un(this._pt,e.style,n,0,1,d_),d=0,p=0,m,x,v,w,k,S,b,C,M,j,P,R;if(c.b=i,c.e=o,i+="",o+="",o.substring(0,6)==="var(--"&&(o=ar(e,o.substring(4,o.indexOf(")")))),o==="auto"&&(S=e.style[n],e.style[n]=o,o=ar(e,n)||o,S?e.style[n]=S:ms(e,n)),m=[i,o],s_(m),i=m[0],o=m[1],v=i.match(Wo)||[],R=o.match(Wo)||[],R.length){for(;x=Wo.exec(o);)b=x[0],M=o.substring(d,x.index),k?k=(k+1)%5:(M.substr(-5)==="rgba("||M.substr(-5)==="hsla(")&&(k=1),b!==(S=v[p++]||"")&&(w=parseFloat(S)||0,P=S.substr((w+"").length),b.charAt(1)==="="&&(b=Yo(w,b)+P),C=parseFloat(b),j=b.substr((C+"").length),d=Wo.lastIndex-j.length,j||(j=j||ur.units[n]||P,d===o.length&&(o+=j,c.e+=j)),P!==j&&(w=gs(e,n,S,j)||0),c._pt={_next:c._pt,p:M||p===1?M:",",s:w,c:C-w,m:k&&k<4||n==="zIndex"?Math.round:0});c.c=d<o.length?o.substring(d,o.length):""}else c.r=n==="display"&&o==="none"?g_:m_;return Rw.test(o)&&(c.e=0),this._pt=c,c},mv={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},J5=function(e){var n=e.split(" "),i=n[0],o=n[1]||"50%";return(i==="top"||i==="bottom"||o==="left"||o==="right")&&(e=i,i=o,o=e),n[0]=mv[i]||i,n[1]=mv[o]||o,n.join(" ")},e3=function(e,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,o=i.style,l=n.u,u=i._gsap,c,d,p;if(l==="all"||l===!0)o.cssText="",d=1;else for(l=l.split(","),p=l.length;--p>-1;)c=l[p],Fi[c]&&(d=1,c=c==="transformOrigin"?$n:ht),ms(i,c);d&&(ms(i,ht),u&&(u.svg&&i.removeAttribute("transform"),o.scale=o.rotate=o.translate="none",zl(i,1),u.uncache=1,y_(o)))}},rf={clearProps:function(e,n,i,o,l){if(l.data!=="isFromStart"){var u=e._pt=new Un(e._pt,n,i,0,0,e3);return u.u=o,u.pr=-10,u.tween=l,e._props.push(i),1}}},Ll=[1,0,0,1,0,0],S_={},k_=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},gv=function(e){var n=ar(e,ht);return k_(n)?Ll:n.substr(7).match(Dw).map(bt)},jm=function(e,n){var i=e._gsap||Gs(e),o=e.style,l=gv(e),u,c,d,p;return i.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,l=[d.a,d.b,d.c,d.d,d.e,d.f],l.join(",")==="1,0,0,1,0,0"?Ll:l):(l===Ll&&!e.offsetParent&&e!==Xo&&!i.svg&&(d=o.display,o.display="block",u=e.parentNode,(!u||!e.offsetParent&&!e.getBoundingClientRect().width)&&(p=1,c=e.nextElementSibling,Xo.appendChild(e)),l=gv(e),d?o.display=d:ms(e,"display"),p&&(c?u.insertBefore(e,c):u?u.appendChild(e):Xo.removeChild(e))),n&&l.length>6?[l[0],l[1],l[4],l[5],l[12],l[13]]:l)},bp=function(e,n,i,o,l,u){var c=e._gsap,d=l||jm(e,!0),p=c.xOrigin||0,m=c.yOrigin||0,x=c.xOffset||0,v=c.yOffset||0,w=d[0],k=d[1],S=d[2],b=d[3],C=d[4],M=d[5],j=n.split(" "),P=parseFloat(j[0])||0,R=parseFloat(j[1])||0,O,D,I,H;i?d!==Ll&&(D=w*b-k*S)&&(I=P*(b/D)+R*(-S/D)+(S*M-b*C)/D,H=P*(-k/D)+R*(w/D)-(w*M-k*C)/D,P=I,R=H):(O=w_(e),P=O.x+(~j[0].indexOf("%")?P/100*O.width:P),R=O.y+(~(j[1]||j[0]).indexOf("%")?R/100*O.height:R)),o||o!==!1&&c.smooth?(C=P-p,M=R-m,c.xOffset=x+(C*w+M*S)-C,c.yOffset=v+(C*k+M*b)-M):c.xOffset=c.yOffset=0,c.xOrigin=P,c.yOrigin=R,c.smooth=!!o,c.origin=n,c.originIsAbsolute=!!i,e.style[$n]="0px 0px",u&&(os(u,c,"xOrigin",p,P),os(u,c,"yOrigin",m,R),os(u,c,"xOffset",x,c.xOffset),os(u,c,"yOffset",v,c.yOffset)),e.setAttribute("data-svg-origin",P+" "+R)},zl=function(e,n){var i=e._gsap||new a_(e);if("x"in i&&!n&&!i.uncache)return i;var o=e.style,l=i.scaleX<0,u="px",c="deg",d=getComputedStyle(e),p=ar(e,$n)||"0",m,x,v,w,k,S,b,C,M,j,P,R,O,D,I,H,z,J,Y,he,se,pe,ce,te,U,Q,E,F,$,ve,fe,we;return m=x=v=S=b=C=M=j=P=0,w=k=1,i.svg=!!(e.getCTM&&__(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(o[ht]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[ht]!=="none"?d[ht]:"")),o.scale=o.rotate=o.translate="none"),D=jm(e,i.svg),i.svg&&(i.uncache?(U=e.getBBox(),p=i.xOrigin-U.x+"px "+(i.yOrigin-U.y)+"px",te=""):te=!n&&e.getAttribute("data-svg-origin"),bp(e,te||p,!!te||i.originIsAbsolute,i.smooth!==!1,D)),R=i.xOrigin||0,O=i.yOrigin||0,D!==Ll&&(J=D[0],Y=D[1],he=D[2],se=D[3],m=pe=D[4],x=ce=D[5],D.length===6?(w=Math.sqrt(J*J+Y*Y),k=Math.sqrt(se*se+he*he),S=J||Y?Fo(Y,J)*Vs:0,M=he||se?Fo(he,se)*Vs+S:0,M&&(k*=Math.abs(Math.cos(M*Ko))),i.svg&&(m-=R-(R*J+O*he),x-=O-(R*Y+O*se))):(we=D[6],ve=D[7],E=D[8],F=D[9],$=D[10],fe=D[11],m=D[12],x=D[13],v=D[14],I=Fo(we,$),b=I*Vs,I&&(H=Math.cos(-I),z=Math.sin(-I),te=pe*H+E*z,U=ce*H+F*z,Q=we*H+$*z,E=pe*-z+E*H,F=ce*-z+F*H,$=we*-z+$*H,fe=ve*-z+fe*H,pe=te,ce=U,we=Q),I=Fo(-he,$),C=I*Vs,I&&(H=Math.cos(-I),z=Math.sin(-I),te=J*H-E*z,U=Y*H-F*z,Q=he*H-$*z,fe=se*z+fe*H,J=te,Y=U,he=Q),I=Fo(Y,J),S=I*Vs,I&&(H=Math.cos(I),z=Math.sin(I),te=J*H+Y*z,U=pe*H+ce*z,Y=Y*H-J*z,ce=ce*H-pe*z,J=te,pe=U),b&&Math.abs(b)+Math.abs(S)>359.9&&(b=S=0,C=180-C),w=bt(Math.sqrt(J*J+Y*Y+he*he)),k=bt(Math.sqrt(ce*ce+we*we)),I=Fo(pe,ce),M=Math.abs(I)>2e-4?I*Vs:0,P=fe?1/(fe<0?-fe:fe):0),i.svg&&(te=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!k_(ar(e,ht)),te&&e.setAttribute("transform",te))),Math.abs(M)>90&&Math.abs(M)<270&&(l?(w*=-1,M+=S<=0?180:-180,S+=S<=0?180:-180):(k*=-1,M+=M<=0?180:-180)),n=n||i.uncache,i.x=m-((i.xPercent=m&&(!n&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-m)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+u,i.y=x-((i.yPercent=x&&(!n&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-x)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+u,i.z=v+u,i.scaleX=bt(w),i.scaleY=bt(k),i.rotation=bt(S)+c,i.rotationX=bt(b)+c,i.rotationY=bt(C)+c,i.skewX=M+c,i.skewY=j+c,i.transformPerspective=P+u,(i.zOrigin=parseFloat(p.split(" ")[2])||!n&&i.zOrigin||0)&&(o[$n]=sf(p)),i.xOffset=i.yOffset=0,i.force3D=ur.force3D,i.renderTransform=i.svg?n3:v_?b_:t3,i.uncache=0,i},sf=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ah=function(e,n,i){var o=fn(n);return bt(parseFloat(n)+parseFloat(gs(e,"x",i+"px",o)))+o},t3=function(e,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,b_(e,n)},Ls="0deg",Ga="0px",zs=") ",b_=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.z,p=i.rotation,m=i.rotationY,x=i.rotationX,v=i.skewX,w=i.skewY,k=i.scaleX,S=i.scaleY,b=i.transformPerspective,C=i.force3D,M=i.target,j=i.zOrigin,P="",R=C==="auto"&&e&&e!==1||C===!0;if(j&&(x!==Ls||m!==Ls)){var O=parseFloat(m)*Ko,D=Math.sin(O),I=Math.cos(O),H;O=parseFloat(x)*Ko,H=Math.cos(O),u=Ah(M,u,D*H*-j),c=Ah(M,c,-Math.sin(O)*-j),d=Ah(M,d,I*H*-j+j)}b!==Ga&&(P+="perspective("+b+zs),(o||l)&&(P+="translate("+o+"%, "+l+"%) "),(R||u!==Ga||c!==Ga||d!==Ga)&&(P+=d!==Ga||R?"translate3d("+u+", "+c+", "+d+") ":"translate("+u+", "+c+zs),p!==Ls&&(P+="rotate("+p+zs),m!==Ls&&(P+="rotateY("+m+zs),x!==Ls&&(P+="rotateX("+x+zs),(v!==Ls||w!==Ls)&&(P+="skew("+v+", "+w+zs),(k!==1||S!==1)&&(P+="scale("+k+", "+S+zs),M.style[ht]=P||"translate(0, 0)"},n3=function(e,n){var i=n||this,o=i.xPercent,l=i.yPercent,u=i.x,c=i.y,d=i.rotation,p=i.skewX,m=i.skewY,x=i.scaleX,v=i.scaleY,w=i.target,k=i.xOrigin,S=i.yOrigin,b=i.xOffset,C=i.yOffset,M=i.forceCSS,j=parseFloat(u),P=parseFloat(c),R,O,D,I,H;d=parseFloat(d),p=parseFloat(p),m=parseFloat(m),m&&(m=parseFloat(m),p+=m,d+=m),d||p?(d*=Ko,p*=Ko,R=Math.cos(d)*x,O=Math.sin(d)*x,D=Math.sin(d-p)*-v,I=Math.cos(d-p)*v,p&&(m*=Ko,H=Math.tan(p-m),H=Math.sqrt(1+H*H),D*=H,I*=H,m&&(H=Math.tan(m),H=Math.sqrt(1+H*H),R*=H,O*=H)),R=bt(R),O=bt(O),D=bt(D),I=bt(I)):(R=x,I=v,O=D=0),(j&&!~(u+"").indexOf("px")||P&&!~(c+"").indexOf("px"))&&(j=gs(w,"x",u,"px"),P=gs(w,"y",c,"px")),(k||S||b||C)&&(j=bt(j+k-(k*R+S*D)+b),P=bt(P+S-(k*O+S*I)+C)),(o||l)&&(H=w.getBBox(),j=bt(j+o/100*H.width),P=bt(P+l/100*H.height)),H="matrix("+R+","+O+","+D+","+I+","+j+","+P+")",w.setAttribute("transform",H),M&&(w.style[ht]=H)},r3=function(e,n,i,o,l){var u=360,c=Kt(l),d=parseFloat(l)*(c&&~l.indexOf("rad")?Vs:1),p=d-o,m=o+p+"deg",x,v;return c&&(x=l.split("_")[1],x==="short"&&(p%=u,p!==p%(u/2)&&(p+=p<0?u:-u)),x==="cw"&&p<0?p=(p+u*cv)%u-~~(p/u)*u:x==="ccw"&&p>0&&(p=(p-u*cv)%u-~~(p/u)*u)),e._pt=v=new Un(e._pt,n,i,o,p,I5),v.e=m,v.u="deg",e._props.push(i),v},yv=function(e,n){for(var i in n)e[i]=n[i];return e},i3=function(e,n,i){var o=yv({},i._gsap),l="perspective,force3D,transformOrigin,svgOrigin",u=i.style,c,d,p,m,x,v,w,k;o.svg?(p=i.getAttribute("transform"),i.setAttribute("transform",""),u[ht]=n,c=zl(i,1),ms(i,ht),i.setAttribute("transform",p)):(p=getComputedStyle(i)[ht],u[ht]=n,c=zl(i,1),u[ht]=p);for(d in Fi)p=o[d],m=c[d],p!==m&&l.indexOf(d)<0&&(w=fn(p),k=fn(m),x=w!==k?gs(i,d,p,k):parseFloat(p),v=parseFloat(m),e._pt=new Un(e._pt,c,d,x,v-x,_p),e._pt.u=k||0,e._props.push(d));yv(c,o)};Wn("padding,margin,Width,Radius",function(r,e){var n="Top",i="Right",o="Bottom",l="Left",u=(e<3?[n,i,o,l]:[n+l,n+i,o+i,o+l]).map(function(c){return e<2?r+c:"border"+c+r});rf[e>1?"border"+r:r]=function(c,d,p,m,x){var v,w;if(arguments.length<4)return v=u.map(function(k){return Ei(c,k,p)}),w=v.join(" "),w.split(v[0]).length===5?v[0]:w;v=(m+"").split(" "),w={},u.forEach(function(k,S){return w[k]=v[S]=v[S]||v[(S-1)/2|0]}),c.init(d,w,x)}});var T_={name:"css",register:kp,targetTest:function(e){return e.style&&e.nodeType},init:function(e,n,i,o,l){var u=this._props,c=e.style,d=i.vars.startAt,p,m,x,v,w,k,S,b,C,M,j,P,R,O,D,I,H;Cm||kp(),this.styles=this.styles||x_(e),I=this.styles.props,this.tween=i;for(S in n)if(S!=="autoRound"&&(m=n[S],!(rr[S]&&l_(S,n,i,o,e,l)))){if(w=typeof m,k=rf[S],w==="function"&&(m=m.call(i,o,e,l),w=typeof m),w==="string"&&~m.indexOf("random(")&&(m=Fl(m)),k)k(this,e,S,m,i)&&(D=1);else if(S.substr(0,2)==="--")p=(getComputedStyle(e).getPropertyValue(S)+"").trim(),m+="",cs.lastIndex=0,cs.test(p)||(b=fn(p),C=fn(m),C?b!==C&&(p=gs(e,S,p,C)+C):b&&(m+=b)),this.add(c,"setProperty",p,m,o,l,0,0,S),u.push(S),I.push(S,0,c[S]);else if(w!=="undefined"){if(d&&S in d?(p=typeof d[S]=="function"?d[S].call(i,o,e,l):d[S],Kt(p)&&~p.indexOf("random(")&&(p=Fl(p)),fn(p+"")||p==="auto"||(p+=ur.units[S]||fn(Ei(e,S))||""),(p+"").charAt(1)==="="&&(p=Ei(e,S))):p=Ei(e,S),v=parseFloat(p),M=w==="string"&&m.charAt(1)==="="&&m.substr(0,2),M&&(m=m.substr(2)),x=parseFloat(m),S in ui&&(S==="autoAlpha"&&(v===1&&Ei(e,"visibility")==="hidden"&&x&&(v=0),I.push("visibility",0,c.visibility),os(this,c,"visibility",v?"inherit":"hidden",x?"inherit":"hidden",!x)),S!=="scale"&&S!=="transform"&&(S=ui[S],~S.indexOf(",")&&(S=S.split(",")[0]))),j=S in Fi,j){if(this.styles.save(S),H=m,w==="string"&&m.substring(0,6)==="var(--"){if(m=ar(e,m.substring(4,m.indexOf(")"))),m.substring(0,5)==="calc("){var z=e.style.perspective;e.style.perspective=m,m=ar(e,"perspective"),z?e.style.perspective=z:ms(e,"perspective")}x=parseFloat(m)}if(P||(R=e._gsap,R.renderTransform&&!n.parseTransform||zl(e,n.parseTransform),O=n.smoothOrigin!==!1&&R.smooth,P=this._pt=new Un(this._pt,c,ht,0,1,R.renderTransform,R,0,-1),P.dep=1),S==="scale")this._pt=new Un(this._pt,R,"scaleY",R.scaleY,(M?Yo(R.scaleY,M+x):x)-R.scaleY||0,_p),this._pt.u=0,u.push("scaleY",S),S+="X";else if(S==="transformOrigin"){I.push($n,0,c[$n]),m=J5(m),R.svg?bp(e,m,0,O,0,this):(C=parseFloat(m.split(" ")[2])||0,C!==R.zOrigin&&os(this,R,"zOrigin",R.zOrigin,C),os(this,c,S,sf(p),sf(m)));continue}else if(S==="svgOrigin"){bp(e,m,1,O,0,this);continue}else if(S in S_){r3(this,R,S,v,M?Yo(v,M+m):m);continue}else if(S==="smoothOrigin"){os(this,R,"smooth",R.smooth,m);continue}else if(S==="force3D"){R[S]=m;continue}else if(S==="transform"){i3(this,m,e);continue}}else S in c||(S=aa(S)||S);if(j||(x||x===0)&&(v||v===0)&&!O5.test(m)&&S in c)b=(p+"").substr((v+"").length),x||(x=0),C=fn(m)||(S in ur.units?ur.units[S]:b),b!==C&&(v=gs(e,S,p,C)),this._pt=new Un(this._pt,j?R:c,S,v,(M?Yo(v,M+x):x)-v,!j&&(C==="px"||S==="zIndex")&&n.autoRound!==!1?H5:_p),this._pt.u=C||0,j&&H!==m?(this._pt.b=p,this._pt.e=H,this._pt.r=B5):b!==C&&C!=="%"&&(this._pt.b=p,this._pt.r=V5);else if(S in c)Z5.call(this,e,S,p,M?M+m:m);else if(S in e)this.add(e,S,p||e[S],M?M+m:m,o,l);else if(S!=="parseTransform"){ym(S,m);continue}j||(S in c?I.push(S,0,c[S]):typeof e[S]=="function"?I.push(S,2,e[S]()):I.push(S,1,p||e[S])),u.push(S)}}D&&h_(this)},render:function(e,n){if(n.tween._time||!Pm())for(var i=n._pt;i;)i.r(e,i.d),i=i._next;else n.styles.revert()},get:Ei,aliases:ui,getSetter:function(e,n,i){var o=ui[n];return o&&o.indexOf(",")<0&&(n=o),n in Fi&&n!==$n&&(e._gsap.x||Ei(e,"x"))?i&&uv===i?n==="scale"?Y5:$5:(uv=i||{})&&(n==="scale"?X5:K5):e.style&&!pm(e.style[n])?W5:~n.indexOf("-")?U5:Tm(e,n)},core:{_removeProperty:ms,_getMatrix:jm}};Yn.utils.checkPrefix=aa;Yn.core.getStyleSaver=x_;(function(r,e,n,i){var o=Wn(r+","+e+","+n,function(l){Fi[l]=1});Wn(e,function(l){ur.units[l]="deg",S_[l]=1}),ui[o[13]]=r+","+e,Wn(i,function(l){var u=l.split(":");ui[u[1]]=o[u[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Wn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ur.units[r]="px"});Yn.registerPlugin(T_);var rl=Yn.registerPlugin(T_)||Yn;rl.core.Tween;function s3(r,e){for(var n=0;n<e.length;n++){var i=e[n];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function o3(r,e,n){return e&&s3(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Jt,Fc,Vn,as,ls,Go,E_,Bs,qo,C_,Pi,Wr,P_,M_=function(){return Jt||typeof window<"u"&&(Jt=window.gsap)&&Jt.registerPlugin&&Jt},j_=1,$o=[],De=[],di=[],xl=Date.now,Tp=function(e,n){return n},a3=function(){var e=qo.core,n=e.bridge||{},i=e._scrollers,o=e._proxies;i.push.apply(i,De),o.push.apply(o,di),De=i,di=o,Tp=function(u,c){return n[u](c)}},fs=function(e,n){return~di.indexOf(e)&&di[di.indexOf(e)+1][n]},vl=function(e){return!!~C_.indexOf(e)},_n=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:o!==!1,capture:!!l})},wn=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},cc="scrollLeft",fc="scrollTop",Ep=function(){return Pi&&Pi.isPressed||De.cache++},of=function(e,n){var i=function o(l){if(l||l===0){j_&&Vn.history.scrollRestoration!=="manual"&&(Vn.history.scrollRestoration="manual");var u=Pi&&Pi.isPressed;l=o.v=Math.round(l)||(Pi&&Pi.iOS?1:0),e(l),o.cacheID=De.cache,u&&Tp("ss",l)}else(n||De.cache!==o.cacheID||Tp("ref"))&&(o.cacheID=De.cache,o.v=e());return o.v+o.offset};return i.offset=0,e&&i},Tn={s:cc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:of(function(r){return arguments.length?Vn.scrollTo(r,zt.sc()):Vn.pageXOffset||as[cc]||ls[cc]||Go[cc]||0})},zt={s:fc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Tn,sc:of(function(r){return arguments.length?Vn.scrollTo(Tn.sc(),r):Vn.pageYOffset||as[fc]||ls[fc]||Go[fc]||0})},On=function(e,n){return(n&&n._ctx&&n._ctx.selector||Jt.utils.toArray)(e)[0]||(typeof e=="string"&&Jt.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},l3=function(e,n){for(var i=n.length;i--;)if(n[i]===e||n[i].contains(e))return!0;return!1},ys=function(e,n){var i=n.s,o=n.sc;vl(e)&&(e=as.scrollingElement||ls);var l=De.indexOf(e),u=o===zt.sc?1:2;!~l&&(l=De.push(e)-1),De[l+u]||_n(e,"scroll",Ep);var c=De[l+u],d=c||(De[l+u]=of(fs(e,i),!0)||(vl(e)?o:of(function(p){return arguments.length?e[i]=p:e[i]})));return d.target=e,c||(d.smooth=Jt.getProperty(e,"scrollBehavior")==="smooth"),d},Cp=function(e,n,i){var o=e,l=e,u=xl(),c=u,d=n||50,p=Math.max(500,d*3),m=function(k,S){var b=xl();S||b-u>d?(l=o,o=k,c=u,u=b):i?o+=k:o=l+(k-l)/(b-c)*(u-c)},x=function(){l=o=i?0:o,c=u=0},v=function(k){var S=c,b=l,C=xl();return(k||k===0)&&k!==o&&m(k),u===c||C-c>p?0:(o+(i?b:-b))/((i?C:u)-S)*1e3};return{update:m,reset:x,getVelocity:v}},qa=function(e,n){return n&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},xv=function(e){var n=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(n)>=Math.abs(i)?n:i},N_=function(){qo=Jt.core.globals().ScrollTrigger,qo&&qo.core&&a3()},F_=function(e){return Jt=e||M_(),!Fc&&Jt&&typeof document<"u"&&document.body&&(Vn=window,as=document,ls=as.documentElement,Go=as.body,C_=[Vn,as,ls,Go],Jt.utils.clamp,P_=Jt.core.context||function(){},Bs="onpointerenter"in Go?"pointer":"mouse",E_=Tt.isTouch=Vn.matchMedia&&Vn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Vn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Wr=Tt.eventTypes=("ontouchstart"in ls?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in ls?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return j_=0},500),Fc=1),qo||N_(),Fc};Tn.op=zt;De.cache=0;var Tt=(function(){function r(n){this.init(n)}var e=r.prototype;return e.init=function(i){Fc||F_(Jt)||console.warn("Please gsap.registerPlugin(Observer)"),qo||N_();var o=i.tolerance,l=i.dragMinimum,u=i.type,c=i.target,d=i.lineHeight,p=i.debounce,m=i.preventDefault,x=i.onStop,v=i.onStopDelay,w=i.ignore,k=i.wheelSpeed,S=i.event,b=i.onDragStart,C=i.onDragEnd,M=i.onDrag,j=i.onPress,P=i.onRelease,R=i.onRight,O=i.onLeft,D=i.onUp,I=i.onDown,H=i.onChangeX,z=i.onChangeY,J=i.onChange,Y=i.onToggleX,he=i.onToggleY,se=i.onHover,pe=i.onHoverEnd,ce=i.onMove,te=i.ignoreCheck,U=i.isNormalizer,Q=i.onGestureStart,E=i.onGestureEnd,F=i.onWheel,$=i.onEnable,ve=i.onDisable,fe=i.onClick,we=i.scrollSpeed,_e=i.capture,Se=i.allowClicks,Ce=i.lockAxis,Pe=i.onLockAxis;this.target=c=On(c)||ls,this.vars=i,w&&(w=Jt.utils.toArray(w)),o=o||1e-9,l=l||0,k=k||1,we=we||1,u=u||"wheel,touch,pointer",p=p!==!1,d||(d=parseFloat(Vn.getComputedStyle(Go).lineHeight)||22);var pt,wt,Ot,Re,et,Gt,tn,W=this,nn=0,Xn=0,Pn=i.passive||!m&&i.passive!==!1,$e=ys(c,Tn),Kn=ys(c,zt),jr=$e(),Gr=Kn(),_t=~u.indexOf("touch")&&!~u.indexOf("pointer")&&Wr[0]==="pointerdown",Nr=vl(c),tt=c.ownerDocument||as,rn=[0,0,0],pn=[0,0,0],mn=0,Fr=function(){return mn=xl()},mt=function(ge,Oe){return(W.event=ge)&&w&&l3(ge.target,w)||Oe&&_t&&ge.pointerType!=="touch"||te&&te(ge,Oe)},ws=function(){W._vx.reset(),W._vy.reset(),wt.pause(),x&&x(W)},dr=function(){var ge=W.deltaX=xv(rn),Oe=W.deltaY=xv(pn),ee=Math.abs(ge)>=o,ke=Math.abs(Oe)>=o;J&&(ee||ke)&&J(W,ge,Oe,rn,pn),ee&&(R&&W.deltaX>0&&R(W),O&&W.deltaX<0&&O(W),H&&H(W),Y&&W.deltaX<0!=nn<0&&Y(W),nn=W.deltaX,rn[0]=rn[1]=rn[2]=0),ke&&(I&&W.deltaY>0&&I(W),D&&W.deltaY<0&&D(W),z&&z(W),he&&W.deltaY<0!=Xn<0&&he(W),Xn=W.deltaY,pn[0]=pn[1]=pn[2]=0),(Re||Ot)&&(ce&&ce(W),Ot&&(b&&Ot===1&&b(W),M&&M(W),Ot=0),Re=!1),Gt&&!(Gt=!1)&&Pe&&Pe(W),et&&(F(W),et=!1),pt=0},Ai=function(ge,Oe,ee){rn[ee]+=ge,pn[ee]+=Oe,W._vx.update(ge),W._vy.update(Oe),p?pt||(pt=requestAnimationFrame(dr)):dr()},qr=function(ge,Oe){Ce&&!tn&&(W.axis=tn=Math.abs(ge)>Math.abs(Oe)?"x":"y",Gt=!0),tn!=="y"&&(rn[2]+=ge,W._vx.update(ge,!0)),tn!=="x"&&(pn[2]+=Oe,W._vy.update(Oe,!0)),p?pt||(pt=requestAnimationFrame(dr)):dr()},hr=function(ge){if(!mt(ge,1)){ge=qa(ge,m);var Oe=ge.clientX,ee=ge.clientY,ke=Oe-W.x,me=ee-W.y,be=W.isDragging;W.x=Oe,W.y=ee,(be||(ke||me)&&(Math.abs(W.startX-Oe)>=l||Math.abs(W.startY-ee)>=l))&&(Ot||(Ot=be?2:1),be||(W.isDragging=!0),qr(ke,me))}},Ar=W.onPress=function(Ee){mt(Ee,1)||Ee&&Ee.button||(W.axis=tn=null,wt.pause(),W.isPressed=!0,Ee=qa(Ee),nn=Xn=0,W.startX=W.x=Ee.clientX,W.startY=W.y=Ee.clientY,W._vx.reset(),W._vy.reset(),_n(U?c:tt,Wr[1],hr,Pn,!0),W.deltaX=W.deltaY=0,j&&j(W))},Me=W.onRelease=function(Ee){if(!mt(Ee,1)){wn(U?c:tt,Wr[1],hr,!0);var ge=!isNaN(W.y-W.startY),Oe=W.isDragging,ee=Oe&&(Math.abs(W.x-W.startX)>3||Math.abs(W.y-W.startY)>3),ke=qa(Ee);!ee&&ge&&(W._vx.reset(),W._vy.reset(),m&&Se&&Jt.delayedCall(.08,function(){if(xl()-mn>300&&!Ee.defaultPrevented){if(Ee.target.click)Ee.target.click();else if(tt.createEvent){var me=tt.createEvent("MouseEvents");me.initMouseEvent("click",!0,!0,Vn,1,ke.screenX,ke.screenY,ke.clientX,ke.clientY,!1,!1,!1,!1,0,null),Ee.target.dispatchEvent(me)}}})),W.isDragging=W.isGesturing=W.isPressed=!1,x&&Oe&&!U&&wt.restart(!0),Ot&&dr(),C&&Oe&&C(W),P&&P(W,ee)}},Dr=function(ge){return ge.touches&&ge.touches.length>1&&(W.isGesturing=!0)&&Q(ge,W.isDragging)},It=function(){return(W.isGesturing=!1)||E(W)},Vt=function(ge){if(!mt(ge)){var Oe=$e(),ee=Kn();Ai((Oe-jr)*we,(ee-Gr)*we,1),jr=Oe,Gr=ee,x&&wt.restart(!0)}},Mn=function(ge){if(!mt(ge)){ge=qa(ge,m),F&&(et=!0);var Oe=(ge.deltaMode===1?d:ge.deltaMode===2?Vn.innerHeight:1)*k;Ai(ge.deltaX*Oe,ge.deltaY*Oe,0),x&&!U&&wt.restart(!0)}},Qr=function(ge){if(!mt(ge)){var Oe=ge.clientX,ee=ge.clientY,ke=Oe-W.x,me=ee-W.y;W.x=Oe,W.y=ee,Re=!0,x&&wt.restart(!0),(ke||me)&&qr(ke,me)}},pi=function(ge){W.event=ge,se(W)},pr=function(ge){W.event=ge,pe(W)},Di=function(ge){return mt(ge)||qa(ge,m)&&fe(W)};wt=W._dc=Jt.delayedCall(v||.25,ws).pause(),W.deltaX=W.deltaY=0,W._vx=Cp(0,50,!0),W._vy=Cp(0,50,!0),W.scrollX=$e,W.scrollY=Kn,W.isDragging=W.isGesturing=W.isPressed=!1,P_(this),W.enable=function(Ee){return W.isEnabled||(_n(Nr?tt:c,"scroll",Ep),u.indexOf("scroll")>=0&&_n(Nr?tt:c,"scroll",Vt,Pn,_e),u.indexOf("wheel")>=0&&_n(c,"wheel",Mn,Pn,_e),(u.indexOf("touch")>=0&&E_||u.indexOf("pointer")>=0)&&(_n(c,Wr[0],Ar,Pn,_e),_n(tt,Wr[2],Me),_n(tt,Wr[3],Me),Se&&_n(c,"click",Fr,!0,!0),fe&&_n(c,"click",Di),Q&&_n(tt,"gesturestart",Dr),E&&_n(tt,"gestureend",It),se&&_n(c,Bs+"enter",pi),pe&&_n(c,Bs+"leave",pr),ce&&_n(c,Bs+"move",Qr)),W.isEnabled=!0,W.isDragging=W.isGesturing=W.isPressed=Re=Ot=!1,W._vx.reset(),W._vy.reset(),jr=$e(),Gr=Kn(),Ee&&Ee.type&&Ar(Ee),$&&$(W)),W},W.disable=function(){W.isEnabled&&($o.filter(function(Ee){return Ee!==W&&vl(Ee.target)}).length||wn(Nr?tt:c,"scroll",Ep),W.isPressed&&(W._vx.reset(),W._vy.reset(),wn(U?c:tt,Wr[1],hr,!0)),wn(Nr?tt:c,"scroll",Vt,_e),wn(c,"wheel",Mn,_e),wn(c,Wr[0],Ar,_e),wn(tt,Wr[2],Me),wn(tt,Wr[3],Me),wn(c,"click",Fr,!0),wn(c,"click",Di),wn(tt,"gesturestart",Dr),wn(tt,"gestureend",It),wn(c,Bs+"enter",pi),wn(c,Bs+"leave",pr),wn(c,Bs+"move",Qr),W.isEnabled=W.isPressed=W.isDragging=!1,ve&&ve(W))},W.kill=W.revert=function(){W.disable();var Ee=$o.indexOf(W);Ee>=0&&$o.splice(Ee,1),Pi===W&&(Pi=0)},$o.push(W),U&&vl(c)&&(Pi=W),W.enable(S)},o3(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();Tt.version="3.15.1";Tt.create=function(r){return new Tt(r)};Tt.register=F_;Tt.getAll=function(){return $o.slice()};Tt.getById=function(r){return $o.filter(function(e){return e.vars.id===r})[0]};M_()&&Jt.registerPlugin(Tt);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var oe,zo,Ae,Xe,ir,Ue,Nm,af,Ol,wl,il,dc,un,vf,Pp,kn,vv,wv,Oo,A_,Dh,D_,Sn,Mp,R_,L_,ns,jp,Fm,Qo,Am,ds,Np,Rh,hc=1,cn=Date.now,Lh=cn(),Pr=0,sl=0,_v=function(e,n,i){var o=nr(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+n+"Clamp"]=o,o?e.substr(6,e.length-7):e},Sv=function(e,n){return n&&(!nr(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},u3=function r(){return sl&&requestAnimationFrame(r)},kv=function(){return vf=1},bv=function(){return vf=0},oi=function(e){return e},ol=function(e){return Math.round(e*1e5)/1e5||0},z_=function(){return typeof window<"u"},O_=function(){return oe||z_()&&(oe=window.gsap)&&oe.registerPlugin&&oe},no=function(e){return!!~Nm.indexOf(e)},I_=function(e){return(e==="Height"?Am:Ae["inner"+e])||ir["client"+e]||Ue["client"+e]},V_=function(e){return fs(e,"getBoundingClientRect")||(no(e)?function(){return zc.width=Ae.innerWidth,zc.height=Am,zc}:function(){return Ci(e)})},c3=function(e,n,i){var o=i.d,l=i.d2,u=i.a;return(u=fs(e,"getBoundingClientRect"))?function(){return u()[o]}:function(){return(n?I_(l):e["client"+l])||0}},f3=function(e,n){return!n||~di.indexOf(e)?V_(e):function(){return zc}},ci=function(e,n){var i=n.s,o=n.d2,l=n.d,u=n.a;return Math.max(0,(i="scroll"+o)&&(u=fs(e,i))?u()-V_(e)()[l]:no(e)?(ir[i]||Ue[i])-I_(o):e[i]-e["offset"+o])},pc=function(e,n){for(var i=0;i<Oo.length;i+=3)(!n||~n.indexOf(Oo[i+1]))&&e(Oo[i],Oo[i+1],Oo[i+2])},nr=function(e){return typeof e=="string"},dn=function(e){return typeof e=="function"},al=function(e){return typeof e=="number"},Hs=function(e){return typeof e=="object"},Qa=function(e,n,i){return e&&e.progress(n?0:1)&&i&&e.pause()},Ao=function(e,n,i){if(e.enabled){var o=e._ctx?e._ctx.add(function(){return n(e,i)}):n(e,i);o&&o.totalTime&&(e.callbackAnimation=o)}},Do=Math.abs,B_="left",H_="top",Dm="right",Rm="bottom",Js="width",eo="height",_l="Right",Sl="Left",kl="Top",bl="Bottom",Mt="padding",Sr="margin",la="Width",Lm="Height",Rt="px",kr=function(e){return Ae.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},d3=function(e){var n=kr(e).position;e.style.position=n==="absolute"||n==="fixed"?n:"relative"},Tv=function(e,n){for(var i in n)i in e||(e[i]=n[i]);return e},Ci=function(e,n){var i=n&&kr(e)[Pp]!=="matrix(1, 0, 0, 1, 0, 0)"&&oe.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),o=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),o},lf=function(e,n){var i=n.d2;return e["offset"+i]||e["client"+i]||0},W_=function(e){var n=[],i=e.labels,o=e.duration(),l;for(l in i)n.push(i[l]/o);return n},h3=function(e){return function(n){return oe.utils.snap(W_(e),n)}},zm=function(e){var n=oe.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(o,l){return o-l});return i?function(o,l,u){u===void 0&&(u=.001);var c;if(!l)return n(o);if(l>0){for(o-=u,c=0;c<i.length;c++)if(i[c]>=o)return i[c];return i[c-1]}else for(c=i.length,o+=u;c--;)if(i[c]<=o)return i[c];return i[0]}:function(o,l,u){u===void 0&&(u=.001);var c=n(o);return!l||Math.abs(c-o)<u||c-o<0==l<0?c:n(l<0?o-e:o+e)}},p3=function(e){return function(n,i){return zm(W_(e))(n,i.direction)}},mc=function(e,n,i,o){return i.split(",").forEach(function(l){return e(n,l,o)})},Yt=function(e,n,i,o,l){return e.addEventListener(n,i,{passive:!o,capture:!!l})},$t=function(e,n,i,o){return e.removeEventListener(n,i,!!o)},gc=function(e,n,i){i=i&&i.wheelHandler,i&&(e(n,"wheel",i),e(n,"touchmove",i))},Ev={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},yc={toggleActions:"play",anticipatePin:0},uf={top:0,left:0,center:.5,bottom:1,right:1},Ac=function(e,n){if(nr(e)){var i=e.indexOf("="),o=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(o*=n/100),e=e.substr(0,i-1)),e=o+(e in uf?uf[e]*n:~e.indexOf("%")?parseFloat(e)*n/100:parseFloat(e)||0)}return e},xc=function(e,n,i,o,l,u,c,d){var p=l.startColor,m=l.endColor,x=l.fontSize,v=l.indent,w=l.fontWeight,k=Xe.createElement("div"),S=no(i)||fs(i,"pinType")==="fixed",b=e.indexOf("scroller")!==-1,C=S?Ue:i.tagName==="IFRAME"?i.contentDocument.body:i,M=e.indexOf("start")!==-1,j=M?p:m,P="border-color:"+j+";font-size:"+x+";color:"+j+";font-weight:"+w+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return P+="position:"+((b||d)&&S?"fixed;":"absolute;"),(b||d||!S)&&(P+=(o===zt?Dm:Rm)+":"+(u+parseFloat(v))+"px;"),c&&(P+="box-sizing:border-box;text-align:left;width:"+c.offsetWidth+"px;"),k._isStart=M,k.setAttribute("class","gsap-marker-"+e+(n?" marker-"+n:"")),k.style.cssText=P,k.innerText=n||n===0?e+"-"+n:e,C.children[0]?C.insertBefore(k,C.children[0]):C.appendChild(k),k._offset=k["offset"+o.op.d2],Dc(k,0,o,M),k},Dc=function(e,n,i,o){var l={display:"block"},u=i[o?"os2":"p2"],c=i[o?"p2":"os2"];e._isFlipped=o,l[i.a+"Percent"]=o?-100:0,l[i.a]=o?"1px":0,l["border"+u+la]=1,l["border"+c+la]=0,l[i.p]=n+"px",oe.set(e,l)},Fe=[],Fp={},Il,Cv=function(){return cn()-Pr>34&&(Il||(Il=requestAnimationFrame(Mi)))},Ro=function(){(!Sn||!Sn.isPressed||Sn.startX>Ue.clientWidth)&&(De.cache++,Sn?Il||(Il=requestAnimationFrame(Mi)):Mi(),Pr||io("scrollStart"),Pr=cn())},zh=function(){L_=Ae.innerWidth,R_=Ae.innerHeight},ll=function(e){De.cache++,(e===!0||!un&&!D_&&!Xe.fullscreenElement&&!Xe.webkitFullscreenElement&&(!Mp||L_!==Ae.innerWidth||Math.abs(Ae.innerHeight-R_)>Ae.innerHeight*.25))&&af.restart(!0)},ro={},m3=[],U_=function r(){return $t(je,"scrollEnd",r)||Ys(!0)},io=function(e){return ro[e]&&ro[e].map(function(n){return n()})||m3},tr=[],$_=function(e){for(var n=0;n<tr.length;n+=5)(!e||tr[n+4]&&tr[n+4].query===e)&&(tr[n].style.cssText=tr[n+1],tr[n].getBBox&&tr[n].setAttribute("transform",tr[n+2]||""),tr[n+3].uncache=1)},Y_=function(){De.cache++,De.forEach(function(e){return dn(e)&&(e.rec=e())})},Om=function(e,n){var i;for(kn=0;kn<Fe.length;kn++)i=Fe[kn],i&&(!n||i._ctx===n)&&(e?i.kill(1):i.revert(!0,!0));ds=!0,n&&$_(n),n||io("revert")},X_=function(e,n){De.cache++,(n||!bn)&&De.forEach(function(i){return dn(i)&&i.cacheID++&&(i.rec=0)}),nr(e)&&(Fm=e,Ae.history.scrollRestoration!==e&&(Ae.history.scrollRestoration=e))},bn,to=0,Pv,g3=function(){if(Pv!==to){var e=Pv=to;requestAnimationFrame(function(){return e===to&&Ys(!0)})}},K_=function(){Ue.appendChild(Qo),Am=!Sn&&Qo.offsetHeight||Ae.innerHeight,Ue.removeChild(Qo)},Mv=function(e){return Ol(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=e?"none":"block"})},Ys=function(e,n){if(ir=Xe.documentElement,Ue=Xe.body,Nm=[Ae,Xe,ir,Ue],Pr&&!e&&!ds){Yt(je,"scrollEnd",U_);return}K_(),bn=je.isRefreshing=!0,ds||Y_();var i=io("refreshInit");A_&&je.sort(),n||Om(),De.forEach(function(o){dn(o)&&(o.smooth&&(o.target.style.scrollBehavior="auto"),o(0))}),Fe.slice(0).forEach(function(o){return o.refresh()}),ds=!1,Fe.forEach(function(o){if(o._subPinOffset&&o.pin){var l=o.vars.horizontal?"offsetWidth":"offsetHeight",u=o.pin[l];o.revert(!0,1),o.adjustPinSpacing(o.pin[l]-u),o.refresh()}}),Np=1,Mv(!0),Fe.forEach(function(o){var l=ci(o.scroller,o._dir),u=o.vars.end==="max"||o._endClamp&&o.end>l,c=o._startClamp&&o.start>=l;(u||c)&&o.setPositions(c?l-1:o.start,u?Math.max(c?l:o.start+1,l):o.end,!0)}),Mv(!1),Np=0,i.forEach(function(o){return o&&o.render&&o.render(-1)}),De.forEach(function(o){dn(o)&&(o.smooth&&requestAnimationFrame(function(){return o.target.style.scrollBehavior="smooth"}),o.rec&&o(o.rec))}),X_(Fm,1),af.pause(),to++,bn=2,Mi(2),Fe.forEach(function(o){return dn(o.vars.onRefresh)&&o.vars.onRefresh(o)}),bn=je.isRefreshing=!1,io("refresh")},Ap=0,Rc=1,Tl,Mi=function(e){if(e===2||!bn&&!ds){je.isUpdating=!0,Tl&&Tl.update(0);var n=Fe.length,i=cn(),o=i-Lh>=50,l=n&&Fe[0].scroll();if(Rc=Ap>l?-1:1,bn||(Ap=l),o&&(Pr&&!vf&&i-Pr>200&&(Pr=0,io("scrollEnd")),il=Lh,Lh=i),Rc<0){for(kn=n;kn-- >0;)Fe[kn]&&Fe[kn].update(0,o);Rc=1}else for(kn=0;kn<n;kn++)Fe[kn]&&Fe[kn].update(0,o);je.isUpdating=!1}Il=0},Dp=[B_,H_,Rm,Dm,Sr+bl,Sr+_l,Sr+kl,Sr+Sl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Lc=Dp.concat([Js,eo,"boxSizing","max"+la,"max"+Lm,"position",Sr,Mt,Mt+kl,Mt+_l,Mt+bl,Mt+Sl]),y3=function(e,n,i){Zo(i);var o=e._gsap;if(o.spacerIsNative)Zo(o.spacerState);else if(e._gsap.swappedIn){var l=n.parentNode;l&&(l.insertBefore(e,n),l.removeChild(n))}e._gsap.swappedIn=!1},Oh=function(e,n,i,o){if(!e._gsap.swappedIn){for(var l=Dp.length,u=n.style,c=e.style,d;l--;)d=Dp[l],u[d]=i[d];u.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(u.display="inline-block"),c[Rm]=c[Dm]="auto",u.flexBasis=i.flexBasis||"auto",u.overflow="visible",u.boxSizing="border-box",u[Js]=lf(e,Tn)+Rt,u[eo]=lf(e,zt)+Rt,u[Mt]=c[Sr]=c[H_]=c[B_]="0",Zo(o),c[Js]=c["max"+la]=i[Js],c[eo]=c["max"+Lm]=i[eo],c[Mt]=i[Mt],e.parentNode!==n&&(e.parentNode.insertBefore(n,e),n.appendChild(e)),e._gsap.swappedIn=!0}},x3=/([A-Z])/g,Zo=function(e){if(e){var n=e.t.style,i=e.length,o=0,l,u;for((e.t._gsap||oe.core.getCache(e.t)).uncache=1;o<i;o+=2)u=e[o+1],l=e[o],u?n[l]=u:n[l]&&n.removeProperty(l.replace(x3,"-$1").toLowerCase())}},vc=function(e){for(var n=Lc.length,i=e.style,o=[],l=0;l<n;l++)o.push(Lc[l],i[Lc[l]]);return o.t=e,o},v3=function(e,n,i){for(var o=[],l=e.length,u=i?8:0,c;u<l;u+=2)c=e[u],o.push(c,c in n?n[c]:e[u+1]);return o.t=e.t,o},zc={left:0,top:0},jv=function(e,n,i,o,l,u,c,d,p,m,x,v,w,k){dn(e)&&(e=e(d)),nr(e)&&e.substr(0,3)==="max"&&(e=v+(e.charAt(4)==="="?Ac("0"+e.substr(3),i):0));var S=w?w.time():0,b,C,M;if(w&&w.seek(0),isNaN(e)||(e=+e),al(e))w&&(e=oe.utils.mapRange(w.scrollTrigger.start,w.scrollTrigger.end,0,v,e)),c&&Dc(c,i,o,!0);else{dn(n)&&(n=n(d));var j=(e||"0").split(" "),P,R,O,D;M=On(n,d)||Ue,P=Ci(M)||{},(!P||!P.left&&!P.top)&&kr(M).display==="none"&&(D=M.style.display,M.style.display="block",P=Ci(M),D?M.style.display=D:M.style.removeProperty("display")),R=Ac(j[0],P[o.d]),O=Ac(j[1]||"0",i),e=P[o.p]-p[o.p]-m+R+l-O,c&&Dc(c,O,o,i-O<20||c._isStart&&O>20),i-=i-O}if(k&&(d[k]=e||-.001,e<0&&(e=0)),u){var I=e+i,H=u._isStart;b="scroll"+o.d2,Dc(u,I,o,H&&I>20||!H&&(x?Math.max(Ue[b],ir[b]):u.parentNode[b])<=I+1),x&&(p=Ci(c),x&&(u.style[o.op.p]=p[o.op.p]-o.op.m-u._offset+Rt))}return w&&M&&(b=Ci(M),w.seek(v),C=Ci(M),w._caScrollDist=b[o.p]-C[o.p],e=e/w._caScrollDist*v),w&&w.seek(S),w?e:Math.round(e)},w3=/(webkit|moz|length|cssText|inset)/i,Nv=function(e,n,i,o){if(e.parentNode!==n){var l=e.style,u,c;if(n===Ue){e._stOrig=l.cssText,c=kr(e);for(u in c)!+u&&!w3.test(u)&&c[u]&&typeof l[u]=="string"&&u!=="0"&&(l[u]=c[u]);l.top=i,l.left=o}else l.cssText=e._stOrig;oe.core.getCache(e).uncache=1,n.appendChild(e)}},G_=function(e,n,i){var o=n,l=o;return function(u){var c=Math.round(e());return c!==o&&c!==l&&Math.abs(c-o)>3&&Math.abs(c-l)>3&&(u=c,i&&i()),l=o,o=Math.round(u),o}},wc=function(e,n,i){var o={};o[n.p]="+="+i,oe.set(e,o)},Fv=function(e,n){var i=ys(e,n),o="_scroll"+n.p2,l=function u(c,d,p,m,x){var v=u.tween,w=d.onComplete,k={};p=p||i();var S=G_(i,p,function(){v.kill(),u.tween=0});return x=m&&x||0,m=m||c-p,v&&v.kill(),d[o]=c,d.inherit=!1,d.modifiers=k,k[o]=function(){return S(p+m*v.ratio+x*v.ratio*v.ratio)},d.onUpdate=function(){De.cache++,u.tween&&Mi()},d.onComplete=function(){u.tween=0,w&&w.call(v)},v=u.tween=oe.to(e,d),v};return e[o]=i,i.wheelHandler=function(){return l.tween&&l.tween.kill()&&(l.tween=0)},Yt(e,"wheel",i.wheelHandler),je.isTouch&&Yt(e,"touchmove",i.wheelHandler),l},je=(function(){function r(n,i){zo||r.register(oe)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),jp(this),this.init(n,i)}var e=r.prototype;return e.init=function(i,o){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!sl){this.update=this.refresh=this.kill=oi;return}i=Tv(nr(i)||al(i)||i.nodeType?{trigger:i}:i,yc);var l=i,u=l.onUpdate,c=l.toggleClass,d=l.id,p=l.onToggle,m=l.onRefresh,x=l.scrub,v=l.trigger,w=l.pin,k=l.pinSpacing,S=l.invalidateOnRefresh,b=l.anticipatePin,C=l.onScrubComplete,M=l.onSnapComplete,j=l.once,P=l.snap,R=l.pinReparent,O=l.pinSpacer,D=l.containerAnimation,I=l.fastScrollEnd,H=l.preventOverlaps,z=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Tn:zt,J=!x&&x!==0,Y=On(i.scroller||Ae),he=oe.core.getCache(Y),se=no(Y),pe=("pinType"in i?i.pinType:fs(Y,"pinType")||se&&"fixed")==="fixed",ce=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],te=J&&i.toggleActions.split(" "),U="markers"in i?i.markers:yc.markers,Q=se?0:parseFloat(kr(Y)["border"+z.p2+la])||0,E=this,F=i.onRefreshInit&&function(){return i.onRefreshInit(E)},$=c3(Y,se,z),ve=f3(Y,se),fe=0,we=0,_e=0,Se=ys(Y,z),Ce,Pe,pt,wt,Ot,Re,et,Gt,tn,W,nn,Xn,Pn,$e,Kn,jr,Gr,_t,Nr,tt,rn,pn,mn,Fr,mt,ws,dr,Ai,qr,hr,Ar,Me,Dr,It,Vt,Mn,Qr,pi,pr;if(E._startClamp=E._endClamp=!1,E._dir=z,b*=45,E.scroller=Y,E.scroll=D?D.time.bind(D):Se,wt=Se(),ds&&Se.rec==null&&(Se.rec=wt),E.vars=i,o=o||i.animation,"refreshPriority"in i&&(A_=1,i.refreshPriority===-9999&&(Tl=E)),he.tweenScroll=he.tweenScroll||{top:Fv(Y,zt),left:Fv(Y,Tn)},E.tweenTo=Ce=he.tweenScroll[z.p],E.scrubDuration=function(ee){Dr=al(ee)&&ee,Dr?Me?Me.duration(ee):Me=oe.to(o,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Dr,paused:!0,onComplete:function(){return C&&C(E)}}):(Me&&Me.progress(1).kill(),Me=0)},o&&(o.vars.lazy=!1,o._initted&&!E.isReverted||o.vars.immediateRender!==!1&&i.immediateRender!==!1&&o.duration()&&o.render(0,!0,!0),E.animation=o.pause(),o.scrollTrigger=E,E.scrubDuration(x),hr=0,d||(d=o.vars.id)),P&&((!Hs(P)||P.push)&&(P={snapTo:P}),"scrollBehavior"in Ue.style&&oe.set(se?[Ue,ir]:Y,{scrollBehavior:"auto"}),De.forEach(function(ee){return dn(ee)&&ee.target===(se?Xe.scrollingElement||ir:Y)&&(ee.smooth=!1)}),pt=dn(P.snapTo)?P.snapTo:P.snapTo==="labels"?h3(o):P.snapTo==="labelsDirectional"?p3(o):P.directional!==!1?function(ee,ke){return zm(P.snapTo)(ee,cn()-we<500?0:ke.direction)}:oe.utils.snap(P.snapTo),It=P.duration||{min:.1,max:2},It=Hs(It)?wl(It.min,It.max):wl(It,It),Vt=oe.delayedCall(P.delay||Dr/2||.1,function(){var ee=Se(),ke=cn()-we<500,me=Ce.tween;if((ke||Math.abs(E.getVelocity())<10)&&!me&&!vf&&fe!==ee){var be=(ee-Re)/$e,lt=o&&!J?o.totalProgress():be,Ne=ke?0:(lt-Ar)/(cn()-il)*1e3||0,nt=oe.utils.clamp(-be,1-be,Do(Ne/2)*Ne/.185),Bt=be+(P.inertia===!1?0:nt),st,Qe,Ie=P,jn=Ie.onStart,Ze=Ie.onInterrupt,gn=Ie.onComplete;if(st=pt(Bt,E),al(st)||(st=Bt),Qe=Math.max(0,Math.round(Re+st*$e)),ee<=et&&ee>=Re&&Qe!==ee){if(me&&!me._initted&&me.data<=Do(Qe-ee))return;P.inertia===!1&&(nt=st-be),Ce(Qe,{duration:It(Do(Math.max(Do(Bt-lt),Do(st-lt))*.185/Ne/.05||0)),ease:P.ease||"power3",data:Do(Qe-ee),onInterrupt:function(){return Vt.restart(!0)&&Ze&&Ao(E,Ze)},onComplete:function(){E.update(),fe=Se(),o&&!J&&(Me?Me.resetTo("totalProgress",st,o._tTime/o._tDur):o.progress(st)),hr=Ar=o&&!J?o.totalProgress():E.progress,M&&M(E),gn&&Ao(E,gn)}},ee,nt*$e,Qe-ee-nt*$e),jn&&Ao(E,jn,Ce.tween)}}else E.isActive&&fe!==ee&&Vt.restart(!0)}).pause()),d&&(Fp[d]=E),v=E.trigger=On(v||w!==!0&&w),pr=v&&v._gsap&&v._gsap.stRevert,pr&&(pr=pr(E)),w=w===!0?v:On(w),nr(c)&&(c={targets:v,className:c}),w&&(k===!1||k===Sr||(k=!k&&w.parentNode&&w.parentNode.style&&kr(w.parentNode).display==="flex"?!1:Mt),E.pin=w,Pe=oe.core.getCache(w),Pe.spacer?Kn=Pe.pinState:(O&&(O=On(O),O&&!O.nodeType&&(O=O.current||O.nativeElement),Pe.spacerIsNative=!!O,O&&(Pe.spacerState=vc(O))),Pe.spacer=_t=O||Xe.createElement("div"),_t.classList.add("pin-spacer"),d&&_t.classList.add("pin-spacer-"+d),Pe.pinState=Kn=vc(w)),i.force3D!==!1&&oe.set(w,{force3D:!0}),E.spacer=_t=Pe.spacer,qr=kr(w),Fr=qr[k+z.os2],tt=oe.getProperty(w),rn=oe.quickSetter(w,z.a,Rt),Oh(w,_t,qr),Gr=vc(w)),U){Xn=Hs(U)?Tv(U,Ev):Ev,W=xc("scroller-start",d,Y,z,Xn,0),nn=xc("scroller-end",d,Y,z,Xn,0,W),Nr=W["offset"+z.op.d2];var Di=On(fs(Y,"content")||Y);Gt=this.markerStart=xc("start",d,Di,z,Xn,Nr,0,D),tn=this.markerEnd=xc("end",d,Di,z,Xn,Nr,0,D),D&&(pi=oe.quickSetter([Gt,tn],z.a,Rt)),!pe&&!(di.length&&fs(Y,"fixedMarkers")===!0)&&(d3(se?Ue:Y),oe.set([W,nn],{force3D:!0}),ws=oe.quickSetter(W,z.a,Rt),Ai=oe.quickSetter(nn,z.a,Rt))}if(D){var Ee=D.vars.onUpdate,ge=D.vars.onUpdateParams;D.eventCallback("onUpdate",function(){E.update(0,0,1),Ee&&Ee.apply(D,ge||[])})}if(E.previous=function(){return Fe[Fe.indexOf(E)-1]},E.next=function(){return Fe[Fe.indexOf(E)+1]},E.revert=function(ee,ke){if(!ke)return E.kill(!0);var me=ee!==!1||!E.enabled,be=un;me!==E.isReverted&&(me&&(Mn=Math.max(Se(),E.scroll.rec||0),_e=E.progress,Qr=o&&o.progress()),Gt&&[Gt,tn,W,nn].forEach(function(lt){return lt.style.display=me?"none":"block"}),me&&(un=E,E.update(me)),w&&(!R||!E.isActive)&&(me?y3(w,_t,Kn):Oh(w,_t,kr(w),mt)),me||E.update(me),un=be,E.isReverted=me)},E.refresh=function(ee,ke,me,be){if(!((un||!E.enabled)&&!ke)){if(w&&ee&&Pr){Yt(r,"scrollEnd",U_);return}!bn&&F&&F(E),un=E,Ce.tween&&!me&&(Ce.tween.kill(),Ce.tween=0),Me&&Me.pause(),S&&o&&(o.revert({kill:!1}).invalidate(),o.getChildren?o.getChildren(!0,!0,!1).forEach(function(Jr){return Jr.vars.immediateRender&&Jr.render(0,!0,!0)}):o.vars.immediateRender&&o.render(0,!0,!0)),E.isReverted||E.revert(!0,!0),E._subPinOffset=!1;var lt=$(),Ne=ve(),nt=D?D.duration():ci(Y,z),Bt=$e<=.01||!$e,st=0,Qe=be||0,Ie=Hs(me)?me.end:i.end,jn=i.endTrigger||v,Ze=Hs(me)?me.start:i.start||(i.start===0||!v?0:w?"0 0":"0 100%"),gn=E.pinnedContainer=i.pinnedContainer&&On(i.pinnedContainer,E),Gn=v&&Math.max(0,Fe.indexOf(E))||0,Et=Gn,Ct,Ft,mi,oo,Le,St,Nn,ao,_s,Ss,qn,Zr,yn;for(U&&Hs(me)&&(Zr=oe.getProperty(W,z.p),yn=oe.getProperty(nn,z.p));Et-- >0;)St=Fe[Et],St.end||St.refresh(0,1)||(un=E),Nn=St.pin,Nn&&(Nn===v||Nn===w||Nn===gn)&&!St.isReverted&&(Ss||(Ss=[]),Ss.unshift(St),St.revert(!0,!0)),St!==Fe[Et]&&(Gn--,Et--);for(dn(Ze)&&(Ze=Ze(E)),Ze=_v(Ze,"start",E),Re=jv(Ze,v,lt,z,Se(),Gt,W,E,Ne,Q,pe,nt,D,E._startClamp&&"_startClamp")||(w?-.001:0),dn(Ie)&&(Ie=Ie(E)),nr(Ie)&&!Ie.indexOf("+=")&&(~Ie.indexOf(" ")?Ie=(nr(Ze)?Ze.split(" ")[0]:"")+Ie:(st=Ac(Ie.substr(2),lt),Ie=nr(Ze)?Ze:(D?oe.utils.mapRange(0,D.duration(),D.scrollTrigger.start,D.scrollTrigger.end,Re):Re)+st,jn=v)),Ie=_v(Ie,"end",E),et=Math.max(Re,jv(Ie||(jn?"100% 0":nt),jn,lt,z,Se()+st,tn,nn,E,Ne,Q,pe,nt,D,E._endClamp&&"_endClamp"))||-.001,st=0,Et=Gn;Et--;)St=Fe[Et]||{},Nn=St.pin,Nn&&St.start-St._pinPush<=Re&&!D&&St.end>0&&(Ct=St.end-(E._startClamp?Math.max(0,St.start):St.start),(Nn===v&&St.start-St._pinPush<Re||Nn===gn)&&isNaN(Ze)&&(st+=Ct*(1-St.progress)),Nn===w&&(Qe+=Ct));if(Re+=st,et+=st,E._startClamp&&(E._startClamp+=st),E._endClamp&&!bn&&(E._endClamp=et||-.001,et=Math.min(et,ci(Y,z))),$e=et-Re||(Re-=.01)&&.001,Bt&&(_e=oe.utils.clamp(0,1,oe.utils.normalize(Re,et,Mn))),E._pinPush=Qe,Gt&&st&&(Ct={},Ct[z.a]="+="+st,gn&&(Ct[z.p]="-="+Se()),oe.set([Gt,tn],Ct)),w&&!(Np&&E.end>=ci(Y,z)))Ct=kr(w),oo=z===zt,mi=Se(),pn=parseFloat(tt(z.a))+Qe,!nt&&et>1&&(qn=(se?Xe.scrollingElement||ir:Y).style,qn={style:qn,value:qn["overflow"+z.a.toUpperCase()]},se&&kr(Ue)["overflow"+z.a.toUpperCase()]!=="scroll"&&(qn.style["overflow"+z.a.toUpperCase()]="scroll")),Oh(w,_t,Ct),Gr=vc(w),Ft=Ci(w,!0),ao=pe&&ys(Y,oo?Tn:zt)(),k?(mt=[k+z.os2,$e+Qe+Rt],mt.t=_t,Et=k===Mt?lf(w,z)+$e+Qe:0,Et&&(mt.push(z.d,Et+Rt),_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Et+Rt)),Zo(mt),gn&&Fe.forEach(function(Jr){Jr.pin===gn&&Jr.vars.pinSpacing!==!1&&(Jr._subPinOffset=!0)}),pe&&Se(Mn)):(Et=lf(w,z),Et&&_t.style.flexBasis!=="auto"&&(_t.style.flexBasis=Et+Rt)),pe&&(Le={top:Ft.top+(oo?mi-Re:ao)+Rt,left:Ft.left+(oo?ao:mi-Re)+Rt,boxSizing:"border-box",position:"fixed"},Le[Js]=Le["max"+la]=Math.ceil(Ft.width)+Rt,Le[eo]=Le["max"+Lm]=Math.ceil(Ft.height)+Rt,Le[Sr]=Le[Sr+kl]=Le[Sr+_l]=Le[Sr+bl]=Le[Sr+Sl]="0",Le[Mt]=Ct[Mt],Le[Mt+kl]=Ct[Mt+kl],Le[Mt+_l]=Ct[Mt+_l],Le[Mt+bl]=Ct[Mt+bl],Le[Mt+Sl]=Ct[Mt+Sl],jr=v3(Kn,Le,R),bn&&Se(0)),o?(_s=o._initted,Dh(1),o.render(o.duration(),!0,!0),mn=tt(z.a)-pn+$e+Qe,dr=Math.abs($e-mn)>1,pe&&dr&&jr.splice(jr.length-2,2),o.render(0,!0,!0),_s||o.invalidate(!0),o.parent||o.totalTime(o.totalTime()),Dh(0)):mn=$e,qn&&(qn.value?qn.style["overflow"+z.a.toUpperCase()]=qn.value:qn.style.removeProperty("overflow-"+z.a));else if(v&&Se()&&!D)for(Ft=v.parentNode;Ft&&Ft!==Ue;)Ft._pinOffset&&(Re-=Ft._pinOffset,et-=Ft._pinOffset),Ft=Ft.parentNode;Ss&&Ss.forEach(function(Jr){return Jr.revert(!1,!0)}),E.start=Re,E.end=et,wt=Ot=bn?Mn:Se(),!D&&!bn&&!ds&&(wt<Mn&&Se(Mn),E.scroll.rec=0),E.revert(!1,!0),we=cn(),Vt&&(fe=-1,Vt.restart(!0)),un=0,o&&J&&(o._initted||Qr)&&o.progress()!==Qr&&o.progress(Qr||0,!0).render(o.time(),!0,!0),(Bt||_e!==E.progress||D||S||o&&!o._initted)&&(o&&!J&&(o._initted||_e||o.vars.immediateRender!==!1)&&o.totalProgress(D&&Re<-.001&&!_e?oe.utils.normalize(Re,et,0):_e,!0),E.progress=Bt||(wt-Re)/$e===_e?0:_e),w&&k&&(_t._pinOffset=Math.round(E.progress*mn)),Me&&Me.invalidate(),isNaN(Zr)||(Zr-=oe.getProperty(W,z.p),yn-=oe.getProperty(nn,z.p),wc(W,z,Zr),wc(Gt,z,Zr-(be||0)),wc(nn,z,yn),wc(tn,z,yn-(be||0))),Bt&&!bn&&E.update(),m&&!bn&&!Pn&&(Pn=!0,m(E),Pn=!1)}},E.getVelocity=function(){return(Se()-Ot)/(cn()-il)*1e3||0},E.endAnimation=function(){Qa(E.callbackAnimation),o&&(Me?Me.progress(1):o.paused()?J||Qa(o,E.direction<0,1):Qa(o,o.reversed()))},E.labelToScroll=function(ee){return o&&o.labels&&(Re||E.refresh()||Re)+o.labels[ee]/o.duration()*$e||0},E.getTrailing=function(ee){var ke=Fe.indexOf(E),me=E.direction>0?Fe.slice(0,ke).reverse():Fe.slice(ke+1);return(nr(ee)?me.filter(function(be){return be.vars.preventOverlaps===ee}):me).filter(function(be){return E.direction>0?be.end<=Re:be.start>=et})},E.update=function(ee,ke,me){if(!(D&&!me&&!ee)){var be=bn===!0?Mn:E.scroll(),lt=ee?0:(be-Re)/$e,Ne=lt<0?0:lt>1?1:lt||0,nt=E.progress,Bt,st,Qe,Ie,jn,Ze,gn,Gn;if(ke&&(Ot=wt,wt=D?Se():be,P&&(Ar=hr,hr=o&&!J?o.totalProgress():Ne)),b&&w&&!un&&!hc&&Pr&&(!Ne&&Re<be+(be-Ot)/(cn()-il)*b?Ne=1e-4:Ne===1&&et>be+(be-Ot)/(cn()-il)*b&&(Ne=.9999)),Ne!==nt&&E.enabled){if(Bt=E.isActive=!!Ne&&Ne<1,st=!!nt&&nt<1,Ze=Bt!==st,jn=Ze||!!Ne!=!!nt,E.direction=Ne>nt?1:-1,E.progress=Ne,jn&&!un&&(Qe=Ne&&!nt?0:Ne===1?1:nt===1?2:3,J&&(Ie=!Ze&&te[Qe+1]!=="none"&&te[Qe+1]||te[Qe],Gn=o&&(Ie==="complete"||Ie==="reset"||Ie in o))),H&&(Ze||Gn)&&(Gn||x||!o)&&(dn(H)?H(E):E.getTrailing(H).forEach(function(mi){return mi.endAnimation()})),J||(Me&&!un&&!hc?(Me._dp._time-Me._start!==Me._time&&Me.render(Me._dp._time-Me._start),Me.resetTo?Me.resetTo("totalProgress",Ne,o._tTime/o._tDur):(Me.vars.totalProgress=Ne,Me.invalidate().restart())):o&&o.totalProgress(Ne,!!(un&&(we||ee)))),w){if(ee&&k&&(_t.style[k+z.os2]=Fr),!pe)rn(ol(pn+mn*Ne));else if(jn){if(gn=!ee&&Ne>nt&&et+1>be&&be+1>=ci(Y,z),R)if(!ee&&(Bt||gn)){var Et=Ci(w,!0),Ct=be-Re;Nv(w,Ue,Et.top+(z===zt?Ct:0)+Rt,Et.left+(z===zt?0:Ct)+Rt)}else Nv(w,_t);Zo(Bt||gn?jr:Gr),dr&&Ne<1&&Bt||rn(pn+(Ne===1&&!gn?mn:0))}}P&&!Ce.tween&&!un&&!hc&&Vt.restart(!0),c&&(Ze||j&&Ne&&(Ne<1||!Rh))&&Ol(c.targets).forEach(function(mi){return mi.classList[Bt||j?"add":"remove"](c.className)}),u&&!J&&!ee&&u(E),jn&&!un?(J&&(Gn&&(Ie==="complete"?o.pause().totalProgress(1):Ie==="reset"?o.restart(!0).pause():Ie==="restart"?o.restart(!0):o[Ie]()),u&&u(E)),(Ze||!Rh)&&(p&&Ze&&Ao(E,p),ce[Qe]&&Ao(E,ce[Qe]),j&&(Ne===1?E.kill(!1,1):ce[Qe]=0),Ze||(Qe=Ne===1?1:3,ce[Qe]&&Ao(E,ce[Qe]))),I&&!Bt&&Math.abs(E.getVelocity())>(al(I)?I:2500)&&(Qa(E.callbackAnimation),Me?Me.progress(1):Qa(o,Ie==="reverse"?1:!Ne,1))):J&&u&&!un&&u(E)}if(Ai){var Ft=D?be/D.duration()*(D._caScrollDist||0):be;ws(Ft+(W._isFlipped?1:0)),Ai(Ft)}pi&&pi(-be/D.duration()*(D._caScrollDist||0))}},E.enable=function(ee,ke){E.enabled||(E.enabled=!0,Yt(Y,"resize",ll),se||Yt(Y,"scroll",Ro),F&&Yt(r,"refreshInit",F),ee!==!1&&(E.progress=_e=0,wt=Ot=fe=Se()),ke!==!1&&E.refresh())},E.getTween=function(ee){return ee&&Ce?Ce.tween:Me},E.setPositions=function(ee,ke,me,be){if(D){var lt=D.scrollTrigger,Ne=D.duration(),nt=lt.end-lt.start;ee=lt.start+nt*ee/Ne,ke=lt.start+nt*ke/Ne}E.refresh(!1,!1,{start:Sv(ee,me&&!!E._startClamp),end:Sv(ke,me&&!!E._endClamp)},be),E.update()},E.adjustPinSpacing=function(ee){if(mt&&ee){var ke=mt.indexOf(z.d)+1;mt[ke]=parseFloat(mt[ke])+ee+Rt,mt[1]=parseFloat(mt[1])+ee+Rt,Zo(mt)}},E.disable=function(ee,ke){if(ee!==!1&&E.revert(!0,!0),E.enabled&&(E.enabled=E.isActive=!1,ke||Me&&Me.pause(),Mn=0,Pe&&(Pe.uncache=1),F&&$t(r,"refreshInit",F),Vt&&(Vt.pause(),Ce.tween&&Ce.tween.kill()&&(Ce.tween=0)),!se)){for(var me=Fe.length;me--;)if(Fe[me].scroller===Y&&Fe[me]!==E)return;$t(Y,"resize",ll),se||$t(Y,"scroll",Ro)}},E.kill=function(ee,ke){E.disable(ee,ke),Me&&!ke&&Me.kill(),d&&delete Fp[d];var me=Fe.indexOf(E);me>=0&&Fe.splice(me,1),me===kn&&Rc>0&&kn--,me=0,Fe.forEach(function(be){return be.scroller===E.scroller&&(me=1)}),me||bn||ds||(E.scroll.rec=0),o&&(o.scrollTrigger=null,ee&&o.revert({kill:!1}),ke||o.kill()),Gt&&[Gt,tn,W,nn].forEach(function(be){return be.parentNode&&be.parentNode.removeChild(be)}),Tl===E&&(Tl=0),w&&(Pe&&(Pe.uncache=1),me=0,Fe.forEach(function(be){return be.pin===w&&me++}),me||(Pe.spacer=0)),i.onKill&&i.onKill(E)},Fe.push(E),E.enable(!1,!1),pr&&pr(E),o&&o.add&&!$e){var Oe=E.update;E.update=function(){E.update=Oe,De.cache++,Re||et||E.refresh()},oe.delayedCall(.01,E.update),$e=.01,Re=et=0}else E.refresh();w&&g3()},r.register=function(i){return zo||(oe=i||O_(),z_()&&window.document&&r.enable(),zo=sl),zo},r.defaults=function(i){if(i)for(var o in i)yc[o]=i[o];return yc},r.disable=function(i,o){sl=0,Fe.forEach(function(u){return u[o?"kill":"disable"](i)}),$t(Ae,"wheel",Ro),$t(Xe,"scroll",Ro),clearInterval(dc),$t(Xe,"touchcancel",oi),$t(Ue,"touchstart",oi),mc($t,Xe,"pointerdown,touchstart,mousedown",kv),mc($t,Xe,"pointerup,touchend,mouseup",bv),af.kill(),pc($t);for(var l=0;l<De.length;l+=3)gc($t,De[l],De[l+1]),gc($t,De[l],De[l+2])},r.enable=function(){if(Ae=window,Xe=document,ir=Xe.documentElement,Ue=Xe.body,oe){if(Ol=oe.utils.toArray,wl=oe.utils.clamp,jp=oe.core.context||oi,Dh=oe.core.suppressOverwrites||oi,Fm=Ae.history.scrollRestoration||"auto",Ap=Ae.pageYOffset||0,oe.core.globals("ScrollTrigger",r),Ue){sl=1,Qo=document.createElement("div"),Qo.style.height="100vh",Qo.style.position="absolute",K_(),u3(),Tt.register(oe),r.isTouch=Tt.isTouch,ns=Tt.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Mp=Tt.isTouch===1,Yt(Ae,"wheel",Ro),Nm=[Ae,Xe,ir,Ue],oe.matchMedia?(r.matchMedia=function(m){var x=oe.matchMedia(),v;for(v in m)x.add(v,m[v]);return x},oe.addEventListener("matchMediaInit",function(){Y_(),Om()}),oe.addEventListener("matchMediaRevert",function(){return $_()}),oe.addEventListener("matchMedia",function(){Ys(0,1),io("matchMedia")}),oe.matchMedia().add("(orientation: portrait)",function(){return zh(),zh})):console.warn("Requires GSAP 3.11.0 or later"),zh(),Yt(Xe,"scroll",Ro);var i=Ue.hasAttribute("style"),o=Ue.style,l=o.borderTopStyle,u=oe.core.Animation.prototype,c,d;for(u.revert||Object.defineProperty(u,"revert",{value:function(){return this.time(-.01,!0)}}),o.borderTopStyle="solid",c=Ci(Ue),zt.m=Math.round(c.top+zt.sc())||0,Tn.m=Math.round(c.left+Tn.sc())||0,l?o.borderTopStyle=l:o.removeProperty("border-top-style"),i||(Ue.setAttribute("style",""),Ue.removeAttribute("style")),dc=setInterval(Cv,250),oe.delayedCall(.5,function(){return hc=0}),Yt(Xe,"touchcancel",oi),Yt(Ue,"touchstart",oi),mc(Yt,Xe,"pointerdown,touchstart,mousedown",kv),mc(Yt,Xe,"pointerup,touchend,mouseup",bv),Pp=oe.utils.checkPrefix("transform"),Lc.push(Pp),zo=cn(),af=oe.delayedCall(.2,Ys).pause(),Oo=[Xe,"visibilitychange",function(){var m=Ae.innerWidth,x=Ae.innerHeight;Xe.hidden?(vv=m,wv=x):(vv!==m||wv!==x)&&ll()},Xe,"DOMContentLoaded",Ys,Ae,"load",Ys,Ae,"resize",ll],pc(Yt),Fe.forEach(function(m){return m.enable(0,1)}),d=0;d<De.length;d+=3)gc($t,De[d],De[d+1]),gc($t,De[d],De[d+2])}else if(Xe){var p=function m(){r.enable(),Xe.removeEventListener("DOMContentLoaded",m)};Xe.addEventListener("DOMContentLoaded",p)}}},r.config=function(i){"limitCallbacks"in i&&(Rh=!!i.limitCallbacks);var o=i.syncInterval;o&&clearInterval(dc)||(dc=o)&&setInterval(Cv,o),"ignoreMobileResize"in i&&(Mp=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(pc($t)||pc(Yt,i.autoRefreshEvents||"none"),D_=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,o){var l=On(i),u=De.indexOf(l),c=no(l);~u&&De.splice(u,c?6:2),o&&(c?di.unshift(Ae,o,Ue,o,ir,o):di.unshift(l,o))},r.clearMatchMedia=function(i){Fe.forEach(function(o){return o._ctx&&o._ctx.query===i&&o._ctx.kill(!0,!0)})},r.isInViewport=function(i,o,l){var u=(nr(i)?On(i):i).getBoundingClientRect(),c=u[l?Js:eo]*o||0;return l?u.right-c>0&&u.left+c<Ae.innerWidth:u.bottom-c>0&&u.top+c<Ae.innerHeight},r.positionInViewport=function(i,o,l){nr(i)&&(i=On(i));var u=i.getBoundingClientRect(),c=u[l?Js:eo],d=o==null?c/2:o in uf?uf[o]*c:~o.indexOf("%")?parseFloat(o)*c/100:parseFloat(o)||0;return l?(u.left+d)/Ae.innerWidth:(u.top+d)/Ae.innerHeight},r.killAll=function(i){if(Fe.slice(0).forEach(function(l){return l.vars.id!=="ScrollSmoother"&&l.kill()}),i!==!0){var o=ro.killAll||[];ro={},o.forEach(function(l){return l()})}},r})();je.version="3.15.1";je.saveStyles=function(r){return r?Ol(r).forEach(function(e){if(e&&e.style){var n=tr.indexOf(e);n>=0&&tr.splice(n,5),tr.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),oe.core.getCache(e),jp())}}):tr};je.revert=function(r,e){return Om(!r,e)};je.create=function(r,e){return new je(r,e)};je.refresh=function(r){return r?ll(!0):(zo||je.register())&&Ys(!0)};je.update=function(r){return++De.cache&&Mi(r===!0?2:0)};je.clearScrollMemory=X_;je.maxScroll=function(r,e){return ci(r,e?Tn:zt)};je.getScrollFunc=function(r,e){return ys(On(r),e?Tn:zt)};je.getById=function(r){return Fp[r]};je.getAll=function(){return Fe.filter(function(r){return r.vars.id!=="ScrollSmoother"})};je.isScrolling=function(){return!!Pr};je.snapDirectional=zm;je.addEventListener=function(r,e){var n=ro[r]||(ro[r]=[]);~n.indexOf(e)||n.push(e)};je.removeEventListener=function(r,e){var n=ro[r],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)};je.batch=function(r,e){var n=[],i={},o=e.interval||.016,l=e.batchMax||1e9,u=function(p,m){var x=[],v=[],w=oe.delayedCall(o,function(){m(x,v),x=[],v=[]}).pause();return function(k){x.length||w.restart(!0),x.push(k.trigger),v.push(k),l<=x.length&&w.progress(1)}},c;for(c in e)i[c]=c.substr(0,2)==="on"&&dn(e[c])&&c!=="onRefreshInit"?u(c,e[c]):e[c];return dn(l)&&(l=l(),Yt(je,"refresh",function(){return l=e.batchMax()})),Ol(r).forEach(function(d){var p={};for(c in i)p[c]=i[c];p.trigger=d,n.push(je.create(p))}),n};var Av=function(e,n,i,o){return n>o?e(o):n<0&&e(0),i>o?(o-n)/(i-n):i<0?n/(n-i):1},Ih=function r(e,n){n===!0?e.style.removeProperty("touch-action"):e.style.touchAction=n===!0?"auto":n?"pan-"+n+(Tt.isTouch?" pinch-zoom":""):"none",e===ir&&r(Ue,n)},_c={auto:1,scroll:1},_3=function(e){var n=e.event,i=e.target,o=e.axis,l=(n.changedTouches?n.changedTouches[0]:n).target,u=l._gsap||oe.core.getCache(l),c=cn(),d;if(!u._isScrollT||c-u._isScrollT>2e3){for(;l&&l!==Ue&&(l.scrollHeight<=l.clientHeight&&l.scrollWidth<=l.clientWidth||!(_c[(d=kr(l)).overflowY]||_c[d.overflowX]));)l=l.parentNode;u._isScroll=l&&l!==i&&!no(l)&&(_c[(d=kr(l)).overflowY]||_c[d.overflowX]),u._isScrollT=c}(u._isScroll||o==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},q_=function(e,n,i,o){return Tt.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:o=o&&_3,onPress:o,onDrag:o,onScroll:o,onEnable:function(){return i&&Yt(Xe,Tt.eventTypes[0],Rv,!1,!0)},onDisable:function(){return $t(Xe,Tt.eventTypes[0],Rv,!0)}})},S3=/(input|label|select|textarea)/i,Dv,Rv=function(e){var n=S3.test(e.target.tagName);(n||Dv)&&(e._gsapAllow=!0,Dv=n)},k3=function(e){Hs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var n=e,i=n.normalizeScrollX,o=n.momentum,l=n.allowNestedScroll,u=n.onRelease,c,d,p=On(e.target)||ir,m=oe.core.globals().ScrollSmoother,x=m&&m.get(),v=ns&&(e.content&&On(e.content)||x&&e.content!==!1&&!x.smooth()&&x.content()),w=ys(p,zt),k=ys(p,Tn),S=1,b=(Tt.isTouch&&Ae.visualViewport?Ae.visualViewport.scale*Ae.visualViewport.width:Ae.outerWidth)/Ae.innerWidth,C=0,M=dn(o)?function(){return o(c)}:function(){return o||2.8},j,P,R=q_(p,e.type,!0,l),O=function(){return P=!1},D=oi,I=oi,H=function(){d=ci(p,zt),I=wl(ns?1:0,d),i&&(D=wl(0,ci(p,Tn))),j=to},z=function(){v._gsap.y=ol(parseFloat(v._gsap.y)+w.offset)+"px",v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(v._gsap.y)+", 0, 1)",w.offset=w.cacheID=0},J=function(){if(P){requestAnimationFrame(O);var U=ol(c.deltaY/2),Q=I(w.v-U);if(v&&Q!==w.v+w.offset){w.offset=Q-w.v;var E=ol((parseFloat(v&&v._gsap.y)||0)-w.offset);v.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+E+", 0, 1)",v._gsap.y=E+"px",w.cacheID=De.cache,Mi()}return!0}w.offset&&z(),P=!0},Y,he,se,pe,ce=function(){H(),Y.isActive()&&Y.vars.scrollY>d&&(w()>d?Y.progress(1)&&w(d):Y.resetTo("scrollY",d))};return v&&oe.set(v,{y:"+=0"}),e.ignoreCheck=function(te){return ns&&te.type==="touchmove"&&J()||S>1.05&&te.type!=="touchstart"||c.isGesturing||te.touches&&te.touches.length>1},e.onPress=function(){P=!1;var te=S;S=ol((Ae.visualViewport&&Ae.visualViewport.scale||1)/b),Y.pause(),te!==S&&Ih(p,S>1.01?!0:i?!1:"x"),he=k(),se=w(),H(),j=to},e.onRelease=e.onGestureStart=function(te,U){if(w.offset&&z(),!U)pe.restart(!0);else{De.cache++;var Q=M(),E,F;i&&(E=k(),F=E+Q*.05*-te.velocityX/.227,Q*=Av(k,E,F,ci(p,Tn)),Y.vars.scrollX=D(F)),E=w(),F=E+Q*.05*-te.velocityY/.227,Q*=Av(w,E,F,ci(p,zt)),Y.vars.scrollY=I(F),Y.invalidate().duration(Q).play(.01),(ns&&Y.vars.scrollY>=d||E>=d-1)&&oe.to({},{onUpdate:ce,duration:Q})}u&&u(te)},e.onWheel=function(){Y._ts&&Y.pause(),cn()-C>1e3&&(j=0,C=cn())},e.onChange=function(te,U,Q,E,F){if(to!==j&&H(),U&&i&&k(D(E[2]===U?he+(te.startX-te.x):k()+U-E[1])),Q){w.offset&&z();var $=F[2]===Q,ve=$?se+te.startY-te.y:w()+Q-F[1],fe=I(ve);$&&ve!==fe&&(se+=fe-ve),w(fe)}(Q||U)&&Mi()},e.onEnable=function(){Ih(p,i?!1:"x"),je.addEventListener("refresh",ce),Yt(Ae,"resize",ce),w.smooth&&(w.target.style.scrollBehavior="auto",w.smooth=k.smooth=!1),R.enable()},e.onDisable=function(){Ih(p,!0),$t(Ae,"resize",ce),je.removeEventListener("refresh",ce),R.kill()},e.lockAxis=e.lockAxis!==!1,c=new Tt(e),c.iOS=ns,ns&&!w()&&w(1),ns&&oe.ticker.add(oi),pe=c._dc,Y=oe.to(c,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:G_(w,w(),function(){return Y.pause()})},onUpdate:Mi,onComplete:pe.vars.onComplete}),c};je.sort=function(r){if(dn(r))return Fe.sort(r);var e=Ae.pageYOffset||0;return je.getAll().forEach(function(n){return n._sortY=n.trigger?e+n.trigger.getBoundingClientRect().top:n.start+Ae.innerHeight}),Fe.sort(r||function(n,i){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};je.observe=function(r){return new Tt(r)};je.normalizeScroll=function(r){if(typeof r>"u")return Sn;if(r===!0&&Sn)return Sn.enable();if(r===!1){Sn&&Sn.kill(),Sn=r;return}var e=r instanceof Tt?r:k3(r);return Sn&&Sn.target===e.target&&Sn.kill(),no(e.target)&&(Sn=e),e};je.core={_getVelocityProp:Cp,_inputObserver:q_,_scrollers:De,_proxies:di,bridge:{ss:function(){Pr||io("scrollStart"),Pr=cn()},ref:function(){return un}}};O_()&&oe.registerPlugin(je);function b3(){return typeof window>"u"?void 0:window.__lenis}function T3(r=!0){const e=b3();e?e.scrollTo(0,{immediate:r,force:!0}):window.scrollTo({top:0,behavior:"auto"})}function E3(){G.useEffect(()=>{rl.registerPlugin(je);const r=window.matchMedia("(prefers-reduced-motion: reduce)");let e=null,n=null;const i=()=>{if(e||r.matches)return;e=new IP({autoRaf:!1,smoothWheel:!0,lerp:.1,anchors:!1});const u=e;window.__lenis=u,window.__kxLenis=u,u.on("scroll",je.update),n=c=>u.raf(c*1e3),rl.ticker.add(n),rl.ticker.lagSmoothing(0),je.refresh()},o=()=>{n&&rl.ticker.remove(n),n=null,e&&e.destroy(),e=null,delete window.__lenis,delete window.__kxLenis},l=()=>{r.matches?o():i(),je.refresh()};return i(),r.addEventListener("change",l),()=>{r.removeEventListener("change",l),o()}},[])}const C3=["#/","#/services","#/about","#/reviews","#/contact"],Lv={"#/services":{kicker:"Services",title:"Heating, Air, Plumbing,",titleDark:"Electrical & Remodels.",sub:"Everything we do, shown with photos from our own jobs around Falls Creek, PA.",image:"./img/kitchen-2.webp",position:"70% 50%",doc:"Services"},"#/about":{kicker:"About DTM",title:"Dave Kohn, Owner,",titleDark:"And The DTM Crew.",sub:"A Falls Creek, PA outfit for plumbing and heating, electrical and remodeling. HVAC/R on the sign, and always open.",image:"./img/sign.webp",position:"85% 70%",doc:"About"},"#/reviews":{kicker:"Reviews",title:"What Customers Say,",titleDark:"In Their Own Words.",sub:"A review and comments customers left for DTM on Facebook, word for word.",image:"./img/kitchen-3.webp",position:"60% 50%",doc:"Reviews"},"#/contact":{kicker:"Contact",title:"Call Any Time,",titleDark:"Or Send An Email.",sub:"814-590-8288 · davekohn1972@gmail.com · Falls Creek, PA 15840. Always open.",image:"./img/softener.webp",position:"70% 60%",doc:"Contact"}};function zv(){const r=window.location.hash||"#/";return C3.includes(r)?r:"#/"}function P3(){const[r,e]=G.useState(zv);G.useEffect(()=>{const i=()=>{e(zv()),T3(!0)};return window.addEventListener("hashchange",i),()=>window.removeEventListener("hashchange",i)},[]),G.useEffect(()=>{const i=r==="#/"?null:Lv[r];document.title=i?`${i.doc} · DTM Plumbing and Heating · Falls Creek, PA`:"DTM Plumbing and Heating · Falls Creek, PA";const o=window.setTimeout(()=>je.refresh(),400);return()=>window.clearTimeout(o)},[r]);const n=r==="#/"?void 0:Lv[r];return y.jsxs("div",{className:"pp-root",children:[y.jsx(yP,{route:r,page:n}),y.jsxs("main",{children:[r==="#/"&&y.jsxs(y.Fragment,{children:[y.jsx($x,{}),y.jsx(xP,{}),y.jsx(Yx,{}),y.jsx(Sh,{}),y.jsx(kh,{}),y.jsx(Kx,{}),y.jsx(bh,{}),y.jsx(Xa,{})]}),r==="#/services"&&y.jsxs(y.Fragment,{children:[y.jsx(Yx,{}),y.jsx(Kx,{}),y.jsx(kh,{}),y.jsx(Xa,{})]}),r==="#/about"&&y.jsxs(y.Fragment,{children:[y.jsx($x,{}),y.jsx(kh,{}),y.jsx(Sh,{}),y.jsx(Xa,{})]}),r==="#/reviews"&&y.jsxs(y.Fragment,{children:[y.jsx(Sh,{}),y.jsx(bh,{}),y.jsx(Xa,{})]}),r==="#/contact"&&y.jsxs(y.Fragment,{children:[y.jsx(Xa,{}),y.jsx(bh,{})]})]},r),y.jsx(EP,{})]})}function M3(){return E3(),y.jsx(IE,{reducedMotion:"user",children:y.jsx(P3,{})})}YS.createRoot(document.getElementById("root")).render(y.jsx(G.StrictMode,{children:y.jsx(M3,{})}));
