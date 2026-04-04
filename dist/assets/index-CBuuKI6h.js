function gE(r,e){for(var t=0;t<e.length;t++){const i=e[t];if(typeof i!="string"&&!Array.isArray(i)){for(const o in i)if(o!=="default"&&!(o in r)){const l=Object.getOwnPropertyDescriptor(i,o);l&&Object.defineProperty(r,o,l.get?l:{enumerable:!0,get:()=>i[o]})}}}return Object.freeze(Object.defineProperty(r,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const h of l.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&i(h)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function i(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function mv(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var wd={exports:{}},za={},Ed={exports:{}},Re={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Eg;function yE(){if(Eg)return Re;Eg=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),h=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),T=Symbol.iterator;function S(j){return j===null||typeof j!="object"?null:(j=T&&j[T]||j["@@iterator"],typeof j=="function"?j:null)}var P={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},z=Object.assign,$={};function O(j,K,fe){this.props=j,this.context=K,this.refs=$,this.updater=fe||P}O.prototype.isReactComponent={},O.prototype.setState=function(j,K){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,K,"setState")},O.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function Z(){}Z.prototype=O.prototype;function ie(j,K,fe){this.props=j,this.context=K,this.refs=$,this.updater=fe||P}var re=ie.prototype=new Z;re.constructor=ie,z(re,O.prototype),re.isPureReactComponent=!0;var ne=Array.isArray,Ie=Object.prototype.hasOwnProperty,Se={current:null},N={key:!0,ref:!0,__self:!0,__source:!0};function A(j,K,fe){var Ce,xe={},De=null,Me=null;if(K!=null)for(Ce in K.ref!==void 0&&(Me=K.ref),K.key!==void 0&&(De=""+K.key),K)Ie.call(K,Ce)&&!N.hasOwnProperty(Ce)&&(xe[Ce]=K[Ce]);var Fe=arguments.length-2;if(Fe===1)xe.children=fe;else if(1<Fe){for(var qe=Array(Fe),Et=0;Et<Fe;Et++)qe[Et]=arguments[Et+2];xe.children=qe}if(j&&j.defaultProps)for(Ce in Fe=j.defaultProps,Fe)xe[Ce]===void 0&&(xe[Ce]=Fe[Ce]);return{$$typeof:r,type:j,key:De,ref:Me,props:xe,_owner:Se.current}}function R(j,K){return{$$typeof:r,type:j.type,key:K,ref:j.ref,props:j.props,_owner:j._owner}}function b(j){return typeof j=="object"&&j!==null&&j.$$typeof===r}function V(j){var K={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function(fe){return K[fe]})}var L=/\/+/g;function x(j,K){return typeof j=="object"&&j!==null&&j.key!=null?V(""+j.key):K.toString(36)}function rt(j,K,fe,Ce,xe){var De=typeof j;(De==="undefined"||De==="boolean")&&(j=null);var Me=!1;if(j===null)Me=!0;else switch(De){case"string":case"number":Me=!0;break;case"object":switch(j.$$typeof){case r:case e:Me=!0}}if(Me)return Me=j,xe=xe(Me),j=Ce===""?"."+x(Me,0):Ce,ne(xe)?(fe="",j!=null&&(fe=j.replace(L,"$&/")+"/"),rt(xe,K,fe,"",function(Et){return Et})):xe!=null&&(b(xe)&&(xe=R(xe,fe+(!xe.key||Me&&Me.key===xe.key?"":(""+xe.key).replace(L,"$&/")+"/")+j)),K.push(xe)),1;if(Me=0,Ce=Ce===""?".":Ce+":",ne(j))for(var Fe=0;Fe<j.length;Fe++){De=j[Fe];var qe=Ce+x(De,Fe);Me+=rt(De,K,fe,qe,xe)}else if(qe=S(j),typeof qe=="function")for(j=qe.call(j),Fe=0;!(De=j.next()).done;)De=De.value,qe=Ce+x(De,Fe++),Me+=rt(De,K,fe,qe,xe);else if(De==="object")throw K=String(j),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.");return Me}function Ot(j,K,fe){if(j==null)return j;var Ce=[],xe=0;return rt(j,Ce,"","",function(De){return K.call(fe,De,xe++)}),Ce}function Vt(j){if(j._status===-1){var K=j._result;K=K(),K.then(function(fe){(j._status===0||j._status===-1)&&(j._status=1,j._result=fe)},function(fe){(j._status===0||j._status===-1)&&(j._status=2,j._result=fe)}),j._status===-1&&(j._status=0,j._result=K)}if(j._status===1)return j._result.default;throw j._result}var Be={current:null},te={transition:null},me={ReactCurrentDispatcher:Be,ReactCurrentBatchConfig:te,ReactCurrentOwner:Se};function le(){throw Error("act(...) is not supported in production builds of React.")}return Re.Children={map:Ot,forEach:function(j,K,fe){Ot(j,function(){K.apply(this,arguments)},fe)},count:function(j){var K=0;return Ot(j,function(){K++}),K},toArray:function(j){return Ot(j,function(K){return K})||[]},only:function(j){if(!b(j))throw Error("React.Children.only expected to receive a single React element child.");return j}},Re.Component=O,Re.Fragment=t,Re.Profiler=o,Re.PureComponent=ie,Re.StrictMode=i,Re.Suspense=p,Re.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=me,Re.act=le,Re.cloneElement=function(j,K,fe){if(j==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+j+".");var Ce=z({},j.props),xe=j.key,De=j.ref,Me=j._owner;if(K!=null){if(K.ref!==void 0&&(De=K.ref,Me=Se.current),K.key!==void 0&&(xe=""+K.key),j.type&&j.type.defaultProps)var Fe=j.type.defaultProps;for(qe in K)Ie.call(K,qe)&&!N.hasOwnProperty(qe)&&(Ce[qe]=K[qe]===void 0&&Fe!==void 0?Fe[qe]:K[qe])}var qe=arguments.length-2;if(qe===1)Ce.children=fe;else if(1<qe){Fe=Array(qe);for(var Et=0;Et<qe;Et++)Fe[Et]=arguments[Et+2];Ce.children=Fe}return{$$typeof:r,type:j.type,key:xe,ref:De,props:Ce,_owner:Me}},Re.createContext=function(j){return j={$$typeof:h,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},j.Provider={$$typeof:l,_context:j},j.Consumer=j},Re.createElement=A,Re.createFactory=function(j){var K=A.bind(null,j);return K.type=j,K},Re.createRef=function(){return{current:null}},Re.forwardRef=function(j){return{$$typeof:f,render:j}},Re.isValidElement=b,Re.lazy=function(j){return{$$typeof:E,_payload:{_status:-1,_result:j},_init:Vt}},Re.memo=function(j,K){return{$$typeof:v,type:j,compare:K===void 0?null:K}},Re.startTransition=function(j){var K=te.transition;te.transition={};try{j()}finally{te.transition=K}},Re.unstable_act=le,Re.useCallback=function(j,K){return Be.current.useCallback(j,K)},Re.useContext=function(j){return Be.current.useContext(j)},Re.useDebugValue=function(){},Re.useDeferredValue=function(j){return Be.current.useDeferredValue(j)},Re.useEffect=function(j,K){return Be.current.useEffect(j,K)},Re.useId=function(){return Be.current.useId()},Re.useImperativeHandle=function(j,K,fe){return Be.current.useImperativeHandle(j,K,fe)},Re.useInsertionEffect=function(j,K){return Be.current.useInsertionEffect(j,K)},Re.useLayoutEffect=function(j,K){return Be.current.useLayoutEffect(j,K)},Re.useMemo=function(j,K){return Be.current.useMemo(j,K)},Re.useReducer=function(j,K,fe){return Be.current.useReducer(j,K,fe)},Re.useRef=function(j){return Be.current.useRef(j)},Re.useState=function(j){return Be.current.useState(j)},Re.useSyncExternalStore=function(j,K,fe){return Be.current.useSyncExternalStore(j,K,fe)},Re.useTransition=function(){return Be.current.useTransition()},Re.version="18.3.1",Re}var Tg;function mf(){return Tg||(Tg=1,Ed.exports=yE()),Ed.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ig;function vE(){if(Ig)return za;Ig=1;var r=mf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function h(f,p,v){var E,T={},S=null,P=null;v!==void 0&&(S=""+v),p.key!==void 0&&(S=""+p.key),p.ref!==void 0&&(P=p.ref);for(E in p)i.call(p,E)&&!l.hasOwnProperty(E)&&(T[E]=p[E]);if(f&&f.defaultProps)for(E in p=f.defaultProps,p)T[E]===void 0&&(T[E]=p[E]);return{$$typeof:e,type:f,key:S,ref:P,props:T,_owner:o.current}}return za.Fragment=t,za.jsx=h,za.jsxs=h,za}var Sg;function _E(){return Sg||(Sg=1,wd.exports=vE()),wd.exports}var y=_E(),W=mf();const gv=mv(W),wE=gE({__proto__:null,default:gv},[W]);var Uu={},Td={exports:{}},tn={},Id={exports:{}},Sd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cg;function EE(){return Cg||(Cg=1,(function(r){function e(te,me){var le=te.length;te.push(me);e:for(;0<le;){var j=le-1>>>1,K=te[j];if(0<o(K,me))te[j]=me,te[le]=K,le=j;else break e}}function t(te){return te.length===0?null:te[0]}function i(te){if(te.length===0)return null;var me=te[0],le=te.pop();if(le!==me){te[0]=le;e:for(var j=0,K=te.length,fe=K>>>1;j<fe;){var Ce=2*(j+1)-1,xe=te[Ce],De=Ce+1,Me=te[De];if(0>o(xe,le))De<K&&0>o(Me,xe)?(te[j]=Me,te[De]=le,j=De):(te[j]=xe,te[Ce]=le,j=Ce);else if(De<K&&0>o(Me,le))te[j]=Me,te[De]=le,j=De;else break e}}return me}function o(te,me){var le=te.sortIndex-me.sortIndex;return le!==0?le:te.id-me.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var h=Date,f=h.now();r.unstable_now=function(){return h.now()-f}}var p=[],v=[],E=1,T=null,S=3,P=!1,z=!1,$=!1,O=typeof setTimeout=="function"?setTimeout:null,Z=typeof clearTimeout=="function"?clearTimeout:null,ie=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function re(te){for(var me=t(v);me!==null;){if(me.callback===null)i(v);else if(me.startTime<=te)i(v),me.sortIndex=me.expirationTime,e(p,me);else break;me=t(v)}}function ne(te){if($=!1,re(te),!z)if(t(p)!==null)z=!0,Vt(Ie);else{var me=t(v);me!==null&&Be(ne,me.startTime-te)}}function Ie(te,me){z=!1,$&&($=!1,Z(A),A=-1),P=!0;var le=S;try{for(re(me),T=t(p);T!==null&&(!(T.expirationTime>me)||te&&!V());){var j=T.callback;if(typeof j=="function"){T.callback=null,S=T.priorityLevel;var K=j(T.expirationTime<=me);me=r.unstable_now(),typeof K=="function"?T.callback=K:T===t(p)&&i(p),re(me)}else i(p);T=t(p)}if(T!==null)var fe=!0;else{var Ce=t(v);Ce!==null&&Be(ne,Ce.startTime-me),fe=!1}return fe}finally{T=null,S=le,P=!1}}var Se=!1,N=null,A=-1,R=5,b=-1;function V(){return!(r.unstable_now()-b<R)}function L(){if(N!==null){var te=r.unstable_now();b=te;var me=!0;try{me=N(!0,te)}finally{me?x():(Se=!1,N=null)}}else Se=!1}var x;if(typeof ie=="function")x=function(){ie(L)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,Ot=rt.port2;rt.port1.onmessage=L,x=function(){Ot.postMessage(null)}}else x=function(){O(L,0)};function Vt(te){N=te,Se||(Se=!0,x())}function Be(te,me){A=O(function(){te(r.unstable_now())},me)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(te){te.callback=null},r.unstable_continueExecution=function(){z||P||(z=!0,Vt(Ie))},r.unstable_forceFrameRate=function(te){0>te||125<te?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<te?Math.floor(1e3/te):5},r.unstable_getCurrentPriorityLevel=function(){return S},r.unstable_getFirstCallbackNode=function(){return t(p)},r.unstable_next=function(te){switch(S){case 1:case 2:case 3:var me=3;break;default:me=S}var le=S;S=me;try{return te()}finally{S=le}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(te,me){switch(te){case 1:case 2:case 3:case 4:case 5:break;default:te=3}var le=S;S=te;try{return me()}finally{S=le}},r.unstable_scheduleCallback=function(te,me,le){var j=r.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?j+le:j):le=j,te){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=le+K,te={id:E++,callback:me,priorityLevel:te,startTime:le,expirationTime:K,sortIndex:-1},le>j?(te.sortIndex=le,e(v,te),t(p)===null&&te===t(v)&&($?(Z(A),A=-1):$=!0,Be(ne,le-j))):(te.sortIndex=K,e(p,te),z||P||(z=!0,Vt(Ie))),te},r.unstable_shouldYield=V,r.unstable_wrapCallback=function(te){var me=S;return function(){var le=S;S=me;try{return te.apply(this,arguments)}finally{S=le}}}})(Sd)),Sd}var Ag;function TE(){return Ag||(Ag=1,Id.exports=EE()),Id.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xg;function IE(){if(xg)return tn;xg=1;var r=mf(),e=TE();function t(n){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)s+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,o={};function l(n,s){h(n,s),h(n+"Capture",s)}function h(n,s){for(o[n]=s,n=0;n<s.length;n++)i.add(s[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,v=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,E={},T={};function S(n){return p.call(T,n)?!0:p.call(E,n)?!1:v.test(n)?T[n]=!0:(E[n]=!0,!1)}function P(n,s,a,c){if(a!==null&&a.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function z(n,s,a,c){if(s===null||typeof s>"u"||P(n,s,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function $(n,s,a,c,d,g,w){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=s,this.sanitizeURL=g,this.removeEmptyString=w}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){O[n]=new $(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var s=n[0];O[s]=new $(s,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){O[n]=new $(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){O[n]=new $(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){O[n]=new $(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){O[n]=new $(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){O[n]=new $(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){O[n]=new $(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){O[n]=new $(n,5,!1,n.toLowerCase(),null,!1,!1)});var Z=/[\-:]([a-z])/g;function ie(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var s=n.replace(Z,ie);O[s]=new $(s,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var s=n.replace(Z,ie);O[s]=new $(s,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var s=n.replace(Z,ie);O[s]=new $(s,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){O[n]=new $(n,1,!1,n.toLowerCase(),null,!1,!1)}),O.xlinkHref=new $("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){O[n]=new $(n,1,!1,n.toLowerCase(),null,!0,!0)});function re(n,s,a,c){var d=O.hasOwnProperty(s)?O[s]:null;(d!==null?d.type!==0:c||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(z(s,a,d,c)&&(a=null),c||d===null?S(s)&&(a===null?n.removeAttribute(s):n.setAttribute(s,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(s=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(s):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,s,a):n.setAttribute(s,a))))}var ne=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ie=Symbol.for("react.element"),Se=Symbol.for("react.portal"),N=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),R=Symbol.for("react.profiler"),b=Symbol.for("react.provider"),V=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),rt=Symbol.for("react.suspense_list"),Ot=Symbol.for("react.memo"),Vt=Symbol.for("react.lazy"),Be=Symbol.for("react.offscreen"),te=Symbol.iterator;function me(n){return n===null||typeof n!="object"?null:(n=te&&n[te]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,j;function K(n){if(j===void 0)try{throw Error()}catch(a){var s=a.stack.trim().match(/\n( *(at )?)/);j=s&&s[1]||""}return`
`+j+n}var fe=!1;function Ce(n,s){if(!n||fe)return"";fe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(B){var c=B}Reflect.construct(n,[],s)}else{try{s.call()}catch(B){c=B}n.call(s.prototype)}else{try{throw Error()}catch(B){c=B}n()}}catch(B){if(B&&c&&typeof B.stack=="string"){for(var d=B.stack.split(`
`),g=c.stack.split(`
`),w=d.length-1,C=g.length-1;1<=w&&0<=C&&d[w]!==g[C];)C--;for(;1<=w&&0<=C;w--,C--)if(d[w]!==g[C]){if(w!==1||C!==1)do if(w--,C--,0>C||d[w]!==g[C]){var k=`
`+d[w].replace(" at new "," at ");return n.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",n.displayName)),k}while(1<=w&&0<=C);break}}}finally{fe=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?K(n):""}function xe(n){switch(n.tag){case 5:return K(n.type);case 16:return K("Lazy");case 13:return K("Suspense");case 19:return K("SuspenseList");case 0:case 2:case 15:return n=Ce(n.type,!1),n;case 11:return n=Ce(n.type.render,!1),n;case 1:return n=Ce(n.type,!0),n;default:return""}}function De(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case N:return"Fragment";case Se:return"Portal";case R:return"Profiler";case A:return"StrictMode";case x:return"Suspense";case rt:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case V:return(n.displayName||"Context")+".Consumer";case b:return(n._context.displayName||"Context")+".Provider";case L:var s=n.render;return n=n.displayName,n||(n=s.displayName||s.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ot:return s=n.displayName||null,s!==null?s:De(n.type)||"Memo";case Vt:s=n._payload,n=n._init;try{return De(n(s))}catch{}}return null}function Me(n){var s=n.type;switch(n.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=s.render,n=n.displayName||n.name||"",s.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return De(s);case 8:return s===A?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Fe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function qe(n){var s=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Et(n){var s=qe(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,s),c=""+n[s];if(!n.hasOwnProperty(s)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,g=a.set;return Object.defineProperty(n,s,{configurable:!0,get:function(){return d.call(this)},set:function(w){c=""+w,g.call(this,w)}}),Object.defineProperty(n,s,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){n._valueTracker=null,delete n[s]}}}}function hr(n){n._valueTracker||(n._valueTracker=Et(n))}function Ss(n){if(!n)return!1;var s=n._valueTracker;if(!s)return!0;var a=s.getValue(),c="";return n&&(c=qe(n)?n.checked?"true":"false":n.value),n=c,n!==a?(s.setValue(n),!0):!1}function Fr(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Vi(n,s){var a=s.checked;return le({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Cs(n,s){var a=s.defaultValue==null?"":s.defaultValue,c=s.checked!=null?s.checked:s.defaultChecked;a=Fe(s.value!=null?s.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function Go(n,s){s=s.checked,s!=null&&re(n,"checked",s,!1)}function Ko(n,s){Go(n,s);var a=Fe(s.value),c=s.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}s.hasOwnProperty("value")?As(n,s.type,a):s.hasOwnProperty("defaultValue")&&As(n,s.type,Fe(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(n.defaultChecked=!!s.defaultChecked)}function Cl(n,s,a){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var c=s.type;if(!(c!=="submit"&&c!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+n._wrapperState.initialValue,a||s===n.value||(n.value=s),n.defaultValue=s}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function As(n,s,a){(s!=="number"||Fr(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var dr=Array.isArray;function fr(n,s,a,c){if(n=n.options,s){s={};for(var d=0;d<a.length;d++)s["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=s.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Fe(a),s=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}s!==null||n[d].disabled||(s=n[d])}s!==null&&(s.selected=!0)}}function Qo(n,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},s,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function xs(n,s){var a=s.value;if(a==null){if(a=s.children,s=s.defaultValue,a!=null){if(s!=null)throw Error(t(92));if(dr(a)){if(1<a.length)throw Error(t(93));a=a[0]}s=a}s==null&&(s=""),a=s}n._wrapperState={initialValue:Fe(a)}}function Rs(n,s){var a=Fe(s.value),c=Fe(s.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),s.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Yo(n){var s=n.textContent;s===n._wrapperState.initialValue&&s!==""&&s!==null&&(n.value=s)}function ft(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pt(n,s){return n==null||n==="http://www.w3.org/1999/xhtml"?ft(s):n==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var pr,Xo=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(s,a,c,d)})}:n})(function(n,s){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=s;else{for(pr=pr||document.createElement("div"),pr.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=pr.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;s.firstChild;)n.appendChild(s.firstChild)}});function Ur(n,s){if(s){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=s;return}}n.textContent=s}var ji={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Li=["Webkit","ms","Moz","O"];Object.keys(ji).forEach(function(n){Li.forEach(function(s){s=s+n.charAt(0).toUpperCase()+n.substring(1),ji[s]=ji[n]})});function Jo(n,s,a){return s==null||typeof s=="boolean"||s===""?"":a||typeof s!="number"||s===0||ji.hasOwnProperty(n)&&ji[n]?(""+s).trim():s+"px"}function Zo(n,s){n=n.style;for(var a in s)if(s.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=Jo(a,s[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var ea=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ta(n,s){if(s){if(ea[n]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function na(n,s){if(n.indexOf("-")===-1)return typeof s.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mi=null;function ks(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ps=null,pn=null,Wn=null;function Ns(n){if(n=Aa(n)){if(typeof Ps!="function")throw Error(t(280));var s=n.stateNode;s&&(s=tu(s),Ps(n.stateNode,n.type,s))}}function Hn(n){pn?Wn?Wn.push(n):Wn=[n]:pn=n}function ra(){if(pn){var n=pn,s=Wn;if(Wn=pn=null,Ns(n),s)for(n=0;n<s.length;n++)Ns(s[n])}}function Fi(n,s){return n(s)}function ia(){}var mr=!1;function sa(n,s,a){if(mr)return n(s,a);mr=!0;try{return Fi(n,s,a)}finally{mr=!1,(pn!==null||Wn!==null)&&(ia(),ra())}}function it(n,s){var a=n.stateNode;if(a===null)return null;var c=tu(a);if(c===null)return null;a=c[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,s,typeof a));return a}var bs=!1;if(f)try{var An={};Object.defineProperty(An,"passive",{get:function(){bs=!0}}),window.addEventListener("test",An,An),window.removeEventListener("test",An,An)}catch{bs=!1}function Ui(n,s,a,c,d,g,w,C,k){var B=Array.prototype.slice.call(arguments,3);try{s.apply(a,B)}catch(Y){this.onError(Y)}}var zi=!1,Ds=null,xn=!1,oa=null,Kc={onError:function(n){zi=!0,Ds=n}};function Os(n,s,a,c,d,g,w,C,k){zi=!1,Ds=null,Ui.apply(Kc,arguments)}function Al(n,s,a,c,d,g,w,C,k){if(Os.apply(this,arguments),zi){if(zi){var B=Ds;zi=!1,Ds=null}else throw Error(t(198));xn||(xn=!0,oa=B)}}function Rn(n){var s=n,a=n;if(n.alternate)for(;s.return;)s=s.return;else{n=s;do s=n,(s.flags&4098)!==0&&(a=s.return),n=s.return;while(n)}return s.tag===3?a:null}function Bi(n){if(n.tag===13){var s=n.memoizedState;if(s===null&&(n=n.alternate,n!==null&&(s=n.memoizedState)),s!==null)return s.dehydrated}return null}function kn(n){if(Rn(n)!==n)throw Error(t(188))}function xl(n){var s=n.alternate;if(!s){if(s=Rn(n),s===null)throw Error(t(188));return s!==n?null:n}for(var a=n,c=s;;){var d=a.return;if(d===null)break;var g=d.alternate;if(g===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===g.child){for(g=d.child;g;){if(g===a)return kn(d),n;if(g===c)return kn(d),s;g=g.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=g;else{for(var w=!1,C=d.child;C;){if(C===a){w=!0,a=d,c=g;break}if(C===c){w=!0,c=d,a=g;break}C=C.sibling}if(!w){for(C=g.child;C;){if(C===a){w=!0,a=g,c=d;break}if(C===c){w=!0,c=g,a=d;break}C=C.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:s}function aa(n){return n=xl(n),n!==null?Vs(n):null}function Vs(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var s=Vs(n);if(s!==null)return s;n=n.sibling}return null}var js=e.unstable_scheduleCallback,la=e.unstable_cancelCallback,Rl=e.unstable_shouldYield,Qc=e.unstable_requestPaint,We=e.unstable_now,kl=e.unstable_getCurrentPriorityLevel,$i=e.unstable_ImmediatePriority,zr=e.unstable_UserBlockingPriority,mn=e.unstable_NormalPriority,ua=e.unstable_LowPriority,Pl=e.unstable_IdlePriority,qi=null,sn=null;function Nl(n){if(sn&&typeof sn.onCommitFiberRoot=="function")try{sn.onCommitFiberRoot(qi,n,void 0,(n.current.flags&128)===128)}catch{}}var qt=Math.clz32?Math.clz32:Dl,ca=Math.log,bl=Math.LN2;function Dl(n){return n>>>=0,n===0?32:31-(ca(n)/bl|0)|0}var Ls=64,Ms=4194304;function Br(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Wi(n,s){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,g=n.pingedLanes,w=a&268435455;if(w!==0){var C=w&~d;C!==0?c=Br(C):(g&=w,g!==0&&(c=Br(g)))}else w=a&~d,w!==0?c=Br(w):g!==0&&(c=Br(g));if(c===0)return 0;if(s!==0&&s!==c&&(s&d)===0&&(d=c&-c,g=s&-s,d>=g||d===16&&(g&4194240)!==0))return s;if((c&4)!==0&&(c|=a&16),s=n.entangledLanes,s!==0)for(n=n.entanglements,s&=c;0<s;)a=31-qt(s),d=1<<a,c|=n[a],s&=~d;return c}function Yc(n,s){switch(n){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function gr(n,s){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,g=n.pendingLanes;0<g;){var w=31-qt(g),C=1<<w,k=d[w];k===-1?((C&a)===0||(C&c)!==0)&&(d[w]=Yc(C,s)):k<=s&&(n.expiredLanes|=C),g&=~C}}function on(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Hi(){var n=Ls;return Ls<<=1,(Ls&4194240)===0&&(Ls=64),n}function $r(n){for(var s=[],a=0;31>a;a++)s.push(n);return s}function qr(n,s,a){n.pendingLanes|=s,s!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,s=31-qt(s),n[s]=a}function $e(n,s){var a=n.pendingLanes&~s;n.pendingLanes=s,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=s,n.mutableReadLanes&=s,n.entangledLanes&=s,s=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-qt(a),g=1<<d;s[d]=0,c[d]=-1,n[d]=-1,a&=~g}}function Wr(n,s){var a=n.entangledLanes|=s;for(n=n.entanglements;a;){var c=31-qt(a),d=1<<c;d&s|n[c]&s&&(n[c]|=s),a&=~d}}var be=0;function Hr(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ol,Fs,Vl,jl,Ll,ha=!1,Gn=[],xt=null,Pn=null,Nn=null,Gr=new Map,gn=new Map,Kn=[],Xc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ml(n,s){switch(n){case"focusin":case"focusout":xt=null;break;case"dragenter":case"dragleave":Pn=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":Gr.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":gn.delete(s.pointerId)}}function Kt(n,s,a,c,d,g){return n===null||n.nativeEvent!==g?(n={blockedOn:s,domEventName:a,eventSystemFlags:c,nativeEvent:g,targetContainers:[d]},s!==null&&(s=Aa(s),s!==null&&Fs(s)),n):(n.eventSystemFlags|=c,s=n.targetContainers,d!==null&&s.indexOf(d)===-1&&s.push(d),n)}function Jc(n,s,a,c,d){switch(s){case"focusin":return xt=Kt(xt,n,s,a,c,d),!0;case"dragenter":return Pn=Kt(Pn,n,s,a,c,d),!0;case"mouseover":return Nn=Kt(Nn,n,s,a,c,d),!0;case"pointerover":var g=d.pointerId;return Gr.set(g,Kt(Gr.get(g)||null,n,s,a,c,d)),!0;case"gotpointercapture":return g=d.pointerId,gn.set(g,Kt(gn.get(g)||null,n,s,a,c,d)),!0}return!1}function Fl(n){var s=Xi(n.target);if(s!==null){var a=Rn(s);if(a!==null){if(s=a.tag,s===13){if(s=Bi(a),s!==null){n.blockedOn=s,Ll(n.priority,function(){Vl(a)});return}}else if(s===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yr(n){if(n.blockedOn!==null)return!1;for(var s=n.targetContainers;0<s.length;){var a=Us(n.domEventName,n.eventSystemFlags,s[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Mi=c,a.target.dispatchEvent(c),Mi=null}else return s=Aa(a),s!==null&&Fs(s),n.blockedOn=a,!1;s.shift()}return!0}function Gi(n,s,a){yr(n)&&a.delete(s)}function Ul(){ha=!1,xt!==null&&yr(xt)&&(xt=null),Pn!==null&&yr(Pn)&&(Pn=null),Nn!==null&&yr(Nn)&&(Nn=null),Gr.forEach(Gi),gn.forEach(Gi)}function bn(n,s){n.blockedOn===s&&(n.blockedOn=null,ha||(ha=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Ul)))}function Dn(n){function s(d){return bn(d,n)}if(0<Gn.length){bn(Gn[0],n);for(var a=1;a<Gn.length;a++){var c=Gn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(xt!==null&&bn(xt,n),Pn!==null&&bn(Pn,n),Nn!==null&&bn(Nn,n),Gr.forEach(s),gn.forEach(s),a=0;a<Kn.length;a++)c=Kn[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<Kn.length&&(a=Kn[0],a.blockedOn===null);)Fl(a),a.blockedOn===null&&Kn.shift()}var vr=ne.ReactCurrentBatchConfig,Kr=!0;function Xe(n,s,a,c){var d=be,g=vr.transition;vr.transition=null;try{be=1,da(n,s,a,c)}finally{be=d,vr.transition=g}}function Zc(n,s,a,c){var d=be,g=vr.transition;vr.transition=null;try{be=4,da(n,s,a,c)}finally{be=d,vr.transition=g}}function da(n,s,a,c){if(Kr){var d=Us(n,s,a,c);if(d===null)ch(n,s,c,Ki,a),Ml(n,c);else if(Jc(d,n,s,a,c))c.stopPropagation();else if(Ml(n,c),s&4&&-1<Xc.indexOf(n)){for(;d!==null;){var g=Aa(d);if(g!==null&&Ol(g),g=Us(n,s,a,c),g===null&&ch(n,s,c,Ki,a),g===d)break;d=g}d!==null&&c.stopPropagation()}else ch(n,s,c,null,a)}}var Ki=null;function Us(n,s,a,c){if(Ki=null,n=ks(c),n=Xi(n),n!==null)if(s=Rn(n),s===null)n=null;else if(a=s.tag,a===13){if(n=Bi(s),n!==null)return n;n=null}else if(a===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;n=null}else s!==n&&(n=null);return Ki=n,null}function fa(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kl()){case $i:return 1;case zr:return 4;case mn:case ua:return 16;case Pl:return 536870912;default:return 16}default:return 16}}var an=null,zs=null,Qt=null;function pa(){if(Qt)return Qt;var n,s=zs,a=s.length,c,d="value"in an?an.value:an.textContent,g=d.length;for(n=0;n<a&&s[n]===d[n];n++);var w=a-n;for(c=1;c<=w&&s[a-c]===d[g-c];c++);return Qt=d.slice(n,1<c?1-c:void 0)}function Bs(n){var s=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&s===13&&(n=13)):n=s,n===10&&(n=13),32<=n||n===13?n:0}function Qn(){return!0}function ma(){return!1}function Rt(n){function s(a,c,d,g,w){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=g,this.target=w,this.currentTarget=null;for(var C in n)n.hasOwnProperty(C)&&(a=n[C],this[C]=a?a(g):g[C]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?Qn:ma,this.isPropagationStopped=ma,this}return le(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Qn)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Qn)},persist:function(){},isPersistent:Qn}),s}var On={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$s=Rt(On),Yn=le({},On,{view:0,detail:0}),eh=Rt(Yn),qs,_r,Qr,Qi=le({},Yn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xn,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Qr&&(Qr&&n.type==="mousemove"?(qs=n.screenX-Qr.screenX,_r=n.screenY-Qr.screenY):_r=qs=0,Qr=n),qs)},movementY:function(n){return"movementY"in n?n.movementY:_r}}),Ws=Rt(Qi),ga=le({},Qi,{dataTransfer:0}),zl=Rt(ga),Hs=le({},Yn,{relatedTarget:0}),Gs=Rt(Hs),Bl=le({},On,{animationName:0,elapsedTime:0,pseudoElement:0}),wr=Rt(Bl),$l=le({},On,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),ql=Rt($l),Wl=le({},On,{data:0}),ya=Rt(Wl),Ks={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wt={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hl={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gl(n){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(n):(n=Hl[n])?!!s[n]:!1}function Xn(){return Gl}var u=le({},Yn,{key:function(n){if(n.key){var s=Ks[n.key]||n.key;if(s!=="Unidentified")return s}return n.type==="keypress"?(n=Bs(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Wt[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xn,charCode:function(n){return n.type==="keypress"?Bs(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Bs(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),m=Rt(u),_=le({},Qi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),I=Rt(_),M=le({},Yn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xn}),q=Rt(M),ee=le({},On,{propertyName:0,elapsedTime:0,pseudoElement:0}),ze=Rt(ee),mt=le({},Qi,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Oe=Rt(mt),Tt=[9,13,27,32],at=f&&"CompositionEvent"in window,yn=null;f&&"documentMode"in document&&(yn=document.documentMode);var ln=f&&"TextEvent"in window&&!yn,Yi=f&&(!at||yn&&8<yn&&11>=yn),Qs=" ",mp=!1;function gp(n,s){switch(n){case"keyup":return Tt.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ys=!1;function fw(n,s){switch(n){case"compositionend":return yp(s);case"keypress":return s.which!==32?null:(mp=!0,Qs);case"textInput":return n=s.data,n===Qs&&mp?null:n;default:return null}}function pw(n,s){if(Ys)return n==="compositionend"||!at&&gp(n,s)?(n=pa(),Qt=zs=an=null,Ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return Yi&&s.locale!=="ko"?null:s.data;default:return null}}var mw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vp(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s==="input"?!!mw[n.type]:s==="textarea"}function _p(n,s,a,c){Hn(c),s=Jl(s,"onChange"),0<s.length&&(a=new $s("onChange","change",null,a,c),n.push({event:a,listeners:s}))}var va=null,_a=null;function gw(n){Lp(n,0)}function Kl(n){var s=to(n);if(Ss(s))return n}function yw(n,s){if(n==="change")return s}var wp=!1;if(f){var th;if(f){var nh="oninput"in document;if(!nh){var Ep=document.createElement("div");Ep.setAttribute("oninput","return;"),nh=typeof Ep.oninput=="function"}th=nh}else th=!1;wp=th&&(!document.documentMode||9<document.documentMode)}function Tp(){va&&(va.detachEvent("onpropertychange",Ip),_a=va=null)}function Ip(n){if(n.propertyName==="value"&&Kl(_a)){var s=[];_p(s,_a,n,ks(n)),sa(gw,s)}}function vw(n,s,a){n==="focusin"?(Tp(),va=s,_a=a,va.attachEvent("onpropertychange",Ip)):n==="focusout"&&Tp()}function _w(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Kl(_a)}function ww(n,s){if(n==="click")return Kl(s)}function Ew(n,s){if(n==="input"||n==="change")return Kl(s)}function Tw(n,s){return n===s&&(n!==0||1/n===1/s)||n!==n&&s!==s}var Vn=typeof Object.is=="function"?Object.is:Tw;function wa(n,s){if(Vn(n,s))return!0;if(typeof n!="object"||n===null||typeof s!="object"||s===null)return!1;var a=Object.keys(n),c=Object.keys(s);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!p.call(s,d)||!Vn(n[d],s[d]))return!1}return!0}function Sp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Cp(n,s){var a=Sp(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=s&&c>=s)return{node:a,offset:s-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Sp(a)}}function Ap(n,s){return n&&s?n===s?!0:n&&n.nodeType===3?!1:s&&s.nodeType===3?Ap(n,s.parentNode):"contains"in n?n.contains(s):n.compareDocumentPosition?!!(n.compareDocumentPosition(s)&16):!1:!1}function xp(){for(var n=window,s=Fr();s instanceof n.HTMLIFrameElement;){try{var a=typeof s.contentWindow.location.href=="string"}catch{a=!1}if(a)n=s.contentWindow;else break;s=Fr(n.document)}return s}function rh(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s&&(s==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||s==="textarea"||n.contentEditable==="true")}function Iw(n){var s=xp(),a=n.focusedElem,c=n.selectionRange;if(s!==a&&a&&a.ownerDocument&&Ap(a.ownerDocument.documentElement,a)){if(c!==null&&rh(a)){if(s=c.start,n=c.end,n===void 0&&(n=s),"selectionStart"in a)a.selectionStart=s,a.selectionEnd=Math.min(n,a.value.length);else if(n=(s=a.ownerDocument||document)&&s.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,g=Math.min(c.start,d);c=c.end===void 0?g:Math.min(c.end,d),!n.extend&&g>c&&(d=c,c=g,g=d),d=Cp(a,g);var w=Cp(a,c);d&&w&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(s=s.createRange(),s.setStart(d.node,d.offset),n.removeAllRanges(),g>c?(n.addRange(s),n.extend(w.node,w.offset)):(s.setEnd(w.node,w.offset),n.addRange(s)))}}for(s=[],n=a;n=n.parentNode;)n.nodeType===1&&s.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<s.length;a++)n=s[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Sw=f&&"documentMode"in document&&11>=document.documentMode,Xs=null,ih=null,Ea=null,sh=!1;function Rp(n,s,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;sh||Xs==null||Xs!==Fr(c)||(c=Xs,"selectionStart"in c&&rh(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ea&&wa(Ea,c)||(Ea=c,c=Jl(ih,"onSelect"),0<c.length&&(s=new $s("onSelect","select",null,s,a),n.push({event:s,listeners:c}),s.target=Xs)))}function Ql(n,s){var a={};return a[n.toLowerCase()]=s.toLowerCase(),a["Webkit"+n]="webkit"+s,a["Moz"+n]="moz"+s,a}var Js={animationend:Ql("Animation","AnimationEnd"),animationiteration:Ql("Animation","AnimationIteration"),animationstart:Ql("Animation","AnimationStart"),transitionend:Ql("Transition","TransitionEnd")},oh={},kp={};f&&(kp=document.createElement("div").style,"AnimationEvent"in window||(delete Js.animationend.animation,delete Js.animationiteration.animation,delete Js.animationstart.animation),"TransitionEvent"in window||delete Js.transitionend.transition);function Yl(n){if(oh[n])return oh[n];if(!Js[n])return n;var s=Js[n],a;for(a in s)if(s.hasOwnProperty(a)&&a in kp)return oh[n]=s[a];return n}var Pp=Yl("animationend"),Np=Yl("animationiteration"),bp=Yl("animationstart"),Dp=Yl("transitionend"),Op=new Map,Vp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(n,s){Op.set(n,s),l(s,[n])}for(var ah=0;ah<Vp.length;ah++){var lh=Vp[ah],Cw=lh.toLowerCase(),Aw=lh[0].toUpperCase()+lh.slice(1);Yr(Cw,"on"+Aw)}Yr(Pp,"onAnimationEnd"),Yr(Np,"onAnimationIteration"),Yr(bp,"onAnimationStart"),Yr("dblclick","onDoubleClick"),Yr("focusin","onFocus"),Yr("focusout","onBlur"),Yr(Dp,"onTransitionEnd"),h("onMouseEnter",["mouseout","mouseover"]),h("onMouseLeave",["mouseout","mouseover"]),h("onPointerEnter",["pointerout","pointerover"]),h("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xw=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function jp(n,s,a){var c=n.type||"unknown-event";n.currentTarget=a,Al(c,s,void 0,n),n.currentTarget=null}function Lp(n,s){s=(s&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var g=void 0;if(s)for(var w=c.length-1;0<=w;w--){var C=c[w],k=C.instance,B=C.currentTarget;if(C=C.listener,k!==g&&d.isPropagationStopped())break e;jp(d,C,B),g=k}else for(w=0;w<c.length;w++){if(C=c[w],k=C.instance,B=C.currentTarget,C=C.listener,k!==g&&d.isPropagationStopped())break e;jp(d,C,B),g=k}}}if(xn)throw n=oa,xn=!1,oa=null,n}function Ke(n,s){var a=s[gh];a===void 0&&(a=s[gh]=new Set);var c=n+"__bubble";a.has(c)||(Mp(s,n,2,!1),a.add(c))}function uh(n,s,a){var c=0;s&&(c|=4),Mp(a,n,c,s)}var Xl="_reactListening"+Math.random().toString(36).slice(2);function Ia(n){if(!n[Xl]){n[Xl]=!0,i.forEach(function(a){a!=="selectionchange"&&(xw.has(a)||uh(a,!1,n),uh(a,!0,n))});var s=n.nodeType===9?n:n.ownerDocument;s===null||s[Xl]||(s[Xl]=!0,uh("selectionchange",!1,s))}}function Mp(n,s,a,c){switch(fa(s)){case 1:var d=Xe;break;case 4:d=Zc;break;default:d=da}a=d.bind(null,s,a,n),d=void 0,!bs||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(s,a,{capture:!0,passive:d}):n.addEventListener(s,a,!0):d!==void 0?n.addEventListener(s,a,{passive:d}):n.addEventListener(s,a,!1)}function ch(n,s,a,c,d){var g=c;if((s&1)===0&&(s&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var C=c.stateNode.containerInfo;if(C===d||C.nodeType===8&&C.parentNode===d)break;if(w===4)for(w=c.return;w!==null;){var k=w.tag;if((k===3||k===4)&&(k=w.stateNode.containerInfo,k===d||k.nodeType===8&&k.parentNode===d))return;w=w.return}for(;C!==null;){if(w=Xi(C),w===null)return;if(k=w.tag,k===5||k===6){c=g=w;continue e}C=C.parentNode}}c=c.return}sa(function(){var B=g,Y=ks(a),X=[];e:{var Q=Op.get(n);if(Q!==void 0){var oe=$s,ce=n;switch(n){case"keypress":if(Bs(a)===0)break e;case"keydown":case"keyup":oe=m;break;case"focusin":ce="focus",oe=Gs;break;case"focusout":ce="blur",oe=Gs;break;case"beforeblur":case"afterblur":oe=Gs;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":oe=Ws;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":oe=zl;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":oe=q;break;case Pp:case Np:case bp:oe=wr;break;case Dp:oe=ze;break;case"scroll":oe=eh;break;case"wheel":oe=Oe;break;case"copy":case"cut":case"paste":oe=ql;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":oe=I}var he=(s&4)!==0,st=!he&&n==="scroll",F=he?Q!==null?Q+"Capture":null:Q;he=[];for(var D=B,U;D!==null;){U=D;var J=U.stateNode;if(U.tag===5&&J!==null&&(U=J,F!==null&&(J=it(D,F),J!=null&&he.push(Sa(D,J,U)))),st)break;D=D.return}0<he.length&&(Q=new oe(Q,ce,null,a,Y),X.push({event:Q,listeners:he}))}}if((s&7)===0){e:{if(Q=n==="mouseover"||n==="pointerover",oe=n==="mouseout"||n==="pointerout",Q&&a!==Mi&&(ce=a.relatedTarget||a.fromElement)&&(Xi(ce)||ce[Er]))break e;if((oe||Q)&&(Q=Y.window===Y?Y:(Q=Y.ownerDocument)?Q.defaultView||Q.parentWindow:window,oe?(ce=a.relatedTarget||a.toElement,oe=B,ce=ce?Xi(ce):null,ce!==null&&(st=Rn(ce),ce!==st||ce.tag!==5&&ce.tag!==6)&&(ce=null)):(oe=null,ce=B),oe!==ce)){if(he=Ws,J="onMouseLeave",F="onMouseEnter",D="mouse",(n==="pointerout"||n==="pointerover")&&(he=I,J="onPointerLeave",F="onPointerEnter",D="pointer"),st=oe==null?Q:to(oe),U=ce==null?Q:to(ce),Q=new he(J,D+"leave",oe,a,Y),Q.target=st,Q.relatedTarget=U,J=null,Xi(Y)===B&&(he=new he(F,D+"enter",ce,a,Y),he.target=U,he.relatedTarget=st,J=he),st=J,oe&&ce)t:{for(he=oe,F=ce,D=0,U=he;U;U=Zs(U))D++;for(U=0,J=F;J;J=Zs(J))U++;for(;0<D-U;)he=Zs(he),D--;for(;0<U-D;)F=Zs(F),U--;for(;D--;){if(he===F||F!==null&&he===F.alternate)break t;he=Zs(he),F=Zs(F)}he=null}else he=null;oe!==null&&Fp(X,Q,oe,he,!1),ce!==null&&st!==null&&Fp(X,st,ce,he,!0)}}e:{if(Q=B?to(B):window,oe=Q.nodeName&&Q.nodeName.toLowerCase(),oe==="select"||oe==="input"&&Q.type==="file")var de=yw;else if(vp(Q))if(wp)de=Ew;else{de=_w;var ge=vw}else(oe=Q.nodeName)&&oe.toLowerCase()==="input"&&(Q.type==="checkbox"||Q.type==="radio")&&(de=ww);if(de&&(de=de(n,B))){_p(X,de,a,Y);break e}ge&&ge(n,Q,B),n==="focusout"&&(ge=Q._wrapperState)&&ge.controlled&&Q.type==="number"&&As(Q,"number",Q.value)}switch(ge=B?to(B):window,n){case"focusin":(vp(ge)||ge.contentEditable==="true")&&(Xs=ge,ih=B,Ea=null);break;case"focusout":Ea=ih=Xs=null;break;case"mousedown":sh=!0;break;case"contextmenu":case"mouseup":case"dragend":sh=!1,Rp(X,a,Y);break;case"selectionchange":if(Sw)break;case"keydown":case"keyup":Rp(X,a,Y)}var ye;if(at)e:{switch(n){case"compositionstart":var we="onCompositionStart";break e;case"compositionend":we="onCompositionEnd";break e;case"compositionupdate":we="onCompositionUpdate";break e}we=void 0}else Ys?gp(n,a)&&(we="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(we="onCompositionStart");we&&(Yi&&a.locale!=="ko"&&(Ys||we!=="onCompositionStart"?we==="onCompositionEnd"&&Ys&&(ye=pa()):(an=Y,zs="value"in an?an.value:an.textContent,Ys=!0)),ge=Jl(B,we),0<ge.length&&(we=new ya(we,n,null,a,Y),X.push({event:we,listeners:ge}),ye?we.data=ye:(ye=yp(a),ye!==null&&(we.data=ye)))),(ye=ln?fw(n,a):pw(n,a))&&(B=Jl(B,"onBeforeInput"),0<B.length&&(Y=new ya("onBeforeInput","beforeinput",null,a,Y),X.push({event:Y,listeners:B}),Y.data=ye))}Lp(X,s)})}function Sa(n,s,a){return{instance:n,listener:s,currentTarget:a}}function Jl(n,s){for(var a=s+"Capture",c=[];n!==null;){var d=n,g=d.stateNode;d.tag===5&&g!==null&&(d=g,g=it(n,a),g!=null&&c.unshift(Sa(n,g,d)),g=it(n,s),g!=null&&c.push(Sa(n,g,d))),n=n.return}return c}function Zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Fp(n,s,a,c,d){for(var g=s._reactName,w=[];a!==null&&a!==c;){var C=a,k=C.alternate,B=C.stateNode;if(k!==null&&k===c)break;C.tag===5&&B!==null&&(C=B,d?(k=it(a,g),k!=null&&w.unshift(Sa(a,k,C))):d||(k=it(a,g),k!=null&&w.push(Sa(a,k,C)))),a=a.return}w.length!==0&&n.push({event:s,listeners:w})}var Rw=/\r\n?/g,kw=/\u0000|\uFFFD/g;function Up(n){return(typeof n=="string"?n:""+n).replace(Rw,`
`).replace(kw,"")}function Zl(n,s,a){if(s=Up(s),Up(n)!==s&&a)throw Error(t(425))}function eu(){}var hh=null,dh=null;function fh(n,s){return n==="textarea"||n==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var ph=typeof setTimeout=="function"?setTimeout:void 0,Pw=typeof clearTimeout=="function"?clearTimeout:void 0,zp=typeof Promise=="function"?Promise:void 0,Nw=typeof queueMicrotask=="function"?queueMicrotask:typeof zp<"u"?function(n){return zp.resolve(null).then(n).catch(bw)}:ph;function bw(n){setTimeout(function(){throw n})}function mh(n,s){var a=s,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),Dn(s);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);Dn(s)}function Xr(n){for(;n!=null;n=n.nextSibling){var s=n.nodeType;if(s===1||s===3)break;if(s===8){if(s=n.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return n}function Bp(n){n=n.previousSibling;for(var s=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(s===0)return n;s--}else a==="/$"&&s++}n=n.previousSibling}return null}var eo=Math.random().toString(36).slice(2),Jn="__reactFiber$"+eo,Ca="__reactProps$"+eo,Er="__reactContainer$"+eo,gh="__reactEvents$"+eo,Dw="__reactListeners$"+eo,Ow="__reactHandles$"+eo;function Xi(n){var s=n[Jn];if(s)return s;for(var a=n.parentNode;a;){if(s=a[Er]||a[Jn]){if(a=s.alternate,s.child!==null||a!==null&&a.child!==null)for(n=Bp(n);n!==null;){if(a=n[Jn])return a;n=Bp(n)}return s}n=a,a=n.parentNode}return null}function Aa(n){return n=n[Jn]||n[Er],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function to(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function tu(n){return n[Ca]||null}var yh=[],no=-1;function Jr(n){return{current:n}}function Qe(n){0>no||(n.current=yh[no],yh[no]=null,no--)}function He(n,s){no++,yh[no]=n.current,n.current=s}var Zr={},jt=Jr(Zr),Yt=Jr(!1),Ji=Zr;function ro(n,s){var a=n.type.contextTypes;if(!a)return Zr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===s)return c.__reactInternalMemoizedMaskedChildContext;var d={},g;for(g in a)d[g]=s[g];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=s,n.__reactInternalMemoizedMaskedChildContext=d),d}function Xt(n){return n=n.childContextTypes,n!=null}function nu(){Qe(Yt),Qe(jt)}function $p(n,s,a){if(jt.current!==Zr)throw Error(t(168));He(jt,s),He(Yt,a)}function qp(n,s,a){var c=n.stateNode;if(s=s.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in s))throw Error(t(108,Me(n)||"Unknown",d));return le({},a,c)}function ru(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Zr,Ji=jt.current,He(jt,n),He(Yt,Yt.current),!0}function Wp(n,s,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=qp(n,s,Ji),c.__reactInternalMemoizedMergedChildContext=n,Qe(Yt),Qe(jt),He(jt,n)):Qe(Yt),He(Yt,a)}var Tr=null,iu=!1,vh=!1;function Hp(n){Tr===null?Tr=[n]:Tr.push(n)}function Vw(n){iu=!0,Hp(n)}function ei(){if(!vh&&Tr!==null){vh=!0;var n=0,s=be;try{var a=Tr;for(be=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Tr=null,iu=!1}catch(d){throw Tr!==null&&(Tr=Tr.slice(n+1)),js($i,ei),d}finally{be=s,vh=!1}}return null}var io=[],so=0,su=null,ou=0,vn=[],_n=0,Zi=null,Ir=1,Sr="";function es(n,s){io[so++]=ou,io[so++]=su,su=n,ou=s}function Gp(n,s,a){vn[_n++]=Ir,vn[_n++]=Sr,vn[_n++]=Zi,Zi=n;var c=Ir;n=Sr;var d=32-qt(c)-1;c&=~(1<<d),a+=1;var g=32-qt(s)+d;if(30<g){var w=d-d%5;g=(c&(1<<w)-1).toString(32),c>>=w,d-=w,Ir=1<<32-qt(s)+d|a<<d|c,Sr=g+n}else Ir=1<<g|a<<d|c,Sr=n}function _h(n){n.return!==null&&(es(n,1),Gp(n,1,0))}function wh(n){for(;n===su;)su=io[--so],io[so]=null,ou=io[--so],io[so]=null;for(;n===Zi;)Zi=vn[--_n],vn[_n]=null,Sr=vn[--_n],vn[_n]=null,Ir=vn[--_n],vn[_n]=null}var un=null,cn=null,Je=!1,jn=null;function Kp(n,s){var a=In(5,null,null,0);a.elementType="DELETED",a.stateNode=s,a.return=n,s=n.deletions,s===null?(n.deletions=[a],n.flags|=16):s.push(a)}function Qp(n,s){switch(n.tag){case 5:var a=n.type;return s=s.nodeType!==1||a.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(n.stateNode=s,un=n,cn=Xr(s.firstChild),!0):!1;case 6:return s=n.pendingProps===""||s.nodeType!==3?null:s,s!==null?(n.stateNode=s,un=n,cn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(a=Zi!==null?{id:Ir,overflow:Sr}:null,n.memoizedState={dehydrated:s,treeContext:a,retryLane:1073741824},a=In(18,null,null,0),a.stateNode=s,a.return=n,n.child=a,un=n,cn=null,!0):!1;default:return!1}}function Eh(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Th(n){if(Je){var s=cn;if(s){var a=s;if(!Qp(n,s)){if(Eh(n))throw Error(t(418));s=Xr(a.nextSibling);var c=un;s&&Qp(n,s)?Kp(c,a):(n.flags=n.flags&-4097|2,Je=!1,un=n)}}else{if(Eh(n))throw Error(t(418));n.flags=n.flags&-4097|2,Je=!1,un=n}}}function Yp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;un=n}function au(n){if(n!==un)return!1;if(!Je)return Yp(n),Je=!0,!1;var s;if((s=n.tag!==3)&&!(s=n.tag!==5)&&(s=n.type,s=s!=="head"&&s!=="body"&&!fh(n.type,n.memoizedProps)),s&&(s=cn)){if(Eh(n))throw Xp(),Error(t(418));for(;s;)Kp(n,s),s=Xr(s.nextSibling)}if(Yp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,s=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(s===0){cn=Xr(n.nextSibling);break e}s--}else a!=="$"&&a!=="$!"&&a!=="$?"||s++}n=n.nextSibling}cn=null}}else cn=un?Xr(n.stateNode.nextSibling):null;return!0}function Xp(){for(var n=cn;n;)n=Xr(n.nextSibling)}function oo(){cn=un=null,Je=!1}function Ih(n){jn===null?jn=[n]:jn.push(n)}var jw=ne.ReactCurrentBatchConfig;function xa(n,s,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,g=""+n;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===g?s.ref:(s=function(w){var C=d.refs;w===null?delete C[g]:C[g]=w},s._stringRef=g,s)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function lu(n,s){throw n=Object.prototype.toString.call(s),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":n))}function Jp(n){var s=n._init;return s(n._payload)}function Zp(n){function s(F,D){if(n){var U=F.deletions;U===null?(F.deletions=[D],F.flags|=16):U.push(D)}}function a(F,D){if(!n)return null;for(;D!==null;)s(F,D),D=D.sibling;return null}function c(F,D){for(F=new Map;D!==null;)D.key!==null?F.set(D.key,D):F.set(D.index,D),D=D.sibling;return F}function d(F,D){return F=li(F,D),F.index=0,F.sibling=null,F}function g(F,D,U){return F.index=U,n?(U=F.alternate,U!==null?(U=U.index,U<D?(F.flags|=2,D):U):(F.flags|=2,D)):(F.flags|=1048576,D)}function w(F){return n&&F.alternate===null&&(F.flags|=2),F}function C(F,D,U,J){return D===null||D.tag!==6?(D=pd(U,F.mode,J),D.return=F,D):(D=d(D,U),D.return=F,D)}function k(F,D,U,J){var de=U.type;return de===N?Y(F,D,U.props.children,J,U.key):D!==null&&(D.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===Vt&&Jp(de)===D.type)?(J=d(D,U.props),J.ref=xa(F,D,U),J.return=F,J):(J=bu(U.type,U.key,U.props,null,F.mode,J),J.ref=xa(F,D,U),J.return=F,J)}function B(F,D,U,J){return D===null||D.tag!==4||D.stateNode.containerInfo!==U.containerInfo||D.stateNode.implementation!==U.implementation?(D=md(U,F.mode,J),D.return=F,D):(D=d(D,U.children||[]),D.return=F,D)}function Y(F,D,U,J,de){return D===null||D.tag!==7?(D=ls(U,F.mode,J,de),D.return=F,D):(D=d(D,U),D.return=F,D)}function X(F,D,U){if(typeof D=="string"&&D!==""||typeof D=="number")return D=pd(""+D,F.mode,U),D.return=F,D;if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Ie:return U=bu(D.type,D.key,D.props,null,F.mode,U),U.ref=xa(F,null,D),U.return=F,U;case Se:return D=md(D,F.mode,U),D.return=F,D;case Vt:var J=D._init;return X(F,J(D._payload),U)}if(dr(D)||me(D))return D=ls(D,F.mode,U,null),D.return=F,D;lu(F,D)}return null}function Q(F,D,U,J){var de=D!==null?D.key:null;if(typeof U=="string"&&U!==""||typeof U=="number")return de!==null?null:C(F,D,""+U,J);if(typeof U=="object"&&U!==null){switch(U.$$typeof){case Ie:return U.key===de?k(F,D,U,J):null;case Se:return U.key===de?B(F,D,U,J):null;case Vt:return de=U._init,Q(F,D,de(U._payload),J)}if(dr(U)||me(U))return de!==null?null:Y(F,D,U,J,null);lu(F,U)}return null}function oe(F,D,U,J,de){if(typeof J=="string"&&J!==""||typeof J=="number")return F=F.get(U)||null,C(D,F,""+J,de);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case Ie:return F=F.get(J.key===null?U:J.key)||null,k(D,F,J,de);case Se:return F=F.get(J.key===null?U:J.key)||null,B(D,F,J,de);case Vt:var ge=J._init;return oe(F,D,U,ge(J._payload),de)}if(dr(J)||me(J))return F=F.get(U)||null,Y(D,F,J,de,null);lu(D,J)}return null}function ce(F,D,U,J){for(var de=null,ge=null,ye=D,we=D=0,Ct=null;ye!==null&&we<U.length;we++){ye.index>we?(Ct=ye,ye=null):Ct=ye.sibling;var Le=Q(F,ye,U[we],J);if(Le===null){ye===null&&(ye=Ct);break}n&&ye&&Le.alternate===null&&s(F,ye),D=g(Le,D,we),ge===null?de=Le:ge.sibling=Le,ge=Le,ye=Ct}if(we===U.length)return a(F,ye),Je&&es(F,we),de;if(ye===null){for(;we<U.length;we++)ye=X(F,U[we],J),ye!==null&&(D=g(ye,D,we),ge===null?de=ye:ge.sibling=ye,ge=ye);return Je&&es(F,we),de}for(ye=c(F,ye);we<U.length;we++)Ct=oe(ye,F,we,U[we],J),Ct!==null&&(n&&Ct.alternate!==null&&ye.delete(Ct.key===null?we:Ct.key),D=g(Ct,D,we),ge===null?de=Ct:ge.sibling=Ct,ge=Ct);return n&&ye.forEach(function(ui){return s(F,ui)}),Je&&es(F,we),de}function he(F,D,U,J){var de=me(U);if(typeof de!="function")throw Error(t(150));if(U=de.call(U),U==null)throw Error(t(151));for(var ge=de=null,ye=D,we=D=0,Ct=null,Le=U.next();ye!==null&&!Le.done;we++,Le=U.next()){ye.index>we?(Ct=ye,ye=null):Ct=ye.sibling;var ui=Q(F,ye,Le.value,J);if(ui===null){ye===null&&(ye=Ct);break}n&&ye&&ui.alternate===null&&s(F,ye),D=g(ui,D,we),ge===null?de=ui:ge.sibling=ui,ge=ui,ye=Ct}if(Le.done)return a(F,ye),Je&&es(F,we),de;if(ye===null){for(;!Le.done;we++,Le=U.next())Le=X(F,Le.value,J),Le!==null&&(D=g(Le,D,we),ge===null?de=Le:ge.sibling=Le,ge=Le);return Je&&es(F,we),de}for(ye=c(F,ye);!Le.done;we++,Le=U.next())Le=oe(ye,F,we,Le.value,J),Le!==null&&(n&&Le.alternate!==null&&ye.delete(Le.key===null?we:Le.key),D=g(Le,D,we),ge===null?de=Le:ge.sibling=Le,ge=Le);return n&&ye.forEach(function(mE){return s(F,mE)}),Je&&es(F,we),de}function st(F,D,U,J){if(typeof U=="object"&&U!==null&&U.type===N&&U.key===null&&(U=U.props.children),typeof U=="object"&&U!==null){switch(U.$$typeof){case Ie:e:{for(var de=U.key,ge=D;ge!==null;){if(ge.key===de){if(de=U.type,de===N){if(ge.tag===7){a(F,ge.sibling),D=d(ge,U.props.children),D.return=F,F=D;break e}}else if(ge.elementType===de||typeof de=="object"&&de!==null&&de.$$typeof===Vt&&Jp(de)===ge.type){a(F,ge.sibling),D=d(ge,U.props),D.ref=xa(F,ge,U),D.return=F,F=D;break e}a(F,ge);break}else s(F,ge);ge=ge.sibling}U.type===N?(D=ls(U.props.children,F.mode,J,U.key),D.return=F,F=D):(J=bu(U.type,U.key,U.props,null,F.mode,J),J.ref=xa(F,D,U),J.return=F,F=J)}return w(F);case Se:e:{for(ge=U.key;D!==null;){if(D.key===ge)if(D.tag===4&&D.stateNode.containerInfo===U.containerInfo&&D.stateNode.implementation===U.implementation){a(F,D.sibling),D=d(D,U.children||[]),D.return=F,F=D;break e}else{a(F,D);break}else s(F,D);D=D.sibling}D=md(U,F.mode,J),D.return=F,F=D}return w(F);case Vt:return ge=U._init,st(F,D,ge(U._payload),J)}if(dr(U))return ce(F,D,U,J);if(me(U))return he(F,D,U,J);lu(F,U)}return typeof U=="string"&&U!==""||typeof U=="number"?(U=""+U,D!==null&&D.tag===6?(a(F,D.sibling),D=d(D,U),D.return=F,F=D):(a(F,D),D=pd(U,F.mode,J),D.return=F,F=D),w(F)):a(F,D)}return st}var ao=Zp(!0),em=Zp(!1),uu=Jr(null),cu=null,lo=null,Sh=null;function Ch(){Sh=lo=cu=null}function Ah(n){var s=uu.current;Qe(uu),n._currentValue=s}function xh(n,s,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&s)!==s?(n.childLanes|=s,c!==null&&(c.childLanes|=s)):c!==null&&(c.childLanes&s)!==s&&(c.childLanes|=s),n===a)break;n=n.return}}function uo(n,s){cu=n,Sh=lo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&s)!==0&&(Jt=!0),n.firstContext=null)}function wn(n){var s=n._currentValue;if(Sh!==n)if(n={context:n,memoizedValue:s,next:null},lo===null){if(cu===null)throw Error(t(308));lo=n,cu.dependencies={lanes:0,firstContext:n}}else lo=lo.next=n;return s}var ts=null;function Rh(n){ts===null?ts=[n]:ts.push(n)}function tm(n,s,a,c){var d=s.interleaved;return d===null?(a.next=a,Rh(s)):(a.next=d.next,d.next=a),s.interleaved=a,Cr(n,c)}function Cr(n,s){n.lanes|=s;var a=n.alternate;for(a!==null&&(a.lanes|=s),a=n,n=n.return;n!==null;)n.childLanes|=s,a=n.alternate,a!==null&&(a.childLanes|=s),a=n,n=n.return;return a.tag===3?a.stateNode:null}var ti=!1;function kh(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function nm(n,s){n=n.updateQueue,s.updateQueue===n&&(s.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ar(n,s){return{eventTime:n,lane:s,tag:0,payload:null,callback:null,next:null}}function ni(n,s,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(je&2)!==0){var d=c.pending;return d===null?s.next=s:(s.next=d.next,d.next=s),c.pending=s,Cr(n,a)}return d=c.interleaved,d===null?(s.next=s,Rh(c)):(s.next=d.next,d.next=s),c.interleaved=s,Cr(n,a)}function hu(n,s,a){if(s=s.updateQueue,s!==null&&(s=s.shared,(a&4194240)!==0)){var c=s.lanes;c&=n.pendingLanes,a|=c,s.lanes=a,Wr(n,a)}}function rm(n,s){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,g=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};g===null?d=g=w:g=g.next=w,a=a.next}while(a!==null);g===null?d=g=s:g=g.next=s}else d=g=s;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:g,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=s:n.next=s,a.lastBaseUpdate=s}function du(n,s,a,c){var d=n.updateQueue;ti=!1;var g=d.firstBaseUpdate,w=d.lastBaseUpdate,C=d.shared.pending;if(C!==null){d.shared.pending=null;var k=C,B=k.next;k.next=null,w===null?g=B:w.next=B,w=k;var Y=n.alternate;Y!==null&&(Y=Y.updateQueue,C=Y.lastBaseUpdate,C!==w&&(C===null?Y.firstBaseUpdate=B:C.next=B,Y.lastBaseUpdate=k))}if(g!==null){var X=d.baseState;w=0,Y=B=k=null,C=g;do{var Q=C.lane,oe=C.eventTime;if((c&Q)===Q){Y!==null&&(Y=Y.next={eventTime:oe,lane:0,tag:C.tag,payload:C.payload,callback:C.callback,next:null});e:{var ce=n,he=C;switch(Q=s,oe=a,he.tag){case 1:if(ce=he.payload,typeof ce=="function"){X=ce.call(oe,X,Q);break e}X=ce;break e;case 3:ce.flags=ce.flags&-65537|128;case 0:if(ce=he.payload,Q=typeof ce=="function"?ce.call(oe,X,Q):ce,Q==null)break e;X=le({},X,Q);break e;case 2:ti=!0}}C.callback!==null&&C.lane!==0&&(n.flags|=64,Q=d.effects,Q===null?d.effects=[C]:Q.push(C))}else oe={eventTime:oe,lane:Q,tag:C.tag,payload:C.payload,callback:C.callback,next:null},Y===null?(B=Y=oe,k=X):Y=Y.next=oe,w|=Q;if(C=C.next,C===null){if(C=d.shared.pending,C===null)break;Q=C,C=Q.next,Q.next=null,d.lastBaseUpdate=Q,d.shared.pending=null}}while(!0);if(Y===null&&(k=X),d.baseState=k,d.firstBaseUpdate=B,d.lastBaseUpdate=Y,s=d.shared.interleaved,s!==null){d=s;do w|=d.lane,d=d.next;while(d!==s)}else g===null&&(d.shared.lanes=0);is|=w,n.lanes=w,n.memoizedState=X}}function im(n,s,a){if(n=s.effects,s.effects=null,n!==null)for(s=0;s<n.length;s++){var c=n[s],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Ra={},Zn=Jr(Ra),ka=Jr(Ra),Pa=Jr(Ra);function ns(n){if(n===Ra)throw Error(t(174));return n}function Ph(n,s){switch(He(Pa,s),He(ka,n),He(Zn,Ra),n=s.nodeType,n){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:pt(null,"");break;default:n=n===8?s.parentNode:s,s=n.namespaceURI||null,n=n.tagName,s=pt(s,n)}Qe(Zn),He(Zn,s)}function co(){Qe(Zn),Qe(ka),Qe(Pa)}function sm(n){ns(Pa.current);var s=ns(Zn.current),a=pt(s,n.type);s!==a&&(He(ka,n),He(Zn,a))}function Nh(n){ka.current===n&&(Qe(Zn),Qe(ka))}var Ze=Jr(0);function fu(n){for(var s=n;s!==null;){if(s.tag===13){var a=s.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var bh=[];function Dh(){for(var n=0;n<bh.length;n++)bh[n]._workInProgressVersionPrimary=null;bh.length=0}var pu=ne.ReactCurrentDispatcher,Oh=ne.ReactCurrentBatchConfig,rs=0,et=null,gt=null,It=null,mu=!1,Na=!1,ba=0,Lw=0;function Lt(){throw Error(t(321))}function Vh(n,s){if(s===null)return!1;for(var a=0;a<s.length&&a<n.length;a++)if(!Vn(n[a],s[a]))return!1;return!0}function jh(n,s,a,c,d,g){if(rs=g,et=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,pu.current=n===null||n.memoizedState===null?zw:Bw,n=a(c,d),Na){g=0;do{if(Na=!1,ba=0,25<=g)throw Error(t(301));g+=1,It=gt=null,s.updateQueue=null,pu.current=$w,n=a(c,d)}while(Na)}if(pu.current=vu,s=gt!==null&&gt.next!==null,rs=0,It=gt=et=null,mu=!1,s)throw Error(t(300));return n}function Lh(){var n=ba!==0;return ba=0,n}function er(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return It===null?et.memoizedState=It=n:It=It.next=n,It}function En(){if(gt===null){var n=et.alternate;n=n!==null?n.memoizedState:null}else n=gt.next;var s=It===null?et.memoizedState:It.next;if(s!==null)It=s,gt=n;else{if(n===null)throw Error(t(310));gt=n,n={memoizedState:gt.memoizedState,baseState:gt.baseState,baseQueue:gt.baseQueue,queue:gt.queue,next:null},It===null?et.memoizedState=It=n:It=It.next=n}return It}function Da(n,s){return typeof s=="function"?s(n):s}function Mh(n){var s=En(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=gt,d=c.baseQueue,g=a.pending;if(g!==null){if(d!==null){var w=d.next;d.next=g.next,g.next=w}c.baseQueue=d=g,a.pending=null}if(d!==null){g=d.next,c=c.baseState;var C=w=null,k=null,B=g;do{var Y=B.lane;if((rs&Y)===Y)k!==null&&(k=k.next={lane:0,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),c=B.hasEagerState?B.eagerState:n(c,B.action);else{var X={lane:Y,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null};k===null?(C=k=X,w=c):k=k.next=X,et.lanes|=Y,is|=Y}B=B.next}while(B!==null&&B!==g);k===null?w=c:k.next=C,Vn(c,s.memoizedState)||(Jt=!0),s.memoizedState=c,s.baseState=w,s.baseQueue=k,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do g=d.lane,et.lanes|=g,is|=g,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[s.memoizedState,a.dispatch]}function Fh(n){var s=En(),a=s.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,g=s.memoizedState;if(d!==null){a.pending=null;var w=d=d.next;do g=n(g,w.action),w=w.next;while(w!==d);Vn(g,s.memoizedState)||(Jt=!0),s.memoizedState=g,s.baseQueue===null&&(s.baseState=g),a.lastRenderedState=g}return[g,c]}function om(){}function am(n,s){var a=et,c=En(),d=s(),g=!Vn(c.memoizedState,d);if(g&&(c.memoizedState=d,Jt=!0),c=c.queue,Uh(cm.bind(null,a,c,n),[n]),c.getSnapshot!==s||g||It!==null&&It.memoizedState.tag&1){if(a.flags|=2048,Oa(9,um.bind(null,a,c,d,s),void 0,null),St===null)throw Error(t(349));(rs&30)!==0||lm(a,s,d)}return d}function lm(n,s,a){n.flags|=16384,n={getSnapshot:s,value:a},s=et.updateQueue,s===null?(s={lastEffect:null,stores:null},et.updateQueue=s,s.stores=[n]):(a=s.stores,a===null?s.stores=[n]:a.push(n))}function um(n,s,a,c){s.value=a,s.getSnapshot=c,hm(s)&&dm(n)}function cm(n,s,a){return a(function(){hm(s)&&dm(n)})}function hm(n){var s=n.getSnapshot;n=n.value;try{var a=s();return!Vn(n,a)}catch{return!0}}function dm(n){var s=Cr(n,1);s!==null&&Un(s,n,1,-1)}function fm(n){var s=er();return typeof n=="function"&&(n=n()),s.memoizedState=s.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Da,lastRenderedState:n},s.queue=n,n=n.dispatch=Uw.bind(null,et,n),[s.memoizedState,n]}function Oa(n,s,a,c){return n={tag:n,create:s,destroy:a,deps:c,next:null},s=et.updateQueue,s===null?(s={lastEffect:null,stores:null},et.updateQueue=s,s.lastEffect=n.next=n):(a=s.lastEffect,a===null?s.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,s.lastEffect=n)),n}function pm(){return En().memoizedState}function gu(n,s,a,c){var d=er();et.flags|=n,d.memoizedState=Oa(1|s,a,void 0,c===void 0?null:c)}function yu(n,s,a,c){var d=En();c=c===void 0?null:c;var g=void 0;if(gt!==null){var w=gt.memoizedState;if(g=w.destroy,c!==null&&Vh(c,w.deps)){d.memoizedState=Oa(s,a,g,c);return}}et.flags|=n,d.memoizedState=Oa(1|s,a,g,c)}function mm(n,s){return gu(8390656,8,n,s)}function Uh(n,s){return yu(2048,8,n,s)}function gm(n,s){return yu(4,2,n,s)}function ym(n,s){return yu(4,4,n,s)}function vm(n,s){if(typeof s=="function")return n=n(),s(n),function(){s(null)};if(s!=null)return n=n(),s.current=n,function(){s.current=null}}function _m(n,s,a){return a=a!=null?a.concat([n]):null,yu(4,4,vm.bind(null,s,n),a)}function zh(){}function wm(n,s){var a=En();s=s===void 0?null:s;var c=a.memoizedState;return c!==null&&s!==null&&Vh(s,c[1])?c[0]:(a.memoizedState=[n,s],n)}function Em(n,s){var a=En();s=s===void 0?null:s;var c=a.memoizedState;return c!==null&&s!==null&&Vh(s,c[1])?c[0]:(n=n(),a.memoizedState=[n,s],n)}function Tm(n,s,a){return(rs&21)===0?(n.baseState&&(n.baseState=!1,Jt=!0),n.memoizedState=a):(Vn(a,s)||(a=Hi(),et.lanes|=a,is|=a,n.baseState=!0),s)}function Mw(n,s){var a=be;be=a!==0&&4>a?a:4,n(!0);var c=Oh.transition;Oh.transition={};try{n(!1),s()}finally{be=a,Oh.transition=c}}function Im(){return En().memoizedState}function Fw(n,s,a){var c=oi(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Sm(n))Cm(s,a);else if(a=tm(n,s,a,c),a!==null){var d=Gt();Un(a,n,c,d),Am(a,s,c)}}function Uw(n,s,a){var c=oi(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Sm(n))Cm(s,d);else{var g=n.alternate;if(n.lanes===0&&(g===null||g.lanes===0)&&(g=s.lastRenderedReducer,g!==null))try{var w=s.lastRenderedState,C=g(w,a);if(d.hasEagerState=!0,d.eagerState=C,Vn(C,w)){var k=s.interleaved;k===null?(d.next=d,Rh(s)):(d.next=k.next,k.next=d),s.interleaved=d;return}}catch{}finally{}a=tm(n,s,d,c),a!==null&&(d=Gt(),Un(a,n,c,d),Am(a,s,c))}}function Sm(n){var s=n.alternate;return n===et||s!==null&&s===et}function Cm(n,s){Na=mu=!0;var a=n.pending;a===null?s.next=s:(s.next=a.next,a.next=s),n.pending=s}function Am(n,s,a){if((a&4194240)!==0){var c=s.lanes;c&=n.pendingLanes,a|=c,s.lanes=a,Wr(n,a)}}var vu={readContext:wn,useCallback:Lt,useContext:Lt,useEffect:Lt,useImperativeHandle:Lt,useInsertionEffect:Lt,useLayoutEffect:Lt,useMemo:Lt,useReducer:Lt,useRef:Lt,useState:Lt,useDebugValue:Lt,useDeferredValue:Lt,useTransition:Lt,useMutableSource:Lt,useSyncExternalStore:Lt,useId:Lt,unstable_isNewReconciler:!1},zw={readContext:wn,useCallback:function(n,s){return er().memoizedState=[n,s===void 0?null:s],n},useContext:wn,useEffect:mm,useImperativeHandle:function(n,s,a){return a=a!=null?a.concat([n]):null,gu(4194308,4,vm.bind(null,s,n),a)},useLayoutEffect:function(n,s){return gu(4194308,4,n,s)},useInsertionEffect:function(n,s){return gu(4,2,n,s)},useMemo:function(n,s){var a=er();return s=s===void 0?null:s,n=n(),a.memoizedState=[n,s],n},useReducer:function(n,s,a){var c=er();return s=a!==void 0?a(s):s,c.memoizedState=c.baseState=s,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:s},c.queue=n,n=n.dispatch=Fw.bind(null,et,n),[c.memoizedState,n]},useRef:function(n){var s=er();return n={current:n},s.memoizedState=n},useState:fm,useDebugValue:zh,useDeferredValue:function(n){return er().memoizedState=n},useTransition:function(){var n=fm(!1),s=n[0];return n=Mw.bind(null,n[1]),er().memoizedState=n,[s,n]},useMutableSource:function(){},useSyncExternalStore:function(n,s,a){var c=et,d=er();if(Je){if(a===void 0)throw Error(t(407));a=a()}else{if(a=s(),St===null)throw Error(t(349));(rs&30)!==0||lm(c,s,a)}d.memoizedState=a;var g={value:a,getSnapshot:s};return d.queue=g,mm(cm.bind(null,c,g,n),[n]),c.flags|=2048,Oa(9,um.bind(null,c,g,a,s),void 0,null),a},useId:function(){var n=er(),s=St.identifierPrefix;if(Je){var a=Sr,c=Ir;a=(c&~(1<<32-qt(c)-1)).toString(32)+a,s=":"+s+"R"+a,a=ba++,0<a&&(s+="H"+a.toString(32)),s+=":"}else a=Lw++,s=":"+s+"r"+a.toString(32)+":";return n.memoizedState=s},unstable_isNewReconciler:!1},Bw={readContext:wn,useCallback:wm,useContext:wn,useEffect:Uh,useImperativeHandle:_m,useInsertionEffect:gm,useLayoutEffect:ym,useMemo:Em,useReducer:Mh,useRef:pm,useState:function(){return Mh(Da)},useDebugValue:zh,useDeferredValue:function(n){var s=En();return Tm(s,gt.memoizedState,n)},useTransition:function(){var n=Mh(Da)[0],s=En().memoizedState;return[n,s]},useMutableSource:om,useSyncExternalStore:am,useId:Im,unstable_isNewReconciler:!1},$w={readContext:wn,useCallback:wm,useContext:wn,useEffect:Uh,useImperativeHandle:_m,useInsertionEffect:gm,useLayoutEffect:ym,useMemo:Em,useReducer:Fh,useRef:pm,useState:function(){return Fh(Da)},useDebugValue:zh,useDeferredValue:function(n){var s=En();return gt===null?s.memoizedState=n:Tm(s,gt.memoizedState,n)},useTransition:function(){var n=Fh(Da)[0],s=En().memoizedState;return[n,s]},useMutableSource:om,useSyncExternalStore:am,useId:Im,unstable_isNewReconciler:!1};function Ln(n,s){if(n&&n.defaultProps){s=le({},s),n=n.defaultProps;for(var a in n)s[a]===void 0&&(s[a]=n[a]);return s}return s}function Bh(n,s,a,c){s=n.memoizedState,a=a(c,s),a=a==null?s:le({},s,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var _u={isMounted:function(n){return(n=n._reactInternals)?Rn(n)===n:!1},enqueueSetState:function(n,s,a){n=n._reactInternals;var c=Gt(),d=oi(n),g=Ar(c,d);g.payload=s,a!=null&&(g.callback=a),s=ni(n,g,d),s!==null&&(Un(s,n,d,c),hu(s,n,d))},enqueueReplaceState:function(n,s,a){n=n._reactInternals;var c=Gt(),d=oi(n),g=Ar(c,d);g.tag=1,g.payload=s,a!=null&&(g.callback=a),s=ni(n,g,d),s!==null&&(Un(s,n,d,c),hu(s,n,d))},enqueueForceUpdate:function(n,s){n=n._reactInternals;var a=Gt(),c=oi(n),d=Ar(a,c);d.tag=2,s!=null&&(d.callback=s),s=ni(n,d,c),s!==null&&(Un(s,n,c,a),hu(s,n,c))}};function xm(n,s,a,c,d,g,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,g,w):s.prototype&&s.prototype.isPureReactComponent?!wa(a,c)||!wa(d,g):!0}function Rm(n,s,a){var c=!1,d=Zr,g=s.contextType;return typeof g=="object"&&g!==null?g=wn(g):(d=Xt(s)?Ji:jt.current,c=s.contextTypes,g=(c=c!=null)?ro(n,d):Zr),s=new s(a,g),n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=_u,n.stateNode=s,s._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=g),s}function km(n,s,a,c){n=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(a,c),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(a,c),s.state!==n&&_u.enqueueReplaceState(s,s.state,null)}function $h(n,s,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},kh(n);var g=s.contextType;typeof g=="object"&&g!==null?d.context=wn(g):(g=Xt(s)?Ji:jt.current,d.context=ro(n,g)),d.state=n.memoizedState,g=s.getDerivedStateFromProps,typeof g=="function"&&(Bh(n,s,g,a),d.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(s=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),s!==d.state&&_u.enqueueReplaceState(d,d.state,null),du(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function ho(n,s){try{var a="",c=s;do a+=xe(c),c=c.return;while(c);var d=a}catch(g){d=`
Error generating stack: `+g.message+`
`+g.stack}return{value:n,source:s,stack:d,digest:null}}function qh(n,s,a){return{value:n,source:null,stack:a??null,digest:s??null}}function Wh(n,s){try{console.error(s.value)}catch(a){setTimeout(function(){throw a})}}var qw=typeof WeakMap=="function"?WeakMap:Map;function Pm(n,s,a){a=Ar(-1,a),a.tag=3,a.payload={element:null};var c=s.value;return a.callback=function(){Au||(Au=!0,od=c),Wh(n,s)},a}function Nm(n,s,a){a=Ar(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=s.value;a.payload=function(){return c(d)},a.callback=function(){Wh(n,s)}}var g=n.stateNode;return g!==null&&typeof g.componentDidCatch=="function"&&(a.callback=function(){Wh(n,s),typeof c!="function"&&(ii===null?ii=new Set([this]):ii.add(this));var w=s.stack;this.componentDidCatch(s.value,{componentStack:w!==null?w:""})}),a}function bm(n,s,a){var c=n.pingCache;if(c===null){c=n.pingCache=new qw;var d=new Set;c.set(s,d)}else d=c.get(s),d===void 0&&(d=new Set,c.set(s,d));d.has(a)||(d.add(a),n=iE.bind(null,n,s,a),s.then(n,n))}function Dm(n){do{var s;if((s=n.tag===13)&&(s=n.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return n;n=n.return}while(n!==null);return null}function Om(n,s,a,c,d){return(n.mode&1)===0?(n===s?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(s=Ar(-1,1),s.tag=2,ni(a,s,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Ww=ne.ReactCurrentOwner,Jt=!1;function Ht(n,s,a,c){s.child=n===null?em(s,null,a,c):ao(s,n.child,a,c)}function Vm(n,s,a,c,d){a=a.render;var g=s.ref;return uo(s,d),c=jh(n,s,a,c,g,d),a=Lh(),n!==null&&!Jt?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~d,xr(n,s,d)):(Je&&a&&_h(s),s.flags|=1,Ht(n,s,c,d),s.child)}function jm(n,s,a,c,d){if(n===null){var g=a.type;return typeof g=="function"&&!fd(g)&&g.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(s.tag=15,s.type=g,Lm(n,s,g,c,d)):(n=bu(a.type,null,c,s,s.mode,d),n.ref=s.ref,n.return=s,s.child=n)}if(g=n.child,(n.lanes&d)===0){var w=g.memoizedProps;if(a=a.compare,a=a!==null?a:wa,a(w,c)&&n.ref===s.ref)return xr(n,s,d)}return s.flags|=1,n=li(g,c),n.ref=s.ref,n.return=s,s.child=n}function Lm(n,s,a,c,d){if(n!==null){var g=n.memoizedProps;if(wa(g,c)&&n.ref===s.ref)if(Jt=!1,s.pendingProps=c=g,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Jt=!0);else return s.lanes=n.lanes,xr(n,s,d)}return Hh(n,s,a,c,d)}function Mm(n,s,a){var c=s.pendingProps,d=c.children,g=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},He(po,hn),hn|=a;else{if((a&1073741824)===0)return n=g!==null?g.baseLanes|a:a,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:n,cachePool:null,transitions:null},s.updateQueue=null,He(po,hn),hn|=n,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=g!==null?g.baseLanes:a,He(po,hn),hn|=c}else g!==null?(c=g.baseLanes|a,s.memoizedState=null):c=a,He(po,hn),hn|=c;return Ht(n,s,d,a),s.child}function Fm(n,s){var a=s.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(s.flags|=512,s.flags|=2097152)}function Hh(n,s,a,c,d){var g=Xt(a)?Ji:jt.current;return g=ro(s,g),uo(s,d),a=jh(n,s,a,c,g,d),c=Lh(),n!==null&&!Jt?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~d,xr(n,s,d)):(Je&&c&&_h(s),s.flags|=1,Ht(n,s,a,d),s.child)}function Um(n,s,a,c,d){if(Xt(a)){var g=!0;ru(s)}else g=!1;if(uo(s,d),s.stateNode===null)Eu(n,s),Rm(s,a,c),$h(s,a,c,d),c=!0;else if(n===null){var w=s.stateNode,C=s.memoizedProps;w.props=C;var k=w.context,B=a.contextType;typeof B=="object"&&B!==null?B=wn(B):(B=Xt(a)?Ji:jt.current,B=ro(s,B));var Y=a.getDerivedStateFromProps,X=typeof Y=="function"||typeof w.getSnapshotBeforeUpdate=="function";X||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(C!==c||k!==B)&&km(s,w,c,B),ti=!1;var Q=s.memoizedState;w.state=Q,du(s,c,w,d),k=s.memoizedState,C!==c||Q!==k||Yt.current||ti?(typeof Y=="function"&&(Bh(s,a,Y,c),k=s.memoizedState),(C=ti||xm(s,a,C,c,Q,k,B))?(X||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(s.flags|=4194308)):(typeof w.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=c,s.memoizedState=k),w.props=c,w.state=k,w.context=B,c=C):(typeof w.componentDidMount=="function"&&(s.flags|=4194308),c=!1)}else{w=s.stateNode,nm(n,s),C=s.memoizedProps,B=s.type===s.elementType?C:Ln(s.type,C),w.props=B,X=s.pendingProps,Q=w.context,k=a.contextType,typeof k=="object"&&k!==null?k=wn(k):(k=Xt(a)?Ji:jt.current,k=ro(s,k));var oe=a.getDerivedStateFromProps;(Y=typeof oe=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(C!==X||Q!==k)&&km(s,w,c,k),ti=!1,Q=s.memoizedState,w.state=Q,du(s,c,w,d);var ce=s.memoizedState;C!==X||Q!==ce||Yt.current||ti?(typeof oe=="function"&&(Bh(s,a,oe,c),ce=s.memoizedState),(B=ti||xm(s,a,B,c,Q,ce,k)||!1)?(Y||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,ce,k),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,ce,k)),typeof w.componentDidUpdate=="function"&&(s.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof w.componentDidUpdate!="function"||C===n.memoizedProps&&Q===n.memoizedState||(s.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||C===n.memoizedProps&&Q===n.memoizedState||(s.flags|=1024),s.memoizedProps=c,s.memoizedState=ce),w.props=c,w.state=ce,w.context=k,c=B):(typeof w.componentDidUpdate!="function"||C===n.memoizedProps&&Q===n.memoizedState||(s.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||C===n.memoizedProps&&Q===n.memoizedState||(s.flags|=1024),c=!1)}return Gh(n,s,a,c,g,d)}function Gh(n,s,a,c,d,g){Fm(n,s);var w=(s.flags&128)!==0;if(!c&&!w)return d&&Wp(s,a,!1),xr(n,s,g);c=s.stateNode,Ww.current=s;var C=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return s.flags|=1,n!==null&&w?(s.child=ao(s,n.child,null,g),s.child=ao(s,null,C,g)):Ht(n,s,C,g),s.memoizedState=c.state,d&&Wp(s,a,!0),s.child}function zm(n){var s=n.stateNode;s.pendingContext?$p(n,s.pendingContext,s.pendingContext!==s.context):s.context&&$p(n,s.context,!1),Ph(n,s.containerInfo)}function Bm(n,s,a,c,d){return oo(),Ih(d),s.flags|=256,Ht(n,s,a,c),s.child}var Kh={dehydrated:null,treeContext:null,retryLane:0};function Qh(n){return{baseLanes:n,cachePool:null,transitions:null}}function $m(n,s,a){var c=s.pendingProps,d=Ze.current,g=!1,w=(s.flags&128)!==0,C;if((C=w)||(C=n!==null&&n.memoizedState===null?!1:(d&2)!==0),C?(g=!0,s.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),He(Ze,d&1),n===null)return Th(s),n=s.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((s.mode&1)===0?s.lanes=1:n.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(w=c.children,n=c.fallback,g?(c=s.mode,g=s.child,w={mode:"hidden",children:w},(c&1)===0&&g!==null?(g.childLanes=0,g.pendingProps=w):g=Du(w,c,0,null),n=ls(n,c,a,null),g.return=s,n.return=s,g.sibling=n,s.child=g,s.child.memoizedState=Qh(a),s.memoizedState=Kh,n):Yh(s,w));if(d=n.memoizedState,d!==null&&(C=d.dehydrated,C!==null))return Hw(n,s,w,c,C,d,a);if(g){g=c.fallback,w=s.mode,d=n.child,C=d.sibling;var k={mode:"hidden",children:c.children};return(w&1)===0&&s.child!==d?(c=s.child,c.childLanes=0,c.pendingProps=k,s.deletions=null):(c=li(d,k),c.subtreeFlags=d.subtreeFlags&14680064),C!==null?g=li(C,g):(g=ls(g,w,a,null),g.flags|=2),g.return=s,c.return=s,c.sibling=g,s.child=c,c=g,g=s.child,w=n.child.memoizedState,w=w===null?Qh(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},g.memoizedState=w,g.childLanes=n.childLanes&~a,s.memoizedState=Kh,c}return g=n.child,n=g.sibling,c=li(g,{mode:"visible",children:c.children}),(s.mode&1)===0&&(c.lanes=a),c.return=s,c.sibling=null,n!==null&&(a=s.deletions,a===null?(s.deletions=[n],s.flags|=16):a.push(n)),s.child=c,s.memoizedState=null,c}function Yh(n,s){return s=Du({mode:"visible",children:s},n.mode,0,null),s.return=n,n.child=s}function wu(n,s,a,c){return c!==null&&Ih(c),ao(s,n.child,null,a),n=Yh(s,s.pendingProps.children),n.flags|=2,s.memoizedState=null,n}function Hw(n,s,a,c,d,g,w){if(a)return s.flags&256?(s.flags&=-257,c=qh(Error(t(422))),wu(n,s,w,c)):s.memoizedState!==null?(s.child=n.child,s.flags|=128,null):(g=c.fallback,d=s.mode,c=Du({mode:"visible",children:c.children},d,0,null),g=ls(g,d,w,null),g.flags|=2,c.return=s,g.return=s,c.sibling=g,s.child=c,(s.mode&1)!==0&&ao(s,n.child,null,w),s.child.memoizedState=Qh(w),s.memoizedState=Kh,g);if((s.mode&1)===0)return wu(n,s,w,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var C=c.dgst;return c=C,g=Error(t(419)),c=qh(g,c,void 0),wu(n,s,w,c)}if(C=(w&n.childLanes)!==0,Jt||C){if(c=St,c!==null){switch(w&-w){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|w))!==0?0:d,d!==0&&d!==g.retryLane&&(g.retryLane=d,Cr(n,d),Un(c,n,d,-1))}return dd(),c=qh(Error(t(421))),wu(n,s,w,c)}return d.data==="$?"?(s.flags|=128,s.child=n.child,s=sE.bind(null,n),d._reactRetry=s,null):(n=g.treeContext,cn=Xr(d.nextSibling),un=s,Je=!0,jn=null,n!==null&&(vn[_n++]=Ir,vn[_n++]=Sr,vn[_n++]=Zi,Ir=n.id,Sr=n.overflow,Zi=s),s=Yh(s,c.children),s.flags|=4096,s)}function qm(n,s,a){n.lanes|=s;var c=n.alternate;c!==null&&(c.lanes|=s),xh(n.return,s,a)}function Xh(n,s,a,c,d){var g=n.memoizedState;g===null?n.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(g.isBackwards=s,g.rendering=null,g.renderingStartTime=0,g.last=c,g.tail=a,g.tailMode=d)}function Wm(n,s,a){var c=s.pendingProps,d=c.revealOrder,g=c.tail;if(Ht(n,s,c.children,a),c=Ze.current,(c&2)!==0)c=c&1|2,s.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=s.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&qm(n,a,s);else if(n.tag===19)qm(n,a,s);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===s)break e;for(;n.sibling===null;){if(n.return===null||n.return===s)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(He(Ze,c),(s.mode&1)===0)s.memoizedState=null;else switch(d){case"forwards":for(a=s.child,d=null;a!==null;)n=a.alternate,n!==null&&fu(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=s.child,s.child=null):(d=a.sibling,a.sibling=null),Xh(s,!1,d,a,g);break;case"backwards":for(a=null,d=s.child,s.child=null;d!==null;){if(n=d.alternate,n!==null&&fu(n)===null){s.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}Xh(s,!0,a,null,g);break;case"together":Xh(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function Eu(n,s){(s.mode&1)===0&&n!==null&&(n.alternate=null,s.alternate=null,s.flags|=2)}function xr(n,s,a){if(n!==null&&(s.dependencies=n.dependencies),is|=s.lanes,(a&s.childLanes)===0)return null;if(n!==null&&s.child!==n.child)throw Error(t(153));if(s.child!==null){for(n=s.child,a=li(n,n.pendingProps),s.child=a,a.return=s;n.sibling!==null;)n=n.sibling,a=a.sibling=li(n,n.pendingProps),a.return=s;a.sibling=null}return s.child}function Gw(n,s,a){switch(s.tag){case 3:zm(s),oo();break;case 5:sm(s);break;case 1:Xt(s.type)&&ru(s);break;case 4:Ph(s,s.stateNode.containerInfo);break;case 10:var c=s.type._context,d=s.memoizedProps.value;He(uu,c._currentValue),c._currentValue=d;break;case 13:if(c=s.memoizedState,c!==null)return c.dehydrated!==null?(He(Ze,Ze.current&1),s.flags|=128,null):(a&s.child.childLanes)!==0?$m(n,s,a):(He(Ze,Ze.current&1),n=xr(n,s,a),n!==null?n.sibling:null);He(Ze,Ze.current&1);break;case 19:if(c=(a&s.childLanes)!==0,(n.flags&128)!==0){if(c)return Wm(n,s,a);s.flags|=128}if(d=s.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),He(Ze,Ze.current),c)break;return null;case 22:case 23:return s.lanes=0,Mm(n,s,a)}return xr(n,s,a)}var Hm,Jh,Gm,Km;Hm=function(n,s){for(var a=s.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===s)break;for(;a.sibling===null;){if(a.return===null||a.return===s)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Jh=function(){},Gm=function(n,s,a,c){var d=n.memoizedProps;if(d!==c){n=s.stateNode,ns(Zn.current);var g=null;switch(a){case"input":d=Vi(n,d),c=Vi(n,c),g=[];break;case"select":d=le({},d,{value:void 0}),c=le({},c,{value:void 0}),g=[];break;case"textarea":d=Qo(n,d),c=Qo(n,c),g=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=eu)}ta(a,c);var w;a=null;for(B in d)if(!c.hasOwnProperty(B)&&d.hasOwnProperty(B)&&d[B]!=null)if(B==="style"){var C=d[B];for(w in C)C.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else B!=="dangerouslySetInnerHTML"&&B!=="children"&&B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&B!=="autoFocus"&&(o.hasOwnProperty(B)?g||(g=[]):(g=g||[]).push(B,null));for(B in c){var k=c[B];if(C=d!=null?d[B]:void 0,c.hasOwnProperty(B)&&k!==C&&(k!=null||C!=null))if(B==="style")if(C){for(w in C)!C.hasOwnProperty(w)||k&&k.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in k)k.hasOwnProperty(w)&&C[w]!==k[w]&&(a||(a={}),a[w]=k[w])}else a||(g||(g=[]),g.push(B,a)),a=k;else B==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,C=C?C.__html:void 0,k!=null&&C!==k&&(g=g||[]).push(B,k)):B==="children"?typeof k!="string"&&typeof k!="number"||(g=g||[]).push(B,""+k):B!=="suppressContentEditableWarning"&&B!=="suppressHydrationWarning"&&(o.hasOwnProperty(B)?(k!=null&&B==="onScroll"&&Ke("scroll",n),g||C===k||(g=[])):(g=g||[]).push(B,k))}a&&(g=g||[]).push("style",a);var B=g;(s.updateQueue=B)&&(s.flags|=4)}},Km=function(n,s,a,c){a!==c&&(s.flags|=4)};function Va(n,s){if(!Je)switch(n.tailMode){case"hidden":s=n.tail;for(var a=null;s!==null;)s.alternate!==null&&(a=s),s=s.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?s||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Mt(n){var s=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(s)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,s}function Kw(n,s,a){var c=s.pendingProps;switch(wh(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mt(s),null;case 1:return Xt(s.type)&&nu(),Mt(s),null;case 3:return c=s.stateNode,co(),Qe(Yt),Qe(jt),Dh(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(au(s)?s.flags|=4:n===null||n.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,jn!==null&&(ud(jn),jn=null))),Jh(n,s),Mt(s),null;case 5:Nh(s);var d=ns(Pa.current);if(a=s.type,n!==null&&s.stateNode!=null)Gm(n,s,a,c,d),n.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!c){if(s.stateNode===null)throw Error(t(166));return Mt(s),null}if(n=ns(Zn.current),au(s)){c=s.stateNode,a=s.type;var g=s.memoizedProps;switch(c[Jn]=s,c[Ca]=g,n=(s.mode&1)!==0,a){case"dialog":Ke("cancel",c),Ke("close",c);break;case"iframe":case"object":case"embed":Ke("load",c);break;case"video":case"audio":for(d=0;d<Ta.length;d++)Ke(Ta[d],c);break;case"source":Ke("error",c);break;case"img":case"image":case"link":Ke("error",c),Ke("load",c);break;case"details":Ke("toggle",c);break;case"input":Cs(c,g),Ke("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!g.multiple},Ke("invalid",c);break;case"textarea":xs(c,g),Ke("invalid",c)}ta(a,g),d=null;for(var w in g)if(g.hasOwnProperty(w)){var C=g[w];w==="children"?typeof C=="string"?c.textContent!==C&&(g.suppressHydrationWarning!==!0&&Zl(c.textContent,C,n),d=["children",C]):typeof C=="number"&&c.textContent!==""+C&&(g.suppressHydrationWarning!==!0&&Zl(c.textContent,C,n),d=["children",""+C]):o.hasOwnProperty(w)&&C!=null&&w==="onScroll"&&Ke("scroll",c)}switch(a){case"input":hr(c),Cl(c,g,!0);break;case"textarea":hr(c),Yo(c);break;case"select":case"option":break;default:typeof g.onClick=="function"&&(c.onclick=eu)}c=d,s.updateQueue=c,c!==null&&(s.flags|=4)}else{w=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ft(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=w.createElement(a,{is:c.is}):(n=w.createElement(a),a==="select"&&(w=n,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):n=w.createElementNS(n,a),n[Jn]=s,n[Ca]=c,Hm(n,s,!1,!1),s.stateNode=n;e:{switch(w=na(a,c),a){case"dialog":Ke("cancel",n),Ke("close",n),d=c;break;case"iframe":case"object":case"embed":Ke("load",n),d=c;break;case"video":case"audio":for(d=0;d<Ta.length;d++)Ke(Ta[d],n);d=c;break;case"source":Ke("error",n),d=c;break;case"img":case"image":case"link":Ke("error",n),Ke("load",n),d=c;break;case"details":Ke("toggle",n),d=c;break;case"input":Cs(n,c),d=Vi(n,c),Ke("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=le({},c,{value:void 0}),Ke("invalid",n);break;case"textarea":xs(n,c),d=Qo(n,c),Ke("invalid",n);break;default:d=c}ta(a,d),C=d;for(g in C)if(C.hasOwnProperty(g)){var k=C[g];g==="style"?Zo(n,k):g==="dangerouslySetInnerHTML"?(k=k?k.__html:void 0,k!=null&&Xo(n,k)):g==="children"?typeof k=="string"?(a!=="textarea"||k!=="")&&Ur(n,k):typeof k=="number"&&Ur(n,""+k):g!=="suppressContentEditableWarning"&&g!=="suppressHydrationWarning"&&g!=="autoFocus"&&(o.hasOwnProperty(g)?k!=null&&g==="onScroll"&&Ke("scroll",n):k!=null&&re(n,g,k,w))}switch(a){case"input":hr(n),Cl(n,c,!1);break;case"textarea":hr(n),Yo(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Fe(c.value));break;case"select":n.multiple=!!c.multiple,g=c.value,g!=null?fr(n,!!c.multiple,g,!1):c.defaultValue!=null&&fr(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=eu)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return Mt(s),null;case 6:if(n&&s.stateNode!=null)Km(n,s,n.memoizedProps,c);else{if(typeof c!="string"&&s.stateNode===null)throw Error(t(166));if(a=ns(Pa.current),ns(Zn.current),au(s)){if(c=s.stateNode,a=s.memoizedProps,c[Jn]=s,(g=c.nodeValue!==a)&&(n=un,n!==null))switch(n.tag){case 3:Zl(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Zl(c.nodeValue,a,(n.mode&1)!==0)}g&&(s.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Jn]=s,s.stateNode=c}return Mt(s),null;case 13:if(Qe(Ze),c=s.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Je&&cn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Xp(),oo(),s.flags|=98560,g=!1;else if(g=au(s),c!==null&&c.dehydrated!==null){if(n===null){if(!g)throw Error(t(318));if(g=s.memoizedState,g=g!==null?g.dehydrated:null,!g)throw Error(t(317));g[Jn]=s}else oo(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;Mt(s),g=!1}else jn!==null&&(ud(jn),jn=null),g=!0;if(!g)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=a,s):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(s.child.flags|=8192,(s.mode&1)!==0&&(n===null||(Ze.current&1)!==0?yt===0&&(yt=3):dd())),s.updateQueue!==null&&(s.flags|=4),Mt(s),null);case 4:return co(),Jh(n,s),n===null&&Ia(s.stateNode.containerInfo),Mt(s),null;case 10:return Ah(s.type._context),Mt(s),null;case 17:return Xt(s.type)&&nu(),Mt(s),null;case 19:if(Qe(Ze),g=s.memoizedState,g===null)return Mt(s),null;if(c=(s.flags&128)!==0,w=g.rendering,w===null)if(c)Va(g,!1);else{if(yt!==0||n!==null&&(n.flags&128)!==0)for(n=s.child;n!==null;){if(w=fu(n),w!==null){for(s.flags|=128,Va(g,!1),c=w.updateQueue,c!==null&&(s.updateQueue=c,s.flags|=4),s.subtreeFlags=0,c=a,a=s.child;a!==null;)g=a,n=c,g.flags&=14680066,w=g.alternate,w===null?(g.childLanes=0,g.lanes=n,g.child=null,g.subtreeFlags=0,g.memoizedProps=null,g.memoizedState=null,g.updateQueue=null,g.dependencies=null,g.stateNode=null):(g.childLanes=w.childLanes,g.lanes=w.lanes,g.child=w.child,g.subtreeFlags=0,g.deletions=null,g.memoizedProps=w.memoizedProps,g.memoizedState=w.memoizedState,g.updateQueue=w.updateQueue,g.type=w.type,n=w.dependencies,g.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return He(Ze,Ze.current&1|2),s.child}n=n.sibling}g.tail!==null&&We()>mo&&(s.flags|=128,c=!0,Va(g,!1),s.lanes=4194304)}else{if(!c)if(n=fu(w),n!==null){if(s.flags|=128,c=!0,a=n.updateQueue,a!==null&&(s.updateQueue=a,s.flags|=4),Va(g,!0),g.tail===null&&g.tailMode==="hidden"&&!w.alternate&&!Je)return Mt(s),null}else 2*We()-g.renderingStartTime>mo&&a!==1073741824&&(s.flags|=128,c=!0,Va(g,!1),s.lanes=4194304);g.isBackwards?(w.sibling=s.child,s.child=w):(a=g.last,a!==null?a.sibling=w:s.child=w,g.last=w)}return g.tail!==null?(s=g.tail,g.rendering=s,g.tail=s.sibling,g.renderingStartTime=We(),s.sibling=null,a=Ze.current,He(Ze,c?a&1|2:a&1),s):(Mt(s),null);case 22:case 23:return hd(),c=s.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(s.flags|=8192),c&&(s.mode&1)!==0?(hn&1073741824)!==0&&(Mt(s),s.subtreeFlags&6&&(s.flags|=8192)):Mt(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function Qw(n,s){switch(wh(s),s.tag){case 1:return Xt(s.type)&&nu(),n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 3:return co(),Qe(Yt),Qe(jt),Dh(),n=s.flags,(n&65536)!==0&&(n&128)===0?(s.flags=n&-65537|128,s):null;case 5:return Nh(s),null;case 13:if(Qe(Ze),n=s.memoizedState,n!==null&&n.dehydrated!==null){if(s.alternate===null)throw Error(t(340));oo()}return n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 19:return Qe(Ze),null;case 4:return co(),null;case 10:return Ah(s.type._context),null;case 22:case 23:return hd(),null;case 24:return null;default:return null}}var Tu=!1,Ft=!1,Yw=typeof WeakSet=="function"?WeakSet:Set,ue=null;function fo(n,s){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){nt(n,s,c)}else a.current=null}function Zh(n,s,a){try{a()}catch(c){nt(n,s,c)}}var Qm=!1;function Xw(n,s){if(hh=Kr,n=xp(),rh(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,g=c.focusNode;c=c.focusOffset;try{a.nodeType,g.nodeType}catch{a=null;break e}var w=0,C=-1,k=-1,B=0,Y=0,X=n,Q=null;t:for(;;){for(var oe;X!==a||d!==0&&X.nodeType!==3||(C=w+d),X!==g||c!==0&&X.nodeType!==3||(k=w+c),X.nodeType===3&&(w+=X.nodeValue.length),(oe=X.firstChild)!==null;)Q=X,X=oe;for(;;){if(X===n)break t;if(Q===a&&++B===d&&(C=w),Q===g&&++Y===c&&(k=w),(oe=X.nextSibling)!==null)break;X=Q,Q=X.parentNode}X=oe}a=C===-1||k===-1?null:{start:C,end:k}}else a=null}a=a||{start:0,end:0}}else a=null;for(dh={focusedElem:n,selectionRange:a},Kr=!1,ue=s;ue!==null;)if(s=ue,n=s.child,(s.subtreeFlags&1028)!==0&&n!==null)n.return=s,ue=n;else for(;ue!==null;){s=ue;try{var ce=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(ce!==null){var he=ce.memoizedProps,st=ce.memoizedState,F=s.stateNode,D=F.getSnapshotBeforeUpdate(s.elementType===s.type?he:Ln(s.type,he),st);F.__reactInternalSnapshotBeforeUpdate=D}break;case 3:var U=s.stateNode.containerInfo;U.nodeType===1?U.textContent="":U.nodeType===9&&U.documentElement&&U.removeChild(U.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(J){nt(s,s.return,J)}if(n=s.sibling,n!==null){n.return=s.return,ue=n;break}ue=s.return}return ce=Qm,Qm=!1,ce}function ja(n,s,a){var c=s.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var g=d.destroy;d.destroy=void 0,g!==void 0&&Zh(s,a,g)}d=d.next}while(d!==c)}}function Iu(n,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var a=s=s.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==s)}}function ed(n){var s=n.ref;if(s!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof s=="function"?s(n):s.current=n}}function Ym(n){var s=n.alternate;s!==null&&(n.alternate=null,Ym(s)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(s=n.stateNode,s!==null&&(delete s[Jn],delete s[Ca],delete s[gh],delete s[Dw],delete s[Ow])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Xm(n){return n.tag===5||n.tag===3||n.tag===4}function Jm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Xm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function td(n,s,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,s?a.nodeType===8?a.parentNode.insertBefore(n,s):a.insertBefore(n,s):(a.nodeType===8?(s=a.parentNode,s.insertBefore(n,a)):(s=a,s.appendChild(n)),a=a._reactRootContainer,a!=null||s.onclick!==null||(s.onclick=eu));else if(c!==4&&(n=n.child,n!==null))for(td(n,s,a),n=n.sibling;n!==null;)td(n,s,a),n=n.sibling}function nd(n,s,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,s?a.insertBefore(n,s):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(nd(n,s,a),n=n.sibling;n!==null;)nd(n,s,a),n=n.sibling}var kt=null,Mn=!1;function ri(n,s,a){for(a=a.child;a!==null;)Zm(n,s,a),a=a.sibling}function Zm(n,s,a){if(sn&&typeof sn.onCommitFiberUnmount=="function")try{sn.onCommitFiberUnmount(qi,a)}catch{}switch(a.tag){case 5:Ft||fo(a,s);case 6:var c=kt,d=Mn;kt=null,ri(n,s,a),kt=c,Mn=d,kt!==null&&(Mn?(n=kt,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):kt.removeChild(a.stateNode));break;case 18:kt!==null&&(Mn?(n=kt,a=a.stateNode,n.nodeType===8?mh(n.parentNode,a):n.nodeType===1&&mh(n,a),Dn(n)):mh(kt,a.stateNode));break;case 4:c=kt,d=Mn,kt=a.stateNode.containerInfo,Mn=!0,ri(n,s,a),kt=c,Mn=d;break;case 0:case 11:case 14:case 15:if(!Ft&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var g=d,w=g.destroy;g=g.tag,w!==void 0&&((g&2)!==0||(g&4)!==0)&&Zh(a,s,w),d=d.next}while(d!==c)}ri(n,s,a);break;case 1:if(!Ft&&(fo(a,s),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(C){nt(a,s,C)}ri(n,s,a);break;case 21:ri(n,s,a);break;case 22:a.mode&1?(Ft=(c=Ft)||a.memoizedState!==null,ri(n,s,a),Ft=c):ri(n,s,a);break;default:ri(n,s,a)}}function eg(n){var s=n.updateQueue;if(s!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Yw),s.forEach(function(c){var d=oE.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function Fn(n,s){var a=s.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var g=n,w=s,C=w;e:for(;C!==null;){switch(C.tag){case 5:kt=C.stateNode,Mn=!1;break e;case 3:kt=C.stateNode.containerInfo,Mn=!0;break e;case 4:kt=C.stateNode.containerInfo,Mn=!0;break e}C=C.return}if(kt===null)throw Error(t(160));Zm(g,w,d),kt=null,Mn=!1;var k=d.alternate;k!==null&&(k.return=null),d.return=null}catch(B){nt(d,s,B)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)tg(s,n),s=s.sibling}function tg(n,s){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Fn(s,n),tr(n),c&4){try{ja(3,n,n.return),Iu(3,n)}catch(he){nt(n,n.return,he)}try{ja(5,n,n.return)}catch(he){nt(n,n.return,he)}}break;case 1:Fn(s,n),tr(n),c&512&&a!==null&&fo(a,a.return);break;case 5:if(Fn(s,n),tr(n),c&512&&a!==null&&fo(a,a.return),n.flags&32){var d=n.stateNode;try{Ur(d,"")}catch(he){nt(n,n.return,he)}}if(c&4&&(d=n.stateNode,d!=null)){var g=n.memoizedProps,w=a!==null?a.memoizedProps:g,C=n.type,k=n.updateQueue;if(n.updateQueue=null,k!==null)try{C==="input"&&g.type==="radio"&&g.name!=null&&Go(d,g),na(C,w);var B=na(C,g);for(w=0;w<k.length;w+=2){var Y=k[w],X=k[w+1];Y==="style"?Zo(d,X):Y==="dangerouslySetInnerHTML"?Xo(d,X):Y==="children"?Ur(d,X):re(d,Y,X,B)}switch(C){case"input":Ko(d,g);break;case"textarea":Rs(d,g);break;case"select":var Q=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!g.multiple;var oe=g.value;oe!=null?fr(d,!!g.multiple,oe,!1):Q!==!!g.multiple&&(g.defaultValue!=null?fr(d,!!g.multiple,g.defaultValue,!0):fr(d,!!g.multiple,g.multiple?[]:"",!1))}d[Ca]=g}catch(he){nt(n,n.return,he)}}break;case 6:if(Fn(s,n),tr(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,g=n.memoizedProps;try{d.nodeValue=g}catch(he){nt(n,n.return,he)}}break;case 3:if(Fn(s,n),tr(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Dn(s.containerInfo)}catch(he){nt(n,n.return,he)}break;case 4:Fn(s,n),tr(n);break;case 13:Fn(s,n),tr(n),d=n.child,d.flags&8192&&(g=d.memoizedState!==null,d.stateNode.isHidden=g,!g||d.alternate!==null&&d.alternate.memoizedState!==null||(sd=We())),c&4&&eg(n);break;case 22:if(Y=a!==null&&a.memoizedState!==null,n.mode&1?(Ft=(B=Ft)||Y,Fn(s,n),Ft=B):Fn(s,n),tr(n),c&8192){if(B=n.memoizedState!==null,(n.stateNode.isHidden=B)&&!Y&&(n.mode&1)!==0)for(ue=n,Y=n.child;Y!==null;){for(X=ue=Y;ue!==null;){switch(Q=ue,oe=Q.child,Q.tag){case 0:case 11:case 14:case 15:ja(4,Q,Q.return);break;case 1:fo(Q,Q.return);var ce=Q.stateNode;if(typeof ce.componentWillUnmount=="function"){c=Q,a=Q.return;try{s=c,ce.props=s.memoizedProps,ce.state=s.memoizedState,ce.componentWillUnmount()}catch(he){nt(c,a,he)}}break;case 5:fo(Q,Q.return);break;case 22:if(Q.memoizedState!==null){ig(X);continue}}oe!==null?(oe.return=Q,ue=oe):ig(X)}Y=Y.sibling}e:for(Y=null,X=n;;){if(X.tag===5){if(Y===null){Y=X;try{d=X.stateNode,B?(g=d.style,typeof g.setProperty=="function"?g.setProperty("display","none","important"):g.display="none"):(C=X.stateNode,k=X.memoizedProps.style,w=k!=null&&k.hasOwnProperty("display")?k.display:null,C.style.display=Jo("display",w))}catch(he){nt(n,n.return,he)}}}else if(X.tag===6){if(Y===null)try{X.stateNode.nodeValue=B?"":X.memoizedProps}catch(he){nt(n,n.return,he)}}else if((X.tag!==22&&X.tag!==23||X.memoizedState===null||X===n)&&X.child!==null){X.child.return=X,X=X.child;continue}if(X===n)break e;for(;X.sibling===null;){if(X.return===null||X.return===n)break e;Y===X&&(Y=null),X=X.return}Y===X&&(Y=null),X.sibling.return=X.return,X=X.sibling}}break;case 19:Fn(s,n),tr(n),c&4&&eg(n);break;case 21:break;default:Fn(s,n),tr(n)}}function tr(n){var s=n.flags;if(s&2){try{e:{for(var a=n.return;a!==null;){if(Xm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(Ur(d,""),c.flags&=-33);var g=Jm(n);nd(n,g,d);break;case 3:case 4:var w=c.stateNode.containerInfo,C=Jm(n);td(n,C,w);break;default:throw Error(t(161))}}catch(k){nt(n,n.return,k)}n.flags&=-3}s&4096&&(n.flags&=-4097)}function Jw(n,s,a){ue=n,ng(n)}function ng(n,s,a){for(var c=(n.mode&1)!==0;ue!==null;){var d=ue,g=d.child;if(d.tag===22&&c){var w=d.memoizedState!==null||Tu;if(!w){var C=d.alternate,k=C!==null&&C.memoizedState!==null||Ft;C=Tu;var B=Ft;if(Tu=w,(Ft=k)&&!B)for(ue=d;ue!==null;)w=ue,k=w.child,w.tag===22&&w.memoizedState!==null?sg(d):k!==null?(k.return=w,ue=k):sg(d);for(;g!==null;)ue=g,ng(g),g=g.sibling;ue=d,Tu=C,Ft=B}rg(n)}else(d.subtreeFlags&8772)!==0&&g!==null?(g.return=d,ue=g):rg(n)}}function rg(n){for(;ue!==null;){var s=ue;if((s.flags&8772)!==0){var a=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:Ft||Iu(5,s);break;case 1:var c=s.stateNode;if(s.flags&4&&!Ft)if(a===null)c.componentDidMount();else{var d=s.elementType===s.type?a.memoizedProps:Ln(s.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var g=s.updateQueue;g!==null&&im(s,g,c);break;case 3:var w=s.updateQueue;if(w!==null){if(a=null,s.child!==null)switch(s.child.tag){case 5:a=s.child.stateNode;break;case 1:a=s.child.stateNode}im(s,w,a)}break;case 5:var C=s.stateNode;if(a===null&&s.flags&4){a=C;var k=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":k.autoFocus&&a.focus();break;case"img":k.src&&(a.src=k.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var B=s.alternate;if(B!==null){var Y=B.memoizedState;if(Y!==null){var X=Y.dehydrated;X!==null&&Dn(X)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Ft||s.flags&512&&ed(s)}catch(Q){nt(s,s.return,Q)}}if(s===n){ue=null;break}if(a=s.sibling,a!==null){a.return=s.return,ue=a;break}ue=s.return}}function ig(n){for(;ue!==null;){var s=ue;if(s===n){ue=null;break}var a=s.sibling;if(a!==null){a.return=s.return,ue=a;break}ue=s.return}}function sg(n){for(;ue!==null;){var s=ue;try{switch(s.tag){case 0:case 11:case 15:var a=s.return;try{Iu(4,s)}catch(k){nt(s,a,k)}break;case 1:var c=s.stateNode;if(typeof c.componentDidMount=="function"){var d=s.return;try{c.componentDidMount()}catch(k){nt(s,d,k)}}var g=s.return;try{ed(s)}catch(k){nt(s,g,k)}break;case 5:var w=s.return;try{ed(s)}catch(k){nt(s,w,k)}}}catch(k){nt(s,s.return,k)}if(s===n){ue=null;break}var C=s.sibling;if(C!==null){C.return=s.return,ue=C;break}ue=s.return}}var Zw=Math.ceil,Su=ne.ReactCurrentDispatcher,rd=ne.ReactCurrentOwner,Tn=ne.ReactCurrentBatchConfig,je=0,St=null,lt=null,Pt=0,hn=0,po=Jr(0),yt=0,La=null,is=0,Cu=0,id=0,Ma=null,Zt=null,sd=0,mo=1/0,Rr=null,Au=!1,od=null,ii=null,xu=!1,si=null,Ru=0,Fa=0,ad=null,ku=-1,Pu=0;function Gt(){return(je&6)!==0?We():ku!==-1?ku:ku=We()}function oi(n){return(n.mode&1)===0?1:(je&2)!==0&&Pt!==0?Pt&-Pt:jw.transition!==null?(Pu===0&&(Pu=Hi()),Pu):(n=be,n!==0||(n=window.event,n=n===void 0?16:fa(n.type)),n)}function Un(n,s,a,c){if(50<Fa)throw Fa=0,ad=null,Error(t(185));qr(n,a,c),((je&2)===0||n!==St)&&(n===St&&((je&2)===0&&(Cu|=a),yt===4&&ai(n,Pt)),en(n,c),a===1&&je===0&&(s.mode&1)===0&&(mo=We()+500,iu&&ei()))}function en(n,s){var a=n.callbackNode;gr(n,s);var c=Wi(n,n===St?Pt:0);if(c===0)a!==null&&la(a),n.callbackNode=null,n.callbackPriority=0;else if(s=c&-c,n.callbackPriority!==s){if(a!=null&&la(a),s===1)n.tag===0?Vw(ag.bind(null,n)):Hp(ag.bind(null,n)),Nw(function(){(je&6)===0&&ei()}),a=null;else{switch(Hr(c)){case 1:a=$i;break;case 4:a=zr;break;case 16:a=mn;break;case 536870912:a=Pl;break;default:a=mn}a=mg(a,og.bind(null,n))}n.callbackPriority=s,n.callbackNode=a}}function og(n,s){if(ku=-1,Pu=0,(je&6)!==0)throw Error(t(327));var a=n.callbackNode;if(go()&&n.callbackNode!==a)return null;var c=Wi(n,n===St?Pt:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||s)s=Nu(n,c);else{s=c;var d=je;je|=2;var g=ug();(St!==n||Pt!==s)&&(Rr=null,mo=We()+500,os(n,s));do try{nE();break}catch(C){lg(n,C)}while(!0);Ch(),Su.current=g,je=d,lt!==null?s=0:(St=null,Pt=0,s=yt)}if(s!==0){if(s===2&&(d=on(n),d!==0&&(c=d,s=ld(n,d))),s===1)throw a=La,os(n,0),ai(n,c),en(n,We()),a;if(s===6)ai(n,c);else{if(d=n.current.alternate,(c&30)===0&&!eE(d)&&(s=Nu(n,c),s===2&&(g=on(n),g!==0&&(c=g,s=ld(n,g))),s===1))throw a=La,os(n,0),ai(n,c),en(n,We()),a;switch(n.finishedWork=d,n.finishedLanes=c,s){case 0:case 1:throw Error(t(345));case 2:as(n,Zt,Rr);break;case 3:if(ai(n,c),(c&130023424)===c&&(s=sd+500-We(),10<s)){if(Wi(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Gt(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=ph(as.bind(null,n,Zt,Rr),s);break}as(n,Zt,Rr);break;case 4:if(ai(n,c),(c&4194240)===c)break;for(s=n.eventTimes,d=-1;0<c;){var w=31-qt(c);g=1<<w,w=s[w],w>d&&(d=w),c&=~g}if(c=d,c=We()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Zw(c/1960))-c,10<c){n.timeoutHandle=ph(as.bind(null,n,Zt,Rr),c);break}as(n,Zt,Rr);break;case 5:as(n,Zt,Rr);break;default:throw Error(t(329))}}}return en(n,We()),n.callbackNode===a?og.bind(null,n):null}function ld(n,s){var a=Ma;return n.current.memoizedState.isDehydrated&&(os(n,s).flags|=256),n=Nu(n,s),n!==2&&(s=Zt,Zt=a,s!==null&&ud(s)),n}function ud(n){Zt===null?Zt=n:Zt.push.apply(Zt,n)}function eE(n){for(var s=n;;){if(s.flags&16384){var a=s.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],g=d.getSnapshot;d=d.value;try{if(!Vn(g(),d))return!1}catch{return!1}}}if(a=s.child,s.subtreeFlags&16384&&a!==null)a.return=s,s=a;else{if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function ai(n,s){for(s&=~id,s&=~Cu,n.suspendedLanes|=s,n.pingedLanes&=~s,n=n.expirationTimes;0<s;){var a=31-qt(s),c=1<<a;n[a]=-1,s&=~c}}function ag(n){if((je&6)!==0)throw Error(t(327));go();var s=Wi(n,0);if((s&1)===0)return en(n,We()),null;var a=Nu(n,s);if(n.tag!==0&&a===2){var c=on(n);c!==0&&(s=c,a=ld(n,c))}if(a===1)throw a=La,os(n,0),ai(n,s),en(n,We()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=s,as(n,Zt,Rr),en(n,We()),null}function cd(n,s){var a=je;je|=1;try{return n(s)}finally{je=a,je===0&&(mo=We()+500,iu&&ei())}}function ss(n){si!==null&&si.tag===0&&(je&6)===0&&go();var s=je;je|=1;var a=Tn.transition,c=be;try{if(Tn.transition=null,be=1,n)return n()}finally{be=c,Tn.transition=a,je=s,(je&6)===0&&ei()}}function hd(){hn=po.current,Qe(po)}function os(n,s){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Pw(a)),lt!==null)for(a=lt.return;a!==null;){var c=a;switch(wh(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&nu();break;case 3:co(),Qe(Yt),Qe(jt),Dh();break;case 5:Nh(c);break;case 4:co();break;case 13:Qe(Ze);break;case 19:Qe(Ze);break;case 10:Ah(c.type._context);break;case 22:case 23:hd()}a=a.return}if(St=n,lt=n=li(n.current,null),Pt=hn=s,yt=0,La=null,id=Cu=is=0,Zt=Ma=null,ts!==null){for(s=0;s<ts.length;s++)if(a=ts[s],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,g=a.pending;if(g!==null){var w=g.next;g.next=d,c.next=w}a.pending=c}ts=null}return n}function lg(n,s){do{var a=lt;try{if(Ch(),pu.current=vu,mu){for(var c=et.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}mu=!1}if(rs=0,It=gt=et=null,Na=!1,ba=0,rd.current=null,a===null||a.return===null){yt=1,La=s,lt=null;break}e:{var g=n,w=a.return,C=a,k=s;if(s=Pt,C.flags|=32768,k!==null&&typeof k=="object"&&typeof k.then=="function"){var B=k,Y=C,X=Y.tag;if((Y.mode&1)===0&&(X===0||X===11||X===15)){var Q=Y.alternate;Q?(Y.updateQueue=Q.updateQueue,Y.memoizedState=Q.memoizedState,Y.lanes=Q.lanes):(Y.updateQueue=null,Y.memoizedState=null)}var oe=Dm(w);if(oe!==null){oe.flags&=-257,Om(oe,w,C,g,s),oe.mode&1&&bm(g,B,s),s=oe,k=B;var ce=s.updateQueue;if(ce===null){var he=new Set;he.add(k),s.updateQueue=he}else ce.add(k);break e}else{if((s&1)===0){bm(g,B,s),dd();break e}k=Error(t(426))}}else if(Je&&C.mode&1){var st=Dm(w);if(st!==null){(st.flags&65536)===0&&(st.flags|=256),Om(st,w,C,g,s),Ih(ho(k,C));break e}}g=k=ho(k,C),yt!==4&&(yt=2),Ma===null?Ma=[g]:Ma.push(g),g=w;do{switch(g.tag){case 3:g.flags|=65536,s&=-s,g.lanes|=s;var F=Pm(g,k,s);rm(g,F);break e;case 1:C=k;var D=g.type,U=g.stateNode;if((g.flags&128)===0&&(typeof D.getDerivedStateFromError=="function"||U!==null&&typeof U.componentDidCatch=="function"&&(ii===null||!ii.has(U)))){g.flags|=65536,s&=-s,g.lanes|=s;var J=Nm(g,C,s);rm(g,J);break e}}g=g.return}while(g!==null)}hg(a)}catch(de){s=de,lt===a&&a!==null&&(lt=a=a.return);continue}break}while(!0)}function ug(){var n=Su.current;return Su.current=vu,n===null?vu:n}function dd(){(yt===0||yt===3||yt===2)&&(yt=4),St===null||(is&268435455)===0&&(Cu&268435455)===0||ai(St,Pt)}function Nu(n,s){var a=je;je|=2;var c=ug();(St!==n||Pt!==s)&&(Rr=null,os(n,s));do try{tE();break}catch(d){lg(n,d)}while(!0);if(Ch(),je=a,Su.current=c,lt!==null)throw Error(t(261));return St=null,Pt=0,yt}function tE(){for(;lt!==null;)cg(lt)}function nE(){for(;lt!==null&&!Rl();)cg(lt)}function cg(n){var s=pg(n.alternate,n,hn);n.memoizedProps=n.pendingProps,s===null?hg(n):lt=s,rd.current=null}function hg(n){var s=n;do{var a=s.alternate;if(n=s.return,(s.flags&32768)===0){if(a=Kw(a,s,hn),a!==null){lt=a;return}}else{if(a=Qw(a,s),a!==null){a.flags&=32767,lt=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yt=6,lt=null;return}}if(s=s.sibling,s!==null){lt=s;return}lt=s=n}while(s!==null);yt===0&&(yt=5)}function as(n,s,a){var c=be,d=Tn.transition;try{Tn.transition=null,be=1,rE(n,s,a,c)}finally{Tn.transition=d,be=c}return null}function rE(n,s,a,c){do go();while(si!==null);if((je&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var g=a.lanes|a.childLanes;if($e(n,g),n===St&&(lt=St=null,Pt=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||xu||(xu=!0,mg(mn,function(){return go(),null})),g=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||g){g=Tn.transition,Tn.transition=null;var w=be;be=1;var C=je;je|=4,rd.current=null,Xw(n,a),tg(a,n),Iw(dh),Kr=!!hh,dh=hh=null,n.current=a,Jw(a),Qc(),je=C,be=w,Tn.transition=g}else n.current=a;if(xu&&(xu=!1,si=n,Ru=d),g=n.pendingLanes,g===0&&(ii=null),Nl(a.stateNode),en(n,We()),s!==null)for(c=n.onRecoverableError,a=0;a<s.length;a++)d=s[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(Au)throw Au=!1,n=od,od=null,n;return(Ru&1)!==0&&n.tag!==0&&go(),g=n.pendingLanes,(g&1)!==0?n===ad?Fa++:(Fa=0,ad=n):Fa=0,ei(),null}function go(){if(si!==null){var n=Hr(Ru),s=Tn.transition,a=be;try{if(Tn.transition=null,be=16>n?16:n,si===null)var c=!1;else{if(n=si,si=null,Ru=0,(je&6)!==0)throw Error(t(331));var d=je;for(je|=4,ue=n.current;ue!==null;){var g=ue,w=g.child;if((ue.flags&16)!==0){var C=g.deletions;if(C!==null){for(var k=0;k<C.length;k++){var B=C[k];for(ue=B;ue!==null;){var Y=ue;switch(Y.tag){case 0:case 11:case 15:ja(8,Y,g)}var X=Y.child;if(X!==null)X.return=Y,ue=X;else for(;ue!==null;){Y=ue;var Q=Y.sibling,oe=Y.return;if(Ym(Y),Y===B){ue=null;break}if(Q!==null){Q.return=oe,ue=Q;break}ue=oe}}}var ce=g.alternate;if(ce!==null){var he=ce.child;if(he!==null){ce.child=null;do{var st=he.sibling;he.sibling=null,he=st}while(he!==null)}}ue=g}}if((g.subtreeFlags&2064)!==0&&w!==null)w.return=g,ue=w;else e:for(;ue!==null;){if(g=ue,(g.flags&2048)!==0)switch(g.tag){case 0:case 11:case 15:ja(9,g,g.return)}var F=g.sibling;if(F!==null){F.return=g.return,ue=F;break e}ue=g.return}}var D=n.current;for(ue=D;ue!==null;){w=ue;var U=w.child;if((w.subtreeFlags&2064)!==0&&U!==null)U.return=w,ue=U;else e:for(w=D;ue!==null;){if(C=ue,(C.flags&2048)!==0)try{switch(C.tag){case 0:case 11:case 15:Iu(9,C)}}catch(de){nt(C,C.return,de)}if(C===w){ue=null;break e}var J=C.sibling;if(J!==null){J.return=C.return,ue=J;break e}ue=C.return}}if(je=d,ei(),sn&&typeof sn.onPostCommitFiberRoot=="function")try{sn.onPostCommitFiberRoot(qi,n)}catch{}c=!0}return c}finally{be=a,Tn.transition=s}}return!1}function dg(n,s,a){s=ho(a,s),s=Pm(n,s,1),n=ni(n,s,1),s=Gt(),n!==null&&(qr(n,1,s),en(n,s))}function nt(n,s,a){if(n.tag===3)dg(n,n,a);else for(;s!==null;){if(s.tag===3){dg(s,n,a);break}else if(s.tag===1){var c=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(ii===null||!ii.has(c))){n=ho(a,n),n=Nm(s,n,1),s=ni(s,n,1),n=Gt(),s!==null&&(qr(s,1,n),en(s,n));break}}s=s.return}}function iE(n,s,a){var c=n.pingCache;c!==null&&c.delete(s),s=Gt(),n.pingedLanes|=n.suspendedLanes&a,St===n&&(Pt&a)===a&&(yt===4||yt===3&&(Pt&130023424)===Pt&&500>We()-sd?os(n,0):id|=a),en(n,s)}function fg(n,s){s===0&&((n.mode&1)===0?s=1:(s=Ms,Ms<<=1,(Ms&130023424)===0&&(Ms=4194304)));var a=Gt();n=Cr(n,s),n!==null&&(qr(n,s,a),en(n,a))}function sE(n){var s=n.memoizedState,a=0;s!==null&&(a=s.retryLane),fg(n,a)}function oE(n,s){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(s),fg(n,a)}var pg;pg=function(n,s,a){if(n!==null)if(n.memoizedProps!==s.pendingProps||Yt.current)Jt=!0;else{if((n.lanes&a)===0&&(s.flags&128)===0)return Jt=!1,Gw(n,s,a);Jt=(n.flags&131072)!==0}else Jt=!1,Je&&(s.flags&1048576)!==0&&Gp(s,ou,s.index);switch(s.lanes=0,s.tag){case 2:var c=s.type;Eu(n,s),n=s.pendingProps;var d=ro(s,jt.current);uo(s,a),d=jh(null,s,c,n,d,a);var g=Lh();return s.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,Xt(c)?(g=!0,ru(s)):g=!1,s.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,kh(s),d.updater=_u,s.stateNode=d,d._reactInternals=s,$h(s,c,n,a),s=Gh(null,s,c,!0,g,a)):(s.tag=0,Je&&g&&_h(s),Ht(null,s,d,a),s=s.child),s;case 16:c=s.elementType;e:{switch(Eu(n,s),n=s.pendingProps,d=c._init,c=d(c._payload),s.type=c,d=s.tag=lE(c),n=Ln(c,n),d){case 0:s=Hh(null,s,c,n,a);break e;case 1:s=Um(null,s,c,n,a);break e;case 11:s=Vm(null,s,c,n,a);break e;case 14:s=jm(null,s,c,Ln(c.type,n),a);break e}throw Error(t(306,c,""))}return s;case 0:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:Ln(c,d),Hh(n,s,c,d,a);case 1:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:Ln(c,d),Um(n,s,c,d,a);case 3:e:{if(zm(s),n===null)throw Error(t(387));c=s.pendingProps,g=s.memoizedState,d=g.element,nm(n,s),du(s,c,null,a);var w=s.memoizedState;if(c=w.element,g.isDehydrated)if(g={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},s.updateQueue.baseState=g,s.memoizedState=g,s.flags&256){d=ho(Error(t(423)),s),s=Bm(n,s,c,a,d);break e}else if(c!==d){d=ho(Error(t(424)),s),s=Bm(n,s,c,a,d);break e}else for(cn=Xr(s.stateNode.containerInfo.firstChild),un=s,Je=!0,jn=null,a=em(s,null,c,a),s.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(oo(),c===d){s=xr(n,s,a);break e}Ht(n,s,c,a)}s=s.child}return s;case 5:return sm(s),n===null&&Th(s),c=s.type,d=s.pendingProps,g=n!==null?n.memoizedProps:null,w=d.children,fh(c,d)?w=null:g!==null&&fh(c,g)&&(s.flags|=32),Fm(n,s),Ht(n,s,w,a),s.child;case 6:return n===null&&Th(s),null;case 13:return $m(n,s,a);case 4:return Ph(s,s.stateNode.containerInfo),c=s.pendingProps,n===null?s.child=ao(s,null,c,a):Ht(n,s,c,a),s.child;case 11:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:Ln(c,d),Vm(n,s,c,d,a);case 7:return Ht(n,s,s.pendingProps,a),s.child;case 8:return Ht(n,s,s.pendingProps.children,a),s.child;case 12:return Ht(n,s,s.pendingProps.children,a),s.child;case 10:e:{if(c=s.type._context,d=s.pendingProps,g=s.memoizedProps,w=d.value,He(uu,c._currentValue),c._currentValue=w,g!==null)if(Vn(g.value,w)){if(g.children===d.children&&!Yt.current){s=xr(n,s,a);break e}}else for(g=s.child,g!==null&&(g.return=s);g!==null;){var C=g.dependencies;if(C!==null){w=g.child;for(var k=C.firstContext;k!==null;){if(k.context===c){if(g.tag===1){k=Ar(-1,a&-a),k.tag=2;var B=g.updateQueue;if(B!==null){B=B.shared;var Y=B.pending;Y===null?k.next=k:(k.next=Y.next,Y.next=k),B.pending=k}}g.lanes|=a,k=g.alternate,k!==null&&(k.lanes|=a),xh(g.return,a,s),C.lanes|=a;break}k=k.next}}else if(g.tag===10)w=g.type===s.type?null:g.child;else if(g.tag===18){if(w=g.return,w===null)throw Error(t(341));w.lanes|=a,C=w.alternate,C!==null&&(C.lanes|=a),xh(w,a,s),w=g.sibling}else w=g.child;if(w!==null)w.return=g;else for(w=g;w!==null;){if(w===s){w=null;break}if(g=w.sibling,g!==null){g.return=w.return,w=g;break}w=w.return}g=w}Ht(n,s,d.children,a),s=s.child}return s;case 9:return d=s.type,c=s.pendingProps.children,uo(s,a),d=wn(d),c=c(d),s.flags|=1,Ht(n,s,c,a),s.child;case 14:return c=s.type,d=Ln(c,s.pendingProps),d=Ln(c.type,d),jm(n,s,c,d,a);case 15:return Lm(n,s,s.type,s.pendingProps,a);case 17:return c=s.type,d=s.pendingProps,d=s.elementType===c?d:Ln(c,d),Eu(n,s),s.tag=1,Xt(c)?(n=!0,ru(s)):n=!1,uo(s,a),Rm(s,c,d),$h(s,c,d,a),Gh(null,s,c,!0,n,a);case 19:return Wm(n,s,a);case 22:return Mm(n,s,a)}throw Error(t(156,s.tag))};function mg(n,s){return js(n,s)}function aE(n,s,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function In(n,s,a,c){return new aE(n,s,a,c)}function fd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function lE(n){if(typeof n=="function")return fd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===L)return 11;if(n===Ot)return 14}return 2}function li(n,s){var a=n.alternate;return a===null?(a=In(n.tag,s,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=s,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,s=n.dependencies,a.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function bu(n,s,a,c,d,g){var w=2;if(c=n,typeof n=="function")fd(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case N:return ls(a.children,d,g,s);case A:w=8,d|=8;break;case R:return n=In(12,a,s,d|2),n.elementType=R,n.lanes=g,n;case x:return n=In(13,a,s,d),n.elementType=x,n.lanes=g,n;case rt:return n=In(19,a,s,d),n.elementType=rt,n.lanes=g,n;case Be:return Du(a,d,g,s);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case b:w=10;break e;case V:w=9;break e;case L:w=11;break e;case Ot:w=14;break e;case Vt:w=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return s=In(w,a,s,d),s.elementType=n,s.type=c,s.lanes=g,s}function ls(n,s,a,c){return n=In(7,n,c,s),n.lanes=a,n}function Du(n,s,a,c){return n=In(22,n,c,s),n.elementType=Be,n.lanes=a,n.stateNode={isHidden:!1},n}function pd(n,s,a){return n=In(6,n,null,s),n.lanes=a,n}function md(n,s,a){return s=In(4,n.children!==null?n.children:[],n.key,s),s.lanes=a,s.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},s}function uE(n,s,a,c,d){this.tag=s,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$r(0),this.expirationTimes=$r(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$r(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function gd(n,s,a,c,d,g,w,C,k){return n=new uE(n,s,a,C,k),s===1?(s=1,g===!0&&(s|=8)):s=0,g=In(3,null,null,s),n.current=g,g.stateNode=n,g.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},kh(g),n}function cE(n,s,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Se,key:c==null?null:""+c,children:n,containerInfo:s,implementation:a}}function gg(n){if(!n)return Zr;n=n._reactInternals;e:{if(Rn(n)!==n||n.tag!==1)throw Error(t(170));var s=n;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(Xt(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Xt(a))return qp(n,a,s)}return s}function yg(n,s,a,c,d,g,w,C,k){return n=gd(a,c,!0,n,d,g,w,C,k),n.context=gg(null),a=n.current,c=Gt(),d=oi(a),g=Ar(c,d),g.callback=s??null,ni(a,g,d),n.current.lanes=d,qr(n,d,c),en(n,c),n}function Ou(n,s,a,c){var d=s.current,g=Gt(),w=oi(d);return a=gg(a),s.context===null?s.context=a:s.pendingContext=a,s=Ar(g,w),s.payload={element:n},c=c===void 0?null:c,c!==null&&(s.callback=c),n=ni(d,s,w),n!==null&&(Un(n,d,w,g),hu(n,d,w)),w}function Vu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function vg(n,s){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<s?a:s}}function yd(n,s){vg(n,s),(n=n.alternate)&&vg(n,s)}function hE(){return null}var _g=typeof reportError=="function"?reportError:function(n){console.error(n)};function vd(n){this._internalRoot=n}ju.prototype.render=vd.prototype.render=function(n){var s=this._internalRoot;if(s===null)throw Error(t(409));Ou(n,s,null,null)},ju.prototype.unmount=vd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var s=n.containerInfo;ss(function(){Ou(null,n,null,null)}),s[Er]=null}};function ju(n){this._internalRoot=n}ju.prototype.unstable_scheduleHydration=function(n){if(n){var s=jl();n={blockedOn:null,target:n,priority:s};for(var a=0;a<Kn.length&&s!==0&&s<Kn[a].priority;a++);Kn.splice(a,0,n),a===0&&Fl(n)}};function _d(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Lu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function wg(){}function dE(n,s,a,c,d){if(d){if(typeof c=="function"){var g=c;c=function(){var B=Vu(w);g.call(B)}}var w=yg(s,c,n,0,null,!1,!1,"",wg);return n._reactRootContainer=w,n[Er]=w.current,Ia(n.nodeType===8?n.parentNode:n),ss(),w}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var C=c;c=function(){var B=Vu(k);C.call(B)}}var k=gd(n,0,!1,null,null,!1,!1,"",wg);return n._reactRootContainer=k,n[Er]=k.current,Ia(n.nodeType===8?n.parentNode:n),ss(function(){Ou(s,k,a,c)}),k}function Mu(n,s,a,c,d){var g=a._reactRootContainer;if(g){var w=g;if(typeof d=="function"){var C=d;d=function(){var k=Vu(w);C.call(k)}}Ou(s,w,n,d)}else w=dE(a,s,n,d,c);return Vu(w)}Ol=function(n){switch(n.tag){case 3:var s=n.stateNode;if(s.current.memoizedState.isDehydrated){var a=Br(s.pendingLanes);a!==0&&(Wr(s,a|1),en(s,We()),(je&6)===0&&(mo=We()+500,ei()))}break;case 13:ss(function(){var c=Cr(n,1);if(c!==null){var d=Gt();Un(c,n,1,d)}}),yd(n,1)}},Fs=function(n){if(n.tag===13){var s=Cr(n,134217728);if(s!==null){var a=Gt();Un(s,n,134217728,a)}yd(n,134217728)}},Vl=function(n){if(n.tag===13){var s=oi(n),a=Cr(n,s);if(a!==null){var c=Gt();Un(a,n,s,c)}yd(n,s)}},jl=function(){return be},Ll=function(n,s){var a=be;try{return be=n,s()}finally{be=a}},Ps=function(n,s,a){switch(s){case"input":if(Ko(n,a),s=a.name,a.type==="radio"&&s!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<a.length;s++){var c=a[s];if(c!==n&&c.form===n.form){var d=tu(c);if(!d)throw Error(t(90));Ss(c),Ko(c,d)}}}break;case"textarea":Rs(n,a);break;case"select":s=a.value,s!=null&&fr(n,!!a.multiple,s,!1)}},Fi=cd,ia=ss;var fE={usingClientEntryPoint:!1,Events:[Aa,to,tu,Hn,ra,cd]},Ua={findFiberByHostInstance:Xi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pE={bundleType:Ua.bundleType,version:Ua.version,rendererPackageName:Ua.rendererPackageName,rendererConfig:Ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ne.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=aa(n),n===null?null:n.stateNode},findFiberByHostInstance:Ua.findFiberByHostInstance||hE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fu.isDisabled&&Fu.supportsFiber)try{qi=Fu.inject(pE),sn=Fu}catch{}}return tn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=fE,tn.createPortal=function(n,s){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_d(s))throw Error(t(200));return cE(n,s,null,a)},tn.createRoot=function(n,s){if(!_d(n))throw Error(t(299));var a=!1,c="",d=_g;return s!=null&&(s.unstable_strictMode===!0&&(a=!0),s.identifierPrefix!==void 0&&(c=s.identifierPrefix),s.onRecoverableError!==void 0&&(d=s.onRecoverableError)),s=gd(n,1,!1,null,null,a,!1,c,d),n[Er]=s.current,Ia(n.nodeType===8?n.parentNode:n),new vd(s)},tn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var s=n._reactInternals;if(s===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=aa(s),n=n===null?null:n.stateNode,n},tn.flushSync=function(n){return ss(n)},tn.hydrate=function(n,s,a){if(!Lu(s))throw Error(t(200));return Mu(null,n,s,!0,a)},tn.hydrateRoot=function(n,s,a){if(!_d(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,g="",w=_g;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(g=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),s=yg(s,null,n,1,a??null,d,!1,g,w),n[Er]=s.current,Ia(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[a,d]:s.mutableSourceEagerHydrationData.push(a,d);return new ju(s)},tn.render=function(n,s,a){if(!Lu(s))throw Error(t(200));return Mu(null,n,s,!1,a)},tn.unmountComponentAtNode=function(n){if(!Lu(n))throw Error(t(40));return n._reactRootContainer?(ss(function(){Mu(null,null,n,!1,function(){n._reactRootContainer=null,n[Er]=null})}),!0):!1},tn.unstable_batchedUpdates=cd,tn.unstable_renderSubtreeIntoContainer=function(n,s,a,c){if(!Lu(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Mu(n,s,a,!1,c)},tn.version="18.3.1-next-f1338f8080-20240426",tn}var Rg;function yv(){if(Rg)return Td.exports;Rg=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Td.exports=IE(),Td.exports}var kg;function SE(){if(kg)return Uu;kg=1;var r=yv();return Uu.createRoot=r.createRoot,Uu.hydrateRoot=r.hydrateRoot,Uu}var CE=SE();const AE=mv(CE);yv();/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function el(){return el=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(r[i]=t[i])}return r},el.apply(this,arguments)}var pi;(function(r){r.Pop="POP",r.Push="PUSH",r.Replace="REPLACE"})(pi||(pi={}));const Pg="popstate";function xE(r){r===void 0&&(r={});function e(i,o){let{pathname:l,search:h,hash:f}=i.location;return Ld("",{pathname:l,search:h,hash:f},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function t(i,o){return typeof o=="string"?o:ic(o)}return kE(e,t,null,r)}function dt(r,e){if(r===!1||r===null||typeof r>"u")throw new Error(e)}function gf(r,e){if(!r){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function RE(){return Math.random().toString(36).substr(2,8)}function Ng(r,e){return{usr:r.state,key:r.key,idx:e}}function Ld(r,e,t,i){return t===void 0&&(t=null),el({pathname:typeof r=="string"?r:r.pathname,search:"",hash:""},typeof e=="string"?Vo(e):e,{state:t,key:e&&e.key||i||RE()})}function ic(r){let{pathname:e="/",search:t="",hash:i=""}=r;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),i&&i!=="#"&&(e+=i.charAt(0)==="#"?i:"#"+i),e}function Vo(r){let e={};if(r){let t=r.indexOf("#");t>=0&&(e.hash=r.substr(t),r=r.substr(0,t));let i=r.indexOf("?");i>=0&&(e.search=r.substr(i),r=r.substr(0,i)),r&&(e.pathname=r)}return e}function kE(r,e,t,i){i===void 0&&(i={});let{window:o=document.defaultView,v5Compat:l=!1}=i,h=o.history,f=pi.Pop,p=null,v=E();v==null&&(v=0,h.replaceState(el({},h.state,{idx:v}),""));function E(){return(h.state||{idx:null}).idx}function T(){f=pi.Pop;let O=E(),Z=O==null?null:O-v;v=O,p&&p({action:f,location:$.location,delta:Z})}function S(O,Z){f=pi.Push;let ie=Ld($.location,O,Z);v=E()+1;let re=Ng(ie,v),ne=$.createHref(ie);try{h.pushState(re,"",ne)}catch(Ie){if(Ie instanceof DOMException&&Ie.name==="DataCloneError")throw Ie;o.location.assign(ne)}l&&p&&p({action:f,location:$.location,delta:1})}function P(O,Z){f=pi.Replace;let ie=Ld($.location,O,Z);v=E();let re=Ng(ie,v),ne=$.createHref(ie);h.replaceState(re,"",ne),l&&p&&p({action:f,location:$.location,delta:0})}function z(O){let Z=o.location.origin!=="null"?o.location.origin:o.location.href,ie=typeof O=="string"?O:ic(O);return ie=ie.replace(/ $/,"%20"),dt(Z,"No window.location.(origin|href) available to create URL for href: "+ie),new URL(ie,Z)}let $={get action(){return f},get location(){return r(o,h)},listen(O){if(p)throw new Error("A history only accepts one active listener");return o.addEventListener(Pg,T),p=O,()=>{o.removeEventListener(Pg,T),p=null}},createHref(O){return e(o,O)},createURL:z,encodeLocation(O){let Z=z(O);return{pathname:Z.pathname,search:Z.search,hash:Z.hash}},push:S,replace:P,go(O){return h.go(O)}};return $}var bg;(function(r){r.data="data",r.deferred="deferred",r.redirect="redirect",r.error="error"})(bg||(bg={}));function PE(r,e,t){return t===void 0&&(t="/"),NE(r,e,t)}function NE(r,e,t,i){let o=typeof e=="string"?Vo(e):e,l=yf(o.pathname||"/",t);if(l==null)return null;let h=vv(r);bE(h);let f=null;for(let p=0;f==null&&p<h.length;++p){let v=qE(l);f=zE(h[p],v)}return f}function vv(r,e,t,i){e===void 0&&(e=[]),t===void 0&&(t=[]),i===void 0&&(i="");let o=(l,h,f)=>{let p={relativePath:f===void 0?l.path||"":f,caseSensitive:l.caseSensitive===!0,childrenIndex:h,route:l};p.relativePath.startsWith("/")&&(dt(p.relativePath.startsWith(i),'Absolute route path "'+p.relativePath+'" nested under path '+('"'+i+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),p.relativePath=p.relativePath.slice(i.length));let v=gi([i,p.relativePath]),E=t.concat(p);l.children&&l.children.length>0&&(dt(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+v+'".')),vv(l.children,e,E,v)),!(l.path==null&&!l.index)&&e.push({path:v,score:FE(v,l.index),routesMeta:E})};return r.forEach((l,h)=>{var f;if(l.path===""||!((f=l.path)!=null&&f.includes("?")))o(l,h);else for(let p of _v(l.path))o(l,h,p)}),e}function _v(r){let e=r.split("/");if(e.length===0)return[];let[t,...i]=e,o=t.endsWith("?"),l=t.replace(/\?$/,"");if(i.length===0)return o?[l,""]:[l];let h=_v(i.join("/")),f=[];return f.push(...h.map(p=>p===""?l:[l,p].join("/"))),o&&f.push(...h),f.map(p=>r.startsWith("/")&&p===""?"/":p)}function bE(r){r.sort((e,t)=>e.score!==t.score?t.score-e.score:UE(e.routesMeta.map(i=>i.childrenIndex),t.routesMeta.map(i=>i.childrenIndex)))}const DE=/^:[\w-]+$/,OE=3,VE=2,jE=1,LE=10,ME=-2,Dg=r=>r==="*";function FE(r,e){let t=r.split("/"),i=t.length;return t.some(Dg)&&(i+=ME),e&&(i+=VE),t.filter(o=>!Dg(o)).reduce((o,l)=>o+(DE.test(l)?OE:l===""?jE:LE),i)}function UE(r,e){return r.length===e.length&&r.slice(0,-1).every((i,o)=>i===e[o])?r[r.length-1]-e[e.length-1]:0}function zE(r,e,t){let{routesMeta:i}=r,o={},l="/",h=[];for(let f=0;f<i.length;++f){let p=i[f],v=f===i.length-1,E=l==="/"?e:e.slice(l.length)||"/",T=BE({path:p.relativePath,caseSensitive:p.caseSensitive,end:v},E),S=p.route;if(!T)return null;Object.assign(o,T.params),h.push({params:o,pathname:gi([l,T.pathname]),pathnameBase:QE(gi([l,T.pathnameBase])),route:S}),T.pathnameBase!=="/"&&(l=gi([l,T.pathnameBase]))}return h}function BE(r,e){typeof r=="string"&&(r={path:r,caseSensitive:!1,end:!0});let[t,i]=$E(r.path,r.caseSensitive,r.end),o=e.match(t);if(!o)return null;let l=o[0],h=l.replace(/(.)\/+$/,"$1"),f=o.slice(1);return{params:i.reduce((v,E,T)=>{let{paramName:S,isOptional:P}=E;if(S==="*"){let $=f[T]||"";h=l.slice(0,l.length-$.length).replace(/(.)\/+$/,"$1")}const z=f[T];return P&&!z?v[S]=void 0:v[S]=(z||"").replace(/%2F/g,"/"),v},{}),pathname:l,pathnameBase:h,pattern:r}}function $E(r,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),gf(r==="*"||!r.endsWith("*")||r.endsWith("/*"),'Route path "'+r+'" will be treated as if it were '+('"'+r.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+r.replace(/\*$/,"/*")+'".'));let i=[],o="^"+r.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(h,f,p)=>(i.push({paramName:f,isOptional:p!=null}),p?"/?([^\\/]+)?":"/([^\\/]+)"));return r.endsWith("*")?(i.push({paramName:"*"}),o+=r==="*"||r==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?o+="\\/*$":r!==""&&r!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,e?void 0:"i"),i]}function qE(r){try{return r.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return gf(!1,'The URL path "'+r+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),r}}function yf(r,e){if(e==="/")return r;if(!r.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,i=r.charAt(t);return i&&i!=="/"?null:r.slice(t)||"/"}const WE=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,HE=r=>WE.test(r);function GE(r,e){e===void 0&&(e="/");let{pathname:t,search:i="",hash:o=""}=typeof r=="string"?Vo(r):r,l;if(t)if(HE(t))l=t;else{if(t.includes("//")){let h=t;t=t.replace(/\/\/+/g,"/"),gf(!1,"Pathnames cannot have embedded double slashes - normalizing "+(h+" -> "+t))}t.startsWith("/")?l=Og(t.substring(1),"/"):l=Og(t,e)}else l=e;return{pathname:l,search:YE(i),hash:XE(o)}}function Og(r,e){let t=e.replace(/\/+$/,"").split("/");return r.split("/").forEach(o=>{o===".."?t.length>1&&t.pop():o!=="."&&t.push(o)}),t.length>1?t.join("/"):"/"}function Cd(r,e,t,i){return"Cannot include a '"+r+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(i)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function KE(r){return r.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function wv(r,e){let t=KE(r);return e?t.map((i,o)=>o===t.length-1?i.pathname:i.pathnameBase):t.map(i=>i.pathnameBase)}function Ev(r,e,t,i){i===void 0&&(i=!1);let o;typeof r=="string"?o=Vo(r):(o=el({},r),dt(!o.pathname||!o.pathname.includes("?"),Cd("?","pathname","search",o)),dt(!o.pathname||!o.pathname.includes("#"),Cd("#","pathname","hash",o)),dt(!o.search||!o.search.includes("#"),Cd("#","search","hash",o)));let l=r===""||o.pathname==="",h=l?"/":o.pathname,f;if(h==null)f=t;else{let T=e.length-1;if(!i&&h.startsWith("..")){let S=h.split("/");for(;S[0]==="..";)S.shift(),T-=1;o.pathname=S.join("/")}f=T>=0?e[T]:"/"}let p=GE(o,f),v=h&&h!=="/"&&h.endsWith("/"),E=(l||h===".")&&t.endsWith("/");return!p.pathname.endsWith("/")&&(v||E)&&(p.pathname+="/"),p}const gi=r=>r.join("/").replace(/\/\/+/g,"/"),QE=r=>r.replace(/\/+$/,"").replace(/^\/*/,"/"),YE=r=>!r||r==="?"?"":r.startsWith("?")?r:"?"+r,XE=r=>!r||r==="#"?"":r.startsWith("#")?r:"#"+r;function JE(r){return r!=null&&typeof r.status=="number"&&typeof r.statusText=="string"&&typeof r.internal=="boolean"&&"data"in r}const Tv=["post","put","patch","delete"];new Set(Tv);const ZE=["get",...Tv];new Set(ZE);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function tl(){return tl=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(r[i]=t[i])}return r},tl.apply(this,arguments)}const vf=W.createContext(null),eT=W.createContext(null),_s=W.createContext(null),Ic=W.createContext(null),Pi=W.createContext({outlet:null,matches:[],isDataRoute:!1}),Iv=W.createContext(null);function tT(r,e){let{relative:t}=e===void 0?{}:e;dl()||dt(!1);let{basename:i,navigator:o}=W.useContext(_s),{hash:l,pathname:h,search:f}=Cv(r,{relative:t}),p=h;return i!=="/"&&(p=h==="/"?i:gi([i,h])),o.createHref({pathname:p,search:f,hash:l})}function dl(){return W.useContext(Ic)!=null}function jo(){return dl()||dt(!1),W.useContext(Ic).location}function Sv(r){W.useContext(_s).static||W.useLayoutEffect(r)}function ws(){let{isDataRoute:r}=W.useContext(Pi);return r?mT():nT()}function nT(){dl()||dt(!1);let r=W.useContext(vf),{basename:e,future:t,navigator:i}=W.useContext(_s),{matches:o}=W.useContext(Pi),{pathname:l}=jo(),h=JSON.stringify(wv(o,t.v7_relativeSplatPath)),f=W.useRef(!1);return Sv(()=>{f.current=!0}),W.useCallback(function(v,E){if(E===void 0&&(E={}),!f.current)return;if(typeof v=="number"){i.go(v);return}let T=Ev(v,JSON.parse(h),l,E.relative==="path");r==null&&e!=="/"&&(T.pathname=T.pathname==="/"?e:gi([e,T.pathname])),(E.replace?i.replace:i.push)(T,E.state,E)},[e,i,h,l,r])}function rT(){let{matches:r}=W.useContext(Pi),e=r[r.length-1];return e?e.params:{}}function Cv(r,e){let{relative:t}=e===void 0?{}:e,{future:i}=W.useContext(_s),{matches:o}=W.useContext(Pi),{pathname:l}=jo(),h=JSON.stringify(wv(o,i.v7_relativeSplatPath));return W.useMemo(()=>Ev(r,JSON.parse(h),l,t==="path"),[r,h,l,t])}function iT(r,e){return sT(r,e)}function sT(r,e,t,i){dl()||dt(!1);let{navigator:o}=W.useContext(_s),{matches:l}=W.useContext(Pi),h=l[l.length-1],f=h?h.params:{};h&&h.pathname;let p=h?h.pathnameBase:"/";h&&h.route;let v=jo(),E;if(e){var T;let O=typeof e=="string"?Vo(e):e;p==="/"||(T=O.pathname)!=null&&T.startsWith(p)||dt(!1),E=O}else E=v;let S=E.pathname||"/",P=S;if(p!=="/"){let O=p.replace(/^\//,"").split("/");P="/"+S.replace(/^\//,"").split("/").slice(O.length).join("/")}let z=PE(r,{pathname:P}),$=cT(z&&z.map(O=>Object.assign({},O,{params:Object.assign({},f,O.params),pathname:gi([p,o.encodeLocation?o.encodeLocation(O.pathname).pathname:O.pathname]),pathnameBase:O.pathnameBase==="/"?p:gi([p,o.encodeLocation?o.encodeLocation(O.pathnameBase).pathname:O.pathnameBase])})),l,t,i);return e&&$?W.createElement(Ic.Provider,{value:{location:tl({pathname:"/",search:"",hash:"",state:null,key:"default"},E),navigationType:pi.Pop}},$):$}function oT(){let r=pT(),e=JE(r)?r.status+" "+r.statusText:r instanceof Error?r.message:JSON.stringify(r),t=r instanceof Error?r.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return W.createElement(W.Fragment,null,W.createElement("h2",null,"Unexpected Application Error!"),W.createElement("h3",{style:{fontStyle:"italic"}},e),t?W.createElement("pre",{style:o},t):null,null)}const aT=W.createElement(oT,null);class lT extends W.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?W.createElement(Pi.Provider,{value:this.props.routeContext},W.createElement(Iv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function uT(r){let{routeContext:e,match:t,children:i}=r,o=W.useContext(vf);return o&&o.static&&o.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=t.route.id),W.createElement(Pi.Provider,{value:e},i)}function cT(r,e,t,i){var o;if(e===void 0&&(e=[]),t===void 0&&(t=null),i===void 0&&(i=null),r==null){var l;if(!t)return null;if(t.errors)r=t.matches;else if((l=i)!=null&&l.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)r=t.matches;else return null}let h=r,f=(o=t)==null?void 0:o.errors;if(f!=null){let E=h.findIndex(T=>T.route.id&&(f==null?void 0:f[T.route.id])!==void 0);E>=0||dt(!1),h=h.slice(0,Math.min(h.length,E+1))}let p=!1,v=-1;if(t&&i&&i.v7_partialHydration)for(let E=0;E<h.length;E++){let T=h[E];if((T.route.HydrateFallback||T.route.hydrateFallbackElement)&&(v=E),T.route.id){let{loaderData:S,errors:P}=t,z=T.route.loader&&S[T.route.id]===void 0&&(!P||P[T.route.id]===void 0);if(T.route.lazy||z){p=!0,v>=0?h=h.slice(0,v+1):h=[h[0]];break}}}return h.reduceRight((E,T,S)=>{let P,z=!1,$=null,O=null;t&&(P=f&&T.route.id?f[T.route.id]:void 0,$=T.route.errorElement||aT,p&&(v<0&&S===0?(gT("route-fallback"),z=!0,O=null):v===S&&(z=!0,O=T.route.hydrateFallbackElement||null)));let Z=e.concat(h.slice(0,S+1)),ie=()=>{let re;return P?re=$:z?re=O:T.route.Component?re=W.createElement(T.route.Component,null):T.route.element?re=T.route.element:re=E,W.createElement(uT,{match:T,routeContext:{outlet:E,matches:Z,isDataRoute:t!=null},children:re})};return t&&(T.route.ErrorBoundary||T.route.errorElement||S===0)?W.createElement(lT,{location:t.location,revalidation:t.revalidation,component:$,error:P,children:ie(),routeContext:{outlet:null,matches:Z,isDataRoute:!0}}):ie()},null)}var Av=(function(r){return r.UseBlocker="useBlocker",r.UseRevalidator="useRevalidator",r.UseNavigateStable="useNavigate",r})(Av||{}),xv=(function(r){return r.UseBlocker="useBlocker",r.UseLoaderData="useLoaderData",r.UseActionData="useActionData",r.UseRouteError="useRouteError",r.UseNavigation="useNavigation",r.UseRouteLoaderData="useRouteLoaderData",r.UseMatches="useMatches",r.UseRevalidator="useRevalidator",r.UseNavigateStable="useNavigate",r.UseRouteId="useRouteId",r})(xv||{});function hT(r){let e=W.useContext(vf);return e||dt(!1),e}function dT(r){let e=W.useContext(eT);return e||dt(!1),e}function fT(r){let e=W.useContext(Pi);return e||dt(!1),e}function Rv(r){let e=fT(),t=e.matches[e.matches.length-1];return t.route.id||dt(!1),t.route.id}function pT(){var r;let e=W.useContext(Iv),t=dT(),i=Rv();return e!==void 0?e:(r=t.errors)==null?void 0:r[i]}function mT(){let{router:r}=hT(Av.UseNavigateStable),e=Rv(xv.UseNavigateStable),t=W.useRef(!1);return Sv(()=>{t.current=!0}),W.useCallback(function(o,l){l===void 0&&(l={}),t.current&&(typeof o=="number"?r.navigate(o):r.navigate(o,tl({fromRouteId:e},l)))},[r,e])}const Vg={};function gT(r,e,t){Vg[r]||(Vg[r]=!0)}function yT(r,e){r==null||r.v7_startTransition,r==null||r.v7_relativeSplatPath}function zn(r){dt(!1)}function vT(r){let{basename:e="/",children:t=null,location:i,navigationType:o=pi.Pop,navigator:l,static:h=!1,future:f}=r;dl()&&dt(!1);let p=e.replace(/^\/*/,"/"),v=W.useMemo(()=>({basename:p,navigator:l,static:h,future:tl({v7_relativeSplatPath:!1},f)}),[p,f,l,h]);typeof i=="string"&&(i=Vo(i));let{pathname:E="/",search:T="",hash:S="",state:P=null,key:z="default"}=i,$=W.useMemo(()=>{let O=yf(E,p);return O==null?null:{location:{pathname:O,search:T,hash:S,state:P,key:z},navigationType:o}},[p,E,T,S,P,z,o]);return $==null?null:W.createElement(_s.Provider,{value:v},W.createElement(Ic.Provider,{children:t,value:$}))}function _T(r){let{children:e,location:t}=r;return iT(Md(e),t)}new Promise(()=>{});function Md(r,e){e===void 0&&(e=[]);let t=[];return W.Children.forEach(r,(i,o)=>{if(!W.isValidElement(i))return;let l=[...e,o];if(i.type===W.Fragment){t.push.apply(t,Md(i.props.children,l));return}i.type!==zn&&dt(!1),!i.props.index||!i.props.children||dt(!1);let h={id:i.props.id||l.join("-"),caseSensitive:i.props.caseSensitive,element:i.props.element,Component:i.props.Component,index:i.props.index,path:i.props.path,loader:i.props.loader,action:i.props.action,errorElement:i.props.errorElement,ErrorBoundary:i.props.ErrorBoundary,hasErrorBoundary:i.props.ErrorBoundary!=null||i.props.errorElement!=null,shouldRevalidate:i.props.shouldRevalidate,handle:i.props.handle,lazy:i.props.lazy};i.props.children&&(h.children=Md(i.props.children,l)),t.push(h)}),t}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Fd(){return Fd=Object.assign?Object.assign.bind():function(r){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(r[i]=t[i])}return r},Fd.apply(this,arguments)}function wT(r,e){if(r==null)return{};var t={},i=Object.keys(r),o,l;for(l=0;l<i.length;l++)o=i[l],!(e.indexOf(o)>=0)&&(t[o]=r[o]);return t}function ET(r){return!!(r.metaKey||r.altKey||r.ctrlKey||r.shiftKey)}function TT(r,e){return r.button===0&&(!e||e==="_self")&&!ET(r)}function Ud(r){return r===void 0&&(r=""),new URLSearchParams(typeof r=="string"||Array.isArray(r)||r instanceof URLSearchParams?r:Object.keys(r).reduce((e,t)=>{let i=r[t];return e.concat(Array.isArray(i)?i.map(o=>[t,o]):[[t,i]])},[]))}function IT(r,e){let t=Ud(r);return e&&e.forEach((i,o)=>{t.has(o)||e.getAll(o).forEach(l=>{t.append(o,l)})}),t}const ST=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],CT="6";try{window.__reactRouterVersion=CT}catch{}const AT="startTransition",jg=wE[AT];function xT(r){let{basename:e,children:t,future:i,window:o}=r,l=W.useRef();l.current==null&&(l.current=xE({window:o,v5Compat:!0}));let h=l.current,[f,p]=W.useState({action:h.action,location:h.location}),{v7_startTransition:v}=i||{},E=W.useCallback(T=>{v&&jg?jg(()=>p(T)):p(T)},[p,v]);return W.useLayoutEffect(()=>h.listen(E),[h,E]),W.useEffect(()=>yT(i),[i]),W.createElement(vT,{basename:e,children:t,location:f.location,navigationType:f.action,navigator:h,future:i})}const RT=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",kT=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Pe=W.forwardRef(function(e,t){let{onClick:i,relative:o,reloadDocument:l,replace:h,state:f,target:p,to:v,preventScrollReset:E,viewTransition:T}=e,S=wT(e,ST),{basename:P}=W.useContext(_s),z,$=!1;if(typeof v=="string"&&kT.test(v)&&(z=v,RT))try{let re=new URL(window.location.href),ne=v.startsWith("//")?new URL(re.protocol+v):new URL(v),Ie=yf(ne.pathname,P);ne.origin===re.origin&&Ie!=null?v=Ie+ne.search+ne.hash:$=!0}catch{}let O=tT(v,{relative:o}),Z=PT(v,{replace:h,state:f,target:p,preventScrollReset:E,relative:o,viewTransition:T});function ie(re){i&&i(re),re.defaultPrevented||Z(re)}return W.createElement("a",Fd({},S,{href:z||O,onClick:$||l?i:ie,ref:t,target:p}))});var Lg;(function(r){r.UseScrollRestoration="useScrollRestoration",r.UseSubmit="useSubmit",r.UseSubmitFetcher="useSubmitFetcher",r.UseFetcher="useFetcher",r.useViewTransitionState="useViewTransitionState"})(Lg||(Lg={}));var Mg;(function(r){r.UseFetcher="useFetcher",r.UseFetchers="useFetchers",r.UseScrollRestoration="useScrollRestoration"})(Mg||(Mg={}));function PT(r,e){let{target:t,replace:i,state:o,preventScrollReset:l,relative:h,viewTransition:f}=e===void 0?{}:e,p=ws(),v=jo(),E=Cv(r,{relative:h});return W.useCallback(T=>{if(TT(T,t)){T.preventDefault();let S=i!==void 0?i:ic(v)===ic(E);p(r,{replace:S,state:o,preventScrollReset:l,relative:h,viewTransition:f})}},[v,p,E,i,o,t,r,l,h,f])}function NT(r){let e=W.useRef(Ud(r)),t=W.useRef(!1),i=jo(),o=W.useMemo(()=>IT(i.search,t.current?null:e.current),[i.search]),l=ws(),h=W.useCallback((f,p)=>{const v=Ud(typeof f=="function"?f(o):f);t.current=!0,l("?"+v,p)},[l,o]);return[o,h]}const kv=W.createContext(),Pv="ghorer-moshla-cart";function bT(){try{const r=localStorage.getItem(Pv);return r?JSON.parse(r):[]}catch{return[]}}function Nv(r){localStorage.setItem(Pv,JSON.stringify(r))}function DT(r,e){let t;switch(e.type){case"ADD":{const i=`${e.payload.productId}-${e.payload.variantIdx}`;r.find(l=>l.key===i)?t=r.map(l=>l.key===i?{...l,qty:l.qty+(e.payload.qty||1)}:l):t=[...r,{key:i,productId:e.payload.productId,variantIdx:e.payload.variantIdx,qty:e.payload.qty||1,name_en:e.payload.name_en,name_bn:e.payload.name_bn,size:e.payload.size,unit:e.payload.unit,price:e.payload.price,image:e.payload.image}];break}case"REMOVE":t=r.filter(i=>i.key!==e.payload);break;case"UPDATE_QTY":t=r.map(i=>i.key===e.payload.key?{...i,qty:Math.max(1,e.payload.qty)}:i);break;case"CLEAR":t=[];break;default:return r}return Nv(t),t}function OT({children:r}){const[e,t]=W.useReducer(DT,[],bT);W.useEffect(()=>{Nv(e)},[e]);const i=(v,E,T=1)=>{const S=v.variants[E];t({type:"ADD",payload:{productId:v.id,variantIdx:E,qty:T,name_en:v.name_en,name_bn:v.name_bn,size:S.size,unit:S.unit,price:S.price,image:S.image}})},o=v=>t({type:"REMOVE",payload:v}),l=(v,E)=>t({type:"UPDATE_QTY",payload:{key:v,qty:E}}),h=()=>t({type:"CLEAR"}),f=e.reduce((v,E)=>v+E.qty,0),p=e.reduce((v,E)=>v+E.price*E.qty,0);return y.jsx(kv.Provider,{value:{cart:e,addToCart:i,removeFromCart:o,updateQty:l,clearCart:h,cartCount:f,cartTotal:p},children:r})}function Lo(){const r=W.useContext(kv);if(!r)throw new Error("useCart must be used within CartProvider");return r}const bv=W.createContext(),Dv="ghorer-moshla-wishlist";function VT(){try{const r=localStorage.getItem(Dv);return r?JSON.parse(r):[]}catch{return[]}}function jT({children:r}){const[e,t]=W.useState(VT);W.useEffect(()=>{localStorage.setItem(Dv,JSON.stringify(e))},[e]);const i=l=>{t(h=>h.includes(l)?h.filter(f=>f!==l):[...h,l])},o=l=>e.includes(l);return y.jsx(bv.Provider,{value:{wishlist:e,toggleWishlist:i,isWishlisted:o},children:r})}function _f(){const r=W.useContext(bv);if(!r)throw new Error("useWishlist must be used within WishlistProvider");return r}const Ov=W.createContext();let LT=0;function MT({children:r}){const[e,t]=W.useState([]),i=W.useCallback((l,h="success")=>{const f=++LT;t(p=>[...p,{id:f,message:l,type:h}]),setTimeout(()=>{t(p=>p.filter(v=>v.id!==f))},2500)},[]),o=W.useCallback(l=>{t(h=>h.filter(f=>f.id!==l))},[]);return y.jsx(Ov.Provider,{value:{toasts:e,addToast:i,removeToast:o},children:r})}function cr(){const r=W.useContext(Ov);if(!r)throw new Error("useToast must be used within ToastProvider");return r}const FT=()=>{};var Fg={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vv=function(r){const e=[];let t=0;for(let i=0;i<r.length;i++){let o=r.charCodeAt(i);o<128?e[t++]=o:o<2048?(e[t++]=o>>6|192,e[t++]=o&63|128):(o&64512)===55296&&i+1<r.length&&(r.charCodeAt(i+1)&64512)===56320?(o=65536+((o&1023)<<10)+(r.charCodeAt(++i)&1023),e[t++]=o>>18|240,e[t++]=o>>12&63|128,e[t++]=o>>6&63|128,e[t++]=o&63|128):(e[t++]=o>>12|224,e[t++]=o>>6&63|128,e[t++]=o&63|128)}return e},UT=function(r){const e=[];let t=0,i=0;for(;t<r.length;){const o=r[t++];if(o<128)e[i++]=String.fromCharCode(o);else if(o>191&&o<224){const l=r[t++];e[i++]=String.fromCharCode((o&31)<<6|l&63)}else if(o>239&&o<365){const l=r[t++],h=r[t++],f=r[t++],p=((o&7)<<18|(l&63)<<12|(h&63)<<6|f&63)-65536;e[i++]=String.fromCharCode(55296+(p>>10)),e[i++]=String.fromCharCode(56320+(p&1023))}else{const l=r[t++],h=r[t++];e[i++]=String.fromCharCode((o&15)<<12|(l&63)<<6|h&63)}}return e.join("")},jv={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,i=[];for(let o=0;o<r.length;o+=3){const l=r[o],h=o+1<r.length,f=h?r[o+1]:0,p=o+2<r.length,v=p?r[o+2]:0,E=l>>2,T=(l&3)<<4|f>>4;let S=(f&15)<<2|v>>6,P=v&63;p||(P=64,h||(S=64)),i.push(t[E],t[T],t[S],t[P])}return i.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(Vv(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):UT(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,i=[];for(let o=0;o<r.length;){const l=t[r.charAt(o++)],f=o<r.length?t[r.charAt(o)]:0;++o;const v=o<r.length?t[r.charAt(o)]:64;++o;const T=o<r.length?t[r.charAt(o)]:64;if(++o,l==null||f==null||v==null||T==null)throw new zT;const S=l<<2|f>>4;if(i.push(S),v!==64){const P=f<<4&240|v>>2;if(i.push(P),T!==64){const z=v<<6&192|T;i.push(z)}}}return i},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class zT extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const BT=function(r){const e=Vv(r);return jv.encodeByteArray(e,!0)},sc=function(r){return BT(r).replace(/\./g,"")},Lv=function(r){try{return jv.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $T(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qT=()=>$T().__FIREBASE_DEFAULTS__,WT=()=>{if(typeof process>"u"||typeof Fg>"u")return;const r=Fg.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},HT=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&Lv(r[1]);return e&&JSON.parse(e)},Sc=()=>{try{return FT()||qT()||WT()||HT()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},Mv=r=>{var e,t;return(t=(e=Sc())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[r]},GT=r=>{const e=Mv(r);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const i=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),i]:[e.substring(0,t),i]},Fv=()=>{var r;return(r=Sc())===null||r===void 0?void 0:r.config},Uv=r=>{var e;return(e=Sc())===null||e===void 0?void 0:e[`_${r}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KT{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,i)=>{t?this.reject(t):this.resolve(i),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,i))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mo(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function zv(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QT(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},i=e||"demo-project",o=r.iat||0,l=r.sub||r.user_id;if(!l)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const h=Object.assign({iss:`https://securetoken.google.com/${i}`,aud:i,iat:o,exp:o+3600,auth_time:o,sub:l,user_id:l,firebase:{sign_in_provider:"custom",identities:{}}},r);return[sc(JSON.stringify(t)),sc(JSON.stringify(h)),""].join(".")}const Ka={};function YT(){const r={prod:[],emulator:[]};for(const e of Object.keys(Ka))Ka[e]?r.emulator.push(e):r.prod.push(e);return r}function XT(r){let e=document.getElementById(r),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",r),t=!0),{created:t,element:e}}let Ug=!1;function Bv(r,e){if(typeof window>"u"||typeof document>"u"||!Mo(window.location.host)||Ka[r]===e||Ka[r]||Ug)return;Ka[r]=e;function t(S){return`__firebase__banner__${S}`}const i="__firebase__banner",l=YT().prod.length>0;function h(){const S=document.getElementById(i);S&&S.remove()}function f(S){S.style.display="flex",S.style.background="#7faaf0",S.style.position="fixed",S.style.bottom="5px",S.style.left="5px",S.style.padding=".5em",S.style.borderRadius="5px",S.style.alignItems="center"}function p(S,P){S.setAttribute("width","24"),S.setAttribute("id",P),S.setAttribute("height","24"),S.setAttribute("viewBox","0 0 24 24"),S.setAttribute("fill","none"),S.style.marginLeft="-6px"}function v(){const S=document.createElement("span");return S.style.cursor="pointer",S.style.marginLeft="16px",S.style.fontSize="24px",S.innerHTML=" &times;",S.onclick=()=>{Ug=!0,h()},S}function E(S,P){S.setAttribute("id",P),S.innerText="Learn more",S.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",S.setAttribute("target","__blank"),S.style.paddingLeft="5px",S.style.textDecoration="underline"}function T(){const S=XT(i),P=t("text"),z=document.getElementById(P)||document.createElement("span"),$=t("learnmore"),O=document.getElementById($)||document.createElement("a"),Z=t("preprendIcon"),ie=document.getElementById(Z)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(S.created){const re=S.element;f(re),E(O,$);const ne=v();p(ie,Z),re.append(ie,z,O,ne),document.body.appendChild(re)}l?(z.innerText="Preview backend disconnected.",ie.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(ie.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,z.innerText="Preview backend running in this workspace."),z.setAttribute("id",P)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",T):T()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $t(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function JT(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test($t())}function ZT(){var r;const e=(r=Sc())===null||r===void 0?void 0:r.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function eI(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function tI(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function nI(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function rI(){const r=$t();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function iI(){return!ZT()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function sI(){try{return typeof indexedDB=="object"}catch{return!1}}function oI(){return new Promise((r,e)=>{try{let t=!0;const i="validate-browser-context-for-indexeddb-analytics-module",o=self.indexedDB.open(i);o.onsuccess=()=>{o.result.close(),t||self.indexedDB.deleteDatabase(i),r(!0)},o.onupgradeneeded=()=>{t=!1},o.onerror=()=>{var l;e(((l=o.error)===null||l===void 0?void 0:l.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aI="FirebaseError";class Lr extends Error{constructor(e,t,i){super(t),this.code=e,this.customData=i,this.name=aI,Object.setPrototypeOf(this,Lr.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,fl.prototype.create)}}class fl{constructor(e,t,i){this.service=e,this.serviceName=t,this.errors=i}create(e,...t){const i=t[0]||{},o=`${this.service}/${e}`,l=this.errors[e],h=l?lI(l,i):"Error",f=`${this.serviceName}: ${h} (${o}).`;return new Lr(o,f,i)}}function lI(r,e){return r.replace(uI,(t,i)=>{const o=e[i];return o!=null?String(o):`<${i}?>`})}const uI=/\{\$([^}]+)}/g;function cI(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function ds(r,e){if(r===e)return!0;const t=Object.keys(r),i=Object.keys(e);for(const o of t){if(!i.includes(o))return!1;const l=r[o],h=e[o];if(zg(l)&&zg(h)){if(!ds(l,h))return!1}else if(l!==h)return!1}for(const o of i)if(!t.includes(o))return!1;return!0}function zg(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pl(r){const e=[];for(const[t,i]of Object.entries(r))Array.isArray(i)?i.forEach(o=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(o))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(i));return e.length?"&"+e.join("&"):""}function $a(r){const e={};return r.replace(/^\?/,"").split("&").forEach(i=>{if(i){const[o,l]=i.split("=");e[decodeURIComponent(o)]=decodeURIComponent(l)}}),e}function qa(r){const e=r.indexOf("?");if(!e)return"";const t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function hI(r,e){const t=new dI(r,e);return t.subscribe.bind(t)}class dI{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(i=>{this.error(i)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,i){let o;if(e===void 0&&t===void 0&&i===void 0)throw new Error("Missing Observer.");fI(e,["next","error","complete"])?o=e:o={next:e,error:t,complete:i},o.next===void 0&&(o.next=Ad),o.error===void 0&&(o.error=Ad),o.complete===void 0&&(o.complete=Ad);const l=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?o.error(this.finalError):o.complete()}catch{}}),this.observers.push(o),l}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(i){typeof console<"u"&&console.error&&console.error(i)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function fI(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function Ad(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wt(r){return r&&r._delegate?r._delegate:r}class fs{constructor(e,t,i){this.name=e,this.instanceFactory=t,this.type=i,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const us="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pI{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const i=new KT;if(this.instancesDeferred.set(t,i),this.isInitialized(t)||this.shouldAutoInitialize())try{const o=this.getOrInitializeService({instanceIdentifier:t});o&&i.resolve(o)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const i=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),o=(t=e==null?void 0:e.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(i)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:i})}catch(l){if(o)return null;throw l}else{if(o)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(gI(e))try{this.getOrInitializeService({instanceIdentifier:us})}catch{}for(const[t,i]of this.instancesDeferred.entries()){const o=this.normalizeInstanceIdentifier(t);try{const l=this.getOrInitializeService({instanceIdentifier:o});i.resolve(l)}catch{}}}}clearInstance(e=us){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=us){return this.instances.has(e)}getOptions(e=us){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,i=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(i))throw Error(`${this.name}(${i}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const o=this.getOrInitializeService({instanceIdentifier:i,options:t});for(const[l,h]of this.instancesDeferred.entries()){const f=this.normalizeInstanceIdentifier(l);i===f&&h.resolve(o)}return o}onInit(e,t){var i;const o=this.normalizeInstanceIdentifier(t),l=(i=this.onInitCallbacks.get(o))!==null&&i!==void 0?i:new Set;l.add(e),this.onInitCallbacks.set(o,l);const h=this.instances.get(o);return h&&e(h,o),()=>{l.delete(e)}}invokeOnInitCallbacks(e,t){const i=this.onInitCallbacks.get(t);if(i)for(const o of i)try{o(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let i=this.instances.get(e);if(!i&&this.component&&(i=this.component.instanceFactory(this.container,{instanceIdentifier:mI(e),options:t}),this.instances.set(e,i),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(i,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,i)}catch{}return i||null}normalizeInstanceIdentifier(e=us){return this.component?this.component.multipleInstances?e:us:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function mI(r){return r===us?void 0:r}function gI(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yI{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new pI(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ke;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(ke||(ke={}));const vI={debug:ke.DEBUG,verbose:ke.VERBOSE,info:ke.INFO,warn:ke.WARN,error:ke.ERROR,silent:ke.SILENT},_I=ke.INFO,wI={[ke.DEBUG]:"log",[ke.VERBOSE]:"log",[ke.INFO]:"info",[ke.WARN]:"warn",[ke.ERROR]:"error"},EI=(r,e,...t)=>{if(e<r.logLevel)return;const i=new Date().toISOString(),o=wI[e];if(o)console[o](`[${i}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class wf{constructor(e){this.name=e,this._logLevel=_I,this._logHandler=EI,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ke))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?vI[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ke.DEBUG,...e),this._logHandler(this,ke.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ke.VERBOSE,...e),this._logHandler(this,ke.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ke.INFO,...e),this._logHandler(this,ke.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ke.WARN,...e),this._logHandler(this,ke.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ke.ERROR,...e),this._logHandler(this,ke.ERROR,...e)}}const TI=(r,e)=>e.some(t=>r instanceof t);let Bg,$g;function II(){return Bg||(Bg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function SI(){return $g||($g=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const $v=new WeakMap,zd=new WeakMap,qv=new WeakMap,xd=new WeakMap,Ef=new WeakMap;function CI(r){const e=new Promise((t,i)=>{const o=()=>{r.removeEventListener("success",l),r.removeEventListener("error",h)},l=()=>{t(yi(r.result)),o()},h=()=>{i(r.error),o()};r.addEventListener("success",l),r.addEventListener("error",h)});return e.then(t=>{t instanceof IDBCursor&&$v.set(t,r)}).catch(()=>{}),Ef.set(e,r),e}function AI(r){if(zd.has(r))return;const e=new Promise((t,i)=>{const o=()=>{r.removeEventListener("complete",l),r.removeEventListener("error",h),r.removeEventListener("abort",h)},l=()=>{t(),o()},h=()=>{i(r.error||new DOMException("AbortError","AbortError")),o()};r.addEventListener("complete",l),r.addEventListener("error",h),r.addEventListener("abort",h)});zd.set(r,e)}let Bd={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return zd.get(r);if(e==="objectStoreNames")return r.objectStoreNames||qv.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return yi(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function xI(r){Bd=r(Bd)}function RI(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const i=r.call(Rd(this),e,...t);return qv.set(i,e.sort?e.sort():[e]),yi(i)}:SI().includes(r)?function(...e){return r.apply(Rd(this),e),yi($v.get(this))}:function(...e){return yi(r.apply(Rd(this),e))}}function kI(r){return typeof r=="function"?RI(r):(r instanceof IDBTransaction&&AI(r),TI(r,II())?new Proxy(r,Bd):r)}function yi(r){if(r instanceof IDBRequest)return CI(r);if(xd.has(r))return xd.get(r);const e=kI(r);return e!==r&&(xd.set(r,e),Ef.set(e,r)),e}const Rd=r=>Ef.get(r);function PI(r,e,{blocked:t,upgrade:i,blocking:o,terminated:l}={}){const h=indexedDB.open(r,e),f=yi(h);return i&&h.addEventListener("upgradeneeded",p=>{i(yi(h.result),p.oldVersion,p.newVersion,yi(h.transaction),p)}),t&&h.addEventListener("blocked",p=>t(p.oldVersion,p.newVersion,p)),f.then(p=>{l&&p.addEventListener("close",()=>l()),o&&p.addEventListener("versionchange",v=>o(v.oldVersion,v.newVersion,v))}).catch(()=>{}),f}const NI=["get","getKey","getAll","getAllKeys","count"],bI=["put","add","delete","clear"],kd=new Map;function qg(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(kd.get(e))return kd.get(e);const t=e.replace(/FromIndex$/,""),i=e!==t,o=bI.includes(t);if(!(t in(i?IDBIndex:IDBObjectStore).prototype)||!(o||NI.includes(t)))return;const l=async function(h,...f){const p=this.transaction(h,o?"readwrite":"readonly");let v=p.store;return i&&(v=v.index(f.shift())),(await Promise.all([v[t](...f),o&&p.done]))[0]};return kd.set(e,l),l}xI(r=>({...r,get:(e,t,i)=>qg(e,t)||r.get(e,t,i),has:(e,t)=>!!qg(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DI{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(OI(t)){const i=t.getImmediate();return`${i.library}/${i.version}`}else return null}).filter(t=>t).join(" ")}}function OI(r){const e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}const $d="@firebase/app",Wg="0.13.2";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dr=new wf("@firebase/app"),VI="@firebase/app-compat",jI="@firebase/analytics-compat",LI="@firebase/analytics",MI="@firebase/app-check-compat",FI="@firebase/app-check",UI="@firebase/auth",zI="@firebase/auth-compat",BI="@firebase/database",$I="@firebase/data-connect",qI="@firebase/database-compat",WI="@firebase/functions",HI="@firebase/functions-compat",GI="@firebase/installations",KI="@firebase/installations-compat",QI="@firebase/messaging",YI="@firebase/messaging-compat",XI="@firebase/performance",JI="@firebase/performance-compat",ZI="@firebase/remote-config",e1="@firebase/remote-config-compat",t1="@firebase/storage",n1="@firebase/storage-compat",r1="@firebase/firestore",i1="@firebase/ai",s1="@firebase/firestore-compat",o1="firebase",a1="11.10.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qd="[DEFAULT]",l1={[$d]:"fire-core",[VI]:"fire-core-compat",[LI]:"fire-analytics",[jI]:"fire-analytics-compat",[FI]:"fire-app-check",[MI]:"fire-app-check-compat",[UI]:"fire-auth",[zI]:"fire-auth-compat",[BI]:"fire-rtdb",[$I]:"fire-data-connect",[qI]:"fire-rtdb-compat",[WI]:"fire-fn",[HI]:"fire-fn-compat",[GI]:"fire-iid",[KI]:"fire-iid-compat",[QI]:"fire-fcm",[YI]:"fire-fcm-compat",[XI]:"fire-perf",[JI]:"fire-perf-compat",[ZI]:"fire-rc",[e1]:"fire-rc-compat",[t1]:"fire-gcs",[n1]:"fire-gcs-compat",[r1]:"fire-fst",[s1]:"fire-fst-compat",[i1]:"fire-vertex","fire-js":"fire-js",[o1]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oc=new Map,u1=new Map,Wd=new Map;function Hg(r,e){try{r.container.addComponent(e)}catch(t){Dr.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function xo(r){const e=r.name;if(Wd.has(e))return Dr.debug(`There were multiple attempts to register component ${e}.`),!1;Wd.set(e,r);for(const t of oc.values())Hg(t,r);for(const t of u1.values())Hg(t,r);return!0}function Tf(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function dn(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const c1={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},vi=new fl("app","Firebase",c1);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h1{constructor(e,t,i){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=i,this.container.addComponent(new fs("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw vi.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fo=a1;function Wv(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const i=Object.assign({name:qd,automaticDataCollectionEnabled:!0},e),o=i.name;if(typeof o!="string"||!o)throw vi.create("bad-app-name",{appName:String(o)});if(t||(t=Fv()),!t)throw vi.create("no-options");const l=oc.get(o);if(l){if(ds(t,l.options)&&ds(i,l.config))return l;throw vi.create("duplicate-app",{appName:o})}const h=new yI(o);for(const p of Wd.values())h.addComponent(p);const f=new h1(t,i,h);return oc.set(o,f),f}function Hv(r=qd){const e=oc.get(r);if(!e&&r===qd&&Fv())return Wv();if(!e)throw vi.create("no-app",{appName:r});return e}function _i(r,e,t){var i;let o=(i=l1[r])!==null&&i!==void 0?i:r;t&&(o+=`-${t}`);const l=o.match(/\s|\//),h=e.match(/\s|\//);if(l||h){const f=[`Unable to register library "${o}" with version "${e}":`];l&&f.push(`library name "${o}" contains illegal characters (whitespace or "/")`),l&&h&&f.push("and"),h&&f.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Dr.warn(f.join(" "));return}xo(new fs(`${o}-version`,()=>({library:o,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d1="firebase-heartbeat-database",f1=1,nl="firebase-heartbeat-store";let Pd=null;function Gv(){return Pd||(Pd=PI(d1,f1,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(nl)}catch(t){console.warn(t)}}}}).catch(r=>{throw vi.create("idb-open",{originalErrorMessage:r.message})})),Pd}async function p1(r){try{const t=(await Gv()).transaction(nl),i=await t.objectStore(nl).get(Kv(r));return await t.done,i}catch(e){if(e instanceof Lr)Dr.warn(e.message);else{const t=vi.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Dr.warn(t.message)}}}async function Gg(r,e){try{const i=(await Gv()).transaction(nl,"readwrite");await i.objectStore(nl).put(e,Kv(r)),await i.done}catch(t){if(t instanceof Lr)Dr.warn(t.message);else{const i=vi.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Dr.warn(i.message)}}}function Kv(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const m1=1024,g1=30;class y1{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new _1(t),this._heartbeatsCachePromise=this._storage.read().then(i=>(this._heartbeatsCache=i,i))}async triggerHeartbeat(){var e,t;try{const o=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),l=Kg();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===l||this._heartbeatsCache.heartbeats.some(h=>h.date===l))return;if(this._heartbeatsCache.heartbeats.push({date:l,agent:o}),this._heartbeatsCache.heartbeats.length>g1){const h=w1(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(h,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(i){Dr.warn(i)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Kg(),{heartbeatsToSend:i,unsentEntries:o}=v1(this._heartbeatsCache.heartbeats),l=sc(JSON.stringify({version:2,heartbeats:i}));return this._heartbeatsCache.lastSentHeartbeatDate=t,o.length>0?(this._heartbeatsCache.heartbeats=o,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),l}catch(t){return Dr.warn(t),""}}}function Kg(){return new Date().toISOString().substring(0,10)}function v1(r,e=m1){const t=[];let i=r.slice();for(const o of r){const l=t.find(h=>h.agent===o.agent);if(l){if(l.dates.push(o.date),Qg(t)>e){l.dates.pop();break}}else if(t.push({agent:o.agent,dates:[o.date]}),Qg(t)>e){t.pop();break}i=i.slice(1)}return{heartbeatsToSend:t,unsentEntries:i}}class _1{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return sI()?oI().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await p1(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const o=await this.read();return Gg(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:o.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const o=await this.read();return Gg(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:o.lastSentHeartbeatDate,heartbeats:[...o.heartbeats,...e.heartbeats]})}else return}}function Qg(r){return sc(JSON.stringify({version:2,heartbeats:r})).length}function w1(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let i=1;i<r.length;i++)r[i].date<t&&(t=r[i].date,e=i);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E1(r){xo(new fs("platform-logger",e=>new DI(e),"PRIVATE")),xo(new fs("heartbeat",e=>new y1(e),"PRIVATE")),_i($d,Wg,r),_i($d,Wg,"esm2017"),_i("fire-js","")}E1("");function If(r,e){var t={};for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&e.indexOf(i)<0&&(t[i]=r[i]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var o=0,i=Object.getOwnPropertySymbols(r);o<i.length;o++)e.indexOf(i[o])<0&&Object.prototype.propertyIsEnumerable.call(r,i[o])&&(t[i[o]]=r[i[o]]);return t}function Qv(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const T1=Qv,Yv=new fl("auth","Firebase",Qv());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ac=new wf("@firebase/auth");function I1(r,...e){ac.logLevel<=ke.WARN&&ac.warn(`Auth (${Fo}): ${r}`,...e)}function Ku(r,...e){ac.logLevel<=ke.ERROR&&ac.error(`Auth (${Fo}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cn(r,...e){throw Cf(r,...e)}function $n(r,...e){return Cf(r,...e)}function Sf(r,e,t){const i=Object.assign(Object.assign({},T1()),{[e]:t});return new fl("auth","Firebase",i).create(e,{appName:r.name})}function br(r){return Sf(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function S1(r,e,t){const i=t;if(!(e instanceof i))throw i.name!==e.constructor.name&&Cn(r,"argument-error"),Sf(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Cf(r,...e){if(typeof r!="string"){const t=e[0],i=[...e.slice(1)];return i[0]&&(i[0].appName=r.name),r._errorFactory.create(t,...i)}return Yv.create(r,...e)}function ve(r,e,...t){if(!r)throw Cf(e,...t)}function Pr(r){const e="INTERNAL ASSERTION FAILED: "+r;throw Ku(e),new Error(e)}function Or(r,e){r||Pr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hd(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.href)||""}function C1(){return Yg()==="http:"||Yg()==="https:"}function Yg(){var r;return typeof self<"u"&&((r=self.location)===null||r===void 0?void 0:r.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function A1(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(C1()||tI()||"connection"in navigator)?navigator.onLine:!0}function x1(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ml{constructor(e,t){this.shortDelay=e,this.longDelay=t,Or(t>e,"Short delay should be less than long delay!"),this.isMobile=JT()||nI()}get(){return A1()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Af(r,e){Or(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xv{static initialize(e,t,i){this.fetchImpl=e,t&&(this.headersImpl=t),i&&(this.responseImpl=i)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Pr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Pr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Pr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R1={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const k1=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],P1=new ml(3e4,6e4);function Ni(r,e){return r.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:r.tenantId}):e}async function Mr(r,e,t,i,o={}){return Jv(r,o,async()=>{let l={},h={};i&&(e==="GET"?h=i:l={body:JSON.stringify(i)});const f=pl(Object.assign({key:r.config.apiKey},h)).slice(1),p=await r._getAdditionalHeaders();p["Content-Type"]="application/json",r.languageCode&&(p["X-Firebase-Locale"]=r.languageCode);const v=Object.assign({method:e,headers:p},l);return eI()||(v.referrerPolicy="no-referrer"),r.emulatorConfig&&Mo(r.emulatorConfig.host)&&(v.credentials="include"),Xv.fetch()(await Zv(r,r.config.apiHost,t,f),v)})}async function Jv(r,e,t){r._canInitEmulator=!1;const i=Object.assign(Object.assign({},R1),e);try{const o=new b1(r),l=await Promise.race([t(),o.promise]);o.clearNetworkTimeout();const h=await l.json();if("needConfirmation"in h)throw zu(r,"account-exists-with-different-credential",h);if(l.ok&&!("errorMessage"in h))return h;{const f=l.ok?h.errorMessage:h.error.message,[p,v]=f.split(" : ");if(p==="FEDERATED_USER_ID_ALREADY_LINKED")throw zu(r,"credential-already-in-use",h);if(p==="EMAIL_EXISTS")throw zu(r,"email-already-in-use",h);if(p==="USER_DISABLED")throw zu(r,"user-disabled",h);const E=i[p]||p.toLowerCase().replace(/[_\s]+/g,"-");if(v)throw Sf(r,E,v);Cn(r,E)}}catch(o){if(o instanceof Lr)throw o;Cn(r,"network-request-failed",{message:String(o)})}}async function gl(r,e,t,i,o={}){const l=await Mr(r,e,t,i,o);return"mfaPendingCredential"in l&&Cn(r,"multi-factor-auth-required",{_serverResponse:l}),l}async function Zv(r,e,t,i){const o=`${e}${t}?${i}`,l=r,h=l.config.emulator?Af(r.config,o):`${r.config.apiScheme}://${o}`;return k1.includes(t)&&(await l._persistenceManagerAvailable,l._getPersistenceType()==="COOKIE")?l._getPersistence()._getFinalTarget(h).toString():h}function N1(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class b1{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,i)=>{this.timer=setTimeout(()=>i($n(this.auth,"network-request-failed")),P1.get())})}}function zu(r,e,t){const i={appName:r.name};t.email&&(i.email=t.email),t.phoneNumber&&(i.phoneNumber=t.phoneNumber);const o=$n(r,e,i);return o.customData._tokenResponse=t,o}function Xg(r){return r!==void 0&&r.enterprise!==void 0}class D1{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return N1(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function O1(r,e){return Mr(r,"GET","/v2/recaptchaConfig",Ni(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function V1(r,e){return Mr(r,"POST","/v1/accounts:delete",e)}async function lc(r,e){return Mr(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qa(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function j1(r,e=!1){const t=wt(r),i=await t.getIdToken(e),o=xf(i);ve(o&&o.exp&&o.auth_time&&o.iat,t.auth,"internal-error");const l=typeof o.firebase=="object"?o.firebase:void 0,h=l==null?void 0:l.sign_in_provider;return{claims:o,token:i,authTime:Qa(Nd(o.auth_time)),issuedAtTime:Qa(Nd(o.iat)),expirationTime:Qa(Nd(o.exp)),signInProvider:h||null,signInSecondFactor:(l==null?void 0:l.sign_in_second_factor)||null}}function Nd(r){return Number(r)*1e3}function xf(r){const[e,t,i]=r.split(".");if(e===void 0||t===void 0||i===void 0)return Ku("JWT malformed, contained fewer than 3 sections"),null;try{const o=Lv(t);return o?JSON.parse(o):(Ku("Failed to decode base64 JWT payload"),null)}catch(o){return Ku("Caught error parsing JWT payload as JSON",o==null?void 0:o.toString()),null}}function Jg(r){const e=xf(r);return ve(e,"internal-error"),ve(typeof e.exp<"u","internal-error"),ve(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ro(r,e,t=!1){if(t)return e;try{return await e}catch(i){throw i instanceof Lr&&L1(i)&&r.auth.currentUser===r&&await r.auth.signOut(),i}}function L1({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M1{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const i=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),i}else{this.errorBackoff=3e4;const o=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,o)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gd{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Qa(this.lastLoginAt),this.creationTime=Qa(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uc(r){var e;const t=r.auth,i=await r.getIdToken(),o=await Ro(r,lc(t,{idToken:i}));ve(o==null?void 0:o.users.length,t,"internal-error");const l=o.users[0];r._notifyReloadListener(l);const h=!((e=l.providerUserInfo)===null||e===void 0)&&e.length?e_(l.providerUserInfo):[],f=U1(r.providerData,h),p=r.isAnonymous,v=!(r.email&&l.passwordHash)&&!(f!=null&&f.length),E=p?v:!1,T={uid:l.localId,displayName:l.displayName||null,photoURL:l.photoUrl||null,email:l.email||null,emailVerified:l.emailVerified||!1,phoneNumber:l.phoneNumber||null,tenantId:l.tenantId||null,providerData:f,metadata:new Gd(l.createdAt,l.lastLoginAt),isAnonymous:E};Object.assign(r,T)}async function F1(r){const e=wt(r);await uc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function U1(r,e){return[...r.filter(i=>!e.some(o=>o.providerId===i.providerId)),...e]}function e_(r){return r.map(e=>{var{providerId:t}=e,i=If(e,["providerId"]);return{providerId:t,uid:i.rawId||"",displayName:i.displayName||null,email:i.email||null,phoneNumber:i.phoneNumber||null,photoURL:i.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function z1(r,e){const t=await Jv(r,{},async()=>{const i=pl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:o,apiKey:l}=r.config,h=await Zv(r,o,"/v1/token",`key=${l}`),f=await r._getAdditionalHeaders();f["Content-Type"]="application/x-www-form-urlencoded";const p={method:"POST",headers:f,body:i};return r.emulatorConfig&&Mo(r.emulatorConfig.host)&&(p.credentials="include"),Xv.fetch()(h,p)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function B1(r,e){return Mr(r,"POST","/v2/accounts:revokeToken",Ni(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eo{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ve(e.idToken,"internal-error"),ve(typeof e.idToken<"u","internal-error"),ve(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Jg(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ve(e.length!==0,"internal-error");const t=Jg(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ve(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:i,refreshToken:o,expiresIn:l}=await z1(e,t);this.updateTokensAndExpiration(i,o,Number(l))}updateTokensAndExpiration(e,t,i){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+i*1e3}static fromJSON(e,t){const{refreshToken:i,accessToken:o,expirationTime:l}=t,h=new Eo;return i&&(ve(typeof i=="string","internal-error",{appName:e}),h.refreshToken=i),o&&(ve(typeof o=="string","internal-error",{appName:e}),h.accessToken=o),l&&(ve(typeof l=="number","internal-error",{appName:e}),h.expirationTime=l),h}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Eo,this.toJSON())}_performRefresh(){return Pr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ci(r,e){ve(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class Bn{constructor(e){var{uid:t,auth:i,stsTokenManager:o}=e,l=If(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new M1(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=i,this.stsTokenManager=o,this.accessToken=o.accessToken,this.displayName=l.displayName||null,this.email=l.email||null,this.emailVerified=l.emailVerified||!1,this.phoneNumber=l.phoneNumber||null,this.photoURL=l.photoURL||null,this.isAnonymous=l.isAnonymous||!1,this.tenantId=l.tenantId||null,this.providerData=l.providerData?[...l.providerData]:[],this.metadata=new Gd(l.createdAt||void 0,l.lastLoginAt||void 0)}async getIdToken(e){const t=await Ro(this,this.stsTokenManager.getToken(this.auth,e));return ve(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return j1(this,e)}reload(){return F1(this)}_assign(e){this!==e&&(ve(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Bn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){ve(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let i=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),i=!0),t&&await uc(this),await this.auth._persistUserIfCurrent(this),i&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(dn(this.auth.app))return Promise.reject(br(this.auth));const e=await this.getIdToken();return await Ro(this,V1(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var i,o,l,h,f,p,v,E;const T=(i=t.displayName)!==null&&i!==void 0?i:void 0,S=(o=t.email)!==null&&o!==void 0?o:void 0,P=(l=t.phoneNumber)!==null&&l!==void 0?l:void 0,z=(h=t.photoURL)!==null&&h!==void 0?h:void 0,$=(f=t.tenantId)!==null&&f!==void 0?f:void 0,O=(p=t._redirectEventId)!==null&&p!==void 0?p:void 0,Z=(v=t.createdAt)!==null&&v!==void 0?v:void 0,ie=(E=t.lastLoginAt)!==null&&E!==void 0?E:void 0,{uid:re,emailVerified:ne,isAnonymous:Ie,providerData:Se,stsTokenManager:N}=t;ve(re&&N,e,"internal-error");const A=Eo.fromJSON(this.name,N);ve(typeof re=="string",e,"internal-error"),ci(T,e.name),ci(S,e.name),ve(typeof ne=="boolean",e,"internal-error"),ve(typeof Ie=="boolean",e,"internal-error"),ci(P,e.name),ci(z,e.name),ci($,e.name),ci(O,e.name),ci(Z,e.name),ci(ie,e.name);const R=new Bn({uid:re,auth:e,email:S,emailVerified:ne,displayName:T,isAnonymous:Ie,photoURL:z,phoneNumber:P,tenantId:$,stsTokenManager:A,createdAt:Z,lastLoginAt:ie});return Se&&Array.isArray(Se)&&(R.providerData=Se.map(b=>Object.assign({},b))),O&&(R._redirectEventId=O),R}static async _fromIdTokenResponse(e,t,i=!1){const o=new Eo;o.updateFromServerResponse(t);const l=new Bn({uid:t.localId,auth:e,stsTokenManager:o,isAnonymous:i});return await uc(l),l}static async _fromGetAccountInfoResponse(e,t,i){const o=t.users[0];ve(o.localId!==void 0,"internal-error");const l=o.providerUserInfo!==void 0?e_(o.providerUserInfo):[],h=!(o.email&&o.passwordHash)&&!(l!=null&&l.length),f=new Eo;f.updateFromIdToken(i);const p=new Bn({uid:o.localId,auth:e,stsTokenManager:f,isAnonymous:h}),v={uid:o.localId,displayName:o.displayName||null,photoURL:o.photoUrl||null,email:o.email||null,emailVerified:o.emailVerified||!1,phoneNumber:o.phoneNumber||null,tenantId:o.tenantId||null,providerData:l,metadata:new Gd(o.createdAt,o.lastLoginAt),isAnonymous:!(o.email&&o.passwordHash)&&!(l!=null&&l.length)};return Object.assign(p,v),p}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zg=new Map;function Nr(r){Or(r instanceof Function,"Expected a class definition");let e=Zg.get(r);return e?(Or(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,Zg.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t_{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}t_.type="NONE";const ey=t_;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qu(r,e,t){return`firebase:${r}:${e}:${t}`}class To{constructor(e,t,i){this.persistence=e,this.auth=t,this.userKey=i;const{config:o,name:l}=this.auth;this.fullUserKey=Qu(this.userKey,o.apiKey,l),this.fullPersistenceKey=Qu("persistence",o.apiKey,l),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await lc(this.auth,{idToken:e}).catch(()=>{});return t?Bn._fromGetAccountInfoResponse(this.auth,t,e):null}return Bn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,i="authUser"){if(!t.length)return new To(Nr(ey),e,i);const o=(await Promise.all(t.map(async v=>{if(await v._isAvailable())return v}))).filter(v=>v);let l=o[0]||Nr(ey);const h=Qu(i,e.config.apiKey,e.name);let f=null;for(const v of t)try{const E=await v._get(h);if(E){let T;if(typeof E=="string"){const S=await lc(e,{idToken:E}).catch(()=>{});if(!S)break;T=await Bn._fromGetAccountInfoResponse(e,S,E)}else T=Bn._fromJSON(e,E);v!==l&&(f=T),l=v;break}}catch{}const p=o.filter(v=>v._shouldAllowMigration);return!l._shouldAllowMigration||!p.length?new To(l,e,i):(l=p[0],f&&await l._set(h,f.toJSON()),await Promise.all(t.map(async v=>{if(v!==l)try{await v._remove(h)}catch{}})),new To(l,e,i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ty(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(s_(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(n_(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(a_(e))return"Blackberry";if(l_(e))return"Webos";if(r_(e))return"Safari";if((e.includes("chrome/")||i_(e))&&!e.includes("edge/"))return"Chrome";if(o_(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,i=r.match(t);if((i==null?void 0:i.length)===2)return i[1]}return"Other"}function n_(r=$t()){return/firefox\//i.test(r)}function r_(r=$t()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function i_(r=$t()){return/crios\//i.test(r)}function s_(r=$t()){return/iemobile/i.test(r)}function o_(r=$t()){return/android/i.test(r)}function a_(r=$t()){return/blackberry/i.test(r)}function l_(r=$t()){return/webos/i.test(r)}function Rf(r=$t()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function $1(r=$t()){var e;return Rf(r)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function q1(){return rI()&&document.documentMode===10}function u_(r=$t()){return Rf(r)||o_(r)||l_(r)||a_(r)||/windows phone/i.test(r)||s_(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function c_(r,e=[]){let t;switch(r){case"Browser":t=ty($t());break;case"Worker":t=`${ty($t())}-${r}`;break;default:t=r}const i=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Fo}/${i}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W1{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const i=l=>new Promise((h,f)=>{try{const p=e(l);h(p)}catch(p){f(p)}});i.onAbort=t,this.queue.push(i);const o=this.queue.length-1;return()=>{this.queue[o]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const i of this.queue)await i(e),i.onAbort&&t.push(i.onAbort)}catch(i){t.reverse();for(const o of t)try{o()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:i==null?void 0:i.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function H1(r,e={}){return Mr(r,"GET","/v2/passwordPolicy",Ni(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G1=6;class K1{constructor(e){var t,i,o,l;const h=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=h.minPasswordLength)!==null&&t!==void 0?t:G1,h.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=h.maxPasswordLength),h.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=h.containsLowercaseCharacter),h.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=h.containsUppercaseCharacter),h.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=h.containsNumericCharacter),h.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=h.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(o=(i=e.allowedNonAlphanumericCharacters)===null||i===void 0?void 0:i.join(""))!==null&&o!==void 0?o:"",this.forceUpgradeOnSignin=(l=e.forceUpgradeOnSignin)!==null&&l!==void 0?l:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,i,o,l,h,f;const p={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,p),this.validatePasswordCharacterOptions(e,p),p.isValid&&(p.isValid=(t=p.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),p.isValid&&(p.isValid=(i=p.meetsMaxPasswordLength)!==null&&i!==void 0?i:!0),p.isValid&&(p.isValid=(o=p.containsLowercaseLetter)!==null&&o!==void 0?o:!0),p.isValid&&(p.isValid=(l=p.containsUppercaseLetter)!==null&&l!==void 0?l:!0),p.isValid&&(p.isValid=(h=p.containsNumericCharacter)!==null&&h!==void 0?h:!0),p.isValid&&(p.isValid=(f=p.containsNonAlphanumericCharacter)!==null&&f!==void 0?f:!0),p}validatePasswordLengthOptions(e,t){const i=this.customStrengthOptions.minPasswordLength,o=this.customStrengthOptions.maxPasswordLength;i&&(t.meetsMinPasswordLength=e.length>=i),o&&(t.meetsMaxPasswordLength=e.length<=o)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let i;for(let o=0;o<e.length;o++)i=e.charAt(o),this.updatePasswordCharacterOptionsStatuses(t,i>="a"&&i<="z",i>="A"&&i<="Z",i>="0"&&i<="9",this.allowedNonAlphanumericCharacters.includes(i))}updatePasswordCharacterOptionsStatuses(e,t,i,o,l){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=i)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=o)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=l))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q1{constructor(e,t,i,o){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=i,this.config=o,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ny(this),this.idTokenSubscription=new ny(this),this.beforeStateQueue=new W1(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Yv,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=o.sdkClientVersion,this._persistenceManagerAvailable=new Promise(l=>this._resolvePersistenceManagerAvailable=l)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Nr(t)),this._initializationPromise=this.queue(async()=>{var i,o,l;if(!this._deleted&&(this.persistenceManager=await To.create(this,e),(i=this._resolvePersistenceManagerAvailable)===null||i===void 0||i.call(this),!this._deleted)){if(!((o=this._popupRedirectResolver)===null||o===void 0)&&o._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((l=this.currentUser)===null||l===void 0?void 0:l.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await lc(this,{idToken:e}),i=await Bn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(i)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(dn(this.app)){const h=this.app.settings.authIdToken;return h?new Promise(f=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(h).then(f,f))}):this.directlySetCurrentUser(null)}const i=await this.assertedPersistence.getCurrentUser();let o=i,l=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const h=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,f=o==null?void 0:o._redirectEventId,p=await this.tryRedirectSignIn(e);(!h||h===f)&&(p!=null&&p.user)&&(o=p.user,l=!0)}if(!o)return this.directlySetCurrentUser(null);if(!o._redirectEventId){if(l)try{await this.beforeStateQueue.runMiddleware(o)}catch(h){o=i,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(h))}return o?this.reloadAndSetCurrentUserOrClear(o):this.directlySetCurrentUser(null)}return ve(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===o._redirectEventId?this.directlySetCurrentUser(o):this.reloadAndSetCurrentUserOrClear(o)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await uc(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=x1()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(dn(this.app))return Promise.reject(br(this));const t=e?wt(e):null;return t&&ve(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ve(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return dn(this.app)?Promise.reject(br(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return dn(this.app)?Promise.reject(br(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Nr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await H1(this),t=new K1(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new fl("auth","Firebase",e())}onAuthStateChanged(e,t,i){return this.registerStateListener(this.authStateSubscription,e,t,i)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,i){return this.registerStateListener(this.idTokenSubscription,e,t,i)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const i=this.onAuthStateChanged(()=>{i(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),i={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(i.tenantId=this.tenantId),await B1(this,i)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const i=await this.getOrInitRedirectPersistenceManager(t);return e===null?i.removeCurrentUser():i.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Nr(e)||this._popupRedirectResolver;ve(t,this,"argument-error"),this.redirectPersistenceManager=await To.create(this,[Nr(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,i;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((i=this.redirectUser)===null||i===void 0?void 0:i._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const i=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==i&&(this.lastNotifiedUid=i,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,i,o){if(this._deleted)return()=>{};const l=typeof t=="function"?t:t.next.bind(t);let h=!1;const f=this._isInitialized?Promise.resolve():this._initializationPromise;if(ve(f,this,"internal-error"),f.then(()=>{h||l(this.currentUser)}),typeof t=="function"){const p=e.addObserver(t,i,o);return()=>{h=!0,p()}}else{const p=e.addObserver(t);return()=>{h=!0,p()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ve(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=c_(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const i=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());i&&(t["X-Firebase-Client"]=i);const o=await this._getAppCheckToken();return o&&(t["X-Firebase-AppCheck"]=o),t}async _getAppCheckToken(){var e;if(dn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t!=null&&t.error&&I1(`Error while retrieving App Check token: ${t.error}`),t==null?void 0:t.token}}function bi(r){return wt(r)}class ny{constructor(e){this.auth=e,this.observer=null,this.addObserver=hI(t=>this.observer=t)}get next(){return ve(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Cc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Y1(r){Cc=r}function h_(r){return Cc.loadJS(r)}function X1(){return Cc.recaptchaEnterpriseScript}function J1(){return Cc.gapiScript}function Z1(r){return`__${r}${Math.floor(Math.random()*1e6)}`}class eS{constructor(){this.enterprise=new tS}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class tS{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}const nS="recaptcha-enterprise",d_="NO_RECAPTCHA";class rS{constructor(e){this.type=nS,this.auth=bi(e)}async verify(e="verify",t=!1){async function i(l){if(!t){if(l.tenantId==null&&l._agentRecaptchaConfig!=null)return l._agentRecaptchaConfig.siteKey;if(l.tenantId!=null&&l._tenantRecaptchaConfigs[l.tenantId]!==void 0)return l._tenantRecaptchaConfigs[l.tenantId].siteKey}return new Promise(async(h,f)=>{O1(l,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(p=>{if(p.recaptchaKey===void 0)f(new Error("recaptcha Enterprise site key undefined"));else{const v=new D1(p);return l.tenantId==null?l._agentRecaptchaConfig=v:l._tenantRecaptchaConfigs[l.tenantId]=v,h(v.siteKey)}}).catch(p=>{f(p)})})}function o(l,h,f){const p=window.grecaptcha;Xg(p)?p.enterprise.ready(()=>{p.enterprise.execute(l,{action:e}).then(v=>{h(v)}).catch(()=>{h(d_)})}):f(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new eS().execute("siteKey",{action:"verify"}):new Promise((l,h)=>{i(this.auth).then(f=>{if(!t&&Xg(window.grecaptcha))o(f,l,h);else{if(typeof window>"u"){h(new Error("RecaptchaVerifier is only supported in browser"));return}let p=X1();p.length!==0&&(p+=f),h_(p).then(()=>{o(f,l,h)}).catch(v=>{h(v)})}}).catch(f=>{h(f)})})}}async function ry(r,e,t,i=!1,o=!1){const l=new rS(r);let h;if(o)h=d_;else try{h=await l.verify(t)}catch{h=await l.verify(t,!0)}const f=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in f){const p=f.phoneEnrollmentInfo.phoneNumber,v=f.phoneEnrollmentInfo.recaptchaToken;Object.assign(f,{phoneEnrollmentInfo:{phoneNumber:p,recaptchaToken:v,captchaResponse:h,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in f){const p=f.phoneSignInInfo.recaptchaToken;Object.assign(f,{phoneSignInInfo:{recaptchaToken:p,captchaResponse:h,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return f}return i?Object.assign(f,{captchaResp:h}):Object.assign(f,{captchaResponse:h}),Object.assign(f,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(f,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),f}async function Kd(r,e,t,i,o){var l;if(!((l=r._getRecaptchaConfig())===null||l===void 0)&&l.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const h=await ry(r,e,t,t==="getOobCode");return i(r,h)}else return i(r,e).catch(async h=>{if(h.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const f=await ry(r,e,t,t==="getOobCode");return i(r,f)}else return Promise.reject(h)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iS(r,e){const t=Tf(r,"auth");if(t.isInitialized()){const o=t.getImmediate(),l=t.getOptions();if(ds(l,e??{}))return o;Cn(o,"already-initialized")}return t.initialize({options:e})}function sS(r,e){const t=(e==null?void 0:e.persistence)||[],i=(Array.isArray(t)?t:[t]).map(Nr);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(i,e==null?void 0:e.popupRedirectResolver)}function oS(r,e,t){const i=bi(r);ve(/^https?:\/\//.test(e),i,"invalid-emulator-scheme");const o=!1,l=f_(e),{host:h,port:f}=aS(e),p=f===null?"":`:${f}`,v={url:`${l}//${h}${p}/`},E=Object.freeze({host:h,port:f,protocol:l.replace(":",""),options:Object.freeze({disableWarnings:o})});if(!i._canInitEmulator){ve(i.config.emulator&&i.emulatorConfig,i,"emulator-config-failed"),ve(ds(v,i.config.emulator)&&ds(E,i.emulatorConfig),i,"emulator-config-failed");return}i.config.emulator=v,i.emulatorConfig=E,i.settings.appVerificationDisabledForTesting=!0,Mo(h)?(zv(`${l}//${h}${p}`),Bv("Auth",!0)):lS()}function f_(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function aS(r){const e=f_(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const i=t[2].split("@").pop()||"",o=/^(\[[^\]]+\])(:|$)/.exec(i);if(o){const l=o[1];return{host:l,port:iy(i.substr(l.length+1))}}else{const[l,h]=i.split(":");return{host:l,port:iy(h)}}}function iy(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function lS(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kf{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Pr("not implemented")}_getIdTokenResponse(e){return Pr("not implemented")}_linkToIdToken(e,t){return Pr("not implemented")}_getReauthenticationResolver(e){return Pr("not implemented")}}async function uS(r,e){return Mr(r,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function cS(r,e){return gl(r,"POST","/v1/accounts:signInWithPassword",Ni(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hS(r,e){return gl(r,"POST","/v1/accounts:signInWithEmailLink",Ni(r,e))}async function dS(r,e){return gl(r,"POST","/v1/accounts:signInWithEmailLink",Ni(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rl extends kf{constructor(e,t,i,o=null){super("password",i),this._email=e,this._password=t,this._tenantId=o}static _fromEmailAndPassword(e,t){return new rl(e,t,"password")}static _fromEmailAndCode(e,t,i=null){return new rl(e,t,"emailLink",i)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Kd(e,t,"signInWithPassword",cS);case"emailLink":return hS(e,{email:this._email,oobCode:this._password});default:Cn(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const i={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Kd(e,i,"signUpPassword",uS);case"emailLink":return dS(e,{idToken:t,email:this._email,oobCode:this._password});default:Cn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Io(r,e){return gl(r,"POST","/v1/accounts:signInWithIdp",Ni(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fS="http://localhost";class ps extends kf{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new ps(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Cn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:i,signInMethod:o}=t,l=If(t,["providerId","signInMethod"]);if(!i||!o)return null;const h=new ps(i,o);return h.idToken=l.idToken||void 0,h.accessToken=l.accessToken||void 0,h.secret=l.secret,h.nonce=l.nonce,h.pendingToken=l.pendingToken||null,h}_getIdTokenResponse(e){const t=this.buildRequest();return Io(e,t)}_linkToIdToken(e,t){const i=this.buildRequest();return i.idToken=t,Io(e,i)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Io(e,t)}buildRequest(){const e={requestUri:fS,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=pl(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pS(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function mS(r){const e=$a(qa(r)).link,t=e?$a(qa(e)).deep_link_id:null,i=$a(qa(r)).deep_link_id;return(i?$a(qa(i)).link:null)||i||t||e||r}class Pf{constructor(e){var t,i,o,l,h,f;const p=$a(qa(e)),v=(t=p.apiKey)!==null&&t!==void 0?t:null,E=(i=p.oobCode)!==null&&i!==void 0?i:null,T=pS((o=p.mode)!==null&&o!==void 0?o:null);ve(v&&E&&T,"argument-error"),this.apiKey=v,this.operation=T,this.code=E,this.continueUrl=(l=p.continueUrl)!==null&&l!==void 0?l:null,this.languageCode=(h=p.lang)!==null&&h!==void 0?h:null,this.tenantId=(f=p.tenantId)!==null&&f!==void 0?f:null}static parseLink(e){const t=mS(e);try{return new Pf(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uo{constructor(){this.providerId=Uo.PROVIDER_ID}static credential(e,t){return rl._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const i=Pf.parseLink(t);return ve(i,"argument-error"),rl._fromEmailAndCode(e,i.code,i.tenantId)}}Uo.PROVIDER_ID="password";Uo.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Uo.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nf{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yl extends Nf{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hi extends yl{constructor(){super("facebook.com")}static credential(e){return ps._fromParams({providerId:hi.PROVIDER_ID,signInMethod:hi.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return hi.credentialFromTaggedObject(e)}static credentialFromError(e){return hi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return hi.credential(e.oauthAccessToken)}catch{return null}}}hi.FACEBOOK_SIGN_IN_METHOD="facebook.com";hi.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr extends yl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ps._fromParams({providerId:kr.PROVIDER_ID,signInMethod:kr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return kr.credentialFromTaggedObject(e)}static credentialFromError(e){return kr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:i}=e;if(!t&&!i)return null;try{return kr.credential(t,i)}catch{return null}}}kr.GOOGLE_SIGN_IN_METHOD="google.com";kr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class di extends yl{constructor(){super("github.com")}static credential(e){return ps._fromParams({providerId:di.PROVIDER_ID,signInMethod:di.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return di.credentialFromTaggedObject(e)}static credentialFromError(e){return di.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return di.credential(e.oauthAccessToken)}catch{return null}}}di.GITHUB_SIGN_IN_METHOD="github.com";di.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fi extends yl{constructor(){super("twitter.com")}static credential(e,t){return ps._fromParams({providerId:fi.PROVIDER_ID,signInMethod:fi.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return fi.credentialFromTaggedObject(e)}static credentialFromError(e){return fi.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:i}=e;if(!t||!i)return null;try{return fi.credential(t,i)}catch{return null}}}fi.TWITTER_SIGN_IN_METHOD="twitter.com";fi.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gS(r,e){return gl(r,"POST","/v1/accounts:signUp",Ni(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ms{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,i,o=!1){const l=await Bn._fromIdTokenResponse(e,i,o),h=sy(i);return new ms({user:l,providerId:h,_tokenResponse:i,operationType:t})}static async _forOperation(e,t,i){await e._updateTokensIfNecessary(i,!0);const o=sy(i);return new ms({user:e,providerId:o,_tokenResponse:i,operationType:t})}}function sy(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cc extends Lr{constructor(e,t,i,o){var l;super(t.code,t.message),this.operationType=i,this.user=o,Object.setPrototypeOf(this,cc.prototype),this.customData={appName:e.name,tenantId:(l=e.tenantId)!==null&&l!==void 0?l:void 0,_serverResponse:t.customData._serverResponse,operationType:i}}static _fromErrorAndOperation(e,t,i,o){return new cc(e,t,i,o)}}function p_(r,e,t,i){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(l=>{throw l.code==="auth/multi-factor-auth-required"?cc._fromErrorAndOperation(r,l,e,i):l})}async function yS(r,e,t=!1){const i=await Ro(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return ms._forOperation(r,"link",i)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vS(r,e,t=!1){const{auth:i}=r;if(dn(i.app))return Promise.reject(br(i));const o="reauthenticate";try{const l=await Ro(r,p_(i,o,e,r),t);ve(l.idToken,i,"internal-error");const h=xf(l.idToken);ve(h,i,"internal-error");const{sub:f}=h;return ve(r.uid===f,i,"user-mismatch"),ms._forOperation(r,o,l)}catch(l){throw(l==null?void 0:l.code)==="auth/user-not-found"&&Cn(i,"user-mismatch"),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function m_(r,e,t=!1){if(dn(r.app))return Promise.reject(br(r));const i="signIn",o=await p_(r,i,e),l=await ms._fromIdTokenResponse(r,i,o);return t||await r._updateCurrentUser(l.user),l}async function _S(r,e){return m_(bi(r),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function g_(r){const e=bi(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function wS(r,e,t){if(dn(r.app))return Promise.reject(br(r));const i=bi(r),h=await Kd(i,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",gS).catch(p=>{throw p.code==="auth/password-does-not-meet-requirements"&&g_(r),p}),f=await ms._fromIdTokenResponse(i,"signIn",h);return await i._updateCurrentUser(f.user),f}function ES(r,e,t){return dn(r.app)?Promise.reject(br(r)):_S(wt(r),Uo.credential(e,t)).catch(async i=>{throw i.code==="auth/password-does-not-meet-requirements"&&g_(r),i})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function TS(r,e){return Mr(r,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function IS(r,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const i=wt(r),l={idToken:await i.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},h=await Ro(i,TS(i.auth,l));i.displayName=h.displayName||null,i.photoURL=h.photoUrl||null;const f=i.providerData.find(({providerId:p})=>p==="password");f&&(f.displayName=i.displayName,f.photoURL=i.photoURL),await i._updateTokensIfNecessary(h)}function SS(r,e,t,i){return wt(r).onIdTokenChanged(e,t,i)}function CS(r,e,t){return wt(r).beforeAuthStateChanged(e,t)}function AS(r,e,t,i){return wt(r).onAuthStateChanged(e,t,i)}function xS(r){return wt(r).signOut()}const hc="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y_{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(hc,"1"),this.storage.removeItem(hc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RS=1e3,kS=10;class v_ extends y_{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=u_(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const i=this.storage.getItem(t),o=this.localCache[t];i!==o&&e(t,o,i)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((h,f,p)=>{this.notifyListeners(h,p)});return}const i=e.key;t?this.detachListener():this.stopPolling();const o=()=>{const h=this.storage.getItem(i);!t&&this.localCache[i]===h||this.notifyListeners(i,h)},l=this.storage.getItem(i);q1()&&l!==e.newValue&&e.newValue!==e.oldValue?setTimeout(o,kS):o()}notifyListeners(e,t){this.localCache[e]=t;const i=this.listeners[e];if(i)for(const o of Array.from(i))o(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,i)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:i}),!0)})},RS)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}v_.type="LOCAL";const PS=v_;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class __ extends y_{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}__.type="SESSION";const w_=__;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NS(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ac{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(o=>o.isListeningto(e));if(t)return t;const i=new Ac(e);return this.receivers.push(i),i}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:i,eventType:o,data:l}=t.data,h=this.handlersMap[o];if(!(h!=null&&h.size))return;t.ports[0].postMessage({status:"ack",eventId:i,eventType:o});const f=Array.from(h).map(async v=>v(t.origin,l)),p=await NS(f);t.ports[0].postMessage({status:"done",eventId:i,eventType:o,response:p})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ac.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bf(r="",e=10){let t="";for(let i=0;i<e;i++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bS{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,i=50){const o=typeof MessageChannel<"u"?new MessageChannel:null;if(!o)throw new Error("connection_unavailable");let l,h;return new Promise((f,p)=>{const v=bf("",20);o.port1.start();const E=setTimeout(()=>{p(new Error("unsupported_event"))},i);h={messageChannel:o,onMessage(T){const S=T;if(S.data.eventId===v)switch(S.data.status){case"ack":clearTimeout(E),l=setTimeout(()=>{p(new Error("timeout"))},3e3);break;case"done":clearTimeout(l),f(S.data.response);break;default:clearTimeout(E),clearTimeout(l),p(new Error("invalid_response"));break}}},this.handlers.add(h),o.port1.addEventListener("message",h.onMessage),this.target.postMessage({eventType:e,eventId:v,data:t},[o.port2])}).finally(()=>{h&&this.removeMessageHandler(h)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rr(){return window}function DS(r){rr().location.href=r}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function E_(){return typeof rr().WorkerGlobalScope<"u"&&typeof rr().importScripts=="function"}async function OS(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function VS(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)===null||r===void 0?void 0:r.controller)||null}function jS(){return E_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T_="firebaseLocalStorageDb",LS=1,dc="firebaseLocalStorage",I_="fbase_key";class vl{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function xc(r,e){return r.transaction([dc],e?"readwrite":"readonly").objectStore(dc)}function MS(){const r=indexedDB.deleteDatabase(T_);return new vl(r).toPromise()}function Qd(){const r=indexedDB.open(T_,LS);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{const i=r.result;try{i.createObjectStore(dc,{keyPath:I_})}catch(o){t(o)}}),r.addEventListener("success",async()=>{const i=r.result;i.objectStoreNames.contains(dc)?e(i):(i.close(),await MS(),e(await Qd()))})})}async function oy(r,e,t){const i=xc(r,!0).put({[I_]:e,value:t});return new vl(i).toPromise()}async function FS(r,e){const t=xc(r,!1).get(e),i=await new vl(t).toPromise();return i===void 0?null:i.value}function ay(r,e){const t=xc(r,!0).delete(e);return new vl(t).toPromise()}const US=800,zS=3;class S_{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Qd(),this.db)}async _withRetries(e){let t=0;for(;;)try{const i=await this._openDb();return await e(i)}catch(i){if(t++>zS)throw i;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return E_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ac._getInstance(jS()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await OS(),!this.activeServiceWorker)return;this.sender=new bS(this.activeServiceWorker);const i=await this.sender._send("ping",{},800);i&&!((e=i[0])===null||e===void 0)&&e.fulfilled&&!((t=i[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||VS()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Qd();return await oy(e,hc,"1"),await ay(e,hc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(i=>oy(i,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(i=>FS(i,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>ay(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(o=>{const l=xc(o,!1).getAll();return new vl(l).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],i=new Set;if(e.length!==0)for(const{fbase_key:o,value:l}of e)i.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(l)&&(this.notifyListeners(o,l),t.push(o));for(const o of Object.keys(this.localCache))this.localCache[o]&&!i.has(o)&&(this.notifyListeners(o,null),t.push(o));return t}notifyListeners(e,t){this.localCache[e]=t;const i=this.listeners[e];if(i)for(const o of Array.from(i))o(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),US)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}S_.type="LOCAL";const BS=S_;new ml(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function C_(r,e){return e?Nr(e):(ve(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Df extends kf{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Io(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Io(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Io(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function $S(r){return m_(r.auth,new Df(r),r.bypassAuthState)}function qS(r){const{auth:e,user:t}=r;return ve(t,e,"internal-error"),vS(t,new Df(r),r.bypassAuthState)}async function WS(r){const{auth:e,user:t}=r;return ve(t,e,"internal-error"),yS(t,new Df(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A_{constructor(e,t,i,o,l=!1){this.auth=e,this.resolver=i,this.user=o,this.bypassAuthState=l,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(i){this.reject(i)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:i,postBody:o,tenantId:l,error:h,type:f}=e;if(h){this.reject(h);return}const p={auth:this.auth,requestUri:t,sessionId:i,tenantId:l||void 0,postBody:o||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(f)(p))}catch(v){this.reject(v)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return $S;case"linkViaPopup":case"linkViaRedirect":return WS;case"reauthViaPopup":case"reauthViaRedirect":return qS;default:Cn(this.auth,"internal-error")}}resolve(e){Or(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Or(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HS=new ml(2e3,1e4);async function GS(r,e,t){if(dn(r.app))return Promise.reject($n(r,"operation-not-supported-in-this-environment"));const i=bi(r);S1(r,e,Nf);const o=C_(i,t);return new cs(i,"signInViaPopup",e,o).executeNotNull()}class cs extends A_{constructor(e,t,i,o,l){super(e,t,o,l),this.provider=i,this.authWindow=null,this.pollId=null,cs.currentPopupAction&&cs.currentPopupAction.cancel(),cs.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ve(e,this.auth,"internal-error"),e}async onExecution(){Or(this.filter.length===1,"Popup operations only handle one event");const e=bf();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject($n(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject($n(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,cs.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,i;if(!((i=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||i===void 0)&&i.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject($n(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,HS.get())};e()}}cs.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const KS="pendingRedirect",Yu=new Map;class QS extends A_{constructor(e,t,i=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,i),this.eventId=null}async execute(){let e=Yu.get(this.auth._key());if(!e){try{const i=await YS(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(i)}catch(t){e=()=>Promise.reject(t)}Yu.set(this.auth._key(),e)}return this.bypassAuthState||Yu.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function YS(r,e){const t=ZS(e),i=JS(r);if(!await i._isAvailable())return!1;const o=await i._get(t)==="true";return await i._remove(t),o}function XS(r,e){Yu.set(r._key(),e)}function JS(r){return Nr(r._redirectPersistence)}function ZS(r){return Qu(KS,r.config.apiKey,r.name)}async function eC(r,e,t=!1){if(dn(r.app))return Promise.reject(br(r));const i=bi(r),o=C_(i,e),h=await new QS(i,o,t).execute();return h&&!t&&(delete h.user._redirectEventId,await i._persistUserIfCurrent(h.user),await i._setRedirectUser(null,e)),h}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tC=600*1e3;class nC{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(i=>{this.isEventForConsumer(e,i)&&(t=!0,this.sendToConsumer(e,i),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!rC(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var i;if(e.error&&!x_(e)){const o=((i=e.error.code)===null||i===void 0?void 0:i.split("auth/")[1])||"internal-error";t.onError($n(this.auth,o))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const i=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&i}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=tC&&this.cachedEventUids.clear(),this.cachedEventUids.has(ly(e))}saveEventToCache(e){this.cachedEventUids.add(ly(e)),this.lastProcessedEventTime=Date.now()}}function ly(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function x_({type:r,error:e}){return r==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function rC(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return x_(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iC(r,e={}){return Mr(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sC=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,oC=/^https?/;async function aC(r){if(r.config.emulator)return;const{authorizedDomains:e}=await iC(r);for(const t of e)try{if(lC(t))return}catch{}Cn(r,"unauthorized-domain")}function lC(r){const e=Hd(),{protocol:t,hostname:i}=new URL(e);if(r.startsWith("chrome-extension://")){const h=new URL(r);return h.hostname===""&&i===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&h.hostname===i}if(!oC.test(t))return!1;if(sC.test(r))return i===r;const o=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+o+"|"+o+")$","i").test(i)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uC=new ml(3e4,6e4);function uy(){const r=rr().___jsl;if(r!=null&&r.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function cC(r){return new Promise((e,t)=>{var i,o,l;function h(){uy(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{uy(),t($n(r,"network-request-failed"))},timeout:uC.get()})}if(!((o=(i=rr().gapi)===null||i===void 0?void 0:i.iframes)===null||o===void 0)&&o.Iframe)e(gapi.iframes.getContext());else if(!((l=rr().gapi)===null||l===void 0)&&l.load)h();else{const f=Z1("iframefcb");return rr()[f]=()=>{gapi.load?h():t($n(r,"network-request-failed"))},h_(`${J1()}?onload=${f}`).catch(p=>t(p))}}).catch(e=>{throw Xu=null,e})}let Xu=null;function hC(r){return Xu=Xu||cC(r),Xu}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dC=new ml(5e3,15e3),fC="__/auth/iframe",pC="emulator/auth/iframe",mC={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},gC=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function yC(r){const e=r.config;ve(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?Af(e,pC):`https://${r.config.authDomain}/${fC}`,i={apiKey:e.apiKey,appName:r.name,v:Fo},o=gC.get(r.config.apiHost);o&&(i.eid=o);const l=r._getFrameworks();return l.length&&(i.fw=l.join(",")),`${t}?${pl(i).slice(1)}`}async function vC(r){const e=await hC(r),t=rr().gapi;return ve(t,r,"internal-error"),e.open({where:document.body,url:yC(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:mC,dontclear:!0},i=>new Promise(async(o,l)=>{await i.restyle({setHideOnLeave:!1});const h=$n(r,"network-request-failed"),f=rr().setTimeout(()=>{l(h)},dC.get());function p(){rr().clearTimeout(f),o(i)}i.ping(p).then(p,()=>{l(h)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _C={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},wC=500,EC=600,TC="_blank",IC="http://localhost";class cy{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function SC(r,e,t,i=wC,o=EC){const l=Math.max((window.screen.availHeight-o)/2,0).toString(),h=Math.max((window.screen.availWidth-i)/2,0).toString();let f="";const p=Object.assign(Object.assign({},_C),{width:i.toString(),height:o.toString(),top:l,left:h}),v=$t().toLowerCase();t&&(f=i_(v)?TC:t),n_(v)&&(e=e||IC,p.scrollbars="yes");const E=Object.entries(p).reduce((S,[P,z])=>`${S}${P}=${z},`,"");if($1(v)&&f!=="_self")return CC(e||"",f),new cy(null);const T=window.open(e||"",f,E);ve(T,r,"popup-blocked");try{T.focus()}catch{}return new cy(T)}function CC(r,e){const t=document.createElement("a");t.href=r,t.target=e;const i=document.createEvent("MouseEvent");i.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AC="__/auth/handler",xC="emulator/auth/handler",RC=encodeURIComponent("fac");async function hy(r,e,t,i,o,l){ve(r.config.authDomain,r,"auth-domain-config-required"),ve(r.config.apiKey,r,"invalid-api-key");const h={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:i,v:Fo,eventId:o};if(e instanceof Nf){e.setDefaultLanguage(r.languageCode),h.providerId=e.providerId||"",cI(e.getCustomParameters())||(h.customParameters=JSON.stringify(e.getCustomParameters()));for(const[E,T]of Object.entries({}))h[E]=T}if(e instanceof yl){const E=e.getScopes().filter(T=>T!=="");E.length>0&&(h.scopes=E.join(","))}r.tenantId&&(h.tid=r.tenantId);const f=h;for(const E of Object.keys(f))f[E]===void 0&&delete f[E];const p=await r._getAppCheckToken(),v=p?`#${RC}=${encodeURIComponent(p)}`:"";return`${kC(r)}?${pl(f).slice(1)}${v}`}function kC({config:r}){return r.emulator?Af(r,xC):`https://${r.authDomain}/${AC}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bd="webStorageSupport";class PC{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=w_,this._completeRedirectFn=eC,this._overrideRedirectResult=XS}async _openPopup(e,t,i,o){var l;Or((l=this.eventManagers[e._key()])===null||l===void 0?void 0:l.manager,"_initialize() not called before _openPopup()");const h=await hy(e,t,i,Hd(),o);return SC(e,h,bf())}async _openRedirect(e,t,i,o){await this._originValidation(e);const l=await hy(e,t,i,Hd(),o);return DS(l),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:o,promise:l}=this.eventManagers[t];return o?Promise.resolve(o):(Or(l,"If manager is not set, promise should be"),l)}const i=this.initAndGetManager(e);return this.eventManagers[t]={promise:i},i.catch(()=>{delete this.eventManagers[t]}),i}async initAndGetManager(e){const t=await vC(e),i=new nC(e);return t.register("authEvent",o=>(ve(o==null?void 0:o.authEvent,e,"invalid-auth-event"),{status:i.onEvent(o.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:i},this.iframes[e._key()]=t,i}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(bd,{type:bd},o=>{var l;const h=(l=o==null?void 0:o[0])===null||l===void 0?void 0:l[bd];h!==void 0&&t(!!h),Cn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=aC(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return u_()||r_()||Rf()}}const NC=PC;var dy="@firebase/auth",fy="1.10.8";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bC{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(i=>{e((i==null?void 0:i.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ve(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DC(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function OC(r){xo(new fs("auth",(e,{options:t})=>{const i=e.getProvider("app").getImmediate(),o=e.getProvider("heartbeat"),l=e.getProvider("app-check-internal"),{apiKey:h,authDomain:f}=i.options;ve(h&&!h.includes(":"),"invalid-api-key",{appName:i.name});const p={apiKey:h,authDomain:f,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:c_(r)},v=new Q1(i,o,l,p);return sS(v,t),v},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,i)=>{e.getProvider("auth-internal").initialize()})),xo(new fs("auth-internal",e=>{const t=bi(e.getProvider("auth").getImmediate());return(i=>new bC(i))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),_i(dy,fy,DC(r)),_i(dy,fy,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VC=300,jC=Uv("authIdTokenMaxAge")||VC;let py=null;const LC=r=>async e=>{const t=e&&await e.getIdTokenResult(),i=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(i&&i>jC)return;const o=t==null?void 0:t.token;py!==o&&(py=o,await fetch(r,{method:o?"POST":"DELETE",headers:o?{Authorization:`Bearer ${o}`}:{}}))};function MC(r=Hv()){const e=Tf(r,"auth");if(e.isInitialized())return e.getImmediate();const t=iS(r,{popupRedirectResolver:NC,persistence:[BS,PS,w_]}),i=Uv("authTokenSyncURL");if(i&&typeof isSecureContext=="boolean"&&isSecureContext){const l=new URL(i,location.origin);if(location.origin===l.origin){const h=LC(l.toString());CS(t,h,()=>h(t.currentUser)),SS(t,f=>h(f))}}const o=Mv("auth");return o&&oS(t,`http://${o}`),t}function FC(){var r,e;return(e=(r=document.getElementsByTagName("head"))===null||r===void 0?void 0:r[0])!==null&&e!==void 0?e:document}Y1({loadJS(r){return new Promise((e,t)=>{const i=document.createElement("script");i.setAttribute("src",r),i.onload=e,i.onerror=o=>{const l=$n("internal-error");l.customData=o,t(l)},i.type="text/javascript",i.charset="UTF-8",FC().appendChild(i)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});OC("Browser");var UC="firebase",zC="11.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */_i(UC,zC,"app");var my=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var wi,R_;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(N,A){function R(){}R.prototype=A.prototype,N.D=A.prototype,N.prototype=new R,N.prototype.constructor=N,N.C=function(b,V,L){for(var x=Array(arguments.length-2),rt=2;rt<arguments.length;rt++)x[rt-2]=arguments[rt];return A.prototype[V].apply(b,x)}}function t(){this.blockSize=-1}function i(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(i,t),i.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function o(N,A,R){R||(R=0);var b=Array(16);if(typeof A=="string")for(var V=0;16>V;++V)b[V]=A.charCodeAt(R++)|A.charCodeAt(R++)<<8|A.charCodeAt(R++)<<16|A.charCodeAt(R++)<<24;else for(V=0;16>V;++V)b[V]=A[R++]|A[R++]<<8|A[R++]<<16|A[R++]<<24;A=N.g[0],R=N.g[1],V=N.g[2];var L=N.g[3],x=A+(L^R&(V^L))+b[0]+3614090360&4294967295;A=R+(x<<7&4294967295|x>>>25),x=L+(V^A&(R^V))+b[1]+3905402710&4294967295,L=A+(x<<12&4294967295|x>>>20),x=V+(R^L&(A^R))+b[2]+606105819&4294967295,V=L+(x<<17&4294967295|x>>>15),x=R+(A^V&(L^A))+b[3]+3250441966&4294967295,R=V+(x<<22&4294967295|x>>>10),x=A+(L^R&(V^L))+b[4]+4118548399&4294967295,A=R+(x<<7&4294967295|x>>>25),x=L+(V^A&(R^V))+b[5]+1200080426&4294967295,L=A+(x<<12&4294967295|x>>>20),x=V+(R^L&(A^R))+b[6]+2821735955&4294967295,V=L+(x<<17&4294967295|x>>>15),x=R+(A^V&(L^A))+b[7]+4249261313&4294967295,R=V+(x<<22&4294967295|x>>>10),x=A+(L^R&(V^L))+b[8]+1770035416&4294967295,A=R+(x<<7&4294967295|x>>>25),x=L+(V^A&(R^V))+b[9]+2336552879&4294967295,L=A+(x<<12&4294967295|x>>>20),x=V+(R^L&(A^R))+b[10]+4294925233&4294967295,V=L+(x<<17&4294967295|x>>>15),x=R+(A^V&(L^A))+b[11]+2304563134&4294967295,R=V+(x<<22&4294967295|x>>>10),x=A+(L^R&(V^L))+b[12]+1804603682&4294967295,A=R+(x<<7&4294967295|x>>>25),x=L+(V^A&(R^V))+b[13]+4254626195&4294967295,L=A+(x<<12&4294967295|x>>>20),x=V+(R^L&(A^R))+b[14]+2792965006&4294967295,V=L+(x<<17&4294967295|x>>>15),x=R+(A^V&(L^A))+b[15]+1236535329&4294967295,R=V+(x<<22&4294967295|x>>>10),x=A+(V^L&(R^V))+b[1]+4129170786&4294967295,A=R+(x<<5&4294967295|x>>>27),x=L+(R^V&(A^R))+b[6]+3225465664&4294967295,L=A+(x<<9&4294967295|x>>>23),x=V+(A^R&(L^A))+b[11]+643717713&4294967295,V=L+(x<<14&4294967295|x>>>18),x=R+(L^A&(V^L))+b[0]+3921069994&4294967295,R=V+(x<<20&4294967295|x>>>12),x=A+(V^L&(R^V))+b[5]+3593408605&4294967295,A=R+(x<<5&4294967295|x>>>27),x=L+(R^V&(A^R))+b[10]+38016083&4294967295,L=A+(x<<9&4294967295|x>>>23),x=V+(A^R&(L^A))+b[15]+3634488961&4294967295,V=L+(x<<14&4294967295|x>>>18),x=R+(L^A&(V^L))+b[4]+3889429448&4294967295,R=V+(x<<20&4294967295|x>>>12),x=A+(V^L&(R^V))+b[9]+568446438&4294967295,A=R+(x<<5&4294967295|x>>>27),x=L+(R^V&(A^R))+b[14]+3275163606&4294967295,L=A+(x<<9&4294967295|x>>>23),x=V+(A^R&(L^A))+b[3]+4107603335&4294967295,V=L+(x<<14&4294967295|x>>>18),x=R+(L^A&(V^L))+b[8]+1163531501&4294967295,R=V+(x<<20&4294967295|x>>>12),x=A+(V^L&(R^V))+b[13]+2850285829&4294967295,A=R+(x<<5&4294967295|x>>>27),x=L+(R^V&(A^R))+b[2]+4243563512&4294967295,L=A+(x<<9&4294967295|x>>>23),x=V+(A^R&(L^A))+b[7]+1735328473&4294967295,V=L+(x<<14&4294967295|x>>>18),x=R+(L^A&(V^L))+b[12]+2368359562&4294967295,R=V+(x<<20&4294967295|x>>>12),x=A+(R^V^L)+b[5]+4294588738&4294967295,A=R+(x<<4&4294967295|x>>>28),x=L+(A^R^V)+b[8]+2272392833&4294967295,L=A+(x<<11&4294967295|x>>>21),x=V+(L^A^R)+b[11]+1839030562&4294967295,V=L+(x<<16&4294967295|x>>>16),x=R+(V^L^A)+b[14]+4259657740&4294967295,R=V+(x<<23&4294967295|x>>>9),x=A+(R^V^L)+b[1]+2763975236&4294967295,A=R+(x<<4&4294967295|x>>>28),x=L+(A^R^V)+b[4]+1272893353&4294967295,L=A+(x<<11&4294967295|x>>>21),x=V+(L^A^R)+b[7]+4139469664&4294967295,V=L+(x<<16&4294967295|x>>>16),x=R+(V^L^A)+b[10]+3200236656&4294967295,R=V+(x<<23&4294967295|x>>>9),x=A+(R^V^L)+b[13]+681279174&4294967295,A=R+(x<<4&4294967295|x>>>28),x=L+(A^R^V)+b[0]+3936430074&4294967295,L=A+(x<<11&4294967295|x>>>21),x=V+(L^A^R)+b[3]+3572445317&4294967295,V=L+(x<<16&4294967295|x>>>16),x=R+(V^L^A)+b[6]+76029189&4294967295,R=V+(x<<23&4294967295|x>>>9),x=A+(R^V^L)+b[9]+3654602809&4294967295,A=R+(x<<4&4294967295|x>>>28),x=L+(A^R^V)+b[12]+3873151461&4294967295,L=A+(x<<11&4294967295|x>>>21),x=V+(L^A^R)+b[15]+530742520&4294967295,V=L+(x<<16&4294967295|x>>>16),x=R+(V^L^A)+b[2]+3299628645&4294967295,R=V+(x<<23&4294967295|x>>>9),x=A+(V^(R|~L))+b[0]+4096336452&4294967295,A=R+(x<<6&4294967295|x>>>26),x=L+(R^(A|~V))+b[7]+1126891415&4294967295,L=A+(x<<10&4294967295|x>>>22),x=V+(A^(L|~R))+b[14]+2878612391&4294967295,V=L+(x<<15&4294967295|x>>>17),x=R+(L^(V|~A))+b[5]+4237533241&4294967295,R=V+(x<<21&4294967295|x>>>11),x=A+(V^(R|~L))+b[12]+1700485571&4294967295,A=R+(x<<6&4294967295|x>>>26),x=L+(R^(A|~V))+b[3]+2399980690&4294967295,L=A+(x<<10&4294967295|x>>>22),x=V+(A^(L|~R))+b[10]+4293915773&4294967295,V=L+(x<<15&4294967295|x>>>17),x=R+(L^(V|~A))+b[1]+2240044497&4294967295,R=V+(x<<21&4294967295|x>>>11),x=A+(V^(R|~L))+b[8]+1873313359&4294967295,A=R+(x<<6&4294967295|x>>>26),x=L+(R^(A|~V))+b[15]+4264355552&4294967295,L=A+(x<<10&4294967295|x>>>22),x=V+(A^(L|~R))+b[6]+2734768916&4294967295,V=L+(x<<15&4294967295|x>>>17),x=R+(L^(V|~A))+b[13]+1309151649&4294967295,R=V+(x<<21&4294967295|x>>>11),x=A+(V^(R|~L))+b[4]+4149444226&4294967295,A=R+(x<<6&4294967295|x>>>26),x=L+(R^(A|~V))+b[11]+3174756917&4294967295,L=A+(x<<10&4294967295|x>>>22),x=V+(A^(L|~R))+b[2]+718787259&4294967295,V=L+(x<<15&4294967295|x>>>17),x=R+(L^(V|~A))+b[9]+3951481745&4294967295,N.g[0]=N.g[0]+A&4294967295,N.g[1]=N.g[1]+(V+(x<<21&4294967295|x>>>11))&4294967295,N.g[2]=N.g[2]+V&4294967295,N.g[3]=N.g[3]+L&4294967295}i.prototype.u=function(N,A){A===void 0&&(A=N.length);for(var R=A-this.blockSize,b=this.B,V=this.h,L=0;L<A;){if(V==0)for(;L<=R;)o(this,N,L),L+=this.blockSize;if(typeof N=="string"){for(;L<A;)if(b[V++]=N.charCodeAt(L++),V==this.blockSize){o(this,b),V=0;break}}else for(;L<A;)if(b[V++]=N[L++],V==this.blockSize){o(this,b),V=0;break}}this.h=V,this.o+=A},i.prototype.v=function(){var N=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);N[0]=128;for(var A=1;A<N.length-8;++A)N[A]=0;var R=8*this.o;for(A=N.length-8;A<N.length;++A)N[A]=R&255,R/=256;for(this.u(N),N=Array(16),A=R=0;4>A;++A)for(var b=0;32>b;b+=8)N[R++]=this.g[A]>>>b&255;return N};function l(N,A){var R=f;return Object.prototype.hasOwnProperty.call(R,N)?R[N]:R[N]=A(N)}function h(N,A){this.h=A;for(var R=[],b=!0,V=N.length-1;0<=V;V--){var L=N[V]|0;b&&L==A||(R[V]=L,b=!1)}this.g=R}var f={};function p(N){return-128<=N&&128>N?l(N,function(A){return new h([A|0],0>A?-1:0)}):new h([N|0],0>N?-1:0)}function v(N){if(isNaN(N)||!isFinite(N))return T;if(0>N)return O(v(-N));for(var A=[],R=1,b=0;N>=R;b++)A[b]=N/R|0,R*=4294967296;return new h(A,0)}function E(N,A){if(N.length==0)throw Error("number format error: empty string");if(A=A||10,2>A||36<A)throw Error("radix out of range: "+A);if(N.charAt(0)=="-")return O(E(N.substring(1),A));if(0<=N.indexOf("-"))throw Error('number format error: interior "-" character');for(var R=v(Math.pow(A,8)),b=T,V=0;V<N.length;V+=8){var L=Math.min(8,N.length-V),x=parseInt(N.substring(V,V+L),A);8>L?(L=v(Math.pow(A,L)),b=b.j(L).add(v(x))):(b=b.j(R),b=b.add(v(x)))}return b}var T=p(0),S=p(1),P=p(16777216);r=h.prototype,r.m=function(){if($(this))return-O(this).m();for(var N=0,A=1,R=0;R<this.g.length;R++){var b=this.i(R);N+=(0<=b?b:4294967296+b)*A,A*=4294967296}return N},r.toString=function(N){if(N=N||10,2>N||36<N)throw Error("radix out of range: "+N);if(z(this))return"0";if($(this))return"-"+O(this).toString(N);for(var A=v(Math.pow(N,6)),R=this,b="";;){var V=ne(R,A).g;R=Z(R,V.j(A));var L=((0<R.g.length?R.g[0]:R.h)>>>0).toString(N);if(R=V,z(R))return L+b;for(;6>L.length;)L="0"+L;b=L+b}},r.i=function(N){return 0>N?0:N<this.g.length?this.g[N]:this.h};function z(N){if(N.h!=0)return!1;for(var A=0;A<N.g.length;A++)if(N.g[A]!=0)return!1;return!0}function $(N){return N.h==-1}r.l=function(N){return N=Z(this,N),$(N)?-1:z(N)?0:1};function O(N){for(var A=N.g.length,R=[],b=0;b<A;b++)R[b]=~N.g[b];return new h(R,~N.h).add(S)}r.abs=function(){return $(this)?O(this):this},r.add=function(N){for(var A=Math.max(this.g.length,N.g.length),R=[],b=0,V=0;V<=A;V++){var L=b+(this.i(V)&65535)+(N.i(V)&65535),x=(L>>>16)+(this.i(V)>>>16)+(N.i(V)>>>16);b=x>>>16,L&=65535,x&=65535,R[V]=x<<16|L}return new h(R,R[R.length-1]&-2147483648?-1:0)};function Z(N,A){return N.add(O(A))}r.j=function(N){if(z(this)||z(N))return T;if($(this))return $(N)?O(this).j(O(N)):O(O(this).j(N));if($(N))return O(this.j(O(N)));if(0>this.l(P)&&0>N.l(P))return v(this.m()*N.m());for(var A=this.g.length+N.g.length,R=[],b=0;b<2*A;b++)R[b]=0;for(b=0;b<this.g.length;b++)for(var V=0;V<N.g.length;V++){var L=this.i(b)>>>16,x=this.i(b)&65535,rt=N.i(V)>>>16,Ot=N.i(V)&65535;R[2*b+2*V]+=x*Ot,ie(R,2*b+2*V),R[2*b+2*V+1]+=L*Ot,ie(R,2*b+2*V+1),R[2*b+2*V+1]+=x*rt,ie(R,2*b+2*V+1),R[2*b+2*V+2]+=L*rt,ie(R,2*b+2*V+2)}for(b=0;b<A;b++)R[b]=R[2*b+1]<<16|R[2*b];for(b=A;b<2*A;b++)R[b]=0;return new h(R,0)};function ie(N,A){for(;(N[A]&65535)!=N[A];)N[A+1]+=N[A]>>>16,N[A]&=65535,A++}function re(N,A){this.g=N,this.h=A}function ne(N,A){if(z(A))throw Error("division by zero");if(z(N))return new re(T,T);if($(N))return A=ne(O(N),A),new re(O(A.g),O(A.h));if($(A))return A=ne(N,O(A)),new re(O(A.g),A.h);if(30<N.g.length){if($(N)||$(A))throw Error("slowDivide_ only works with positive integers.");for(var R=S,b=A;0>=b.l(N);)R=Ie(R),b=Ie(b);var V=Se(R,1),L=Se(b,1);for(b=Se(b,2),R=Se(R,2);!z(b);){var x=L.add(b);0>=x.l(N)&&(V=V.add(R),L=x),b=Se(b,1),R=Se(R,1)}return A=Z(N,V.j(A)),new re(V,A)}for(V=T;0<=N.l(A);){for(R=Math.max(1,Math.floor(N.m()/A.m())),b=Math.ceil(Math.log(R)/Math.LN2),b=48>=b?1:Math.pow(2,b-48),L=v(R),x=L.j(A);$(x)||0<x.l(N);)R-=b,L=v(R),x=L.j(A);z(L)&&(L=S),V=V.add(L),N=Z(N,x)}return new re(V,N)}r.A=function(N){return ne(this,N).h},r.and=function(N){for(var A=Math.max(this.g.length,N.g.length),R=[],b=0;b<A;b++)R[b]=this.i(b)&N.i(b);return new h(R,this.h&N.h)},r.or=function(N){for(var A=Math.max(this.g.length,N.g.length),R=[],b=0;b<A;b++)R[b]=this.i(b)|N.i(b);return new h(R,this.h|N.h)},r.xor=function(N){for(var A=Math.max(this.g.length,N.g.length),R=[],b=0;b<A;b++)R[b]=this.i(b)^N.i(b);return new h(R,this.h^N.h)};function Ie(N){for(var A=N.g.length+1,R=[],b=0;b<A;b++)R[b]=N.i(b)<<1|N.i(b-1)>>>31;return new h(R,N.h)}function Se(N,A){var R=A>>5;A%=32;for(var b=N.g.length-R,V=[],L=0;L<b;L++)V[L]=0<A?N.i(L+R)>>>A|N.i(L+R+1)<<32-A:N.i(L+R);return new h(V,N.h)}i.prototype.digest=i.prototype.v,i.prototype.reset=i.prototype.s,i.prototype.update=i.prototype.u,R_=i,h.prototype.add=h.prototype.add,h.prototype.multiply=h.prototype.j,h.prototype.modulo=h.prototype.A,h.prototype.compare=h.prototype.l,h.prototype.toNumber=h.prototype.m,h.prototype.toString=h.prototype.toString,h.prototype.getBits=h.prototype.i,h.fromNumber=v,h.fromString=E,wi=h}).apply(typeof my<"u"?my:typeof self<"u"?self:typeof window<"u"?window:{});var Bu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var k_,Wa,P_,Ju,Yd,N_,b_,D_;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(u,m,_){return u==Array.prototype||u==Object.prototype||(u[m]=_.value),u};function t(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Bu=="object"&&Bu];for(var m=0;m<u.length;++m){var _=u[m];if(_&&_.Math==Math)return _}throw Error("Cannot find global object")}var i=t(this);function o(u,m){if(m)e:{var _=i;u=u.split(".");for(var I=0;I<u.length-1;I++){var M=u[I];if(!(M in _))break e;_=_[M]}u=u[u.length-1],I=_[u],m=m(I),m!=I&&m!=null&&e(_,u,{configurable:!0,writable:!0,value:m})}}function l(u,m){u instanceof String&&(u+="");var _=0,I=!1,M={next:function(){if(!I&&_<u.length){var q=_++;return{value:m(q,u[q]),done:!1}}return I=!0,{done:!0,value:void 0}}};return M[Symbol.iterator]=function(){return M},M}o("Array.prototype.values",function(u){return u||function(){return l(this,function(m,_){return _})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var h=h||{},f=this||self;function p(u){var m=typeof u;return m=m!="object"?m:u?Array.isArray(u)?"array":m:"null",m=="array"||m=="object"&&typeof u.length=="number"}function v(u){var m=typeof u;return m=="object"&&u!=null||m=="function"}function E(u,m,_){return u.call.apply(u.bind,arguments)}function T(u,m,_){if(!u)throw Error();if(2<arguments.length){var I=Array.prototype.slice.call(arguments,2);return function(){var M=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(M,I),u.apply(m,M)}}return function(){return u.apply(m,arguments)}}function S(u,m,_){return S=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?E:T,S.apply(null,arguments)}function P(u,m){var _=Array.prototype.slice.call(arguments,1);return function(){var I=_.slice();return I.push.apply(I,arguments),u.apply(this,I)}}function z(u,m){function _(){}_.prototype=m.prototype,u.aa=m.prototype,u.prototype=new _,u.prototype.constructor=u,u.Qb=function(I,M,q){for(var ee=Array(arguments.length-2),ze=2;ze<arguments.length;ze++)ee[ze-2]=arguments[ze];return m.prototype[M].apply(I,ee)}}function $(u){const m=u.length;if(0<m){const _=Array(m);for(let I=0;I<m;I++)_[I]=u[I];return _}return[]}function O(u,m){for(let _=1;_<arguments.length;_++){const I=arguments[_];if(p(I)){const M=u.length||0,q=I.length||0;u.length=M+q;for(let ee=0;ee<q;ee++)u[M+ee]=I[ee]}else u.push(I)}}class Z{constructor(m,_){this.i=m,this.j=_,this.h=0,this.g=null}get(){let m;return 0<this.h?(this.h--,m=this.g,this.g=m.next,m.next=null):m=this.i(),m}}function ie(u){return/^[\s\xa0]*$/.test(u)}function re(){var u=f.navigator;return u&&(u=u.userAgent)?u:""}function ne(u){return ne[" "](u),u}ne[" "]=function(){};var Ie=re().indexOf("Gecko")!=-1&&!(re().toLowerCase().indexOf("webkit")!=-1&&re().indexOf("Edge")==-1)&&!(re().indexOf("Trident")!=-1||re().indexOf("MSIE")!=-1)&&re().indexOf("Edge")==-1;function Se(u,m,_){for(const I in u)m.call(_,u[I],I,u)}function N(u,m){for(const _ in u)m.call(void 0,u[_],_,u)}function A(u){const m={};for(const _ in u)m[_]=u[_];return m}const R="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function b(u,m){let _,I;for(let M=1;M<arguments.length;M++){I=arguments[M];for(_ in I)u[_]=I[_];for(let q=0;q<R.length;q++)_=R[q],Object.prototype.hasOwnProperty.call(I,_)&&(u[_]=I[_])}}function V(u){var m=1;u=u.split(":");const _=[];for(;0<m&&u.length;)_.push(u.shift()),m--;return u.length&&_.push(u.join(":")),_}function L(u){f.setTimeout(()=>{throw u},0)}function x(){var u=me;let m=null;return u.g&&(m=u.g,u.g=u.g.next,u.g||(u.h=null),m.next=null),m}class rt{constructor(){this.h=this.g=null}add(m,_){const I=Ot.get();I.set(m,_),this.h?this.h.next=I:this.g=I,this.h=I}}var Ot=new Z(()=>new Vt,u=>u.reset());class Vt{constructor(){this.next=this.g=this.h=null}set(m,_){this.h=m,this.g=_,this.next=null}reset(){this.next=this.g=this.h=null}}let Be,te=!1,me=new rt,le=()=>{const u=f.Promise.resolve(void 0);Be=()=>{u.then(j)}};var j=()=>{for(var u;u=x();){try{u.h.call(u.g)}catch(_){L(_)}var m=Ot;m.j(u),100>m.h&&(m.h++,u.next=m.g,m.g=u)}te=!1};function K(){this.s=this.s,this.C=this.C}K.prototype.s=!1,K.prototype.ma=function(){this.s||(this.s=!0,this.N())},K.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function fe(u,m){this.type=u,this.g=this.target=m,this.defaultPrevented=!1}fe.prototype.h=function(){this.defaultPrevented=!0};var Ce=(function(){if(!f.addEventListener||!Object.defineProperty)return!1;var u=!1,m=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const _=()=>{};f.addEventListener("test",_,m),f.removeEventListener("test",_,m)}catch{}return u})();function xe(u,m){if(fe.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u){var _=this.type=u.type,I=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;if(this.target=u.target||u.srcElement,this.g=m,m=u.relatedTarget){if(Ie){e:{try{ne(m.nodeName);var M=!0;break e}catch{}M=!1}M||(m=null)}}else _=="mouseover"?m=u.fromElement:_=="mouseout"&&(m=u.toElement);this.relatedTarget=m,I?(this.clientX=I.clientX!==void 0?I.clientX:I.pageX,this.clientY=I.clientY!==void 0?I.clientY:I.pageY,this.screenX=I.screenX||0,this.screenY=I.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=typeof u.pointerType=="string"?u.pointerType:De[u.pointerType]||"",this.state=u.state,this.i=u,u.defaultPrevented&&xe.aa.h.call(this)}}z(xe,fe);var De={2:"touch",3:"pen",4:"mouse"};xe.prototype.h=function(){xe.aa.h.call(this);var u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var Me="closure_listenable_"+(1e6*Math.random()|0),Fe=0;function qe(u,m,_,I,M){this.listener=u,this.proxy=null,this.src=m,this.type=_,this.capture=!!I,this.ha=M,this.key=++Fe,this.da=this.fa=!1}function Et(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function hr(u){this.src=u,this.g={},this.h=0}hr.prototype.add=function(u,m,_,I,M){var q=u.toString();u=this.g[q],u||(u=this.g[q]=[],this.h++);var ee=Fr(u,m,I,M);return-1<ee?(m=u[ee],_||(m.fa=!1)):(m=new qe(m,this.src,q,!!I,M),m.fa=_,u.push(m)),m};function Ss(u,m){var _=m.type;if(_ in u.g){var I=u.g[_],M=Array.prototype.indexOf.call(I,m,void 0),q;(q=0<=M)&&Array.prototype.splice.call(I,M,1),q&&(Et(m),u.g[_].length==0&&(delete u.g[_],u.h--))}}function Fr(u,m,_,I){for(var M=0;M<u.length;++M){var q=u[M];if(!q.da&&q.listener==m&&q.capture==!!_&&q.ha==I)return M}return-1}var Vi="closure_lm_"+(1e6*Math.random()|0),Cs={};function Go(u,m,_,I,M){if(Array.isArray(m)){for(var q=0;q<m.length;q++)Go(u,m[q],_,I,M);return null}return _=Yo(_),u&&u[Me]?u.K(m,_,v(I)?!!I.capture:!1,M):Ko(u,m,_,!1,I,M)}function Ko(u,m,_,I,M,q){if(!m)throw Error("Invalid event type");var ee=v(M)?!!M.capture:!!M,ze=xs(u);if(ze||(u[Vi]=ze=new hr(u)),_=ze.add(m,_,I,ee,q),_.proxy)return _;if(I=Cl(),_.proxy=I,I.src=u,I.listener=_,u.addEventListener)Ce||(M=ee),M===void 0&&(M=!1),u.addEventListener(m.toString(),I,M);else if(u.attachEvent)u.attachEvent(fr(m.toString()),I);else if(u.addListener&&u.removeListener)u.addListener(I);else throw Error("addEventListener and attachEvent are unavailable.");return _}function Cl(){function u(_){return m.call(u.src,u.listener,_)}const m=Qo;return u}function As(u,m,_,I,M){if(Array.isArray(m))for(var q=0;q<m.length;q++)As(u,m[q],_,I,M);else I=v(I)?!!I.capture:!!I,_=Yo(_),u&&u[Me]?(u=u.i,m=String(m).toString(),m in u.g&&(q=u.g[m],_=Fr(q,_,I,M),-1<_&&(Et(q[_]),Array.prototype.splice.call(q,_,1),q.length==0&&(delete u.g[m],u.h--)))):u&&(u=xs(u))&&(m=u.g[m.toString()],u=-1,m&&(u=Fr(m,_,I,M)),(_=-1<u?m[u]:null)&&dr(_))}function dr(u){if(typeof u!="number"&&u&&!u.da){var m=u.src;if(m&&m[Me])Ss(m.i,u);else{var _=u.type,I=u.proxy;m.removeEventListener?m.removeEventListener(_,I,u.capture):m.detachEvent?m.detachEvent(fr(_),I):m.addListener&&m.removeListener&&m.removeListener(I),(_=xs(m))?(Ss(_,u),_.h==0&&(_.src=null,m[Vi]=null)):Et(u)}}}function fr(u){return u in Cs?Cs[u]:Cs[u]="on"+u}function Qo(u,m){if(u.da)u=!0;else{m=new xe(m,this);var _=u.listener,I=u.ha||u.src;u.fa&&dr(u),u=_.call(I,m)}return u}function xs(u){return u=u[Vi],u instanceof hr?u:null}var Rs="__closure_events_fn_"+(1e9*Math.random()>>>0);function Yo(u){return typeof u=="function"?u:(u[Rs]||(u[Rs]=function(m){return u.handleEvent(m)}),u[Rs])}function ft(){K.call(this),this.i=new hr(this),this.M=this,this.F=null}z(ft,K),ft.prototype[Me]=!0,ft.prototype.removeEventListener=function(u,m,_,I){As(this,u,m,_,I)};function pt(u,m){var _,I=u.F;if(I)for(_=[];I;I=I.F)_.push(I);if(u=u.M,I=m.type||m,typeof m=="string")m=new fe(m,u);else if(m instanceof fe)m.target=m.target||u;else{var M=m;m=new fe(I,u),b(m,M)}if(M=!0,_)for(var q=_.length-1;0<=q;q--){var ee=m.g=_[q];M=pr(ee,I,!0,m)&&M}if(ee=m.g=u,M=pr(ee,I,!0,m)&&M,M=pr(ee,I,!1,m)&&M,_)for(q=0;q<_.length;q++)ee=m.g=_[q],M=pr(ee,I,!1,m)&&M}ft.prototype.N=function(){if(ft.aa.N.call(this),this.i){var u=this.i,m;for(m in u.g){for(var _=u.g[m],I=0;I<_.length;I++)Et(_[I]);delete u.g[m],u.h--}}this.F=null},ft.prototype.K=function(u,m,_,I){return this.i.add(String(u),m,!1,_,I)},ft.prototype.L=function(u,m,_,I){return this.i.add(String(u),m,!0,_,I)};function pr(u,m,_,I){if(m=u.i.g[String(m)],!m)return!0;m=m.concat();for(var M=!0,q=0;q<m.length;++q){var ee=m[q];if(ee&&!ee.da&&ee.capture==_){var ze=ee.listener,mt=ee.ha||ee.src;ee.fa&&Ss(u.i,ee),M=ze.call(mt,I)!==!1&&M}}return M&&!I.defaultPrevented}function Xo(u,m,_){if(typeof u=="function")_&&(u=S(u,_));else if(u&&typeof u.handleEvent=="function")u=S(u.handleEvent,u);else throw Error("Invalid listener argument");return 2147483647<Number(m)?-1:f.setTimeout(u,m||0)}function Ur(u){u.g=Xo(()=>{u.g=null,u.i&&(u.i=!1,Ur(u))},u.l);const m=u.h;u.h=null,u.m.apply(null,m)}class ji extends K{constructor(m,_){super(),this.m=m,this.l=_,this.h=null,this.i=!1,this.g=null}j(m){this.h=arguments,this.g?this.i=!0:Ur(this)}N(){super.N(),this.g&&(f.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Li(u){K.call(this),this.h=u,this.g={}}z(Li,K);var Jo=[];function Zo(u){Se(u.g,function(m,_){this.g.hasOwnProperty(_)&&dr(m)},u),u.g={}}Li.prototype.N=function(){Li.aa.N.call(this),Zo(this)},Li.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ea=f.JSON.stringify,ta=f.JSON.parse,na=class{stringify(u){return f.JSON.stringify(u,void 0)}parse(u){return f.JSON.parse(u,void 0)}};function Mi(){}Mi.prototype.h=null;function ks(u){return u.h||(u.h=u.i())}function Ps(){}var pn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Wn(){fe.call(this,"d")}z(Wn,fe);function Ns(){fe.call(this,"c")}z(Ns,fe);var Hn={},ra=null;function Fi(){return ra=ra||new ft}Hn.La="serverreachability";function ia(u){fe.call(this,Hn.La,u)}z(ia,fe);function mr(u){const m=Fi();pt(m,new ia(m))}Hn.STAT_EVENT="statevent";function sa(u,m){fe.call(this,Hn.STAT_EVENT,u),this.stat=m}z(sa,fe);function it(u){const m=Fi();pt(m,new sa(m,u))}Hn.Ma="timingevent";function bs(u,m){fe.call(this,Hn.Ma,u),this.size=m}z(bs,fe);function An(u,m){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return f.setTimeout(function(){u()},m)}function Ui(){this.g=!0}Ui.prototype.xa=function(){this.g=!1};function zi(u,m,_,I,M,q){u.info(function(){if(u.g)if(q)for(var ee="",ze=q.split("&"),mt=0;mt<ze.length;mt++){var Oe=ze[mt].split("=");if(1<Oe.length){var Tt=Oe[0];Oe=Oe[1];var at=Tt.split("_");ee=2<=at.length&&at[1]=="type"?ee+(Tt+"="+Oe+"&"):ee+(Tt+"=redacted&")}}else ee=null;else ee=q;return"XMLHTTP REQ ("+I+") [attempt "+M+"]: "+m+`
`+_+`
`+ee})}function Ds(u,m,_,I,M,q,ee){u.info(function(){return"XMLHTTP RESP ("+I+") [ attempt "+M+"]: "+m+`
`+_+`
`+q+" "+ee})}function xn(u,m,_,I){u.info(function(){return"XMLHTTP TEXT ("+m+"): "+Kc(u,_)+(I?" "+I:"")})}function oa(u,m){u.info(function(){return"TIMEOUT: "+m})}Ui.prototype.info=function(){};function Kc(u,m){if(!u.g)return m;if(!m)return null;try{var _=JSON.parse(m);if(_){for(u=0;u<_.length;u++)if(Array.isArray(_[u])){var I=_[u];if(!(2>I.length)){var M=I[1];if(Array.isArray(M)&&!(1>M.length)){var q=M[0];if(q!="noop"&&q!="stop"&&q!="close")for(var ee=1;ee<M.length;ee++)M[ee]=""}}}}return ea(_)}catch{return m}}var Os={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Al={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Rn;function Bi(){}z(Bi,Mi),Bi.prototype.g=function(){return new XMLHttpRequest},Bi.prototype.i=function(){return{}},Rn=new Bi;function kn(u,m,_,I){this.j=u,this.i=m,this.l=_,this.R=I||1,this.U=new Li(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new xl}function xl(){this.i=null,this.g="",this.h=!1}var aa={},Vs={};function js(u,m,_){u.L=1,u.v=Wr(on(m)),u.m=_,u.P=!0,la(u,null)}function la(u,m){u.F=Date.now(),We(u),u.A=on(u.v);var _=u.A,I=u.R;Array.isArray(I)||(I=[String(I)]),Gr(_.i,"t",I),u.C=0,_=u.j.J,u.h=new xl,u.g=Wl(u.j,_?m:null,!u.m),0<u.O&&(u.M=new ji(S(u.Y,u,u.g),u.O)),m=u.U,_=u.g,I=u.ca;var M="readystatechange";Array.isArray(M)||(M&&(Jo[0]=M.toString()),M=Jo);for(var q=0;q<M.length;q++){var ee=Go(_,M[q],I||m.handleEvent,!1,m.h||m);if(!ee)break;m.g[ee.key]=ee}m=u.H?A(u.H):{},u.m?(u.u||(u.u="POST"),m["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.A,u.u,u.m,m)):(u.u="GET",u.g.ea(u.A,u.u,null,m)),mr(),zi(u.i,u.u,u.A,u.l,u.R,u.m)}kn.prototype.ca=function(u){u=u.target;const m=this.M;m&&Qt(u)==3?m.j():this.Y(u)},kn.prototype.Y=function(u){try{if(u==this.g)e:{const at=Qt(this.g);var m=this.g.Ba();const yn=this.g.Z();if(!(3>at)&&(at!=3||this.g&&(this.h.h||this.g.oa()||pa(this.g)))){this.J||at!=4||m==7||(m==8||0>=yn?mr(3):mr(2)),$i(this);var _=this.g.Z();this.X=_;t:if(Rl(this)){var I=pa(this.g);u="";var M=I.length,q=Qt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){mn(this),zr(this);var ee="";break t}this.h.i=new f.TextDecoder}for(m=0;m<M;m++)this.h.h=!0,u+=this.h.i.decode(I[m],{stream:!(q&&m==M-1)});I.length=0,this.h.g+=u,this.C=0,ee=this.h.g}else ee=this.g.oa();if(this.o=_==200,Ds(this.i,this.u,this.A,this.l,this.R,at,_),this.o){if(this.T&&!this.K){t:{if(this.g){var ze,mt=this.g;if((ze=mt.g?mt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!ie(ze)){var Oe=ze;break t}}Oe=null}if(_=Oe)xn(this.i,this.l,_,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ua(this,_);else{this.o=!1,this.s=3,it(12),mn(this),zr(this);break e}}if(this.P){_=!0;let ln;for(;!this.J&&this.C<ee.length;)if(ln=Qc(this,ee),ln==Vs){at==4&&(this.s=4,it(14),_=!1),xn(this.i,this.l,null,"[Incomplete Response]");break}else if(ln==aa){this.s=4,it(15),xn(this.i,this.l,ee,"[Invalid Chunk]"),_=!1;break}else xn(this.i,this.l,ln,null),ua(this,ln);if(Rl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),at!=4||ee.length!=0||this.h.h||(this.s=1,it(16),_=!1),this.o=this.o&&_,!_)xn(this.i,this.l,ee,"[Invalid Chunked Response]"),mn(this),zr(this);else if(0<ee.length&&!this.W){this.W=!0;var Tt=this.j;Tt.g==this&&Tt.ba&&!Tt.M&&(Tt.j.info("Great, no buffering proxy detected. Bytes received: "+ee.length),ga(Tt),Tt.M=!0,it(11))}}else xn(this.i,this.l,ee,null),ua(this,ee);at==4&&mn(this),this.o&&!this.J&&(at==4?Gs(this.j,this):(this.o=!1,We(this)))}else Bs(this.g),_==400&&0<ee.indexOf("Unknown SID")?(this.s=3,it(12)):(this.s=0,it(13)),mn(this),zr(this)}}}catch{}finally{}};function Rl(u){return u.g?u.u=="GET"&&u.L!=2&&u.j.Ca:!1}function Qc(u,m){var _=u.C,I=m.indexOf(`
`,_);return I==-1?Vs:(_=Number(m.substring(_,I)),isNaN(_)?aa:(I+=1,I+_>m.length?Vs:(m=m.slice(I,I+_),u.C=I+_,m)))}kn.prototype.cancel=function(){this.J=!0,mn(this)};function We(u){u.S=Date.now()+u.I,kl(u,u.I)}function kl(u,m){if(u.B!=null)throw Error("WatchDog timer not null");u.B=An(S(u.ba,u),m)}function $i(u){u.B&&(f.clearTimeout(u.B),u.B=null)}kn.prototype.ba=function(){this.B=null;const u=Date.now();0<=u-this.S?(oa(this.i,this.A),this.L!=2&&(mr(),it(17)),mn(this),this.s=2,zr(this)):kl(this,this.S-u)};function zr(u){u.j.G==0||u.J||Gs(u.j,u)}function mn(u){$i(u);var m=u.M;m&&typeof m.ma=="function"&&m.ma(),u.M=null,Zo(u.U),u.g&&(m=u.g,u.g=null,m.abort(),m.ma())}function ua(u,m){try{var _=u.j;if(_.G!=0&&(_.g==u||qt(_.h,u))){if(!u.K&&qt(_.h,u)&&_.G==3){try{var I=_.Da.g.parse(m)}catch{I=null}if(Array.isArray(I)&&I.length==3){var M=I;if(M[0]==0){e:if(!_.u){if(_.g)if(_.g.F+3e3<u.F)Hs(_),On(_);else break e;Ws(_),it(18)}}else _.za=M[1],0<_.za-_.T&&37500>M[2]&&_.F&&_.v==0&&!_.C&&(_.C=An(S(_.Za,_),6e3));if(1>=Nl(_.h)&&_.ca){try{_.ca()}catch{}_.ca=void 0}}else wr(_,11)}else if((u.K||_.g==u)&&Hs(_),!ie(m))for(M=_.Da.g.parse(m),m=0;m<M.length;m++){let Oe=M[m];if(_.T=Oe[0],Oe=Oe[1],_.G==2)if(Oe[0]=="c"){_.K=Oe[1],_.ia=Oe[2];const Tt=Oe[3];Tt!=null&&(_.la=Tt,_.j.info("VER="+_.la));const at=Oe[4];at!=null&&(_.Aa=at,_.j.info("SVER="+_.Aa));const yn=Oe[5];yn!=null&&typeof yn=="number"&&0<yn&&(I=1.5*yn,_.L=I,_.j.info("backChannelRequestTimeoutMs_="+I)),I=_;const ln=u.g;if(ln){const Yi=ln.g?ln.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Yi){var q=I.h;q.g||Yi.indexOf("spdy")==-1&&Yi.indexOf("quic")==-1&&Yi.indexOf("h2")==-1||(q.j=q.l,q.g=new Set,q.h&&(ca(q,q.h),q.h=null))}if(I.D){const Qs=ln.g?ln.g.getResponseHeader("X-HTTP-Session-Id"):null;Qs&&(I.ya=Qs,$e(I.I,I.D,Qs))}}_.G=3,_.l&&_.l.ua(),_.ba&&(_.R=Date.now()-u.F,_.j.info("Handshake RTT: "+_.R+"ms")),I=_;var ee=u;if(I.qa=ql(I,I.J?I.ia:null,I.W),ee.K){bl(I.h,ee);var ze=ee,mt=I.L;mt&&(ze.I=mt),ze.B&&($i(ze),We(ze)),I.g=ee}else Qi(I);0<_.i.length&&Yn(_)}else Oe[0]!="stop"&&Oe[0]!="close"||wr(_,7);else _.G==3&&(Oe[0]=="stop"||Oe[0]=="close"?Oe[0]=="stop"?wr(_,7):Rt(_):Oe[0]!="noop"&&_.l&&_.l.ta(Oe),_.v=0)}}mr(4)}catch{}}var Pl=class{constructor(u,m){this.g=u,this.map=m}};function qi(u){this.l=u||10,f.PerformanceNavigationTiming?(u=f.performance.getEntriesByType("navigation"),u=0<u.length&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(f.chrome&&f.chrome.loadTimes&&f.chrome.loadTimes()&&f.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function sn(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function Nl(u){return u.h?1:u.g?u.g.size:0}function qt(u,m){return u.h?u.h==m:u.g?u.g.has(m):!1}function ca(u,m){u.g?u.g.add(m):u.h=m}function bl(u,m){u.h&&u.h==m?u.h=null:u.g&&u.g.has(m)&&u.g.delete(m)}qi.prototype.cancel=function(){if(this.i=Dl(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function Dl(u){if(u.h!=null)return u.i.concat(u.h.D);if(u.g!=null&&u.g.size!==0){let m=u.i;for(const _ of u.g.values())m=m.concat(_.D);return m}return $(u.i)}function Ls(u){if(u.V&&typeof u.V=="function")return u.V();if(typeof Map<"u"&&u instanceof Map||typeof Set<"u"&&u instanceof Set)return Array.from(u.values());if(typeof u=="string")return u.split("");if(p(u)){for(var m=[],_=u.length,I=0;I<_;I++)m.push(u[I]);return m}m=[],_=0;for(I in u)m[_++]=u[I];return m}function Ms(u){if(u.na&&typeof u.na=="function")return u.na();if(!u.V||typeof u.V!="function"){if(typeof Map<"u"&&u instanceof Map)return Array.from(u.keys());if(!(typeof Set<"u"&&u instanceof Set)){if(p(u)||typeof u=="string"){var m=[];u=u.length;for(var _=0;_<u;_++)m.push(_);return m}m=[],_=0;for(const I in u)m[_++]=I;return m}}}function Br(u,m){if(u.forEach&&typeof u.forEach=="function")u.forEach(m,void 0);else if(p(u)||typeof u=="string")Array.prototype.forEach.call(u,m,void 0);else for(var _=Ms(u),I=Ls(u),M=I.length,q=0;q<M;q++)m.call(void 0,I[q],_&&_[q],u)}var Wi=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Yc(u,m){if(u){u=u.split("&");for(var _=0;_<u.length;_++){var I=u[_].indexOf("="),M=null;if(0<=I){var q=u[_].substring(0,I);M=u[_].substring(I+1)}else q=u[_];m(q,M?decodeURIComponent(M.replace(/\+/g," ")):"")}}}function gr(u){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,u instanceof gr){this.h=u.h,Hi(this,u.j),this.o=u.o,this.g=u.g,$r(this,u.s),this.l=u.l;var m=u.i,_=new Gn;_.i=m.i,m.g&&(_.g=new Map(m.g),_.h=m.h),qr(this,_),this.m=u.m}else u&&(m=String(u).match(Wi))?(this.h=!1,Hi(this,m[1]||"",!0),this.o=be(m[2]||""),this.g=be(m[3]||"",!0),$r(this,m[4]),this.l=be(m[5]||"",!0),qr(this,m[6]||"",!0),this.m=be(m[7]||"")):(this.h=!1,this.i=new Gn(null,this.h))}gr.prototype.toString=function(){var u=[],m=this.j;m&&u.push(Hr(m,Fs,!0),":");var _=this.g;return(_||m=="file")&&(u.push("//"),(m=this.o)&&u.push(Hr(m,Fs,!0),"@"),u.push(encodeURIComponent(String(_)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),_=this.s,_!=null&&u.push(":",String(_))),(_=this.l)&&(this.g&&_.charAt(0)!="/"&&u.push("/"),u.push(Hr(_,_.charAt(0)=="/"?jl:Vl,!0))),(_=this.i.toString())&&u.push("?",_),(_=this.m)&&u.push("#",Hr(_,ha)),u.join("")};function on(u){return new gr(u)}function Hi(u,m,_){u.j=_?be(m,!0):m,u.j&&(u.j=u.j.replace(/:$/,""))}function $r(u,m){if(m){if(m=Number(m),isNaN(m)||0>m)throw Error("Bad port number "+m);u.s=m}else u.s=null}function qr(u,m,_){m instanceof Gn?(u.i=m,Kn(u.i,u.h)):(_||(m=Hr(m,Ll)),u.i=new Gn(m,u.h))}function $e(u,m,_){u.i.set(m,_)}function Wr(u){return $e(u,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),u}function be(u,m){return u?m?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Hr(u,m,_){return typeof u=="string"?(u=encodeURI(u).replace(m,Ol),_&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function Ol(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var Fs=/[#\/\?@]/g,Vl=/[#\?:]/g,jl=/[#\?]/g,Ll=/[#\?@]/g,ha=/#/g;function Gn(u,m){this.h=this.g=null,this.i=u||null,this.j=!!m}function xt(u){u.g||(u.g=new Map,u.h=0,u.i&&Yc(u.i,function(m,_){u.add(decodeURIComponent(m.replace(/\+/g," ")),_)}))}r=Gn.prototype,r.add=function(u,m){xt(this),this.i=null,u=gn(this,u);var _=this.g.get(u);return _||this.g.set(u,_=[]),_.push(m),this.h+=1,this};function Pn(u,m){xt(u),m=gn(u,m),u.g.has(m)&&(u.i=null,u.h-=u.g.get(m).length,u.g.delete(m))}function Nn(u,m){return xt(u),m=gn(u,m),u.g.has(m)}r.forEach=function(u,m){xt(this),this.g.forEach(function(_,I){_.forEach(function(M){u.call(m,M,I,this)},this)},this)},r.na=function(){xt(this);const u=Array.from(this.g.values()),m=Array.from(this.g.keys()),_=[];for(let I=0;I<m.length;I++){const M=u[I];for(let q=0;q<M.length;q++)_.push(m[I])}return _},r.V=function(u){xt(this);let m=[];if(typeof u=="string")Nn(this,u)&&(m=m.concat(this.g.get(gn(this,u))));else{u=Array.from(this.g.values());for(let _=0;_<u.length;_++)m=m.concat(u[_])}return m},r.set=function(u,m){return xt(this),this.i=null,u=gn(this,u),Nn(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[m]),this.h+=1,this},r.get=function(u,m){return u?(u=this.V(u),0<u.length?String(u[0]):m):m};function Gr(u,m,_){Pn(u,m),0<_.length&&(u.i=null,u.g.set(gn(u,m),$(_)),u.h+=_.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],m=Array.from(this.g.keys());for(var _=0;_<m.length;_++){var I=m[_];const q=encodeURIComponent(String(I)),ee=this.V(I);for(I=0;I<ee.length;I++){var M=q;ee[I]!==""&&(M+="="+encodeURIComponent(String(ee[I]))),u.push(M)}}return this.i=u.join("&")};function gn(u,m){return m=String(m),u.j&&(m=m.toLowerCase()),m}function Kn(u,m){m&&!u.j&&(xt(u),u.i=null,u.g.forEach(function(_,I){var M=I.toLowerCase();I!=M&&(Pn(this,I),Gr(this,M,_))},u)),u.j=m}function Xc(u,m){const _=new Ui;if(f.Image){const I=new Image;I.onload=P(Kt,_,"TestLoadImage: loaded",!0,m,I),I.onerror=P(Kt,_,"TestLoadImage: error",!1,m,I),I.onabort=P(Kt,_,"TestLoadImage: abort",!1,m,I),I.ontimeout=P(Kt,_,"TestLoadImage: timeout",!1,m,I),f.setTimeout(function(){I.ontimeout&&I.ontimeout()},1e4),I.src=u}else m(!1)}function Ml(u,m){const _=new Ui,I=new AbortController,M=setTimeout(()=>{I.abort(),Kt(_,"TestPingServer: timeout",!1,m)},1e4);fetch(u,{signal:I.signal}).then(q=>{clearTimeout(M),q.ok?Kt(_,"TestPingServer: ok",!0,m):Kt(_,"TestPingServer: server error",!1,m)}).catch(()=>{clearTimeout(M),Kt(_,"TestPingServer: error",!1,m)})}function Kt(u,m,_,I,M){try{M&&(M.onload=null,M.onerror=null,M.onabort=null,M.ontimeout=null),I(_)}catch{}}function Jc(){this.g=new na}function Fl(u,m,_){const I=_||"";try{Br(u,function(M,q){let ee=M;v(M)&&(ee=ea(M)),m.push(I+q+"="+encodeURIComponent(ee))})}catch(M){throw m.push(I+"type="+encodeURIComponent("_badmap")),M}}function yr(u){this.l=u.Ub||null,this.j=u.eb||!1}z(yr,Mi),yr.prototype.g=function(){return new Gi(this.l,this.j)},yr.prototype.i=(function(u){return function(){return u}})({});function Gi(u,m){ft.call(this),this.D=u,this.o=m,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}z(Gi,ft),r=Gi.prototype,r.open=function(u,m){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=u,this.A=m,this.readyState=1,Dn(this)},r.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const m={headers:this.u,method:this.B,credentials:this.m,cache:void 0};u&&(m.body=u),(this.D||f).fetch(new Request(this.A,m)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,bn(this)),this.readyState=0},r.Sa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Dn(this)),this.g&&(this.readyState=3,Dn(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof f.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ul(this)}else u.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ul(u){u.j.read().then(u.Pa.bind(u)).catch(u.ga.bind(u))}r.Pa=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var m=u.value?u.value:new Uint8Array(0);(m=this.v.decode(m,{stream:!u.done}))&&(this.response=this.responseText+=m)}u.done?bn(this):Dn(this),this.readyState==3&&Ul(this)}},r.Ra=function(u){this.g&&(this.response=this.responseText=u,bn(this))},r.Qa=function(u){this.g&&(this.response=u,bn(this))},r.ga=function(){this.g&&bn(this)};function bn(u){u.readyState=4,u.l=null,u.j=null,u.v=null,Dn(u)}r.setRequestHeader=function(u,m){this.u.append(u,m)},r.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],m=this.h.entries();for(var _=m.next();!_.done;)_=_.value,u.push(_[0]+": "+_[1]),_=m.next();return u.join(`\r
`)};function Dn(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Gi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function vr(u){let m="";return Se(u,function(_,I){m+=I,m+=":",m+=_,m+=`\r
`}),m}function Kr(u,m,_){e:{for(I in _){var I=!1;break e}I=!0}I||(_=vr(_),typeof u=="string"?_!=null&&encodeURIComponent(String(_)):$e(u,m,_))}function Xe(u){ft.call(this),this.headers=new Map,this.o=u||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}z(Xe,ft);var Zc=/^https?$/i,da=["POST","PUT"];r=Xe.prototype,r.Ha=function(u){this.J=u},r.ea=function(u,m,_,I){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);m=m?m.toUpperCase():"GET",this.D=u,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Rn.g(),this.v=this.o?ks(this.o):ks(Rn),this.g.onreadystatechange=S(this.Ea,this);try{this.B=!0,this.g.open(m,String(u),!0),this.B=!1}catch(q){Ki(this,q);return}if(u=_||"",_=new Map(this.headers),I)if(Object.getPrototypeOf(I)===Object.prototype)for(var M in I)_.set(M,I[M]);else if(typeof I.keys=="function"&&typeof I.get=="function")for(const q of I.keys())_.set(q,I.get(q));else throw Error("Unknown input type for opt_headers: "+String(I));I=Array.from(_.keys()).find(q=>q.toLowerCase()=="content-type"),M=f.FormData&&u instanceof f.FormData,!(0<=Array.prototype.indexOf.call(da,m,void 0))||I||M||_.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[q,ee]of _)this.g.setRequestHeader(q,ee);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{zs(this),this.u=!0,this.g.send(u),this.u=!1}catch(q){Ki(this,q)}};function Ki(u,m){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=m,u.m=5,Us(u),an(u)}function Us(u){u.A||(u.A=!0,pt(u,"complete"),pt(u,"error"))}r.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=u||7,pt(this,"complete"),pt(this,"abort"),an(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),an(this,!0)),Xe.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?fa(this):this.bb())},r.bb=function(){fa(this)};function fa(u){if(u.h&&typeof h<"u"&&(!u.v[1]||Qt(u)!=4||u.Z()!=2)){if(u.u&&Qt(u)==4)Xo(u.Ea,0,u);else if(pt(u,"readystatechange"),Qt(u)==4){u.h=!1;try{const ee=u.Z();e:switch(ee){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var m=!0;break e;default:m=!1}var _;if(!(_=m)){var I;if(I=ee===0){var M=String(u.D).match(Wi)[1]||null;!M&&f.self&&f.self.location&&(M=f.self.location.protocol.slice(0,-1)),I=!Zc.test(M?M.toLowerCase():"")}_=I}if(_)pt(u,"complete"),pt(u,"success");else{u.m=6;try{var q=2<Qt(u)?u.g.statusText:""}catch{q=""}u.l=q+" ["+u.Z()+"]",Us(u)}}finally{an(u)}}}}function an(u,m){if(u.g){zs(u);const _=u.g,I=u.v[0]?()=>{}:null;u.g=null,u.v=null,m||pt(u,"ready");try{_.onreadystatechange=I}catch{}}}function zs(u){u.I&&(f.clearTimeout(u.I),u.I=null)}r.isActive=function(){return!!this.g};function Qt(u){return u.g?u.g.readyState:0}r.Z=function(){try{return 2<Qt(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(u){if(this.g){var m=this.g.responseText;return u&&m.indexOf(u)==0&&(m=m.substring(u.length)),ta(m)}};function pa(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.H){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function Bs(u){const m={};u=(u.g&&2<=Qt(u)&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let I=0;I<u.length;I++){if(ie(u[I]))continue;var _=V(u[I]);const M=_[0];if(_=_[1],typeof _!="string")continue;_=_.trim();const q=m[M]||[];m[M]=q,q.push(_)}N(m,function(I){return I.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Qn(u,m,_){return _&&_.internalChannelParams&&_.internalChannelParams[u]||m}function ma(u){this.Aa=0,this.i=[],this.j=new Ui,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Qn("failFast",!1,u),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Qn("baseRetryDelayMs",5e3,u),this.cb=Qn("retryDelaySeedMs",1e4,u),this.Wa=Qn("forwardChannelMaxRetries",2,u),this.wa=Qn("forwardChannelRequestTimeoutMs",2e4,u),this.pa=u&&u.xmlHttpFactory||void 0,this.Xa=u&&u.Tb||void 0,this.Ca=u&&u.useFetchStreams||!1,this.L=void 0,this.J=u&&u.supportsCrossDomainXhr||!1,this.K="",this.h=new qi(u&&u.concurrentRequestLimit),this.Da=new Jc,this.P=u&&u.fastHandshake||!1,this.O=u&&u.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=u&&u.Rb||!1,u&&u.xa&&this.j.xa(),u&&u.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&u&&u.detectBufferingProxy||!1,this.ja=void 0,u&&u.longPollingTimeout&&0<u.longPollingTimeout&&(this.ja=u.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=ma.prototype,r.la=8,r.G=1,r.connect=function(u,m,_,I){it(0),this.W=u,this.H=m||{},_&&I!==void 0&&(this.H.OSID=_,this.H.OAID=I),this.F=this.X,this.I=ql(this,null,this.W),Yn(this)};function Rt(u){if($s(u),u.G==3){var m=u.U++,_=on(u.I);if($e(_,"SID",u.K),$e(_,"RID",m),$e(_,"TYPE","terminate"),_r(u,_),m=new kn(u,u.j,m),m.L=2,m.v=Wr(on(_)),_=!1,f.navigator&&f.navigator.sendBeacon)try{_=f.navigator.sendBeacon(m.v.toString(),"")}catch{}!_&&f.Image&&(new Image().src=m.v,_=!0),_||(m.g=Wl(m.j,null),m.g.ea(m.v)),m.F=Date.now(),We(m)}$l(u)}function On(u){u.g&&(ga(u),u.g.cancel(),u.g=null)}function $s(u){On(u),u.u&&(f.clearTimeout(u.u),u.u=null),Hs(u),u.h.cancel(),u.s&&(typeof u.s=="number"&&f.clearTimeout(u.s),u.s=null)}function Yn(u){if(!sn(u.h)&&!u.s){u.s=!0;var m=u.Ga;Be||le(),te||(Be(),te=!0),me.add(m,u),u.B=0}}function eh(u,m){return Nl(u.h)>=u.h.j-(u.s?1:0)?!1:u.s?(u.i=m.D.concat(u.i),!0):u.G==1||u.G==2||u.B>=(u.Va?0:u.Wa)?!1:(u.s=An(S(u.Ga,u,m),Bl(u,u.B)),u.B++,!0)}r.Ga=function(u){if(this.s)if(this.s=null,this.G==1){if(!u){this.U=Math.floor(1e5*Math.random()),u=this.U++;const M=new kn(this,this.j,u);let q=this.o;if(this.S&&(q?(q=A(q),b(q,this.S)):q=this.S),this.m!==null||this.O||(M.H=q,q=null),this.P)e:{for(var m=0,_=0;_<this.i.length;_++){t:{var I=this.i[_];if("__data__"in I.map&&(I=I.map.__data__,typeof I=="string")){I=I.length;break t}I=void 0}if(I===void 0)break;if(m+=I,4096<m){m=_;break e}if(m===4096||_===this.i.length-1){m=_+1;break e}}m=1e3}else m=1e3;m=Qr(this,M,m),_=on(this.I),$e(_,"RID",u),$e(_,"CVER",22),this.D&&$e(_,"X-HTTP-Session-Id",this.D),_r(this,_),q&&(this.O?m="headers="+encodeURIComponent(String(vr(q)))+"&"+m:this.m&&Kr(_,this.m,q)),ca(this.h,M),this.Ua&&$e(_,"TYPE","init"),this.P?($e(_,"$req",m),$e(_,"SID","null"),M.T=!0,js(M,_,null)):js(M,_,m),this.G=2}}else this.G==3&&(u?qs(this,u):this.i.length==0||sn(this.h)||qs(this))};function qs(u,m){var _;m?_=m.l:_=u.U++;const I=on(u.I);$e(I,"SID",u.K),$e(I,"RID",_),$e(I,"AID",u.T),_r(u,I),u.m&&u.o&&Kr(I,u.m,u.o),_=new kn(u,u.j,_,u.B+1),u.m===null&&(_.H=u.o),m&&(u.i=m.D.concat(u.i)),m=Qr(u,_,1e3),_.I=Math.round(.5*u.wa)+Math.round(.5*u.wa*Math.random()),ca(u.h,_),js(_,I,m)}function _r(u,m){u.H&&Se(u.H,function(_,I){$e(m,I,_)}),u.l&&Br({},function(_,I){$e(m,I,_)})}function Qr(u,m,_){_=Math.min(u.i.length,_);var I=u.l?S(u.l.Na,u.l,u):null;e:{var M=u.i;let q=-1;for(;;){const ee=["count="+_];q==-1?0<_?(q=M[0].g,ee.push("ofs="+q)):q=0:ee.push("ofs="+q);let ze=!0;for(let mt=0;mt<_;mt++){let Oe=M[mt].g;const Tt=M[mt].map;if(Oe-=q,0>Oe)q=Math.max(0,M[mt].g-100),ze=!1;else try{Fl(Tt,ee,"req"+Oe+"_")}catch{I&&I(Tt)}}if(ze){I=ee.join("&");break e}}}return u=u.i.splice(0,_),m.D=u,I}function Qi(u){if(!u.g&&!u.u){u.Y=1;var m=u.Fa;Be||le(),te||(Be(),te=!0),me.add(m,u),u.v=0}}function Ws(u){return u.g||u.u||3<=u.v?!1:(u.Y++,u.u=An(S(u.Fa,u),Bl(u,u.v)),u.v++,!0)}r.Fa=function(){if(this.u=null,zl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var u=2*this.R;this.j.info("BP detection timer enabled: "+u),this.A=An(S(this.ab,this),u)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,it(10),On(this),zl(this))};function ga(u){u.A!=null&&(f.clearTimeout(u.A),u.A=null)}function zl(u){u.g=new kn(u,u.j,"rpc",u.Y),u.m===null&&(u.g.H=u.o),u.g.O=0;var m=on(u.qa);$e(m,"RID","rpc"),$e(m,"SID",u.K),$e(m,"AID",u.T),$e(m,"CI",u.F?"0":"1"),!u.F&&u.ja&&$e(m,"TO",u.ja),$e(m,"TYPE","xmlhttp"),_r(u,m),u.m&&u.o&&Kr(m,u.m,u.o),u.L&&(u.g.I=u.L);var _=u.g;u=u.ia,_.L=1,_.v=Wr(on(m)),_.m=null,_.P=!0,la(_,u)}r.Za=function(){this.C!=null&&(this.C=null,On(this),Ws(this),it(19))};function Hs(u){u.C!=null&&(f.clearTimeout(u.C),u.C=null)}function Gs(u,m){var _=null;if(u.g==m){Hs(u),ga(u),u.g=null;var I=2}else if(qt(u.h,m))_=m.D,bl(u.h,m),I=1;else return;if(u.G!=0){if(m.o)if(I==1){_=m.m?m.m.length:0,m=Date.now()-m.F;var M=u.B;I=Fi(),pt(I,new bs(I,_)),Yn(u)}else Qi(u);else if(M=m.s,M==3||M==0&&0<m.X||!(I==1&&eh(u,m)||I==2&&Ws(u)))switch(_&&0<_.length&&(m=u.h,m.i=m.i.concat(_)),M){case 1:wr(u,5);break;case 4:wr(u,10);break;case 3:wr(u,6);break;default:wr(u,2)}}}function Bl(u,m){let _=u.Ta+Math.floor(Math.random()*u.cb);return u.isActive()||(_*=2),_*m}function wr(u,m){if(u.j.info("Error code "+m),m==2){var _=S(u.fb,u),I=u.Xa;const M=!I;I=new gr(I||"//www.google.com/images/cleardot.gif"),f.location&&f.location.protocol=="http"||Hi(I,"https"),Wr(I),M?Xc(I.toString(),_):Ml(I.toString(),_)}else it(2);u.G=0,u.l&&u.l.sa(m),$l(u),$s(u)}r.fb=function(u){u?(this.j.info("Successfully pinged google.com"),it(2)):(this.j.info("Failed to ping google.com"),it(1))};function $l(u){if(u.G=0,u.ka=[],u.l){const m=Dl(u.h);(m.length!=0||u.i.length!=0)&&(O(u.ka,m),O(u.ka,u.i),u.h.i.length=0,$(u.i),u.i.length=0),u.l.ra()}}function ql(u,m,_){var I=_ instanceof gr?on(_):new gr(_);if(I.g!="")m&&(I.g=m+"."+I.g),$r(I,I.s);else{var M=f.location;I=M.protocol,m=m?m+"."+M.hostname:M.hostname,M=+M.port;var q=new gr(null);I&&Hi(q,I),m&&(q.g=m),M&&$r(q,M),_&&(q.l=_),I=q}return _=u.D,m=u.ya,_&&m&&$e(I,_,m),$e(I,"VER",u.la),_r(u,I),I}function Wl(u,m,_){if(m&&!u.J)throw Error("Can't create secondary domain capable XhrIo object.");return m=u.Ca&&!u.pa?new Xe(new yr({eb:_})):new Xe(u.pa),m.Ha(u.J),m}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function ya(){}r=ya.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function Ks(){}Ks.prototype.g=function(u,m){return new Wt(u,m)};function Wt(u,m){ft.call(this),this.g=new ma(m),this.l=u,this.h=m&&m.messageUrlParams||null,u=m&&m.messageHeaders||null,m&&m.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=m&&m.initMessageHeaders||null,m&&m.messageContentType&&(u?u["X-WebChannel-Content-Type"]=m.messageContentType:u={"X-WebChannel-Content-Type":m.messageContentType}),m&&m.va&&(u?u["X-WebChannel-Client-Profile"]=m.va:u={"X-WebChannel-Client-Profile":m.va}),this.g.S=u,(u=m&&m.Sb)&&!ie(u)&&(this.g.m=u),this.v=m&&m.supportsCrossDomainXhr||!1,this.u=m&&m.sendRawJson||!1,(m=m&&m.httpSessionIdParam)&&!ie(m)&&(this.g.D=m,u=this.h,u!==null&&m in u&&(u=this.h,m in u&&delete u[m])),this.j=new Xn(this)}z(Wt,ft),Wt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Wt.prototype.close=function(){Rt(this.g)},Wt.prototype.o=function(u){var m=this.g;if(typeof u=="string"){var _={};_.__data__=u,u=_}else this.u&&(_={},_.__data__=ea(u),u=_);m.i.push(new Pl(m.Ya++,u)),m.G==3&&Yn(m)},Wt.prototype.N=function(){this.g.l=null,delete this.j,Rt(this.g),delete this.g,Wt.aa.N.call(this)};function Hl(u){Wn.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var m=u.__sm__;if(m){e:{for(const _ in m){u=_;break e}u=void 0}(this.i=u)&&(u=this.i,m=m!==null&&u in m?m[u]:void 0),this.data=m}else this.data=u}z(Hl,Wn);function Gl(){Ns.call(this),this.status=1}z(Gl,Ns);function Xn(u){this.g=u}z(Xn,ya),Xn.prototype.ua=function(){pt(this.g,"a")},Xn.prototype.ta=function(u){pt(this.g,new Hl(u))},Xn.prototype.sa=function(u){pt(this.g,new Gl)},Xn.prototype.ra=function(){pt(this.g,"b")},Ks.prototype.createWebChannel=Ks.prototype.g,Wt.prototype.send=Wt.prototype.o,Wt.prototype.open=Wt.prototype.m,Wt.prototype.close=Wt.prototype.close,D_=function(){return new Ks},b_=function(){return Fi()},N_=Hn,Yd={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Os.NO_ERROR=0,Os.TIMEOUT=8,Os.HTTP_ERROR=6,Ju=Os,Al.COMPLETE="complete",P_=Al,Ps.EventType=pn,pn.OPEN="a",pn.CLOSE="b",pn.ERROR="c",pn.MESSAGE="d",ft.prototype.listen=ft.prototype.K,Wa=Ps,Xe.prototype.listenOnce=Xe.prototype.L,Xe.prototype.getLastError=Xe.prototype.Ka,Xe.prototype.getLastErrorCode=Xe.prototype.Ba,Xe.prototype.getStatus=Xe.prototype.Z,Xe.prototype.getResponseJson=Xe.prototype.Oa,Xe.prototype.getResponseText=Xe.prototype.oa,Xe.prototype.send=Xe.prototype.ea,Xe.prototype.setWithCredentials=Xe.prototype.Ha,k_=Xe}).apply(typeof Bu<"u"?Bu:typeof self<"u"?self:typeof window<"u"?window:{});const gy="@firebase/firestore",yy="4.8.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}zt.UNAUTHENTICATED=new zt(null),zt.GOOGLE_CREDENTIALS=new zt("google-credentials-uid"),zt.FIRST_PARTY=new zt("first-party-uid"),zt.MOCK_USER=new zt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let zo="11.10.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gs=new wf("@firebase/firestore");function yo(){return gs.logLevel}function ae(r,...e){if(gs.logLevel<=ke.DEBUG){const t=e.map(Of);gs.debug(`Firestore (${zo}): ${r}`,...t)}}function Vr(r,...e){if(gs.logLevel<=ke.ERROR){const t=e.map(Of);gs.error(`Firestore (${zo}): ${r}`,...t)}}function Ii(r,...e){if(gs.logLevel<=ke.WARN){const t=e.map(Of);gs.warn(`Firestore (${zo}): ${r}`,...t)}}function Of(r){if(typeof r=="string")return r;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _e(r,e,t){let i="Unexpected state";typeof e=="string"?i=e:t=e,O_(r,i,t)}function O_(r,e,t){let i=`FIRESTORE (${zo}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{i+=" CONTEXT: "+JSON.stringify(t)}catch{i+=" CONTEXT: "+t}throw Vr(i),new Error(i)}function Ue(r,e,t,i){let o="Unexpected state";typeof t=="string"?o=t:i=t,r||O_(e,o,i)}function Te(r,e){return r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const H={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class se extends Lr{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ei{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V_{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class BC{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(zt.UNAUTHENTICATED)))}shutdown(){}}class $C{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}}class qC{constructor(e){this.t=e,this.currentUser=zt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){Ue(this.o===void 0,42304);let i=this.i;const o=p=>this.i!==i?(i=this.i,t(p)):Promise.resolve();let l=new Ei;this.o=()=>{this.i++,this.currentUser=this.u(),l.resolve(),l=new Ei,e.enqueueRetryable((()=>o(this.currentUser)))};const h=()=>{const p=l;e.enqueueRetryable((async()=>{await p.promise,await o(this.currentUser)}))},f=p=>{ae("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=p,this.o&&(this.auth.addAuthTokenListener(this.o),h())};this.t.onInit((p=>f(p))),setTimeout((()=>{if(!this.auth){const p=this.t.getImmediate({optional:!0});p?f(p):(ae("FirebaseAuthCredentialsProvider","Auth not yet detected"),l.resolve(),l=new Ei)}}),0),h()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((i=>this.i!==e?(ae("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):i?(Ue(typeof i.accessToken=="string",31837,{l:i}),new V_(i.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return Ue(e===null||typeof e=="string",2055,{h:e}),new zt(e)}}class WC{constructor(e,t,i){this.P=e,this.T=t,this.I=i,this.type="FirstParty",this.user=zt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class HC{constructor(e,t,i){this.P=e,this.T=t,this.I=i}getToken(){return Promise.resolve(new WC(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(zt.FIRST_PARTY)))}shutdown(){}invalidateToken(){}}class vy{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class GC{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,dn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){Ue(this.o===void 0,3512);const i=l=>{l.error!=null&&ae("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${l.error.message}`);const h=l.token!==this.m;return this.m=l.token,ae("FirebaseAppCheckTokenProvider",`Received ${h?"new":"existing"} token.`),h?t(l.token):Promise.resolve()};this.o=l=>{e.enqueueRetryable((()=>i(l)))};const o=l=>{ae("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=l,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((l=>o(l))),setTimeout((()=>{if(!this.appCheck){const l=this.V.getImmediate({optional:!0});l?o(l):ae("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new vy(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(Ue(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new vy(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KC(r){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let i=0;i<r;i++)t[i]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j_(){return new TextEncoder}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vf{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let i="";for(;i.length<20;){const o=KC(40);for(let l=0;l<o.length;++l)i.length<20&&o[l]<t&&(i+=e.charAt(o[l]%62))}return i}}function Ae(r,e){return r<e?-1:r>e?1:0}function Xd(r,e){let t=0;for(;t<r.length&&t<e.length;){const i=r.codePointAt(t),o=e.codePointAt(t);if(i!==o){if(i<128&&o<128)return Ae(i,o);{const l=j_(),h=QC(l.encode(_y(r,t)),l.encode(_y(e,t)));return h!==0?h:Ae(i,o)}}t+=i>65535?2:1}return Ae(r.length,e.length)}function _y(r,e){return r.codePointAt(e)>65535?r.substring(e,e+2):r.substring(e,e+1)}function QC(r,e){for(let t=0;t<r.length&&t<e.length;++t)if(r[t]!==e[t])return Ae(r[t],e[t]);return Ae(r.length,e.length)}function ko(r,e,t){return r.length===e.length&&r.every(((i,o)=>t(i,e[o])))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wy="__name__";class nr{constructor(e,t,i){t===void 0?t=0:t>e.length&&_e(637,{offset:t,range:e.length}),i===void 0?i=e.length-t:i>e.length-t&&_e(1746,{length:i,range:e.length-t}),this.segments=e,this.offset=t,this.len=i}get length(){return this.len}isEqual(e){return nr.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof nr?e.forEach((i=>{t.push(i)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,i=this.limit();t<i;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const i=Math.min(e.length,t.length);for(let o=0;o<i;o++){const l=nr.compareSegments(e.get(o),t.get(o));if(l!==0)return l}return Ae(e.length,t.length)}static compareSegments(e,t){const i=nr.isNumericId(e),o=nr.isNumericId(t);return i&&!o?-1:!i&&o?1:i&&o?nr.extractNumericId(e).compare(nr.extractNumericId(t)):Xd(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return wi.fromString(e.substring(4,e.length-2))}}class Ge extends nr{construct(e,t,i){return new Ge(e,t,i)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const i of e){if(i.indexOf("//")>=0)throw new se(H.INVALID_ARGUMENT,`Invalid segment (${i}). Paths must not contain // in them.`);t.push(...i.split("/").filter((o=>o.length>0)))}return new Ge(t)}static emptyPath(){return new Ge([])}}const YC=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class bt extends nr{construct(e,t,i){return new bt(e,t,i)}static isValidIdentifier(e){return YC.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),bt.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===wy}static keyField(){return new bt([wy])}static fromServerFormat(e){const t=[];let i="",o=0;const l=()=>{if(i.length===0)throw new se(H.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(i),i=""};let h=!1;for(;o<e.length;){const f=e[o];if(f==="\\"){if(o+1===e.length)throw new se(H.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const p=e[o+1];if(p!=="\\"&&p!=="."&&p!=="`")throw new se(H.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);i+=p,o+=2}else f==="`"?(h=!h,o++):f!=="."||h?(i+=f,o++):(l(),o++)}if(l(),h)throw new se(H.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new bt(t)}static emptyPath(){return new bt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pe{constructor(e){this.path=e}static fromPath(e){return new pe(Ge.fromString(e))}static fromName(e){return new pe(Ge.fromString(e).popFirst(5))}static empty(){return new pe(Ge.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ge.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ge.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new pe(new Ge(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function L_(r,e,t){if(!t)throw new se(H.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function XC(r,e,t,i){if(e===!0&&i===!0)throw new se(H.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function Ey(r){if(!pe.isDocumentKey(r))throw new se(H.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function Ty(r){if(pe.isDocumentKey(r))throw new se(H.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function M_(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function Rc(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const e=(function(i){return i.constructor?i.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":_e(12329,{type:typeof r})}function Po(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new se(H.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Rc(r);throw new se(H.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ht(r,e){const t={typeString:r};return e&&(t.value=e),t}function _l(r,e){if(!M_(r))throw new se(H.INVALID_ARGUMENT,"JSON must be an object");let t;for(const i in e)if(e[i]){const o=e[i].typeString,l="value"in e[i]?{value:e[i].value}:void 0;if(!(i in r)){t=`JSON missing required field: '${i}'`;break}const h=r[i];if(o&&typeof h!==o){t=`JSON field '${i}' must be a ${o}.`;break}if(l!==void 0&&h!==l.value){t=`Expected '${i}' field to equal '${l.value}'`;break}}if(t)throw new se(H.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Iy=-62135596800,Sy=1e6;class Ye{static now(){return Ye.fromMillis(Date.now())}static fromDate(e){return Ye.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),i=Math.floor((e-1e3*t)*Sy);return new Ye(t,i)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new se(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new se(H.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Iy)throw new se(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new se(H.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Sy}_compareTo(e){return this.seconds===e.seconds?Ae(this.nanoseconds,e.nanoseconds):Ae(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ye._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(_l(e,Ye._jsonSchema))return new Ye(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Iy;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ye._jsonSchemaVersion="firestore/timestamp/1.0",Ye._jsonSchema={type:ht("string",Ye._jsonSchemaVersion),seconds:ht("number"),nanoseconds:ht("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ee{static fromTimestamp(e){return new Ee(e)}static min(){return new Ee(new Ye(0,0))}static max(){return new Ee(new Ye(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const il=-1;function JC(r,e){const t=r.toTimestamp().seconds,i=r.toTimestamp().nanoseconds+1,o=Ee.fromTimestamp(i===1e9?new Ye(t+1,0):new Ye(t,i));return new Si(o,pe.empty(),e)}function ZC(r){return new Si(r.readTime,r.key,il)}class Si{constructor(e,t,i){this.readTime=e,this.documentKey=t,this.largestBatchId=i}static min(){return new Si(Ee.min(),pe.empty(),il)}static max(){return new Si(Ee.max(),pe.empty(),il)}}function eA(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=pe.comparator(r.documentKey,e.documentKey),t!==0?t:Ae(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class nA{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Bo(r){if(r.code!==H.FAILED_PRECONDITION||r.message!==tA)throw r;ae("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&_e(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new G(((i,o)=>{this.nextCallback=l=>{this.wrapSuccess(e,l).next(i,o)},this.catchCallback=l=>{this.wrapFailure(t,l).next(i,o)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{const t=e();return t instanceof G?t:G.resolve(t)}catch(t){return G.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):G.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):G.reject(t)}static resolve(e){return new G(((t,i)=>{t(e)}))}static reject(e){return new G(((t,i)=>{i(e)}))}static waitFor(e){return new G(((t,i)=>{let o=0,l=0,h=!1;e.forEach((f=>{++o,f.next((()=>{++l,h&&l===o&&t()}),(p=>i(p)))})),h=!0,l===o&&t()}))}static or(e){let t=G.resolve(!1);for(const i of e)t=t.next((o=>o?G.resolve(o):i()));return t}static forEach(e,t){const i=[];return e.forEach(((o,l)=>{i.push(t.call(this,o,l))})),this.waitFor(i)}static mapArray(e,t){return new G(((i,o)=>{const l=e.length,h=new Array(l);let f=0;for(let p=0;p<l;p++){const v=p;t(e[v]).next((E=>{h[v]=E,++f,f===l&&i(h)}),(E=>o(E)))}}))}static doWhile(e,t){return new G(((i,o)=>{const l=()=>{e()===!0?t().next((()=>{l()}),o):i()};l()}))}}function rA(r){const e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function $o(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kc{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=i=>this._e(i),this.ae=i=>t.writeSequenceNumber(i))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ae&&this.ae(e),e}}kc.ue=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jf=-1;function Pc(r){return r==null}function fc(r){return r===0&&1/r==-1/0}function iA(r){return typeof r=="number"&&Number.isInteger(r)&&!fc(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F_="";function sA(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=Cy(e)),e=oA(r.get(t),e);return Cy(e)}function oA(r,e){let t=e;const i=r.length;for(let o=0;o<i;o++){const l=r.charAt(o);switch(l){case"\0":t+="";break;case F_:t+="";break;default:t+=l}}return t}function Cy(r){return r+F_+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ay(r){let e=0;for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Di(r,e){for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function U_(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tt{constructor(e,t){this.comparator=e,this.root=t||Nt.EMPTY}insert(e,t){return new tt(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Nt.BLACK,null,null))}remove(e){return new tt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Nt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const i=this.comparator(e,t.key);if(i===0)return t.value;i<0?t=t.left:i>0&&(t=t.right)}return null}indexOf(e){let t=0,i=this.root;for(;!i.isEmpty();){const o=this.comparator(e,i.key);if(o===0)return t+i.left.size;o<0?i=i.left:(t+=i.left.size+1,i=i.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,i)=>(e(t,i),!1)))}toString(){const e=[];return this.inorderTraversal(((t,i)=>(e.push(`${t}:${i}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new $u(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new $u(this.root,e,this.comparator,!1)}getReverseIterator(){return new $u(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new $u(this.root,e,this.comparator,!0)}}class $u{constructor(e,t,i,o){this.isReverse=o,this.nodeStack=[];let l=1;for(;!e.isEmpty();)if(l=t?i(e.key,t):1,t&&o&&(l*=-1),l<0)e=this.isReverse?e.left:e.right;else{if(l===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Nt{constructor(e,t,i,o,l){this.key=e,this.value=t,this.color=i??Nt.RED,this.left=o??Nt.EMPTY,this.right=l??Nt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,i,o,l){return new Nt(e??this.key,t??this.value,i??this.color,o??this.left,l??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,i){let o=this;const l=i(e,o.key);return o=l<0?o.copy(null,null,null,o.left.insert(e,t,i),null):l===0?o.copy(null,t,null,null,null):o.copy(null,null,null,null,o.right.insert(e,t,i)),o.fixUp()}removeMin(){if(this.left.isEmpty())return Nt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let i,o=this;if(t(e,o.key)<0)o.left.isEmpty()||o.left.isRed()||o.left.left.isRed()||(o=o.moveRedLeft()),o=o.copy(null,null,null,o.left.remove(e,t),null);else{if(o.left.isRed()&&(o=o.rotateRight()),o.right.isEmpty()||o.right.isRed()||o.right.left.isRed()||(o=o.moveRedRight()),t(e,o.key)===0){if(o.right.isEmpty())return Nt.EMPTY;i=o.right.min(),o=o.copy(i.key,i.value,null,null,o.right.removeMin())}o=o.copy(null,null,null,null,o.right.remove(e,t))}return o.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Nt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Nt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw _e(43730,{key:this.key,value:this.value});if(this.right.isRed())throw _e(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw _e(27949);return e+(this.isRed()?0:1)}}Nt.EMPTY=null,Nt.RED=!0,Nt.BLACK=!1;Nt.EMPTY=new class{constructor(){this.size=0}get key(){throw _e(57766)}get value(){throw _e(16141)}get color(){throw _e(16727)}get left(){throw _e(29726)}get right(){throw _e(36894)}copy(e,t,i,o,l){return this}insert(e,t,i){return new Nt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _t{constructor(e){this.comparator=e,this.data=new tt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,i)=>(e(t),!1)))}forEachInRange(e,t){const i=this.data.getIteratorFrom(e[0]);for(;i.hasNext();){const o=i.getNext();if(this.comparator(o.key,e[1])>=0)return;t(o.key)}}forEachWhile(e,t){let i;for(i=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();i.hasNext();)if(!e(i.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new xy(this.data.getIterator())}getIteratorFrom(e){return new xy(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((i=>{t=t.add(i)})),t}isEqual(e){if(!(e instanceof _t)||this.size!==e.size)return!1;const t=this.data.getIterator(),i=e.data.getIterator();for(;t.hasNext();){const o=t.getNext().key,l=i.getNext().key;if(this.comparator(o,l)!==0)return!1}return!0}toArray(){const e=[];return this.forEach((t=>{e.push(t)})),e}toString(){const e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){const t=new _t(this.comparator);return t.data=e,t}}class xy{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fn{constructor(e){this.fields=e,e.sort(bt.comparator)}static empty(){return new fn([])}unionWith(e){let t=new _t(bt.comparator);for(const i of this.fields)t=t.add(i);for(const i of e)t=t.add(i);return new fn(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ko(this.fields,e.fields,((t,i)=>t.isEqual(i)))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z_ extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dt{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(o){try{return atob(o)}catch(l){throw typeof DOMException<"u"&&l instanceof DOMException?new z_("Invalid base64 string: "+l):l}})(e);return new Dt(t)}static fromUint8Array(e){const t=(function(o){let l="";for(let h=0;h<o.length;++h)l+=String.fromCharCode(o[h]);return l})(e);return new Dt(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const i=new Uint8Array(t.length);for(let o=0;o<t.length;o++)i[o]=t.charCodeAt(o);return i})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ae(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Dt.EMPTY_BYTE_STRING=new Dt("");const aA=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ci(r){if(Ue(!!r,39018),typeof r=="string"){let e=0;const t=aA.exec(r);if(Ue(!!t,46558,{timestamp:r}),t[1]){let o=t[1];o=(o+"000000000").substr(0,9),e=Number(o)}const i=new Date(r);return{seconds:Math.floor(i.getTime()/1e3),nanos:e}}return{seconds:ot(r.seconds),nanos:ot(r.nanos)}}function ot(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Ai(r){return typeof r=="string"?Dt.fromBase64String(r):Dt.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B_="server_timestamp",$_="__type__",q_="__previous_value__",W_="__local_write_time__";function Lf(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{})[$_])===null||t===void 0?void 0:t.stringValue)===B_}function Nc(r){const e=r.mapValue.fields[q_];return Lf(e)?Nc(e):e}function sl(r){const e=Ci(r.mapValue.fields[W_].timestampValue);return new Ye(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lA{constructor(e,t,i,o,l,h,f,p,v,E){this.databaseId=e,this.appId=t,this.persistenceKey=i,this.host=o,this.ssl=l,this.forceLongPolling=h,this.autoDetectLongPolling=f,this.longPollingOptions=p,this.useFetchStreams=v,this.isUsingEmulator=E}}const pc="(default)";class ol{constructor(e,t){this.projectId=e,this.database=t||pc}static empty(){return new ol("","")}get isDefaultDatabase(){return this.database===pc}isEqual(e){return e instanceof ol&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const H_="__type__",uA="__max__",qu={mapValue:{}},G_="__vector__",mc="value";function xi(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Lf(r)?4:hA(r)?9007199254740991:cA(r)?10:11:_e(28295,{value:r})}function ur(r,e){if(r===e)return!0;const t=xi(r);if(t!==xi(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return sl(r).isEqual(sl(e));case 3:return(function(o,l){if(typeof o.timestampValue=="string"&&typeof l.timestampValue=="string"&&o.timestampValue.length===l.timestampValue.length)return o.timestampValue===l.timestampValue;const h=Ci(o.timestampValue),f=Ci(l.timestampValue);return h.seconds===f.seconds&&h.nanos===f.nanos})(r,e);case 5:return r.stringValue===e.stringValue;case 6:return(function(o,l){return Ai(o.bytesValue).isEqual(Ai(l.bytesValue))})(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return(function(o,l){return ot(o.geoPointValue.latitude)===ot(l.geoPointValue.latitude)&&ot(o.geoPointValue.longitude)===ot(l.geoPointValue.longitude)})(r,e);case 2:return(function(o,l){if("integerValue"in o&&"integerValue"in l)return ot(o.integerValue)===ot(l.integerValue);if("doubleValue"in o&&"doubleValue"in l){const h=ot(o.doubleValue),f=ot(l.doubleValue);return h===f?fc(h)===fc(f):isNaN(h)&&isNaN(f)}return!1})(r,e);case 9:return ko(r.arrayValue.values||[],e.arrayValue.values||[],ur);case 10:case 11:return(function(o,l){const h=o.mapValue.fields||{},f=l.mapValue.fields||{};if(Ay(h)!==Ay(f))return!1;for(const p in h)if(h.hasOwnProperty(p)&&(f[p]===void 0||!ur(h[p],f[p])))return!1;return!0})(r,e);default:return _e(52216,{left:r})}}function al(r,e){return(r.values||[]).find((t=>ur(t,e)))!==void 0}function No(r,e){if(r===e)return 0;const t=xi(r),i=xi(e);if(t!==i)return Ae(t,i);switch(t){case 0:case 9007199254740991:return 0;case 1:return Ae(r.booleanValue,e.booleanValue);case 2:return(function(l,h){const f=ot(l.integerValue||l.doubleValue),p=ot(h.integerValue||h.doubleValue);return f<p?-1:f>p?1:f===p?0:isNaN(f)?isNaN(p)?0:-1:1})(r,e);case 3:return Ry(r.timestampValue,e.timestampValue);case 4:return Ry(sl(r),sl(e));case 5:return Xd(r.stringValue,e.stringValue);case 6:return(function(l,h){const f=Ai(l),p=Ai(h);return f.compareTo(p)})(r.bytesValue,e.bytesValue);case 7:return(function(l,h){const f=l.split("/"),p=h.split("/");for(let v=0;v<f.length&&v<p.length;v++){const E=Ae(f[v],p[v]);if(E!==0)return E}return Ae(f.length,p.length)})(r.referenceValue,e.referenceValue);case 8:return(function(l,h){const f=Ae(ot(l.latitude),ot(h.latitude));return f!==0?f:Ae(ot(l.longitude),ot(h.longitude))})(r.geoPointValue,e.geoPointValue);case 9:return ky(r.arrayValue,e.arrayValue);case 10:return(function(l,h){var f,p,v,E;const T=l.fields||{},S=h.fields||{},P=(f=T[mc])===null||f===void 0?void 0:f.arrayValue,z=(p=S[mc])===null||p===void 0?void 0:p.arrayValue,$=Ae(((v=P==null?void 0:P.values)===null||v===void 0?void 0:v.length)||0,((E=z==null?void 0:z.values)===null||E===void 0?void 0:E.length)||0);return $!==0?$:ky(P,z)})(r.mapValue,e.mapValue);case 11:return(function(l,h){if(l===qu.mapValue&&h===qu.mapValue)return 0;if(l===qu.mapValue)return 1;if(h===qu.mapValue)return-1;const f=l.fields||{},p=Object.keys(f),v=h.fields||{},E=Object.keys(v);p.sort(),E.sort();for(let T=0;T<p.length&&T<E.length;++T){const S=Xd(p[T],E[T]);if(S!==0)return S;const P=No(f[p[T]],v[E[T]]);if(P!==0)return P}return Ae(p.length,E.length)})(r.mapValue,e.mapValue);default:throw _e(23264,{le:t})}}function Ry(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return Ae(r,e);const t=Ci(r),i=Ci(e),o=Ae(t.seconds,i.seconds);return o!==0?o:Ae(t.nanos,i.nanos)}function ky(r,e){const t=r.values||[],i=e.values||[];for(let o=0;o<t.length&&o<i.length;++o){const l=No(t[o],i[o]);if(l)return l}return Ae(t.length,i.length)}function bo(r){return Jd(r)}function Jd(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){const i=Ci(t);return`time(${i.seconds},${i.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return Ai(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return pe.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let i="[",o=!0;for(const l of t.values||[])o?o=!1:i+=",",i+=Jd(l);return i+"]"})(r.arrayValue):"mapValue"in r?(function(t){const i=Object.keys(t.fields||{}).sort();let o="{",l=!0;for(const h of i)l?l=!1:o+=",",o+=`${h}:${Jd(t.fields[h])}`;return o+"}"})(r.mapValue):_e(61005,{value:r})}function Zu(r){switch(xi(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Nc(r);return e?16+Zu(e):16;case 5:return 2*r.stringValue.length;case 6:return Ai(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return(function(i){return(i.values||[]).reduce(((o,l)=>o+Zu(l)),0)})(r.arrayValue);case 10:case 11:return(function(i){let o=0;return Di(i.fields,((l,h)=>{o+=l.length+Zu(h)})),o})(r.mapValue);default:throw _e(13486,{value:r})}}function Py(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function Zd(r){return!!r&&"integerValue"in r}function Mf(r){return!!r&&"arrayValue"in r}function Ny(r){return!!r&&"nullValue"in r}function by(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function ec(r){return!!r&&"mapValue"in r}function cA(r){var e,t;return((t=(((e=r==null?void 0:r.mapValue)===null||e===void 0?void 0:e.fields)||{})[H_])===null||t===void 0?void 0:t.stringValue)===G_}function Ya(r){if(r.geoPointValue)return{geoPointValue:Object.assign({},r.geoPointValue)};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:Object.assign({},r.timestampValue)};if(r.mapValue){const e={mapValue:{fields:{}}};return Di(r.mapValue.fields,((t,i)=>e.mapValue.fields[t]=Ya(i))),e}if(r.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Ya(r.arrayValue.values[t]);return e}return Object.assign({},r)}function hA(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===uA}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rn{constructor(e){this.value=e}static empty(){return new rn({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let i=0;i<e.length-1;++i)if(t=(t.mapValue.fields||{})[e.get(i)],!ec(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ya(t)}setAll(e){let t=bt.emptyPath(),i={},o=[];e.forEach(((h,f)=>{if(!t.isImmediateParentOf(f)){const p=this.getFieldsMap(t);this.applyChanges(p,i,o),i={},o=[],t=f.popLast()}h?i[f.lastSegment()]=Ya(h):o.push(f.lastSegment())}));const l=this.getFieldsMap(t);this.applyChanges(l,i,o)}delete(e){const t=this.field(e.popLast());ec(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ur(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let i=0;i<e.length;++i){let o=t.mapValue.fields[e.get(i)];ec(o)&&o.mapValue.fields||(o={mapValue:{fields:{}}},t.mapValue.fields[e.get(i)]=o),t=o}return t.mapValue.fields}applyChanges(e,t,i){Di(t,((o,l)=>e[o]=l));for(const o of i)delete e[o]}clone(){return new rn(Ya(this.value))}}function K_(r){const e=[];return Di(r.fields,((t,i)=>{const o=new bt([t]);if(ec(i)){const l=K_(i.mapValue).fields;if(l.length===0)e.push(o);else for(const h of l)e.push(o.child(h))}else e.push(o)})),new fn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bt{constructor(e,t,i,o,l,h,f){this.key=e,this.documentType=t,this.version=i,this.readTime=o,this.createTime=l,this.data=h,this.documentState=f}static newInvalidDocument(e){return new Bt(e,0,Ee.min(),Ee.min(),Ee.min(),rn.empty(),0)}static newFoundDocument(e,t,i,o){return new Bt(e,1,t,Ee.min(),i,o,0)}static newNoDocument(e,t){return new Bt(e,2,t,Ee.min(),Ee.min(),rn.empty(),0)}static newUnknownDocument(e,t){return new Bt(e,3,t,Ee.min(),Ee.min(),rn.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Ee.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=rn.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=rn.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Ee.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Bt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Bt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gc{constructor(e,t){this.position=e,this.inclusive=t}}function Dy(r,e,t){let i=0;for(let o=0;o<r.position.length;o++){const l=e[o],h=r.position[o];if(l.field.isKeyField()?i=pe.comparator(pe.fromName(h.referenceValue),t.key):i=No(h,t.data.field(l.field)),l.dir==="desc"&&(i*=-1),i!==0)break}return i}function Oy(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!ur(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ll{constructor(e,t="asc"){this.field=e,this.dir=t}}function dA(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Q_{}class ct extends Q_{constructor(e,t,i){super(),this.field=e,this.op=t,this.value=i}static create(e,t,i){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,i):new pA(e,t,i):t==="array-contains"?new yA(e,i):t==="in"?new vA(e,i):t==="not-in"?new _A(e,i):t==="array-contains-any"?new wA(e,i):new ct(e,t,i)}static createKeyFieldInFilter(e,t,i){return t==="in"?new mA(e,i):new gA(e,i)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(No(t,this.value)):t!==null&&xi(this.value)===xi(t)&&this.matchesComparison(No(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return _e(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class qn extends Q_{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new qn(e,t)}matches(e){return Y_(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}}function Y_(r){return r.op==="and"}function X_(r){return fA(r)&&Y_(r)}function fA(r){for(const e of r.filters)if(e instanceof qn)return!1;return!0}function ef(r){if(r instanceof ct)return r.field.canonicalString()+r.op.toString()+bo(r.value);if(X_(r))return r.filters.map((e=>ef(e))).join(",");{const e=r.filters.map((t=>ef(t))).join(",");return`${r.op}(${e})`}}function J_(r,e){return r instanceof ct?(function(i,o){return o instanceof ct&&i.op===o.op&&i.field.isEqual(o.field)&&ur(i.value,o.value)})(r,e):r instanceof qn?(function(i,o){return o instanceof qn&&i.op===o.op&&i.filters.length===o.filters.length?i.filters.reduce(((l,h,f)=>l&&J_(h,o.filters[f])),!0):!1})(r,e):void _e(19439)}function Z_(r){return r instanceof ct?(function(t){return`${t.field.canonicalString()} ${t.op} ${bo(t.value)}`})(r):r instanceof qn?(function(t){return t.op.toString()+" {"+t.getFilters().map(Z_).join(" ,")+"}"})(r):"Filter"}class pA extends ct{constructor(e,t,i){super(e,t,i),this.key=pe.fromName(i.referenceValue)}matches(e){const t=pe.comparator(e.key,this.key);return this.matchesComparison(t)}}class mA extends ct{constructor(e,t){super(e,"in",t),this.keys=e0("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}}class gA extends ct{constructor(e,t){super(e,"not-in",t),this.keys=e0("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}}function e0(r,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((i=>pe.fromName(i.referenceValue)))}class yA extends ct{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Mf(t)&&al(t.arrayValue,this.value)}}class vA extends ct{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&al(this.value.arrayValue,t)}}class _A extends ct{constructor(e,t){super(e,"not-in",t)}matches(e){if(al(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!al(this.value.arrayValue,t)}}class wA extends ct{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Mf(t)||!t.arrayValue.values)&&t.arrayValue.values.some((i=>al(this.value.arrayValue,i)))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EA{constructor(e,t=null,i=[],o=[],l=null,h=null,f=null){this.path=e,this.collectionGroup=t,this.orderBy=i,this.filters=o,this.limit=l,this.startAt=h,this.endAt=f,this.Pe=null}}function Vy(r,e=null,t=[],i=[],o=null,l=null,h=null){return new EA(r,e,t,i,o,l,h)}function Ff(r){const e=Te(r);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((i=>ef(i))).join(","),t+="|ob:",t+=e.orderBy.map((i=>(function(l){return l.field.canonicalString()+l.dir})(i))).join(","),Pc(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((i=>bo(i))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((i=>bo(i))).join(",")),e.Pe=t}return e.Pe}function Uf(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!dA(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!J_(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!Oy(r.startAt,e.startAt)&&Oy(r.endAt,e.endAt)}function tf(r){return pe.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qo{constructor(e,t=null,i=[],o=[],l=null,h="F",f=null,p=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=i,this.filters=o,this.limit=l,this.limitType=h,this.startAt=f,this.endAt=p,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}}function TA(r,e,t,i,o,l,h,f){return new qo(r,e,t,i,o,l,h,f)}function t0(r){return new qo(r)}function jy(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function n0(r){return r.collectionGroup!==null}function Xa(r){const e=Te(r);if(e.Te===null){e.Te=[];const t=new Set;for(const l of e.explicitOrderBy)e.Te.push(l),t.add(l.field.canonicalString());const i=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(h){let f=new _t(bt.comparator);return h.filters.forEach((p=>{p.getFlattenedFilters().forEach((v=>{v.isInequality()&&(f=f.add(v.field))}))})),f})(e).forEach((l=>{t.has(l.canonicalString())||l.isKeyField()||e.Te.push(new ll(l,i))})),t.has(bt.keyField().canonicalString())||e.Te.push(new ll(bt.keyField(),i))}return e.Te}function ir(r){const e=Te(r);return e.Ie||(e.Ie=IA(e,Xa(r))),e.Ie}function IA(r,e){if(r.limitType==="F")return Vy(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map((o=>{const l=o.dir==="desc"?"asc":"desc";return new ll(o.field,l)}));const t=r.endAt?new gc(r.endAt.position,r.endAt.inclusive):null,i=r.startAt?new gc(r.startAt.position,r.startAt.inclusive):null;return Vy(r.path,r.collectionGroup,e,r.filters,r.limit,t,i)}}function nf(r,e){const t=r.filters.concat([e]);return new qo(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function rf(r,e,t){return new qo(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function bc(r,e){return Uf(ir(r),ir(e))&&r.limitType===e.limitType}function r0(r){return`${Ff(ir(r))}|lt:${r.limitType}`}function vo(r){return`Query(target=${(function(t){let i=t.path.canonicalString();return t.collectionGroup!==null&&(i+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(i+=`, filters: [${t.filters.map((o=>Z_(o))).join(", ")}]`),Pc(t.limit)||(i+=", limit: "+t.limit),t.orderBy.length>0&&(i+=`, orderBy: [${t.orderBy.map((o=>(function(h){return`${h.field.canonicalString()} (${h.dir})`})(o))).join(", ")}]`),t.startAt&&(i+=", startAt: ",i+=t.startAt.inclusive?"b:":"a:",i+=t.startAt.position.map((o=>bo(o))).join(",")),t.endAt&&(i+=", endAt: ",i+=t.endAt.inclusive?"a:":"b:",i+=t.endAt.position.map((o=>bo(o))).join(",")),`Target(${i})`})(ir(r))}; limitType=${r.limitType})`}function Dc(r,e){return e.isFoundDocument()&&(function(i,o){const l=o.key.path;return i.collectionGroup!==null?o.key.hasCollectionId(i.collectionGroup)&&i.path.isPrefixOf(l):pe.isDocumentKey(i.path)?i.path.isEqual(l):i.path.isImmediateParentOf(l)})(r,e)&&(function(i,o){for(const l of Xa(i))if(!l.field.isKeyField()&&o.data.field(l.field)===null)return!1;return!0})(r,e)&&(function(i,o){for(const l of i.filters)if(!l.matches(o))return!1;return!0})(r,e)&&(function(i,o){return!(i.startAt&&!(function(h,f,p){const v=Dy(h,f,p);return h.inclusive?v<=0:v<0})(i.startAt,Xa(i),o)||i.endAt&&!(function(h,f,p){const v=Dy(h,f,p);return h.inclusive?v>=0:v>0})(i.endAt,Xa(i),o))})(r,e)}function SA(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function i0(r){return(e,t)=>{let i=!1;for(const o of Xa(r)){const l=CA(o,e,t);if(l!==0)return l;i=i||o.field.isKeyField()}return 0}}function CA(r,e,t){const i=r.field.isKeyField()?pe.comparator(e.key,t.key):(function(l,h,f){const p=h.data.field(l),v=f.data.field(l);return p!==null&&v!==null?No(p,v):_e(42886)})(r.field,e,t);switch(r.dir){case"asc":return i;case"desc":return-1*i;default:return _e(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Es{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),i=this.inner[t];if(i!==void 0){for(const[o,l]of i)if(this.equalsFn(o,e))return l}}has(e){return this.get(e)!==void 0}set(e,t){const i=this.mapKeyFn(e),o=this.inner[i];if(o===void 0)return this.inner[i]=[[e,t]],void this.innerSize++;for(let l=0;l<o.length;l++)if(this.equalsFn(o[l][0],e))return void(o[l]=[e,t]);o.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),i=this.inner[t];if(i===void 0)return!1;for(let o=0;o<i.length;o++)if(this.equalsFn(i[o][0],e))return i.length===1?delete this.inner[t]:i.splice(o,1),this.innerSize--,!0;return!1}forEach(e){Di(this.inner,((t,i)=>{for(const[o,l]of i)e(o,l)}))}isEmpty(){return U_(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AA=new tt(pe.comparator);function jr(){return AA}const s0=new tt(pe.comparator);function Ha(...r){let e=s0;for(const t of r)e=e.insert(t.key,t);return e}function o0(r){let e=s0;return r.forEach(((t,i)=>e=e.insert(t,i.overlayedDocument))),e}function hs(){return Ja()}function a0(){return Ja()}function Ja(){return new Es((r=>r.toString()),((r,e)=>r.isEqual(e)))}const xA=new tt(pe.comparator),RA=new _t(pe.comparator);function Ne(...r){let e=RA;for(const t of r)e=e.add(t);return e}const kA=new _t(Ae);function PA(){return kA}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zf(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:fc(e)?"-0":e}}function l0(r){return{integerValue:""+r}}function NA(r,e){return iA(e)?l0(e):zf(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oc{constructor(){this._=void 0}}function bA(r,e,t){return r instanceof ul?(function(o,l){const h={fields:{[$_]:{stringValue:B_},[W_]:{timestampValue:{seconds:o.seconds,nanos:o.nanoseconds}}}};return l&&Lf(l)&&(l=Nc(l)),l&&(h.fields[q_]=l),{mapValue:h}})(t,e):r instanceof cl?c0(r,e):r instanceof hl?h0(r,e):(function(o,l){const h=u0(o,l),f=Ly(h)+Ly(o.Ee);return Zd(h)&&Zd(o.Ee)?l0(f):zf(o.serializer,f)})(r,e)}function DA(r,e,t){return r instanceof cl?c0(r,e):r instanceof hl?h0(r,e):t}function u0(r,e){return r instanceof yc?(function(i){return Zd(i)||(function(l){return!!l&&"doubleValue"in l})(i)})(e)?e:{integerValue:0}:null}class ul extends Oc{}class cl extends Oc{constructor(e){super(),this.elements=e}}function c0(r,e){const t=d0(e);for(const i of r.elements)t.some((o=>ur(o,i)))||t.push(i);return{arrayValue:{values:t}}}class hl extends Oc{constructor(e){super(),this.elements=e}}function h0(r,e){let t=d0(e);for(const i of r.elements)t=t.filter((o=>!ur(o,i)));return{arrayValue:{values:t}}}class yc extends Oc{constructor(e,t){super(),this.serializer=e,this.Ee=t}}function Ly(r){return ot(r.integerValue||r.doubleValue)}function d0(r){return Mf(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OA{constructor(e,t){this.field=e,this.transform=t}}function VA(r,e){return r.field.isEqual(e.field)&&(function(i,o){return i instanceof cl&&o instanceof cl||i instanceof hl&&o instanceof hl?ko(i.elements,o.elements,ur):i instanceof yc&&o instanceof yc?ur(i.Ee,o.Ee):i instanceof ul&&o instanceof ul})(r.transform,e.transform)}class jA{constructor(e,t){this.version=e,this.transformResults=t}}class sr{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new sr}static exists(e){return new sr(void 0,e)}static updateTime(e){return new sr(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function tc(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}class Vc{}function f0(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new m0(r.key,sr.none()):new wl(r.key,r.data,sr.none());{const t=r.data,i=rn.empty();let o=new _t(bt.comparator);for(let l of e.fields)if(!o.has(l)){let h=t.field(l);h===null&&l.length>1&&(l=l.popLast(),h=t.field(l)),h===null?i.delete(l):i.set(l,h),o=o.add(l)}return new Oi(r.key,i,new fn(o.toArray()),sr.none())}}function LA(r,e,t){r instanceof wl?(function(o,l,h){const f=o.value.clone(),p=Fy(o.fieldTransforms,l,h.transformResults);f.setAll(p),l.convertToFoundDocument(h.version,f).setHasCommittedMutations()})(r,e,t):r instanceof Oi?(function(o,l,h){if(!tc(o.precondition,l))return void l.convertToUnknownDocument(h.version);const f=Fy(o.fieldTransforms,l,h.transformResults),p=l.data;p.setAll(p0(o)),p.setAll(f),l.convertToFoundDocument(h.version,p).setHasCommittedMutations()})(r,e,t):(function(o,l,h){l.convertToNoDocument(h.version).setHasCommittedMutations()})(0,e,t)}function Za(r,e,t,i){return r instanceof wl?(function(l,h,f,p){if(!tc(l.precondition,h))return f;const v=l.value.clone(),E=Uy(l.fieldTransforms,p,h);return v.setAll(E),h.convertToFoundDocument(h.version,v).setHasLocalMutations(),null})(r,e,t,i):r instanceof Oi?(function(l,h,f,p){if(!tc(l.precondition,h))return f;const v=Uy(l.fieldTransforms,p,h),E=h.data;return E.setAll(p0(l)),E.setAll(v),h.convertToFoundDocument(h.version,E).setHasLocalMutations(),f===null?null:f.unionWith(l.fieldMask.fields).unionWith(l.fieldTransforms.map((T=>T.field)))})(r,e,t,i):(function(l,h,f){return tc(l.precondition,h)?(h.convertToNoDocument(h.version).setHasLocalMutations(),null):f})(r,e,t)}function MA(r,e){let t=null;for(const i of r.fieldTransforms){const o=e.data.field(i.field),l=u0(i.transform,o||null);l!=null&&(t===null&&(t=rn.empty()),t.set(i.field,l))}return t||null}function My(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(i,o){return i===void 0&&o===void 0||!(!i||!o)&&ko(i,o,((l,h)=>VA(l,h)))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}class wl extends Vc{constructor(e,t,i,o=[]){super(),this.key=e,this.value=t,this.precondition=i,this.fieldTransforms=o,this.type=0}getFieldMask(){return null}}class Oi extends Vc{constructor(e,t,i,o,l=[]){super(),this.key=e,this.data=t,this.fieldMask=i,this.precondition=o,this.fieldTransforms=l,this.type=1}getFieldMask(){return this.fieldMask}}function p0(r){const e=new Map;return r.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){const i=r.data.field(t);e.set(t,i)}})),e}function Fy(r,e,t){const i=new Map;Ue(r.length===t.length,32656,{Ae:t.length,Re:r.length});for(let o=0;o<t.length;o++){const l=r[o],h=l.transform,f=e.data.field(l.field);i.set(l.field,DA(h,f,t[o]))}return i}function Uy(r,e,t){const i=new Map;for(const o of r){const l=o.transform,h=t.data.field(o.field);i.set(o.field,bA(l,h,e))}return i}class m0 extends Vc{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class FA extends Vc{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UA{constructor(e,t,i,o){this.batchId=e,this.localWriteTime=t,this.baseMutations=i,this.mutations=o}applyToRemoteDocument(e,t){const i=t.mutationResults;for(let o=0;o<this.mutations.length;o++){const l=this.mutations[o];l.key.isEqual(e.key)&&LA(l,e,i[o])}}applyToLocalView(e,t){for(const i of this.baseMutations)i.key.isEqual(e.key)&&(t=Za(i,e,t,this.localWriteTime));for(const i of this.mutations)i.key.isEqual(e.key)&&(t=Za(i,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const i=a0();return this.mutations.forEach((o=>{const l=e.get(o.key),h=l.overlayedDocument;let f=this.applyToLocalView(h,l.mutatedFields);f=t.has(o.key)?null:f;const p=f0(h,f);p!==null&&i.set(o.key,p),h.isValidDocument()||h.convertToNoDocument(Ee.min())})),i}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Ne())}isEqual(e){return this.batchId===e.batchId&&ko(this.mutations,e.mutations,((t,i)=>My(t,i)))&&ko(this.baseMutations,e.baseMutations,((t,i)=>My(t,i)))}}class Bf{constructor(e,t,i,o){this.batch=e,this.commitVersion=t,this.mutationResults=i,this.docVersions=o}static from(e,t,i){Ue(e.mutations.length===i.length,58842,{Ve:e.mutations.length,me:i.length});let o=(function(){return xA})();const l=e.mutations;for(let h=0;h<l.length;h++)o=o.insert(l[h].key,i[h].version);return new Bf(e,t,i,o)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zA{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BA{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ut,Ve;function $A(r){switch(r){case H.OK:return _e(64938);case H.CANCELLED:case H.UNKNOWN:case H.DEADLINE_EXCEEDED:case H.RESOURCE_EXHAUSTED:case H.INTERNAL:case H.UNAVAILABLE:case H.UNAUTHENTICATED:return!1;case H.INVALID_ARGUMENT:case H.NOT_FOUND:case H.ALREADY_EXISTS:case H.PERMISSION_DENIED:case H.FAILED_PRECONDITION:case H.ABORTED:case H.OUT_OF_RANGE:case H.UNIMPLEMENTED:case H.DATA_LOSS:return!0;default:return _e(15467,{code:r})}}function g0(r){if(r===void 0)return Vr("GRPC error has no .code"),H.UNKNOWN;switch(r){case ut.OK:return H.OK;case ut.CANCELLED:return H.CANCELLED;case ut.UNKNOWN:return H.UNKNOWN;case ut.DEADLINE_EXCEEDED:return H.DEADLINE_EXCEEDED;case ut.RESOURCE_EXHAUSTED:return H.RESOURCE_EXHAUSTED;case ut.INTERNAL:return H.INTERNAL;case ut.UNAVAILABLE:return H.UNAVAILABLE;case ut.UNAUTHENTICATED:return H.UNAUTHENTICATED;case ut.INVALID_ARGUMENT:return H.INVALID_ARGUMENT;case ut.NOT_FOUND:return H.NOT_FOUND;case ut.ALREADY_EXISTS:return H.ALREADY_EXISTS;case ut.PERMISSION_DENIED:return H.PERMISSION_DENIED;case ut.FAILED_PRECONDITION:return H.FAILED_PRECONDITION;case ut.ABORTED:return H.ABORTED;case ut.OUT_OF_RANGE:return H.OUT_OF_RANGE;case ut.UNIMPLEMENTED:return H.UNIMPLEMENTED;case ut.DATA_LOSS:return H.DATA_LOSS;default:return _e(39323,{code:r})}}(Ve=ut||(ut={}))[Ve.OK=0]="OK",Ve[Ve.CANCELLED=1]="CANCELLED",Ve[Ve.UNKNOWN=2]="UNKNOWN",Ve[Ve.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ve[Ve.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ve[Ve.NOT_FOUND=5]="NOT_FOUND",Ve[Ve.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ve[Ve.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ve[Ve.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ve[Ve.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ve[Ve.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ve[Ve.ABORTED=10]="ABORTED",Ve[Ve.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ve[Ve.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ve[Ve.INTERNAL=13]="INTERNAL",Ve[Ve.UNAVAILABLE=14]="UNAVAILABLE",Ve[Ve.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qA=new wi([4294967295,4294967295],0);function zy(r){const e=j_().encode(r),t=new R_;return t.update(e),new Uint8Array(t.digest())}function By(r){const e=new DataView(r.buffer),t=e.getUint32(0,!0),i=e.getUint32(4,!0),o=e.getUint32(8,!0),l=e.getUint32(12,!0);return[new wi([t,i],0),new wi([o,l],0)]}class $f{constructor(e,t,i){if(this.bitmap=e,this.padding=t,this.hashCount=i,t<0||t>=8)throw new Ga(`Invalid padding: ${t}`);if(i<0)throw new Ga(`Invalid hash count: ${i}`);if(e.length>0&&this.hashCount===0)throw new Ga(`Invalid hash count: ${i}`);if(e.length===0&&t!==0)throw new Ga(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=wi.fromNumber(this.fe)}pe(e,t,i){let o=e.add(t.multiply(wi.fromNumber(i)));return o.compare(qA)===1&&(o=new wi([o.getBits(0),o.getBits(1)],0)),o.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;const t=zy(e),[i,o]=By(t);for(let l=0;l<this.hashCount;l++){const h=this.pe(i,o,l);if(!this.ye(h))return!1}return!0}static create(e,t,i){const o=e%8==0?0:8-e%8,l=new Uint8Array(Math.ceil(e/8)),h=new $f(l,o,t);return i.forEach((f=>h.insert(f))),h}insert(e){if(this.fe===0)return;const t=zy(e),[i,o]=By(t);for(let l=0;l<this.hashCount;l++){const h=this.pe(i,o,l);this.we(h)}}we(e){const t=Math.floor(e/8),i=e%8;this.bitmap[t]|=1<<i}}class Ga extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jc{constructor(e,t,i,o,l){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=i,this.documentUpdates=o,this.resolvedLimboDocuments=l}static createSynthesizedRemoteEventForCurrentChange(e,t,i){const o=new Map;return o.set(e,El.createSynthesizedTargetChangeForCurrentChange(e,t,i)),new jc(Ee.min(),o,new tt(Ae),jr(),Ne())}}class El{constructor(e,t,i,o,l){this.resumeToken=e,this.current=t,this.addedDocuments=i,this.modifiedDocuments=o,this.removedDocuments=l}static createSynthesizedTargetChangeForCurrentChange(e,t,i){return new El(i,t,Ne(),Ne(),Ne())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nc{constructor(e,t,i,o){this.Se=e,this.removedTargetIds=t,this.key=i,this.be=o}}class y0{constructor(e,t){this.targetId=e,this.De=t}}class v0{constructor(e,t,i=Dt.EMPTY_BYTE_STRING,o=null){this.state=e,this.targetIds=t,this.resumeToken=i,this.cause=o}}class $y{constructor(){this.ve=0,this.Ce=qy(),this.Fe=Dt.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Ne(),t=Ne(),i=Ne();return this.Ce.forEach(((o,l)=>{switch(l){case 0:e=e.add(o);break;case 2:t=t.add(o);break;case 1:i=i.add(o);break;default:_e(38017,{changeType:l})}})),new El(this.Fe,this.Me,e,t,i)}ke(){this.xe=!1,this.Ce=qy()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,Ue(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}}class WA{constructor(e){this.We=e,this.Ge=new Map,this.ze=jr(),this.je=Wu(),this.Je=Wu(),this.He=new tt(Ae)}Ye(e){for(const t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(const t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{const i=this.tt(t);switch(e.state){case 0:this.nt(t)&&i.Be(e.resumeToken);break;case 1:i.Ue(),i.Oe||i.ke(),i.Be(e.resumeToken);break;case 2:i.Ue(),i.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(i.Ke(),i.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),i.Be(e.resumeToken));break;default:_e(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((i,o)=>{this.nt(o)&&t(o)}))}it(e){const t=e.targetId,i=e.De.count,o=this.st(t);if(o){const l=o.target;if(tf(l))if(i===0){const h=new pe(l.path);this.Xe(t,h,Bt.newNoDocument(h,Ee.min()))}else Ue(i===1,20013,{expectedCount:i});else{const h=this.ot(t);if(h!==i){const f=this._t(e),p=f?this.ut(f,e,h):1;if(p!==0){this.rt(t);const v=p===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,v)}}}}}_t(e){const t=e.De.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:i="",padding:o=0},hashCount:l=0}=t;let h,f;try{h=Ai(i).toUint8Array()}catch(p){if(p instanceof z_)return Ii("Decoding the base64 bloom filter in existence filter failed ("+p.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw p}try{f=new $f(h,o,l)}catch(p){return Ii(p instanceof Ga?"BloomFilter error: ":"Applying bloom filter failed: ",p),null}return f.fe===0?null:f}ut(e,t,i){return t.De.count===i-this.ht(e,t.targetId)?0:2}ht(e,t){const i=this.We.getRemoteKeysForTarget(t);let o=0;return i.forEach((l=>{const h=this.We.lt(),f=`projects/${h.projectId}/databases/${h.database}/documents/${l.path.canonicalString()}`;e.mightContain(f)||(this.Xe(t,l,null),o++)})),o}Pt(e){const t=new Map;this.Ge.forEach(((l,h)=>{const f=this.st(h);if(f){if(l.current&&tf(f.target)){const p=new pe(f.target.path);this.Tt(p).has(h)||this.It(h,p)||this.Xe(h,p,Bt.newNoDocument(p,e))}l.Ne&&(t.set(h,l.Le()),l.ke())}}));let i=Ne();this.Je.forEach(((l,h)=>{let f=!0;h.forEachWhile((p=>{const v=this.st(p);return!v||v.purpose==="TargetPurposeLimboResolution"||(f=!1,!1)})),f&&(i=i.add(l))})),this.ze.forEach(((l,h)=>h.setReadTime(e)));const o=new jc(e,t,this.He,this.ze,i);return this.ze=jr(),this.je=Wu(),this.Je=Wu(),this.He=new tt(Ae),o}Ze(e,t){if(!this.nt(e))return;const i=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,i),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,i){if(!this.nt(e))return;const o=this.tt(e);this.It(e,t)?o.qe(t,1):o.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),i&&(this.ze=this.ze.insert(t,i))}removeTarget(e){this.Ge.delete(e)}ot(e){const t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new $y,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new _t(Ae),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new _t(Ae),this.je=this.je.insert(e,t)),t}nt(e){const t=this.st(e)!==null;return t||ae("WatchChangeAggregator","Detected inactive target",e),t}st(e){const t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new $y),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}}function Wu(){return new tt(pe.comparator)}function qy(){return new tt(pe.comparator)}const HA={asc:"ASCENDING",desc:"DESCENDING"},GA={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},KA={and:"AND",or:"OR"};class QA{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function sf(r,e){return r.useProto3Json||Pc(e)?e:{value:e}}function vc(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function _0(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function YA(r,e){return vc(r,e.toTimestamp())}function or(r){return Ue(!!r,49232),Ee.fromTimestamp((function(t){const i=Ci(t);return new Ye(i.seconds,i.nanos)})(r))}function qf(r,e){return of(r,e).canonicalString()}function of(r,e){const t=(function(o){return new Ge(["projects",o.projectId,"databases",o.database])})(r).child("documents");return e===void 0?t:t.child(e)}function w0(r){const e=Ge.fromString(r);return Ue(C0(e),10190,{key:e.toString()}),e}function af(r,e){return qf(r.databaseId,e.path)}function Dd(r,e){const t=w0(e);if(t.get(1)!==r.databaseId.projectId)throw new se(H.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new se(H.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new pe(T0(t))}function E0(r,e){return qf(r.databaseId,e)}function XA(r){const e=w0(r);return e.length===4?Ge.emptyPath():T0(e)}function lf(r){return new Ge(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function T0(r){return Ue(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function Wy(r,e,t){return{name:af(r,e),fields:t.value.mapValue.fields}}function JA(r,e){let t;if("targetChange"in e){e.targetChange;const i=(function(v){return v==="NO_CHANGE"?0:v==="ADD"?1:v==="REMOVE"?2:v==="CURRENT"?3:v==="RESET"?4:_e(39313,{state:v})})(e.targetChange.targetChangeType||"NO_CHANGE"),o=e.targetChange.targetIds||[],l=(function(v,E){return v.useProto3Json?(Ue(E===void 0||typeof E=="string",58123),Dt.fromBase64String(E||"")):(Ue(E===void 0||E instanceof Buffer||E instanceof Uint8Array,16193),Dt.fromUint8Array(E||new Uint8Array))})(r,e.targetChange.resumeToken),h=e.targetChange.cause,f=h&&(function(v){const E=v.code===void 0?H.UNKNOWN:g0(v.code);return new se(E,v.message||"")})(h);t=new v0(i,o,l,f||null)}else if("documentChange"in e){e.documentChange;const i=e.documentChange;i.document,i.document.name,i.document.updateTime;const o=Dd(r,i.document.name),l=or(i.document.updateTime),h=i.document.createTime?or(i.document.createTime):Ee.min(),f=new rn({mapValue:{fields:i.document.fields}}),p=Bt.newFoundDocument(o,l,h,f),v=i.targetIds||[],E=i.removedTargetIds||[];t=new nc(v,E,p.key,p)}else if("documentDelete"in e){e.documentDelete;const i=e.documentDelete;i.document;const o=Dd(r,i.document),l=i.readTime?or(i.readTime):Ee.min(),h=Bt.newNoDocument(o,l),f=i.removedTargetIds||[];t=new nc([],f,h.key,h)}else if("documentRemove"in e){e.documentRemove;const i=e.documentRemove;i.document;const o=Dd(r,i.document),l=i.removedTargetIds||[];t=new nc([],l,o,null)}else{if(!("filter"in e))return _e(11601,{At:e});{e.filter;const i=e.filter;i.targetId;const{count:o=0,unchangedNames:l}=i,h=new BA(o,l),f=i.targetId;t=new y0(f,h)}}return t}function ZA(r,e){let t;if(e instanceof wl)t={update:Wy(r,e.key,e.value)};else if(e instanceof m0)t={delete:af(r,e.key)};else if(e instanceof Oi)t={update:Wy(r,e.key,e.data),updateMask:lx(e.fieldMask)};else{if(!(e instanceof FA))return _e(16599,{Rt:e.type});t={verify:af(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((i=>(function(l,h){const f=h.transform;if(f instanceof ul)return{fieldPath:h.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(f instanceof cl)return{fieldPath:h.field.canonicalString(),appendMissingElements:{values:f.elements}};if(f instanceof hl)return{fieldPath:h.field.canonicalString(),removeAllFromArray:{values:f.elements}};if(f instanceof yc)return{fieldPath:h.field.canonicalString(),increment:f.Ee};throw _e(20930,{transform:h.transform})})(0,i)))),e.precondition.isNone||(t.currentDocument=(function(o,l){return l.updateTime!==void 0?{updateTime:YA(o,l.updateTime)}:l.exists!==void 0?{exists:l.exists}:_e(27497)})(r,e.precondition)),t}function ex(r,e){return r&&r.length>0?(Ue(e!==void 0,14353),r.map((t=>(function(o,l){let h=o.updateTime?or(o.updateTime):or(l);return h.isEqual(Ee.min())&&(h=or(l)),new jA(h,o.transformResults||[])})(t,e)))):[]}function tx(r,e){return{documents:[E0(r,e.path)]}}function nx(r,e){const t={structuredQuery:{}},i=e.path;let o;e.collectionGroup!==null?(o=i,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(o=i.popLast(),t.structuredQuery.from=[{collectionId:i.lastSegment()}]),t.parent=E0(r,o);const l=(function(v){if(v.length!==0)return S0(qn.create(v,"and"))})(e.filters);l&&(t.structuredQuery.where=l);const h=(function(v){if(v.length!==0)return v.map((E=>(function(S){return{field:_o(S.field),direction:sx(S.dir)}})(E)))})(e.orderBy);h&&(t.structuredQuery.orderBy=h);const f=sf(r,e.limit);return f!==null&&(t.structuredQuery.limit=f),e.startAt&&(t.structuredQuery.startAt=(function(v){return{before:v.inclusive,values:v.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(v){return{before:!v.inclusive,values:v.position}})(e.endAt)),{Vt:t,parent:o}}function rx(r){let e=XA(r.parent);const t=r.structuredQuery,i=t.from?t.from.length:0;let o=null;if(i>0){Ue(i===1,65062);const E=t.from[0];E.allDescendants?o=E.collectionId:e=e.child(E.collectionId)}let l=[];t.where&&(l=(function(T){const S=I0(T);return S instanceof qn&&X_(S)?S.getFilters():[S]})(t.where));let h=[];t.orderBy&&(h=(function(T){return T.map((S=>(function(z){return new ll(wo(z.field),(function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(z.direction))})(S)))})(t.orderBy));let f=null;t.limit&&(f=(function(T){let S;return S=typeof T=="object"?T.value:T,Pc(S)?null:S})(t.limit));let p=null;t.startAt&&(p=(function(T){const S=!!T.before,P=T.values||[];return new gc(P,S)})(t.startAt));let v=null;return t.endAt&&(v=(function(T){const S=!T.before,P=T.values||[];return new gc(P,S)})(t.endAt)),TA(e,o,h,l,f,"F",p,v)}function ix(r,e){const t=(function(o){switch(o){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return _e(28987,{purpose:o})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function I0(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const i=wo(t.unaryFilter.field);return ct.create(i,"==",{doubleValue:NaN});case"IS_NULL":const o=wo(t.unaryFilter.field);return ct.create(o,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const l=wo(t.unaryFilter.field);return ct.create(l,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const h=wo(t.unaryFilter.field);return ct.create(h,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return _e(61313);default:return _e(60726)}})(r):r.fieldFilter!==void 0?(function(t){return ct.create(wo(t.fieldFilter.field),(function(o){switch(o){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return _e(58110);default:return _e(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return qn.create(t.compositeFilter.filters.map((i=>I0(i))),(function(o){switch(o){case"AND":return"and";case"OR":return"or";default:return _e(1026)}})(t.compositeFilter.op))})(r):_e(30097,{filter:r})}function sx(r){return HA[r]}function ox(r){return GA[r]}function ax(r){return KA[r]}function _o(r){return{fieldPath:r.canonicalString()}}function wo(r){return bt.fromServerFormat(r.fieldPath)}function S0(r){return r instanceof ct?(function(t){if(t.op==="=="){if(by(t.value))return{unaryFilter:{field:_o(t.field),op:"IS_NAN"}};if(Ny(t.value))return{unaryFilter:{field:_o(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(by(t.value))return{unaryFilter:{field:_o(t.field),op:"IS_NOT_NAN"}};if(Ny(t.value))return{unaryFilter:{field:_o(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:_o(t.field),op:ox(t.op),value:t.value}}})(r):r instanceof qn?(function(t){const i=t.getFilters().map((o=>S0(o)));return i.length===1?i[0]:{compositeFilter:{op:ax(t.op),filters:i}}})(r):_e(54877,{filter:r})}function lx(r){const e=[];return r.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function C0(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mi{constructor(e,t,i,o,l=Ee.min(),h=Ee.min(),f=Dt.EMPTY_BYTE_STRING,p=null){this.target=e,this.targetId=t,this.purpose=i,this.sequenceNumber=o,this.snapshotVersion=l,this.lastLimboFreeSnapshotVersion=h,this.resumeToken=f,this.expectedCount=p}withSequenceNumber(e){return new mi(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new mi(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new mi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new mi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ux{constructor(e){this.gt=e}}function cx(r){const e=rx({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?rf(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hx{constructor(){this.Dn=new dx}addToCollectionParentIndex(e,t){return this.Dn.add(t),G.resolve()}getCollectionParents(e,t){return G.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return G.resolve()}deleteFieldIndex(e,t){return G.resolve()}deleteAllFieldIndexes(e){return G.resolve()}createTargetIndexes(e,t){return G.resolve()}getDocumentsMatchingTarget(e,t){return G.resolve(null)}getIndexType(e,t){return G.resolve(0)}getFieldIndexes(e,t){return G.resolve([])}getNextCollectionGroupToUpdate(e){return G.resolve(null)}getMinOffset(e,t){return G.resolve(Si.min())}getMinOffsetFromCollectionGroup(e,t){return G.resolve(Si.min())}updateCollectionGroup(e,t,i){return G.resolve()}updateIndexEntries(e,t){return G.resolve()}}class dx{constructor(){this.index={}}add(e){const t=e.lastSegment(),i=e.popLast(),o=this.index[t]||new _t(Ge.comparator),l=!o.has(i);return this.index[t]=o.add(i),l}has(e){const t=e.lastSegment(),i=e.popLast(),o=this.index[t];return o&&o.has(i)}getEntries(e){return(this.index[e]||new _t(Ge.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hy={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},A0=41943040;class nn{static withCacheSize(e){return new nn(e,nn.DEFAULT_COLLECTION_PERCENTILE,nn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,i){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */nn.DEFAULT_COLLECTION_PERCENTILE=10,nn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,nn.DEFAULT=new nn(A0,nn.DEFAULT_COLLECTION_PERCENTILE,nn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),nn.DISABLED=new nn(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Do{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new Do(0)}static ur(){return new Do(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gy="LruGarbageCollector",fx=1048576;function Ky([r,e],[t,i]){const o=Ae(r,t);return o===0?Ae(e,i):o}class px{constructor(e){this.Tr=e,this.buffer=new _t(Ky),this.Ir=0}dr(){return++this.Ir}Er(e){const t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{const i=this.buffer.last();Ky(t,i)<0&&(this.buffer=this.buffer.delete(i).add(t))}}get maxValue(){return this.buffer.last()[0]}}class mx{constructor(e,t,i){this.garbageCollector=e,this.asyncQueue=t,this.localStore=i,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){ae(Gy,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){$o(t)?ae(Gy,"Ignoring IndexedDB error during garbage collection: ",t):await Bo(t)}await this.Rr(3e5)}))}}class gx{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((i=>Math.floor(t/100*i)))}nthSequenceNumber(e,t){if(t===0)return G.resolve(kc.ue);const i=new px(t);return this.Vr.forEachTarget(e,(o=>i.Er(o.sequenceNumber))).next((()=>this.Vr.gr(e,(o=>i.Er(o))))).next((()=>i.maxValue))}removeTargets(e,t,i){return this.Vr.removeTargets(e,t,i)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(ae("LruGarbageCollector","Garbage collection skipped; disabled"),G.resolve(Hy)):this.getCacheSize(e).next((i=>i<this.params.cacheSizeCollectionThreshold?(ae("LruGarbageCollector",`Garbage collection skipped; Cache size ${i} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Hy):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let i,o,l,h,f,p,v;const E=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((T=>(T>this.params.maximumSequenceNumbersToCollect?(ae("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${T}`),o=this.params.maximumSequenceNumbersToCollect):o=T,h=Date.now(),this.nthSequenceNumber(e,o)))).next((T=>(i=T,f=Date.now(),this.removeTargets(e,i,t)))).next((T=>(l=T,p=Date.now(),this.removeOrphanedDocuments(e,i)))).next((T=>(v=Date.now(),yo()<=ke.DEBUG&&ae("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${h-E}ms
	Determined least recently used ${o} in `+(f-h)+`ms
	Removed ${l} targets in `+(p-f)+`ms
	Removed ${T} documents in `+(v-p)+`ms
Total Duration: ${v-E}ms`),G.resolve({didRun:!0,sequenceNumbersCollected:o,targetsRemoved:l,documentsRemoved:T}))))}}function yx(r,e){return new gx(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vx{constructor(){this.changes=new Es((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Bt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const i=this.changes.get(t);return i!==void 0?G.resolve(i):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _x{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wx{constructor(e,t,i,o){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=i,this.indexManager=o}getDocument(e,t){let i=null;return this.documentOverlayCache.getOverlay(e,t).next((o=>(i=o,this.remoteDocumentCache.getEntry(e,t)))).next((o=>(i!==null&&Za(i.mutation,o,fn.empty(),Ye.now()),o)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((i=>this.getLocalViewOfDocuments(e,i,Ne()).next((()=>i))))}getLocalViewOfDocuments(e,t,i=Ne()){const o=hs();return this.populateOverlays(e,o,t).next((()=>this.computeViews(e,t,o,i).next((l=>{let h=Ha();return l.forEach(((f,p)=>{h=h.insert(f,p.overlayedDocument)})),h}))))}getOverlayedDocuments(e,t){const i=hs();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,Ne())))}populateOverlays(e,t,i){const o=[];return i.forEach((l=>{t.has(l)||o.push(l)})),this.documentOverlayCache.getOverlays(e,o).next((l=>{l.forEach(((h,f)=>{t.set(h,f)}))}))}computeViews(e,t,i,o){let l=jr();const h=Ja(),f=(function(){return Ja()})();return t.forEach(((p,v)=>{const E=i.get(v.key);o.has(v.key)&&(E===void 0||E.mutation instanceof Oi)?l=l.insert(v.key,v):E!==void 0?(h.set(v.key,E.mutation.getFieldMask()),Za(E.mutation,v,E.mutation.getFieldMask(),Ye.now())):h.set(v.key,fn.empty())})),this.recalculateAndSaveOverlays(e,l).next((p=>(p.forEach(((v,E)=>h.set(v,E))),t.forEach(((v,E)=>{var T;return f.set(v,new _x(E,(T=h.get(v))!==null&&T!==void 0?T:null))})),f)))}recalculateAndSaveOverlays(e,t){const i=Ja();let o=new tt(((h,f)=>h-f)),l=Ne();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((h=>{for(const f of h)f.keys().forEach((p=>{const v=t.get(p);if(v===null)return;let E=i.get(p)||fn.empty();E=f.applyToLocalView(v,E),i.set(p,E);const T=(o.get(f.batchId)||Ne()).add(p);o=o.insert(f.batchId,T)}))})).next((()=>{const h=[],f=o.getReverseIterator();for(;f.hasNext();){const p=f.getNext(),v=p.key,E=p.value,T=a0();E.forEach((S=>{if(!l.has(S)){const P=f0(t.get(S),i.get(S));P!==null&&T.set(S,P),l=l.add(S)}})),h.push(this.documentOverlayCache.saveOverlays(e,v,T))}return G.waitFor(h)})).next((()=>i))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((i=>this.recalculateAndSaveOverlays(e,i)))}getDocumentsMatchingQuery(e,t,i,o){return(function(h){return pe.isDocumentKey(h.path)&&h.collectionGroup===null&&h.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):n0(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,i,o):this.getDocumentsMatchingCollectionQuery(e,t,i,o)}getNextDocuments(e,t,i,o){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,i,o).next((l=>{const h=o-l.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,i.largestBatchId,o-l.size):G.resolve(hs());let f=il,p=l;return h.next((v=>G.forEach(v,((E,T)=>(f<T.largestBatchId&&(f=T.largestBatchId),l.get(E)?G.resolve():this.remoteDocumentCache.getEntry(e,E).next((S=>{p=p.insert(E,S)}))))).next((()=>this.populateOverlays(e,v,l))).next((()=>this.computeViews(e,p,v,Ne()))).next((E=>({batchId:f,changes:o0(E)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new pe(t)).next((i=>{let o=Ha();return i.isFoundDocument()&&(o=o.insert(i.key,i)),o}))}getDocumentsMatchingCollectionGroupQuery(e,t,i,o){const l=t.collectionGroup;let h=Ha();return this.indexManager.getCollectionParents(e,l).next((f=>G.forEach(f,(p=>{const v=(function(T,S){return new qo(S,null,T.explicitOrderBy.slice(),T.filters.slice(),T.limit,T.limitType,T.startAt,T.endAt)})(t,p.child(l));return this.getDocumentsMatchingCollectionQuery(e,v,i,o).next((E=>{E.forEach(((T,S)=>{h=h.insert(T,S)}))}))})).next((()=>h))))}getDocumentsMatchingCollectionQuery(e,t,i,o){let l;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,i.largestBatchId).next((h=>(l=h,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,i,l,o)))).next((h=>{l.forEach(((p,v)=>{const E=v.getKey();h.get(E)===null&&(h=h.insert(E,Bt.newInvalidDocument(E)))}));let f=Ha();return h.forEach(((p,v)=>{const E=l.get(p);E!==void 0&&Za(E.mutation,v,fn.empty(),Ye.now()),Dc(t,v)&&(f=f.insert(p,v))})),f}))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ex{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return G.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(o){return{id:o.id,version:o.version,createTime:or(o.createTime)}})(t)),G.resolve()}getNamedQuery(e,t){return G.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(o){return{name:o.name,query:cx(o.bundledQuery),readTime:or(o.readTime)}})(t)),G.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tx{constructor(){this.overlays=new tt(pe.comparator),this.kr=new Map}getOverlay(e,t){return G.resolve(this.overlays.get(t))}getOverlays(e,t){const i=hs();return G.forEach(t,(o=>this.getOverlay(e,o).next((l=>{l!==null&&i.set(o,l)})))).next((()=>i))}saveOverlays(e,t,i){return i.forEach(((o,l)=>{this.wt(e,t,l)})),G.resolve()}removeOverlaysForBatchId(e,t,i){const o=this.kr.get(i);return o!==void 0&&(o.forEach((l=>this.overlays=this.overlays.remove(l))),this.kr.delete(i)),G.resolve()}getOverlaysForCollection(e,t,i){const o=hs(),l=t.length+1,h=new pe(t.child("")),f=this.overlays.getIteratorFrom(h);for(;f.hasNext();){const p=f.getNext().value,v=p.getKey();if(!t.isPrefixOf(v.path))break;v.path.length===l&&p.largestBatchId>i&&o.set(p.getKey(),p)}return G.resolve(o)}getOverlaysForCollectionGroup(e,t,i,o){let l=new tt(((v,E)=>v-E));const h=this.overlays.getIterator();for(;h.hasNext();){const v=h.getNext().value;if(v.getKey().getCollectionGroup()===t&&v.largestBatchId>i){let E=l.get(v.largestBatchId);E===null&&(E=hs(),l=l.insert(v.largestBatchId,E)),E.set(v.getKey(),v)}}const f=hs(),p=l.getIterator();for(;p.hasNext()&&(p.getNext().value.forEach(((v,E)=>f.set(v,E))),!(f.size()>=o)););return G.resolve(f)}wt(e,t,i){const o=this.overlays.get(i.key);if(o!==null){const h=this.kr.get(o.largestBatchId).delete(i.key);this.kr.set(o.largestBatchId,h)}this.overlays=this.overlays.insert(i.key,new zA(t,i));let l=this.kr.get(t);l===void 0&&(l=Ne(),this.kr.set(t,l)),this.kr.set(t,l.add(i.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ix{constructor(){this.sessionToken=Dt.EMPTY_BYTE_STRING}getSessionToken(e){return G.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,G.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wf{constructor(){this.qr=new _t(At.Qr),this.$r=new _t(At.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){const i=new At(e,t);this.qr=this.qr.add(i),this.$r=this.$r.add(i)}Kr(e,t){e.forEach((i=>this.addReference(i,t)))}removeReference(e,t){this.Wr(new At(e,t))}Gr(e,t){e.forEach((i=>this.removeReference(i,t)))}zr(e){const t=new pe(new Ge([])),i=new At(t,e),o=new At(t,e+1),l=[];return this.$r.forEachInRange([i,o],(h=>{this.Wr(h),l.push(h.key)})),l}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){const t=new pe(new Ge([])),i=new At(t,e),o=new At(t,e+1);let l=Ne();return this.$r.forEachInRange([i,o],(h=>{l=l.add(h.key)})),l}containsKey(e){const t=new At(e,0),i=this.qr.firstAfterOrEqual(t);return i!==null&&e.isEqual(i.key)}}class At{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return pe.comparator(e.key,t.key)||Ae(e.Hr,t.Hr)}static Ur(e,t){return Ae(e.Hr,t.Hr)||pe.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sx{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new _t(At.Qr)}checkEmpty(e){return G.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,i,o){const l=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const h=new UA(l,t,i,o);this.mutationQueue.push(h);for(const f of o)this.Yr=this.Yr.add(new At(f.key,l)),this.indexManager.addToCollectionParentIndex(e,f.key.path.popLast());return G.resolve(h)}lookupMutationBatch(e,t){return G.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){const i=t+1,o=this.Xr(i),l=o<0?0:o;return G.resolve(this.mutationQueue.length>l?this.mutationQueue[l]:null)}getHighestUnacknowledgedBatchId(){return G.resolve(this.mutationQueue.length===0?jf:this.er-1)}getAllMutationBatches(e){return G.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const i=new At(t,0),o=new At(t,Number.POSITIVE_INFINITY),l=[];return this.Yr.forEachInRange([i,o],(h=>{const f=this.Zr(h.Hr);l.push(f)})),G.resolve(l)}getAllMutationBatchesAffectingDocumentKeys(e,t){let i=new _t(Ae);return t.forEach((o=>{const l=new At(o,0),h=new At(o,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([l,h],(f=>{i=i.add(f.Hr)}))})),G.resolve(this.ei(i))}getAllMutationBatchesAffectingQuery(e,t){const i=t.path,o=i.length+1;let l=i;pe.isDocumentKey(l)||(l=l.child(""));const h=new At(new pe(l),0);let f=new _t(Ae);return this.Yr.forEachWhile((p=>{const v=p.key.path;return!!i.isPrefixOf(v)&&(v.length===o&&(f=f.add(p.Hr)),!0)}),h),G.resolve(this.ei(f))}ei(e){const t=[];return e.forEach((i=>{const o=this.Zr(i);o!==null&&t.push(o)})),t}removeMutationBatch(e,t){Ue(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let i=this.Yr;return G.forEach(t.mutations,(o=>{const l=new At(o.key,t.batchId);return i=i.delete(l),this.referenceDelegate.markPotentiallyOrphaned(e,o.key)})).next((()=>{this.Yr=i}))}rr(e){}containsKey(e,t){const i=new At(t,0),o=this.Yr.firstAfterOrEqual(i);return G.resolve(t.isEqual(o&&o.key))}performConsistencyCheck(e){return this.mutationQueue.length,G.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cx{constructor(e){this.ni=e,this.docs=(function(){return new tt(pe.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const i=t.key,o=this.docs.get(i),l=o?o.size:0,h=this.ni(t);return this.docs=this.docs.insert(i,{document:t.mutableCopy(),size:h}),this.size+=h-l,this.indexManager.addToCollectionParentIndex(e,i.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const i=this.docs.get(t);return G.resolve(i?i.document.mutableCopy():Bt.newInvalidDocument(t))}getEntries(e,t){let i=jr();return t.forEach((o=>{const l=this.docs.get(o);i=i.insert(o,l?l.document.mutableCopy():Bt.newInvalidDocument(o))})),G.resolve(i)}getDocumentsMatchingQuery(e,t,i,o){let l=jr();const h=t.path,f=new pe(h.child("__id-9223372036854775808__")),p=this.docs.getIteratorFrom(f);for(;p.hasNext();){const{key:v,value:{document:E}}=p.getNext();if(!h.isPrefixOf(v.path))break;v.path.length>h.length+1||eA(ZC(E),i)<=0||(o.has(E.key)||Dc(t,E))&&(l=l.insert(E.key,E.mutableCopy()))}return G.resolve(l)}getAllFromCollectionGroup(e,t,i,o){_e(9500)}ri(e,t){return G.forEach(this.docs,(i=>t(i)))}newChangeBuffer(e){return new Ax(this)}getSize(e){return G.resolve(this.size)}}class Ax extends vx{constructor(e){super(),this.Or=e}applyChanges(e){const t=[];return this.changes.forEach(((i,o)=>{o.isValidDocument()?t.push(this.Or.addEntry(e,o)):this.Or.removeEntry(i)})),G.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xx{constructor(e){this.persistence=e,this.ii=new Es((t=>Ff(t)),Uf),this.lastRemoteSnapshotVersion=Ee.min(),this.highestTargetId=0,this.si=0,this.oi=new Wf,this.targetCount=0,this._i=Do.ar()}forEachTarget(e,t){return this.ii.forEach(((i,o)=>t(o))),G.resolve()}getLastRemoteSnapshotVersion(e){return G.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return G.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),G.resolve(this.highestTargetId)}setTargetsMetadata(e,t,i){return i&&(this.lastRemoteSnapshotVersion=i),t>this.si&&(this.si=t),G.resolve()}hr(e){this.ii.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this._i=new Do(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,G.resolve()}updateTargetData(e,t){return this.hr(t),G.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,G.resolve()}removeTargets(e,t,i){let o=0;const l=[];return this.ii.forEach(((h,f)=>{f.sequenceNumber<=t&&i.get(f.targetId)===null&&(this.ii.delete(h),l.push(this.removeMatchingKeysForTargetId(e,f.targetId)),o++)})),G.waitFor(l).next((()=>o))}getTargetCount(e){return G.resolve(this.targetCount)}getTargetData(e,t){const i=this.ii.get(t)||null;return G.resolve(i)}addMatchingKeys(e,t,i){return this.oi.Kr(t,i),G.resolve()}removeMatchingKeys(e,t,i){this.oi.Gr(t,i);const o=this.persistence.referenceDelegate,l=[];return o&&t.forEach((h=>{l.push(o.markPotentiallyOrphaned(e,h))})),G.waitFor(l)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),G.resolve()}getMatchingKeysForTargetId(e,t){const i=this.oi.Jr(t);return G.resolve(i)}containsKey(e,t){return G.resolve(this.oi.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x0{constructor(e,t){this.ai={},this.overlays={},this.ui=new kc(0),this.ci=!1,this.ci=!0,this.li=new Ix,this.referenceDelegate=e(this),this.hi=new xx(this),this.indexManager=new hx,this.remoteDocumentCache=(function(o){return new Cx(o)})((i=>this.referenceDelegate.Pi(i))),this.serializer=new ux(t),this.Ti=new Ex(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Tx,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let i=this.ai[e.toKey()];return i||(i=new Sx(t,this.referenceDelegate),this.ai[e.toKey()]=i),i}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,i){ae("MemoryPersistence","Starting transaction:",e);const o=new Rx(this.ui.next());return this.referenceDelegate.Ii(),i(o).next((l=>this.referenceDelegate.di(o).next((()=>l)))).toPromise().then((l=>(o.raiseOnCommittedEvent(),l)))}Ei(e,t){return G.or(Object.values(this.ai).map((i=>()=>i.containsKey(e,t))))}}class Rx extends nA{constructor(e){super(),this.currentSequenceNumber=e}}class Hf{constructor(e){this.persistence=e,this.Ai=new Wf,this.Ri=null}static Vi(e){return new Hf(e)}get mi(){if(this.Ri)return this.Ri;throw _e(60996)}addReference(e,t,i){return this.Ai.addReference(i,t),this.mi.delete(i.toString()),G.resolve()}removeReference(e,t,i){return this.Ai.removeReference(i,t),this.mi.add(i.toString()),G.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),G.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((o=>this.mi.add(o.toString())));const i=this.persistence.getTargetCache();return i.getMatchingKeysForTargetId(e,t.targetId).next((o=>{o.forEach((l=>this.mi.add(l.toString())))})).next((()=>i.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return G.forEach(this.mi,(i=>{const o=pe.fromPath(i);return this.fi(e,o).next((l=>{l||t.removeEntry(o,Ee.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((i=>{i?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return G.or([()=>G.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}}class _c{constructor(e,t){this.persistence=e,this.gi=new Es((i=>sA(i.path)),((i,o)=>i.isEqual(o))),this.garbageCollector=yx(this,t)}static Vi(e,t){return new _c(e,t)}Ii(){}di(e){return G.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){const t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((i=>t.next((o=>i+o))))}yr(e){let t=0;return this.gr(e,(i=>{t++})).next((()=>t))}gr(e,t){return G.forEach(this.gi,((i,o)=>this.Sr(e,i,o).next((l=>l?G.resolve():t(o)))))}removeTargets(e,t,i){return this.persistence.getTargetCache().removeTargets(e,t,i)}removeOrphanedDocuments(e,t){let i=0;const o=this.persistence.getRemoteDocumentCache(),l=o.newChangeBuffer();return o.ri(e,(h=>this.Sr(e,h,t).next((f=>{f||(i++,l.removeEntry(h,Ee.min()))})))).next((()=>l.apply(e))).next((()=>i))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),G.resolve()}removeTarget(e,t){const i=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,i)}addReference(e,t,i){return this.gi.set(i,e.currentSequenceNumber),G.resolve()}removeReference(e,t,i){return this.gi.set(i,e.currentSequenceNumber),G.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),G.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Zu(e.data.value)),t}Sr(e,t,i){return G.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const o=this.gi.get(t);return G.resolve(o!==void 0&&o>i)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gf{constructor(e,t,i,o){this.targetId=e,this.fromCache=t,this.Is=i,this.ds=o}static Es(e,t){let i=Ne(),o=Ne();for(const l of t.docChanges)switch(l.type){case 0:i=i.add(l.doc.key);break;case 1:o=o.add(l.doc.key)}return new Gf(e,t.fromCache,i,o)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kx{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Px{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return iI()?8:rA($t())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,i,o){const l={result:null};return this.ps(e,t).next((h=>{l.result=h})).next((()=>{if(!l.result)return this.ys(e,t,o,i).next((h=>{l.result=h}))})).next((()=>{if(l.result)return;const h=new kx;return this.ws(e,t,h).next((f=>{if(l.result=f,this.Rs)return this.Ss(e,t,h,f.size)}))})).next((()=>l.result))}Ss(e,t,i,o){return i.documentReadCount<this.Vs?(yo()<=ke.DEBUG&&ae("QueryEngine","SDK will not create cache indexes for query:",vo(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),G.resolve()):(yo()<=ke.DEBUG&&ae("QueryEngine","Query:",vo(t),"scans",i.documentReadCount,"local documents and returns",o,"documents as results."),i.documentReadCount>this.fs*o?(yo()<=ke.DEBUG&&ae("QueryEngine","The SDK decides to create cache indexes for query:",vo(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ir(t))):G.resolve())}ps(e,t){if(jy(t))return G.resolve(null);let i=ir(t);return this.indexManager.getIndexType(e,i).next((o=>o===0?null:(t.limit!==null&&o===1&&(t=rf(t,null,"F"),i=ir(t)),this.indexManager.getDocumentsMatchingTarget(e,i).next((l=>{const h=Ne(...l);return this.gs.getDocuments(e,h).next((f=>this.indexManager.getMinOffset(e,i).next((p=>{const v=this.bs(t,f);return this.Ds(t,v,h,p.readTime)?this.ps(e,rf(t,null,"F")):this.vs(e,v,t,p)}))))})))))}ys(e,t,i,o){return jy(t)||o.isEqual(Ee.min())?G.resolve(null):this.gs.getDocuments(e,i).next((l=>{const h=this.bs(t,l);return this.Ds(t,h,i,o)?G.resolve(null):(yo()<=ke.DEBUG&&ae("QueryEngine","Re-using previous result from %s to execute query: %s",o.toString(),vo(t)),this.vs(e,h,t,JC(o,il)).next((f=>f)))}))}bs(e,t){let i=new _t(i0(e));return t.forEach(((o,l)=>{Dc(e,l)&&(i=i.add(l))})),i}Ds(e,t,i,o){if(e.limit===null)return!1;if(i.size!==t.size)return!0;const l=e.limitType==="F"?t.last():t.first();return!!l&&(l.hasPendingWrites||l.version.compareTo(o)>0)}ws(e,t,i){return yo()<=ke.DEBUG&&ae("QueryEngine","Using full collection scan to execute query:",vo(t)),this.gs.getDocumentsMatchingQuery(e,t,Si.min(),i)}vs(e,t,i,o){return this.gs.getDocumentsMatchingQuery(e,i,o).next((l=>(t.forEach((h=>{l=l.insert(h.key,h)})),l)))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kf="LocalStore",Nx=3e8;class bx{constructor(e,t,i,o){this.persistence=e,this.Cs=t,this.serializer=o,this.Fs=new tt(Ae),this.Ms=new Es((l=>Ff(l)),Uf),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(i)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new wx(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}}function Dx(r,e,t,i){return new bx(r,e,t,i)}async function R0(r,e){const t=Te(r);return await t.persistence.runTransaction("Handle user change","readonly",(i=>{let o;return t.mutationQueue.getAllMutationBatches(i).next((l=>(o=l,t.Ns(e),t.mutationQueue.getAllMutationBatches(i)))).next((l=>{const h=[],f=[];let p=Ne();for(const v of o){h.push(v.batchId);for(const E of v.mutations)p=p.add(E.key)}for(const v of l){f.push(v.batchId);for(const E of v.mutations)p=p.add(E.key)}return t.localDocuments.getDocuments(i,p).next((v=>({Bs:v,removedBatchIds:h,addedBatchIds:f})))}))}))}function Ox(r,e){const t=Te(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(i=>{const o=e.batch.keys(),l=t.Os.newChangeBuffer({trackRemovals:!0});return(function(f,p,v,E){const T=v.batch,S=T.keys();let P=G.resolve();return S.forEach((z=>{P=P.next((()=>E.getEntry(p,z))).next(($=>{const O=v.docVersions.get(z);Ue(O!==null,48541),$.version.compareTo(O)<0&&(T.applyToRemoteDocument($,v),$.isValidDocument()&&($.setReadTime(v.commitVersion),E.addEntry($)))}))})),P.next((()=>f.mutationQueue.removeMutationBatch(p,T)))})(t,i,e,l).next((()=>l.apply(i))).next((()=>t.mutationQueue.performConsistencyCheck(i))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(i,o,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(i,(function(f){let p=Ne();for(let v=0;v<f.mutationResults.length;++v)f.mutationResults[v].transformResults.length>0&&(p=p.add(f.batch.mutations[v].key));return p})(e)))).next((()=>t.localDocuments.getDocuments(i,o)))}))}function k0(r){const e=Te(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Vx(r,e){const t=Te(r),i=e.snapshotVersion;let o=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(l=>{const h=t.Os.newChangeBuffer({trackRemovals:!0});o=t.Fs;const f=[];e.targetChanges.forEach(((E,T)=>{const S=o.get(T);if(!S)return;f.push(t.hi.removeMatchingKeys(l,E.removedDocuments,T).next((()=>t.hi.addMatchingKeys(l,E.addedDocuments,T))));let P=S.withSequenceNumber(l.currentSequenceNumber);e.targetMismatches.get(T)!==null?P=P.withResumeToken(Dt.EMPTY_BYTE_STRING,Ee.min()).withLastLimboFreeSnapshotVersion(Ee.min()):E.resumeToken.approximateByteSize()>0&&(P=P.withResumeToken(E.resumeToken,i)),o=o.insert(T,P),(function($,O,Z){return $.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-$.snapshotVersion.toMicroseconds()>=Nx?!0:Z.addedDocuments.size+Z.modifiedDocuments.size+Z.removedDocuments.size>0})(S,P,E)&&f.push(t.hi.updateTargetData(l,P))}));let p=jr(),v=Ne();if(e.documentUpdates.forEach((E=>{e.resolvedLimboDocuments.has(E)&&f.push(t.persistence.referenceDelegate.updateLimboDocument(l,E))})),f.push(jx(l,h,e.documentUpdates).next((E=>{p=E.Ls,v=E.ks}))),!i.isEqual(Ee.min())){const E=t.hi.getLastRemoteSnapshotVersion(l).next((T=>t.hi.setTargetsMetadata(l,l.currentSequenceNumber,i)));f.push(E)}return G.waitFor(f).next((()=>h.apply(l))).next((()=>t.localDocuments.getLocalViewOfDocuments(l,p,v))).next((()=>p))})).then((l=>(t.Fs=o,l)))}function jx(r,e,t){let i=Ne(),o=Ne();return t.forEach((l=>i=i.add(l))),e.getEntries(r,i).next((l=>{let h=jr();return t.forEach(((f,p)=>{const v=l.get(f);p.isFoundDocument()!==v.isFoundDocument()&&(o=o.add(f)),p.isNoDocument()&&p.version.isEqual(Ee.min())?(e.removeEntry(f,p.readTime),h=h.insert(f,p)):!v.isValidDocument()||p.version.compareTo(v.version)>0||p.version.compareTo(v.version)===0&&v.hasPendingWrites?(e.addEntry(p),h=h.insert(f,p)):ae(Kf,"Ignoring outdated watch update for ",f,". Current version:",v.version," Watch version:",p.version)})),{Ls:h,ks:o}}))}function Lx(r,e){const t=Te(r);return t.persistence.runTransaction("Get next mutation batch","readonly",(i=>(e===void 0&&(e=jf),t.mutationQueue.getNextMutationBatchAfterBatchId(i,e))))}function Mx(r,e){const t=Te(r);return t.persistence.runTransaction("Allocate target","readwrite",(i=>{let o;return t.hi.getTargetData(i,e).next((l=>l?(o=l,G.resolve(o)):t.hi.allocateTargetId(i).next((h=>(o=new mi(e,h,"TargetPurposeListen",i.currentSequenceNumber),t.hi.addTargetData(i,o).next((()=>o)))))))})).then((i=>{const o=t.Fs.get(i.targetId);return(o===null||i.snapshotVersion.compareTo(o.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(i.targetId,i),t.Ms.set(e,i.targetId)),i}))}async function uf(r,e,t){const i=Te(r),o=i.Fs.get(e),l=t?"readwrite":"readwrite-primary";try{t||await i.persistence.runTransaction("Release target",l,(h=>i.persistence.referenceDelegate.removeTarget(h,o)))}catch(h){if(!$o(h))throw h;ae(Kf,`Failed to update sequence numbers for target ${e}: ${h}`)}i.Fs=i.Fs.remove(e),i.Ms.delete(o.target)}function Qy(r,e,t){const i=Te(r);let o=Ee.min(),l=Ne();return i.persistence.runTransaction("Execute query","readwrite",(h=>(function(p,v,E){const T=Te(p),S=T.Ms.get(E);return S!==void 0?G.resolve(T.Fs.get(S)):T.hi.getTargetData(v,E)})(i,h,ir(e)).next((f=>{if(f)return o=f.lastLimboFreeSnapshotVersion,i.hi.getMatchingKeysForTargetId(h,f.targetId).next((p=>{l=p}))})).next((()=>i.Cs.getDocumentsMatchingQuery(h,e,t?o:Ee.min(),t?l:Ne()))).next((f=>(Fx(i,SA(e),f),{documents:f,qs:l})))))}function Fx(r,e,t){let i=r.xs.get(e)||Ee.min();t.forEach(((o,l)=>{l.readTime.compareTo(i)>0&&(i=l.readTime)})),r.xs.set(e,i)}class Yy{constructor(){this.activeTargetIds=PA()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Ux{constructor(){this.Fo=new Yy,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,i){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,i){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Yy,Promise.resolve()}handleUserChange(e,t,i){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zx{xo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xy="ConnectivityMonitor";class Jy{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){ae(Xy,"Network connectivity changed: AVAILABLE");for(const e of this.ko)e(0)}Lo(){ae(Xy,"Network connectivity changed: UNAVAILABLE");for(const e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Hu=null;function cf(){return Hu===null?Hu=(function(){return 268435456+Math.round(2147483648*Math.random())})():Hu++,"0x"+Hu.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Od="RestConnection",Bx={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class $x{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),o=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${i}/databases/${o}`,this.Ko=this.databaseId.database===pc?`project_id=${i}`:`project_id=${i}&database_id=${o}`}Wo(e,t,i,o,l){const h=cf(),f=this.Go(e,t.toUriEncodedString());ae(Od,`Sending RPC '${e}' ${h}:`,f,i);const p={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(p,o,l);const{host:v}=new URL(f),E=Mo(v);return this.jo(e,f,p,i,E).then((T=>(ae(Od,`Received RPC '${e}' ${h}: `,T),T)),(T=>{throw Ii(Od,`RPC '${e}' ${h} failed with error: `,T,"url: ",f,"request:",i),T}))}Jo(e,t,i,o,l,h){return this.Wo(e,t,i,o,l)}zo(e,t,i){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+zo})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((o,l)=>e[l]=o)),i&&i.headers.forEach(((o,l)=>e[l]=o))}Go(e,t){const i=Bx[e];return`${this.$o}/v1/${t}:${i}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qx{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ut="WebChannelConnection";class Wx extends $x{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,i,o,l){const h=cf();return new Promise(((f,p)=>{const v=new k_;v.setWithCredentials(!0),v.listenOnce(P_.COMPLETE,(()=>{try{switch(v.getLastErrorCode()){case Ju.NO_ERROR:const T=v.getResponseJson();ae(Ut,`XHR for RPC '${e}' ${h} received:`,JSON.stringify(T)),f(T);break;case Ju.TIMEOUT:ae(Ut,`RPC '${e}' ${h} timed out`),p(new se(H.DEADLINE_EXCEEDED,"Request time out"));break;case Ju.HTTP_ERROR:const S=v.getStatus();if(ae(Ut,`RPC '${e}' ${h} failed with status:`,S,"response text:",v.getResponseText()),S>0){let P=v.getResponseJson();Array.isArray(P)&&(P=P[0]);const z=P==null?void 0:P.error;if(z&&z.status&&z.message){const $=(function(Z){const ie=Z.toLowerCase().replace(/_/g,"-");return Object.values(H).indexOf(ie)>=0?ie:H.UNKNOWN})(z.status);p(new se($,z.message))}else p(new se(H.UNKNOWN,"Server responded with status "+v.getStatus()))}else p(new se(H.UNAVAILABLE,"Connection failed."));break;default:_e(9055,{c_:e,streamId:h,l_:v.getLastErrorCode(),h_:v.getLastError()})}}finally{ae(Ut,`RPC '${e}' ${h} completed.`)}}));const E=JSON.stringify(o);ae(Ut,`RPC '${e}' ${h} sending request:`,o),v.send(t,"POST",E,i,15)}))}P_(e,t,i){const o=cf(),l=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],h=D_(),f=b_(),p={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},v=this.longPollingOptions.timeoutSeconds;v!==void 0&&(p.longPollingTimeout=Math.round(1e3*v)),this.useFetchStreams&&(p.useFetchStreams=!0),this.zo(p.initMessageHeaders,t,i),p.encodeInitMessageHeaders=!0;const E=l.join("");ae(Ut,`Creating RPC '${e}' stream ${o}: ${E}`,p);const T=h.createWebChannel(E,p);this.T_(T);let S=!1,P=!1;const z=new qx({Ho:O=>{P?ae(Ut,`Not sending because RPC '${e}' stream ${o} is closed:`,O):(S||(ae(Ut,`Opening RPC '${e}' stream ${o} transport.`),T.open(),S=!0),ae(Ut,`RPC '${e}' stream ${o} sending:`,O),T.send(O))},Yo:()=>T.close()}),$=(O,Z,ie)=>{O.listen(Z,(re=>{try{ie(re)}catch(ne){setTimeout((()=>{throw ne}),0)}}))};return $(T,Wa.EventType.OPEN,(()=>{P||(ae(Ut,`RPC '${e}' stream ${o} transport opened.`),z.s_())})),$(T,Wa.EventType.CLOSE,(()=>{P||(P=!0,ae(Ut,`RPC '${e}' stream ${o} transport closed`),z.__(),this.I_(T))})),$(T,Wa.EventType.ERROR,(O=>{P||(P=!0,Ii(Ut,`RPC '${e}' stream ${o} transport errored. Name:`,O.name,"Message:",O.message),z.__(new se(H.UNAVAILABLE,"The operation could not be completed")))})),$(T,Wa.EventType.MESSAGE,(O=>{var Z;if(!P){const ie=O.data[0];Ue(!!ie,16349);const re=ie,ne=(re==null?void 0:re.error)||((Z=re[0])===null||Z===void 0?void 0:Z.error);if(ne){ae(Ut,`RPC '${e}' stream ${o} received error:`,ne);const Ie=ne.status;let Se=(function(R){const b=ut[R];if(b!==void 0)return g0(b)})(Ie),N=ne.message;Se===void 0&&(Se=H.INTERNAL,N="Unknown error status: "+Ie+" with message "+ne.message),P=!0,z.__(new se(Se,N)),T.close()}else ae(Ut,`RPC '${e}' stream ${o} received:`,ie),z.a_(ie)}})),$(f,N_.STAT_EVENT,(O=>{O.stat===Yd.PROXY?ae(Ut,`RPC '${e}' stream ${o} detected buffering proxy`):O.stat===Yd.NOPROXY&&ae(Ut,`RPC '${e}' stream ${o} detected no buffering proxy`)})),setTimeout((()=>{z.o_()}),0),z}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}}function Vd(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lc(r){return new QA(r,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P0{constructor(e,t,i=1e3,o=1.5,l=6e4){this.Fi=e,this.timerId=t,this.d_=i,this.E_=o,this.A_=l,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();const t=Math.floor(this.R_+this.p_()),i=Math.max(0,Date.now()-this.m_),o=Math.max(0,t-i);o>0&&ae("ExponentialBackoff",`Backing off for ${o} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${i} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,o,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zy="PersistentStream";class N0{constructor(e,t,i,o,l,h,f,p){this.Fi=e,this.w_=i,this.S_=o,this.connection=l,this.authCredentialsProvider=h,this.appCheckCredentialsProvider=f,this.listener=p,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new P0(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===H.RESOURCE_EXHAUSTED?(Vr(t.toString()),Vr("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===H.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;const e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([i,o])=>{this.b_===t&&this.W_(i,o)}),(i=>{e((()=>{const o=new se(H.UNKNOWN,"Fetching auth token failed: "+i.message);return this.G_(o)}))}))}W_(e,t){const i=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{i((()=>this.listener.Zo()))})),this.stream.e_((()=>{i((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((o=>{i((()=>this.G_(o)))})),this.stream.onMessage((o=>{i((()=>++this.C_==1?this.j_(o):this.onNext(o)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return ae(Zy,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(ae(Zy,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}}class Hx extends N0{constructor(e,t,i,o,l,h){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,i,o,h),this.serializer=l}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();const t=JA(this.serializer,e),i=(function(l){if(!("targetChange"in l))return Ee.min();const h=l.targetChange;return h.targetIds&&h.targetIds.length?Ee.min():h.readTime?or(h.readTime):Ee.min()})(e);return this.listener.J_(t,i)}H_(e){const t={};t.database=lf(this.serializer),t.addTarget=(function(l,h){let f;const p=h.target;if(f=tf(p)?{documents:tx(l,p)}:{query:nx(l,p).Vt},f.targetId=h.targetId,h.resumeToken.approximateByteSize()>0){f.resumeToken=_0(l,h.resumeToken);const v=sf(l,h.expectedCount);v!==null&&(f.expectedCount=v)}else if(h.snapshotVersion.compareTo(Ee.min())>0){f.readTime=vc(l,h.snapshotVersion.toTimestamp());const v=sf(l,h.expectedCount);v!==null&&(f.expectedCount=v)}return f})(this.serializer,e);const i=ix(this.serializer,e);i&&(t.labels=i),this.k_(t)}Y_(e){const t={};t.database=lf(this.serializer),t.removeTarget=e,this.k_(t)}}class Gx extends N0{constructor(e,t,i,o,l,h){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,i,o,h),this.serializer=l}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return Ue(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Ue(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){Ue(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();const t=ex(e.writeResults,e.commitTime),i=or(e.commitTime);return this.listener.ta(i,t)}na(){const e={};e.database=lf(this.serializer),this.k_(e)}X_(e){const t={streamToken:this.lastStreamToken,writes:e.map((i=>ZA(this.serializer,i)))};this.k_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kx{}class Qx extends Kx{constructor(e,t,i,o){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=i,this.serializer=o,this.ra=!1}ia(){if(this.ra)throw new se(H.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,i,o){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([l,h])=>this.connection.Wo(e,of(t,i),o,l,h))).catch((l=>{throw l.name==="FirebaseError"?(l.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),l):new se(H.UNKNOWN,l.toString())}))}Jo(e,t,i,o,l){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([h,f])=>this.connection.Jo(e,of(t,i),o,h,f,l))).catch((h=>{throw h.name==="FirebaseError"?(h.code===H.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),h):new se(H.UNKNOWN,h.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}}class Yx{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Vr(t),this._a=!1):ae("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ys="RemoteStore";class Xx{constructor(e,t,i,o,l){this.localStore=e,this.datastore=t,this.asyncQueue=i,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=l,this.Ea.xo((h=>{i.enqueueAndForget((async()=>{Ts(this)&&(ae(ys,"Restarting streams for network reachability change."),await(async function(p){const v=Te(p);v.Ia.add(4),await Tl(v),v.Aa.set("Unknown"),v.Ia.delete(4),await Mc(v)})(this))}))})),this.Aa=new Yx(i,o)}}async function Mc(r){if(Ts(r))for(const e of r.da)await e(!0)}async function Tl(r){for(const e of r.da)await e(!1)}function b0(r,e){const t=Te(r);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Jf(t)?Xf(t):Wo(t).x_()&&Yf(t,e))}function Qf(r,e){const t=Te(r),i=Wo(t);t.Ta.delete(e),i.x_()&&D0(t,e),t.Ta.size===0&&(i.x_()?i.B_():Ts(t)&&t.Aa.set("Unknown"))}function Yf(r,e){if(r.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Ee.min())>0){const t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Wo(r).H_(e)}function D0(r,e){r.Ra.$e(e),Wo(r).Y_(e)}function Xf(r){r.Ra=new WA({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>r.Ta.get(e)||null,lt:()=>r.datastore.serializer.databaseId}),Wo(r).start(),r.Aa.aa()}function Jf(r){return Ts(r)&&!Wo(r).M_()&&r.Ta.size>0}function Ts(r){return Te(r).Ia.size===0}function O0(r){r.Ra=void 0}async function Jx(r){r.Aa.set("Online")}async function Zx(r){r.Ta.forEach(((e,t)=>{Yf(r,e)}))}async function eR(r,e){O0(r),Jf(r)?(r.Aa.la(e),Xf(r)):r.Aa.set("Unknown")}async function tR(r,e,t){if(r.Aa.set("Online"),e instanceof v0&&e.state===2&&e.cause)try{await(async function(o,l){const h=l.cause;for(const f of l.targetIds)o.Ta.has(f)&&(await o.remoteSyncer.rejectListen(f,h),o.Ta.delete(f),o.Ra.removeTarget(f))})(r,e)}catch(i){ae(ys,"Failed to remove targets %s: %s ",e.targetIds.join(","),i),await wc(r,i)}else if(e instanceof nc?r.Ra.Ye(e):e instanceof y0?r.Ra.it(e):r.Ra.et(e),!t.isEqual(Ee.min()))try{const i=await k0(r.localStore);t.compareTo(i)>=0&&await(function(l,h){const f=l.Ra.Pt(h);return f.targetChanges.forEach(((p,v)=>{if(p.resumeToken.approximateByteSize()>0){const E=l.Ta.get(v);E&&l.Ta.set(v,E.withResumeToken(p.resumeToken,h))}})),f.targetMismatches.forEach(((p,v)=>{const E=l.Ta.get(p);if(!E)return;l.Ta.set(p,E.withResumeToken(Dt.EMPTY_BYTE_STRING,E.snapshotVersion)),D0(l,p);const T=new mi(E.target,p,v,E.sequenceNumber);Yf(l,T)})),l.remoteSyncer.applyRemoteEvent(f)})(r,t)}catch(i){ae(ys,"Failed to raise snapshot:",i),await wc(r,i)}}async function wc(r,e,t){if(!$o(e))throw e;r.Ia.add(1),await Tl(r),r.Aa.set("Offline"),t||(t=()=>k0(r.localStore)),r.asyncQueue.enqueueRetryable((async()=>{ae(ys,"Retrying IndexedDB access"),await t(),r.Ia.delete(1),await Mc(r)}))}function V0(r,e){return e().catch((t=>wc(r,t,e)))}async function Fc(r){const e=Te(r),t=Ri(e);let i=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:jf;for(;nR(e);)try{const o=await Lx(e.localStore,i);if(o===null){e.Pa.length===0&&t.B_();break}i=o.batchId,rR(e,o)}catch(o){await wc(e,o)}j0(e)&&L0(e)}function nR(r){return Ts(r)&&r.Pa.length<10}function rR(r,e){r.Pa.push(e);const t=Ri(r);t.x_()&&t.Z_&&t.X_(e.mutations)}function j0(r){return Ts(r)&&!Ri(r).M_()&&r.Pa.length>0}function L0(r){Ri(r).start()}async function iR(r){Ri(r).na()}async function sR(r){const e=Ri(r);for(const t of r.Pa)e.X_(t.mutations)}async function oR(r,e,t){const i=r.Pa.shift(),o=Bf.from(i,e,t);await V0(r,(()=>r.remoteSyncer.applySuccessfulWrite(o))),await Fc(r)}async function aR(r,e){e&&Ri(r).Z_&&await(async function(i,o){if((function(h){return $A(h)&&h!==H.ABORTED})(o.code)){const l=i.Pa.shift();Ri(i).N_(),await V0(i,(()=>i.remoteSyncer.rejectFailedWrite(l.batchId,o))),await Fc(i)}})(r,e),j0(r)&&L0(r)}async function ev(r,e){const t=Te(r);t.asyncQueue.verifyOperationInProgress(),ae(ys,"RemoteStore received new credentials");const i=Ts(t);t.Ia.add(3),await Tl(t),i&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Mc(t)}async function lR(r,e){const t=Te(r);e?(t.Ia.delete(2),await Mc(t)):e||(t.Ia.add(2),await Tl(t),t.Aa.set("Unknown"))}function Wo(r){return r.Va||(r.Va=(function(t,i,o){const l=Te(t);return l.ia(),new Hx(i,l.connection,l.authCredentials,l.appCheckCredentials,l.serializer,o)})(r.datastore,r.asyncQueue,{Zo:Jx.bind(null,r),e_:Zx.bind(null,r),n_:eR.bind(null,r),J_:tR.bind(null,r)}),r.da.push((async e=>{e?(r.Va.N_(),Jf(r)?Xf(r):r.Aa.set("Unknown")):(await r.Va.stop(),O0(r))}))),r.Va}function Ri(r){return r.ma||(r.ma=(function(t,i,o){const l=Te(t);return l.ia(),new Gx(i,l.connection,l.authCredentials,l.appCheckCredentials,l.serializer,o)})(r.datastore,r.asyncQueue,{Zo:()=>Promise.resolve(),e_:iR.bind(null,r),n_:aR.bind(null,r),ea:sR.bind(null,r),ta:oR.bind(null,r)}),r.da.push((async e=>{e?(r.ma.N_(),await Fc(r)):(await r.ma.stop(),r.Pa.length>0&&(ae(ys,`Stopping write stream with ${r.Pa.length} pending writes`),r.Pa=[]))}))),r.ma}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zf{constructor(e,t,i,o,l){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=i,this.op=o,this.removalCallback=l,this.deferred=new Ei,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((h=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,i,o,l){const h=Date.now()+i,f=new Zf(e,t,h,o,l);return f.start(i),f}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new se(H.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function ep(r,e){if(Vr("AsyncQueue",`${e}: ${r}`),$o(r))return new se(H.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class So{static emptySet(e){return new So(e.comparator)}constructor(e){this.comparator=e?(t,i)=>e(t,i)||pe.comparator(t.key,i.key):(t,i)=>pe.comparator(t.key,i.key),this.keyedMap=Ha(),this.sortedSet=new tt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,i)=>(e(t),!1)))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof So)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),i=e.sortedSet.getIterator();for(;t.hasNext();){const o=t.getNext().key,l=i.getNext().key;if(!o.isEqual(l))return!1}return!0}toString(){const e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const i=new So;return i.comparator=this.comparator,i.keyedMap=e,i.sortedSet=t,i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tv{constructor(){this.fa=new tt(pe.comparator)}track(e){const t=e.doc.key,i=this.fa.get(t);i?e.type!==0&&i.type===3?this.fa=this.fa.insert(t,e):e.type===3&&i.type!==1?this.fa=this.fa.insert(t,{type:i.type,doc:e.doc}):e.type===2&&i.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&i.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&i.type===0?this.fa=this.fa.remove(t):e.type===1&&i.type===2?this.fa=this.fa.insert(t,{type:1,doc:i.doc}):e.type===0&&i.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):_e(63341,{At:e,ga:i}):this.fa=this.fa.insert(t,e)}pa(){const e=[];return this.fa.inorderTraversal(((t,i)=>{e.push(i)})),e}}class Oo{constructor(e,t,i,o,l,h,f,p,v){this.query=e,this.docs=t,this.oldDocs=i,this.docChanges=o,this.mutatedKeys=l,this.fromCache=h,this.syncStateChanged=f,this.excludesMetadataChanges=p,this.hasCachedResults=v}static fromInitialDocuments(e,t,i,o,l){const h=[];return t.forEach((f=>{h.push({type:0,doc:f})})),new Oo(e,t,So.emptySet(t),h,i,o,!0,!1,l)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&bc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,i=e.docChanges;if(t.length!==i.length)return!1;for(let o=0;o<t.length;o++)if(t[o].type!==i[o].type||!t[o].doc.isEqual(i[o].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uR{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}}class cR{constructor(){this.queries=nv(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,i){const o=Te(t),l=o.queries;o.queries=nv(),l.forEach(((h,f)=>{for(const p of f.wa)p.onError(i)}))})(this,new se(H.ABORTED,"Firestore shutting down"))}}function nv(){return new Es((r=>r0(r)),bc)}async function hR(r,e){const t=Te(r);let i=3;const o=e.query;let l=t.queries.get(o);l?!l.Sa()&&e.ba()&&(i=2):(l=new uR,i=e.ba()?0:1);try{switch(i){case 0:l.ya=await t.onListen(o,!0);break;case 1:l.ya=await t.onListen(o,!1);break;case 2:await t.onFirstRemoteStoreListen(o)}}catch(h){const f=ep(h,`Initialization of query '${vo(e.query)}' failed`);return void e.onError(f)}t.queries.set(o,l),l.wa.push(e),e.va(t.onlineState),l.ya&&e.Ca(l.ya)&&tp(t)}async function dR(r,e){const t=Te(r),i=e.query;let o=3;const l=t.queries.get(i);if(l){const h=l.wa.indexOf(e);h>=0&&(l.wa.splice(h,1),l.wa.length===0?o=e.ba()?0:1:!l.Sa()&&e.ba()&&(o=2))}switch(o){case 0:return t.queries.delete(i),t.onUnlisten(i,!0);case 1:return t.queries.delete(i),t.onUnlisten(i,!1);case 2:return t.onLastRemoteStoreUnlisten(i);default:return}}function fR(r,e){const t=Te(r);let i=!1;for(const o of e){const l=o.query,h=t.queries.get(l);if(h){for(const f of h.wa)f.Ca(o)&&(i=!0);h.ya=o}}i&&tp(t)}function pR(r,e,t){const i=Te(r),o=i.queries.get(e);if(o)for(const l of o.wa)l.onError(t);i.queries.delete(e)}function tp(r){r.Da.forEach((e=>{e.next()}))}var hf,rv;(rv=hf||(hf={})).Fa="default",rv.Cache="cache";class mR{constructor(e,t,i){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=i||{}}Ca(e){if(!this.options.includeMetadataChanges){const i=[];for(const o of e.docChanges)o.type!==3&&i.push(o);e=new Oo(e.query,e.docs,e.oldDocs,i,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;const i=t!=="Offline";return(!this.options.ka||!i)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;const t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Oo.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==hf.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M0{constructor(e){this.key=e}}class F0{constructor(e){this.key=e}}class gR{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Ne(),this.mutatedKeys=Ne(),this.Xa=i0(e),this.eu=new So(this.Xa)}get tu(){return this.Ha}nu(e,t){const i=t?t.ru:new tv,o=t?t.eu:this.eu;let l=t?t.mutatedKeys:this.mutatedKeys,h=o,f=!1;const p=this.query.limitType==="F"&&o.size===this.query.limit?o.last():null,v=this.query.limitType==="L"&&o.size===this.query.limit?o.first():null;if(e.inorderTraversal(((E,T)=>{const S=o.get(E),P=Dc(this.query,T)?T:null,z=!!S&&this.mutatedKeys.has(S.key),$=!!P&&(P.hasLocalMutations||this.mutatedKeys.has(P.key)&&P.hasCommittedMutations);let O=!1;S&&P?S.data.isEqual(P.data)?z!==$&&(i.track({type:3,doc:P}),O=!0):this.iu(S,P)||(i.track({type:2,doc:P}),O=!0,(p&&this.Xa(P,p)>0||v&&this.Xa(P,v)<0)&&(f=!0)):!S&&P?(i.track({type:0,doc:P}),O=!0):S&&!P&&(i.track({type:1,doc:S}),O=!0,(p||v)&&(f=!0)),O&&(P?(h=h.add(P),l=$?l.add(E):l.delete(E)):(h=h.delete(E),l=l.delete(E)))})),this.query.limit!==null)for(;h.size>this.query.limit;){const E=this.query.limitType==="F"?h.last():h.first();h=h.delete(E.key),l=l.delete(E.key),i.track({type:1,doc:E})}return{eu:h,ru:i,Ds:f,mutatedKeys:l}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,i,o){const l=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;const h=e.ru.pa();h.sort(((E,T)=>(function(P,z){const $=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return _e(20277,{At:O})}};return $(P)-$(z)})(E.type,T.type)||this.Xa(E.doc,T.doc))),this.su(i),o=o!=null&&o;const f=t&&!o?this.ou():[],p=this.Za.size===0&&this.current&&!o?1:0,v=p!==this.Ya;return this.Ya=p,h.length!==0||v?{snapshot:new Oo(this.query,e.eu,l,h,e.mutatedKeys,p===0,v,!1,!!i&&i.resumeToken.approximateByteSize()>0),_u:f}:{_u:f}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new tv,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];const e=this.Za;this.Za=Ne(),this.eu.forEach((i=>{this.au(i.key)&&(this.Za=this.Za.add(i.key))}));const t=[];return e.forEach((i=>{this.Za.has(i)||t.push(new F0(i))})),this.Za.forEach((i=>{e.has(i)||t.push(new M0(i))})),t}uu(e){this.Ha=e.qs,this.Za=Ne();const t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Oo.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}}const np="SyncEngine";class yR{constructor(e,t,i){this.query=e,this.targetId=t,this.view=i}}class vR{constructor(e){this.key=e,this.lu=!1}}class _R{constructor(e,t,i,o,l,h){this.localStore=e,this.remoteStore=t,this.eventManager=i,this.sharedClientState=o,this.currentUser=l,this.maxConcurrentLimboResolutions=h,this.hu={},this.Pu=new Es((f=>r0(f)),bc),this.Tu=new Map,this.Iu=new Set,this.du=new tt(pe.comparator),this.Eu=new Map,this.Au=new Wf,this.Ru={},this.Vu=new Map,this.mu=Do.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}}async function wR(r,e,t=!0){const i=W0(r);let o;const l=i.Pu.get(e);return l?(i.sharedClientState.addLocalQueryTarget(l.targetId),o=l.view.cu()):o=await U0(i,e,t,!0),o}async function ER(r,e){const t=W0(r);await U0(t,e,!0,!1)}async function U0(r,e,t,i){const o=await Mx(r.localStore,ir(e)),l=o.targetId,h=r.sharedClientState.addLocalQueryTarget(l,t);let f;return i&&(f=await TR(r,e,l,h==="current",o.resumeToken)),r.isPrimaryClient&&t&&b0(r.remoteStore,o),f}async function TR(r,e,t,i,o){r.gu=(T,S,P)=>(async function($,O,Z,ie){let re=O.view.nu(Z);re.Ds&&(re=await Qy($.localStore,O.query,!1).then((({documents:N})=>O.view.nu(N,re))));const ne=ie&&ie.targetChanges.get(O.targetId),Ie=ie&&ie.targetMismatches.get(O.targetId)!=null,Se=O.view.applyChanges(re,$.isPrimaryClient,ne,Ie);return sv($,O.targetId,Se._u),Se.snapshot})(r,T,S,P);const l=await Qy(r.localStore,e,!0),h=new gR(e,l.qs),f=h.nu(l.documents),p=El.createSynthesizedTargetChangeForCurrentChange(t,i&&r.onlineState!=="Offline",o),v=h.applyChanges(f,r.isPrimaryClient,p);sv(r,t,v._u);const E=new yR(e,t,h);return r.Pu.set(e,E),r.Tu.has(t)?r.Tu.get(t).push(e):r.Tu.set(t,[e]),v.snapshot}async function IR(r,e,t){const i=Te(r),o=i.Pu.get(e),l=i.Tu.get(o.targetId);if(l.length>1)return i.Tu.set(o.targetId,l.filter((h=>!bc(h,e)))),void i.Pu.delete(e);i.isPrimaryClient?(i.sharedClientState.removeLocalQueryTarget(o.targetId),i.sharedClientState.isActiveQueryTarget(o.targetId)||await uf(i.localStore,o.targetId,!1).then((()=>{i.sharedClientState.clearQueryState(o.targetId),t&&Qf(i.remoteStore,o.targetId),df(i,o.targetId)})).catch(Bo)):(df(i,o.targetId),await uf(i.localStore,o.targetId,!0))}async function SR(r,e){const t=Te(r),i=t.Pu.get(e),o=t.Tu.get(i.targetId);t.isPrimaryClient&&o.length===1&&(t.sharedClientState.removeLocalQueryTarget(i.targetId),Qf(t.remoteStore,i.targetId))}async function CR(r,e,t){const i=bR(r);try{const o=await(function(h,f){const p=Te(h),v=Ye.now(),E=f.reduce(((P,z)=>P.add(z.key)),Ne());let T,S;return p.persistence.runTransaction("Locally write mutations","readwrite",(P=>{let z=jr(),$=Ne();return p.Os.getEntries(P,E).next((O=>{z=O,z.forEach(((Z,ie)=>{ie.isValidDocument()||($=$.add(Z))}))})).next((()=>p.localDocuments.getOverlayedDocuments(P,z))).next((O=>{T=O;const Z=[];for(const ie of f){const re=MA(ie,T.get(ie.key).overlayedDocument);re!=null&&Z.push(new Oi(ie.key,re,K_(re.value.mapValue),sr.exists(!0)))}return p.mutationQueue.addMutationBatch(P,v,Z,f)})).next((O=>{S=O;const Z=O.applyToLocalDocumentSet(T,$);return p.documentOverlayCache.saveOverlays(P,O.batchId,Z)}))})).then((()=>({batchId:S.batchId,changes:o0(T)})))})(i.localStore,e);i.sharedClientState.addPendingMutation(o.batchId),(function(h,f,p){let v=h.Ru[h.currentUser.toKey()];v||(v=new tt(Ae)),v=v.insert(f,p),h.Ru[h.currentUser.toKey()]=v})(i,o.batchId,t),await Il(i,o.changes),await Fc(i.remoteStore)}catch(o){const l=ep(o,"Failed to persist write");t.reject(l)}}async function z0(r,e){const t=Te(r);try{const i=await Vx(t.localStore,e);e.targetChanges.forEach(((o,l)=>{const h=t.Eu.get(l);h&&(Ue(o.addedDocuments.size+o.modifiedDocuments.size+o.removedDocuments.size<=1,22616),o.addedDocuments.size>0?h.lu=!0:o.modifiedDocuments.size>0?Ue(h.lu,14607):o.removedDocuments.size>0&&(Ue(h.lu,42227),h.lu=!1))})),await Il(t,i,e)}catch(i){await Bo(i)}}function iv(r,e,t){const i=Te(r);if(i.isPrimaryClient&&t===0||!i.isPrimaryClient&&t===1){const o=[];i.Pu.forEach(((l,h)=>{const f=h.view.va(e);f.snapshot&&o.push(f.snapshot)})),(function(h,f){const p=Te(h);p.onlineState=f;let v=!1;p.queries.forEach(((E,T)=>{for(const S of T.wa)S.va(f)&&(v=!0)})),v&&tp(p)})(i.eventManager,e),o.length&&i.hu.J_(o),i.onlineState=e,i.isPrimaryClient&&i.sharedClientState.setOnlineState(e)}}async function AR(r,e,t){const i=Te(r);i.sharedClientState.updateQueryState(e,"rejected",t);const o=i.Eu.get(e),l=o&&o.key;if(l){let h=new tt(pe.comparator);h=h.insert(l,Bt.newNoDocument(l,Ee.min()));const f=Ne().add(l),p=new jc(Ee.min(),new Map,new tt(Ae),h,f);await z0(i,p),i.du=i.du.remove(l),i.Eu.delete(e),rp(i)}else await uf(i.localStore,e,!1).then((()=>df(i,e,t))).catch(Bo)}async function xR(r,e){const t=Te(r),i=e.batch.batchId;try{const o=await Ox(t.localStore,e);$0(t,i,null),B0(t,i),t.sharedClientState.updateMutationState(i,"acknowledged"),await Il(t,o)}catch(o){await Bo(o)}}async function RR(r,e,t){const i=Te(r);try{const o=await(function(h,f){const p=Te(h);return p.persistence.runTransaction("Reject batch","readwrite-primary",(v=>{let E;return p.mutationQueue.lookupMutationBatch(v,f).next((T=>(Ue(T!==null,37113),E=T.keys(),p.mutationQueue.removeMutationBatch(v,T)))).next((()=>p.mutationQueue.performConsistencyCheck(v))).next((()=>p.documentOverlayCache.removeOverlaysForBatchId(v,E,f))).next((()=>p.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(v,E))).next((()=>p.localDocuments.getDocuments(v,E)))}))})(i.localStore,e);$0(i,e,t),B0(i,e),i.sharedClientState.updateMutationState(e,"rejected",t),await Il(i,o)}catch(o){await Bo(o)}}function B0(r,e){(r.Vu.get(e)||[]).forEach((t=>{t.resolve()})),r.Vu.delete(e)}function $0(r,e,t){const i=Te(r);let o=i.Ru[i.currentUser.toKey()];if(o){const l=o.get(e);l&&(t?l.reject(t):l.resolve(),o=o.remove(e)),i.Ru[i.currentUser.toKey()]=o}}function df(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(const i of r.Tu.get(e))r.Pu.delete(i),t&&r.hu.pu(i,t);r.Tu.delete(e),r.isPrimaryClient&&r.Au.zr(e).forEach((i=>{r.Au.containsKey(i)||q0(r,i)}))}function q0(r,e){r.Iu.delete(e.path.canonicalString());const t=r.du.get(e);t!==null&&(Qf(r.remoteStore,t),r.du=r.du.remove(e),r.Eu.delete(t),rp(r))}function sv(r,e,t){for(const i of t)i instanceof M0?(r.Au.addReference(i.key,e),kR(r,i)):i instanceof F0?(ae(np,"Document no longer in limbo: "+i.key),r.Au.removeReference(i.key,e),r.Au.containsKey(i.key)||q0(r,i.key)):_e(19791,{yu:i})}function kR(r,e){const t=e.key,i=t.path.canonicalString();r.du.get(t)||r.Iu.has(i)||(ae(np,"New document in limbo: "+t),r.Iu.add(i),rp(r))}function rp(r){for(;r.Iu.size>0&&r.du.size<r.maxConcurrentLimboResolutions;){const e=r.Iu.values().next().value;r.Iu.delete(e);const t=new pe(Ge.fromString(e)),i=r.mu.next();r.Eu.set(i,new vR(t)),r.du=r.du.insert(t,i),b0(r.remoteStore,new mi(ir(t0(t.path)),i,"TargetPurposeLimboResolution",kc.ue))}}async function Il(r,e,t){const i=Te(r),o=[],l=[],h=[];i.Pu.isEmpty()||(i.Pu.forEach(((f,p)=>{h.push(i.gu(p,e,t).then((v=>{var E;if((v||t)&&i.isPrimaryClient){const T=v?!v.fromCache:(E=t==null?void 0:t.targetChanges.get(p.targetId))===null||E===void 0?void 0:E.current;i.sharedClientState.updateQueryState(p.targetId,T?"current":"not-current")}if(v){o.push(v);const T=Gf.Es(p.targetId,v);l.push(T)}})))})),await Promise.all(h),i.hu.J_(o),await(async function(p,v){const E=Te(p);try{await E.persistence.runTransaction("notifyLocalViewChanges","readwrite",(T=>G.forEach(v,(S=>G.forEach(S.Is,(P=>E.persistence.referenceDelegate.addReference(T,S.targetId,P))).next((()=>G.forEach(S.ds,(P=>E.persistence.referenceDelegate.removeReference(T,S.targetId,P)))))))))}catch(T){if(!$o(T))throw T;ae(Kf,"Failed to update sequence numbers: "+T)}for(const T of v){const S=T.targetId;if(!T.fromCache){const P=E.Fs.get(S),z=P.snapshotVersion,$=P.withLastLimboFreeSnapshotVersion(z);E.Fs=E.Fs.insert(S,$)}}})(i.localStore,l))}async function PR(r,e){const t=Te(r);if(!t.currentUser.isEqual(e)){ae(np,"User change. New user:",e.toKey());const i=await R0(t.localStore,e);t.currentUser=e,(function(l,h){l.Vu.forEach((f=>{f.forEach((p=>{p.reject(new se(H.CANCELLED,h))}))})),l.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,i.removedBatchIds,i.addedBatchIds),await Il(t,i.Bs)}}function NR(r,e){const t=Te(r),i=t.Eu.get(e);if(i&&i.lu)return Ne().add(i.key);{let o=Ne();const l=t.Tu.get(e);if(!l)return o;for(const h of l){const f=t.Pu.get(h);o=o.unionWith(f.view.tu)}return o}}function W0(r){const e=Te(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=z0.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=NR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=AR.bind(null,e),e.hu.J_=fR.bind(null,e.eventManager),e.hu.pu=pR.bind(null,e.eventManager),e}function bR(r){const e=Te(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=xR.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=RR.bind(null,e),e}class Ec{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Lc(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Dx(this.persistence,new Px,e.initialUser,this.serializer)}Du(e){return new x0(Hf.Vi,this.serializer)}bu(e){return new Ux}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ec.provider={build:()=>new Ec};class DR extends Ec{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){Ue(this.persistence.referenceDelegate instanceof _c,46915);const i=this.persistence.referenceDelegate.garbageCollector;return new mx(i,e.asyncQueue,t)}Du(e){const t=this.cacheSizeBytes!==void 0?nn.withCacheSize(this.cacheSizeBytes):nn.DEFAULT;return new x0((i=>_c.Vi(i,t)),this.serializer)}}class ff{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=i=>iv(this.syncEngine,i,1),this.remoteStore.remoteSyncer.handleCredentialChange=PR.bind(null,this.syncEngine),await lR(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new cR})()}createDatastore(e){const t=Lc(e.databaseInfo.databaseId),i=(function(l){return new Wx(l)})(e.databaseInfo);return(function(l,h,f,p){return new Qx(l,h,f,p)})(e.authCredentials,e.appCheckCredentials,i,t)}createRemoteStore(e){return(function(i,o,l,h,f){return new Xx(i,o,l,h,f)})(this.localStore,this.datastore,e.asyncQueue,(t=>iv(this.syncEngine,t,0)),(function(){return Jy.C()?new Jy:new zx})())}createSyncEngine(e,t){return(function(o,l,h,f,p,v,E){const T=new _R(o,l,h,f,p,v);return E&&(T.fu=!0),T})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(o){const l=Te(o);ae(ys,"RemoteStore shutting down."),l.Ia.add(5),await Tl(l),l.Ea.shutdown(),l.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}ff.provider={build:()=>new ff};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OR{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Vr("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ki="FirestoreClient";class VR{constructor(e,t,i,o,l){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=i,this.databaseInfo=o,this.user=zt.UNAUTHENTICATED,this.clientId=Vf.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=l,this.authCredentials.start(i,(async h=>{ae(ki,"Received user=",h.uid),await this.authCredentialListener(h),this.user=h})),this.appCheckCredentials.start(i,(h=>(ae(ki,"Received new app check token=",h),this.appCheckCredentialListener(h,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Ei;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const i=ep(t,"Failed to shutdown persistence");e.reject(i)}})),e.promise}}async function jd(r,e){r.asyncQueue.verifyOperationInProgress(),ae(ki,"Initializing OfflineComponentProvider");const t=r.configuration;await e.initialize(t);let i=t.initialUser;r.setCredentialChangeListener((async o=>{i.isEqual(o)||(await R0(e.localStore,o),i=o)})),e.persistence.setDatabaseDeletedListener((()=>{Ii("Terminating Firestore due to IndexedDb database deletion"),r.terminate().then((()=>{ae("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((o=>{Ii("Terminating Firestore due to IndexedDb database deletion failed",o)}))})),r._offlineComponents=e}async function ov(r,e){r.asyncQueue.verifyOperationInProgress();const t=await jR(r);ae(ki,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener((i=>ev(e.remoteStore,i))),r.setAppCheckTokenChangeListener(((i,o)=>ev(e.remoteStore,o))),r._onlineComponents=e}async function jR(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){ae(ki,"Using user provided OfflineComponentProvider");try{await jd(r,r._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(o){return o.name==="FirebaseError"?o.code===H.FAILED_PRECONDITION||o.code===H.UNIMPLEMENTED:!(typeof DOMException<"u"&&o instanceof DOMException)||o.code===22||o.code===20||o.code===11})(t))throw t;Ii("Error using user provided cache. Falling back to memory cache: "+t),await jd(r,new Ec)}}else ae(ki,"Using default OfflineComponentProvider"),await jd(r,new DR(void 0));return r._offlineComponents}async function H0(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(ae(ki,"Using user provided OnlineComponentProvider"),await ov(r,r._uninitializedComponentsProvider._online)):(ae(ki,"Using default OnlineComponentProvider"),await ov(r,new ff))),r._onlineComponents}function LR(r){return H0(r).then((e=>e.syncEngine))}async function MR(r){const e=await H0(r),t=e.eventManager;return t.onListen=wR.bind(null,e.syncEngine),t.onUnlisten=IR.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=ER.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=SR.bind(null,e.syncEngine),t}function FR(r,e,t={}){const i=new Ei;return r.asyncQueue.enqueueAndForget((async()=>(function(l,h,f,p,v){const E=new OR({next:S=>{E.Ou(),h.enqueueAndForget((()=>dR(l,T))),S.fromCache&&p.source==="server"?v.reject(new se(H.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):v.resolve(S)},error:S=>v.reject(S)}),T=new mR(f,E,{includeMetadataChanges:!0,ka:!0});return hR(l,T)})(await MR(r),r.asyncQueue,e,t,i))),i.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function G0(r){const e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const av=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const K0="firestore.googleapis.com",lv=!0;class uv{constructor(e){var t,i;if(e.host===void 0){if(e.ssl!==void 0)throw new se(H.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=K0,this.ssl=lv}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:lv;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=A0;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<fx)throw new se(H.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}XC("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=G0((i=e.experimentalLongPollingOptions)!==null&&i!==void 0?i:{}),(function(l){if(l.timeoutSeconds!==void 0){if(isNaN(l.timeoutSeconds))throw new se(H.INVALID_ARGUMENT,`invalid long polling timeout: ${l.timeoutSeconds} (must not be NaN)`);if(l.timeoutSeconds<5)throw new se(H.INVALID_ARGUMENT,`invalid long polling timeout: ${l.timeoutSeconds} (minimum allowed value is 5)`);if(l.timeoutSeconds>30)throw new se(H.INVALID_ARGUMENT,`invalid long polling timeout: ${l.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(i,o){return i.timeoutSeconds===o.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Uc{constructor(e,t,i,o){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=i,this._app=o,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new uv({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new se(H.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new se(H.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new uv(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(i){if(!i)return new BC;switch(i.type){case"firstParty":return new HC(i.sessionIndex||"0",i.iamToken||null,i.authTokenFactory||null);case"provider":return i.client;default:throw new se(H.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const i=av.get(t);i&&(ae("ComponentProvider","Removing Datastore"),av.delete(t),i.terminate())})(this),Promise.resolve()}}function UR(r,e,t,i={}){var o;r=Po(r,Uc);const l=Mo(e),h=r._getSettings(),f=Object.assign(Object.assign({},h),{emulatorOptions:r._getEmulatorOptions()}),p=`${e}:${t}`;l&&(zv(`https://${p}`),Bv("Firestore",!0)),h.host!==K0&&h.host!==p&&Ii("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const v=Object.assign(Object.assign({},h),{host:p,ssl:l,emulatorOptions:i});if(!ds(v,f)&&(r._setSettings(v),i.mockUserToken)){let E,T;if(typeof i.mockUserToken=="string")E=i.mockUserToken,T=zt.MOCK_USER;else{E=QT(i.mockUserToken,(o=r._app)===null||o===void 0?void 0:o.options.projectId);const S=i.mockUserToken.sub||i.mockUserToken.user_id;if(!S)throw new se(H.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");T=new zt(S)}r._authCredentials=new $C(new V_(E,T))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Is{constructor(e,t,i){this.converter=t,this._query=i,this.type="query",this.firestore=e}withConverter(e){return new Is(this.firestore,e,this._query)}}class vt{constructor(e,t,i){this.converter=t,this._key=i,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Ti(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new vt(this.firestore,e,this._key)}toJSON(){return{type:vt._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,i){if(_l(t,vt._jsonSchema))return new vt(e,i||null,new pe(Ge.fromString(t.referencePath)))}}vt._jsonSchemaVersion="firestore/documentReference/1.0",vt._jsonSchema={type:ht("string",vt._jsonSchemaVersion),referencePath:ht("string")};class Ti extends Is{constructor(e,t,i){super(e,t,t0(i)),this._path=i,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new vt(this.firestore,null,new pe(e))}withConverter(e){return new Ti(this.firestore,e,this._path)}}function ip(r,e,...t){if(r=wt(r),L_("collection","path",e),r instanceof Uc){const i=Ge.fromString(e,...t);return Ty(i),new Ti(r,null,i)}{if(!(r instanceof vt||r instanceof Ti))throw new se(H.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=r._path.child(Ge.fromString(e,...t));return Ty(i),new Ti(r.firestore,null,i)}}function Q0(r,e,...t){if(r=wt(r),arguments.length===1&&(e=Vf.newId()),L_("doc","path",e),r instanceof Uc){const i=Ge.fromString(e,...t);return Ey(i),new vt(r,null,new pe(i))}{if(!(r instanceof vt||r instanceof Ti))throw new se(H.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const i=r._path.child(Ge.fromString(e,...t));return Ey(i),new vt(r.firestore,r instanceof Ti?r.converter:null,new pe(i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cv="AsyncQueue";class hv{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new P0(this,"async_queue_retry"),this.oc=()=>{const i=Vd();i&&ae(cv,"Visibility state changed to "+i.visibilityState),this.F_.y_()},this._c=e;const t=Vd();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;const t=Vd();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));const t=new Ei;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!$o(e))throw e;ae(cv,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){const t=this._c.then((()=>(this.nc=!0,e().catch((i=>{throw this.tc=i,this.nc=!1,Vr("INTERNAL UNHANDLED ERROR: ",dv(i)),i})).then((i=>(this.nc=!1,i))))));return this._c=t,t}enqueueAfterDelay(e,t,i){this.ac(),this.sc.indexOf(e)>-1&&(t=0);const o=Zf.createAndSchedule(this,e,t,i,(l=>this.lc(l)));return this.ec.push(o),o}ac(){this.tc&&_e(47125,{hc:dv(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(const t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,i)=>t.targetTimeMs-i.targetTimeMs));for(const t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){const t=this.ec.indexOf(e);this.ec.splice(t,1)}}function dv(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}class zc extends Uc{constructor(e,t,i,o){super(e,t,i,o),this.type="firestore",this._queue=new hv,this._persistenceKey=(o==null?void 0:o.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new hv(e),this._firestoreClient=void 0,await e}}}function zR(r,e){const t=typeof r=="object"?r:Hv(),i=typeof r=="string"?r:pc,o=Tf(t,"firestore").getImmediate({identifier:i});if(!o._initialized){const l=GT("firestore");l&&UR(o,...l)}return o}function Y0(r){if(r._terminated)throw new se(H.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||BR(r),r._firestoreClient}function BR(r){var e,t,i;const o=r._freezeSettings(),l=(function(f,p,v,E){return new lA(f,p,v,E.host,E.ssl,E.experimentalForceLongPolling,E.experimentalAutoDetectLongPolling,G0(E.experimentalLongPollingOptions),E.useFetchStreams,E.isUsingEmulator)})(r._databaseId,((e=r._app)===null||e===void 0?void 0:e.options.appId)||"",r._persistenceKey,o);r._componentsProvider||!((t=o.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((i=o.localCache)===null||i===void 0)&&i._onlineComponentProvider)&&(r._componentsProvider={_offline:o.localCache._offlineComponentProvider,_online:o.localCache._onlineComponentProvider}),r._firestoreClient=new VR(r._authCredentials,r._appCheckCredentials,r._queue,l,r._componentsProvider&&(function(f){const p=f==null?void 0:f._online.build();return{_offline:f==null?void 0:f._offline.build(p),_online:p}})(r._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Sn(Dt.fromBase64String(e))}catch(t){throw new se(H.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Sn(Dt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Sn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(_l(e,Sn._jsonSchema))return Sn.fromBase64String(e.bytes)}}Sn._jsonSchemaVersion="firestore/bytes/1.0",Sn._jsonSchema={type:ht("string",Sn._jsonSchemaVersion),bytes:ht("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bc{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new se(H.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new bt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $c{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ar{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new se(H.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new se(H.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ae(this._lat,e._lat)||Ae(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:ar._jsonSchemaVersion}}static fromJSON(e){if(_l(e,ar._jsonSchema))return new ar(e.latitude,e.longitude)}}ar._jsonSchemaVersion="firestore/geoPoint/1.0",ar._jsonSchema={type:ht("string",ar._jsonSchemaVersion),latitude:ht("number"),longitude:ht("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lr{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(i,o){if(i.length!==o.length)return!1;for(let l=0;l<i.length;++l)if(i[l]!==o[l])return!1;return!0})(this._values,e._values)}toJSON(){return{type:lr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(_l(e,lr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new lr(e.vectorValues);throw new se(H.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}lr._jsonSchemaVersion="firestore/vectorValue/1.0",lr._jsonSchema={type:ht("string",lr._jsonSchemaVersion),vectorValues:ht("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $R=/^__.*__$/;class qR{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return this.fieldMask!==null?new Oi(e,this.data,this.fieldMask,t,this.fieldTransforms):new wl(e,this.data,t,this.fieldTransforms)}}class X0{constructor(e,t,i){this.data=e,this.fieldMask=t,this.fieldTransforms=i}toMutation(e,t){return new Oi(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function J0(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw _e(40011,{Ec:r})}}class sp{constructor(e,t,i,o,l,h){this.settings=e,this.databaseId=t,this.serializer=i,this.ignoreUndefinedProperties=o,l===void 0&&this.Ac(),this.fieldTransforms=l||[],this.fieldMask=h||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new sp(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;const i=(t=this.path)===null||t===void 0?void 0:t.child(e),o=this.Rc({path:i,mc:!1});return o.fc(e),o}gc(e){var t;const i=(t=this.path)===null||t===void 0?void 0:t.child(e),o=this.Rc({path:i,mc:!1});return o.Ac(),o}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Tc(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(J0(this.Ec)&&$R.test(e))throw this.wc('Document fields cannot begin and end with "__"')}}class WR{constructor(e,t,i){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=i||Lc(e)}Dc(e,t,i,o=!1){return new sp({Ec:e,methodName:t,bc:i,path:bt.emptyPath(),mc:!1,Sc:o},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function op(r){const e=r._freezeSettings(),t=Lc(r._databaseId);return new WR(r._databaseId,!!e.ignoreUndefinedProperties,t)}function HR(r,e,t,i,o,l={}){const h=r.Dc(l.merge||l.mergeFields?2:0,e,t,o);lp("Data must be an object, but it was:",h,i);const f=Z0(i,h);let p,v;if(l.merge)p=new fn(h.fieldMask),v=h.fieldTransforms;else if(l.mergeFields){const E=[];for(const T of l.mergeFields){const S=pf(e,T,t);if(!h.contains(S))throw new se(H.INVALID_ARGUMENT,`Field '${S}' is specified in your field mask but missing from your input data.`);tw(E,S)||E.push(S)}p=new fn(E),v=h.fieldTransforms.filter((T=>p.covers(T.field)))}else p=null,v=h.fieldTransforms;return new qR(new rn(f),p,v)}class qc extends $c{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof qc}}class ap extends $c{_toFieldTransform(e){return new OA(e.path,new ul)}isEqual(e){return e instanceof ap}}function GR(r,e,t,i){const o=r.Dc(1,e,t);lp("Data must be an object, but it was:",o,i);const l=[],h=rn.empty();Di(i,((p,v)=>{const E=up(e,p,t);v=wt(v);const T=o.gc(E);if(v instanceof qc)l.push(E);else{const S=Sl(v,T);S!=null&&(l.push(E),h.set(E,S))}}));const f=new fn(l);return new X0(h,f,o.fieldTransforms)}function KR(r,e,t,i,o,l){const h=r.Dc(1,e,t),f=[pf(e,i,t)],p=[o];if(l.length%2!=0)throw new se(H.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let S=0;S<l.length;S+=2)f.push(pf(e,l[S])),p.push(l[S+1]);const v=[],E=rn.empty();for(let S=f.length-1;S>=0;--S)if(!tw(v,f[S])){const P=f[S];let z=p[S];z=wt(z);const $=h.gc(P);if(z instanceof qc)v.push(P);else{const O=Sl(z,$);O!=null&&(v.push(P),E.set(P,O))}}const T=new fn(v);return new X0(E,T,h.fieldTransforms)}function QR(r,e,t,i=!1){return Sl(t,r.Dc(i?4:3,e))}function Sl(r,e){if(ew(r=wt(r)))return lp("Unsupported field value:",e,r),Z0(r,e);if(r instanceof $c)return(function(i,o){if(!J0(o.Ec))throw o.wc(`${i._methodName}() can only be used with update() and set()`);if(!o.path)throw o.wc(`${i._methodName}() is not currently supported inside arrays`);const l=i._toFieldTransform(o);l&&o.fieldTransforms.push(l)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(i,o){const l=[];let h=0;for(const f of i){let p=Sl(f,o.yc(h));p==null&&(p={nullValue:"NULL_VALUE"}),l.push(p),h++}return{arrayValue:{values:l}}})(r,e)}return(function(i,o){if((i=wt(i))===null)return{nullValue:"NULL_VALUE"};if(typeof i=="number")return NA(o.serializer,i);if(typeof i=="boolean")return{booleanValue:i};if(typeof i=="string")return{stringValue:i};if(i instanceof Date){const l=Ye.fromDate(i);return{timestampValue:vc(o.serializer,l)}}if(i instanceof Ye){const l=new Ye(i.seconds,1e3*Math.floor(i.nanoseconds/1e3));return{timestampValue:vc(o.serializer,l)}}if(i instanceof ar)return{geoPointValue:{latitude:i.latitude,longitude:i.longitude}};if(i instanceof Sn)return{bytesValue:_0(o.serializer,i._byteString)};if(i instanceof vt){const l=o.databaseId,h=i.firestore._databaseId;if(!h.isEqual(l))throw o.wc(`Document reference is for database ${h.projectId}/${h.database} but should be for database ${l.projectId}/${l.database}`);return{referenceValue:qf(i.firestore._databaseId||o.databaseId,i._key.path)}}if(i instanceof lr)return(function(h,f){return{mapValue:{fields:{[H_]:{stringValue:G_},[mc]:{arrayValue:{values:h.toArray().map((v=>{if(typeof v!="number")throw f.wc("VectorValues must only contain numeric values.");return zf(f.serializer,v)}))}}}}}})(i,o);throw o.wc(`Unsupported field value: ${Rc(i)}`)})(r,e)}function Z0(r,e){const t={};return U_(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Di(r,((i,o)=>{const l=Sl(o,e.Vc(i));l!=null&&(t[i]=l)})),{mapValue:{fields:t}}}function ew(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Ye||r instanceof ar||r instanceof Sn||r instanceof vt||r instanceof $c||r instanceof lr)}function lp(r,e,t){if(!ew(t)||!M_(t)){const i=Rc(t);throw i==="an object"?e.wc(r+" a custom object"):e.wc(r+" "+i)}}function pf(r,e,t){if((e=wt(e))instanceof Bc)return e._internalPath;if(typeof e=="string")return up(r,e);throw Tc("Field path arguments must be of type string or ",r,!1,void 0,t)}const YR=new RegExp("[~\\*/\\[\\]]");function up(r,e,t){if(e.search(YR)>=0)throw Tc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Bc(...e.split("."))._internalPath}catch{throw Tc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function Tc(r,e,t,i,o){const l=i&&!i.isEmpty(),h=o!==void 0;let f=`Function ${e}() called with invalid data`;t&&(f+=" (via `toFirestore()`)"),f+=". ";let p="";return(l||h)&&(p+=" (found",l&&(p+=` in field ${i}`),h&&(p+=` in document ${o}`),p+=")"),new se(H.INVALID_ARGUMENT,f+r+p)}function tw(r,e){return r.some((t=>t.isEqual(e)))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nw{constructor(e,t,i,o,l){this._firestore=e,this._userDataWriter=t,this._key=i,this._document=o,this._converter=l}get id(){return this._key.path.lastSegment()}get ref(){return new vt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new XR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Wc("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class XR extends nw{data(){return super.data()}}function Wc(r,e){return typeof e=="string"?up(r,e):e instanceof Bc?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JR(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new se(H.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class cp{}class rw extends cp{}function iw(r,e,...t){let i=[];e instanceof cp&&i.push(e),i=i.concat(t),(function(l){const h=l.filter((p=>p instanceof hp)).length,f=l.filter((p=>p instanceof Hc)).length;if(h>1||h>0&&f>0)throw new se(H.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(i);for(const o of i)r=o._apply(r);return r}class Hc extends rw{constructor(e,t,i){super(),this._field=e,this._op=t,this._value=i,this.type="where"}static _create(e,t,i){return new Hc(e,t,i)}_apply(e){const t=this._parse(e);return sw(e._query,t),new Is(e.firestore,e.converter,nf(e._query,t))}_parse(e){const t=op(e.firestore);return(function(l,h,f,p,v,E,T){let S;if(v.isKeyField()){if(E==="array-contains"||E==="array-contains-any")throw new se(H.INVALID_ARGUMENT,`Invalid Query. You can't perform '${E}' queries on documentId().`);if(E==="in"||E==="not-in"){pv(T,E);const z=[];for(const $ of T)z.push(fv(p,l,$));S={arrayValue:{values:z}}}else S=fv(p,l,T)}else E!=="in"&&E!=="not-in"&&E!=="array-contains-any"||pv(T,E),S=QR(f,h,T,E==="in"||E==="not-in");return ct.create(v,E,S)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function ZR(r,e,t){const i=e,o=Wc("where",r);return Hc._create(o,i,t)}class hp extends cp{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new hp(e,t)}_parse(e){const t=this._queryConstraints.map((i=>i._parse(e))).filter((i=>i.getFilters().length>0));return t.length===1?t[0]:qn.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:((function(o,l){let h=o;const f=l.getFlattenedFilters();for(const p of f)sw(h,p),h=nf(h,p)})(e._query,t),new Is(e.firestore,e.converter,nf(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class dp extends rw{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new dp(e,t)}_apply(e){const t=(function(o,l,h){if(o.startAt!==null)throw new se(H.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(o.endAt!==null)throw new se(H.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new ll(l,h)})(e._query,this._field,this._direction);return new Is(e.firestore,e.converter,(function(o,l){const h=o.explicitOrderBy.concat([l]);return new qo(o.path,o.collectionGroup,h,o.filters.slice(),o.limit,o.limitType,o.startAt,o.endAt)})(e._query,t))}}function ek(r,e="asc"){const t=e,i=Wc("orderBy",r);return dp._create(i,t)}function fv(r,e,t){if(typeof(t=wt(t))=="string"){if(t==="")throw new se(H.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!n0(e)&&t.indexOf("/")!==-1)throw new se(H.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const i=e.path.child(Ge.fromString(t));if(!pe.isDocumentKey(i))throw new se(H.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${i}' is not because it has an odd number of segments (${i.length}).`);return Py(r,new pe(i))}if(t instanceof vt)return Py(r,t._key);throw new se(H.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Rc(t)}.`)}function pv(r,e){if(!Array.isArray(r)||r.length===0)throw new se(H.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function sw(r,e){const t=(function(o,l){for(const h of o)for(const f of h.getFlattenedFilters())if(l.indexOf(f.op)>=0)return f.op;return null})(r.filters,(function(o){switch(o){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new se(H.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new se(H.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class tk{convertValue(e,t="none"){switch(xi(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ot(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ai(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw _e(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const i={};return Di(e,((o,l)=>{i[o]=this.convertValue(l,t)})),i}convertVectorValue(e){var t,i,o;const l=(o=(i=(t=e.fields)===null||t===void 0?void 0:t[mc].arrayValue)===null||i===void 0?void 0:i.values)===null||o===void 0?void 0:o.map((h=>ot(h.doubleValue)));return new lr(l)}convertGeoPoint(e){return new ar(ot(e.latitude),ot(e.longitude))}convertArray(e,t){return(e.values||[]).map((i=>this.convertValue(i,t)))}convertServerTimestamp(e,t){switch(t){case"previous":const i=Nc(e);return i==null?null:this.convertValue(i,t);case"estimate":return this.convertTimestamp(sl(e));default:return null}}convertTimestamp(e){const t=Ci(e);return new Ye(t.seconds,t.nanos)}convertDocumentKey(e,t){const i=Ge.fromString(e);Ue(C0(i),9688,{name:e});const o=new ol(i.get(1),i.get(3)),l=new pe(i.popFirst(5));return o.isEqual(t)||Vr(`Document ${l} contains a document reference within a different database (${o.projectId}/${o.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nk(r,e,t){let i;return i=r?r.toFirestore(e):e,i}class Gu{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Co extends nw{constructor(e,t,i,o,l,h){super(e,t,i,o,h),this._firestore=e,this._firestoreImpl=e,this.metadata=l}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new rc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const i=this._document.data.field(Wc("DocumentSnapshot.get",e));if(i!==null)return this._userDataWriter.convertValue(i,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new se(H.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=Co._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}Co._jsonSchemaVersion="firestore/documentSnapshot/1.0",Co._jsonSchema={type:ht("string",Co._jsonSchemaVersion),bundleSource:ht("string","DocumentSnapshot"),bundleName:ht("string"),bundle:ht("string")};class rc extends Co{data(e={}){return super.data(e)}}class Ao{constructor(e,t,i,o){this._firestore=e,this._userDataWriter=t,this._snapshot=o,this.metadata=new Gu(o.hasPendingWrites,o.fromCache),this.query=i}get docs(){const e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((i=>{e.call(t,new rc(this._firestore,this._userDataWriter,i.key,i,new Gu(this._snapshot.mutatedKeys.has(i.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new se(H.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(o,l){if(o._snapshot.oldDocs.isEmpty()){let h=0;return o._snapshot.docChanges.map((f=>{const p=new rc(o._firestore,o._userDataWriter,f.doc.key,f.doc,new Gu(o._snapshot.mutatedKeys.has(f.doc.key),o._snapshot.fromCache),o.query.converter);return f.doc,{type:"added",doc:p,oldIndex:-1,newIndex:h++}}))}{let h=o._snapshot.oldDocs;return o._snapshot.docChanges.filter((f=>l||f.type!==3)).map((f=>{const p=new rc(o._firestore,o._userDataWriter,f.doc.key,f.doc,new Gu(o._snapshot.mutatedKeys.has(f.doc.key),o._snapshot.fromCache),o.query.converter);let v=-1,E=-1;return f.type!==0&&(v=h.indexOf(f.doc.key),h=h.delete(f.doc.key)),f.type!==1&&(h=h.add(f.doc),E=h.indexOf(f.doc.key)),{type:rk(f.type),doc:p,oldIndex:v,newIndex:E}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new se(H.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Ao._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Vf.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],i=[],o=[];return this.docs.forEach((l=>{l._document!==null&&(t.push(l._document),i.push(this._userDataWriter.convertObjectMap(l._document.data.value.mapValue.fields,"previous")),o.push(l.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function rk(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return _e(61501,{type:r})}}Ao._jsonSchemaVersion="firestore/querySnapshot/1.0",Ao._jsonSchema={type:ht("string",Ao._jsonSchemaVersion),bundleSource:ht("string","QuerySnapshot"),bundleName:ht("string"),bundle:ht("string")};class ik extends tk{constructor(e){super(),this.firestore=e}convertBytes(e){return new Sn(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new vt(this.firestore,null,t)}}function ow(r){r=Po(r,Is);const e=Po(r.firestore,zc),t=Y0(e),i=new ik(e);return JR(r._query),FR(t,r._query).then((o=>new Ao(e,i,r,o)))}function sk(r,e,t,...i){r=Po(r,vt);const o=Po(r.firestore,zc),l=op(o);let h;return h=typeof(e=wt(e))=="string"||e instanceof Bc?KR(l,"updateDoc",r._key,e,t,i):GR(l,"updateDoc",r._key,e),aw(o,[h.toMutation(r._key,sr.exists(!0))])}function ok(r,e){const t=Po(r.firestore,zc),i=Q0(r),o=nk(r.converter,e);return aw(t,[HR(op(r.firestore),"addDoc",i._key,o,r.converter!==null,{}).toMutation(i._key,sr.exists(!1))]).then((()=>i))}function aw(r,e){return(function(i,o){const l=new Ei;return i.asyncQueue.enqueueAndForget((async()=>CR(await LR(i),o,l))),l.promise})(Y0(r),e)}function lw(){return new ap("serverTimestamp")}(function(e,t=!0){(function(o){zo=o})(Fo),xo(new fs("firestore",((i,{instanceIdentifier:o,options:l})=>{const h=i.getProvider("app").getImmediate(),f=new zc(new qC(i.getProvider("auth-internal")),new GC(h,i.getProvider("app-check-internal")),(function(v,E){if(!Object.prototype.hasOwnProperty.apply(v.options,["projectId"]))throw new se(H.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ol(v.options.projectId,E)})(h,o),h);return l=Object.assign({useFetchStreams:t},l),f._setSettings(l),f}),"PUBLIC").setMultipleInstances(!0)),_i(gy,yy,e),_i(gy,yy,"esm2017")})();const ak={apiKey:"AIzaSyDkzjwxidW8G69K9KjkjQytLx4H6pwsFqg",authDomain:"ghorer-moshla.firebaseapp.com",projectId:"ghorer-moshla",storageBucket:"ghorer-moshla.firebasestorage.app",messagingSenderId:"301420504205",appId:"1:301420504205:web:0d3c7c81c87e4f74146ec4",measurementId:"G-ZJ0H0B3B0M"},uw=Wv(ak),Ba=MC(uw),lk=new kr,Gc=zR(uw),cw=W.createContext();function Ho(){return W.useContext(cw)}function uk({children:r}){const[e,t]=W.useState(null),[i,o]=W.useState(!0);async function l(E,T,S){const P=await wS(Ba,E,T);return await IS(P.user,{displayName:S}),P}function h(E,T){return ES(Ba,E,T)}function f(){return xS(Ba)}function p(){return GS(Ba,lk)}W.useEffect(()=>AS(Ba,T=>{t(T),o(!1)}),[]);const v={currentUser:e,signup:l,login:h,logout:f,loginWithGoogle:p,loading:i};return y.jsx(cw.Provider,{value:v,children:!i&&r})}function ck(){const{cartCount:r}=Lo(),{currentUser:e,logout:t}=Ho(),{addToast:i}=cr(),[o,l]=W.useState(!1),[h,f]=W.useState(!1),[p,v]=W.useState(""),[E,T]=W.useState(!1),S=ws(),P=$=>{$.preventDefault(),p.trim()&&(S(`/shop?search=${encodeURIComponent(p.trim())}`),f(!1),v(""))};async function z(){try{await t(),i("Logged out successfully","success"),S("/")}catch{i("Failed to log out","error")}}return y.jsxs("nav",{className:"navbar",id:"main-navbar",children:[y.jsxs("div",{className:"navbar-inner",children:[y.jsxs(Pe,{to:"/",className:"navbar-logo",id:"navbar-logo",children:[y.jsx("span",{className:"logo-icon",children:"🌿"}),y.jsxs("div",{className:"logo-text",children:[y.jsx("span",{className:"logo-bn",children:"ঘরের মশলা"}),y.jsx("span",{className:"logo-en",children:"Ghorer Moshla"})]})]}),y.jsxs("div",{className:`navbar-links ${o?"open":""}`,children:[y.jsx(Pe,{to:"/",className:"nav-link",id:"nav-home",onClick:()=>l(!1),children:"Home"}),y.jsx(Pe,{to:"/shop",className:"nav-link",id:"nav-shop",onClick:()=>l(!1),children:"Shop"}),y.jsx(Pe,{to:"/wishlist",className:"nav-link",id:"nav-wishlist",onClick:()=>l(!1),children:"Wishlist"})]}),y.jsxs("div",{className:"navbar-actions",children:[y.jsx("button",{className:"icon-btn search-toggle",id:"search-toggle",onClick:()=>f(!h),"aria-label":"Search",children:y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("circle",{cx:"11",cy:"11",r:"8"}),y.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]})}),y.jsxs(Pe,{to:"/cart",className:"icon-btn cart-btn",id:"nav-cart",children:[y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"}),y.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),y.jsx("path",{d:"M16 10a4 4 0 01-8 0"})]}),r>0&&y.jsx("span",{className:"cart-badge",children:r})]}),y.jsx("div",{className:"user-nav",children:e?y.jsxs("div",{className:"profile-dropdown-container",children:[y.jsx("button",{className:"icon-btn profile-btn",onClick:()=>T(!E),"aria-label":"Profile",children:y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"}),y.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),E&&y.jsxs("div",{className:"profile-dropdown",children:[y.jsxs("div",{className:"dropdown-header",children:[y.jsx("p",{className:"user-name",children:e.displayName||"User"}),y.jsx("p",{className:"user-email",children:e.email})]}),y.jsx("div",{className:"dropdown-divider"}),y.jsx(Pe,{to:"/orders",className:"dropdown-item",onClick:()=>T(!1),children:"My Orders"}),(e==null?void 0:e.email)==="tasjidhasansafayet@gmail.com"&&y.jsx(Pe,{to:"/admin",className:"dropdown-item",onClick:()=>T(!1),children:"Admin Dashboard"}),y.jsx("div",{className:"dropdown-divider"}),y.jsx("button",{onClick:z,className:"dropdown-item logout-btn",children:"Logout"})]})]}):y.jsx(Pe,{to:"/login",className:"btn btn-outline btn-sm login-link",children:"Login"})}),y.jsx("button",{className:"icon-btn hamburger",id:"hamburger-menu",onClick:()=>l(!o),"aria-label":"Menu",children:y.jsx("span",{className:`hamburger-line ${o?"open":""}`})})]})]}),y.jsx("div",{className:`search-bar-container ${h?"open":""}`,children:y.jsxs("form",{onSubmit:P,className:"search-form",children:[y.jsx("input",{type:"text",className:"search-input",id:"search-input",placeholder:"Search for spices, oils, ghee...",value:p,onChange:$=>v($.target.value),autoFocus:h}),y.jsx("button",{type:"submit",className:"search-submit",id:"search-submit",children:"Search"})]})})]})}function hk(){return y.jsxs("footer",{className:"footer",id:"main-footer",children:[y.jsxs("div",{className:"footer-inner",children:[y.jsxs("div",{className:"footer-brand",children:[y.jsxs("div",{className:"footer-logo",children:[y.jsx("span",{className:"logo-icon",children:"🌿"}),y.jsxs("div",{children:[y.jsx("div",{className:"footer-logo-bn",children:"ঘরের মশলা"}),y.jsx("div",{className:"footer-logo-en",children:"Ghorer Moshla"})]})]}),y.jsx("p",{className:"footer-tagline",children:"Authentic Bengali spices, oils & kitchen essentials — pure, natural, and crafted with tradition."})]}),y.jsxs("div",{className:"footer-links-group",children:[y.jsx("h4",{children:"Quick Links"}),y.jsx(Pe,{to:"/",children:"Home"}),y.jsx(Pe,{to:"/shop",children:"Shop All"}),y.jsx(Pe,{to:"/shop?category=spices",children:"Spices"}),y.jsx(Pe,{to:"/shop?category=oils",children:"Oils"}),y.jsx(Pe,{to:"/shop?category=ghee",children:"Ghee"})]}),y.jsxs("div",{className:"footer-links-group",children:[y.jsx("h4",{children:"Support"}),y.jsx("a",{href:"#",onClick:r=>r.preventDefault(),children:"Contact Us"}),y.jsx("a",{href:"#",onClick:r=>r.preventDefault(),children:"Shipping Info"}),y.jsx("a",{href:"#",onClick:r=>r.preventDefault(),children:"Returns"}),y.jsx("a",{href:"#",onClick:r=>r.preventDefault(),children:"FAQ"})]}),y.jsxs("div",{className:"footer-links-group",children:[y.jsx("h4",{children:"Follow Us"}),y.jsxs("div",{className:"social-links",children:[y.jsx("a",{href:"#",onClick:r=>r.preventDefault(),className:"social-link","aria-label":"Facebook",children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:y.jsx("path",{d:"M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"})})}),y.jsx("a",{href:"#",onClick:r=>r.preventDefault(),className:"social-link","aria-label":"Instagram",children:y.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[y.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"5"}),y.jsx("path",{d:"M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"}),y.jsx("line",{x1:"17.5",y1:"6.5",x2:"17.51",y2:"6.5"})]})}),y.jsx("a",{href:"#",onClick:r=>r.preventDefault(),className:"social-link","aria-label":"WhatsApp",children:y.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:y.jsx("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"})})})]})]})]}),y.jsx("div",{className:"footer-bottom",children:y.jsx("p",{children:"© 2026 Ghorer Moshla. All rights reserved."})})]})}function dk(){const{toasts:r,removeToast:e}=cr();return r.length===0?null:y.jsx("div",{className:"toast-container",id:"toast-container",children:r.map(t=>y.jsxs("div",{className:`toast toast-${t.type}`,onClick:()=>e(t.id),children:[y.jsx("span",{className:"toast-icon",children:t.type==="success"?"✓":t.type==="error"?"✕":"ℹ"}),y.jsx("span",{className:"toast-message",children:t.message})]},t.id))})}const fp=[{id:"holuder-gura",raw_name:"holuder gura",name_en:"Turmeric Powder",name_bn:"হলুদের গুঁড়া",category:"spices",description:"Premium quality turmeric powder, stone-ground from the finest Bengali turmeric roots. Rich golden color and earthy aroma.",variants:[{size:50,unit:"g",price:35,image:"holuder gura 50 gm - website.png"},{size:100,unit:"g",price:65,image:"holuder gura 100 gm - website.png"},{size:200,unit:"g",price:120,image:"holuder gura 200 gm - website.png"}]},{id:"moricher-gura",raw_name:"moricher gura",name_en:"Chilli Powder",name_bn:"মরিচের গুঁড়া",category:"spices",description:"Fiery red chilli powder made from sun-dried Bengali chillies. Perfect heat level for authentic Bengali cooking.",variants:[{size:50,unit:"g",price:30,image:"moricher gura 50 gm - website.png"},{size:100,unit:"g",price:55,image:"moricher gura 100 gm - website.png"},{size:200,unit:"g",price:100,image:"moricher gura 200 gm - website.png"}]},{id:"dhoniar-gura",raw_name:"dhoniar gura",name_en:"Coriander Powder",name_bn:"ধনিয়ার গুঁড়া",category:"spices",description:"Aromatic coriander powder freshly ground from whole coriander seeds. A staple in every Bengali kitchen.",variants:[{size:50,unit:"g",price:30,image:"dhoniar gura 50 gm - website.png"},{size:100,unit:"g",price:55,image:"dhoniar gura 100 gm - website.png"},{size:200,unit:"g",price:100,image:"dhoniar gura 200 gm - website.png"}]},{id:"jirar-gura",raw_name:"jirar gura",name_en:"Cumin Powder",name_bn:"জিরার গুঁড়া",category:"spices",description:"Finely ground cumin powder with intense, warm flavor. Essential for curries, dals, and spice blends.",variants:[{size:50,unit:"g",price:45,image:"jirar gura 50 gm - website.png"},{size:100,unit:"g",price:85,image:"jirar gura 100 gm - website.png"}]},{id:"irani-jira",raw_name:"irani jira",name_en:"Iranian Cumin",name_bn:"ইরানি জিরা",category:"spices",description:"Premium imported Iranian cumin seeds with a distinctive smoky flavor. Highly prized in Bengali cuisine.",variants:[{size:50,unit:"g",price:60,image:"irani jira 50 gm - website.png"},{size:100,unit:"g",price:110,image:"irani jira 100 gm - website.png"}]},{id:"pachforon",raw_name:"pachforon",name_en:"Five Spice Mix",name_bn:"পাঁচফোড়ন",category:"spices",description:"Traditional Bengali five-spice blend — fenugreek, nigella, cumin, black mustard, and fennel seeds. The soul of Bengali tempering.",variants:[{size:50,unit:"g",price:40,image:"pachforon 50 gm - website.png"},{size:100,unit:"g",price:75,image:"pachforon 100 gm - website.png"}]},{id:"sorishar-tel",raw_name:"sorishar tel",name_en:"Mustard Oil",name_bn:"সরিষার তেল",category:"oils",description:"Cold-pressed pure mustard oil with a bold, pungent flavor. The traditional cooking oil of Bengal.",variants:[{size:100,unit:"mL",price:40,image:"sorishar tel 100 gm - website.png"},{size:200,unit:"mL",price:75,image:"sorishar tel 200 ml - website.png"},{size:500,unit:"mL",price:170,image:"sorishar tel 500 ml - website.png"},{size:1,unit:"L",price:320,image:"sorishar tel 1 litr - website.png"},{size:5,unit:"L",price:1500,image:"sorishar tel 5 litr - website.png"},{size:9,unit:"L",price:2600,image:"sorishar tel 9 litr - website.png"}]},{id:"saybean-tel",raw_name:"saybean tel",name_en:"Soybean Oil",name_bn:"সয়াবিন তেল",category:"oils",description:"Refined soybean oil, light and versatile for everyday cooking. Neutral flavor lets your spices shine.",variants:[{size:2,unit:"L",price:350,image:"saybean tel 2 litr - website.png"},{size:5,unit:"L",price:820,image:"saybean tel 5 litr - website.png"}]},{id:"gaowa-ghee",raw_name:"gaowa ghee",name_en:"Cow Ghee",name_bn:"গাওয়া ঘি",category:"ghee",description:"Pure cow ghee made from fresh cream. Rich, nutty aroma — perfect for biryanis, parathas, and sweets.",variants:[{size:100,unit:"g",price:150,image:"gaowa ghee 100 gm - website.png"}]},{id:"premium-ghee",raw_name:"premium ghee",name_en:"Premium Ghee",name_bn:"প্রিমিয়াম ঘি",category:"ghee",description:"Our finest quality ghee, churned from the richest cream. Luxurious golden texture and divine taste.",variants:[{size:350,unit:"g",price:480,image:"premium ghee 350 gm - website.png"}]},{id:"bit-lobon",raw_name:"bit lobon",name_en:"Black Salt",name_bn:"বিট লবণ",category:"salt",description:"Himalayan black salt with a distinctive sulfurous flavor. Essential for chaats, raitas, and Bengali snacks.",variants:[{size:100,unit:"g",price:30,image:"bit lobon 100 gm - website .png"}]},{id:"iodized-lobon",raw_name:"iodized lobon",name_en:"Iodized Salt",name_bn:"আয়োডিনযুক্ত লবণ",category:"salt",description:"Fine iodized salt for everyday cooking. Clean, pure taste with essential iodine for good health.",variants:[{size:100,unit:"g",price:20,image:"iodized lobon 100 gm - website.png"}]},{id:"chaa-pataa",raw_name:"chaa pataa",name_en:"Tea",name_bn:"চা পাতা",category:"tea",description:"Premium Bengali tea leaves with a rich, malty flavor. Perfect for your daily cup of cha.",variants:[{size:100,unit:"g",price:60,image:"chaa pataa 100 gm - website.png"},{size:300,unit:"g",price:160,image:"chaa pataa 300 gm - website.png"}]},{id:"corn-flour",raw_name:"corn flour",name_en:"Corn Flour",name_bn:"কর্ন ফ্লাওয়ার",category:"other",description:"Fine corn flour for thickening gravies, coating fried snacks, and baking. Smooth and lump-free.",variants:[{size:100,unit:"g",price:35,image:"corn flour 100 gm - website.png"}]},{id:"vineger",raw_name:"vineger",name_en:"Vinegar",name_bn:"ভিনেগার",category:"other",description:"Natural vinegar for pickling, dressings, and marinades. Tangy and versatile kitchen essential.",variants:[{size:300,unit:"mL",price:45,image:"vineger 300 ml - website.png"},{size:5,unit:"L",price:350,image:"vineger 5 litr - website.png"}]}],pp=[{id:"spices",name_en:"Spices",name_bn:"মশলা",icon:"🌶️"},{id:"oils",name_en:"Oils",name_bn:"তেল",icon:"🧴"},{id:"ghee",name_en:"Ghee",name_bn:"ঘি",icon:"🧈"},{id:"salt",name_en:"Salt",name_bn:"লবণ",icon:"🧂"},{id:"tea",name_en:"Tea",name_bn:"চা",icon:"🍵"},{id:"other",name_en:"Other",name_bn:"অন্যান্য",icon:"🥣"}];function hw(r){return fp.find(e=>e.id===r)}function vs(r){return`/products/${encodeURIComponent(r)}`}function dw({product:r}){const{addToCart:e}=Lo(),{isWishlisted:t,toggleWishlist:i}=_f(),{addToast:o}=cr(),l=r.variants[0],h=t(r.id),f=v=>{v.preventDefault(),v.stopPropagation(),e(r,0),o(`${r.name_en} added to cart!`)},p=v=>{v.preventDefault(),v.stopPropagation(),i(r.id),o(h?"Removed from wishlist":`${r.name_en} added to wishlist!`)};return y.jsxs(Pe,{to:`/product/${r.id}`,className:"product-card",id:`product-card-${r.id}`,children:[y.jsxs("div",{className:"product-card-image-wrap",children:[y.jsx("img",{src:vs(l.image),alt:r.name_en,className:"product-card-image",loading:"lazy"}),y.jsx("button",{className:`wishlist-btn ${h?"active":""}`,id:`wishlist-btn-${r.id}`,onClick:p,"aria-label":h?"Remove from wishlist":"Add to wishlist",children:y.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:h?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",children:y.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})})}),y.jsx("span",{className:"product-card-category",children:r.category})]}),y.jsxs("div",{className:"product-card-body",children:[y.jsx("h3",{className:"product-card-name",children:r.name_en}),y.jsx("p",{className:"product-card-name-bn",children:r.name_bn}),y.jsxs("div",{className:"product-card-footer",children:[y.jsxs("div",{className:"product-card-price",children:[y.jsxs("span",{className:"price-amount",children:["৳",l.price]}),y.jsxs("span",{className:"price-unit",children:["/ ",l.size,l.unit]})]}),y.jsx("button",{className:"add-to-cart-btn",id:`add-to-cart-${r.id}`,onClick:f,children:y.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),y.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]})})]}),r.variants.length>1&&y.jsxs("span",{className:"variant-count",children:[r.variants.length," sizes available"]})]})]})}function fk(){const r=W.useRef(null),e=W.useRef(null),t=W.useRef([]),i=W.useRef(0),[o,l]=W.useState(0),[h,f]=W.useState(!1),p=56,v=T=>`/frames/ezgif-140faf28e93e3bbf-jpg/ezgif-frame-${(T+1).toString().padStart(3,"0")}.jpg`;W.useEffect(()=>{let T=0;for(let S=0;S<p;S++){const P=new Image;P.src=v(S),P.onload=()=>{T++,T===p&&f(!0)},t.current.push(P)}},[]);const E=T=>{if(t.current[T]&&e.current){const S=e.current.getContext("2d"),P=t.current[T];e.current.width=window.innerWidth,e.current.height=window.innerHeight;const z=Math.max(e.current.width/P.width,e.current.height/P.height),$=e.current.width/2-P.width/2*z,O=e.current.height/2-P.height/2*z;S.clearRect(0,0,e.current.width,e.current.height),S.drawImage(P,$,O,P.width*z,P.height*z)}};return W.useEffect(()=>{h&&E(0)},[h]),W.useEffect(()=>{const T=()=>{if(!r.current||!e.current)return;const{top:S,height:P}=r.current.getBoundingClientRect(),z=window.innerHeight,$=P-z;let Z=-S/$;if(Z=Math.max(0,Math.min(1,Z)),l(Z),h){const ie=p-1,re=Math.min(ie,Math.ceil(Z*ie));re!==i.current&&(i.current=re,window.requestAnimationFrame(()=>{E(re)}))}};return window.addEventListener("scroll",T,{passive:!0}),T(),()=>window.removeEventListener("scroll",T)},[h]),y.jsx("section",{className:"scroll-video-section",ref:r,children:y.jsxs("div",{className:"sticky-video-container",children:[y.jsx("canvas",{ref:e,style:{pointerEvents:"none",zIndex:1,position:"absolute",top:0,left:0,width:"100%",height:"100%"}}),y.jsx("div",{className:"video-overlay"}),y.jsxs("div",{className:"video-content-wrapper",children:[y.jsxs("div",{className:"text-overlay early-text",style:{opacity:o<.3?1-o*3.33:0,transform:`translateY(calc(-50% + ${o*100}px))`,left:"10%",width:"auto",textAlign:"left",padding:0},children:[y.jsxs("h1",{className:"hero-scroll-title bn-font",children:["খাঁটি মশলা, ",y.jsx("br",{}),y.jsx("span",{style:{color:"var(--chilli, #ff4757)"},children:"খাঁটি স্বাদ"})]}),y.jsx("p",{className:"hero-subtitle bn-font",style:{color:"#ccc",fontSize:"1.5rem",marginTop:"1rem",marginLeft:"5px"},children:"কোনো ভেজাল নেই — শুধু প্রকৃতির সেরাটুকু"})]}),y.jsx("div",{className:"text-overlay mid-text",style:{opacity:o>.35&&o<.75?Math.sin((o-.35)/.4*Math.PI):0,transform:`translate(-50%, -50%) scale(${o>.35&&o<.75?.9+o*.2:1})`},children:y.jsxs("h2",{className:"hero-scroll-title bn-font",children:["মাটি থেকে আপনার ",y.jsx("br",{}),y.jsx("span",{className:"text-gold",children:"রান্নাঘরে"})]})}),y.jsxs("div",{className:"cta-overlay late-text",style:{opacity:o>.8?(o-.8)*5:0,transform:`translateY(-50%) translateX(${o>.85?0:-30}px)`,right:"auto",left:"10%",alignItems:"flex-start"},children:[y.jsxs("h2",{className:"hero-scroll-title bn-font",style:{fontSize:"3rem",marginBottom:"1.5rem",textAlign:"left"},children:["ঘরের মশলা — ",y.jsx("br",{}),y.jsx("span",{className:"text-gold",children:"সম্পূর্ণ খাঁটি"})]}),y.jsxs(Pe,{to:"/shop",className:"btn btn-primary btn-lg gold-btn bn-font",children:["এখনই অর্ডার করুন",y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",style:{marginLeft:"8px"},children:[y.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),y.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]})]})})}function pk(){const r=fp.slice(0,6);return y.jsxs("div",{className:"home-page",children:[y.jsx(fk,{}),y.jsx("section",{className:"section categories-section",id:"categories-section",children:y.jsxs("div",{className:"section-inner",children:[y.jsx("h2",{className:"section-title",children:"Shop by Category"}),y.jsx("p",{className:"section-subtitle",children:"Find exactly what your kitchen needs"}),y.jsx("div",{className:"categories-grid",children:pp.map(e=>y.jsxs(Pe,{to:`/shop?category=${e.id}`,className:"category-card",id:`category-${e.id}`,children:[y.jsx("span",{className:"category-icon",children:e.icon}),y.jsx("span",{className:"category-name",children:e.name_en}),y.jsx("span",{className:"category-name-bn",children:e.name_bn})]},e.id))})]})}),y.jsx("section",{className:"section featured-section",id:"featured-section",children:y.jsxs("div",{className:"section-inner",children:[y.jsxs("div",{className:"section-header",children:[y.jsxs("div",{children:[y.jsx("h2",{className:"section-title",children:"Featured Products"}),y.jsx("p",{className:"section-subtitle",children:"Our most loved items"})]}),y.jsx(Pe,{to:"/shop",className:"btn btn-outline btn-sm",id:"view-all-btn",children:"View All"})]}),y.jsx("div",{className:"products-grid",children:r.map(e=>y.jsx(dw,{product:e},e.id))})]})}),y.jsx("section",{className:"section trust-section",id:"trust-section",children:y.jsxs("div",{className:"section-inner",children:[y.jsx("h2",{className:"section-title",children:"Why Ghorer Moshla?"}),y.jsxs("div",{className:"trust-grid",children:[y.jsxs("div",{className:"trust-card",children:[y.jsx("span",{className:"trust-icon",children:"🌾"}),y.jsx("h3",{children:"100% Natural"}),y.jsx("p",{children:"No preservatives, no artificial colors. Just pure, natural ingredients from trusted sources."})]}),y.jsxs("div",{className:"trust-card",children:[y.jsx("span",{className:"trust-icon",children:"🏠"}),y.jsx("h3",{children:"Homemade Quality"}),y.jsx("p",{children:"Every product is crafted with the same care and attention as homemade preparations."})]}),y.jsxs("div",{className:"trust-card",children:[y.jsx("span",{className:"trust-icon",children:"🚚"}),y.jsx("h3",{children:"Fast Delivery"}),y.jsx("p",{children:"Quick delivery across Bangladesh. Your spices reach you fresh and on time."})]}),y.jsxs("div",{className:"trust-card",children:[y.jsx("span",{className:"trust-icon",children:"💯"}),y.jsx("h3",{children:"Quality Guaranteed"}),y.jsx("p",{children:"We stand behind every product. Not satisfied? We'll make it right."})]})]})]})}),y.jsx("section",{className:"cta-banner",id:"cta-section",children:y.jsxs("div",{className:"cta-inner",children:[y.jsx("h2",{children:"Ready to Elevate Your Kitchen?"}),y.jsx("p",{children:"Explore our full range of authentic Bengali spices and essentials."}),y.jsx(Pe,{to:"/shop",className:"btn btn-primary btn-lg",id:"cta-shop-btn",children:"Start Shopping"})]})})]})}function mk(){const[r,e]=NT(),t=r.get("category")||"all",i=r.get("search")||"",[o,l]=W.useState(t),[h,f]=W.useState(i),[p,v]=W.useState("name"),E=W.useMemo(()=>{let P=fp;if(o!=="all"&&(P=P.filter(z=>z.category===o)),h.trim()){const z=h.toLowerCase();P=P.filter($=>$.name_en.toLowerCase().includes(z)||$.name_bn.includes(z)||$.raw_name.includes(z))}return P=[...P].sort((z,$)=>{switch(p){case"price-low":return z.variants[0].price-$.variants[0].price;case"price-high":return $.variants[0].price-z.variants[0].price;case"name":default:return z.name_en.localeCompare($.name_en)}}),P},[o,h,p]),T=P=>{l(P);const z=new URLSearchParams(r);P==="all"?z.delete("category"):z.set("category",P),e(z,{replace:!0})},S=P=>{f(P.target.value);const z=new URLSearchParams(r);P.target.value?z.set("search",P.target.value):z.delete("search"),e(z,{replace:!0})};return y.jsx("div",{className:"shop-page",children:y.jsxs("div",{className:"shop-inner",children:[y.jsx("div",{className:"shop-header",children:y.jsxs("div",{children:[y.jsx("h1",{className:"shop-title",children:"Our Products"}),y.jsxs("p",{className:"shop-subtitle",children:[E.length," product",E.length!==1?"s":""," found"]})]})}),y.jsxs("div",{className:"shop-controls",children:[y.jsxs("div",{className:"shop-search",children:[y.jsxs("svg",{className:"search-icon",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[y.jsx("circle",{cx:"11",cy:"11",r:"8"}),y.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),y.jsx("input",{type:"text",className:"shop-search-input",id:"shop-search-input",placeholder:"Search products...",value:h,onChange:S}),h&&y.jsx("button",{className:"search-clear",id:"search-clear",onClick:()=>{f(""),r.delete("search"),e(r)},children:"✕"})]}),y.jsxs("select",{className:"shop-sort",id:"shop-sort",value:p,onChange:P=>v(P.target.value),children:[y.jsx("option",{value:"name",children:"Sort: Name A-Z"}),y.jsx("option",{value:"price-low",children:"Sort: Price Low → High"}),y.jsx("option",{value:"price-high",children:"Sort: Price High → Low"})]})]}),y.jsxs("div",{className:"shop-categories",id:"category-filters",children:[y.jsx("button",{className:`category-btn ${o==="all"?"active":""}`,id:"filter-all",onClick:()=>T("all"),children:"All"}),pp.map(P=>y.jsxs("button",{className:`category-btn ${o===P.id?"active":""}`,id:`filter-${P.id}`,onClick:()=>T(P.id),children:[P.icon," ",P.name_en]},P.id))]}),E.length>0?y.jsx("div",{className:"products-grid",id:"products-grid",children:E.map(P=>y.jsx(dw,{product:P},P.id))}):y.jsxs("div",{className:"no-results",id:"no-results",children:[y.jsx("span",{className:"no-results-icon",children:"🔍"}),y.jsx("h3",{children:"No products found"}),y.jsx("p",{children:"Try adjusting your search or filter criteria."}),y.jsx("button",{className:"btn btn-outline",onClick:()=>{f(""),l("all"),e({})},children:"Clear Filters"})]})]})})}function gk(){const{id:r}=rT(),e=ws(),t=hw(r),{addToCart:i}=Lo(),{isWishlisted:o,toggleWishlist:l}=_f(),{addToast:h}=cr(),[f,p]=W.useState(0),[v,E]=W.useState(1);if(!t)return y.jsxs("div",{className:"not-found-page",children:[y.jsx("h2",{children:"Product not found"}),y.jsx("p",{children:"The product you're looking for doesn't exist."}),y.jsx(Pe,{to:"/shop",className:"btn btn-primary",children:"Back to Shop"})]});const T=t.variants[f],S=o(t.id),P=pp.find(O=>O.id===t.category),z=()=>{i(t,f,v),h(`${t.name_en} (${T.size}${T.unit}) added to cart!`)},$=()=>{i(t,f,v),e("/checkout")};return y.jsx("div",{className:"product-detail-page",children:y.jsxs("div",{className:"product-detail-inner",children:[y.jsxs("nav",{className:"breadcrumb",id:"breadcrumb",children:[y.jsx(Pe,{to:"/",children:"Home"}),y.jsx("span",{className:"breadcrumb-sep",children:"/"}),y.jsx(Pe,{to:"/shop",children:"Shop"}),y.jsx("span",{className:"breadcrumb-sep",children:"/"}),y.jsx(Pe,{to:`/shop?category=${t.category}`,children:P==null?void 0:P.name_en}),y.jsx("span",{className:"breadcrumb-sep",children:"/"}),y.jsx("span",{className:"breadcrumb-current",children:t.name_en})]}),y.jsxs("div",{className:"product-detail-grid",children:[y.jsxs("div",{className:"product-image-section",children:[y.jsx("div",{className:"product-image-main",id:"product-image-main",children:y.jsx("img",{src:vs(T.image),alt:`${t.name_en} ${T.size}${T.unit}`,className:"product-detail-image"})}),t.variants.length>1&&y.jsx("div",{className:"product-image-thumbs",children:t.variants.map((O,Z)=>y.jsx("button",{className:`thumb ${Z===f?"active":""}`,id:`variant-thumb-${Z}`,onClick:()=>p(Z),children:y.jsx("img",{src:vs(O.image),alt:`${O.size}${O.unit}`})},Z))})]}),y.jsxs("div",{className:"product-info-section",children:[y.jsxs("span",{className:"product-category-badge",id:"product-category-badge",children:[P==null?void 0:P.icon," ",P==null?void 0:P.name_en]}),y.jsx("h1",{className:"product-detail-name",children:t.name_en}),y.jsx("p",{className:"product-detail-name-bn",children:t.name_bn}),y.jsxs("div",{className:"product-price-block",children:[y.jsxs("span",{className:"product-price-main",id:"product-price",children:["৳",T.price]}),y.jsxs("span",{className:"product-price-unit",children:["/ ",T.size,T.unit]})]}),y.jsx("p",{className:"product-description",children:t.description}),t.variants.length>1&&y.jsxs("div",{className:"variant-selector",children:[y.jsx("label",{className:"variant-label",children:"Size:"}),y.jsx("div",{className:"variant-options",id:"variant-options",children:t.variants.map((O,Z)=>y.jsxs("button",{className:`variant-option ${Z===f?"active":""}`,id:`variant-option-${Z}`,onClick:()=>p(Z),children:[O.size,O.unit,y.jsxs("span",{className:"variant-price",children:["৳",O.price]})]},Z))})]}),y.jsxs("div",{className:"qty-selector",children:[y.jsx("label",{className:"variant-label",children:"Quantity:"}),y.jsxs("div",{className:"qty-controls",id:"qty-controls",children:[y.jsx("button",{className:"qty-btn",id:"qty-minus",onClick:()=>E(O=>Math.max(1,O-1)),children:"−"}),y.jsx("span",{className:"qty-value",id:"qty-value",children:v}),y.jsx("button",{className:"qty-btn",id:"qty-plus",onClick:()=>E(O=>O+1),children:"+"})]}),y.jsxs("span",{className:"qty-total",children:["Total: ৳",T.price*v]})]}),y.jsxs("div",{className:"product-actions",children:[y.jsxs("button",{className:"btn btn-primary btn-lg flex-1",id:"add-to-cart-detail",onClick:z,children:[y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[y.jsx("path",{d:"M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"}),y.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),y.jsx("path",{d:"M16 10a4 4 0 01-8 0"})]}),"Add to Cart"]}),y.jsx("button",{className:"btn btn-gold btn-lg flex-1",id:"buy-now-btn",onClick:$,children:"Buy Now"}),y.jsx("button",{className:`btn-wishlist-detail ${S?"active":""}`,id:"wishlist-detail-btn",onClick:()=>{l(t.id),h(S?"Removed from wishlist":"Added to wishlist!")},"aria-label":"Toggle wishlist",children:y.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:S?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",children:y.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})})})]}),y.jsxs("div",{className:"product-extras",children:[y.jsxs("div",{className:"extra-item",children:[y.jsx("span",{children:"🚚"})," Free delivery over ৳500"]}),y.jsxs("div",{className:"extra-item",children:[y.jsx("span",{children:"🔄"})," Easy returns within 7 days"]}),y.jsxs("div",{className:"extra-item",children:[y.jsx("span",{children:"🌿"})," 100% Natural & Pure"]})]})]})]})]})})}function yk(){const{cart:r,removeFromCart:e,updateQty:t,clearCart:i,cartTotal:o}=Lo(),{addToast:l}=cr(),h=o>=500?0:60,f=o+h;return r.length===0?y.jsx("div",{className:"cart-page",children:y.jsx("div",{className:"cart-inner",children:y.jsxs("div",{className:"cart-empty",id:"cart-empty",children:[y.jsx("span",{className:"empty-icon",children:"🛒"}),y.jsx("h2",{children:"Your cart is empty"}),y.jsx("p",{children:"Looks like you haven't added any products yet."}),y.jsx(Pe,{to:"/shop",className:"btn btn-primary",id:"continue-shopping-btn",children:"Continue Shopping"})]})})}):y.jsx("div",{className:"cart-page",children:y.jsxs("div",{className:"cart-inner",children:[y.jsxs("div",{className:"cart-header",children:[y.jsx("h1",{className:"cart-title",children:"Shopping Cart"}),y.jsx("button",{className:"btn btn-outline btn-sm",id:"clear-cart-btn",onClick:()=>{i(),l("Cart cleared")},children:"Clear Cart"})]}),y.jsxs("div",{className:"cart-layout",children:[y.jsx("div",{className:"cart-items",id:"cart-items",children:r.map(p=>y.jsxs("div",{className:"cart-item",id:`cart-item-${p.key}`,children:[y.jsx("div",{className:"cart-item-image",children:y.jsx("img",{src:vs(p.image),alt:p.name_en})}),y.jsxs("div",{className:"cart-item-info",children:[y.jsx(Pe,{to:`/product/${p.productId}`,className:"cart-item-name",children:p.name_en}),y.jsx("p",{className:"cart-item-name-bn",children:p.name_bn}),y.jsxs("span",{className:"cart-item-size",children:[p.size,p.unit]})]}),y.jsxs("div",{className:"cart-item-qty",children:[y.jsx("button",{className:"qty-btn",onClick:()=>t(p.key,p.qty-1),children:"−"}),y.jsx("span",{className:"qty-value",children:p.qty}),y.jsx("button",{className:"qty-btn",onClick:()=>t(p.key,p.qty+1),children:"+"})]}),y.jsxs("div",{className:"cart-item-price",children:[y.jsxs("span",{className:"item-total",children:["৳",p.price*p.qty]}),p.qty>1&&y.jsxs("span",{className:"item-unit-price",children:["৳",p.price," each"]})]}),y.jsx("button",{className:"cart-item-remove",onClick:()=>{e(p.key),l(`${p.name_en} removed from cart`)},"aria-label":"Remove item",children:y.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[y.jsx("polyline",{points:"3 6 5 6 21 6"}),y.jsx("path",{d:"M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"})]})})]},p.key))}),y.jsxs("div",{className:"cart-summary",id:"cart-summary",children:[y.jsx("h3",{className:"summary-title",children:"Order Summary"}),y.jsxs("div",{className:"summary-row",children:[y.jsx("span",{children:"Subtotal"}),y.jsxs("span",{children:["৳",o]})]}),y.jsxs("div",{className:"summary-row",children:[y.jsx("span",{children:"Delivery"}),y.jsx("span",{className:h===0?"text-green":"",children:h===0?"Free":`৳${h}`})]}),h>0&&y.jsxs("p",{className:"free-delivery-hint",children:["Add ৳",500-o," more for free delivery"]}),y.jsx("div",{className:"summary-divider"}),y.jsxs("div",{className:"summary-row summary-total",children:[y.jsx("span",{children:"Total"}),y.jsxs("span",{children:["৳",f]})]}),y.jsx(Pe,{to:"/checkout",className:"btn btn-primary btn-lg btn-full",id:"checkout-btn",children:"Proceed to Checkout"}),y.jsx(Pe,{to:"/shop",className:"btn btn-outline btn-full",id:"continue-shopping-btn2",children:"Continue Shopping"})]})]})]})})}function vk(){const{wishlist:r,toggleWishlist:e}=_f(),{addToCart:t}=Lo(),{addToast:i}=cr(),o=r.map(l=>hw(l)).filter(Boolean);return o.length===0?y.jsx("div",{className:"wishlist-page",children:y.jsx("div",{className:"wishlist-inner",children:y.jsxs("div",{className:"wishlist-empty",id:"wishlist-empty",children:[y.jsx("span",{className:"empty-icon",children:"💛"}),y.jsx("h2",{children:"Your wishlist is empty"}),y.jsx("p",{children:"Save your favorite products here for later."}),y.jsx(Pe,{to:"/shop",className:"btn btn-primary",id:"browse-products-btn",children:"Browse Products"})]})})}):y.jsx("div",{className:"wishlist-page",children:y.jsxs("div",{className:"wishlist-inner",children:[y.jsx("h1",{className:"wishlist-title",children:"My Wishlist"}),y.jsxs("p",{className:"wishlist-count",children:[o.length," item",o.length!==1?"s":""]}),y.jsx("div",{className:"wishlist-grid",id:"wishlist-grid",children:o.map(l=>{const h=l.variants[0];return y.jsxs("div",{className:"wishlist-item",id:`wishlist-item-${l.id}`,children:[y.jsx(Pe,{to:`/product/${l.id}`,className:"wishlist-item-image",children:y.jsx("img",{src:vs(h.image),alt:l.name_en})}),y.jsxs("div",{className:"wishlist-item-info",children:[y.jsx(Pe,{to:`/product/${l.id}`,className:"wishlist-item-name",children:l.name_en}),y.jsx("p",{className:"wishlist-item-bn",children:l.name_bn}),y.jsxs("span",{className:"wishlist-item-price",children:["৳",h.price," / ",h.size,h.unit]})]}),y.jsxs("div",{className:"wishlist-item-actions",children:[y.jsx("button",{className:"btn btn-primary btn-sm",id:`move-to-cart-${l.id}`,onClick:()=>{t(l,0),e(l.id),i(`${l.name_en} moved to cart!`)},children:"Move to Cart"}),y.jsx("button",{className:"btn btn-outline btn-sm",id:`remove-wishlist-${l.id}`,onClick:()=>{e(l.id),i("Removed from wishlist")},children:"Remove"})]})]},l.id)})})]})})}async function _k(r){try{const e=ip(Gc,"orders"),t={...r,status:"pending",createdAt:lw()};return(await ok(e,t)).id}catch(e){throw console.error("Error creating order: ",e),e}}async function wk(r){try{const e=ip(Gc,"orders"),t=iw(e,ZR("userId","==",r));return(await ow(t)).docs.map(o=>({id:o.id,...o.data()}))}catch(e){throw console.error("Error fetching user orders: ",e),e.code==="failed-precondition"&&console.warn("Missing composite index! Click the link in the console error to create it."),e}}async function Ek(){try{const r=ip(Gc,"orders"),e=iw(r,ek("createdAt","desc"));return(await ow(e)).docs.map(i=>({id:i.id,...i.data()}))}catch(r){throw console.error("Error fetching all orders: ",r),r}}async function Tk(r,e){try{const t=Q0(Gc,"orders",r);await sk(t,{status:e,updatedAt:lw()})}catch(t){throw console.error("Error updating order status: ",t),t}}function Ik(){const{cart:r,cartTotal:e,clearCart:t}=Lo(),{currentUser:i}=Ho(),{addToast:o}=cr();ws();const[l,h]=W.useState({name:(i==null?void 0:i.displayName)||"",phone:"",email:(i==null?void 0:i.email)||"",address:"",city:"",notes:""}),[f,p]=W.useState({}),[v,E]=W.useState(!1),[T,S]=W.useState(!1),[P,z]=W.useState(""),$=e>=500?0:60,O=e+$,Z=ne=>{h(Ie=>({...Ie,[ne.target.name]:ne.target.value})),f[ne.target.name]&&p(Ie=>({...Ie,[ne.target.name]:""}))},ie=()=>{const ne={};return l.name.trim()||(ne.name="Name is required"),l.phone.trim()?/^[0-9+\-\s]{10,15}$/.test(l.phone.trim())||(ne.phone="Enter a valid phone number"):ne.phone="Phone number is required",l.address.trim()||(ne.address="Address is required"),l.city.trim()||(ne.city="City is required"),p(ne),Object.keys(ne).length===0},re=async ne=>{if(ne.preventDefault(),!!ie())try{E(!0);const Ie={userId:(i==null?void 0:i.uid)||"guest",customer:{name:l.name,phone:l.phone,email:l.email,address:l.address,city:l.city,notes:l.notes},items:r.map(N=>({productId:N.productId,name:N.name_en,variant:`${N.size}${N.unit}`,price:N.price,quantity:N.qty,image:N.image})),pricing:{subtotal:e,deliveryFee:$,total:O},paymentMethod:"Cash on Delivery"},Se=await _k(Ie);z(Se),S(!0),t(),o("Order placed successfully! 🎉","success")}catch(Ie){o(`Failed: ${Ie.message||"Please try again"}`,"error"),console.error(Ie)}finally{E(!1)}};return r.length===0&&!T?y.jsx("div",{className:"checkout-page",children:y.jsx("div",{className:"checkout-inner",children:y.jsxs("div",{className:"checkout-empty",children:[y.jsx("span",{className:"empty-icon",children:"📦"}),y.jsx("h2",{children:"Nothing to checkout"}),y.jsx("p",{children:"Your cart is empty. Add some products first!"}),y.jsx(Pe,{to:"/shop",className:"btn btn-primary",children:"Shop Now"})]})})}):T?y.jsx("div",{className:"checkout-page",children:y.jsx("div",{className:"checkout-inner",children:y.jsxs("div",{className:"order-success",id:"order-success",children:[y.jsx("div",{className:"success-icon-wrap",children:y.jsx("span",{className:"success-icon",children:"✓"})}),y.jsx("h2",{children:"Order Placed Successfully!"}),y.jsx("p",{className:"order-number-label",children:"Order Number"}),y.jsx("p",{className:"order-number",id:"order-number",children:P}),y.jsxs("p",{className:"success-message",children:["Thank you, ",y.jsx("strong",{children:l.name}),"! We'll contact you at ",y.jsx("strong",{children:l.phone})," to confirm your order."]}),y.jsxs("div",{className:"success-actions",children:[y.jsx(Pe,{to:"/shop",className:"btn btn-primary",id:"continue-after-order",children:"Continue Shopping"}),y.jsx(Pe,{to:"/",className:"btn btn-outline",id:"go-home-after-order",children:"Go Home"})]})]})})}):y.jsx("div",{className:"checkout-page",children:y.jsxs("div",{className:"checkout-inner",children:[y.jsx("h1",{className:"checkout-title",children:"Checkout"}),y.jsxs("div",{className:"checkout-layout",children:[y.jsxs("form",{className:"checkout-form",id:"checkout-form",onSubmit:re,children:[y.jsx("h3",{className:"form-section-title",children:"Shipping Information"}),y.jsxs("div",{className:"form-row",children:[y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"checkout-name",children:"Full Name *"}),y.jsx("input",{type:"text",id:"checkout-name",name:"name",value:l.name,onChange:Z,placeholder:"আপনার নাম",className:f.name?"error":""}),f.name&&y.jsx("span",{className:"form-error",children:f.name})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"checkout-phone",children:"Phone Number *"}),y.jsx("input",{type:"tel",id:"checkout-phone",name:"phone",value:l.phone,onChange:Z,placeholder:"01XXXXXXXXX",className:f.phone?"error":""}),f.phone&&y.jsx("span",{className:"form-error",children:f.phone})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"checkout-email",children:"Email (optional)"}),y.jsx("input",{type:"email",id:"checkout-email",name:"email",value:l.email,onChange:Z,placeholder:"email@example.com"})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"checkout-address",children:"Delivery Address *"}),y.jsx("textarea",{id:"checkout-address",name:"address",value:l.address,onChange:Z,placeholder:"House, Road, Area...",rows:"3",className:f.address?"error":""}),f.address&&y.jsx("span",{className:"form-error",children:f.address})]}),y.jsxs("div",{className:"form-row",children:[y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"checkout-city",children:"City *"}),y.jsxs("select",{id:"checkout-city",name:"city",value:l.city,onChange:Z,className:f.city?"error":"",children:[y.jsx("option",{value:"",children:"Select City"}),y.jsx("option",{value:"Dhaka",children:"Dhaka"}),y.jsx("option",{value:"Chittagong",children:"Chittagong"}),y.jsx("option",{value:"Sylhet",children:"Sylhet"}),y.jsx("option",{value:"Rajshahi",children:"Rajshahi"}),y.jsx("option",{value:"Khulna",children:"Khulna"}),y.jsx("option",{value:"Barisal",children:"Barisal"}),y.jsx("option",{value:"Rangpur",children:"Rangpur"}),y.jsx("option",{value:"Mymensingh",children:"Mymensingh"})]}),f.city&&y.jsx("span",{className:"form-error",children:f.city})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"checkout-notes",children:"Order Notes"}),y.jsx("input",{type:"text",id:"checkout-notes",name:"notes",value:l.notes,onChange:Z,placeholder:"Any special instructions..."})]})]}),y.jsxs("div",{className:"payment-section",children:[y.jsx("h3",{className:"form-section-title",children:"Payment Method"}),y.jsxs("div",{className:"payment-option active",id:"payment-cod",children:[y.jsx("span",{className:"payment-radio"}),y.jsx("span",{className:"payment-label",children:"💵 Cash on Delivery"})]})]}),y.jsx("button",{disabled:v,type:"submit",className:"btn btn-primary btn-lg btn-full",id:"place-order-btn",children:v?"Processing Order...":`Place Order — ৳${O}`})]}),y.jsxs("div",{className:"checkout-summary",id:"checkout-summary",children:[y.jsx("h3",{className:"summary-title",children:"Order Summary"}),y.jsx("div",{className:"checkout-items",children:r.map(ne=>y.jsxs("div",{className:"checkout-item",children:[y.jsxs("div",{className:"checkout-item-image",children:[y.jsx("img",{src:vs(ne.image),alt:ne.name_en}),y.jsx("span",{className:"checkout-item-qty",children:ne.qty})]}),y.jsxs("div",{className:"checkout-item-info",children:[y.jsx("span",{className:"checkout-item-name",children:ne.name_en}),y.jsxs("span",{className:"checkout-item-size",children:[ne.size,ne.unit]})]}),y.jsxs("span",{className:"checkout-item-price",children:["৳",ne.price*ne.qty]})]},ne.key))}),y.jsx("div",{className:"summary-divider"}),y.jsxs("div",{className:"summary-row",children:[y.jsx("span",{children:"Subtotal"}),y.jsxs("span",{children:["৳",e]})]}),y.jsxs("div",{className:"summary-row",children:[y.jsx("span",{children:"Delivery"}),y.jsx("span",{className:$===0?"text-green":"",children:$===0?"Free":`৳${$}`})]}),y.jsx("div",{className:"summary-divider"}),y.jsxs("div",{className:"summary-row summary-total",children:[y.jsx("span",{children:"Total"}),y.jsxs("span",{children:["৳",O]})]})]})]})]})})}function Sk(){const[r,e]=W.useState(""),[t,i]=W.useState(""),[o,l]=W.useState(!1),{login:h,loginWithGoogle:f}=Ho(),{addToast:p}=cr(),v=ws();async function E(S){S.preventDefault();try{l(!0),await h(r,t),p("Logged in successfully!","success"),v("/")}catch(P){p(P.message,"error")}finally{l(!1)}}async function T(){try{await f(),p("Logged in successfully!","success"),v("/")}catch(S){p(S.message,"error")}}return y.jsxs("div",{className:"auth-page login-page",children:[y.jsxs("div",{className:"auth-card",children:[y.jsx("h2",{children:"Welcome Back"}),y.jsx("p",{className:"auth-subtitle",children:"Log in to your Ghorer Moshla account"}),y.jsxs("form",{onSubmit:E,className:"auth-form",children:[y.jsxs("div",{className:"form-group",children:[y.jsx("label",{children:"Email Address"}),y.jsx("input",{type:"email",required:!0,value:r,onChange:S=>e(S.target.value),placeholder:"Enter your email"})]}),y.jsxs("div",{className:"form-group",children:[y.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"0.5rem"},children:[y.jsx("label",{style:{marginBottom:0},children:"Password"}),y.jsx(Pe,{to:"/forgot-password",style:{fontSize:"0.8rem",color:"#e8a838",textDecoration:"none"},children:"Forgot?"})]}),y.jsx("input",{type:"password",required:!0,value:t,onChange:S=>i(S.target.value),placeholder:"Enter your password"})]}),y.jsx("button",{disabled:o,type:"submit",className:"btn btn-primary btn-block",children:o?"Logging in...":"Log In"})]}),y.jsx("div",{className:"auth-divider",children:y.jsx("span",{children:"OR"})}),y.jsxs("button",{onClick:T,className:"btn btn-outline btn-block btn-google",children:[y.jsx("img",{src:"/google-icon.svg",alt:""})," Continue with Google"]}),y.jsxs("p",{className:"auth-footer",children:["Don't have an account? ",y.jsx(Pe,{to:"/signup",children:"Sign Up"})]})]}),y.jsx("style",{children:`
        .auth-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }
        .auth-card {
          background: var(--bg-elevated);
          border: 1px solid var(--card-border);
          padding: 2.5rem;
          border-radius: 20px;
          width: 100%;
          max-width: 450px;
          text-align: center;
          animation: fadeIn 0.5s ease;
        }
        h2 {
          font-family: var(--font-heading);
          font-size: 2rem;
          color: var(--gold);
          margin-bottom: 0.5rem;
        }
        .auth-subtitle {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }
        .auth-form {
          text-align: left;
        }
        .form-group {
          margin-bottom: 1.25rem;
        }
        label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        input {
          width: 100%;
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--card-border);
          border-radius: 10px;
          color: var(--text-primary);
          font-family: var(--font-body);
          transition: all 0.3s ease;
        }
        input:focus {
          outline: none;
          border-color: var(--gold);
          background: rgba(255, 255, 255, 0.08);
        }
        .btn-block {
          width: 100%;
          justify-content: center;
          margin-top: 1rem;
        }
        .auth-divider {
          position: relative;
          text-align: center;
          margin: 1.5rem 0;
        }
        .auth-divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--card-border);
        }
        .auth-divider span {
          position: relative;
          background: var(--bg-elevated);
          padding: 0 1rem;
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 600;
        }
        .btn-google {
          gap: 0.75rem;
        }
        .btn-google img {
          width: 20px;
          height: 20px;
        }
        .auth-footer {
          margin-top: 2rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        .auth-footer a {
          color: var(--gold);
          font-weight: 600;
          text-decoration: none;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `})]})}function Ck(){const[r,e]=W.useState(""),[t,i]=W.useState(""),[o,l]=W.useState(""),[h,f]=W.useState(""),[p,v]=W.useState(!1),{signup:E,loginWithGoogle:T}=Ho(),{addToast:S}=cr(),P=ws();async function z(O){if(O.preventDefault(),o!==h)return S("Passwords do not match","error");try{v(!0),await E(t,o,r),S("Account created successfully!","success"),P("/")}catch(Z){S(Z.message,"error")}finally{v(!1)}}async function $(){try{await T(),S("Logged in successfully!","success"),P("/")}catch(O){S(O.message,"error")}}return y.jsxs("div",{className:"auth-page signup-page",children:[y.jsxs("div",{className:"auth-card",children:[y.jsx("h2",{children:"Create Account"}),y.jsx("p",{className:"auth-subtitle",children:"Join the Ghorer Moshla family"}),y.jsxs("form",{onSubmit:z,className:"auth-form",children:[y.jsxs("div",{className:"form-group",children:[y.jsx("label",{children:"Full Name"}),y.jsx("input",{type:"text",required:!0,value:r,onChange:O=>e(O.target.value),placeholder:"Enter your name"})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{children:"Email Address"}),y.jsx("input",{type:"email",required:!0,value:t,onChange:O=>i(O.target.value),placeholder:"Enter your email"})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{children:"Password"}),y.jsx("input",{type:"password",required:!0,value:o,onChange:O=>l(O.target.value),placeholder:"Create a password"})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{children:"Confirm Password"}),y.jsx("input",{type:"password",required:!0,value:h,onChange:O=>f(O.target.value),placeholder:"Repeat your password"})]}),y.jsx("button",{disabled:p,type:"submit",className:"btn btn-primary btn-block",children:p?"Creating Account...":"Sign Up"})]}),y.jsx("div",{className:"auth-divider",children:y.jsx("span",{children:"OR"})}),y.jsxs("button",{onClick:$,className:"btn btn-outline btn-block btn-google",children:[y.jsx("img",{src:"/google-icon.svg",alt:""})," Continue with Google"]}),y.jsxs("p",{className:"auth-footer",children:["Already have an account? ",y.jsx(Pe,{to:"/login",children:"Log In"})]})]}),y.jsx("style",{jsx:!0,children:`
        .auth-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }
        .auth-card {
          background: var(--bg-elevated);
          border: 1px solid var(--card-border);
          padding: 2.5rem;
          border-radius: 20px;
          width: 100%;
          max-width: 450px;
          text-align: center;
          animation: fadeIn 0.5s ease;
        }
        h2 {
          font-family: var(--font-heading);
          font-size: 2rem;
          color: var(--gold);
          margin-bottom: 0.5rem;
        }
        .auth-subtitle {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }
        .auth-form {
          text-align: left;
        }
        .form-group {
          margin-bottom: 1.25rem;
        }
        label {
          display: block;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }
        input {
          width: 100%;
          padding: 0.8rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--card-border);
          border-radius: 10px;
          color: var(--text-primary);
          font-family: var(--font-body);
          transition: all 0.3s ease;
        }
        input:focus {
          outline: none;
          border-color: var(--gold);
          background: rgba(255, 255, 255, 0.08);
        }
        .btn-block {
          width: 100%;
          justify-content: center;
          margin-top: 1rem;
        }
        .auth-divider {
          position: relative;
          text-align: center;
          margin: 1.5rem 0;
        }
        .auth-divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--card-border);
        }
        .auth-divider span {
          position: relative;
          background: var(--bg-elevated);
          padding: 0 1rem;
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 600;
        }
        .btn-google {
          gap: 0.75rem;
        }
        .btn-google img {
          width: 20px;
          height: 20px;
        }
        .auth-footer {
          margin-top: 2rem;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        .auth-footer a {
          color: var(--gold);
          font-weight: 600;
          text-decoration: none;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `})]})}function Ak(){const{currentUser:r}=Ho(),[e,t]=W.useState([]),[i,o]=W.useState(!0),[l,h]=W.useState(null);return W.useEffect(()=>{async function f(){if(r)try{h(null);const p=await wk(r.uid);t(p)}catch(p){console.error(p),h(p.message||"Failed to fetch orders")}finally{o(!1)}}f()},[r]),i?y.jsx("div",{className:"orders-page container",children:y.jsx("div",{className:"loading-state",children:"Loading your orders..."})}):l?y.jsx("div",{className:"orders-page container",children:y.jsxs("div",{className:"error-card",children:[y.jsxs("p",{children:["⚠️ ",l]}),y.jsx("p",{className:"error-hint",children:'If this is a "failed-precondition" error, you might need to create a Firestore Index. Check your browser console (F12) for a link.'}),y.jsx("button",{onClick:()=>window.location.reload(),className:"btn btn-outline",children:"Retry"})]})}):y.jsxs("div",{className:"orders-page container",children:[y.jsx("h1",{className:"page-title",children:"My Orders"}),e.length===0?y.jsxs("div",{className:"empty-orders",children:[y.jsx("p",{children:"You haven't placed any orders yet."}),y.jsx(Pe,{to:"/shop",className:"btn btn-primary",children:"Start Shopping"})]}):y.jsx("div",{className:"orders-list",children:e.map(f=>{var p;return y.jsxs("div",{className:"order-card",children:[y.jsxs("div",{className:"order-header",children:[y.jsxs("div",{className:"order-meta",children:[y.jsxs("span",{className:"order-id",children:["Order #",f.id.slice(-6).toUpperCase()]}),y.jsx("span",{className:"order-date",children:(p=f.createdAt)!=null&&p.toDate?f.createdAt.toDate().toLocaleDateString():"Recent"})]}),y.jsx("div",{className:`order-status status-${f.status||"pending"}`,children:f.status||"pending"})]}),y.jsx("div",{className:"order-items",children:f.items.map((v,E)=>y.jsxs("div",{className:"order-item",children:[y.jsx("img",{src:vs(v.image),alt:v.name,className:"item-thumb"}),y.jsxs("div",{className:"item-info",children:[y.jsx("span",{className:"item-name",children:v.name}),y.jsxs("span",{className:"item-details",children:[v.variant," x ",v.quantity]})]}),y.jsxs("span",{className:"item-price",children:["৳",v.price*v.quantity]})]},E))}),y.jsx("div",{className:"order-footer",children:y.jsxs("div",{className:"order-total",children:[y.jsx("span",{children:"Total Amount:"}),y.jsxs("span",{className:"total-value",children:["৳",f.pricing.total]})]})})]},f.id)})}),y.jsx("style",{jsx:!0,children:`
        .orders-page {
          padding: 2rem 1rem;
          max-width: 800px;
          margin: 0 auto;
        }
        .page-title {
          font-family: var(--font-heading);
          color: var(--gold);
          margin-bottom: 2rem;
          text-align: center;
        }
        .empty-orders {
          text-align: center;
          background: var(--bg-elevated);
          padding: 3rem;
          border-radius: 20px;
          border: 1px solid var(--card-border);
        }
        .empty-orders p {
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
        }
        .order-card {
          background: var(--bg-elevated);
          border: 1px solid var(--card-border);
          border-radius: 20px;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
          animation: fadeIn 0.4s ease;
        }
        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--card-border);
        }
        .order-id {
          display: block;
          font-weight: 700;
          color: var(--text-primary);
        }
        .order-date {
          display: block;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .order-status {
          text-transform: capitalize;
          padding: 0.4rem 1rem;
          border-radius: 100px;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .status-pending { background: rgba(232, 168, 56, 0.1); color: var(--gold); }
        .status-shipped { background: rgba(45, 122, 58, 0.1); color: var(--green-light); }
        .status-delivered { background: rgba(45, 122, 58, 0.1); color: var(--green-light); }
        .status-cancelled { background: rgba(212, 70, 56, 0.1); color: var(--chilli-light); }

        .order-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .item-thumb {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: 8px;
        }
        .item-info {
          flex: 1;
        }
        .item-name {
          display: block;
          font-weight: 600;
          font-size: 0.95rem;
        }
        .item-details {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .item-price {
          font-weight: 600;
        }

        .order-footer {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px dotted var(--card-border);
          display: flex;
          justify-content: flex-end;
        }
        .order-total {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .total-value {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--gold);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `})]})}function xk(){const{currentUser:r}=Ho(),{addToast:e}=cr(),[t,i]=W.useState([]),[o,l]=W.useState(!0);W.useEffect(()=>{async function f(){try{const p=await Ek();i(p)}catch(p){console.error(p)}finally{l(!1)}}f()},[]);async function h(f,p){try{await Tk(f,p),i(v=>v.map(E=>E.id===f?{...E,status:p}:E)),e(`Order marked as ${p}`,"success")}catch{e("Failed to update status","error")}}return!r||r.email!=="tasjidhasansafayet@gmail.com"?y.jsx("div",{className:"admin-page container",children:y.jsxs("div",{className:"error-card",children:[y.jsx("h2",{children:"Access Denied"}),y.jsx("p",{children:"This page is only accessible by the store administrator."})]})}):o?y.jsx("div",{className:"admin-page container",children:"Loading all orders..."}):y.jsxs("div",{className:"admin-page container",children:[y.jsx("h1",{className:"page-title",children:"Admin Dashboard: All Orders"}),y.jsx("div",{className:"admin-orders-table-wrap",children:y.jsxs("table",{className:"admin-orders-table",children:[y.jsx("thead",{children:y.jsxs("tr",{children:[y.jsx("th",{children:"Order ID"}),y.jsx("th",{children:"Customer"}),y.jsx("th",{children:"Contact"}),y.jsx("th",{children:"Items"}),y.jsx("th",{children:"Total"}),y.jsx("th",{children:"Status"}),y.jsx("th",{children:"Actions"})]})}),y.jsx("tbody",{children:t.map(f=>y.jsxs("tr",{children:[y.jsxs("td",{className:"order-id-cell",children:["#",f.id.slice(-6).toUpperCase()]}),y.jsx("td",{children:y.jsxs("div",{className:"customer-info",children:[y.jsx("strong",{children:f.customer.name}),y.jsx("p",{className:"email-meta",children:f.customer.email})]})}),y.jsxs("td",{children:[y.jsx("p",{children:f.customer.phone}),y.jsx("p",{className:"address-meta",children:f.customer.city})]}),y.jsxs("td",{children:[f.items.length," items"]}),y.jsxs("td",{className:"total-cell",children:["৳",f.pricing.total]}),y.jsx("td",{children:y.jsx("span",{className:`status-badge status-${f.status||"pending"}`,children:f.status||"pending"})}),y.jsx("td",{children:y.jsxs("select",{value:f.status||"pending",onChange:p=>h(f.id,p.target.value),className:"status-select",children:[y.jsx("option",{value:"pending",children:"Pending"}),y.jsx("option",{value:"shipped",children:"Shipped"}),y.jsx("option",{value:"delivered",children:"Delivered"}),y.jsx("option",{value:"cancelled",children:"Cancelled"})]})})]},f.id))})]})}),y.jsx("style",{jsx:!0,children:`
        .admin-page {
          padding: 2rem 1rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .page-title {
          font-family: var(--font-heading);
          color: var(--gold);
          margin-bottom: 2rem;
        }
        .admin-orders-table-wrap {
          background: var(--bg-elevated);
          border-radius: 20px;
          border: 1px solid var(--card-border);
          overflow-x: auto;
        }
        .admin-orders-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-orders-table th, 
        .admin-orders-table td {
          padding: 1.25rem 1rem;
          border-bottom: 1px solid var(--card-border);
        }
        .admin-orders-table th {
          background: rgba(255, 255, 255, 0.02);
          color: var(--text-muted);
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .order-id-cell {
          font-family: monospace;
          color: var(--gold);
          font-weight: 600;
        }
        .email-meta, .address-meta {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        .total-cell {
          font-weight: 600;
        }
        .status-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 100px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: capitalize;
        }
        .status-pending { background: rgba(232, 168, 56, 0.1); color: var(--gold); }
        .status-shipped { background: rgba(100, 100, 255, 0.1); color: #88aaff; }
        .status-delivered { background: rgba(45, 122, 58, 0.1); color: var(--green-light); }
        .status-cancelled { background: rgba(212, 70, 56, 0.1); color: var(--chilli-light); }

        .status-select {
          background: var(--bg);
          color: var(--text-primary);
          border: 1px solid var(--card-border);
          padding: 0.4rem;
          border-radius: 8px;
          font-size: 0.85rem;
          cursor: pointer;
        }
      `})]})}function Rk(){const{pathname:r}=jo();return W.useEffect(()=>{window.scrollTo(0,0)},[r]),null}function kk(){return y.jsx(xT,{children:y.jsx(uk,{children:y.jsx(OT,{children:y.jsx(jT,{children:y.jsxs(MT,{children:[y.jsx(Rk,{}),y.jsxs("div",{className:"app",children:[y.jsx(ck,{}),y.jsx("main",{className:"main-content",children:y.jsxs(_T,{children:[y.jsx(zn,{path:"/",element:y.jsx(pk,{})}),y.jsx(zn,{path:"/shop",element:y.jsx(mk,{})}),y.jsx(zn,{path:"/product/:id",element:y.jsx(gk,{})}),y.jsx(zn,{path:"/cart",element:y.jsx(yk,{})}),y.jsx(zn,{path:"/wishlist",element:y.jsx(vk,{})}),y.jsx(zn,{path:"/checkout",element:y.jsx(Ik,{})}),y.jsx(zn,{path:"/login",element:y.jsx(Sk,{})}),y.jsx(zn,{path:"/signup",element:y.jsx(Ck,{})}),y.jsx(zn,{path:"/orders",element:y.jsx(Ak,{})}),y.jsx(zn,{path:"/admin",element:y.jsx(xk,{})})]})}),y.jsx(hk,{}),y.jsx(dk,{})]})]})})})})})}AE.createRoot(document.getElementById("root")).render(y.jsx(gv.StrictMode,{children:y.jsx(kk,{})}));
