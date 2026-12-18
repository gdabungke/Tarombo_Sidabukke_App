import{g as zt}from"./vendor_gsap-Cv7Rbbxj.js";import{s as Ze,z as cl,t as ro,i as Ca,c as br,h as ul,a as pl}from"./vendor_d3-CvTkCK3k.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const i of e)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(e){const i={};return e.integrity&&(i.integrity=e.integrity),e.referrerPolicy&&(i.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?i.credentials="include":e.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(e){if(e.ep)return;e.ep=!0;const i=n(e);fetch(e.href,i)}})();function gl(o,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(o,a.key,a)}}function ml(o,t,n){return t&&gl(o.prototype,t),o}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Ee,$o,qe,Oa,za,vn,ls,Ya,xn,ds,Ea,da,cs,us=function(){return Ee||typeof window<"u"&&(Ee=window.gsap)&&Ee.registerPlugin&&Ee},ps=1,bn=[],Pt=[],xa=[],Gn=Date.now,hi=function(t,n){return n},fl=function(){var t=xn.core,n=t.bridge||{},a=t._scrollers,e=t._proxies;a.push.apply(a,Pt),e.push.apply(e,xa),Pt=a,xa=e,hi=function(r,s){return n[r](s)}},ja=function(t,n){return~xa.indexOf(t)&&xa[xa.indexOf(t)+1][n]},Hn=function(t){return!!~ds.indexOf(t)},Ce=function(t,n,a,e,i){return t.addEventListener(n,a,{passive:e!==!1,capture:!!i})},Pe=function(t,n,a,e){return t.removeEventListener(n,a,!!e)},so="scrollLeft",lo="scrollTop",bi=function(){return Ea&&Ea.isPressed||Pt.cache++},zo=function(t,n){var a=function e(i){if(i||i===0){ps&&qe.history.scrollRestoration!=="manual"&&(qe.history.scrollRestoration="manual");var r=Ea&&Ea.isPressed;i=e.v=Math.round(i)||(Ea&&Ea.iOS?1:0),t(i),e.cacheID=Pt.cache,r&&hi("ss",i)}else(n||Pt.cache!==e.cacheID||hi("ref"))&&(e.cacheID=Pt.cache,e.v=t());return e.v+e.offset};return a.offset=0,t&&a},ze={s:so,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:zo(function(o){return arguments.length?qe.scrollTo(o,be.sc()):qe.pageXOffset||Oa[so]||za[so]||vn[so]||0})},be={s:lo,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:ze,sc:zo(function(o){return arguments.length?qe.scrollTo(ze.sc(),o):qe.pageYOffset||Oa[lo]||za[lo]||vn[lo]||0})},He=function(t,n){return(n&&n._ctx&&n._ctx.selector||Ee.utils.toArray)(t)[0]||(typeof t=="string"&&Ee.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},hl=function(t,n){for(var a=n.length;a--;)if(n[a]===t||n[a].contains(t))return!0;return!1},Ua=function(t,n){var a=n.s,e=n.sc;Hn(t)&&(t=Oa.scrollingElement||za);var i=Pt.indexOf(t),r=e===be.sc?1:2;!~i&&(i=Pt.push(t)-1),Pt[i+r]||Ce(t,"scroll",bi);var s=Pt[i+r],l=s||(Pt[i+r]=zo(ja(t,a),!0)||(Hn(t)?e:zo(function(u){return arguments.length?t[a]=u:t[a]})));return l.target=t,s||(l.smooth=Ee.getProperty(t,"scrollBehavior")==="smooth"),l},yi=function(t,n,a){var e=t,i=t,r=Gn(),s=r,l=n||50,u=Math.max(500,l*3),p=function(f,y){var w=Gn();y||w-r>l?(i=e,e=f,s=r,r=w):a?e+=f:e=i+(f-i)/(w-s)*(r-s)},g=function(){i=e=a?0:e,s=r=0},d=function(f){var y=s,w=i,A=Gn();return(f||f===0)&&f!==e&&p(f),r===s||A-s>u?0:(e+(a?w:-w))/((a?A:r)-y)*1e3};return{update:p,reset:g,getVelocity:d}},In=function(t,n){return n&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},yr=function(t){var n=Math.max.apply(Math,t),a=Math.min.apply(Math,t);return Math.abs(n)>=Math.abs(a)?n:a},gs=function(){xn=Ee.core.globals().ScrollTrigger,xn&&xn.core&&fl()},ms=function(t){return Ee=t||us(),!$o&&Ee&&typeof document<"u"&&document.body&&(qe=window,Oa=document,za=Oa.documentElement,vn=Oa.body,ds=[qe,Oa,za,vn],Ee.utils.clamp,cs=Ee.core.context||function(){},Ya="onpointerenter"in vn?"pointer":"mouse",ls=ue.isTouch=qe.matchMedia&&qe.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in qe||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,da=ue.eventTypes=("ontouchstart"in za?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in za?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ps=0},500),$o=1),xn||gs(),$o};ze.op=be;Pt.cache=0;var ue=function(){function o(n){this.init(n)}var t=o.prototype;return t.init=function(a){$o||ms(Ee)||console.warn("Please gsap.registerPlugin(Observer)"),xn||gs();var e=a.tolerance,i=a.dragMinimum,r=a.type,s=a.target,l=a.lineHeight,u=a.debounce,p=a.preventDefault,g=a.onStop,d=a.onStopDelay,c=a.ignore,f=a.wheelSpeed,y=a.event,w=a.onDragStart,A=a.onDragEnd,h=a.onDrag,L=a.onPress,T=a.onRelease,C=a.onRight,k=a.onLeft,x=a.onUp,v=a.onDown,_=a.onChangeX,B=a.onChangeY,H=a.onChange,N=a.onToggleX,Y=a.onToggleY,W=a.onHover,U=a.onHoverEnd,Q=a.onMove,Z=a.ignoreCheck,dt=a.isNormalizer,R=a.onGestureStart,b=a.onGestureEnd,tt=a.onWheel,Wt=a.onEnable,wt=a.onDisable,O=a.onClick,F=a.scrollSpeed,K=a.capture,it=a.allowClicks,M=a.lockAxis,at=a.onLockAxis;this.target=s=He(s)||za,this.vars=a,c&&(c=Ee.utils.toArray(c)),e=e||1e-9,i=i||0,f=f||1,F=F||1,r=r||"wheel,touch,pointer",u=u!==!1,l||(l=parseFloat(qe.getComputedStyle(vn).lineHeight)||22);var X,ot,mt,V,ft,xt,Ot,I=this,rt=0,re=0,Rt=a.passive||!p&&a.passive!==!1,It=Ua(s,ze),Qt=Ua(s,be),pe=It(),E=Qt(),j=~r.indexOf("touch")&&!~r.indexOf("pointer")&&da[0]==="pointerdown",st=Hn(s),nt=s.ownerDocument||Oa,kt=[0,0,0],Ht=[0,0,0],jt=0,Vt=function(){return jt=Gn()},At=function(gt,Nt){return(I.event=gt)&&c&&hl(gt.target,c)||Nt&&j&&gt.pointerType!=="touch"||Z&&Z(gt,Nt)},oa=function(){I._vx.reset(),I._vy.reset(),ot.pause(),g&&g(I)},ee=function(){var gt=I.deltaX=yr(kt),Nt=I.deltaY=yr(Ht),J=Math.abs(gt)>=e,ht=Math.abs(Nt)>=e;H&&(J||ht)&&H(I,gt,Nt,kt,Ht),J&&(C&&I.deltaX>0&&C(I),k&&I.deltaX<0&&k(I),_&&_(I),N&&I.deltaX<0!=rt<0&&N(I),rt=I.deltaX,kt[0]=kt[1]=kt[2]=0),ht&&(v&&I.deltaY>0&&v(I),x&&I.deltaY<0&&x(I),B&&B(I),Y&&I.deltaY<0!=re<0&&Y(I),re=I.deltaY,Ht[0]=Ht[1]=Ht[2]=0),(V||mt)&&(Q&&Q(I),mt&&(w&&mt===1&&w(I),h&&h(I),mt=0),V=!1),xt&&!(xt=!1)&&at&&at(I),ft&&(tt(I),ft=!1),X=0},Je=function(gt,Nt,J){kt[J]+=gt,Ht[J]+=Nt,I._vx.update(gt),I._vy.update(Nt),u?X||(X=requestAnimationFrame(ee)):ee()},pa=function(gt,Nt){M&&!Ot&&(I.axis=Ot=Math.abs(gt)>Math.abs(Nt)?"x":"y",xt=!0),Ot!=="y"&&(kt[2]+=gt,I._vx.update(gt,!0)),Ot!=="x"&&(Ht[2]+=Nt,I._vy.update(Nt,!0)),u?X||(X=requestAnimationFrame(ee)):ee()},Ae=function(gt){if(!At(gt,1)){gt=In(gt,p);var Nt=gt.clientX,J=gt.clientY,ht=Nt-I.x,pt=J-I.y,St=I.isDragging;I.x=Nt,I.y=J,(St||(ht||pt)&&(Math.abs(I.startX-Nt)>=i||Math.abs(I.startY-J)>=i))&&(mt||(mt=St?2:1),St||(I.isDragging=!0),pa(ht,pt))}},ke=I.onPress=function(vt){At(vt,1)||vt&&vt.button||(I.axis=Ot=null,ot.pause(),I.isPressed=!0,vt=In(vt),rt=re=0,I.startX=I.x=vt.clientX,I.startY=I.y=vt.clientY,I._vx.reset(),I._vy.reset(),Ce(dt?s:nt,da[1],Ae,Rt,!0),I.deltaX=I.deltaY=0,L&&L(I))},yt=I.onRelease=function(vt){if(!At(vt,1)){Pe(dt?s:nt,da[1],Ae,!0);var gt=!isNaN(I.y-I.startY),Nt=I.isDragging,J=Nt&&(Math.abs(I.x-I.startX)>3||Math.abs(I.y-I.startY)>3),ht=In(vt);!J&&gt&&(I._vx.reset(),I._vy.reset(),p&&it&&Ee.delayedCall(.08,function(){if(Gn()-jt>300&&!vt.defaultPrevented){if(vt.target.click)vt.target.click();else if(nt.createEvent){var pt=nt.createEvent("MouseEvents");pt.initMouseEvent("click",!0,!0,qe,1,ht.screenX,ht.screenY,ht.clientX,ht.clientY,!1,!1,!1,!1,0,null),vt.target.dispatchEvent(pt)}}})),I.isDragging=I.isGesturing=I.isPressed=!1,g&&Nt&&!dt&&ot.restart(!0),mt&&ee(),A&&Nt&&A(I),T&&T(I,J)}},ga=function(gt){return gt.touches&&gt.touches.length>1&&(I.isGesturing=!0)&&R(gt,I.isDragging)},_e=function(){return(I.isGesturing=!1)||b(I)},je=function(gt){if(!At(gt)){var Nt=It(),J=Qt();Je((Nt-pe)*F,(J-E)*F,1),pe=Nt,E=J,g&&ot.restart(!0)}},ye=function(gt){if(!At(gt)){gt=In(gt,p),tt&&(ft=!0);var Nt=(gt.deltaMode===1?l:gt.deltaMode===2?qe.innerHeight:1)*f;Je(gt.deltaX*Nt,gt.deltaY*Nt,0),g&&!dt&&ot.restart(!0)}},oe=function(gt){if(!At(gt)){var Nt=gt.clientX,J=gt.clientY,ht=Nt-I.x,pt=J-I.y;I.x=Nt,I.y=J,V=!0,g&&ot.restart(!0),(ht||pt)&&pa(ht,pt)}},ma=function(gt){I.event=gt,W(I)},Ue=function(gt){I.event=gt,U(I)},Te=function(gt){return At(gt)||In(gt,p)&&O(I)};ot=I._dc=Ee.delayedCall(d||.25,oa).pause(),I.deltaX=I.deltaY=0,I._vx=yi(0,50,!0),I._vy=yi(0,50,!0),I.scrollX=It,I.scrollY=Qt,I.isDragging=I.isGesturing=I.isPressed=!1,cs(this),I.enable=function(vt){return I.isEnabled||(Ce(st?nt:s,"scroll",bi),r.indexOf("scroll")>=0&&Ce(st?nt:s,"scroll",je,Rt,K),r.indexOf("wheel")>=0&&Ce(s,"wheel",ye,Rt,K),(r.indexOf("touch")>=0&&ls||r.indexOf("pointer")>=0)&&(Ce(s,da[0],ke,Rt,K),Ce(nt,da[2],yt),Ce(nt,da[3],yt),it&&Ce(s,"click",Vt,!0,!0),O&&Ce(s,"click",Te),R&&Ce(nt,"gesturestart",ga),b&&Ce(nt,"gestureend",_e),W&&Ce(s,Ya+"enter",ma),U&&Ce(s,Ya+"leave",Ue),Q&&Ce(s,Ya+"move",oe)),I.isEnabled=!0,I.isDragging=I.isGesturing=I.isPressed=V=mt=!1,I._vx.reset(),I._vy.reset(),pe=It(),E=Qt(),vt&&vt.type&&ke(vt),Wt&&Wt(I)),I},I.disable=function(){I.isEnabled&&(bn.filter(function(vt){return vt!==I&&Hn(vt.target)}).length||Pe(st?nt:s,"scroll",bi),I.isPressed&&(I._vx.reset(),I._vy.reset(),Pe(dt?s:nt,da[1],Ae,!0)),Pe(st?nt:s,"scroll",je,K),Pe(s,"wheel",ye,K),Pe(s,da[0],ke,K),Pe(nt,da[2],yt),Pe(nt,da[3],yt),Pe(s,"click",Vt,!0),Pe(s,"click",Te),Pe(nt,"gesturestart",ga),Pe(nt,"gestureend",_e),Pe(s,Ya+"enter",ma),Pe(s,Ya+"leave",Ue),Pe(s,Ya+"move",oe),I.isEnabled=I.isPressed=I.isDragging=!1,wt&&wt(I))},I.kill=I.revert=function(){I.disable();var vt=bn.indexOf(I);vt>=0&&bn.splice(vt,1),Ea===I&&(Ea=0)},bn.push(I),dt&&Hn(s)&&(Ea=I),I.enable(y)},ml(o,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),o}();ue.version="3.15.1";ue.create=function(o){return new ue(o)};ue.register=ms;ue.getAll=function(){return bn.slice()};ue.getById=function(o){return bn.filter(function(t){return t.vars.id===o})[0]};us()&&Ee.registerPlugin(ue);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var lt,gn,_t,Yt,We,Kt,Oi,jo,Qn,qn,Pn,co,Le,Wo,vi,Re,vr,xr,mn,fs,ti,hs,Me,xi,bs,ys,Ma,ki,zi,kn,ji,Ga,wi,ei,uo=1,Ie=Date.now,ai=Ie(),na=0,Nn=0,kr=function(t,n,a){var e=Ye(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return a["_"+n+"Clamp"]=e,e?t.substr(6,t.length-7):t},wr=function(t,n){return n&&(!Ye(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},bl=function o(){return Nn&&requestAnimationFrame(o)},Sr=function(){return Wo=1},Er=function(){return Wo=0},ha=function(t){return t},Cn=function(t){return Math.round(t*1e5)/1e5||0},vs=function(){return typeof window<"u"},xs=function(){return lt||vs()&&(lt=window.gsap)&&lt.registerPlugin&&lt},nn=function(t){return!!~Oi.indexOf(t)},ks=function(t){return(t==="Height"?ji:_t["inner"+t])||We["client"+t]||Kt["client"+t]},ws=function(t){return ja(t,"getBoundingClientRect")||(nn(t)?function(){return Mo.width=_t.innerWidth,Mo.height=ji,Mo}:function(){return wa(t)})},yl=function(t,n,a){var e=a.d,i=a.d2,r=a.a;return(r=ja(t,"getBoundingClientRect"))?function(){return r()[e]}:function(){return(n?ks(i):t["client"+i])||0}},vl=function(t,n){return!n||~xa.indexOf(t)?ws(t):function(){return Mo}},ya=function(t,n){var a=n.s,e=n.d2,i=n.d,r=n.a;return Math.max(0,(a="scroll"+e)&&(r=ja(t,a))?r()-ws(t)()[i]:nn(t)?(We[a]||Kt[a])-ks(e):t[a]-t["offset"+e])},po=function(t,n){for(var a=0;a<mn.length;a+=3)(!n||~n.indexOf(mn[a+1]))&&t(mn[a],mn[a+1],mn[a+2])},Ye=function(t){return typeof t=="string"},Be=function(t){return typeof t=="function"},Mn=function(t){return typeof t=="number"},Wa=function(t){return typeof t=="object"},Bn=function(t,n,a){return t&&t.progress(n?0:1)&&a&&t.pause()},ln=function(t,n,a){if(t.enabled){var e=t._ctx?t._ctx.add(function(){return n(t,a)}):n(t,a);e&&e.totalTime&&(t.callbackAnimation=e)}},dn=Math.abs,Ss="left",Es="top",Gi="right",Hi="bottom",Za="width",Qa="height",Un="Right",Fn="Left",Kn="Top",Vn="Bottom",me="padding",Qe="margin",Tn="Width",qi="Height",he="px",ta=function(t){return _t.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},xl=function(t){var n=ta(t).position;t.style.position=n==="absolute"||n==="fixed"?n:"relative"},Ar=function(t,n){for(var a in n)a in t||(t[a]=n[a]);return t},wa=function(t,n){var a=n&&ta(t)[vi]!=="matrix(1, 0, 0, 1, 0, 0)"&&lt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),e=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return a&&a.progress(0).kill(),e},Go=function(t,n){var a=n.d2;return t["offset"+a]||t["client"+a]||0},As=function(t){var n=[],a=t.labels,e=t.duration(),i;for(i in a)n.push(a[i]/e);return n},kl=function(t){return function(n){return lt.utils.snap(As(t),n)}},Ui=function(t){var n=lt.utils.snap(t),a=Array.isArray(t)&&t.slice(0).sort(function(e,i){return e-i});return a?function(e,i,r){r===void 0&&(r=.001);var s;if(!i)return n(e);if(i>0){for(e-=r,s=0;s<a.length;s++)if(a[s]>=e)return a[s];return a[s-1]}else for(s=a.length,e+=r;s--;)if(a[s]<=e)return a[s];return a[0]}:function(e,i,r){r===void 0&&(r=.001);var s=n(e);return!i||Math.abs(s-e)<r||s-e<0==i<0?s:n(i<0?e-t:e+t)}},wl=function(t){return function(n,a){return Ui(As(t))(n,a.direction)}},go=function(t,n,a,e){return a.split(",").forEach(function(i){return t(n,i,e)})},xe=function(t,n,a,e,i){return t.addEventListener(n,a,{passive:!e,capture:!!i})},ve=function(t,n,a,e){return t.removeEventListener(n,a,!!e)},mo=function(t,n,a){a=a&&a.wheelHandler,a&&(t(n,"wheel",a),t(n,"touchmove",a))},Tr={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},fo={toggleActions:"play",anticipatePin:0},Ho={top:0,left:0,center:.5,bottom:1,right:1},_o=function(t,n){if(Ye(t)){var a=t.indexOf("="),e=~a?+(t.charAt(a-1)+1)*parseFloat(t.substr(a+1)):0;~a&&(t.indexOf("%")>a&&(e*=n/100),t=t.substr(0,a-1)),t=e+(t in Ho?Ho[t]*n:~t.indexOf("%")?parseFloat(t)*n/100:parseFloat(t)||0)}return t},ho=function(t,n,a,e,i,r,s,l){var u=i.startColor,p=i.endColor,g=i.fontSize,d=i.indent,c=i.fontWeight,f=Yt.createElement("div"),y=nn(a)||ja(a,"pinType")==="fixed",w=t.indexOf("scroller")!==-1,A=y?Kt:a.tagName==="IFRAME"?a.contentDocument.body:a,h=t.indexOf("start")!==-1,L=h?u:p,T="border-color:"+L+";font-size:"+g+";color:"+L+";font-weight:"+c+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return T+="position:"+((w||l)&&y?"fixed;":"absolute;"),(w||l||!y)&&(T+=(e===be?Gi:Hi)+":"+(r+parseFloat(d))+"px;"),s&&(T+="box-sizing:border-box;text-align:left;width:"+s.offsetWidth+"px;"),f._isStart=h,f.setAttribute("class","gsap-marker-"+t+(n?" marker-"+n:"")),f.style.cssText=T,f.innerText=n||n===0?t+"-"+n:t,A.children[0]?A.insertBefore(f,A.children[0]):A.appendChild(f),f._offset=f["offset"+e.op.d2],Po(f,0,e,h),f},Po=function(t,n,a,e){var i={display:"block"},r=a[e?"os2":"p2"],s=a[e?"p2":"os2"];t._isFlipped=e,i[a.a+"Percent"]=e?-100:0,i[a.a]=e?"1px":0,i["border"+r+Tn]=1,i["border"+s+Tn]=0,i[a.p]=n+"px",lt.set(t,i)},$t=[],Si={},to,Lr=function(){return Ie()-na>34&&(to||(to=requestAnimationFrame(Ba)))},cn=function(){(!Me||!Me.isPressed||Me.startX>Kt.clientWidth)&&(Pt.cache++,Me?to||(to=requestAnimationFrame(Ba)):Ba(),na||rn("scrollStart"),na=Ie())},ni=function(){ys=_t.innerWidth,bs=_t.innerHeight},Rn=function(t){Pt.cache++,(t===!0||!Le&&!hs&&!Yt.fullscreenElement&&!Yt.webkitFullscreenElement&&(!xi||ys!==_t.innerWidth||Math.abs(_t.innerHeight-bs)>_t.innerHeight*.25))&&jo.restart(!0)},on={},Sl=[],Ts=function o(){return ve(Mt,"scrollEnd",o)||Ja(!0)},rn=function(t){return on[t]&&on[t].map(function(n){return n()})||Sl},Ve=[],Ls=function(t){for(var n=0;n<Ve.length;n+=5)(!t||Ve[n+4]&&Ve[n+4].query===t)&&(Ve[n].style.cssText=Ve[n+1],Ve[n].getBBox&&Ve[n].setAttribute("transform",Ve[n+2]||""),Ve[n+3].uncache=1)},Is=function(){Pt.cache++,Pt.forEach(function(t){return Be(t)&&(t.rec=t())})},Fi=function(t,n){var a;for(Re=0;Re<$t.length;Re++)a=$t[Re],a&&(!n||a._ctx===n)&&(t?a.kill(1):a.revert(!0,!0));Ga=!0,n&&Ls(n),n||rn("revert")},Bs=function(t,n){Pt.cache++,(n||!De)&&Pt.forEach(function(a){return Be(a)&&a.cacheID++&&(a.rec=0)}),Ye(t)&&(zi=t,_t.history.scrollRestoration!==t&&(_t.history.scrollRestoration=t))},De,tn=0,Ir,El=function(){if(Ir!==tn){var t=Ir=tn;requestAnimationFrame(function(){return t===tn&&Ja(!0)})}},$s=function(){Kt.appendChild(kn),ji=!Me&&kn.offsetHeight||_t.innerHeight,Kt.removeChild(kn)},Br=function(t){return Qn(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(n){return n.style.display=t?"none":"block"})},Ja=function(t,n){if(We=Yt.documentElement,Kt=Yt.body,Oi=[_t,Yt,We,Kt],na&&!t&&!Ga){xe(Mt,"scrollEnd",Ts);return}$s(),De=Mt.isRefreshing=!0,Ga||Is();var a=rn("refreshInit");fs&&Mt.sort(),n||Fi(),Pt.forEach(function(e){Be(e)&&(e.smooth&&(e.target.style.scrollBehavior="auto"),e(0))}),$t.slice(0).forEach(function(e){return e.refresh()}),Ga=!1,$t.forEach(function(e){if(e._subPinOffset&&e.pin){var i=e.vars.horizontal?"offsetWidth":"offsetHeight",r=e.pin[i];e.revert(!0,1),e.adjustPinSpacing(e.pin[i]-r),e.refresh()}}),wi=1,Br(!0),$t.forEach(function(e){var i=ya(e.scroller,e._dir),r=e.vars.end==="max"||e._endClamp&&e.end>i,s=e._startClamp&&e.start>=i;(r||s)&&e.setPositions(s?i-1:e.start,r?Math.max(s?i:e.start+1,i):e.end,!0)}),Br(!1),wi=0,a.forEach(function(e){return e&&e.render&&e.render(-1)}),Pt.forEach(function(e){Be(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior="smooth"}),e.rec&&e(e.rec))}),Bs(zi,1),jo.pause(),tn++,De=2,Ba(2),$t.forEach(function(e){return Be(e.vars.onRefresh)&&e.vars.onRefresh(e)}),De=Mt.isRefreshing=!1,rn("refresh")},Ei=0,No=1,Yn,Ba=function(t){if(t===2||!De&&!Ga){Mt.isUpdating=!0,Yn&&Yn.update(0);var n=$t.length,a=Ie(),e=a-ai>=50,i=n&&$t[0].scroll();if(No=Ei>i?-1:1,De||(Ei=i),e&&(na&&!Wo&&a-na>200&&(na=0,rn("scrollEnd")),Pn=ai,ai=a),No<0){for(Re=n;Re-- >0;)$t[Re]&&$t[Re].update(0,e);No=1}else for(Re=0;Re<n;Re++)$t[Re]&&$t[Re].update(0,e);Mt.isUpdating=!1}to=0},Ai=[Ss,Es,Hi,Gi,Qe+Vn,Qe+Un,Qe+Kn,Qe+Fn,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Co=Ai.concat([Za,Qa,"boxSizing","max"+Tn,"max"+qi,"position",Qe,me,me+Kn,me+Un,me+Vn,me+Fn]),Al=function(t,n,a){wn(a);var e=t._gsap;if(e.spacerIsNative)wn(e.spacerState);else if(t._gsap.swappedIn){var i=n.parentNode;i&&(i.insertBefore(t,n),i.removeChild(n))}t._gsap.swappedIn=!1},oi=function(t,n,a,e){if(!t._gsap.swappedIn){for(var i=Ai.length,r=n.style,s=t.style,l;i--;)l=Ai[i],r[l]=a[l];r.position=a.position==="absolute"?"absolute":"relative",a.display==="inline"&&(r.display="inline-block"),s[Hi]=s[Gi]="auto",r.flexBasis=a.flexBasis||"auto",r.overflow="visible",r.boxSizing="border-box",r[Za]=Go(t,ze)+he,r[Qa]=Go(t,be)+he,r[me]=s[Qe]=s[Es]=s[Ss]="0",wn(e),s[Za]=s["max"+Tn]=a[Za],s[Qa]=s["max"+qi]=a[Qa],s[me]=a[me],t.parentNode!==n&&(t.parentNode.insertBefore(n,t),n.appendChild(t)),t._gsap.swappedIn=!0}},Tl=/([A-Z])/g,wn=function(t){if(t){var n=t.t.style,a=t.length,e=0,i,r;for((t.t._gsap||lt.core.getCache(t.t)).uncache=1;e<a;e+=2)r=t[e+1],i=t[e],r?n[i]=r:n[i]&&n.removeProperty(i.replace(Tl,"-$1").toLowerCase())}},bo=function(t){for(var n=Co.length,a=t.style,e=[],i=0;i<n;i++)e.push(Co[i],a[Co[i]]);return e.t=t,e},Ll=function(t,n,a){for(var e=[],i=t.length,r=a?8:0,s;r<i;r+=2)s=t[r],e.push(s,s in n?n[s]:t[r+1]);return e.t=t.t,e},Mo={left:0,top:0},$r=function(t,n,a,e,i,r,s,l,u,p,g,d,c,f){Be(t)&&(t=t(l)),Ye(t)&&t.substr(0,3)==="max"&&(t=d+(t.charAt(4)==="="?_o("0"+t.substr(3),a):0));var y=c?c.time():0,w,A,h;if(c&&c.seek(0),isNaN(t)||(t=+t),Mn(t))c&&(t=lt.utils.mapRange(c.scrollTrigger.start,c.scrollTrigger.end,0,d,t)),s&&Po(s,a,e,!0);else{Be(n)&&(n=n(l));var L=(t||"0").split(" "),T,C,k,x;h=He(n,l)||Kt,T=wa(h)||{},(!T||!T.left&&!T.top)&&ta(h).display==="none"&&(x=h.style.display,h.style.display="block",T=wa(h),x?h.style.display=x:h.style.removeProperty("display")),C=_o(L[0],T[e.d]),k=_o(L[1]||"0",a),t=T[e.p]-u[e.p]-p+C+i-k,s&&Po(s,k,e,a-k<20||s._isStart&&k>20),a-=a-k}if(f&&(l[f]=t||-.001,t<0&&(t=0)),r){var v=t+a,_=r._isStart;w="scroll"+e.d2,Po(r,v,e,_&&v>20||!_&&(g?Math.max(Kt[w],We[w]):r.parentNode[w])<=v+1),g&&(u=wa(s),g&&(r.style[e.op.p]=u[e.op.p]-e.op.m-r._offset+he))}return c&&h&&(w=wa(h),c.seek(d),A=wa(h),c._caScrollDist=w[e.p]-A[e.p],t=t/c._caScrollDist*d),c&&c.seek(y),c?t:Math.round(t)},Il=/(webkit|moz|length|cssText|inset)/i,_r=function(t,n,a,e){if(t.parentNode!==n){var i=t.style,r,s;if(n===Kt){t._stOrig=i.cssText,s=ta(t);for(r in s)!+r&&!Il.test(r)&&s[r]&&typeof i[r]=="string"&&r!=="0"&&(i[r]=s[r]);i.top=a,i.left=e}else i.cssText=t._stOrig;lt.core.getCache(t).uncache=1,n.appendChild(t)}},_s=function(t,n,a){var e=n,i=e;return function(r){var s=Math.round(t());return s!==e&&s!==i&&Math.abs(s-e)>3&&Math.abs(s-i)>3&&(r=s,a&&a()),i=e,e=Math.round(r),e}},yo=function(t,n,a){var e={};e[n.p]="+="+a,lt.set(t,e)},Pr=function(t,n){var a=Ua(t,n),e="_scroll"+n.p2,i=function r(s,l,u,p,g){var d=r.tween,c=l.onComplete,f={};u=u||a();var y=_s(a,u,function(){d.kill(),r.tween=0});return g=p&&g||0,p=p||s-u,d&&d.kill(),l[e]=s,l.inherit=!1,l.modifiers=f,f[e]=function(){return y(u+p*d.ratio+g*d.ratio*d.ratio)},l.onUpdate=function(){Pt.cache++,r.tween&&Ba()},l.onComplete=function(){r.tween=0,c&&c.call(d)},d=r.tween=lt.to(t,l),d};return t[e]=a,a.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},xe(t,"wheel",a.wheelHandler),Mt.isTouch&&xe(t,"touchmove",a.wheelHandler),i},Mt=function(){function o(n,a){gn||o.register(lt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ki(this),this.init(n,a)}var t=o.prototype;return t.init=function(a,e){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Nn){this.update=this.refresh=this.kill=ha;return}a=Ar(Ye(a)||Mn(a)||a.nodeType?{trigger:a}:a,fo);var i=a,r=i.onUpdate,s=i.toggleClass,l=i.id,u=i.onToggle,p=i.onRefresh,g=i.scrub,d=i.trigger,c=i.pin,f=i.pinSpacing,y=i.invalidateOnRefresh,w=i.anticipatePin,A=i.onScrubComplete,h=i.onSnapComplete,L=i.once,T=i.snap,C=i.pinReparent,k=i.pinSpacer,x=i.containerAnimation,v=i.fastScrollEnd,_=i.preventOverlaps,B=a.horizontal||a.containerAnimation&&a.horizontal!==!1?ze:be,H=!g&&g!==0,N=He(a.scroller||_t),Y=lt.core.getCache(N),W=nn(N),U=("pinType"in a?a.pinType:ja(N,"pinType")||W&&"fixed")==="fixed",Q=[a.onEnter,a.onLeave,a.onEnterBack,a.onLeaveBack],Z=H&&a.toggleActions.split(" "),dt="markers"in a?a.markers:fo.markers,R=W?0:parseFloat(ta(N)["border"+B.p2+Tn])||0,b=this,tt=a.onRefreshInit&&function(){return a.onRefreshInit(b)},Wt=yl(N,W,B),wt=vl(N,W),O=0,F=0,K=0,it=Ua(N,B),M,at,X,ot,mt,V,ft,xt,Ot,I,rt,re,Rt,It,Qt,pe,E,j,st,nt,kt,Ht,jt,Vt,At,oa,ee,Je,pa,Ae,ke,yt,ga,_e,je,ye,oe,ma,Ue;if(b._startClamp=b._endClamp=!1,b._dir=B,w*=45,b.scroller=N,b.scroll=x?x.time.bind(x):it,ot=it(),Ga&&it.rec==null&&(it.rec=ot),b.vars=a,e=e||a.animation,"refreshPriority"in a&&(fs=1,a.refreshPriority===-9999&&(Yn=b)),Y.tweenScroll=Y.tweenScroll||{top:Pr(N,be),left:Pr(N,ze)},b.tweenTo=M=Y.tweenScroll[B.p],b.scrubDuration=function(J){ga=Mn(J)&&J,ga?yt?yt.duration(J):yt=lt.to(e,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:ga,paused:!0,onComplete:function(){return A&&A(b)}}):(yt&&yt.progress(1).kill(),yt=0)},e&&(e.vars.lazy=!1,e._initted&&!b.isReverted||e.vars.immediateRender!==!1&&a.immediateRender!==!1&&e.duration()&&e.render(0,!0,!0),b.animation=e.pause(),e.scrollTrigger=b,b.scrubDuration(g),Ae=0,l||(l=e.vars.id)),T&&((!Wa(T)||T.push)&&(T={snapTo:T}),"scrollBehavior"in Kt.style&&lt.set(W?[Kt,We]:N,{scrollBehavior:"auto"}),Pt.forEach(function(J){return Be(J)&&J.target===(W?Yt.scrollingElement||We:N)&&(J.smooth=!1)}),X=Be(T.snapTo)?T.snapTo:T.snapTo==="labels"?kl(e):T.snapTo==="labelsDirectional"?wl(e):T.directional!==!1?function(J,ht){return Ui(T.snapTo)(J,Ie()-F<500?0:ht.direction)}:lt.utils.snap(T.snapTo),_e=T.duration||{min:.1,max:2},_e=Wa(_e)?qn(_e.min,_e.max):qn(_e,_e),je=lt.delayedCall(T.delay||ga/2||.1,function(){var J=it(),ht=Ie()-F<500,pt=M.tween;if((ht||Math.abs(b.getVelocity())<10)&&!pt&&!Wo&&O!==J){var St=(J-V)/It,ge=e&&!H?e.totalProgress():St,Bt=ht?0:(ge-ke)/(Ie()-Pn)*1e3||0,Xt=lt.utils.clamp(-St,1-St,dn(Bt/2)*Bt/.185),fe=St+(T.inertia===!1?0:Xt),Ft,Gt,Tt=T,de=Tt.onStart,te=Tt.onInterrupt,we=Tt.onComplete;if(Ft=X(fe,b),Mn(Ft)||(Ft=fe),Gt=Math.max(0,Math.round(V+Ft*It)),J<=ft&&J>=V&&Gt!==J){if(pt&&!pt._initted&&pt.data<=dn(Gt-J))return;T.inertia===!1&&(Xt=Ft-St),M(Gt,{duration:_e(dn(Math.max(dn(fe-ge),dn(Ft-ge))*.185/Bt/.05||0)),ease:T.ease||"power3",data:dn(Gt-J),onInterrupt:function(){return je.restart(!0)&&te&&ln(b,te)},onComplete:function(){b.update(),O=it(),e&&!H&&(yt?yt.resetTo("totalProgress",Ft,e._tTime/e._tDur):e.progress(Ft)),Ae=ke=e&&!H?e.totalProgress():b.progress,h&&h(b),we&&ln(b,we)}},J,Xt*It,Gt-J-Xt*It),de&&ln(b,de,M.tween)}}else b.isActive&&O!==J&&je.restart(!0)}).pause()),l&&(Si[l]=b),d=b.trigger=He(d||c!==!0&&c),Ue=d&&d._gsap&&d._gsap.stRevert,Ue&&(Ue=Ue(b)),c=c===!0?d:He(c),Ye(s)&&(s={targets:d,className:s}),c&&(f===!1||f===Qe||(f=!f&&c.parentNode&&c.parentNode.style&&ta(c.parentNode).display==="flex"?!1:me),b.pin=c,at=lt.core.getCache(c),at.spacer?Qt=at.pinState:(k&&(k=He(k),k&&!k.nodeType&&(k=k.current||k.nativeElement),at.spacerIsNative=!!k,k&&(at.spacerState=bo(k))),at.spacer=j=k||Yt.createElement("div"),j.classList.add("pin-spacer"),l&&j.classList.add("pin-spacer-"+l),at.pinState=Qt=bo(c)),a.force3D!==!1&&lt.set(c,{force3D:!0}),b.spacer=j=at.spacer,pa=ta(c),Vt=pa[f+B.os2],nt=lt.getProperty(c),kt=lt.quickSetter(c,B.a,he),oi(c,j,pa),E=bo(c)),dt){re=Wa(dt)?Ar(dt,Tr):Tr,I=ho("scroller-start",l,N,B,re,0),rt=ho("scroller-end",l,N,B,re,0,I),st=I["offset"+B.op.d2];var Te=He(ja(N,"content")||N);xt=this.markerStart=ho("start",l,Te,B,re,st,0,x),Ot=this.markerEnd=ho("end",l,Te,B,re,st,0,x),x&&(ma=lt.quickSetter([xt,Ot],B.a,he)),!U&&!(xa.length&&ja(N,"fixedMarkers")===!0)&&(xl(W?Kt:N),lt.set([I,rt],{force3D:!0}),oa=lt.quickSetter(I,B.a,he),Je=lt.quickSetter(rt,B.a,he))}if(x){var vt=x.vars.onUpdate,gt=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){b.update(0,0,1),vt&&vt.apply(x,gt||[])})}if(b.previous=function(){return $t[$t.indexOf(b)-1]},b.next=function(){return $t[$t.indexOf(b)+1]},b.revert=function(J,ht){if(!ht)return b.kill(!0);var pt=J!==!1||!b.enabled,St=Le;pt!==b.isReverted&&(pt&&(ye=Math.max(it(),b.scroll.rec||0),K=b.progress,oe=e&&e.progress()),xt&&[xt,Ot,I,rt].forEach(function(ge){return ge.style.display=pt?"none":"block"}),pt&&(Le=b,b.update(pt)),c&&(!C||!b.isActive)&&(pt?Al(c,j,Qt):oi(c,j,ta(c),At)),pt||b.update(pt),Le=St,b.isReverted=pt)},b.refresh=function(J,ht,pt,St){if(!((Le||!b.enabled)&&!ht)){if(c&&J&&na){xe(o,"scrollEnd",Ts);return}!De&&tt&&tt(b),Le=b,M.tween&&!pt&&(M.tween.kill(),M.tween=0),yt&&yt.pause(),y&&e&&(e.revert({kill:!1}).invalidate(),e.getChildren?e.getChildren(!0,!0,!1).forEach(function(sa){return sa.vars.immediateRender&&sa.render(0,!0,!0)}):e.vars.immediateRender&&e.render(0,!0,!0)),b.isReverted||b.revert(!0,!0),b._subPinOffset=!1;var ge=Wt(),Bt=wt(),Xt=x?x.duration():ya(N,B),fe=It<=.01||!It,Ft=0,Gt=St||0,Tt=Wa(pt)?pt.end:a.end,de=a.endTrigger||d,te=Wa(pt)?pt.start:a.start||(a.start===0||!d?0:c?"0 0":"0 100%"),we=b.pinnedContainer=a.pinnedContainer&&He(a.pinnedContainer,b),ie=d&&Math.max(0,$t.indexOf(b))||0,ae=ie,ne,Jt,ia,ra,se,le,ce,_a,Fa,Pa,Fe,Na,Ka;for(dt&&Wa(pt)&&(Na=lt.getProperty(I,B.p),Ka=lt.getProperty(rt,B.p));ae-- >0;)le=$t[ae],le.end||le.refresh(0,1)||(Le=b),ce=le.pin,ce&&(ce===d||ce===c||ce===we)&&!le.isReverted&&(Pa||(Pa=[]),Pa.unshift(le),le.revert(!0,!0)),le!==$t[ae]&&(ie--,ae--);for(Be(te)&&(te=te(b)),te=kr(te,"start",b),V=$r(te,d,ge,B,it(),xt,I,b,Bt,R,U,Xt,x,b._startClamp&&"_startClamp")||(c?-.001:0),Be(Tt)&&(Tt=Tt(b)),Ye(Tt)&&!Tt.indexOf("+=")&&(~Tt.indexOf(" ")?Tt=(Ye(te)?te.split(" ")[0]:"")+Tt:(Ft=_o(Tt.substr(2),ge),Tt=Ye(te)?te:(x?lt.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,V):V)+Ft,de=d)),Tt=kr(Tt,"end",b),ft=Math.max(V,$r(Tt||(de?"100% 0":Xt),de,ge,B,it()+Ft,Ot,rt,b,Bt,R,U,Xt,x,b._endClamp&&"_endClamp"))||-.001,Ft=0,ae=ie;ae--;)le=$t[ae]||{},ce=le.pin,ce&&le.start-le._pinPush<=V&&!x&&le.end>0&&(ne=le.end-(b._startClamp?Math.max(0,le.start):le.start),(ce===d&&le.start-le._pinPush<V||ce===we)&&isNaN(te)&&(Ft+=ne*(1-le.progress)),ce===c&&(Gt+=ne));if(V+=Ft,ft+=Ft,b._startClamp&&(b._startClamp+=Ft),b._endClamp&&!De&&(b._endClamp=ft||-.001,ft=Math.min(ft,ya(N,B))),It=ft-V||(V-=.01)&&.001,fe&&(K=lt.utils.clamp(0,1,lt.utils.normalize(V,ft,ye))),b._pinPush=Gt,xt&&Ft&&(ne={},ne[B.a]="+="+Ft,we&&(ne[B.p]="-="+it()),lt.set([xt,Ot],ne)),c&&!(wi&&b.end>=ya(N,B)))ne=ta(c),ra=B===be,ia=it(),Ht=parseFloat(nt(B.a))+Gt,!Xt&&ft>1&&(Fe=(W?Yt.scrollingElement||We:N).style,Fe={style:Fe,value:Fe["overflow"+B.a.toUpperCase()]},W&&ta(Kt)["overflow"+B.a.toUpperCase()]!=="scroll"&&(Fe.style["overflow"+B.a.toUpperCase()]="scroll")),oi(c,j,ne),E=bo(c),Jt=wa(c,!0),_a=U&&Ua(N,ra?ze:be)(),f?(At=[f+B.os2,It+Gt+he],At.t=j,ae=f===me?Go(c,B)+It+Gt:0,ae&&(At.push(B.d,ae+he),j.style.flexBasis!=="auto"&&(j.style.flexBasis=ae+he)),wn(At),we&&$t.forEach(function(sa){sa.pin===we&&sa.vars.pinSpacing!==!1&&(sa._subPinOffset=!0)}),U&&it(ye)):(ae=Go(c,B),ae&&j.style.flexBasis!=="auto"&&(j.style.flexBasis=ae+he)),U&&(se={top:Jt.top+(ra?ia-V:_a)+he,left:Jt.left+(ra?_a:ia-V)+he,boxSizing:"border-box",position:"fixed"},se[Za]=se["max"+Tn]=Math.ceil(Jt.width)+he,se[Qa]=se["max"+qi]=Math.ceil(Jt.height)+he,se[Qe]=se[Qe+Kn]=se[Qe+Un]=se[Qe+Vn]=se[Qe+Fn]="0",se[me]=ne[me],se[me+Kn]=ne[me+Kn],se[me+Un]=ne[me+Un],se[me+Vn]=ne[me+Vn],se[me+Fn]=ne[me+Fn],pe=Ll(Qt,se,C),De&&it(0)),e?(Fa=e._initted,ti(1),e.render(e.duration(),!0,!0),jt=nt(B.a)-Ht+It+Gt,ee=Math.abs(It-jt)>1,U&&ee&&pe.splice(pe.length-2,2),e.render(0,!0,!0),Fa||e.invalidate(!0),e.parent||e.totalTime(e.totalTime()),ti(0)):jt=It,Fe&&(Fe.value?Fe.style["overflow"+B.a.toUpperCase()]=Fe.value:Fe.style.removeProperty("overflow-"+B.a));else if(d&&it()&&!x)for(Jt=d.parentNode;Jt&&Jt!==Kt;)Jt._pinOffset&&(V-=Jt._pinOffset,ft-=Jt._pinOffset),Jt=Jt.parentNode;Pa&&Pa.forEach(function(sa){return sa.revert(!1,!0)}),b.start=V,b.end=ft,ot=mt=De?ye:it(),!x&&!De&&!Ga&&(ot<ye&&it(ye),b.scroll.rec=0),b.revert(!1,!0),F=Ie(),je&&(O=-1,je.restart(!0)),Le=0,e&&H&&(e._initted||oe)&&e.progress()!==oe&&e.progress(oe||0,!0).render(e.time(),!0,!0),(fe||K!==b.progress||x||y||e&&!e._initted)&&(e&&!H&&(e._initted||K||e.vars.immediateRender!==!1)&&e.totalProgress(x&&V<-.001&&!K?lt.utils.normalize(V,ft,0):K,!0),b.progress=fe||(ot-V)/It===K?0:K),c&&f&&(j._pinOffset=Math.round(b.progress*jt)),yt&&yt.invalidate(),isNaN(Na)||(Na-=lt.getProperty(I,B.p),Ka-=lt.getProperty(rt,B.p),yo(I,B,Na),yo(xt,B,Na-(St||0)),yo(rt,B,Ka),yo(Ot,B,Ka-(St||0))),fe&&!De&&b.update(),p&&!De&&!Rt&&(Rt=!0,p(b),Rt=!1)}},b.getVelocity=function(){return(it()-mt)/(Ie()-Pn)*1e3||0},b.endAnimation=function(){Bn(b.callbackAnimation),e&&(yt?yt.progress(1):e.paused()?H||Bn(e,b.direction<0,1):Bn(e,e.reversed()))},b.labelToScroll=function(J){return e&&e.labels&&(V||b.refresh()||V)+e.labels[J]/e.duration()*It||0},b.getTrailing=function(J){var ht=$t.indexOf(b),pt=b.direction>0?$t.slice(0,ht).reverse():$t.slice(ht+1);return(Ye(J)?pt.filter(function(St){return St.vars.preventOverlaps===J}):pt).filter(function(St){return b.direction>0?St.end<=V:St.start>=ft})},b.update=function(J,ht,pt){if(!(x&&!pt&&!J)){var St=De===!0?ye:b.scroll(),ge=J?0:(St-V)/It,Bt=ge<0?0:ge>1?1:ge||0,Xt=b.progress,fe,Ft,Gt,Tt,de,te,we,ie;if(ht&&(mt=ot,ot=x?it():St,T&&(ke=Ae,Ae=e&&!H?e.totalProgress():Bt)),w&&c&&!Le&&!uo&&na&&(!Bt&&V<St+(St-mt)/(Ie()-Pn)*w?Bt=1e-4:Bt===1&&ft>St+(St-mt)/(Ie()-Pn)*w&&(Bt=.9999)),Bt!==Xt&&b.enabled){if(fe=b.isActive=!!Bt&&Bt<1,Ft=!!Xt&&Xt<1,te=fe!==Ft,de=te||!!Bt!=!!Xt,b.direction=Bt>Xt?1:-1,b.progress=Bt,de&&!Le&&(Gt=Bt&&!Xt?0:Bt===1?1:Xt===1?2:3,H&&(Tt=!te&&Z[Gt+1]!=="none"&&Z[Gt+1]||Z[Gt],ie=e&&(Tt==="complete"||Tt==="reset"||Tt in e))),_&&(te||ie)&&(ie||g||!e)&&(Be(_)?_(b):b.getTrailing(_).forEach(function(ia){return ia.endAnimation()})),H||(yt&&!Le&&!uo?(yt._dp._time-yt._start!==yt._time&&yt.render(yt._dp._time-yt._start),yt.resetTo?yt.resetTo("totalProgress",Bt,e._tTime/e._tDur):(yt.vars.totalProgress=Bt,yt.invalidate().restart())):e&&e.totalProgress(Bt,!!(Le&&(F||J)))),c){if(J&&f&&(j.style[f+B.os2]=Vt),!U)kt(Cn(Ht+jt*Bt));else if(de){if(we=!J&&Bt>Xt&&ft+1>St&&St+1>=ya(N,B),C)if(!J&&(fe||we)){var ae=wa(c,!0),ne=St-V;_r(c,Kt,ae.top+(B===be?ne:0)+he,ae.left+(B===be?0:ne)+he)}else _r(c,j);wn(fe||we?pe:E),ee&&Bt<1&&fe||kt(Ht+(Bt===1&&!we?jt:0))}}T&&!M.tween&&!Le&&!uo&&je.restart(!0),s&&(te||L&&Bt&&(Bt<1||!ei))&&Qn(s.targets).forEach(function(ia){return ia.classList[fe||L?"add":"remove"](s.className)}),r&&!H&&!J&&r(b),de&&!Le?(H&&(ie&&(Tt==="complete"?e.pause().totalProgress(1):Tt==="reset"?e.restart(!0).pause():Tt==="restart"?e.restart(!0):e[Tt]()),r&&r(b)),(te||!ei)&&(u&&te&&ln(b,u),Q[Gt]&&ln(b,Q[Gt]),L&&(Bt===1?b.kill(!1,1):Q[Gt]=0),te||(Gt=Bt===1?1:3,Q[Gt]&&ln(b,Q[Gt]))),v&&!fe&&Math.abs(b.getVelocity())>(Mn(v)?v:2500)&&(Bn(b.callbackAnimation),yt?yt.progress(1):Bn(e,Tt==="reverse"?1:!Bt,1))):H&&r&&!Le&&r(b)}if(Je){var Jt=x?St/x.duration()*(x._caScrollDist||0):St;oa(Jt+(I._isFlipped?1:0)),Je(Jt)}ma&&ma(-St/x.duration()*(x._caScrollDist||0))}},b.enable=function(J,ht){b.enabled||(b.enabled=!0,xe(N,"resize",Rn),W||xe(N,"scroll",cn),tt&&xe(o,"refreshInit",tt),J!==!1&&(b.progress=K=0,ot=mt=O=it()),ht!==!1&&b.refresh())},b.getTween=function(J){return J&&M?M.tween:yt},b.setPositions=function(J,ht,pt,St){if(x){var ge=x.scrollTrigger,Bt=x.duration(),Xt=ge.end-ge.start;J=ge.start+Xt*J/Bt,ht=ge.start+Xt*ht/Bt}b.refresh(!1,!1,{start:wr(J,pt&&!!b._startClamp),end:wr(ht,pt&&!!b._endClamp)},St),b.update()},b.adjustPinSpacing=function(J){if(At&&J){var ht=At.indexOf(B.d)+1;At[ht]=parseFloat(At[ht])+J+he,At[1]=parseFloat(At[1])+J+he,wn(At)}},b.disable=function(J,ht){if(J!==!1&&b.revert(!0,!0),b.enabled&&(b.enabled=b.isActive=!1,ht||yt&&yt.pause(),ye=0,at&&(at.uncache=1),tt&&ve(o,"refreshInit",tt),je&&(je.pause(),M.tween&&M.tween.kill()&&(M.tween=0)),!W)){for(var pt=$t.length;pt--;)if($t[pt].scroller===N&&$t[pt]!==b)return;ve(N,"resize",Rn),W||ve(N,"scroll",cn)}},b.kill=function(J,ht){b.disable(J,ht),yt&&!ht&&yt.kill(),l&&delete Si[l];var pt=$t.indexOf(b);pt>=0&&$t.splice(pt,1),pt===Re&&No>0&&Re--,pt=0,$t.forEach(function(St){return St.scroller===b.scroller&&(pt=1)}),pt||De||Ga||(b.scroll.rec=0),e&&(e.scrollTrigger=null,J&&e.revert({kill:!1}),ht||e.kill()),xt&&[xt,Ot,I,rt].forEach(function(St){return St.parentNode&&St.parentNode.removeChild(St)}),Yn===b&&(Yn=0),c&&(at&&(at.uncache=1),pt=0,$t.forEach(function(St){return St.pin===c&&pt++}),pt||(at.spacer=0)),a.onKill&&a.onKill(b)},$t.push(b),b.enable(!1,!1),Ue&&Ue(b),e&&e.add&&!It){var Nt=b.update;b.update=function(){b.update=Nt,Pt.cache++,V||ft||b.refresh()},lt.delayedCall(.01,b.update),It=.01,V=ft=0}else b.refresh();c&&El()},o.register=function(a){return gn||(lt=a||xs(),vs()&&window.document&&o.enable(),gn=Nn),gn},o.defaults=function(a){if(a)for(var e in a)fo[e]=a[e];return fo},o.disable=function(a,e){Nn=0,$t.forEach(function(r){return r[e?"kill":"disable"](a)}),ve(_t,"wheel",cn),ve(Yt,"scroll",cn),clearInterval(co),ve(Yt,"touchcancel",ha),ve(Kt,"touchstart",ha),go(ve,Yt,"pointerdown,touchstart,mousedown",Sr),go(ve,Yt,"pointerup,touchend,mouseup",Er),jo.kill(),po(ve);for(var i=0;i<Pt.length;i+=3)mo(ve,Pt[i],Pt[i+1]),mo(ve,Pt[i],Pt[i+2])},o.enable=function(){if(_t=window,Yt=document,We=Yt.documentElement,Kt=Yt.body,lt){if(Qn=lt.utils.toArray,qn=lt.utils.clamp,ki=lt.core.context||ha,ti=lt.core.suppressOverwrites||ha,zi=_t.history.scrollRestoration||"auto",Ei=_t.pageYOffset||0,lt.core.globals("ScrollTrigger",o),Kt){Nn=1,kn=document.createElement("div"),kn.style.height="100vh",kn.style.position="absolute",$s(),bl(),ue.register(lt),o.isTouch=ue.isTouch,Ma=ue.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),xi=ue.isTouch===1,xe(_t,"wheel",cn),Oi=[_t,Yt,We,Kt],lt.matchMedia?(o.matchMedia=function(p){var g=lt.matchMedia(),d;for(d in p)g.add(d,p[d]);return g},lt.addEventListener("matchMediaInit",function(){Is(),Fi()}),lt.addEventListener("matchMediaRevert",function(){return Ls()}),lt.addEventListener("matchMedia",function(){Ja(0,1),rn("matchMedia")}),lt.matchMedia().add("(orientation: portrait)",function(){return ni(),ni})):console.warn("Requires GSAP 3.11.0 or later"),ni(),xe(Yt,"scroll",cn);var a=Kt.hasAttribute("style"),e=Kt.style,i=e.borderTopStyle,r=lt.core.Animation.prototype,s,l;for(r.revert||Object.defineProperty(r,"revert",{value:function(){return this.time(-.01,!0)}}),e.borderTopStyle="solid",s=wa(Kt),be.m=Math.round(s.top+be.sc())||0,ze.m=Math.round(s.left+ze.sc())||0,i?e.borderTopStyle=i:e.removeProperty("border-top-style"),a||(Kt.setAttribute("style",""),Kt.removeAttribute("style")),co=setInterval(Lr,250),lt.delayedCall(.5,function(){return uo=0}),xe(Yt,"touchcancel",ha),xe(Kt,"touchstart",ha),go(xe,Yt,"pointerdown,touchstart,mousedown",Sr),go(xe,Yt,"pointerup,touchend,mouseup",Er),vi=lt.utils.checkPrefix("transform"),Co.push(vi),gn=Ie(),jo=lt.delayedCall(.2,Ja).pause(),mn=[Yt,"visibilitychange",function(){var p=_t.innerWidth,g=_t.innerHeight;Yt.hidden?(vr=p,xr=g):(vr!==p||xr!==g)&&Rn()},Yt,"DOMContentLoaded",Ja,_t,"load",Ja,_t,"resize",Rn],po(xe),$t.forEach(function(p){return p.enable(0,1)}),l=0;l<Pt.length;l+=3)mo(ve,Pt[l],Pt[l+1]),mo(ve,Pt[l],Pt[l+2])}else if(Yt){var u=function p(){o.enable(),Yt.removeEventListener("DOMContentLoaded",p)};Yt.addEventListener("DOMContentLoaded",u)}}},o.config=function(a){"limitCallbacks"in a&&(ei=!!a.limitCallbacks);var e=a.syncInterval;e&&clearInterval(co)||(co=e)&&setInterval(Lr,e),"ignoreMobileResize"in a&&(xi=o.isTouch===1&&a.ignoreMobileResize),"autoRefreshEvents"in a&&(po(ve)||po(xe,a.autoRefreshEvents||"none"),hs=(a.autoRefreshEvents+"").indexOf("resize")===-1)},o.scrollerProxy=function(a,e){var i=He(a),r=Pt.indexOf(i),s=nn(i);~r&&Pt.splice(r,s?6:2),e&&(s?xa.unshift(_t,e,Kt,e,We,e):xa.unshift(i,e))},o.clearMatchMedia=function(a){$t.forEach(function(e){return e._ctx&&e._ctx.query===a&&e._ctx.kill(!0,!0)})},o.isInViewport=function(a,e,i){var r=(Ye(a)?He(a):a).getBoundingClientRect(),s=r[i?Za:Qa]*e||0;return i?r.right-s>0&&r.left+s<_t.innerWidth:r.bottom-s>0&&r.top+s<_t.innerHeight},o.positionInViewport=function(a,e,i){Ye(a)&&(a=He(a));var r=a.getBoundingClientRect(),s=r[i?Za:Qa],l=e==null?s/2:e in Ho?Ho[e]*s:~e.indexOf("%")?parseFloat(e)*s/100:parseFloat(e)||0;return i?(r.left+l)/_t.innerWidth:(r.top+l)/_t.innerHeight},o.killAll=function(a){if($t.slice(0).forEach(function(i){return i.vars.id!=="ScrollSmoother"&&i.kill()}),a!==!0){var e=on.killAll||[];on={},e.forEach(function(i){return i()})}},o}();Mt.version="3.15.1";Mt.saveStyles=function(o){return o?Qn(o).forEach(function(t){if(t&&t.style){var n=Ve.indexOf(t);n>=0&&Ve.splice(n,5),Ve.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),lt.core.getCache(t),ki())}}):Ve};Mt.revert=function(o,t){return Fi(!o,t)};Mt.create=function(o,t){return new Mt(o,t)};Mt.refresh=function(o){return o?Rn(!0):(gn||Mt.register())&&Ja(!0)};Mt.update=function(o){return++Pt.cache&&Ba(o===!0?2:0)};Mt.clearScrollMemory=Bs;Mt.maxScroll=function(o,t){return ya(o,t?ze:be)};Mt.getScrollFunc=function(o,t){return Ua(He(o),t?ze:be)};Mt.getById=function(o){return Si[o]};Mt.getAll=function(){return $t.filter(function(o){return o.vars.id!=="ScrollSmoother"})};Mt.isScrolling=function(){return!!na};Mt.snapDirectional=Ui;Mt.addEventListener=function(o,t){var n=on[o]||(on[o]=[]);~n.indexOf(t)||n.push(t)};Mt.removeEventListener=function(o,t){var n=on[o],a=n&&n.indexOf(t);a>=0&&n.splice(a,1)};Mt.batch=function(o,t){var n=[],a={},e=t.interval||.016,i=t.batchMax||1e9,r=function(u,p){var g=[],d=[],c=lt.delayedCall(e,function(){p(g,d),g=[],d=[]}).pause();return function(f){g.length||c.restart(!0),g.push(f.trigger),d.push(f),i<=g.length&&c.progress(1)}},s;for(s in t)a[s]=s.substr(0,2)==="on"&&Be(t[s])&&s!=="onRefreshInit"?r(s,t[s]):t[s];return Be(i)&&(i=i(),xe(Mt,"refresh",function(){return i=t.batchMax()})),Qn(o).forEach(function(l){var u={};for(s in a)u[s]=a[s];u.trigger=l,n.push(Mt.create(u))}),n};var Nr=function(t,n,a,e){return n>e?t(e):n<0&&t(0),a>e?(e-n)/(a-n):a<0?n/(n-a):1},ii=function o(t,n){n===!0?t.style.removeProperty("touch-action"):t.style.touchAction=n===!0?"auto":n?"pan-"+n+(ue.isTouch?" pinch-zoom":""):"none",t===We&&o(Kt,n)},vo={auto:1,scroll:1},Bl=function(t){var n=t.event,a=t.target,e=t.axis,i=(n.changedTouches?n.changedTouches[0]:n).target,r=i._gsap||lt.core.getCache(i),s=Ie(),l;if(!r._isScrollT||s-r._isScrollT>2e3){for(;i&&i!==Kt&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(vo[(l=ta(i)).overflowY]||vo[l.overflowX]));)i=i.parentNode;r._isScroll=i&&i!==a&&!nn(i)&&(vo[(l=ta(i)).overflowY]||vo[l.overflowX]),r._isScrollT=s}(r._isScroll||e==="x")&&(n.stopPropagation(),n._gsapAllow=!0)},Ps=function(t,n,a,e){return ue.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:n,onWheel:e=e&&Bl,onPress:e,onDrag:e,onScroll:e,onEnable:function(){return a&&xe(Yt,ue.eventTypes[0],Mr,!1,!0)},onDisable:function(){return ve(Yt,ue.eventTypes[0],Mr,!0)}})},$l=/(input|label|select|textarea)/i,Cr,Mr=function(t){var n=$l.test(t.target.tagName);(n||Cr)&&(t._gsapAllow=!0,Cr=n)},_l=function(t){Wa(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var n=t,a=n.normalizeScrollX,e=n.momentum,i=n.allowNestedScroll,r=n.onRelease,s,l,u=He(t.target)||We,p=lt.core.globals().ScrollSmoother,g=p&&p.get(),d=Ma&&(t.content&&He(t.content)||g&&t.content!==!1&&!g.smooth()&&g.content()),c=Ua(u,be),f=Ua(u,ze),y=1,w=(ue.isTouch&&_t.visualViewport?_t.visualViewport.scale*_t.visualViewport.width:_t.outerWidth)/_t.innerWidth,A=0,h=Be(e)?function(){return e(s)}:function(){return e||2.8},L,T,C=Ps(u,t.type,!0,i),k=function(){return T=!1},x=ha,v=ha,_=function(){l=ya(u,be),v=qn(Ma?1:0,l),a&&(x=qn(0,ya(u,ze))),L=tn},B=function(){d._gsap.y=Cn(parseFloat(d._gsap.y)+c.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",c.offset=c.cacheID=0},H=function(){if(T){requestAnimationFrame(k);var dt=Cn(s.deltaY/2),R=v(c.v-dt);if(d&&R!==c.v+c.offset){c.offset=R-c.v;var b=Cn((parseFloat(d&&d._gsap.y)||0)-c.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+b+", 0, 1)",d._gsap.y=b+"px",c.cacheID=Pt.cache,Ba()}return!0}c.offset&&B(),T=!0},N,Y,W,U,Q=function(){_(),N.isActive()&&N.vars.scrollY>l&&(c()>l?N.progress(1)&&c(l):N.resetTo("scrollY",l))};return d&&lt.set(d,{y:"+=0"}),t.ignoreCheck=function(Z){return Ma&&Z.type==="touchmove"&&H()||y>1.05&&Z.type!=="touchstart"||s.isGesturing||Z.touches&&Z.touches.length>1},t.onPress=function(){T=!1;var Z=y;y=Cn((_t.visualViewport&&_t.visualViewport.scale||1)/w),N.pause(),Z!==y&&ii(u,y>1.01?!0:a?!1:"x"),Y=f(),W=c(),_(),L=tn},t.onRelease=t.onGestureStart=function(Z,dt){if(c.offset&&B(),!dt)U.restart(!0);else{Pt.cache++;var R=h(),b,tt;a&&(b=f(),tt=b+R*.05*-Z.velocityX/.227,R*=Nr(f,b,tt,ya(u,ze)),N.vars.scrollX=x(tt)),b=c(),tt=b+R*.05*-Z.velocityY/.227,R*=Nr(c,b,tt,ya(u,be)),N.vars.scrollY=v(tt),N.invalidate().duration(R).play(.01),(Ma&&N.vars.scrollY>=l||b>=l-1)&&lt.to({},{onUpdate:Q,duration:R})}r&&r(Z)},t.onWheel=function(){N._ts&&N.pause(),Ie()-A>1e3&&(L=0,A=Ie())},t.onChange=function(Z,dt,R,b,tt){if(tn!==L&&_(),dt&&a&&f(x(b[2]===dt?Y+(Z.startX-Z.x):f()+dt-b[1])),R){c.offset&&B();var Wt=tt[2]===R,wt=Wt?W+Z.startY-Z.y:c()+R-tt[1],O=v(wt);Wt&&wt!==O&&(W+=O-wt),c(O)}(R||dt)&&Ba()},t.onEnable=function(){ii(u,a?!1:"x"),Mt.addEventListener("refresh",Q),xe(_t,"resize",Q),c.smooth&&(c.target.style.scrollBehavior="auto",c.smooth=f.smooth=!1),C.enable()},t.onDisable=function(){ii(u,!0),ve(_t,"resize",Q),Mt.removeEventListener("refresh",Q),C.kill()},t.lockAxis=t.lockAxis!==!1,s=new ue(t),s.iOS=Ma,Ma&&!c()&&c(1),Ma&&lt.ticker.add(ha),U=s._dc,N=lt.to(s,{ease:"power4",paused:!0,inherit:!1,scrollX:a?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:_s(c,c(),function(){return N.pause()})},onUpdate:Ba,onComplete:U.vars.onComplete}),s};Mt.sort=function(o){if(Be(o))return $t.sort(o);var t=_t.pageYOffset||0;return Mt.getAll().forEach(function(n){return n._sortY=n.trigger?t+n.trigger.getBoundingClientRect().top:n.start+_t.innerHeight}),$t.sort(o||function(n,a){return(n.vars.refreshPriority||0)*-1e6+(n.vars.containerAnimation?1e6:n._sortY)-((a.vars.containerAnimation?1e6:a._sortY)+(a.vars.refreshPriority||0)*-1e6)})};Mt.observe=function(o){return new ue(o)};Mt.normalizeScroll=function(o){if(typeof o>"u")return Me;if(o===!0&&Me)return Me.enable();if(o===!1){Me&&Me.kill(),Me=o;return}var t=o instanceof ue?o:_l(o);return Me&&Me.target===t.target&&Me.kill(),nn(t.target)&&(Me=t),t};Mt.core={_getVelocityProp:yi,_inputObserver:Ps,_scrollers:Pt,_proxies:xa,bridge:{ss:function(){na||rn("scrollStart"),na=Ie()},ref:function(){return Le}}};xs()&&lt.registerPlugin(Mt);/*!
 * ScrollToPlugin 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var $e,Ns,$a,va,Ha,Cs,Sn,xo,Ms=function(){return typeof window<"u"},Rs=function(){return $e||Ms()&&($e=window.gsap)&&$e.registerPlugin&&$e},Ds=function(t){return typeof t=="string"},Rr=function(t){return typeof t=="function"},eo=function(t,n){var a=n==="x"?"Width":"Height",e="scroll"+a,i="client"+a;return t===$a||t===va||t===Ha?Math.max(va[e],Ha[e])-($a["inner"+a]||va[i]||Ha[i]):t[e]-t["offset"+a]},ao=function(t,n){var a="scroll"+(n==="x"?"Left":"Top");return t===$a&&(t.pageXOffset!=null?a="page"+n.toUpperCase()+"Offset":t=va[a]!=null?va:Ha),function(){return t[a]}},Pl=function(t,n,a,e){if(Rr(t)&&(t=t(n,a,e)),typeof t!="object")return Ds(t)&&t!=="max"&&t.charAt(1)!=="="?{x:t,y:t}:{y:t};if(t.nodeType)return{y:t,x:t};var i={},r;for(r in t)i[r]=r!=="onAutoKill"&&Rr(t[r])?t[r](n,a,e):t[r];return i},Os=function(t,n){if(t=Cs(t)[0],!t||!t.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};var a=t.getBoundingClientRect(),e=!n||n===$a||n===Ha,i=e?{top:va.clientTop-($a.pageYOffset||va.scrollTop||Ha.scrollTop||0),left:va.clientLeft-($a.pageXOffset||va.scrollLeft||Ha.scrollLeft||0)}:n.getBoundingClientRect(),r={x:a.left-i.left,y:a.top-i.top};return!e&&n&&(r.x+=ao(n,"x")(),r.y+=ao(n,"y")()),r},Dr=function(t,n,a,e,i){return!isNaN(t)&&typeof t!="object"?parseFloat(t)-i:Ds(t)&&t.charAt(1)==="="?parseFloat(t.substr(2))*(t.charAt(0)==="-"?-1:1)+e-i:t==="max"?eo(n,a)-i:Math.min(eo(n,a),Os(t,n)[a]-i)},Ti=function(){$e=Rs(),Ms()&&$e&&typeof document<"u"&&document.body&&($a=window,Ha=document.body,va=document.documentElement,Cs=$e.utils.toArray,$e.config({autoKillThreshold:7}),Sn=$e.config(),Ns=1)},Ln={version:"3.15.1",name:"scrollTo",rawVars:1,register:function(t){$e=t,Ti()},init:function(t,n,a,e,i){Ns||Ti();var r=this,s=$e.getProperty(t,"scrollSnapType");r.isWin=t===$a,r.target=t,r.tween=a,n=Pl(n,e,t,i),r.vars=n,r.autoKill=!!("autoKill"in n?n:Sn).autoKill,r.getX=ao(t,"x"),r.getY=ao(t,"y"),r.x=r.xPrev=r.getX(),r.y=r.yPrev=r.getY(),xo||(xo=$e.core.globals().ScrollTrigger),$e.getProperty(t,"scrollBehavior")==="smooth"&&$e.set(t,{scrollBehavior:"auto"}),s&&s!=="none"&&(r.snap=1,r.snapInline=t.style.scrollSnapType,t.style.scrollSnapType="none"),n.x!=null?(r.add(r,"x",r.x,Dr(n.x,t,"x",r.x,n.offsetX||0),e,i),r._props.push("scrollTo_x")):r.skipX=1,n.y!=null?(r.add(r,"y",r.y,Dr(n.y,t,"y",r.y,n.offsetY||0),e,i),r._props.push("scrollTo_y")):r.skipY=1},render:function(t,n){for(var a=n._pt,e=n.target,i=n.tween,r=n.autoKill,s=n.xPrev,l=n.yPrev,u=n.isWin,p=n.snap,g=n.snapInline,d,c,f,y,w;a;)a.r(t,a.d),a=a._next;d=u||!n.skipX?n.getX():s,c=u||!n.skipY?n.getY():l,f=c-l,y=d-s,w=Sn.autoKillThreshold,n.x<0&&(n.x=0),n.y<0&&(n.y=0),r&&(!n.skipX&&(y>w||y<-w)&&d<eo(e,"x")&&(n.skipX=1),!n.skipY&&(f>w||f<-w)&&c<eo(e,"y")&&(n.skipY=1),n.skipX&&n.skipY&&(i.kill(),n.vars.onAutoKill&&n.vars.onAutoKill.apply(i,n.vars.onAutoKillParams||[]))),u?$a.scrollTo(n.skipX?d:n.x,n.skipY?c:n.y):(n.skipY||(e.scrollTop=n.y),n.skipX||(e.scrollLeft=n.x)),p&&(t===1||t===0)&&(c=e.scrollTop,d=e.scrollLeft,g?e.style.scrollSnapType=g:e.style.removeProperty("scroll-snap-type"),e.scrollTop=c+1,e.scrollLeft=d+1,e.scrollTop=c,e.scrollLeft=d),n.xPrev=n.x,n.yPrev=n.y,xo&&xo.update()},kill:function(t){var n=t==="scrollTo",a=this._props.indexOf(t);return(n||t==="scrollTo_x")&&(this.skipX=1),(n||t==="scrollTo_y")&&(this.skipY=1),a>-1&&this._props.splice(a,1),!this._props.length}};Ln.max=eo;Ln.getOffset=Os;Ln.buildGetter=ao;Ln.config=function(o){Sn||Ti()||(Sn=$e.config());for(var t in o)Sn[t]=o[t]};Rs()&&$e.registerPlugin(Ln);/*!
 * paths 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Nl=/[achlmqstvz]|(-?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,Cl=/(?:(-)?\d*\.?\d*(?:e[\-+]?\d+)?)[0-9]/ig,Ml=/[\+\-]?\d*\.?\d+e[\+\-]?\d+/ig,Rl=/(^[#\.][a-z]|[a-y][a-z])/i,Dl=Math.PI/180,Ol=180/Math.PI,ko=Math.sin,wo=Math.cos,aa=Math.abs,Sa=Math.sqrt,zl=Math.atan2,Li=1e8,Or=function(t){return typeof t=="string"},zs=function(t){return typeof t=="number"},jl=function(t){return typeof t>"u"},Gl={},Hl={},qo=1e5,js=function(t){return Math.round((t+Li)%1*qo)/qo||(t<0?0:1)},Ut=function(t){return Math.round(t*qo)/qo||0},zr=function(t){return Math.round(t*1e10)/1e10||0},jr=function(t){return t.closed=Math.abs(t[0]-t[t.length-2])<.001&&Math.abs(t[1]-t[t.length-1])<.001},Gr=function(t,n,a,e){var i=t[n],r=e===1?6:Ii(i,a,e);if((r||!e)&&r+a+2<i.length)return t.splice(n,0,i.slice(0,a+r+2)),i.splice(0,a+r),1},Gs=function(t,n,a){var e=t.length,i=~~(a*e);if(t[i]>n){for(;--i&&t[i]>n;);i<0&&(i=0)}else for(;t[++i]<n&&i<e;);return i<e?i:e-1},ql=function(t,n){var a=t.length;for(t.reverse();a--;)t[a].reversed||Kl(t[a])},Hr=function(t,n){return n.totalLength=t.totalLength,t.samples?(n.samples=t.samples.slice(0),n.lookup=t.lookup.slice(0),n.minLength=t.minLength,n.resolution=t.resolution):t.totalPoints&&(n.totalPoints=t.totalPoints),n},Ul=function(t,n){var a=t.length,e=t[a-1]||[],i=e.length;a&&n[0]===e[i-2]&&n[1]===e[i-1]&&(n=e.concat(n.slice(2)),a--),t[a]=n};function Ro(o){o=Or(o)&&Rl.test(o)&&document.querySelector(o)||o;var t=o.getAttribute?o:0,n;return t&&(o=o.getAttribute("d"))?(t._gsPath||(t._gsPath={}),n=t._gsPath[o],n&&!n._dirty?n:t._gsPath[o]=Uo(o)):o?Or(o)?Uo(o):zs(o[0])?[o]:o:console.warn("Expecting a <path> element or an SVG path data string")}function Fl(o){for(var t=[],n=0;n<o.length;n++)t[n]=Hr(o[n],o[n].slice(0));return Hr(o,t)}function Kl(o){var t=0,n;for(o.reverse();t<o.length;t+=2)n=o[t],o[t]=o[t+1],o[t+1]=n;o.reversed=!o.reversed}var Vl=function(t,n){var a=document.createElementNS("http://www.w3.org/2000/svg","path"),e=[].slice.call(t.attributes),i=e.length,r;for(n=","+n+",";--i>-1;)r=e[i].nodeName.toLowerCase(),n.indexOf(","+r+",")<0&&a.setAttributeNS(null,r,e[i].nodeValue);return a},Yl={rect:"rx,ry,x,y,width,height",circle:"r,cx,cy",ellipse:"rx,ry,cx,cy",line:"x1,x2,y1,y2"},Wl=function(t,n){for(var a=n?n.split(","):[],e={},i=a.length;--i>-1;)e[a[i]]=+t.getAttribute(a[i])||0;return e};function Xl(o,t){var n=o.tagName.toLowerCase(),a=.552284749831,e,i,r,s,l,u,p,g,d,c,f,y,w,A,h,L,T,C,k,x,v,_;return n==="path"||!o.getBBox?o:(u=Vl(o,"x,y,width,height,cx,cy,rx,ry,r,x1,x2,y1,y2,points"),_=Wl(o,Yl[n]),n==="rect"?(s=_.rx,l=_.ry||s,i=_.x,r=_.y,c=_.width-s*2,f=_.height-l*2,s||l?(y=i+s*(1-a),w=i+s,A=w+c,h=A+s*a,L=A+s,T=r+l*(1-a),C=r+l,k=C+f,x=k+l*a,v=k+l,e="M"+L+","+C+" V"+k+" C"+[L,x,h,v,A,v,A-(A-w)/3,v,w+(A-w)/3,v,w,v,y,v,i,x,i,k,i,k-(k-C)/3,i,C+(k-C)/3,i,C,i,T,y,r,w,r,w+(A-w)/3,r,A-(A-w)/3,r,A,r,h,r,L,T,L,C].join(",")+"z"):e="M"+(i+c)+","+r+" v"+f+" h"+-c+" v"+-f+" h"+c+"z"):n==="circle"||n==="ellipse"?(n==="circle"?(s=l=_.r,g=s*a):(s=_.rx,l=_.ry,g=l*a),i=_.cx,r=_.cy,p=s*a,e="M"+(i+s)+","+r+" C"+[i+s,r+g,i+p,r+l,i,r+l,i-p,r+l,i-s,r+g,i-s,r,i-s,r-g,i-p,r-l,i,r-l,i+p,r-l,i+s,r-g,i+s,r].join(",")+"z"):n==="line"?e="M"+_.x1+","+_.y1+" L"+_.x2+","+_.y2:(n==="polyline"||n==="polygon")&&(d=(o.getAttribute("points")+"").match(Cl)||[],i=d.shift(),r=d.shift(),e="M"+i+","+r+" L"+d.join(","),n==="polygon"&&(e+=","+i+","+r+"z")),u.setAttribute("d",Us(u._gsRawPath=Uo(e))),t&&o.parentNode&&(o.parentNode.insertBefore(u,o),o.parentNode.removeChild(o)),u)}function Hs(o,t,n){var a=o[t],e=o[t+2],i=o[t+4],r;return a+=(e-a)*n,e+=(i-e)*n,a+=(e-a)*n,r=e+(i+(o[t+6]-i)*n-e)*n-a,a=o[t+1],e=o[t+3],i=o[t+5],a+=(e-a)*n,e+=(i-e)*n,a+=(e-a)*n,Ut(zl(e+(i+(o[t+7]-i)*n-e)*n-a,r)*Ol)}function qs(o,t,n){n=jl(n)?1:zr(n)||0,t=zr(t)||0;var a=Math.max(0,~~(aa(n-t)-1e-8)),e=Fl(o);if(t>n&&(t=1-t,n=1-n,ql(e),e.totalLength=0),t<0||n<0){var i=Math.abs(~~Math.min(t,n))+1;t+=i,n+=i}e.totalLength||en(e);var r=n>1,s=qr(e,t,Gl,!0),l=qr(e,n,Hl),u=l.segment,p=s.segment,g=l.segIndex,d=s.segIndex,c=l.i,f=s.i,y=d===g,w=c===f&&y,A,h,L,T,C,k,x,v;if(r||a){for(A=g<d||y&&c<f||w&&l.t<s.t,Gr(e,d,f,s.t)&&(d++,A||(g++,w?(l.t=(l.t-s.t)/(1-s.t),c=0):y&&(c-=f))),Math.abs(1-(n-t))<1e-5?g=d-1:!l.t&&g?g--:Gr(e,g,c,l.t)&&A&&d++,s.t===1&&(d=(d+1)%e.length),C=[],k=e.length,x=1+k*a,v=d,x+=(k-d+g)%k,T=0;T<x;T++)Ul(C,e[v++%k]);e=C}else if(L=l.t===1?6:Ii(u,c,l.t),t!==n)for(h=Ii(p,f,w?s.t/l.t:s.t),y&&(L+=h),u.splice(c+L+2),(h||f)&&p.splice(0,f+h),T=e.length;T--;)(T<d||T>g)&&e.splice(T,1);else u.angle=Hs(u,c+L,0),c+=L,s=u[c],l=u[c+1],u.length=u.totalLength=0,u.totalPoints=e.totalPoints=8,u.push(s,l,s,l,s,l,s,l);return e.totalLength=0,e}function Jl(o,t,n){t=t||0,o.samples||(o.samples=[],o.lookup=[]);var a=~~o.resolution||12,e=1/a,i=o.length,r=o[t],s=o[t+1],l=t?t/6*a:0,u=o.samples,p=o.lookup,g=(t?o.minLength:Li)||Li,d=u[l+n*a-1],c=t?u[l-1]:0,f,y,w,A,h,L,T,C,k,x,v,_,B,H,N,Y,W;for(u.length=p.length=0,y=t+2;y<i;y+=6){if(w=o[y+4]-r,A=o[y+2]-r,h=o[y]-r,C=o[y+5]-s,k=o[y+3]-s,x=o[y+1]-s,L=T=v=_=0,aa(w)<.01&&aa(C)<.01&&aa(h)+aa(x)<.01)o.length>8&&(o.splice(y,6),y-=6,i-=6);else for(f=1;f<=a;f++)H=e*f,B=1-H,L=T-(T=(H*H*w+3*B*(H*A+B*h))*H),v=_-(_=(H*H*C+3*B*(H*k+B*x))*H),Y=Sa(v*v+L*L),Y<g&&(g=Y),c+=Y,u[l++]=c;r+=w,s+=C}if(d)for(d-=c;l<u.length;l++)u[l]+=d;if(u.length&&g){if(o.totalLength=W=u[u.length-1]||0,o.minLength=g,W/g<9999)for(Y=N=0,f=0;f<W;f+=g)p[Y++]=u[N]<f?++N:N}else o.totalLength=u[0]=0;return t?c-u[t/2-1]:c}function en(o,t){var n,a,e;for(e=n=a=0;e<o.length;e++)o[e].resolution=~~t||12,n+=Jl(o[e]),a+=o[e].length;return o.totalPoints=a,o.totalLength=n,o}function Ii(o,t,n){if(n<=0||n>=1)return 0;var a=o[t],e=o[t+1],i=o[t+2],r=o[t+3],s=o[t+4],l=o[t+5],u=o[t+6],p=o[t+7],g=a+(i-a)*n,d=i+(s-i)*n,c=e+(r-e)*n,f=r+(l-r)*n,y=g+(d-g)*n,w=c+(f-c)*n,A=s+(u-s)*n,h=l+(p-l)*n;return d+=(A-d)*n,f+=(h-f)*n,o.splice(t+2,4,Ut(g),Ut(c),Ut(y),Ut(w),Ut(y+(d-y)*n),Ut(w+(f-w)*n),Ut(d),Ut(f),Ut(A),Ut(h)),o.samples&&o.samples.splice(t/6*o.resolution|0,0,0,0,0,0,0,0),6}function qr(o,t,n,a){n=n||{},o.totalLength||en(o),(t<0||t>1)&&(t=js(t));var e=0,i=o[0],r,s,l,u,p,g,d;if(!t)d=g=e=0,i=o[0];else if(t===1)d=1,e=o.length-1,i=o[e],g=i.length-8;else{if(o.length>1){for(l=o.totalLength*t,p=g=0;(p+=o[g++].totalLength)<l;)e=g;i=o[e],u=p-i.totalLength,t=(l-u)/(p-u)||0}r=i.samples,s=i.resolution,l=i.totalLength*t,g=i.lookup.length?i.lookup[~~(l/i.minLength)]||0:Gs(r,l,t),u=g?r[g-1]:0,p=r[g],p<l&&(u=p,p=r[++g]),d=1/s*((l-u)/(p-u)+g%s),g=~~(g/s)*6,a&&d===1&&(g+6<i.length?(g+=6,d=0):e+1<o.length&&(g=d=0,i=o[++e]))}return n.t=d,n.i=g,n.path=o,n.segment=i,n.segIndex=e,n}function Ur(o,t,n,a){var e=o[0],i=a||{},r,s,l,u,p,g,d,c,f;if((t<0||t>1)&&(t=js(t)),e.lookup||en(o),o.length>1){for(l=o.totalLength*t,p=g=0;(p+=o[g++].totalLength)<l;)e=o[g];u=p-e.totalLength,t=(l-u)/(p-u)||0}return r=e.samples,s=e.resolution,l=e.totalLength*t,g=e.lookup.length?e.lookup[t<1?~~(l/e.minLength):e.lookup.length-1]||0:Gs(r,l,t),u=g?r[g-1]:0,p=r[g],p<l&&(u=p,p=r[++g]),d=1/s*((l-u)/(p-u)+g%s)||0,f=1-d,g=~~(g/s)*6,c=e[g],i.x=Ut((d*d*(e[g+6]-c)+3*f*(d*(e[g+4]-c)+f*(e[g+2]-c)))*d+c),i.y=Ut((d*d*(e[g+7]-(c=e[g+1]))+3*f*(d*(e[g+5]-c)+f*(e[g+3]-c)))*d+c),n&&(i.angle=e.totalLength?Hs(e,g,d>=1?1-1e-9:d||1e-9):e.angle||0),i}function Dn(o,t,n,a,e,i,r){for(var s=o.length,l,u,p,g,d;--s>-1;)for(l=o[s],u=l.length,p=0;p<u;p+=2)g=l[p],d=l[p+1],l[p]=g*t+d*a+i,l[p+1]=g*n+d*e+r;return o._dirty=1,o}function Zl(o,t,n,a,e,i,r,s,l){if(!(o===s&&t===l)){n=aa(n),a=aa(a);var u=e%360*Dl,p=wo(u),g=ko(u),d=Math.PI,c=d*2,f=(o-s)/2,y=(t-l)/2,w=p*f+g*y,A=-g*f+p*y,h=w*w,L=A*A,T=h/(n*n)+L/(a*a);T>1&&(n=Sa(T)*n,a=Sa(T)*a);var C=n*n,k=a*a,x=(C*k-C*L-k*h)/(C*L+k*h);x<0&&(x=0);var v=(i===r?-1:1)*Sa(x),_=v*(n*A/a),B=v*-(a*w/n),H=(o+s)/2,N=(t+l)/2,Y=H+(p*_-g*B),W=N+(g*_+p*B),U=(w-_)/n,Q=(A-B)/a,Z=(-w-_)/n,dt=(-A-B)/a,R=U*U+Q*Q,b=(Q<0?-1:1)*Math.acos(U/Sa(R)),tt=(U*dt-Q*Z<0?-1:1)*Math.acos((U*Z+Q*dt)/Sa(R*(Z*Z+dt*dt)));isNaN(tt)&&(tt=d),!r&&tt>0?tt-=c:r&&tt<0&&(tt+=c),b%=c,tt%=c;var Wt=Math.ceil(aa(tt)/(c/4)),wt=[],O=tt/Wt,F=4/3*ko(O/2)/(1+wo(O/2)),K=p*n,it=g*n,M=g*-a,at=p*a,X;for(X=0;X<Wt;X++)e=b+X*O,w=wo(e),A=ko(e),U=wo(e+=O),Q=ko(e),wt.push(w-F*A,A+F*w,U+F*Q,Q-F*U,U,Q);for(X=0;X<wt.length;X+=2)w=wt[X],A=wt[X+1],wt[X]=w*K+A*M+Y,wt[X+1]=w*it+A*at+W;return wt[X-2]=s,wt[X-1]=l,wt}}function Uo(o){var t=(o+"").replace(Ml,function(_){var B=+_;return B<1e-4&&B>-1e-4?0:B}).match(Nl)||[],n=[],a=0,e=0,i=2/3,r=t.length,s=0,l="ERROR: malformed path: "+o,u,p,g,d,c,f,y,w,A,h,L,T,C,k,x,v=function(B,H,N,Y){h=(N-B)/3,L=(Y-H)/3,y.push(B+h,H+L,N-h,Y-L,N,Y)};if(!o||!isNaN(t[0])||isNaN(t[1]))return console.log(l),n;for(u=0;u<r;u++)if(C=c,isNaN(t[u])?(c=t[u].toUpperCase(),f=c!==t[u]):u--,g=+t[u+1],d=+t[u+2],f&&(g+=a,d+=e),u||(w=g,A=d),c==="M")y&&(y.length<8?n.length-=1:s+=y.length,jr(y)),a=w=g,e=A=d,y=[g,d],n.push(y),u+=2,c="L";else if(c==="C")y||(y=[0,0]),f||(a=e=0),y.push(g,d,a+t[u+3]*1,e+t[u+4]*1,a+=t[u+5]*1,e+=t[u+6]*1),u+=6;else if(c==="S")h=a,L=e,(C==="C"||C==="S")&&(h+=a-y[y.length-4],L+=e-y[y.length-3]),f||(a=e=0),y.push(h,L,g,d,a+=t[u+3]*1,e+=t[u+4]*1),u+=4;else if(c==="Q")h=a+(g-a)*i,L=e+(d-e)*i,f||(a=e=0),a+=t[u+3]*1,e+=t[u+4]*1,y.push(h,L,a+(g-a)*i,e+(d-e)*i,a,e),u+=4;else if(c==="T")h=a-y[y.length-4],L=e-y[y.length-3],y.push(a+h,e+L,g+(a+h*1.5-g)*i,d+(e+L*1.5-d)*i,a=g,e=d),u+=2;else if(c==="H")v(a,e,a=g,e),u+=1;else if(c==="V")v(a,e,a,e=g+(f?e-a:0)),u+=1;else if(c==="L"||c==="Z")c==="Z"&&(g=w,d=A,y.closed=!0),(c==="L"||aa(a-g)>.5||aa(e-d)>.5)&&(v(a,e,g,d),c==="L"&&(u+=2)),a=g,e=d;else if(c==="A"){if(k=t[u+4],x=t[u+5],h=t[u+6],L=t[u+7],p=7,k.length>1&&(k.length<3?(L=h,h=x,p--):(L=x,h=k.substr(2),p-=2),x=k.charAt(1),k=k.charAt(0)),T=Zl(a,e,+t[u+1],+t[u+2],+t[u+3],+k,+x,(f?a:0)+h*1,(f?e:0)+L*1),u+=p,T)for(p=0;p<T.length;p++)y.push(T[p]);a=y[y.length-2],e=y[y.length-1]}else console.log(l);return u=y.length,u<6?(n.pop(),u=0):jr(y),n.totalPoints=s+u,n}function Ql(o,t){t===void 0&&(t=1);for(var n=o[0],a=0,e=[n,a],i=2;i<o.length;i+=2)e.push(n,a,o[i],a=(o[i]-n)*t/2,n=o[i],-a);return e}function Bi(o,t){aa(o[0]-o[2])<1e-4&&aa(o[1]-o[3])<1e-4&&(o=o.slice(2));var n=o.length-2,a=+o[0],e=+o[1],i=+o[2],r=+o[3],s=[a,e,a,e],l=i-a,u=r-e,p=o.nonSmooth||[],g=Math.abs(o[n]-a)<.001&&Math.abs(o[n+1]-e)<.001,d,c,f,y,w,A,h,L,T,C,k,x,v,_,B;if(!n)return[a,e,a,e,a,e,a,e];for(g&&(o.push(i,r),i=a,r=e,a=o[n-2],e=o[n-1],o.unshift(a,e),n+=4,p=[0,0].concat(p)),t=t||t===0?+t:1,f=2;f<n;f+=2)if(d=a,c=e,a=i,e=r,i=+o[f+2],r=+o[f+3],!(a===i&&e===r)){if(y=l,w=u,l=i-a,u=r-e,p[f]){s.push(a-(a-d)/4,e-(e-c)/4,a,e,a+(i-a)/4,e+(r-e)/4);continue}A=Sa(y*y+w*w),h=Sa(l*l+u*u),L=Sa(Math.pow(l/h+y/A,2)+Math.pow(u/h+w/A,2)),T=(A+h)*t*.25/L,C=a-(a-d)*(A?T/A:0),k=a+(i-a)*(h?T/h:0),x=a-(C+((k-C)*(A*3/(A+h)+.5)/4||0)),v=e-(e-c)*(A?T/A:0),_=e+(r-e)*(h?T/h:0),B=e-(v+((_-v)*(A*3/(A+h)+.5)/4||0)),s.push(Ut(C+x),Ut(v+B),Ut(a),Ut(e),Ut(k+x),Ut(_+B))}return a!==i||e!==r||s.length<4?s.push(Ut(i),Ut(r),Ut(i),Ut(r)):s.length-=2,s.length===2?s.push(a,e,a,e,a,e):g&&(s.splice(0,6),s.length-=6),s.closed=g,s}function Us(o){zs(o[0])&&(o=[o]);var t="",n=o.length,a,e,i,r;for(e=0;e<n;e++){for(r=o[e],t+="M"+Ut(r[0])+","+Ut(r[1])+" C",a=r.length,i=2;i<a;i++)t+=Ut(r[i++])+","+Ut(r[i++])+" "+Ut(r[i++])+","+Ut(r[i++])+" "+Ut(r[i++])+","+Ut(r[i])+" ";r.closed&&(t+="z")}return t}/*!
 * matrix 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Aa,an,Ki,Xo,On,Do,Fo,Wn,ua="transform",$i=ua+"Origin",Fs,Ks=function(t){var n=t.ownerDocument||t;for(!(ua in t.style)&&("msTransform"in t.style)&&(ua="msTransform",$i=ua+"Origin");n.parentNode&&(n=n.parentNode););if(an=window,Fo=new no,n){Aa=n,Ki=n.documentElement,Xo=n.body,Wn=Aa.createElementNS("http://www.w3.org/2000/svg","g"),Wn.style.transform="none";var a=n.createElement("div"),e=n.createElement("div"),i=n&&(n.body||n.firstElementChild);i&&i.appendChild&&(i.appendChild(a),a.appendChild(e),a.style.position="static",a.style.transform="translate3d(0,0,1px)",Fs=e.offsetParent!==a,i.removeChild(a))}return n},td=function(t){for(var n,a;t&&t!==Xo;)a=t._gsap,a&&a.uncache&&a.get(t,"x"),a&&!a.scaleX&&!a.scaleY&&a.renderTransform&&(a.scaleX=a.scaleY=1e-4,a.renderTransform(1,a),n?n.push(a):n=[a]),t=t.parentNode;return n},Vs=[],Ys=[],ed=function(){return an.pageYOffset||Aa.scrollTop||Ki.scrollTop||Xo.scrollTop||0},ad=function(){return an.pageXOffset||Aa.scrollLeft||Ki.scrollLeft||Xo.scrollLeft||0},Vi=function(t){return t.ownerSVGElement||((t.tagName+"").toLowerCase()==="svg"?t:null)},nd=function o(t){if(an.getComputedStyle(t).position==="fixed")return!0;if(t=t.parentNode,t&&t.nodeType===1)return o(t)},ri=function o(t,n){if(t.parentNode&&(Aa||Ks(t))){var a=Vi(t),e=a?a.getAttribute("xmlns")||"http://www.w3.org/2000/svg":"http://www.w3.org/1999/xhtml",i=a?n?"rect":"g":"div",r=n!==2?0:100,s=n===3?100:0,l={position:"absolute",display:"block",pointerEvents:"none",margin:"0",padding:"0"},u=Aa.createElementNS?Aa.createElementNS(e.replace(/^https/,"http"),i):Aa.createElement(i);return n&&(a?(Do||(Do=o(t)),u.setAttribute("width",.01),u.setAttribute("height",.01),u.setAttribute("transform","translate("+r+","+s+")"),u.setAttribute("fill","transparent"),Do.appendChild(u)):(On||(On=o(t),Object.assign(On.style,l)),Object.assign(u.style,l,{width:"0.1px",height:"0.1px",top:s+"px",left:r+"px"}),On.appendChild(u))),u}throw"Need document and parent."},od=function(t){for(var n=new no,a=0;a<t.numberOfItems;a++)n.multiply(t.getItem(a).matrix);return n},id=function(t){var n=t.getCTM(),a;return n||(a=t.style[ua],t.style[ua]="none",t.appendChild(Wn),n=Wn.getCTM(),t.removeChild(Wn),a?t.style[ua]=a:t.style.removeProperty(ua.replace(/([A-Z])/g,"-$1").toLowerCase())),n||Fo.clone()},rd=function(t,n){var a=Vi(t),e=t===a,i=a?Vs:Ys,r=t.parentNode,s=r&&!a&&r.shadowRoot&&r.shadowRoot.appendChild?r.shadowRoot:r,l,u,p,g,d,c;if(t===an)return t;if(i.length||i.push(ri(t,1),ri(t,2),ri(t,3)),l=a?Do:On,a)e?(p=id(t),g=-p.e/p.a,d=-p.f/p.d,u=Fo):t.getBBox?(p=t.getBBox(),u=t.transform?t.transform.baseVal:{},u=u.numberOfItems?u.numberOfItems>1?od(u):u.getItem(0).matrix:Fo,g=u.a*p.x+u.c*p.y,d=u.b*p.x+u.d*p.y):(u=new no,g=d=0),n&&t.tagName.toLowerCase()==="g"&&(g=d=0),(e||!t.getBoundingClientRect().width?a:r).appendChild(l),l.setAttribute("transform","matrix("+u.a+","+u.b+","+u.c+","+u.d+","+(u.e+g)+","+(u.f+d)+")");else{if(g=d=0,Fs)for(u=t.offsetParent,p=t;p&&(p=p.parentNode)&&p!==u&&p.parentNode;)(an.getComputedStyle(p)[ua]+"").length>4&&(g=p.offsetLeft,d=p.offsetTop,p=0);if(c=an.getComputedStyle(t),c.position!=="absolute"&&c.position!=="fixed")for(u=t.offsetParent;r&&r!==u;)g+=r.scrollLeft||0,d+=r.scrollTop||0,r=r.parentNode;p=l.style,p.top=t.offsetTop-d+"px",p.left=t.offsetLeft-g+"px",p[ua]=c[ua],p[$i]=c[$i],p.position=c.position==="fixed"?"fixed":"absolute",s.appendChild(l)}return l},si=function(t,n,a,e,i,r,s){return t.a=n,t.b=a,t.c=e,t.d=i,t.e=r,t.f=s,t},no=function(){function o(n,a,e,i,r,s){n===void 0&&(n=1),a===void 0&&(a=0),e===void 0&&(e=0),i===void 0&&(i=1),r===void 0&&(r=0),s===void 0&&(s=0),si(this,n,a,e,i,r,s)}var t=o.prototype;return t.inverse=function(){var a=this.a,e=this.b,i=this.c,r=this.d,s=this.e,l=this.f,u=a*r-e*i||1e-10;return si(this,r/u,-e/u,-i/u,a/u,(i*l-r*s)/u,-(a*l-e*s)/u)},t.multiply=function(a){var e=this.a,i=this.b,r=this.c,s=this.d,l=this.e,u=this.f,p=a.a,g=a.c,d=a.b,c=a.d,f=a.e,y=a.f;return si(this,p*e+d*r,p*i+d*s,g*e+c*r,g*i+c*s,l+f*e+y*r,u+f*i+y*s)},t.clone=function(){return new o(this.a,this.b,this.c,this.d,this.e,this.f)},t.equals=function(a){var e=this.a,i=this.b,r=this.c,s=this.d,l=this.e,u=this.f;return e===a.a&&i===a.b&&r===a.c&&s===a.d&&l===a.e&&u===a.f},t.apply=function(a,e){e===void 0&&(e={});var i=a.x,r=a.y,s=this.a,l=this.b,u=this.c,p=this.d,g=this.e,d=this.f;return e.x=i*s+r*u+g||0,e.y=i*l+r*p+d||0,e},o}();function En(o,t,n,a){if(!o||!o.parentNode||(Aa||Ks(o)).documentElement===o)return new no;var e=td(o),i=Vi(o),r=i?Vs:Ys,s=rd(o,n),l=r[0].getBoundingClientRect(),u=r[1].getBoundingClientRect(),p=r[2].getBoundingClientRect(),g=s.parentNode,d=!a&&nd(o),c=new no((u.left-l.left)/100,(u.top-l.top)/100,(p.left-l.left)/100,(p.top-l.top)/100,l.left+(d?0:ad()),l.top+(d?0:ed()));if(g.removeChild(s),e)for(l=e.length;l--;)u=e[l],u.scaleX=u.scaleY=0,u.renderTransform(1,u);return t?c.inverse():c}/*!
 * MotionPathPlugin 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var sd="x,translateX,left,marginLeft,xPercent".split(","),ld="y,translateY,top,marginTop,yPercent".split(","),dd=Math.PI/180,ea,Ws,fn,_i,li,Fr,cd=function(){return ea||typeof window<"u"&&(ea=window.gsap)&&ea.registerPlugin&&ea},$n=function(t,n,a,e){for(var i=n.length,r=e===2?0:e,s=0;s<i;s++)t[r]=parseFloat(n[s][a]),e===2&&(t[r+1]=0),r+=2;return t},yn=function(t,n,a){return parseFloat(t._gsap.get(t,n,a||"px"))||0},Xs=function(t){var n=t[0],a=t[1],e;for(e=2;e<t.length;e+=2)n=t[e]+=n,a=t[e+1]+=a},Kr=function(t,n,a,e,i,r,s,l,u){if(s.type==="cubic")n=[n];else{s.fromCurrent!==!1&&n.unshift(yn(a,e,l),i?yn(a,i,u):0),s.relative&&Xs(n);var p=i?Bi:Ql;n=[p(n,s.curviness)]}return n=r(Js(n,a,s)),Ko(t,a,e,n,"x",l),i&&Ko(t,a,i,n,"y",u),en(n,s.resolution||(s.curviness===0?20:12))},ud=function(t){return t},pd=/[-+\.]*\d+\.?(?:e-|e\+)?\d*/g,Vr=function(t,n,a){var e=En(t),i=0,r=0,s;return(t.tagName+"").toLowerCase()==="svg"?(s=t.viewBox.baseVal,s.width||(s={width:+t.getAttribute("width"),height:+t.getAttribute("height")})):s=n&&t.getBBox&&t.getBBox(),n&&n!=="auto"&&(i=n.push?n[0]*(s?s.width:t.offsetWidth||0):n.x,r=n.push?n[1]*(s?s.height:t.offsetHeight||0):n.y),a.apply(i||r?e.apply({x:i,y:r}):{x:e.e,y:e.f})},Pi=function(t,n,a,e){var i=En(t.parentNode,!0,!0),r=i.clone().multiply(En(n)),s=Vr(t,a,i),l=Vr(n,e,i),u=l.x,p=l.y,g;return r.e=r.f=0,e==="auto"&&n.getTotalLength&&n.tagName.toLowerCase()==="path"&&(g=n.getAttribute("d").match(pd)||[],g=r.apply({x:+g[0],y:+g[1]}),u+=g.x,p+=g.y),g&&(g=r.apply(n.getBBox()),u-=g.x,p-=g.y),r.e=u-s.x,r.f=p-s.y,r},Js=function(t,n,a){var e=a.align,i=a.matrix,r=a.offsetX,s=a.offsetY,l=a.alignOrigin,u=t[0][0],p=t[0][1],g=yn(n,"x"),d=yn(n,"y"),c,f,y;return!t||!t.length?Ro("M0,0L0,0"):(e&&(e==="self"||(c=_i(e)[0]||n)===n?Dn(t,1,0,0,1,g-u,d-p):(l&&l[2]!==!1?ea.set(n,{transformOrigin:l[0]*100+"% "+l[1]*100+"%"}):l=[yn(n,"xPercent")/-100,yn(n,"yPercent")/-100],f=Pi(n,c,l,"auto"),y=f.apply({x:u,y:p}),Dn(t,f.a,f.b,f.c,f.d,g+f.e-(y.x-f.e),d+f.f-(y.y-f.f)))),i?Dn(t,i.a,i.b,i.c,i.d,i.e,i.f):(r||s)&&Dn(t,1,0,0,1,r||0,s||0),t)},Ko=function(t,n,a,e,i,r){var s=n._gsap,l=s.harness,u=l&&l.aliases&&l.aliases[a],p=u&&u.indexOf(",")<0?u:a,g=t._pt=new Ws(t._pt,n,p,0,0,ud,0,s.set(n,p,t));g.u=fn(s.get(n,p,r))||0,g.path=e,g.pp=i,t._props.push(p)},gd=function(t,n){return function(a){return t||n!==1?qs(a,t,n):a}},Zs={version:"3.15.1",name:"motionPath",register:function(t,n,a){ea=t,fn=ea.utils.getUnit,_i=ea.utils.toArray,li=ea.core.getStyleSaver,Fr=ea.core.reverting||function(){},Ws=a},init:function(t,n,a){if(!ea)return console.warn("Please gsap.registerPlugin(MotionPathPlugin)"),!1;(!(typeof n=="object"&&!n.style)||!n.path)&&(n={path:n});var e=[],i=n,r=i.path,s=i.autoRotate,l=i.unitX,u=i.unitY,p=i.x,g=i.y,d=r[0],c=gd(n.start,"end"in n?n.end:1),f,y;if(this.rawPaths=e,this.target=t,this.tween=a,this.styles=li&&li(t,"transform"),(this.rotate=s||s===0)&&(this.rOffset=parseFloat(s)||0,this.radians=!!n.useRadians,this.rProp=n.rotation||"rotation",this.rSet=t._gsap.set(t,this.rProp,this),this.ru=fn(t._gsap.get(t,this.rProp))||0),Array.isArray(r)&&!("closed"in r)&&typeof d!="number"){for(y in d)!p&&~sd.indexOf(y)?p=y:!g&&~ld.indexOf(y)&&(g=y);p&&g?e.push(Kr(this,$n($n([],r,p,0),r,g,1),t,p,g,c,n,l||fn(r[0][p]),u||fn(r[0][g]))):p=g=0;for(y in d)y!==p&&y!==g&&e.push(Kr(this,$n([],r,y,2),t,y,0,c,n,fn(r[0][y])))}else f=c(Js(Ro(n.path),t,n)),en(f,n.resolution),e.push(f),Ko(this,t,n.x||"x",f,"x",n.unitX||"px"),Ko(this,t,n.y||"y",f,"y",n.unitY||"px");a.vars.immediateRender&&this.render(a.progress(),this)},render:function(t,n){var a=n.rawPaths,e=a.length,i=n._pt;if(n.tween._time||!Fr()){for(t>1?t=1:t<0&&(t=0);e--;)Ur(a[e],t,!e&&n.rotate,a[e]);for(;i;)i.set(i.t,i.p,i.path[i.pp]+i.u,i.d,t),i=i._next;n.rotate&&n.rSet(n.target,n.rProp,a[0].angle*(n.radians?dd:1)+n.rOffset+n.ru,n,t)}else n.styles.revert()},getLength:function(t){return en(Ro(t)).totalLength},sliceRawPath:qs,getRawPath:Ro,pointsToSegment:Bi,stringToRawPath:Uo,rawPathToString:Us,transformRawPath:Dn,getGlobalMatrix:En,getPositionOnPath:Ur,cacheRawPathMeasurements:en,convertToPath:function(t,n){return _i(t).map(function(a){return Xl(a,n!==!1)})},convertCoordinates:function(t,n,a){var e=En(n,!0,!0).multiply(En(t));return a?e.apply(a):e},getAlignMatrix:Pi,getRelativePosition:function(t,n,a,e){var i=Pi(t,n,a,e);return{x:i.e,y:i.f}},arrayToRawPath:function(t,n){n=n||{};var a=$n($n([],t,n.x||"x",0),t,n.y||"y",1);return n.relative&&Xs(a),[n.type==="cubic"?a:Bi(a,n.curviness)]}};cd()&&ea.registerPlugin(Zs);zt.registerPlugin(Mt,Ln,Zs);function Dt(){return typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Ta(o){!o||Dt()||zt.fromTo(o,{opacity:0,y:10,scale:.98},{opacity:1,y:0,scale:1,duration:.25,force3D:!0,ease:"power2.out",clearProps:"transform,opacity"})}function Vo(o,t){if(!o||Dt()){t();return}zt.to(o,{opacity:0,y:8,scale:.98,duration:.15,force3D:!0,ease:"power2.in",clearProps:"transform,opacity",onComplete:t})}function md(o,t){if(!o||!t||Dt())return;const n=o.getBoundingClientRect(),a=t.getBoundingClientRect();if(!n.width||!a.width)return;const e=n.left+n.width/2-(a.left+a.width/2),i=n.top+n.height/2-(a.top+a.height/2),r=Math.max(.35,Math.min(1.4,n.width/a.width)),s=Math.max(.35,Math.min(1.4,n.height/a.height));zt.fromTo(t,{x:e,y:i,scaleX:r,scaleY:s,opacity:.7},{x:0,y:0,scaleX:1,scaleY:1,opacity:1,duration:.25,ease:"power3.out",clearProps:"transform,opacity"})}function Yi(o=document,t=".ot-btn-primary, .btn-sub-view, .ot-family-chip"){if(Dt())return;const n=20,a=(e,i,r)=>{let s=i,l=0,u=performance.now();const p=Number(e.dataset.springRaf||0);p&&cancelAnimationFrame(p);const g=d=>{const c=Math.min(.032,(d-u)/1e3);u=d;const f=-200*(s-r)-n*l;if(l+=f*c,s+=l*c,e.style.transform=`scale(${s.toFixed(4)})`,Math.abs(s-r)<.001&&Math.abs(l)<.001){e.style.transform="",delete e.dataset.springRaf;return}e.dataset.springRaf=String(requestAnimationFrame(g))};e.dataset.springRaf=String(requestAnimationFrame(g))};o.querySelectorAll(t).forEach(e=>{e.dataset.springBound!=="1"&&(e.dataset.springBound="1",e.addEventListener("pointerdown",()=>!Dt()&&a(e,1,.94),{passive:!0}),e.addEventListener("pointerup",()=>!Dt()&&a(e,.94,1),{passive:!0}),e.addEventListener("pointerleave",()=>{e.style.transform&&!Dt()&&a(e,.95,1)},{passive:!0}))})}function la(o,t,n){if(o){if(o.dataset.idleHtml||(o.dataset.idleHtml=o.innerHTML),t==="loading"){o.disabled=!0,o.innerHTML='<span style="display:inline-flex;align-items:center;gap:6px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="9" opacity="0.25"/><path d="M21 12a9 9 0 0 0-9-9"/></svg>Menyimpan...</span>',Dt()||zt.fromTo(o,{scale:.97},{scale:1,duration:.2,ease:"power2.out",clearProps:"transform"});return}if(t==="success"){o.innerHTML='<span style="display:inline-flex;align-items:center;gap:6px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><polyline points="20 6 9 17 4 12"/></svg>Tersimpan</span>',Dt()||zt.fromTo(o,{scale:.92},{scale:1,duration:.24,ease:"back.out(2)",clearProps:"transform"});return}o.disabled=!1,o.innerHTML=o.dataset.idleHtml??"Simpan"}}function fd(o,t){const n=new Map;return!o||Dt()||o.querySelectorAll(t).forEach(a=>{a.style.display!=="none"&&n.set(a,a.getBoundingClientRect())}),n}function hd(o){Dt()||o.size===0||o.forEach((t,n)=>{if(n.style.display==="none")return;const a=n.getBoundingClientRect(),e=t.left-a.left,i=t.top-a.top;Math.abs(e)<1&&Math.abs(i)<1||zt.fromTo(n,{x:e,y:i},{x:0,y:0,duration:.25,ease:"power2.out",clearProps:"transform"})})}function bd(o,t){if(!o)return;o.classList.remove("ot-skeleton"),o.removeAttribute("aria-busy");const n=String(Math.max(0,Math.round(t)));if(Dt()){o.textContent=n;return}o.innerHTML=n.split("").map(a=>`<span style="display:inline-block;overflow:hidden;height:1.15em;line-height:1.15em;vertical-align:bottom;"><span class="ot-roll-col" data-digit="${a}" style="display:flex;flex-direction:column;">0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9</span></span>`).join(""),o.querySelectorAll(".ot-roll-col").forEach((a,e)=>{const i=Number(a.dataset.digit||0);zt.fromTo(a,{yPercent:0},{yPercent:-i*10,duration:.45+e*.06,ease:"power3.out"})})}function yd(o,t=".ot-card-tilt"){if(Dt())return;o.querySelectorAll(t).forEach(a=>{const e=zt.quickTo(a,"rotationY",{duration:.25,ease:"power2.out"}),i=zt.quickTo(a,"rotationX",{duration:.25,ease:"power2.out"});zt.set(a,{transformPerspective:850});let r=0,s=0,l=0;a.addEventListener("mousemove",u=>{s=u.clientX,l=u.clientY,!r&&(r=requestAnimationFrame(()=>{r=0;const p=a.getBoundingClientRect();if(!p.width||!p.height)return;const g=(s-p.left)/p.width-.5,d=(l-p.top)/p.height-.5;e(g*5),i(-d*5)}))},{passive:!0}),a.addEventListener("mouseleave",()=>{r&&(cancelAnimationFrame(r),r=0),e(0),i(0)})})}function vd(o){if(Dt())return;o.querySelectorAll(".gorga-stroke-anim path, .gorga-stroke-anim polygon").forEach(n=>{if(!n.getTotalLength)return;const a=n.getTotalLength();zt.fromTo(n,{strokeDasharray:a,strokeDashoffset:a},{strokeDashoffset:0,duration:.8,ease:"power2.out"})})}const di={},Oe=(di==null?void 0:di.VITE_API_BASE_URL)||"http://localhost:5001";async function Se(o,t={},n=2e3){const a=new AbortController,e=window.setTimeout(()=>a.abort(),n);try{return await fetch(o,{...t,signal:a.signal})}finally{window.clearTimeout(e)}}function sn(){const o=localStorage.getItem("token");return!o||o==="offline-demo-token"||o==="undefined"||o==="null"?{}:{Authorization:`Bearer ${o}`}}function ca(o){try{const t=localStorage.getItem(o);if(!t)return[];const n=JSON.parse(t);return Array.isArray(n)?n:[]}catch{return[]}}function z(o){return String(o??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const xd='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function Jo(o,t){if(!o||t.key!=="Tab")return!1;const n=Array.from(o.querySelectorAll(xd)).filter(r=>r.getClientRects().length>0||r===document.activeElement);if(n.length===0)return!1;const a=n[0],e=n[n.length-1],i=document.activeElement;return!i||!o.contains(i)?(t.preventDefault(),(t.shiftKey?e:a).focus(),!0):t.shiftKey&&i===a?(t.preventDefault(),e.focus(),!0):!t.shiftKey&&i===e?(t.preventDefault(),a.focus(),!0):!1}function io(o,t){if(!o||!t)return null;const n=t.trim().toLowerCase();if(!n)return null;const a=o.children||o._children||[];for(const e of a){if((e.fullName||"").toLowerCase().includes(n))return e;const i=io(e,t);if(i)return i}return null}function Zo(o,t,n=0){if(!o||!t||t<=0)return o;const a=Number(o.generationLevel||n+1),e=o.children||o._children||[];return a>=t?{...o,children:[],_children:void 0}:{...o,children:e.map(i=>Zo(i,t,n+1))}}let Ra=null,So=!1,hn=null;function Yo(){Ra=null,hn=null}function kd(o){const t=new Map;let n=null;return o.forEach(a=>t.set(a.id,{...a,children:[]})),o.forEach(a=>{const e=t.get(a.id),i=a.parentIdRaw||a.parentId;if(i){const r=t.get(i);r&&r.children.push(e)}else n=e}),n}function Yr(o){return String(o??"").toLowerCase().replace(/sidabungke/g,"sidabukke").replace(/\bompung\b/g,"ompu").replace(/\bop\.\s*/g,"ompu ").replace(/\ba\.\s*/g,"amang ").replace(/oo/g,"u").replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim()}function ka(o,t){const n=Yr(t);if(!n)return!0;const a=Yr(o);if(a.includes(n))return!0;const e=n.split(" ").filter(Boolean);return e.length>1&&e.every(i=>a.includes(i))}async function Xe(o=!1){if(o&&(Ra=null),!o&&Ra)return window.dispatchEvent(new CustomEvent("tarombo:data-source",{detail:{isLiveServer:So}})),{rootData:Ra,isLiveServer:So};if(!o&&hn)return hn;const t=window.location.hostname.includes("github.io"),n="/Tarombo_Sidabukke_App/seed.json",a=(async()=>{if(!t)try{const r=await Se(`${Oe}/api/genealogy/tree`,{headers:sn()},2e3);if(r.ok){const s=await r.json();if(s!=null&&s.data)return Ra=s.data,So=!0,window.dispatchEvent(new CustomEvent("tarombo:data-source",{detail:{isLiveServer:!0}})),{rootData:Ra,isLiveServer:!0}}}catch{}const e=await Se(n,{},4e3);if(!e.ok)throw new Error(`Gagal memuat data dari ${n}`);const i=await e.json();return Ra=Array.isArray(i)?kd(i):i.data||i,So=!1,window.dispatchEvent(new CustomEvent("tarombo:data-source",{detail:{isLiveServer:!1}})),{rootData:Ra,isLiveServer:!1}})();hn=a;try{return await a}finally{hn===a&&(hn=null)}}function wd(){return localStorage.getItem("tarombo_lang")==="id"?"id":"batak"}function q(o,t){return wd()==="id"?t:o}const Sd={'.ot-nav-guest [data-target="view-dashboard"]':{batak:"Bona",id:"Beranda"},'.ot-nav-guest [data-anchor="sec-cabang"]':{batak:"Dangka",id:"Cabang"},'.ot-nav-guest [data-anchor="sec-sejarah"]':{batak:"Turiturian",id:"Sejarah"},'.ot-nav-guest [data-anchor="sec-ajukan"]':{batak:"Pangidoan",id:"Ajukan Data"},'.ot-nav-guest [data-target="view-tree"]':{batak:"Bagan Tarombo",id:"Bagan Silsilah"},'.ot-nav-auth [data-target="view-dashboard"]':{batak:"Barita & Bona",id:"Dashboard"},'.ot-nav-auth [data-target="view-tree"]':{batak:"Isi Tarombo",id:"Isi Silsilah"},'.ot-nav-auth [data-target="view-sejarah"]':{batak:"Turiturian",id:"Sejarah"},'.ot-nav-auth [data-target="view-gallery"]':{batak:"Gombar & Pustaha",id:"Galeri & Naskah"},"#btn-guest-login span":{batak:"Bongot Tu Akun",id:"Masuk Akun"},"#btn-dropdown-meeting":{batak:"Role & Token Pendaftaran",id:"Role & Token Registrasi"},"#btn-dropdown-gallery":{batak:"Gombar & Pustaha",id:"Galeri & Naskah"},"#btn-dropdown-settings":{batak:"Paraturan",id:"Pengaturan"},"#btn-pill-logout":{batak:"Haruar sian Akun",id:"Keluar Akun"},"#ot-center-brand":{batak:"Bungka Bagan Tarombo Raja Sidabukke",id:"Buka Bagan Silsilah Raja Sidabukke",attr:"title"},"#master-banner-title":{batak:"Bagan Tarombo Ni Raja Sidabukke",id:"Bagan Silsilah Raja Sidabukke"},"#master-banner-desc":{batak:"Seret kanvas manang pangke panah di keyboard laho manulusuri dangka ni pinompar",id:"Seret kanvas atau gunakan tombol panah keyboard untuk menelusuri cabang keturunan"},"#input-tree-search":{batak:"Lului goar ni tokoh... (/)",id:"Cari nama tokoh... (/)",attr:"placeholder"},'.btn-sub-view[data-view="tree"]':{batak:"Grafik",id:"Grafik"},'.btn-sub-view[data-view="list"]':{batak:"Daftar",id:"Daftar"},'.btn-sub-view[data-view="generation"]':{batak:"Sundut",id:"Generasi"},'.btn-sub-view[data-view="table"]':{batak:"Tabel",id:"Tabel"},"#btn-tree-expand-all":{batak:"Bungka Sude",id:"Buka Semua"},"#btn-tree-collapse-all":{batak:"Tutup",id:"Tutup Semua"},"#btn-tree-center-root":{batak:"Pusat",id:"Pusat"},"#btn-tree-focus-mode":{batak:"Fokus",id:"Fokus"},"#btn-tree-export-svg":{batak:"Ekspor SVG",id:"Ekspor SVG"},"#btn-tree-export-png":{batak:"Ekspor PNG",id:"Ekspor PNG"},"#btn-tree-fullscreen":{batak:"Layar Gok",id:"Layar Penuh"},"#btn-open-partuturon":{batak:"Cek Partuturon",id:"Cek Partuturon"},"#btn-reset-tree-filters":{batak:"Reset Filter",id:"Reset Filter"},"#btn-export-csv":{batak:"Ekspor CSV",id:"Ekspor CSV"},"#btn-print-view":{batak:"Cetak",id:"Cetak"},"#btn-copy-share-link":{batak:"Bagihon",id:"Bagikan"},"#partuturon-modal-title":{batak:"Cek Partuturon / Martutur",id:"Kalkulator Hubungan Kekerabatan"},"#partuturon-lbl-a":{batak:"Tokoh Parjolo (A)",id:"Tokoh Pertama (A)"},"#partuturon-lbl-b":{batak:"Tokoh Paduahon (B)",id:"Tokoh Kedua (B)"},"#partuturon-filter-a":{batak:"Lului goar tokoh A...",id:"Filter nama tokoh A...",attr:"placeholder"},"#partuturon-filter-b":{batak:"Lului goar tokoh B...",id:"Filter nama tokoh B...",attr:"placeholder"},"#btn-copy-partuturon":{batak:"Salin Hasil Partuturon",id:"Salin Hasil Kekerabatan"},"#gal-search-input":{batak:"Lului judul / tokoh...",id:"Cari judul / tokoh...",attr:"placeholder"},"#btn-detail-copy-tutur":{batak:"Salin Tutur",id:"Salin Bio"},"#btn-detail-focus-tree":{batak:"Lacak di Bagan",id:"Fokus di Bagan"},"#btn-detail-partuturon":{batak:"Partuturon",id:"Cek Kekerabatan"},"#btn-detail-download-card":{batak:"Unduh Kartu",id:"Unduh Kartu"},"#btn-open-edit-member":{batak:"Pature Data / Koreksi",id:"Koreksi / Edit Data"},"#btn-close-detail":{batak:"Tutup",id:"Tutup"},"#btn-cancel-edit":{batak:"Batal",id:"Batal"},"#btn-cancel-add":{batak:"Batal",id:"Batal"},"#btn-open-author-info":{batak:"Bona & Panyusun",id:"Sumber & Penyusun"},"#dashboard-huta-title":{batak:"Rami Ni Bona Pasogit (Top Huta)",id:"Sebaran Kampung Asal (Top Huta)"},"#dashboard-spotlight-title":{batak:"Sorotan Ompu Sadarion",id:"Sorotan Tokoh Hari Ini"},"#btn-spotlight-shuffle":{batak:"Ganti Tokoh",id:"Acak Tokoh"},"#btn-spotlight-open":{batak:"Bungka di Bagan",id:"Lihat di Bagan"},"#btn-open-shortcuts":{batak:"Pintasan ?",id:"Pintasan ?"},"#shortcuts-modal-title":{batak:"Pintasan Keyboard",id:"Pintasan Keyboard"},'#master-branch-filter option[value=""]':{batak:"Sude Dangka (Raja Sinalin)",id:"Semua Cabang (Raja Sinalin)"},'#master-gen-filter option[value="0"]':{batak:"Sude Sundut",id:"Semua Generasi"},'#master-status-filter option[value="all"]':{batak:"Sude Status",id:"Semua Status"},'#master-status-filter option[value="alive"]':{batak:"Mangolu Dope",id:"Masih Hidup"},'#master-status-filter option[value="deceased"]':{batak:"Nunga Monding",id:"Sudah Wafat"},'#gal-filter-category option[value="all"]':{batak:"Sude Kategori",id:"Semua Kategori"},'#gal-filter-category option[value="foto_leluhur"]':{batak:"Gombar Ni Ompu",id:"Foto Leluhur"},'#gal-filter-category option[value="prasasti"]':{batak:"Batu Prasasti Tugu",id:"Prasasti Tugu"},'#gal-filter-category option[value="surat_1950"]':{batak:"Surat Parpadanan 1950",id:"Surat Parpadanan 1950"},'#gal-filter-category option[value="acara_adat"]':{batak:"Ulaon Adat / Pesta",id:"Acara Adat / Pesta"},'#add-gender option[value="MALE"]':{batak:"Baoa (Laki-laki)",id:"Laki-laki"},'#add-gender option[value="FEMALE"]':{batak:"Boru-boru (Perempuan)",id:"Perempuan"},'#add-is-alive option[value="true"]':{batak:"Mangolu Dope",id:"Masih Hidup"},'#add-is-alive option[value="false"]':{batak:"Nunga Monding",id:"Sudah Wafat"},"#dash-history-search":{batak:"Lului goar tokoh...",id:"Cari nama tokoh...",attr:"placeholder"},"#view-dashboard .ot-page-title":{batak:"Barita Singkat & Turiturian Raja Sidabukke",id:"Ringkasan & Sejarah Raja Sidabukke"},"#view-dashboard .ot-page-subtitle":{batak:"Ringkasan ni pinompar Raja Sinalin, tolu dangka ompu bolon, dohot turiturian adat Batak Toba",id:"Ringkasan keturunan Raja Sinalin, tiga cabang leluhur utama, dan sejarah adat Batak Toba"},"#dashboard-main-banner h2":{batak:"Tugu & Bona Pasogit di Samosir",id:"Tugu & Kampung Halaman di Samosir"},"#dash-cta-tree":{batak:"Bungka Isi Tarombo",id:"Buka Isi Silsilah"},"#dash-cta-gallery":{batak:"Gombar & Pustaha",id:"Galeri & Naskah"},"#dashboard-branch-box h3":{batak:"Rami Ni Pomparan Mangihut Tolu Ompu",id:"Sebaran Keturunan Berdasarkan Tiga Cabang"},"#dashboard-history-box h3":{batak:"Riwayat Paturehon & Usulan Tarombo",id:"Riwayat Pembaruan & Usulan Silsilah"},"#dash-meeting-title":{batak:"Role & Token Pendaftaran",id:"Role & Token Registrasi"},"#dash-role-label":{batak:"Role Akun",id:"Role Akun"},"#dash-meeting-role-label":{batak:"Verifikasi WhatsApp",id:"Verifikasi WhatsApp"},"#dash-meeting-token-label":{batak:"Token Undangan Pendaftaran",id:"Token Undangan Registrasi"},"#dash-session-token-label":{batak:"Token Sesi",id:"Token Sesi"},"#btn-copy-meeting-token":{batak:"Salin",id:"Salin"},"#btn-copy-session-token":{batak:"Salin",id:"Salin"},"#view-gallery .ot-page-title":{batak:"Gombar & Pustaha Naskah",id:"Galeri & Arsip Dokumen Naskah"},"#view-gallery .ot-page-subtitle":{batak:"Inventaris gombar ompu, prasasti batu tugu, surat parpadanan 1950, dohot dokumentasi ulaon adat",id:"Inventaris foto leluhur, prasasti batu tugu, surat parpadanan 1950, dan dokumentasi adat"},"#btn-upload-photo":{batak:"Tambai Gombar / Naskah",id:"Tambah Foto / Naskah"},"#gal-modal-title":{batak:"Tambai Gombar Ompu & Naskah",id:"Tambah Foto Leluhur & Naskah"},"#gal-lbl-category":{batak:"Tujuan / Kategori Arsip",id:"Tujuan / Kategori Arsip"},"#gal-lbl-title":{batak:"Goar / Barita Naskah",id:"Judul / Keterangan Arsip"},"#gal-lbl-person":{batak:"Tokoh / Ompu Terkait",id:"Tokoh / Leluhur Terkait"},"#gal-lbl-year":{batak:"Taon / Inganan",id:"Tahun / Lokasi"},"#gal-lbl-file":{batak:"Pillit Gombar (JPG / PNG / WebP)",id:"Pilih Foto / Gambar (JPG / PNG / WebP)"},"#btn-submit-gallery":{batak:"Simpan tu Galeri",id:"Simpan ke Galeri"},"#btn-cancel-upload-gallery":{batak:"Batal",id:"Batal"},"#view-settings .ot-page-title":{batak:"Paraturan Akun & Sistem",id:"Pengaturan Akun & Sistem"},"#view-settings .ot-page-subtitle":{batak:"Atur identitas pomparan, sandi akun, hata ni aplikasi, dohot rupa visual",id:"Kelola identitas keluarga, keamanan kata sandi, bahasa aplikasi, dan tema tampilan"},"#settings-data-title":{batak:"Data & Cache Tarombo",id:"Data & Cache Silsilah"},"#settings-data-desc":{batak:"Segarkan cache silsilah sian server manang ekspor cadangan data lokal tu file JSON.",id:"Segarkan cache silsilah dari server atau ekspor cadangan data lokal ke file JSON."},"#btn-refresh-tree-cache":{batak:"Segarkan Cache Tarombo",id:"Segarkan Cache Silsilah"},"#btn-export-local-backup":{batak:"Ekspor Cadangan JSON",id:"Ekspor Cadangan JSON"},"#btn-import-local-backup":{batak:"Impor Cadangan JSON",id:"Impor Cadangan JSON"},"#lbl-auth-identifier":{batak:"Goar Pangkeon / Email",id:"Username atau Email"},"#lbl-auth-password":{batak:"Hata Sandi",id:"Kata Sandi"},"#lbl-reg-token":{batak:"Token Undangan Role (Molo Adong)",id:"Token Undangan Role (Opsional)"},"#lbl-reg-password":{batak:"Hata Sandi",id:"Kata Sandi"},"#cmd-palette-input":{batak:"Lului tokoh tarombo, halaman, manang aksi...",id:"Cari tokoh silsilah, halaman, atau aksi...",attr:"placeholder"},"#yv-btn-open-tree":{batak:"Bungka Bagan Tarombo",id:"Buka Bagan Silsilah"},"#yv-btn-scroll-about":{batak:"Parsiajari Bona Ni Marga",id:"Pelajari Asal-Usul Marga"},"#sec-cabang .ot-section-title":{batak:"Tolu Dangka Utama Ni Raja Sinalin",id:"Tiga Cabang Utama Raja Sinalin"},"#sec-sejarah .ot-section-title":{batak:"Kronologi 7 Babak & Kamus Tutur",id:"Kronologi 7 Babak & Kamus Istilah"},"#yv-btn-submit-claim":{batak:"Tongos Pangidoan Tu Pengurus",id:"Kirim Pengajuan ke Pengurus"},'.ot-mobile-slot[data-target="view-tree"] span':{batak:"Bagan",id:"Bagan"},'.ot-mobile-slot[data-target="view-dashboard"] span':{batak:"Bona",id:"Beranda"},'.ot-mobile-slot[data-target="view-gallery"] span':{batak:"Galeri",id:"Galeri"},'.ot-mobile-slot[data-target="view-settings"] span':{batak:"Paraturan",id:"Atur"},"#btn-mobile-account span":{batak:"Profil",id:"Profil"}};function Ed(o,t){if(o.querySelector(".ot-sidabukke-red")||o.children.length===0&&t.includes("Sidabukke")){o.innerHTML=z(t).replace(/Sidabukke/g,'<span class="ot-sidabukke-red">Sidabukke</span>');return}if(o.children.length===0){o.textContent=t;return}const n=Array.from(o.childNodes).filter(e=>{var i;return e.nodeType===Node.TEXT_NODE&&((i=e.textContent)==null?void 0:i.trim())});if(n.length>0){const e=n[n.length-1];e.textContent=` ${t}`;return}const a=o.querySelector("span:not(.ui-icon)");a&&(a.textContent=t)}function Qs(o){document.documentElement.lang=o==="id"?"id":"bbc",Object.entries(Sd).forEach(([p,g])=>{document.querySelectorAll(p).forEach(d=>{const c=o==="id"?g.id:g.batak;g.attr==="placeholder"&&d instanceof HTMLInputElement?d.placeholder=c:g.attr==="title"?d.setAttribute("title",c):Ed(d,c)})});const t=document.querySelectorAll("#dashboard-stats-grid .ot-kpi-label"),n=["Torop Ni Pomparan","Rongkanan Sundut","Pangidoan Paturehon","Naskah Sah Parpadanan"],a=["Total Keturunan","Jumlah Generasi","Usulan Pembaruan","Naskah Sah Parpadanan"];t.forEach((p,g)=>{n[g]&&(p.textContent=o==="id"?a[g]:n[g])});const e=document.querySelectorAll("#dashboard-stats-grid .ot-kpi-note"),i=["Sude ruas naung tarsurat","Rongkanan sundut na aktif","Pangidoan paturehon tarombo","Sah hombar tu prasasti"],r=["Total anggota terdata","Tingkatan generasi aktif","Usulan pembaruan silsilah","Terverifikasi prasasti"];e.forEach((p,g)=>{i[g]&&(p.textContent=o==="id"?r[g]:i[g])});const s=document.querySelectorAll("#modal-shortcuts .ot-shortcut-row span"),l=["Lului Tokoh di Bagan Tarombo","Bungka Daftar Pintasan","Tutup Modal / Hapus Fokus","Geser Kanvas Tarombo","Pabalga / Paetek Kanvas","Reset Zoom & Posisi Kanvas"],u=["Cari Tokoh di Bagan Tarombo","Buka Daftar Pintasan","Tutup Modal / Bersihkan Fokus","Geser Kanvas Tarombo","Zoom In / Out Kanvas","Reset Zoom & Posisi Kanvas"];s.forEach((p,g)=>{l[g]&&(p.textContent=o==="id"?u[g]:l[g])})}function Ad(){const o=`
    <div id="ot-splash-screen" class="ot-splash-screen" aria-hidden="true">
      <div class="ot-splash-inner">
        <div id="ot-splash-tugu-slot" class="ot-splash-tugu-slot"></div>
        <div class="ot-splash-caption">
          <strong>Tarombo Raja <span class="ot-sidabukke-red">Sidabukke</span></strong>
          <span class="font-batak">ᯖᯒᯔᯬ᯲ᯅᯬ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
        </div>
        <button id="btn-skip-splash" type="button" class="ot-btn-secondary" style="height: 32px; border-radius: 9999px; font-size: 11.5px; padding: 0 14px;">Bungka Tarombo &rsaquo;</button>
      </div>
    </div>
    <div id="ot-scroll-progress"></div>
    <div id="ot-shell" class="ot-shell ot-guest-mode">
      <!-- MAIN SHELL TANPA SIDEBAR -->

      <!-- MAIN COLUMN -->
      <div class="ot-main-column">
        <!-- 2-SIDED FLOATING HEADER CAPSULES (LEFT NAV + RIGHT CONTROLS) -->
        <header class="ot-header-bar">
          <div class="ot-header-inner">
            <!-- ZONA KIRI: FLOATING GLASSY CAPSULE NAVIGATION -->
            <div class="ot-header-left">
              <button id="btn-mobile-drawer" class="ot-hamburger-btn" type="button" title="Bungka Menu Navigasi" aria-label="Bungka Menu Navigasi">
                <svg class="ui-icon" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>

              <div class="ot-header-left-pill">
                <!-- Menu Saat Belum Login (Guest Mode) -->
                <nav class="ot-header-nav ot-nav-guest" aria-label="Navigasi Tamu">
                  <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Bona</button>
                  <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-cabang" type="button">Dangka</button>
                  <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-sejarah" type="button">Turiturian</button>
                  <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-ajukan" type="button">Pangidoan</button>
                  <button class="nav-pill-btn" data-target="view-tree" type="button">Bagan Tarombo</button>
                  <span class="ot-nav-indicator"></span>
                </nav>

                <!-- Menu Saat Sudah Login (Authenticated Mode) -->
                <nav class="ot-header-nav ot-nav-auth" aria-label="Navigasi Anggota">
                  <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Barita &amp; Bona</button>
                  <button class="nav-pill-btn" data-target="view-tree" type="button">Isi Tarombo</button>
                  <button class="nav-pill-btn" data-target="view-sejarah" type="button">Turiturian</button>
                  <button class="nav-pill-btn" data-target="view-gallery" type="button">Gombar &amp; Pustaha</button>
                  <span class="ot-nav-indicator"></span>
                </nav>
              </div>
            </div>

            <!-- ZONA KANAN: CONTROL ACTIONS -->
            <div class="ot-header-right">
              <div class="ot-header-controls-pill">
                <!-- Global Command Palette Trigger (Cmd/Ctrl+K) -->
                <button id="btn-open-cmd-palette" class="ot-btn-ghost" type="button" title="Lului Hatop (Cmd/Ctrl+K)" aria-label="Bungka Command Palette" style="height: 28px; padding: 0 9px; font-size: 11.5px; border-radius: 9999px; gap: 6px;">
                  <svg class="ui-icon" style="width: 13px; height: 13px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <kbd class="ot-kbd" style="font-size: 10px; padding: 1px 5px;">⌘K</kbd>
                </button>
                <!-- Language Switcher -->
                <div class="ot-lang-menu">
                  <button id="btn-lang-dropdown" class="ot-lang-btn" type="button" title="Pillit Hata Ni Aplikasi" aria-label="Pillit Hata">
                    <svg class="ui-icon" style="width: 13px; height: 13px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                    <span id="ot-lang-badge">BATAK</span>
                    <svg class="ui-icon" style="width: 11px; height: 11px;" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>
                  <div id="lang-dropdown-menu" class="ot-lang-dropdown">
                    <button class="ot-lang-option active" data-lang="batak" type="button">Hata Batak Toba</button>
                    <button class="ot-lang-option" data-lang="id" type="button">Bahasa Indonesia</button>
                  </div>
                </div>

                <!-- Light/Dark Mode Switcher -->
                <button id="btn-quick-theme" class="ot-theme-switch" type="button" title="Ganti Rupa Visual" aria-label="Ganti Rupa Visual">
                  <span id="ot-theme-icon" class="ot-theme-switch-pill">
                    <svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                  </span>
                </button>

                <!-- Guest Login Button -->
                <button id="btn-guest-login" class="ot-btn-primary" type="button" style="height: 30px; border-radius: 9999px; padding: 0 12px;">
                  <svg class="ui-icon" viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" y1="12" x2="3" y2="12"></line></svg>
                  <span>Bongot Tu Akun</span>
                </button>

                <!-- Authenticated User Menu -->
                <div id="pill-user-wrapper" class="pill-user-menu" style="display: none;">
                  <button id="btn-pill-user" class="pill-user-btn" type="button" style="height: 30px; background: var(--bg-card);">
                    <div id="pill-avatar-initial" class="pill-user-avatar">P</div>
                    <span id="pill-user-name">Pomparan</span>
                    <span id="ot-pill-notif-dot" class="ot-notif-dot" title="Adong usulan paimahon Admin"></span>
                    <svg class="ui-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </button>

                  <div id="pill-user-dropdown" class="pill-dropdown-box">
                    <div style="padding: 6px 8px 8px; border-bottom: 1px solid var(--border-color); margin-bottom: 4px;">
                      <strong id="dropdown-info-name" style="display:block; font-size: 12px; color: var(--text-main);">Goar Akun</strong>
                      <small id="dropdown-info-role" style="color: var(--accent-red); font-size: 11px; font-weight: 500;">Ruas Pomparan</small>
                    </div>
                    <button id="btn-dropdown-meeting" class="dropdown-btn" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      Role &amp; Token Registrasi
                    </button>
                    <button id="btn-dropdown-gallery" class="dropdown-btn" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
                      Galeri &amp; Naskah
                    </button>
                    <button id="btn-dropdown-settings" class="dropdown-btn" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                      Paraturan
                    </button>
                    <button id="btn-pill-logout" class="dropdown-btn logout" type="button">
                      <svg class="ui-icon" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                      Haruar sian Akun
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- MOBILE / TABLET DRAWER -->
        <div id="ot-drawer-backdrop" class="ot-drawer-backdrop"></div>
        <aside id="ot-mobile-drawer" class="ot-mobile-drawer" aria-label="Menu Navigasi Seluler">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
            <strong class="font-heritage" style="font-size: 14px; color: var(--text-main);">Tarombo <span class="ot-sidabukke-red">Sidabukke</span></strong>
            <button id="btn-close-drawer" type="button" aria-label="Tutup Menu" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
          </div>
          <nav class="ot-nav-guest" style="flex-direction: column; gap: 6px;">
            <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Bona</button>
            <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-cabang" type="button">Dangka</button>
            <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-sejarah" type="button">Turiturian</button>
            <button class="nav-pill-btn ot-anchor-btn" data-anchor="sec-ajukan" type="button">Pangidoan</button>
            <button class="nav-pill-btn" data-target="view-tree" type="button">Bagan Tarombo</button>
          </nav>
          <nav class="ot-nav-auth" style="flex-direction: column; gap: 6px;">
            <button class="nav-pill-btn active" data-target="view-dashboard" type="button">Barita &amp; Bona</button>
            <button class="nav-pill-btn" data-target="view-tree" type="button">Isi Tarombo</button>
            <button class="nav-pill-btn" data-target="view-sejarah" type="button">Turiturian</button>
            <button class="nav-pill-btn" data-target="view-gallery" type="button">Gombar &amp; Pustaha</button>
          </nav>
        </aside>

        <!-- VIEWPORT -->
        <main class="app-viewport">
          <!-- ELECTRON-STYLE STANDALONE CENTER TUGU LOGO + 6 KIRI & 6 KANAN BATAK ICONS -->
          <div class="ot-electron-showcase">
            <div class="ot-electron-stage">
              <div class="ot-batak-orbit ot-batak-orbit-left" aria-hidden="true">
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 11v8h14v-8"/><path d="M10 19v-5h4v5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><path d="M12 12c0-1.5 1.5-2.5 3-2.5 2.5 0 4 2 4 4.5 0 3.5-3 6-7 6-4.5 0-8-3.5-8-8 0-5.5 4.5-9.5 10-9.5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><path d="M4 5h12a3 3 0 0 1 3 3v11H7a3 3 0 0 0-3 3V5z"/><line x1="8" y1="9" x2="15" y2="9"/><line x1="8" y1="13" x2="15" y2="13"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><path d="M2 12c3-5 7-5 10 0s7 5 10 0"/><path d="M2 17c3-5 7-5 10 0s7 5 10 0"/><circle cx="12" cy="6" r="2"/></svg>
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><path d="M12 3v18M5 8l7-5 7 5M6 16l6 5 6-5"/></svg>
              </div>

              <button id="ot-center-brand" class="ot-center-brand" data-target="view-tree" type="button" title="Bungka Bagan Tarombo Raja Sidabukke">
                <div id="ot-tugu-header-slot" class="ot-center-tugu-slot"></div>
                <div class="ot-center-brand-text">
                  <strong>Tarombo <span class="ot-sidabukke-red">Sidabukke</span></strong>
                  <span class="font-batak">ᯖᯒᯔᯬ᯲ᯅᯬ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
                </div>
              </button>

              <div class="ot-batak-orbit ot-batak-orbit-right" aria-hidden="true">
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><circle cx="12" cy="6" r="2.5"/><circle cx="6" cy="17" r="2.5"/><circle cx="18" cy="17" r="2.5"/><line x1="10.5" y1="8.2" x2="7.5" y2="14.8"/><line x1="13.5" y1="8.2" x2="16.5" y2="14.8"/><line x1="8.5" y1="17" x2="15.5" y2="17"/></svg>
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><path d="M4 17h16v3H4z"/><path d="M5 17l3-9 4 5 4-5 3 9"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><polyline points="8 7 12 11 16 7"/><polyline points="8 13 12 17 16 13"/></svg>
                <svg class="ot-batak-float-icon ot-icon-lg" viewBox="0 0 24 24"><circle cx="12" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 7v5M12 12H6v5M12 12h6v5"/></svg>
                <svg class="ot-batak-float-icon ot-icon-sm" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/></svg>
                <svg class="ot-batak-float-icon ot-icon-md" viewBox="0 0 24 24"><path d="M7 20V7l5-4 5 4v13"/><line x1="4" y1="20" x2="20" y2="20"/><line x1="12" y1="10" x2="12" y2="20"/></svg>
              </div>
            </div>
          </div>

          <!-- VIEW 1: BAGAN TAROMBO -->
          <section id="view-tree" class="app-main-section" style="display: none;">
            <div class="ot-page-header">
              <div>
                <span class="font-batak" style="display: block; font-size: 12px; color: var(--accent-red); margin-bottom: 4px;">ᯅᯎᯉ᯲ ᯖᯒᯔᯬ᯲ᯅᯬ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
                <h1 id="master-banner-title" class="ot-page-title">Bagan Tarombo Ni Raja <span class="ot-sidabukke-red">Sidabukke</span></h1>
                <p id="master-banner-desc" class="ot-page-subtitle">Seret kanvas manang pangke panah di keyboard laho manulusuri dangka ni pinompar</p>
              </div>
              <span id="master-banner-tag" class="ot-status-badge">
                <span class="ot-live-dot-wrap"><span class="ot-live-dot-ping"></span><span class="ot-live-dot-core"></span></span>
                <span id="master-banner-subtag">Bagan Tarombo Interaktif · LIVE</span>
              </span>
            </div>

            <div id="tree-master-subbar" class="ot-toolbar">
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <select id="master-branch-filter" class="ot-select" aria-label="Pillit dangka ni Ompu">
                  <option value="">Sude Dangka (Raja Sinalin)</option>
                  <option value="Dukit Talun">Op. Dukit Talun</option>
                  <option value="Guru Marsait Lipan">Op. Guru Marsait Lipan</option>
                  <option value="Ni Unggul">Op. Ni Unggul</option>
                </select>

                <select id="master-gen-filter" class="ot-select" aria-label="Pillit sundut">
                  <option value="0">Sude Sundut</option>
                  <option value="1">Sahat Sundut G1</option>
                  <option value="2">Sahat Sundut G2</option>
                  <option value="3">Sahat Sundut G3</option>
                  <option value="4">Sahat Sundut G4</option>
                  <option value="5">Sahat Sundut G5</option>
                  <option value="6">Sahat Sundut G6</option>
                  <option value="7">Sahat Sundut G7</option>
                  <option value="8">Sahat Sundut G8</option>
                  <option value="9">Sahat Sundut G9</option>
                  <option value="10">Sahat Sundut G10</option>
                </select>

                <select id="master-status-filter" class="ot-select" aria-label="Pillit status ngolu">
                  <option value="all">Sude Status</option>
                  <option value="alive">Mangolu Dope</option>
                  <option value="deceased">Nunga Monding</option>
                </select>

                <div class="ot-search-box" style="position: relative;">
                  <svg class="ui-icon" style="color: var(--text-muted); width: 14px; height: 14px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                  <input id="input-tree-search" type="text" placeholder="Lului goar ni tokoh... (/)" autocomplete="off" />
                  <button id="btn-tree-search" type="button" title="Lului tokoh">
                    <svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
                  </button>
                  <div id="ot-search-autocomplete" class="ot-search-autocomplete" role="listbox"></div>
                </div>

                <div id="ot-search-match-nav" class="ot-search-match-nav" style="display: none;">
                  <button id="btn-search-prev" type="button" class="ot-btn-ghost" title="Hasil sabolumnya" style="height: 26px; width: 26px; padding: 0;">&lsaquo;</button>
                  <span id="ot-search-match-count" style="font-family: var(--font-mono); font-size: 11px; padding: 0 4px;">0/0</span>
                  <button id="btn-search-next" type="button" class="ot-btn-ghost" title="Hasil mangihut" style="height: 26px; width: 26px; padding: 0;">&rsaquo;</button>
                </div>

                <button id="btn-reset-tree-filters" type="button" class="ot-btn-secondary" style="display: none; height: 34px; padding: 0 11px; font-size: 12px; color: var(--accent-red); border-color: rgba(157, 41, 41, 0.35);">Reset Filter</button>
              </div>

              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <div class="ot-tree-action-group">
                  <button id="btn-open-partuturon" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Cek Partuturon</button>
                  <button id="btn-export-csv" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Ekspor CSV</button>
                  <button id="btn-print-view" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Cetak</button>
                  <button id="btn-copy-share-link" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 11px; font-size: 12px;">Bagikan</button>
                </div>
                <div class="ot-segmented-group">
                  <button type="button" class="btn-sub-view active" data-view="tree">Grafik</button>
                  <button type="button" class="btn-sub-view" data-view="list">Daftar</button>
                  <button type="button" class="btn-sub-view" data-view="generation">Sundut</button>
                  <button type="button" class="btn-sub-view" data-view="table">Tabel</button>
                </div>
              </div>
            </div>

            <div id="tree-render-workspace" style="width: 100%; position: relative;">
              <div id="container-tree-graphic" class="ot-tree-canvas">
                <!-- Heritage Branch Network Legend -->
                <div class="ot-branch-legend" aria-label="Tanda Dangka Tarombo">
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #171717;"></span>bona · Raja Sinalin</span>
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #9D2929;"></span>op-dukit-talun</span>
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #C69B52;"></span>op-marsait-lipan</span>
                  <span class="ot-branch-pill"><span class="ot-branch-pill-dot" style="background: #3B5B75;"></span>op-ni-unggul</span>
                </div>

                <!-- Tree Controls Dock Inside Canvas -->
                <div class="ot-tree-controls-dock" aria-label="Kontrol Bagan Tarombo">
                  <button id="btn-tree-expand-all" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Bungka sude dangka">Bungka Sude</button>
                  <button id="btn-tree-collapse-all" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Tutup dangka">Tutup</button>
                  <button id="btn-tree-center-root" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Pusat tu Raja Sinalin">Pusat</button>
                  <button id="btn-tree-focus-mode" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Mode Fokus Garis Ompu">Fokus</button>
                  <button id="btn-tree-export-svg" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px; color: var(--accent-red);" title="Simpan bagan tarombo tu file SVG">Ekspor SVG</button>
                  <button id="btn-tree-export-png" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Simpan bagan tarombo tu file PNG resolusi tinggi">Ekspor PNG</button>
                  <button id="btn-tree-fullscreen" type="button" class="ot-btn-ghost" style="height: 28px; padding: 0 9px; font-size: 11.5px;" title="Mode Layar Penuh Kanvas">Layar Penuh</button>
                </div>

                <!-- Bottom Left Breadcrumb & Server Mode Pill -->
                <div class="ot-tree-bottom-dock" aria-label="Jalur Ompu dohot Status Server">
                  <span id="ot-tree-source-badge" style="display: inline-flex; align-items: center; gap: 5px; font-weight: 600; color: var(--text-main);">
                    <span id="ot-tree-source-dot" style="width: 6px; height: 6px; border-radius: 9999px; background: var(--accent-gold);"></span>
                    <span id="ot-tree-source-text">Mode Arsip Offline</span>
                  </span>
                  <span style="color: var(--border-strong);">·</span>
                  <span id="ot-tree-breadcrumb" style="color: var(--text-muted);">Raja Sinalin</span>
                </div>

                <div id="tree-hover-tooltip">
                  <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; border-bottom: 1px solid var(--border-color); padding-bottom: 8px; gap: 10px;">
                    <strong id="tt-name" class="font-editorial" style="color: var(--text-main); font-size: 17px; font-weight: 700; line-height: 1.2;">-</strong>
                    <span id="tt-gen" style="font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; color: var(--accent-red); background: var(--accent-red-soft); padding: 2px 7px; border-radius: 6px; white-space: nowrap;">-</span>
                  </div>
                  <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 11.5px; margin-bottom: 10px;">
                    <div style="background: var(--bg-subtle); padding: 7px 9px; border-radius: 8px;">
                      <span style="display: block; font-size: 10px; color: var(--text-muted); margin-bottom: 2px;">Parripean</span>
                      <span id="tt-spouse" style="font-weight: 600; color: var(--text-main);">-</span>
                    </div>
                    <div style="background: var(--bg-subtle); padding: 7px 9px; border-radius: 8px;">
                      <span style="display: block; font-size: 10px; color: var(--text-muted); margin-bottom: 2px;">Huta</span>
                      <span id="tt-origin" style="font-weight: 600; color: var(--text-main);">-</span>
                    </div>
                  </div>
                  <div id="tt-notes-box" style="color: var(--text-secondary); border-top: 1px solid var(--border-color); padding-top: 8px; font-size: 11.5px; line-height: 1.5;">-</div>
                </div>

                <div class="ot-zoom-dock">
                  <button id="btn-zoom-in" type="button" title="Perbesar">+</button>
                  <span id="ot-zoom-pct" class="ot-zoom-pct">68%</span>
                  <button id="btn-zoom-out" type="button" title="Perkecil">−</button>
                  <button id="btn-zoom-reset" type="button" title="Reset posisi">Fit</button>
                </div>

                <div id="ot-tree-minimap" class="ot-tree-minimap" title="Klik laho manggeser kanvas">
                  <svg id="ot-minimap-svg" viewBox="0 0 160 110">
                    <g id="ot-minimap-nodes"></g>
                    <rect id="ot-minimap-viewport" x="10" y="10" width="40" height="30" rx="2"></rect>
                  </svg>
                </div>

                <svg id="genealogy-svg" style="width: 100%; height: 100%;"></svg>
              </div>

              <div id="container-tree-list" style="display: none; width: 100%;"></div>
              <div id="container-tree-gen" style="display: none; width: 100%;"></div>
              <div id="container-tree-table" style="display: none; width: 100%;"></div>
            </div>
          </section>

          <!-- VIEW 2: BARITA & SEJARAH / LANDING PAGE YOVELA -->
          <section id="view-dashboard" class="app-main-section" style="display: flex;">
            <div class="ot-page-header">
              <div>
                <span class="font-batak" style="display: block; font-size: 12px; color: var(--accent-red); margin-bottom: 4px;">ᯅᯒᯪᯖ ᯑᯬᯂᯬᯖ᯲ ᯘᯩᯐᯒᯂ᯲</span>
                <h1 class="ot-page-title">Barita Singkat &amp; Turiturian Raja <span class="ot-sidabukke-red">Sidabukke</span></h1>
                <p class="ot-page-subtitle">Ringkasan ni pinompar Raja Sinalin, tolu dangka ompu bolon, dohot turiturian adat Batak Toba</p>
              </div>
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <span id="dash-data-source-pill" class="ot-status-badge" style="background: var(--bg-subtle); color: var(--text-secondary);">
                  <span id="dash-data-source-dot" style="width: 7px; height: 7px; border-radius: 99px; background: var(--accent-gold); display: inline-block;"></span>
                  <span id="dash-data-source-label">Arsip Lokal (Seed)</span>
                </span>
                <button id="btn-sync-data" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 10px; font-size: 11.5px; border-radius: 999px;" title="Sinkronkan ulang data dari server">Sinkronkan</button>
                <span id="dashboard-parpadanan-badge" class="ot-status-badge">
                  <span class="ot-live-dot-wrap"><span class="ot-live-dot-ping"></span><span class="ot-live-dot-core"></span></span>
                  Naskah Parpadanan 1950 · LIVE
                </span>
              </div>
            </div>

            <div id="dashboard-main-banner" class="ot-dash-bento-banner">
              <div class="ot-dash-banner-main">
                <div id="dashboard-tugu-showcase" class="ot-dash-tugu-showcase"></div>
                <div>
                  <span style="font-family: var(--font-mono); font-size: 10.5px; font-weight: 600; color: var(--accent-red); text-transform: uppercase; letter-spacing: 0.06em;">Bona Pasogit · Samosir</span>
                  <h2 style="margin: 4px 0 6px; font-size: 18px; font-weight: 700; color: var(--text-main);">Tugu &amp; Bona Pasogit di Samosir</h2>
                  <p style="margin: 0; font-size: 13px; line-height: 1.65; color: var(--text-secondary);">
                    Raja <span class="ot-sidabukke-red">Sidabukke</span> marbona pasogit di pulo Samosir. Marhite anakna <strong>Raja Sinalin</strong>, tubu ma tolu ompu bolon: <strong>Op. Dukit Talun</strong>, <strong>Op. Guru Marsait Lipan</strong>, dohot <strong>Op. Ni Unggul</strong>.
                  </p>
                </div>
              </div>
              <div class="ot-dash-banner-actions">
                <button id="dash-cta-tree" type="button" class="ot-btn-primary" style="height: 36px; border-radius: 10px; font-size: 12.5px;">Bungka Isi Silsilah</button>
                <button id="dash-cta-gallery" type="button" class="ot-btn-secondary" style="height: 36px; border-radius: 10px; font-size: 12.5px;">Galeri &amp; Naskah</button>
              </div>
            </div>

            <div id="dashboard-stats-grid" class="ot-kpi-grid">
              <div id="kpi-card-members" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng tabel sude tokoh">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Torop Ni Pomparan</span>
                  <span class="ot-kpi-batak-badge" title="Pustaha Pomparan">
                    <span class="font-batak">ᯇ</span>
                  </span>
                </div>
                <h3 id="stat-total-members" class="ot-kpi-value ot-skeleton" aria-busy="true">&nbsp;</h3>
                <span class="ot-kpi-note">Total anggota terdata</span>
              </div>
              <div id="kpi-card-generations" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng sude sundut">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Rongkanan Sundut</span>
                  <span class="ot-kpi-batak-badge ot-batak-gold" title="Sundut Gorga">
                    <span class="font-batak">ᯘ</span>
                  </span>
                </div>
                <h3 id="stat-total-generations" class="ot-kpi-value ot-skeleton" aria-busy="true">&nbsp;</h3>
                <span class="ot-kpi-note">Tingkatan generasi aktif</span>
              </div>
              <div id="kpi-card-claims" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng riwayat usulan">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Pangidoan Paturehon</span>
                  <span class="ot-kpi-batak-badge ot-batak-blue" title="Pangidoan Tutur">
                    <span class="font-batak">ᯖ</span>
                  </span>
                </div>
                <h3 id="stat-total-claims" class="ot-kpi-value ot-skeleton" aria-busy="true">&nbsp;</h3>
                <span class="ot-kpi-note">Usulan pembaruan silsilah</span>
              </div>
              <div id="kpi-card-parpadanan" class="ot-kpi-card" role="button" tabindex="0" style="cursor: pointer;" title="Klik laho mamereng galeri dohot naskah">
                <div class="ot-kpi-head">
                  <span class="ot-kpi-label">Naskah Sah Parpadanan</span>
                  <span class="ot-kpi-batak-badge ot-batak-emerald" title="Bindu Matoga">
                    <svg class="ui-icon" viewBox="0 0 24 24"><polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5"/><circle cx="12" cy="12" r="2.4"/></svg>
                  </span>
                </div>
                <h3 id="stat-total-values" class="ot-kpi-value">100%</h3>
                <span class="ot-kpi-note">Terverifikasi prasasti</span>
              </div>
            </div>

            <div id="dashboard-mid-grid" class="ot-dash-bento-mid">
              <div id="dashboard-branch-box" class="ot-card" style="gap: 18px; padding: 26px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <div>
                    <h3 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Rami Ni Pomparan Mangihut Tolu Ompu</h3>
                    <span style="font-size: 11.5px; color: var(--text-muted);">Klik dangka laho mambungka bagan tarombo</span>
                  </div>
                  <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted);">3 Dangka Bolon</span>
                </div>
                <div style="display: flex; flex-direction: column; gap: 14px; font-size: 12.5px;">
                  <button type="button" class="ot-branch-jump-row" data-branch="Dukit Talun">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                      <span style="color: var(--text-main); font-weight: 600;">1. Dangka Op. Dukit Talun &rsaquo;</span>
                      <strong id="badge-branch-1" style="font-family: var(--font-mono); color: var(--accent-red);">-</strong>
                    </div>
                    <div style="width:100%; height:8px; background: var(--bg-subtle); border-radius:99px; overflow:hidden;">
                      <div id="bar-branch-1" style="height:100%; width:0%; background: var(--accent-red); border-radius:99px; transition: width 0.6s ease;"></div>
                    </div>
                  </button>
                  <button type="button" class="ot-branch-jump-row" data-branch="Guru Marsait Lipan">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                      <span style="color: var(--text-main); font-weight: 600;">2. Dangka Op. Guru Marsait Lipan &rsaquo;</span>
                      <strong id="badge-branch-2" style="font-family: var(--font-mono); color: var(--accent-gold);">-</strong>
                    </div>
                    <div style="width:100%; height:8px; background: var(--bg-subtle); border-radius:99px; overflow:hidden;">
                      <div id="bar-branch-2" style="height:100%; width:0%; background: var(--accent-gold); border-radius:99px; transition: width 0.6s ease;"></div>
                    </div>
                  </button>
                  <button type="button" class="ot-branch-jump-row" data-branch="Ni Unggul">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 6px;">
                      <span style="color: var(--text-main); font-weight: 600;">3. Dangka Op. Ni Unggul &rsaquo;</span>
                      <strong id="badge-branch-3" style="font-family: var(--font-mono); color: var(--accent-emerald);">-</strong>
                    </div>
                    <div style="width:100%; height:8px; background: var(--bg-subtle); border-radius:99px; overflow:hidden;">
                      <div id="bar-branch-3" style="height:100%; width:0%; background: var(--accent-emerald); border-radius:99px; transition: width 0.6s ease;"></div>
                    </div>
                  </button>
                </div>
              </div>

              <!-- DISTRIBUSI SUNDUT G1-G7 & MINI GALERI PREVIEW -->
              <div id="dashboard-sundut-box" class="ot-card" style="gap: 16px; padding: 26px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <h3 id="dashboard-sundut-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Distribusi Sundut</h3>
                  <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯘᯮᯉ᯲ᯑᯮᯖ᯲</span>
                </div>
                <div id="dashboard-sundut-bars" class="ot-sundut-mini-chart"></div>
                <div style="border-top: 1px solid var(--border-color); padding-top: 12px; display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <div id="dashboard-gallery-mini" class="ot-gallery-mini-strip"></div>
                  <button id="btn-dash-open-gallery" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 10px; font-size: 11px; border-radius: 8px; flex-shrink: 0;">Galeri &rsaquo;</button>
                </div>
              </div>
            </div>

            <div id="dashboard-huta-spotlight-grid" class="ot-dash-bento-mid">
              <div class="ot-card" style="gap: 14px; padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <h3 id="dashboard-huta-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Sebaran Bona Pasogit (Top Huta)</h3>
                  <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯂᯮᯖ</span>
                </div>
                <div id="dashboard-huta-bars" style="display: flex; flex-direction: column; gap: 8px;">
                  <div class="ot-skeleton" style="height: 26px; width: 100%;"></div>
                  <div class="ot-skeleton" style="height: 26px; width: 85%;"></div>
                  <div class="ot-skeleton" style="height: 26px; width: 70%;"></div>
                </div>
              </div>
              <div class="ot-card" style="gap: 14px; padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <h3 id="dashboard-spotlight-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Sorotan Ompu Sadarion</h3>
                  <div style="display: flex; gap: 6px;">
                    <button id="btn-spotlight-shuffle" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Ganti Tokoh</button>
                    <button id="btn-spotlight-open" type="button" class="ot-btn-primary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Bungka di Bagan</button>
                  </div>
                </div>
                <div id="dashboard-spotlight-card" class="ot-spotlight-card">
                  <div class="ot-skeleton" style="height: 80px; width: 100%;"></div>
                </div>
              </div>
            </div>

            <div id="dashboard-history-box" class="ot-table-card">
              <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 18px 22px; border-bottom: 1px solid var(--border-color);">
                <div>
                  <h3 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main);">Riwayat Paturehon &amp; Usulan Tarombo</h3>
                  <span style="color: var(--text-muted); font-size: 12px;">Catatan pembaruan data dan verifikasi pengurus</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                  <span id="dash-history-count" class="ot-status-badge" style="font-family: var(--font-mono); font-size: 11px;">-</span>
                  <input id="dash-history-search" type="text" class="ot-input" style="height: 30px; width: 170px; font-size: 11.5px; border-radius: 9999px;" placeholder="Lului goar tokoh..." />
                  <div class="ot-segmented-group" id="dash-history-filters">
                    <button type="button" class="btn-hist-filter active" data-status="all">Sude</button>
                    <button type="button" class="btn-hist-filter" data-status="pending">Paimahon</button>
                    <button type="button" class="btn-hist-filter" data-status="approved">Dipaloas</button>
                    <button type="button" class="btn-hist-filter" data-status="rejected">Ditolak</button>
                  </div>
                </div>
              </div>
              <div class="ot-table-scroll">
                <table class="ot-table">
                  <thead>
                    <tr>
                      <th>Tikki</th>
                      <th>Goar Tokoh</th>
                      <th>Hatorangan</th>
                      <th>Na Pangidohon</th>
                      <th style="text-align: right;">Status</th>
                    </tr>
                  </thead>
                  <tbody id="dashboard-history-body">
                    <tr class="dashboard-row-hover">
                      <td>26 Okt 2026</td>
                      <td style="font-weight: 600; color: var(--text-main);">Op. Dukit Talun</td>
                      <td>Penyelarasan urutan pomparan hombar tu batu ginjang prasasti 1982</td>
                      <td>Pengurus Parsadaan</td>
                      <td style="text-align: right;"><span class="ot-dash-status-pill approved">Dipaloas</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div id="history-timeline-container" style="width: 100%;"></div>
          </section>

          <!-- SECTION: HALAMAN SEJARAH & TURITURIAN (KHUSUS LOGIN) -->
          <section id="view-sejarah" class="app-main-section" style="display: none;">
            <div id="sejarah-view-container" style="width: 100%;"></div>
          </section>

          <!-- VIEW 3: GALERI & NASKAH -->
          <section id="view-gallery" class="app-main-section" style="display: none;">
            <div class="ot-page-header">
              <div>
                <h1 class="ot-page-title">Galeri &amp; Arsip Dokumen Naskah</h1>
                <p class="ot-page-subtitle">Inventaris prasasti batu tugu parningotan, surat parpadanan 1950, dan dokumentasi tokoh</p>
              </div>
              <button id="btn-upload-photo" class="ot-btn-primary" type="button">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="2" x2="12" y2="15"></line></svg>
                Tambai Gombar / Naskah
              </button>
            </div>

            <div class="ot-toolbar" style="margin-bottom: 4px;">
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <select id="gal-filter-category" class="ot-select" aria-label="Filter kategori galeri">
                  <option value="all">Sude Kategori</option>
                  <option value="Foto Ompu / Tokoh">Foto Ompu / Tokoh</option>
                  <option value="Prasasti & Tugu">Prasasti &amp; Tugu</option>
                  <option value="Naskah Parpadanan">Naskah Parpadanan</option>
                  <option value="Dokumentasi Ulaon Adat">Dokumentasi Ulaon Adat</option>
                </select>
                <input id="gal-search-input" type="text" class="ot-input" style="height: 36px; width: 210px;" placeholder="Lului judul / tokoh..." />
              </div>
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <span id="ot-gallery-count" class="ot-status-badge" style="font-family: var(--font-mono);"></span>
                <div class="ot-segmented-group" id="gal-view-mode-group">
                  <button type="button" class="btn-gal-mode active" data-gal-mode="grid">Grid</button>
                  <button type="button" class="btn-gal-mode" data-gal-mode="table">Tabel</button>
                </div>
              </div>
            </div>

            <div id="gallery-grid-container" class="ot-gallery-grid"></div>

            <div id="gallery-table-card" class="ot-table-card" style="display: none;">
              <div class="ot-table-scroll">
                <table class="ot-table">
                  <thead>
                    <tr>
                      <th style="width: 52px;">No</th>
                      <th style="width: 96px;">Gombar</th>
                      <th>Barita Naskah / Dokumen</th>
                      <th>Keterangan Tokoh</th>
                      <th style="width: 140px;">Na Mambaen</th>
                      <th style="width: 96px; text-align: right;">Aksi</th>
                    </tr>
                  </thead>
                  <tbody id="table-archive-body"></tbody>
                </table>
              </div>
            </div>
          </section>

          <!-- VIEW 4: PARATURAN -->
          <section id="view-settings" class="app-main-section" style="display: none;">
            <div class="ot-page-header">
              <div>
                <h1 class="ot-page-title">Paraturan Akun &amp; Sistem</h1>
                <p class="ot-page-subtitle">Kelola identitas pomparan, keamanan kata sandi, bahasa aplikasi, dan tema tampilan</p>
              </div>
            </div>

            <div class="ot-settings-grid">
              <div class="ot-card">
                <h2 style="margin: 0 0 16px; font-size: 15px; font-weight: 600; color: var(--text-main); border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">Profil Pomparan &amp; Haundulon Akun</h2>
                <form id="form-user-settings" style="display: flex; flex-direction: column; gap: 14px;">
                  <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div>
                      <label class="ot-label" for="set-fullname">Goar Lengkap</label>
                      <input type="text" id="set-fullname" class="ot-input" style="width: 100%;" required>
                    </div>
                    <div>
                      <label class="ot-label" for="set-username">Username</label>
                      <input type="text" id="set-username" class="ot-input" style="width: 100%;">
                    </div>
                  </div>
                  <div>
                    <label class="ot-label" for="set-phone">Nomor WhatsApp</label>
                    <input type="text" id="set-phone" class="ot-input" style="width: 100%;" placeholder="0812xxxxxxxx">
                  </div>
                  <div>
                    <label class="ot-label" for="set-password-old">Sandi Na Leleng</label>
                    <input type="password" id="set-password-old" class="ot-input" style="width: 100%;" placeholder="Isi hanya jika ingin mengubah kata sandi">
                  </div>
                  <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                    <div>
                      <label class="ot-label" for="set-password-new">Sandi Imbaru</label>
                      <input type="password" id="set-password-new" class="ot-input" style="width: 100%;" placeholder="Kosongkan jika tetap">
                    </div>
                    <div>
                      <label class="ot-label" for="set-password-confirm">Pangulahi Sandi Imbaru</label>
                      <input type="password" id="set-password-confirm" class="ot-input" style="width: 100%;" placeholder="Ulangi sandi baru">
                    </div>
                  </div>
                  <button type="submit" class="ot-btn-primary" style="align-self: flex-start;">Simpan Paturehon Akun</button>
                </form>
              </div>

              <div class="ot-card" style="gap: 16px;">
                <h2 style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main); border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">Hata &amp; Rupa Visual</h2>
                <div>
                  <label class="ot-label" for="select-lang">Hata Ni Aplikasi</label>
                  <select id="select-lang" class="ot-select" style="width: 100%;">
                    <option value="batak" selected>Hata Batak (Toba)</option>
                    <option value="id">Bahasa Indonesia</option>
                  </select>
                </div>
                <div>
                  <label class="ot-label" for="select-theme">Rupa Visual (Tema)</label>
                  <select id="select-theme" class="ot-select" style="width: 100%;">
                    <option value="normal" selected>Tiur — Oat Milk Editorial (Light)</option>
                    <option value="dark">Golap — Deep Forest (Dark)</option>
                  </select>
                </div>
                <div>
                  <label class="ot-label" for="select-accessibility-mode">Aksesibilitas Natua-tua (Ukuran Teks &amp; Kontras)</label>
                  <select id="select-accessibility-mode" class="ot-select" style="width: 100%;">
                    <option value="normal" selected>Standar (Normal)</option>
                    <option value="elder">Mode Lansia — Teks Besar &amp; Kontras Tinggi</option>
                  </select>
                </div>
              </div>

              <div class="ot-card" style="gap: 14px;">
                <h2 id="settings-data-title" style="margin: 0; font-size: 15px; font-weight: 600; color: var(--text-main); border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">Data &amp; Cache Tarombo</h2>
                <p id="settings-data-desc" style="margin: 0; font-size: 12.5px; color: var(--text-muted); line-height: 1.55;">Segarkan cache silsilah sian server manang ekspor cadangan data lokal tu file JSON.</p>
                <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                  <button id="btn-refresh-tree-cache" type="button" class="ot-btn-secondary">Segarkan Cache Tarombo</button>
                  <button id="btn-export-local-backup" type="button" class="ot-btn-primary">Ekspor Cadangan JSON</button>
                  <button id="btn-import-local-backup" type="button" class="ot-btn-secondary">Impor Cadangan JSON</button>
                  <input id="input-import-local-backup" type="file" accept="application/json,.json" style="display: none;" />
                </div>
              </div>
            </div>
          </section>

          <footer class="ot-footer">
            <div>&copy; 2026 <strong>Punguan Raja <span class="ot-sidabukke-red">Sidabukke</span> Dohot Boruna</strong></div>
            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
              <span>Diramoti dohot hormat tu sude Pomparan Raja <span class="ot-sidabukke-red">Sidabukke</span></span>
              <button id="btn-open-shortcuts" type="button" class="ot-btn-ghost" style="height: 26px; padding: 0 8px; font-size: 11px;">Pintasan ?</button>
              <button id="btn-open-author-info" type="button" class="ot-btn-ghost" style="height: 26px; padding: 0 8px; font-size: 11px; color: var(--accent-red);">Sumber &amp; Penyusun</button>
            </div>
          </footer>
        </main>
      </div>
    </div>

    <!-- MOBILE BOTTOM NAVIGATION: KIRI BAGAN | TENGAH BONA/GALERI/PARATURAN | KANAN PROFIL -->
    <nav class="ot-mobile-nav" aria-label="Navigasi seluler">
      <button class="ot-mobile-slot" data-target="view-tree" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline></svg>
        <span>Bagan</span>
      </button>
      <button class="ot-mobile-slot active" data-target="view-dashboard" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
        <span>Bona</span>
      </button>
      <button class="ot-mobile-slot ot-auth-only" data-target="view-gallery" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
        <span>Galeri</span>
      </button>
      <button class="ot-mobile-slot ot-auth-only" data-target="view-settings" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4"></path></svg>
        <span>Paraturan</span>
      </button>
      <button id="btn-mobile-account" class="ot-mobile-slot" type="button">
        <svg class="ui-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>Profil</span>
      </button>
    </nav>

    <!-- 1. MODAL DETAIL TOKOH -->
    <div id="modal-member-detail" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="detail-name" aria-hidden="true">
      <div class="modal-box-animated">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; gap: 11px;">
            <div id="detail-avatar" class="ot-detail-avatar" aria-hidden="true">RS</div>
            <div>
              <h3 id="detail-name" style="margin: 0; color: var(--text-main); font-size: 17px; font-weight: 600;">-</h3>
              <small id="detail-alias" style="color: var(--text-muted); font-size: 12px;"></small>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            <span id="detail-status" style="font-size: 11px; padding: 3px 8px; border-radius: 99px; font-weight: 500;">-</span>
            <button id="btn-close-detail-x" type="button" aria-label="Tutup Detail Tokoh" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer; line-height: 1;">&times;</button>
          </div>
        </div>

        <div id="detail-view-mode">
          <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12.5px; margin-bottom: 14px;">
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-muted);">Sundut / Generasi</span>
              <strong id="detail-gen" style="font-family: var(--font-mono);">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-muted);">Parripean (Istri / Boru)</span>
              <strong id="detail-spouse">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-muted);">Huta / Bona Pasogit</span>
              <strong id="detail-origin">-</strong>
            </div>
          </div>

          <div>
            <span class="ot-label">Turi-turian &amp; Barita</span>
            <div id="detail-notes" style="font-size: 12.5px; line-height: 1.55; background: var(--bg-input); padding: 10px 12px; border-radius: var(--radius-sm); border: 1px solid var(--border-color); color: var(--text-secondary);"></div>
          </div>

          <div id="detail-family-links" class="ot-detail-family-links"></div>

          <div style="display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap;">
            <button id="btn-detail-copy-tutur" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Salin Tutur</button>
            <button id="btn-detail-focus-tree" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Lacak di Bagan</button>
            <button id="btn-detail-partuturon" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Cek Tutur</button>
            <button id="btn-detail-download-card" class="ot-btn-secondary" type="button" style="flex: 1; height: 34px; font-size: 12px;">Unduh Kartu</button>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 8px;">
            <button id="btn-open-edit-member" class="ot-btn-primary" type="button" style="flex: 1;">Pature Data / Koreksi</button>
            <button id="btn-close-detail" class="ot-btn-secondary" type="button" style="flex: 1;">Tutup</button>
          </div>
        </div>

        <form id="form-edit-member" style="display: none; flex-direction: column; gap: 10px;">
          <input type="hidden" id="edit-member-id">
          <div>
            <label class="ot-label" for="edit-proposer">Goar &amp; No. WA Muna</label>
            <input type="text" id="edit-proposer" class="ot-input" style="width: 100%;" placeholder="Goar Muna / No. WA">
          </div>
          <div>
            <label class="ot-label" for="edit-spouse">Parripean (Istri / Boru aha)</label>
            <input type="text" id="edit-spouse" class="ot-input" style="width: 100%;" placeholder="Contoh: Boru Sinaga sian Urat">
          </div>
          <div>
            <label class="ot-label" for="edit-origin">Huta / Bona Pasogit</label>
            <input type="text" id="edit-origin" class="ot-input" style="width: 100%;" placeholder="Contoh: Tomok, Samosir">
          </div>
          <div>
            <label class="ot-label" for="edit-notes">Alasan Paturehon / Hatorangan Tutur</label>
            <textarea id="edit-notes" rows="3" class="ot-textarea" style="width: 100%;" placeholder="Suratkon data na sintong"></textarea>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 4px;">
            <button type="submit" class="ot-btn-primary" style="flex: 1; background: var(--accent-emerald);">Tongos Pangidoan</button>
            <button type="button" id="btn-cancel-edit" class="ot-btn-secondary" style="flex: 1;">Batal</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 2. MODAL TAMBAH POMPARAN -->
    <div id="modal-add-member" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-label="Tambai Pomparan / Sundut Imbaru" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 440px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <strong style="font-size: 14.5px; color: var(--text-main);">Tambai Pomparan / Sundut Imbaru</strong>
          <button id="btn-close-add-modal" type="button" aria-label="Tutup Form Tambah Pomparan" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <form id="form-add-member" style="display: flex; flex-direction: column; gap: 12px;">
          <input type="hidden" id="add-parent-id">
          <div style="background: var(--bg-input); border: 1px solid var(--border-color); border-radius: var(--radius-sm); padding: 10px 12px; font-size: 12px;">
            <span style="color: var(--text-muted);">Amang / Ompu Pangkal:</span>
            <strong id="add-parent-name" style="color: var(--accent-red); margin-left: 4px;">-</strong>
          </div>
          <div>
            <label class="ot-label" for="add-fullname">Goar Lengkap Tokoh</label>
            <input type="text" id="add-fullname" class="ot-input" style="width: 100%;" required minlength="2" placeholder="Contoh: Gindo Sidabukke">
          </div>
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label class="ot-label" for="add-tarombo-name">Goar Tutur / Panggilan</label>
              <input type="text" id="add-tarombo-name" class="ot-input" style="width: 100%;" placeholder="Contoh: Op. Ni Unggul II">
            </div>
            <div>
              <label class="ot-label" for="add-generation">Sundut (Generasi Pa)</label>
              <input type="number" id="add-generation" class="ot-input" style="width: 100%;" required min="1" max="30">
            </div>
          </div>
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label class="ot-label" for="add-gender">Jenis Kelamin</label>
              <select id="add-gender" class="ot-select" style="width: 100%;">
                <option value="MALE" selected>Baoa (Laki-laki)</option>
                <option value="FEMALE">Boru (Perempuan)</option>
              </select>
            </div>
            <div>
              <label class="ot-label" for="add-is-alive">Status Ngolu</label>
              <select id="add-is-alive" class="ot-select" style="width: 100%;">
                <option value="true" selected>Mangolu Dope (Hidup)</option>
                <option value="false">Nunga Marujung Ngolu (Wafat)</option>
              </select>
            </div>
          </div>
          <div>
            <label class="ot-label" for="add-spouse">Parripean (Istri / Boru aha)</label>
            <input type="text" id="add-spouse" class="ot-input" style="width: 100%;" placeholder="Contoh: Boru Simbolon sian Pangururan">
          </div>
          <div>
            <label class="ot-label" for="add-origin">Huta / Bona Pasogit</label>
            <input type="text" id="add-origin" class="ot-input" style="width: 100%;" placeholder="Contoh: Tomok, Samosir">
          </div>
          <div style="display: flex; gap: 8px; margin-top: 4px;">
            <button type="submit" class="ot-btn-primary" style="flex: 1; background: var(--accent-emerald);">Simpan &amp; Sinkronhon</button>
            <button type="button" id="btn-cancel-add" class="ot-btn-secondary" style="flex: 1;">Batal</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 3. MODAL AUTH (OVERTHINKER WEB UI ENGINEER — LINEAR / VERCEL STYLE) -->
    <div id="modal-auth" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-label="Portal Pomparan Sidabukke" aria-hidden="true">
      <div class="modal-box-animated ot-auth-card">
        <div class="ot-auth-header">
          <div class="ot-auth-brand">
            <div class="ot-logo-circle" style="width: 40px; height: 40px; padding: 6px;">
              <img src="./logo-siluet.svg" alt="Logo Tarombo" />
            </div>
            <div>
              <h3 class="ot-auth-title">Portal Pomparan <span class="ot-sidabukke-red">Sidabukke</span></h3>
              <p class="ot-auth-subtitle">Akses dashboard silsilah, galeri naskah, dan usulan tutur</p>
            </div>
          </div>
          <button id="btn-close-auth" type="button" aria-label="Tutup Portal Akun" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer; line-height: 1;">&times;</button>
        </div>

        <div class="ot-auth-tabs">
          <button id="tab-btn-login" class="ot-auth-tab active" type="button">Bongot Akun</button>
          <button id="tab-btn-register" class="ot-auth-tab" type="button">Daftar Akun Imbaru</button>
        </div>

        <div id="auth-inline-error" class="ot-auth-error" role="alert"></div>

        <form id="form-auth" style="display: flex; flex-direction: column; gap: 14px;">
          <div>
            <label id="lbl-auth-identifier" class="ot-label" for="auth-identifier">Username atau Email</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </span>
              <input type="text" id="auth-identifier" class="ot-input ot-input-with-icon" required placeholder="Masukkan username atau email" autocomplete="username">
            </div>
          </div>

          <div>
            <label id="lbl-auth-password" class="ot-label" for="auth-password">Kata Sandi</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </span>
              <input type="password" id="auth-password" class="ot-input ot-input-with-icon" required placeholder="••••••••" autocomplete="current-password">
              <button id="btn-toggle-auth-pass" class="ot-pass-toggle" type="button" title="Tampilkan atau sembunyikan kata sandi" aria-label="Toggle password visibility">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
            </div>
          </div>

          <button id="btn-submit-login" type="submit" class="ot-btn-primary ot-auth-submit">Mambongoti Akun</button>
        </form>

        <form id="form-register" style="display: none; flex-direction: column; gap: 12px;">
          <div>
            <label class="ot-label" for="reg-fullname">Goar Lengkap</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              </span>
              <input type="text" id="reg-fullname" class="ot-input ot-input-with-icon" required placeholder="Contoh: Gindo Sidabukke">
            </div>
          </div>

          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label class="ot-label" for="reg-username">Username</label>
              <input type="text" id="reg-username" class="ot-input" style="width: 100%; height: 40px; border-radius: 10px;" required minlength="3" placeholder="username">
            </div>
            <div>
              <label class="ot-label" for="reg-phone">Nomor WhatsApp (Verifikasi WA)</label>
              <input type="text" id="reg-phone" class="ot-input" style="width: 100%; height: 40px; border-radius: 10px;" required minlength="9" placeholder="0812xxxxxxx">
            </div>
          </div>
          <div>
            <label id="lbl-reg-token" class="ot-label" for="reg-token">Token Undangan Role (Opsional)</label>
            <input type="text" id="reg-token" class="ot-input" style="width: 100%; height: 40px; border-radius: 10px;" placeholder="Kosongkan untuk Anggota, atau masukkan token">
          </div>

          <div>
            <label id="lbl-reg-password" class="ot-label" for="reg-password">Kata Sandi</label>
            <div class="ot-input-wrap">
              <span class="ot-input-icon">
                <svg class="ui-icon" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </span>
              <input type="password" id="reg-password" class="ot-input ot-input-with-icon" required minlength="6" placeholder="Minimal 6 karakter" autocomplete="new-password">
              <button id="btn-toggle-reg-pass" class="ot-pass-toggle" type="button" title="Tampilkan atau sembunyikan kata sandi" aria-label="Toggle register password visibility">
                <svg class="ui-icon" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </button>
            </div>
          </div>

          <button id="btn-submit-register" type="submit" class="ot-btn-primary ot-auth-submit" style="background: var(--accent-emerald);">Pajongjong Akun</button>
        </form>
      </div>
    </div>


    <!-- 5. MODAL TAMBAH GALERI & NASKAH (FOTO OMPU / PRASASTI / NASKAH / ADAT) -->
    <div id="modal-upload-gallery" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="gal-modal-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 480px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <strong id="gal-modal-title" style="font-size: 15px; color: var(--text-main);">Tambai Gombar Ompu &amp; Naskah</strong>
          <button id="btn-close-upload-gallery" type="button" aria-label="Tutup Form Galeri" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <form id="form-upload-gallery" style="display: flex; flex-direction: column; gap: 12px;">
          <div>
            <label id="gal-lbl-category" class="ot-label" for="gal-category">Tujuan / Kategori Arsip</label>
            <select id="gal-category" class="ot-select" style="width: 100%; height: 38px;">
              <option value="Foto Ompu / Tokoh">Foto Ompu / Tokoh Keluarga</option>
              <option value="Prasasti & Tugu">Prasasti &amp; Tugu Parningotan</option>
              <option value="Naskah Parpadanan">Naskah Parpadanan / Surat Kuno</option>
              <option value="Dokumentasi Ulaon Adat">Dokumentasi Ulaon Adat</option>
            </select>
          </div>
          <div>
            <label id="gal-lbl-title" class="ot-label" for="gal-title">Goar / Barita Naskah</label>
            <input id="gal-title" type="text" class="ot-input" style="width: 100%;" required placeholder="Umpama: Foto Op. Dukit Talun / Tugu 1982" />
          </div>
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            <div>
              <label id="gal-lbl-person" class="ot-label" for="gal-person">Tokoh / Ompu Terkait</label>
              <input id="gal-person" type="text" class="ot-input" style="width: 100%;" required placeholder="Umpama: Op. Dukit Talun" />
            </div>
            <div>
              <label id="gal-lbl-year" class="ot-label" for="gal-year">Taon / Lokasi</label>
              <input id="gal-year" type="text" class="ot-input" style="width: 100%;" placeholder="Umpama: 1982 · Samosir" />
            </div>
          </div>
          <div>
            <label id="gal-lbl-file" class="ot-label" for="gal-file">Pillit Gombar (JPG / PNG / WebP)</label>
            <div id="gal-dropzone" class="ot-dropzone">
              <p class="ot-dropzone-hint">Tarik &amp; lepas gombar di son manang klik laho mamillit file</p>
              <input id="gal-file" type="file" accept="image/*" class="ot-input" style="width: 100%; padding: 6px;" />
              <div id="gal-file-meta" class="ot-dropzone-meta" style="display: none;"></div>
            </div>
            <div id="gal-preview-wrap" style="display: none; margin-top: 8px; border-radius: 10px; overflow: hidden; border: 1px solid var(--border-color); max-height: 150px;">
              <img id="gal-preview-img" src="" alt="Pratinjau" style="width: 100%; height: 140px; object-fit: cover; display: block;" />
            </div>
          </div>
          <div style="display: flex; gap: 8px; margin-top: 4px;">
            <button id="btn-submit-gallery" type="submit" class="ot-btn-primary" style="flex: 1;">Simpan tu Galeri</button>
            <button id="btn-cancel-upload-gallery" type="button" class="ot-btn-secondary" style="flex: 1;">Batal</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 6. MODAL PREVIEW GALERI -->
    <div id="modal-gallery-preview" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="gp-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 620px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px; gap: 10px;">
          <div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span id="gp-category" style="font-family: var(--font-mono); font-size: 10.5px; color: var(--accent-red); font-weight: 600;">-</span>
              <span id="gp-counter" class="ot-gp-counter">1 / 1</span>
            </div>
            <h3 id="gp-title" style="margin: 2px 0 0; font-size: 17px; color: var(--text-main);">-</h3>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <button id="btn-gp-zoom" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 9px; font-size: 11px;">Zoom</button>
            <button id="btn-close-gp" type="button" aria-label="Tutup Pratinjau Galeri" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
          </div>
        </div>
        <div class="ot-gp-stage">
          <button id="btn-gp-prev" type="button" class="ot-gp-nav ot-gp-prev" aria-label="Gombar sabolumnya">&lsaquo;</button>
          <img id="gp-img" src="" alt="Dokumen Galeri" class="ot-gp-img" style="width: 100%; max-height: 360px; object-fit: cover;" />
          <button id="btn-gp-next" type="button" class="ot-gp-nav ot-gp-next" aria-label="Gombar mangihut">&rsaquo;</button>
        </div>
        <p id="gp-desc" style="margin: 12px 0 0; font-size: 13px; color: var(--text-secondary); line-height: 1.6;">-</p>
      </div>
    </div>

    <!-- 7. MODAL ROLE & TOKEN REGISTRASI (DIAKSES DARI DROPDOWN PROFIL) -->
    <div id="modal-meeting-role" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="dash-meeting-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 440px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div style="display: flex; align-items: center; gap: 8px;">
            <strong id="dash-meeting-title" style="font-size: 15px; color: var(--text-main);">Role &amp; Token Registrasi</strong>
            <span class="ot-status-badge" style="font-size: 10.5px;"><span class="ot-status-dot"></span>Aktif</span>
          </div>
          <button id="btn-close-meeting-modal" type="button" aria-label="Tutup Info Role dan Token" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px; font-size: 12.5px;">
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <span id="dash-role-label" style="color: var(--text-muted);">Role Akun</span>
            <strong id="dash-user-role" style="color: var(--accent-red); font-weight: 600;">-</strong>
          </div>
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <span id="dash-meeting-role-label" style="color: var(--text-muted);">Verifikasi WhatsApp</span>
            <strong id="dash-meeting-role" style="color: var(--accent-emerald); font-weight: 600;">Terverifikasi WA</strong>
          </div>
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <div style="min-width: 0;">
              <span id="dash-meeting-token-label" style="display: block; font-size: 10.5px; color: var(--text-muted);">Token Undangan Registrasi</span>
              <code id="dash-meeting-token" style="font-family: var(--font-mono); font-size: 11.5px; color: var(--text-main); font-weight: 600;">SIDABUKKE-REG-2026</code>
            </div>
            <button id="btn-copy-meeting-token" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Salin</button>
          </div>
          <div style="padding: 10px 12px; border-radius: 10px; background: var(--bg-subtle); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
            <div style="min-width: 0;">
              <span id="dash-session-token-label" style="display: block; font-size: 10.5px; color: var(--text-muted);">Token Sesi</span>
              <code id="dash-session-token" style="font-family: var(--font-mono); font-size: 11px; color: var(--text-secondary);">-</code>
            </div>
            <button id="btn-copy-session-token" type="button" class="ot-btn-secondary" style="height: 28px; padding: 0 10px; font-size: 11px; border-radius: 8px;">Salin</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 8. MODAL CEK PARTUTURON (KALKULATOR HUBUNGAN KEKERABATAN BATAK TOBA) -->
    <div id="modal-partuturon" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="partuturon-modal-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 560px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div>
            <strong id="partuturon-modal-title" style="font-size: 15px; color: var(--text-main);">Cek Partuturon / Martutur</strong>
            <span class="font-batak" style="display: block; font-size: 11px; color: var(--accent-red);">ᯇᯒ᯲ᯖᯮᯖᯮᯒᯉᯬ᯲ ᯒᯐ ᯘᯪᯑᯅᯉ᯲ᯂᯩ</span>
          </div>
          <button id="btn-close-partuturon" type="button" aria-label="Tutup Kalkulator Partuturon" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <div class="ot-partuturon-grid" style="margin-bottom: 14px;">
          <div>
            <label id="partuturon-lbl-a" class="ot-label" for="partuturon-person-a">Tokoh Parjolo (A)</label>
            <input id="partuturon-filter-a" type="text" class="ot-input" style="width: 100%; height: 32px; font-size: 12px; margin-bottom: 6px;" placeholder="Filter goar tokoh A..." autocomplete="off" />
            <select id="partuturon-person-a" class="ot-select" style="width: 100%; height: 38px;"></select>
          </div>
          <button id="btn-swap-partuturon" type="button" class="ot-btn-secondary" style="height: 38px; padding: 0 12px;" title="Tukar posisi A dan B">&harr;</button>
          <div>
            <label id="partuturon-lbl-b" class="ot-label" for="partuturon-person-b">Tokoh Paduahon (B)</label>
            <input id="partuturon-filter-b" type="text" class="ot-input" style="width: 100%; height: 32px; font-size: 12px; margin-bottom: 6px;" placeholder="Filter goar tokoh B..." autocomplete="off" />
            <select id="partuturon-person-b" class="ot-select" style="width: 100%; height: 38px;"></select>
          </div>
        </div>
        <div id="partuturon-result-box" class="ot-partuturon-result"></div>
        <div style="display: flex; justify-content: flex-end; margin-top: 12px;">
          <button id="btn-copy-partuturon" type="button" class="ot-btn-secondary" style="height: 34px; padding: 0 14px; font-size: 12px;">Salin Hasil Partuturon</button>
        </div>
      </div>
    </div>

    <!-- 8B. MODAL PINTASAN KEYBOARD (?) -->
    <div id="modal-shortcuts" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="shortcuts-modal-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 440px;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <strong id="shortcuts-modal-title" style="font-size: 15px; color: var(--text-main);">Pintasan Keyboard</strong>
          <button id="btn-close-shortcuts" type="button" aria-label="Tutup Pintasan Keyboard" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <div class="ot-shortcut-list">
          <div class="ot-shortcut-row"><span>Cari Tokoh di Bagan Tarombo</span><kbd class="ot-kbd">/</kbd></div>
          <div class="ot-shortcut-row"><span>Buka Daftar Pintasan</span><kbd class="ot-kbd">?</kbd></div>
          <div class="ot-shortcut-row"><span>Tutup Modal / Bersihkan Fokus</span><kbd class="ot-kbd">Esc</kbd></div>
          <div class="ot-shortcut-row"><span>Geser Kanvas Tarombo</span><kbd class="ot-kbd">Panah</kbd></div>
          <div class="ot-shortcut-row"><span>Zoom In / Out Kanvas</span><kbd class="ot-kbd">+ / -</kbd></div>
          <div class="ot-shortcut-row"><span>Reset Zoom &amp; Posisi Kanvas</span><kbd class="ot-kbd">0</kbd></div>
        </div>
      </div>
    </div>

    <!-- BACK TO TOP FLOATING BUTTON -->
    <button id="btn-back-to-top" class="ot-back-to-top" type="button" title="Mulak tu Ginjang / Kembali ke Atas" aria-label="Kembali ke Atas">
      <svg class="ui-icon" viewBox="0 0 24 24"><polyline points="18 15 12 9 6 15"></polyline></svg>
    </button>

    <!-- 8C. GLOBAL COMMAND PALETTE (Cmd/Ctrl + K) -->
    <div id="modal-command-palette" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-label="Command Palette" aria-hidden="true">
      <div class="modal-box-animated ot-cmd-palette-box">
        <div class="ot-cmd-input-row">
          <svg class="ui-icon" style="color: var(--text-muted); width: 16px; height: 16px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <input id="cmd-palette-input" type="text" class="ot-cmd-input" placeholder="Lului tokoh tarombo, halaman, manang aksi..." autocomplete="off" />
          <kbd class="ot-kbd">Esc</kbd>
        </div>
        <div id="cmd-palette-list" class="ot-cmd-list"></div>
      </div>
    </div>


  `;document.body.innerHTML=o}let Td=0;function Ld(o={}){const{width:t="100%",height:n="auto",mode:a="both",glow:e=!1,replayOnClick:i=!0,className:r=""}=o,s=Dt(),l=!s&&(a==="reveal"||a==="both"),u=!s&&(a==="idle"||a==="both"),p=document.createElement("div");p.className=`tarombo-tugu-wrapper ${i?"cursor-pointer":""} ${r}`.trim(),i&&(p.title="Klik laho mangulahi animasi",p.setAttribute("role","button"),p.setAttribute("tabindex","0"),p.setAttribute("aria-label","Putar ulang animasi Tugu Tarombo")),p.style.width=typeof t=="number"?`${t}px`:t,p.style.height=typeof n=="number"?`${n}px`:n,p.style.maxWidth="100%",p.style.overflow="hidden",p.style.display="inline-flex",p.style.alignItems="center",p.style.justifyContent="center",p.style.background="transparent",p.style.userSelect="none",i&&(p.style.cursor="pointer");const g=()=>{const d=`tg${++Td}`,c=`${d}-redGrad`,f=`${d}-darkGrad`,y=`${d}-softGlow`,w=`${d}-pillar-gorga`,A=`${d}-base-gorga`,h=`${d}-railing`;p.innerHTML=`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1000 720"
        width="100%"
        height="100%"
        role="img"
        aria-label="Tugu Tarombo Ornamen Gorga Batak"
        style="max-width: 100%; max-height: 100%; display: block; overflow: visible; background: transparent;"
      >
        <defs>
          <style>
            .${d}-black { fill: #181A1C; }
            .${d}-ink { fill: url(#${f}); transition: fill 0.25s ease; }
            .${d}-red { fill: #B81D24; }
            .${d}-white { fill: #F4F5F6; }
            .${d}-ink-contrast { fill: #F4F5F6; }
            .${d}-stroke-crown { fill: none; stroke: #F4F5F6; }
            .${d}-silver { fill: #D2D5D9; }
            body[data-theme="dark"] .${d}-ink { fill: #F4F5F6; }
            body[data-theme="dark"] .${d}-ink-contrast { fill: #181A1C; }
            body[data-theme="dark"] .${d}-stroke-crown { stroke: #181A1C; }
            .${d}-stroke-white {
              fill: none;
              stroke: #F4F5F6;
              stroke-linecap: round;
              stroke-linejoin: round;
            }
            .${d}-stroke-dark {
              fill: none;
              stroke: #181A1C;
              stroke-linecap: round;
              stroke-linejoin: round;
            }
            .${d}-reveal-base {
              opacity: ${l?0:1};
              transform: ${l?"translateY(20px)":"translateY(0)"};
              animation: ${l?"taromboFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards":"none"};
            }
            .${d}-reveal-pillar {
              opacity: ${l?0:1};
              transform: ${l?"translateY(24px)":"translateY(0)"};
              animation: ${l?"taromboFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.16s forwards":"none"};
            }
            .${d}-reveal-crown {
              opacity: ${l?0:1};
              transform: ${l?"translateY(-18px)":"translateY(0)"};
              animation: ${l?"taromboFadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.32s forwards":"none"};
            }
            .${d}-draw-gorga {
              stroke-dasharray: 650;
              stroke-dashoffset: ${l?650:0};
              animation: ${l?"taromboDrawLine 1.1s ease-out 0.4s forwards":"none"};
            }
            .${d}-idle-float {
              animation: ${u?"taromboFloat 4.6s ease-in-out 1.2s infinite":"none"};
            }
            .${d}-bindu-pulse {
              transform-origin: 500px 550px;
              animation: ${u?"taromboPulse 3.2s ease-in-out 1.4s infinite":"none"};
            }
            @keyframes taromboFadeUp {
              to { opacity: 1; transform: translateY(0); }
            }
            @keyframes taromboDrawLine {
              to { stroke-dashoffset: 0; }
            }
            @keyframes taromboFloat {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-6px); }
            }
            @keyframes taromboPulse {
              0%, 100% { transform: scale(1); }
              50% { transform: scale(1.1); }
            }
          </style>

          <linearGradient id="${c}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#D1262E" />
            <stop offset="100%" stop-color="#941319" />
          </linearGradient>

          <linearGradient id="${f}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#23262A" />
            <stop offset="100%" stop-color="#111214" />
          </linearGradient>

          ${e&&!u?`<filter id="${y}" x="-15%" y="-15%" width="130%" height="130%">
                   <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#B81D24" flood-opacity="0.18" />
                 </filter>`:""}

          <g id="${w}">
            <polygon points="15,178 66,178 112,452 38,452" class="${d}-white" />
            <polygon points="19,183 62,183 106,447 42,447" fill="url(#${c})" />
            <path
              d="M 38,194 C 54,192 58,208 46,214 C 36,219 30,209 37,203 C 42,199 47,204 44,208 M 46,214 C 26,222 25,244 46,252 C 62,258 68,242 56,235 C 48,230 41,238 47,244 M 46,252 C 70,262 72,290 48,300 C 32,307 26,288 40,280 C 49,275 56,284 49,291 M 48,300 C 28,312 30,344 58,354 C 78,361 84,338 68,330 C 57,324 50,335 58,342 M 58,354 C 86,366 90,400 62,412 C 44,420 36,398 53,390 C 64,385 72,396 63,403"
              class="${d}-stroke-white ${d}-draw-gorga"
              stroke-width="5.5"
            />
            <path
              d="M 38,194 C 54,192 58,208 46,214 C 36,219 30,209 37,203 C 42,199 47,204 44,208 M 46,214 C 26,222 25,244 46,252 C 62,258 68,242 56,235 C 48,230 41,238 47,244 M 46,252 C 70,262 72,290 48,300 C 32,307 26,288 40,280 C 49,275 56,284 49,291 M 48,300 C 28,312 30,344 58,354 C 78,361 84,338 68,330 C 57,324 50,335 58,342 M 58,354 C 86,366 90,400 62,412 C 44,420 36,398 53,390 C 64,385 72,396 63,403"
              class="${d}-stroke-dark ${d}-draw-gorga"
              stroke-width="2.8"
            />
            <polygon points="24,225 32,233 25,241" class="${d}-white" />
            <polygon points="64,264 73,273 66,282" class="${d}-white" />
            <polygon points="31,316 40,326 33,335" class="${d}-white" />
            <polygon points="82,368 92,379 84,389" class="${d}-white" />
          </g>

          <g id="${A}">
            <path
              d="M 0,506 L 155,506 C 195,506 225,532 275,532 L 368,532 L 354,594 L 0,594 Z"
              class="${d}-white"
            />
            <path
              d="M 0,511 L 153,511 C 192,511 222,537 273,537 L 361,537 L 349,589 L 0,589 Z"
              fill="url(#${c})"
            />
            <path
              d="M 22,552 C 24,524 66,520 82,546 C 94,565 76,584 56,578 C 41,574 39,556 52,550 M 82,546 C 102,576 142,576 164,548 C 182,526 218,526 234,552 C 246,572 228,586 210,580 M 234,552 C 254,580 288,580 314,558 C 332,543 352,550 346,568"
              class="${d}-stroke-white ${d}-draw-gorga"
              stroke-width="8"
            />
            <path
              d="M 22,552 C 24,524 66,520 82,546 C 94,565 76,584 56,578 C 41,574 39,556 52,550 M 82,546 C 102,576 142,576 164,548 C 182,526 218,526 234,552 C 246,572 228,586 210,580 M 234,552 C 254,580 288,580 314,558 C 332,543 352,550 346,568"
              class="${d}-stroke-dark ${d}-draw-gorga"
              stroke-width="4"
            />
            <polygon points="88,578 100,566 108,578" class="${d}-white" />
            <polygon points="168,578 180,566 188,578" class="${d}-white" />
            <polygon points="274,580 294,568 302,580" class="${d}-white" />
          </g>
        </defs>

        <g class="${d}-idle-float" ${e&&!u?`filter="url(#${y})"`:""}>
          <g class="${d}-reveal-base">
            <g id="${h}">
              <rect x="166" y="472" width="16" height="44" rx="4" class="${d}-ink" />
              <rect x="242" y="464" width="16" height="52" rx="4" class="${d}-ink" />
              <rect x="318" y="456" width="16" height="60" rx="4" class="${d}-ink" />
              <polygon points="182,477 242,470 242,476 182,483" class="${d}-ink" />
              <polygon points="182,491 242,484 242,490 182,497" class="${d}-ink" />
              <polygon points="258,469 318,462 318,468 258,475" class="${d}-ink" />
              <polygon points="258,483 318,476 318,482 258,489" class="${d}-ink" />
            </g>
            <use href="#${h}" transform="translate(1000,0) scale(-1,1)" />

            <path
              d="M 342,502 L 658,502 C 700,502 732,528 784,528 L 882,528 L 864,600 L 136,600 L 118,528 L 216,528 C 268,528 300,502 342,502 Z"
              class="${d}-ink"
            />
            <rect x="116" y="604" width="768" height="14" class="${d}-ink" />
            <polygon points="96,622 256,622 224,660 66,660" class="${d}-ink" />
            <polygon points="278,622 722,622 754,660 246,660" class="${d}-ink" />
            <polygon points="744,622 904,622 934,660 776,660" class="${d}-ink" />
            <polygon points="256,622 278,622 246,660 224,660" class="${d}-silver" />
            <polygon points="722,622 744,622 776,660 754,660" class="${d}-silver" />

            <use href="#${A}" transform="translate(500,0)" />
            <use href="#${A}" transform="translate(500,0) scale(-1,1)" />

            <g class="${d}-bindu-pulse">
              <circle cx="500" cy="550" r="17" class="${d}-white" />
              <circle cx="500" cy="550" r="12" class="${d}-red" />
              <circle cx="500" cy="550" r="6" class="${d}-white" />
            </g>
          </g>

          <g class="${d}-reveal-pillar">
            <polygon points="426,174 494,174 490,400 456,458 378,458" class="${d}-ink" />
            <polygon points="574,174 506,174 510,400 544,458 622,458" class="${d}-ink" />
            <polygon points="494,174 506,174 510,400 500,388 490,400" class="${d}-ink-contrast" />

            <polygon points="500,394 416,506 584,506" class="${d}-white" />
            <polygon points="500,406 485,427 515,427" class="${d}-red" />
            <polygon points="481,433 519,433 531,449 469,449" class="${d}-red" />
            <polygon points="465,455 535,455 547,471 453,471" class="${d}-red" />
            <polygon points="449,477 551,477 563,493 437,493" class="${d}-red" />
            <polygon points="433,499 567,499 576,506 424,506" class="${d}-red" />

            <use href="#${w}" transform="translate(500,0)" />
            <use href="#${w}" transform="translate(500,0) scale(-1,1)" />
          </g>

          <g class="${d}-reveal-crown">
            <polygon points="500,36 410,92 590,92" class="${d}-ink" />
            <polygon points="500,48 495,74 505,74" class="${d}-ink-contrast" />
            <path
              d="M 416,86 L 584,86 L 584,106 L 606,118 L 606,154 L 574,176 L 426,176 L 394,154 L 394,118 L 416,106 Z"
              class="${d}-ink"
            />
            <polyline
              points="442,74 442,92 558,92 558,74"
              class="${d}-stroke-crown"
              stroke-width="3"
            />
            <polygon
              points="436,84 448,84 448,96 552,96 552,84 564,84 560,112 512,112 500,124 488,112 440,112"
              class="${d}-red"
            />
            <polyline
              points="396,152 428,132 572,132 604,152"
              class="${d}-stroke-crown"
              stroke-width="2.5"
            />
          </g>
        </g>
      </svg>
    `};return g(),i&&(p.addEventListener("click",d=>{d.stopPropagation(),g()}),p.addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),d.stopPropagation(),g())})),p}function ci(o,t={}){const n=typeof o=="string"?document.getElementById(o):o;if(!n)return null;n.innerHTML="";const a=Ld(t);return n.appendChild(a),a}function et(o,t="info",n=3500,a){var s;let e=document.getElementById("tarombo-toast-container");for(e||(e=document.createElement("div"),e.id="tarombo-toast-container",e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e));e.children.length>=4;)(s=e.firstElementChild)==null||s.remove();const i=document.createElement("div");i.className=`tarombo-toast ${t}`,i.setAttribute("role",t==="error"||t==="warning"?"alert":"status"),i.setAttribute("tabindex","0"),i.setAttribute("aria-label",`${o}. Tekan Enter atau klik untuk menutup.`),i.style.cursor="pointer",i.title="Klik untuk menutup";const r=()=>{i.isConnected&&(i.style.transition="opacity 0.25s ease, transform 0.25s ease",i.style.opacity="0",i.style.transform="translateY(10px)",setTimeout(()=>i.remove(),250))};if(a){i.style.display="inline-flex",i.style.alignItems="center",i.style.gap="10px";const l=document.createElement("span");l.textContent=o;const u=document.createElement("button");u.type="button",u.textContent=a.label,u.style.cssText="background: var(--bg-subtle); border: 1px solid var(--border-strong); color: var(--text-main); border-radius: 6px; padding: 3px 9px; font-size: 11px; font-weight: 700; cursor: pointer;",u.addEventListener("click",p=>{p.stopPropagation(),a.onClick(),r()}),i.appendChild(l),i.appendChild(u)}else i.innerText=o;i.addEventListener("click",r),i.addEventListener("keydown",l=>{(l.key==="Enter"||l.key===" "||l.key==="Escape")&&(l.preventDefault(),r())}),e.appendChild(i),setTimeout(r,n)}function Id(o){const t=o.toLowerCase();return t.includes("dukit talun")?{color:"#9D2929",label:"op-dukit-talun"}:t.includes("marsait lipan")||t.includes("guru marsait")?{color:"#C69B52",label:"op-marsait-lipan"}:t.includes("ni unggul")?{color:"#3B5B75",label:"op-ni-unggul"}:{color:"#171717",label:"bona"}}async function tl(o,t,n,a="all"){var i,r,s;const e=document.querySelector(o);if(e){e.innerHTML=`<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">${q("Mamillit data silsilah...","Memuat daftar silsilah...")}</div>`;try{let l=function(h,L=0,T="",C=[]){const k=!!h.isAlive,x=k?"Mangolu":"Marujung Ngolu",v=k?"rgba(45, 106, 79, 0.14)":"rgba(107, 114, 128, 0.14)",_=k?"var(--accent-emerald)":"var(--text-muted)",B=h.spouseInfo&&h.spouseInfo.trim()!==""?z(h.spouseInfo):"Ndang disurat dope",H=h.originVillage&&h.originVillage.trim()!==""?z(h.originVillage):"Ndang disurat dope",N=Math.min(L*24,120),Y=T||L===1&&h.fullName||"",W=Id(Y),U=[...C,h.fullName||"Tanpa Nama"],Q=h.children||h._children||[],Z=Q.length>0;let dt=`
        <div class="ot-list-card list-member-item"
          role="button"
          tabindex="0"
          aria-label="Lihat detail ${z(h.fullName||"Tanpa Nama")}"
          data-id="${z(h.id||"")}"
          data-name="${z(h.fullName||"Tanpa Nama")}"
          data-alias="${z(h.taromboName||"")}"
          data-alive="${k}"
          data-gen="${z(String(h.generationLevel||L+1))}"
          data-spouse="${z(h.spouseInfo||"")}"
          data-origin="${z(h.originVillage||"")}"
          data-notes="${z(h.notes||"")}"
          style="margin-left: ${N}px;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <span style="width: 9px; height: 9px; border-radius: 9999px; background: ${k?"var(--bg-card)":W.color}; border: 2px solid ${W.color}; flex-shrink: 0;"></span>
              <strong style="color: var(--text-main); font-size: 13.5px; font-weight: 600;">${z(h.fullName||"Tanpa Nama")}</strong>
              ${h.taromboName&&h.taromboName!==h.fullName?`<small style="color: var(--text-muted); font-size: 11.5px;">(${z(h.taromboName)})</small>`:""}
              <span style="font-family: var(--font-mono); font-size: 10.5px; color: ${W.color}; background: var(--bg-subtle); padding: 2px 7px; border-radius: 6px; border: 1px solid var(--border-color);">${W.label}</span>
            </div>

            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <span style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-size: 11px; font-weight: 600; color: var(--text-muted);">G${z(String(h.generationLevel||L+1))}</span>
              <button type="button" class="ot-btn-secondary btn-list-focus-tree" data-focus-name="${z(h.fullName||"")}" title="Lacak di Bagan" style="height: 26px; padding: 0 8px; font-size: 11px;">
                Lacak
              </button>
              <button type="button" class="ot-btn-secondary btn-list-copy-tutur" data-tutur="${z(U.join(" → "))}" title="Salin alur tutur" style="height: 26px; padding: 0 8px; font-size: 11px;">
                Salin Tutur
              </button>
              ${Z?`<span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted); background: var(--bg-subtle); padding: 2px 8px; border-radius: 6px; border: 1px solid var(--border-color);">${Q.length} cabang</span>`:`<button type="button" class="ot-btn-primary btn-list-add-child" data-parent-id="${z(h.id||"")}" data-parent-name="${z(h.fullName||"Tanpa Nama")}" data-gen="${z(String(h.generationLevel||L+1))}" style="height: 26px; padding: 0 9px; font-size: 11px; background: var(--accent-emerald);">
                      + Anak
                    </button>`}
              <span style="font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 99px; background: ${v}; color: ${_}; white-space: nowrap;">
                ${x}
              </span>
            </div>
          </div>

          <div style="margin-top: 8px; display: flex; gap: 18px; font-size: 12px; color: var(--text-muted); flex-wrap: wrap; padding-left: 19px;">
            <span>Parripean: <strong style="color: var(--text-secondary); font-weight: 500;">${B}</strong></span>
            <span>Huta: <strong style="color: var(--text-secondary); font-weight: 500;">${H}</strong></span>
          </div>
        </div>
      `;for(const R of Q)dt+=l(R,L+1,Y,U);return dt},p=(await Xe()).rootData;if(!p){e.innerHTML='<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">Data silsilah kosong.</div>';return}let g="";if(t&&t.trim()!==""){const h=io(p,t);h&&(p=h,g=h.fullName||t)}n&&n>0&&(p=Zo(p,n));const d=l(p,0,g,[]);e.innerHTML=`
      <div class="ot-toolbar" style="margin-bottom: 12px; padding: 10px 14px;">
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <input id="ot-list-search-input" type="text" class="ot-input" style="height: 34px; width: 220px;" placeholder="Filter goar / huta..." aria-label="Filter nama atau huta tokoh" />
          <select id="ot-list-status-filter" class="ot-select" style="height: 34px;" aria-label="Filter status tokoh">
            <option value="all"${a==="all"?" selected":""}>${q("Sude Status","Semua Status")}</option>
            <option value="alive"${a==="alive"?" selected":""}>${q("Mangolu","Hidup")}</option>
            <option value="deceased"${a==="deceased"?" selected":""}>${q("Marujung Ngolu","Wafat")}</option>
          </select>
        </div>
        <span id="ot-list-count" class="ot-status-badge" style="font-family: var(--font-mono);"></span>
      </div>
      <div id="ot-list-animated" style="display: flex; flex-direction: column; gap: 10px; width: 100%;">
        ${d}
        <div id="ot-list-empty" class="ot-card" style="display: none; text-align: center; padding: 32px 20px; gap: 12px; align-items: center;">
          <p style="margin: 0; font-size: 13px; color: var(--text-muted);">${q("Ndang adong tokoh na hombar tu filter.","Tidak ada tokoh yang cocok dengan filter.")}</p>
          <button id="btn-list-reset-filter" type="button" class="ot-btn-secondary" style="height: 32px; padding: 0 14px; font-size: 12px;">Reset Filter</button>
        </div>
      </div>
    `;const c=e.querySelectorAll("#ot-list-animated .ot-list-card"),f=e.querySelector("#ot-list-empty"),y=e.querySelector("#ot-list-count"),w=(h,L)=>{y&&(y.textContent=`${h} / ${L} Tokoh`),f&&(f.style.display=h===0?"flex":"none")};w(c.length,c.length);const A=()=>{var C,k;const h=(((C=e.querySelector("#ot-list-search-input"))==null?void 0:C.value)||"").trim().toLowerCase(),L=((k=e.querySelector("#ot-list-status-filter"))==null?void 0:k.value)||"all";let T=0;c.forEach(x=>{const v=x,_=v.getAttribute("data-name")||"",B=v.getAttribute("data-alias")||"",H=v.getAttribute("data-origin")||"",N=v.getAttribute("data-alive")==="true",U=(!h||ka(`${_} ${B} ${H}`,h))&&(L==="all"||(L==="alive"?N:!N));v.style.display=U?"":"none",U&&(T+=1)}),w(T,c.length)};(i=e.querySelector("#ot-list-search-input"))==null||i.addEventListener("input",A),(r=e.querySelector("#ot-list-status-filter"))==null||r.addEventListener("change",h=>{const L=h.target.value,T=document.getElementById("master-status-filter");T&&T.value!==L&&(T.value=L),A()}),a!=="all"&&A(),(s=e.querySelector("#btn-list-reset-filter"))==null||s.addEventListener("click",()=>{const h=e.querySelector("#ot-list-search-input"),L=e.querySelector("#ot-list-status-filter"),T=document.getElementById("master-status-filter");h&&(h.value=""),L&&(L.value="all"),T&&(T.value="all"),A()}),Dt()||zt.fromTo(c,{x:-18,opacity:0},{x:0,opacity:1,duration:.42,stagger:.035,ease:"power2.out",clearProps:"transform,opacity"}),e.querySelectorAll(".list-member-item").forEach(h=>{const L=()=>{const T={id:h.getAttribute("data-id"),fullName:h.getAttribute("data-name"),taromboName:h.getAttribute("data-alias"),isAlive:h.getAttribute("data-alive")==="true",generationLevel:parseInt(h.getAttribute("data-gen")||"1"),spouseInfo:h.getAttribute("data-spouse"),originVillage:h.getAttribute("data-origin"),notes:h.getAttribute("data-notes")};qa(T)};h.addEventListener("click",T=>{T.target.closest(".btn-list-add-child, .btn-list-copy-tutur, .btn-list-focus-tree")||L()}),h.addEventListener("keydown",T=>{const C=T;C.key!=="Enter"&&C.key!==" "||C.target.closest("button")||(C.preventDefault(),L())})}),e.querySelectorAll(".btn-list-focus-tree").forEach(h=>{h.addEventListener("click",L=>{L.stopPropagation(),L.preventDefault();const T=h.getAttribute("data-focus-name")||"";T&&window.dispatchEvent(new CustomEvent("tarombo:focus-member",{detail:T}))})}),e.querySelectorAll(".btn-list-copy-tutur").forEach(h=>{h.addEventListener("click",async L=>{L.stopPropagation(),L.preventDefault();const T=h.getAttribute("data-tutur")||"";if(T)try{await navigator.clipboard.writeText(T);const C=h.textContent;h.textContent="Tersalin ✓",et("Alur tutur disalin ke clipboard.","success"),setTimeout(()=>{h.textContent=C||"Salin Tutur"},1800)}catch{et("Gagal menyalin ke clipboard.","error")}})}),e.querySelectorAll(".btn-list-add-child").forEach(h=>{h.addEventListener("click",L=>{L.stopPropagation(),L.preventDefault();const T=h.getAttribute("data-parent-id")||"",C=h.getAttribute("data-parent-name")||"Tokoh Ini",k=parseInt(h.getAttribute("data-gen")||"1")||1;oo({id:T,fullName:C},k)})})}catch(l){console.error("Gagal memuat daftar silsilah:",l),e.innerHTML='<div class="ot-card" style="text-align: center; color: var(--accent-red); padding: 40px;">Gagal memuat daftar silsilah.</div>'}}}function Bd(o){const t=o.toLowerCase();return t.includes("dukit talun")?{color:"#9D2929",label:"op-dukit-talun"}:t.includes("marsait lipan")||t.includes("guru marsait")?{color:"#C69B52",label:"op-marsait-lipan"}:t.includes("ni unggul")?{color:"#3B5B75",label:"op-ni-unggul"}:{color:"#171717",label:"bona"}}async function el(o,t,n,a="all"){var i,r,s;const e=document.querySelector(o);if(e){e.innerHTML=`<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">${q("Mamillit data sundut...","Memuat data generasi...")}</div>`;try{let l=function(k,x=0,v=""){const _=k.generationLevel||x+1;d[_]||(d[_]=[]);const B=k.children||k._children||[],H=B.length>0,N=v||x===1&&k.fullName||"";d[_].push({...k,hasChildren:H,branchOwner:N});for(const Y of B)l(Y,x+1,N)},p=(await Xe()).rootData;if(!p){e.innerHTML='<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">Data silsilah kosong.</div>';return}let g="";if(t&&t.trim()!==""){const k=io(p,t);k&&(p=k,g=k.fullName||t)}n&&n>0&&(p=Zo(p,n));const d={};l(p,0,g);const c=Object.keys(d).map(Number).sort((k,x)=>k-x),f=c.map(k=>`<button type="button" class="ot-btn-secondary btn-gen-jump" data-gen-target="ot-gen-sec-G${k}" style="height: 30px; padding: 0 11px; font-size: 11.5px; border-radius: 9999px; font-family: var(--font-mono);">G${k} (${d[k].length})</button>`).join("");let y=`
      <div class="ot-toolbar" style="margin-bottom: 10px; padding: 10px 14px;">
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <input id="ot-gen-search-input" type="text" class="ot-input" style="height: 34px; width: 220px;" placeholder="Filter goar / huta..." aria-label="Filter nama atau huta tokoh" />
          <select id="ot-gen-status-filter" class="ot-select" style="height: 34px;" aria-label="Filter status tokoh">
            <option value="all"${a==="all"?" selected":""}>${q("Sude Status","Semua Status")}</option>
            <option value="alive"${a==="alive"?" selected":""}>${q("Mangolu","Hidup")}</option>
            <option value="deceased"${a==="deceased"?" selected":""}>${q("Marujung Ngolu","Wafat")}</option>
          </select>
        </div>
        <span id="ot-gen-count" class="ot-status-badge" style="font-family: var(--font-mono);"></span>
      </div>
      <div id="ot-gen-jump-bar" style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; padding: 10px 14px; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 12px;">
        <span style="font-size: 11.5px; color: var(--text-muted); font-weight: 600; margin-right: 4px;">${q("Lompat Sundut:","Lompat Generasi:")}</span>
        ${f}
      </div>
      <div id="ot-gen-empty" class="ot-card" style="display: none; text-align: center; padding: 32px 20px; gap: 12px; align-items: center; margin-bottom: 14px;">
        <p style="margin: 0; font-size: 13px; color: var(--text-muted);">${q("Ndang adong tokoh na hombar tu filter.","Tidak ada tokoh yang cocok dengan filter.")}</p>
        <button id="btn-gen-reset-filter" type="button" class="ot-btn-secondary" style="height: 32px; padding: 0 14px; font-size: 12px;">Reset Filter</button>
      </div>
      <div id="ot-gen-sections-wrap" style="display: flex; flex-direction: column; gap: 18px; width: 100%;">`;for(const k of c){const x=d[k];y+=`
        <section id="ot-gen-sec-G${k}" class="ot-gen-section" style="scroll-margin-top: 88px;">
          <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color); padding-bottom: 10px; margin-bottom: 14px; gap: 10px; flex-wrap: wrap;">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; background: var(--accent-red-soft); color: var(--accent-red); font-weight: 600; font-size: 11.5px; padding: 3px 9px; border-radius: 6px; border: 1px solid rgba(157, 41, 41, 0.22);">Sundut G${k}</span>
              <strong style="color: var(--text-main); font-size: 14px; font-weight: 600;">Sundut Pa-${k}</strong>
              <span class="font-batak" style="font-size: 11px; color: var(--text-muted);">ᯘᯮᯉ᯲ᯑᯮᯖ᯲</span>
            </div>
            <span class="ot-status-badge" style="font-family: var(--font-mono); font-variant-numeric: tabular-nums;">${x.length} Halak</span>
          </div>
          <div class="ot-gen-grid">
      `;for(const v of x){const _=!!v.isAlive,B=_?"Mangolu":"Marujung Ngolu",H=_?"rgba(45, 106, 79, 0.14)":"rgba(107, 114, 128, 0.14)",N=_?"var(--accent-emerald)":"var(--text-muted)",Y=v.spouseInfo&&v.spouseInfo.trim()!==""?z(v.spouseInfo):"Ndang disurat dope",W=v.originVillage&&v.originVillage.trim()!==""?z(v.originVillage):"Ndang disurat dope",U=Bd(v.branchOwner||"");y+=`
          <div class="ot-gen-card gen-member-card" role="button" tabindex="0" aria-label="Lihat detail ${z(v.fullName||"Tanpa Nama")}"
            data-id="${z(v.id||"")}"
            data-name="${z(v.fullName||"Tanpa Nama")}"
            data-alias="${z(v.taromboName||"")}"
            data-alive="${_}"
            data-gen="${z(String(v.generationLevel||k))}"
            data-spouse="${z(v.spouseInfo||"")}"
            data-origin="${z(v.originVillage||"")}"
            data-notes="${z(v.notes||"")}">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
              <div>
                <div style="display: flex; align-items: center; gap: 6px; margin-bottom: 3px;">
                  <span style="width: 7px; height: 7px; border-radius: 9999px; background: ${U.color};"></span>
                  <span style="font-family: var(--font-mono); font-size: 10px; color: ${U.color};">${U.label}</span>
                </div>
                <strong style="font-size: 13.5px; color: var(--text-main); font-weight: 600;">${z(v.fullName||"Tanpa Nama")}</strong>
                ${v.taromboName&&v.taromboName!==v.fullName?`<div style="font-size: 11px; color: var(--text-muted);">(${z(v.taromboName)})</div>`:""}
              </div>

              <div style="display: flex; align-items: center; gap: 6px;">
                <button type="button" class="ot-btn-secondary btn-gen-focus-tree" data-focus-name="${z(v.fullName||"")}" title="Lacak di Bagan" style="height: 24px; padding: 0 7px; font-size: 10.5px;">Lacak</button>
                ${v.hasChildren?"":`<button type="button" class="ot-btn-primary btn-gen-add-child" data-parent-id="${z(v.id||"")}" data-parent-name="${z(v.fullName||"Tanpa Nama")}" data-gen="${z(String(v.generationLevel||k))}" title="+ Tambah Anak Baru" style="height: 24px; width: 24px; padding: 0; background: var(--accent-emerald);">
                        <svg class="ui-icon" style="width: 11px; height: 11px;" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                      </button>`}
                <span style="font-size: 10.5px; font-weight: 600; padding: 2px 7px; border-radius: 99px; background: ${H}; color: ${N}; white-space: nowrap;">
                  ${B}
                </span>
              </div>
            </div>

            <div style="font-size: 11.5px; color: var(--text-muted); display: flex; flex-direction: column; gap: 4px; border-top: 1px solid var(--border-color); padding-top: 8px;">
              <div>Parripean: <strong style="color: var(--text-secondary); font-weight: 500;">${Y}</strong></div>
              <div>Huta: <strong style="color: var(--text-secondary); font-weight: 500;">${W}</strong></div>
            </div>
          </div>
        `}y+=`
          </div>
        </section>
      `}y+="</div>",e.innerHTML=y;const w=e.querySelectorAll(".gen-member-card"),A=e.querySelectorAll(".ot-gen-section"),h=e.querySelector("#ot-gen-count"),L=e.querySelector("#ot-gen-empty"),T=()=>{var B,H;const k=fd(e,".gen-member-card"),x=(((B=e.querySelector("#ot-gen-search-input"))==null?void 0:B.value)||"").trim().toLowerCase(),v=((H=e.querySelector("#ot-gen-status-filter"))==null?void 0:H.value)||"all";let _=0;A.forEach(N=>{const Y=N,W=Y.querySelectorAll(".gen-member-card");let U=0;W.forEach(dt=>{const R=dt,b=R.getAttribute("data-name")||"",tt=R.getAttribute("data-alias")||"",Wt=R.getAttribute("data-origin")||"",wt=R.getAttribute("data-alive")==="true",K=(!x||ka(`${b} ${tt} ${Wt}`,x))&&(v==="all"||(v==="alive"?wt:!wt));R.style.display=K?"":"none",K&&(U+=1,_+=1)}),Y.style.display=U>0?"":"none";const Q=Y.querySelector(".ot-status-badge");Q&&(Q.textContent=`${U} Halak`);const Z=e.querySelector(`.btn-gen-jump[data-gen-target="${Y.id}"]`);if(Z){const dt=Y.id.replace("ot-gen-sec-","");Z.textContent=`${dt} (${U})`,Z.disabled=U===0,Z.style.opacity=U===0?"0.4":"1"}}),h&&(h.textContent=`${_} / ${w.length} Tokoh`),L&&(L.style.display=_===0?"flex":"none"),hd(k)};if(T(),(i=e.querySelector("#ot-gen-search-input"))==null||i.addEventListener("input",T),(r=e.querySelector("#ot-gen-status-filter"))==null||r.addEventListener("change",k=>{const x=k.target.value,v=document.getElementById("master-status-filter");v&&v.value!==x&&(v.value=x),T()}),(s=e.querySelector("#btn-gen-reset-filter"))==null||s.addEventListener("click",()=>{const k=e.querySelector("#ot-gen-search-input"),x=e.querySelector("#ot-gen-status-filter"),v=document.getElementById("master-status-filter");k&&(k.value=""),x&&(x.value="all"),v&&(v.value="all"),T()}),e.querySelectorAll(".btn-gen-jump").forEach(k=>{k.addEventListener("click",()=>{const x=k.getAttribute("data-gen-target");if(!x)return;const v=document.getElementById(x);if(!v||v.style.display==="none")return;const _=Dt();v.scrollIntoView({behavior:_?"auto":"smooth",block:"start"}),_||zt.fromTo(v,{boxShadow:"0 0 0 2px rgba(157, 41, 41, 0.45)"},{boxShadow:"0 0 0 0px rgba(157, 41, 41, 0)",duration:1.1,ease:"power2.out",clearProps:"boxShadow"})})}),!Dt()){const k=Array.from(e.querySelectorAll(".ot-gen-section")).filter(v=>v.style.display!=="none"),x=Array.from(w).filter(v=>v.style.display!=="none");k.length>0&&zt.from(k,{y:16,opacity:0,duration:.42,stagger:.07,ease:"power2.out",clearProps:"transform,opacity"}),x.length>0&&zt.from(x,{scale:.96,opacity:0,duration:.34,stagger:.04,ease:"power2.out",clearProps:"transform,opacity"})}Yi(e);const C=k=>{const x={id:k.getAttribute("data-id"),fullName:k.getAttribute("data-name"),taromboName:k.getAttribute("data-alias"),isAlive:k.getAttribute("data-alive")==="true",generationLevel:parseInt(k.getAttribute("data-gen")||"1"),spouseInfo:k.getAttribute("data-spouse"),originVillage:k.getAttribute("data-origin"),notes:k.getAttribute("data-notes")};qa(x,k)};e.querySelectorAll(".gen-member-card").forEach(k=>{k.addEventListener("click",x=>{x.target.closest(".btn-gen-add-child, .btn-gen-focus-tree")||C(k)}),k.addEventListener("keydown",x=>{const v=x;v.key!=="Enter"&&v.key!==" "||x.target.closest("button")||(x.preventDefault(),C(k))})}),e.querySelectorAll(".btn-gen-focus-tree").forEach(k=>{k.addEventListener("click",x=>{x.stopPropagation(),x.preventDefault();const v=k.getAttribute("data-focus-name")||"";v&&window.dispatchEvent(new CustomEvent("tarombo:focus-member",{detail:v}))})}),e.querySelectorAll(".btn-gen-add-child").forEach(k=>{k.addEventListener("click",x=>{x.stopPropagation(),x.preventDefault();const v=k.getAttribute("data-parent-id")||"",_=k.getAttribute("data-parent-name")||"Tokoh Ini",B=parseInt(k.getAttribute("data-gen")||"1")||1;oo({id:v,fullName:_},B)})})}catch(l){console.error("Gagal memuat visualisasi per generasi:",l),e.innerHTML='<div class="ot-card" style="text-align: center; color: var(--accent-red); padding: 40px;">Gagal memuat visualisasi per generasi.</div>'}}}async function al(o,t,n,a="",e="all"){const i=document.querySelector(o);if(i){i.innerHTML=`<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">${q("Mamillit data tabel...","Memuat data tabel...")}</div>`;try{let r=function(N){const Y=N.toLowerCase();return Y.includes("dukit talun")?{color:"#9D2929",label:"op-dukit-talun"}:Y.includes("marsait lipan")||Y.includes("guru marsait")?{color:"#C69B52",label:"op-marsait-lipan"}:Y.includes("ni unggul")?{color:"#3B5B75",label:"op-ni-unggul"}:{color:"#171717",label:"bona"}},s=function(N,Y="-",W=0,U=""){const Q=N.children||N._children||[],Z=Q.length>0,dt=U||W===1&&N.fullName||"";g.push({...N,parentName:Y,hasChildren:Z,branchOwner:dt});for(const R of Q)s(R,N.fullName||"-",W+1,dt)},u=(await Xe()).rootData;if(!u){i.innerHTML='<div class="ot-card" style="text-align: center; color: var(--text-muted); padding: 40px;">Data silsilah kosong.</div>';return}let p="";if(t&&t.trim()!==""){const N=io(u,t);N&&(u=N,p=N.fullName||t)}n&&n>0&&(u=Zo(u,n));const g=[];s(u,"-",0,p);let d=a,c=e,f="gen",y="asc",w=1,A=1,h=10;i.innerHTML=`
      <div class="ot-table-card">
        <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; padding: 14px 16px; border-bottom: 1px solid var(--border-color); background: var(--bg-elevated);">
          <div class="ot-search-box" style="flex: 1; max-width: 340px;">
            <svg class="ui-icon" style="color: var(--text-muted); width: 14px; height: 14px; flex-shrink: 0;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input id="ot-table-search-input" type="text" placeholder="Lului goar, amang, parripean, manang huta..." />
          </div>
          <div style="display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--text-muted); flex-wrap: wrap;">
            <select id="ot-table-status-filter" class="ot-select" style="height: 32px;">
              <option value="all"${c==="all"?" selected":""}>${q("Sude Status","Semua Status")}</option>
              <option value="alive"${c==="alive"?" selected":""}>${q("Mangolu","Hidup")}</option>
              <option value="deceased"${c==="deceased"?" selected":""}>${q("Marujung Ngolu","Wafat")}</option>
            </select>
            <label for="ot-table-page-size">${q("Baris:","Baris:")}</label>
            <select id="ot-table-page-size" class="ot-select" style="height: 32px;">
              <option value="10" selected>10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="9999">${q("Sude","Semua")}</option>
            </select>
          </div>
        </div>

        <div class="ot-table-scroll">
          <table class="ot-table">
            <thead>
              <tr>
                <th class="ot-sortable-th" data-sort="gen" aria-sort="ascending" tabindex="0" style="width: 96px;">Sundut <span class="ot-sort-indicator">↑</span></th>
                <th class="ot-sortable-th" data-sort="name" aria-sort="none" tabindex="0">Goar Lengkap <span class="ot-sort-indicator"></span></th>
                <th class="ot-sortable-th" data-sort="parent" aria-sort="none" tabindex="0">Amang / Ompu <span class="ot-sort-indicator"></span></th>
                <th>Parripean</th>
                <th class="ot-sortable-th" data-sort="origin" aria-sort="none" tabindex="0">Huta / Bona Pasogit <span class="ot-sort-indicator"></span></th>
                <th class="ot-sortable-th" data-sort="status" aria-sort="none" tabindex="0" style="text-align: center; width: 120px;">Status <span class="ot-sort-indicator"></span></th>
                <th style="text-align: center; width: 185px;">Pambahenan</th>
              </tr>
            </thead>
            <tbody id="ot-table-body"></tbody>
          </table>
        </div>

        <div class="ot-pagination-bar">
          <span id="ot-table-summary" style="font-family: var(--font-mono); font-variant-numeric: tabular-nums;">-</span>
          <div style="display: flex; align-items: center; gap: 8px;">
            <button id="ot-table-prev" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Najolo</button>
            <span id="ot-table-page-info" style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-size: 12px; color: var(--text-main); min-width: 72px; text-align: center;">1 / 1</span>
            <button id="ot-table-next" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Muse</button>
          </div>
        </div>
      </div>
    `;const L=i.querySelector("#ot-table-body"),T=i.querySelector("#ot-table-summary"),C=i.querySelector("#ot-table-page-info"),k=i.querySelector("#ot-table-prev"),x=i.querySelector("#ot-table-next"),v=i.querySelector("#ot-table-search-input"),_=i.querySelector("#ot-table-status-filter"),B=i.querySelector("#ot-table-page-size");v&&a&&(v.value=a);const H=()=>{var dt;const N=d.trim();let Y=g.filter(R=>{if(c==="alive"&&!R.isAlive||c==="deceased"&&R.isAlive)return!1;if(!N)return!0;const b=[R.fullName||"",R.taromboName||"",R.parentName||"",R.spouseInfo||"",R.originVillage||"",`sundut ${R.generationLevel||""}`].join(" ");return ka(b,N)});Y=Y.slice().sort((R,b)=>{let tt=0;return f==="gen"?(tt=(Number(R.generationLevel)||0)-(Number(b.generationLevel)||0),tt===0&&(tt=(R.fullName||"").localeCompare(b.fullName||"","id"))):f==="name"?tt=(R.fullName||"").localeCompare(b.fullName||"","id"):f==="parent"?tt=(R.parentName||"").localeCompare(b.parentName||"","id"):f==="origin"?tt=(R.originVillage||"").localeCompare(b.originVillage||"","id"):f==="status"&&(tt=+!!b.isAlive-+!!R.isAlive),y==="asc"?tt:-tt});const W=Y.length;A=Math.max(1,Math.ceil(W/h)),w>A&&(w=A);const U=(w-1)*h,Q=Math.min(U+h,W),Z=Y.slice(U,Q);Z.length===0?L.innerHTML=`
          <tr>
            <td colspan="7" style="text-align: center; padding: 32px; color: var(--text-muted);">
              <div style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
                <span>${q("Ndang adong data tokoh na hombar tu filter saonari.","Tidak ada data tokoh yang cocok dengan filter saat ini.")}</span>
                <button id="btn-table-reset-filter" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button>
              </div>
            </td>
          </tr>
        `:L.innerHTML=Z.map(R=>{const b=!!R.isAlive,tt=b?"Mangolu":"Marujung Ngolu",Wt=b?"rgba(45, 106, 79, 0.14)":"rgba(107, 114, 128, 0.14)",wt=b?"var(--accent-emerald)":"var(--text-muted)",O=R.spouseInfo&&R.spouseInfo.trim()!==""?z(R.spouseInfo):'<span style="color: var(--text-muted); font-style: italic;">Belum diisi</span>',F=R.originVillage&&R.originVillage.trim()!==""?z(R.originVillage):'<span style="color: var(--text-muted); font-style: italic;">Belum diisi</span>',K=r(R.branchOwner||"");return`
              <tr class="dashboard-row-hover">
                <td style="font-family: var(--font-mono); font-variant-numeric: tabular-nums; font-weight: 600; color: var(--accent-red); white-space: nowrap;">
                  <span style="background: var(--accent-red-soft); padding: 2px 7px; border-radius: 6px;">G${z(String(R.generationLevel||"-"))}</span>
                </td>
                <td>
                  <div style="display: flex; align-items: center; gap: 7px;">
                    <span style="width: 8px; height: 8px; border-radius: 9999px; background: ${K.color}; flex-shrink: 0;"></span>
                    <strong style="color: var(--text-main);">${z(R.fullName||"Tanpa Nama")}</strong>
                  </div>
                  <div style="display: flex; align-items: center; gap: 6px; margin-top: 3px; padding-left: 15px;">
                    <span style="font-family: var(--font-mono); font-size: 10px; color: ${K.color};">${K.label}</span>
                    ${R.taromboName&&R.taromboName!==R.fullName?`<span style="font-size: 11px; color: var(--text-muted);">· ${z(R.taromboName)}</span>`:""}
                  </div>
                </td>
                <td style="color: var(--text-muted);">${z(R.parentName||"-")}</td>
                <td>${O}</td>
                <td>${F}</td>
                <td style="text-align: center;">
                  <span style="font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 99px; background: ${Wt}; color: ${wt}; white-space: nowrap;">
                    ${tt}
                  </span>
                </td>
                <td style="text-align: center;">
                  <div style="display: flex; align-items: center; justify-content: center; gap: 6px;">
                    <button class="ot-btn-secondary btn-table-focus"
                      type="button"
                      data-name="${z(R.fullName||"")}"
                      title="Lacak di Bagan Tarombo"
                      style="height: 28px; padding: 0 8px; font-size: 11.5px;">
                      Lacak
                    </button>
                    <button class="ot-btn-secondary btn-table-view"
                      type="button"
                      data-id="${z(R.id||"")}"
                      data-name="${z(R.fullName||"Tanpa Nama")}"
                      data-alias="${z(R.taromboName||"")}"
                      data-alive="${b}"
                      data-gen="${z(String(R.generationLevel||"-"))}"
                      data-spouse="${z(R.spouseInfo||"")}"
                      data-origin="${z(R.originVillage||"")}"
                      data-notes="${z(R.notes||"")}"
                      style="height: 28px; padding: 0 9px; font-size: 11.5px;">
                      <svg class="ui-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                      Detail
                    </button>
                    ${R.hasChildren?"":`<button class="ot-btn-primary btn-table-add"
                            type="button"
                            data-parent-id="${z(R.id||"")}"
                            data-parent-name="${z(R.fullName||"Tanpa Nama")}"
                            data-gen="${z(String(R.generationLevel||1))}"
                            title="Tambah anak"
                            style="height: 28px; width: 28px; padding: 0; background: var(--accent-emerald);">
                            <svg class="ui-icon" style="width: 12px; height: 12px;" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                          </button>`}
                  </div>
                </td>
              </tr>
            `}).join(""),T.textContent=W===0?q("0 tokoh jumpang","0 tokoh ditemukan"):q(`Pataridahon ${U+1}–${Q} sian ${W} tokoh`,`Menampilkan ${U+1}–${Q} dari ${W} tokoh`),C.textContent=`${w} / ${A}`,k.disabled=w<=1,x.disabled=w>=A,k.style.opacity=k.disabled?"0.45":"1",x.style.opacity=x.disabled?"0.45":"1",(dt=L.querySelector("#btn-table-reset-filter"))==null||dt.addEventListener("click",()=>{d="",c="all",w=1,v.value="",_.value="all";const R=document.getElementById("master-status-filter");R&&(R.value="all"),H()}),L.querySelectorAll(".btn-table-focus").forEach(R=>{R.addEventListener("click",()=>{const b=R.getAttribute("data-name")||"";b&&window.dispatchEvent(new CustomEvent("tarombo:focus-member",{detail:b}))})}),L.querySelectorAll(".btn-table-view").forEach(R=>{R.addEventListener("click",()=>{const b={id:R.getAttribute("data-id"),fullName:R.getAttribute("data-name"),taromboName:R.getAttribute("data-alias"),isAlive:R.getAttribute("data-alive")==="true",generationLevel:parseInt(R.getAttribute("data-gen")||"1"),spouseInfo:R.getAttribute("data-spouse"),originVillage:R.getAttribute("data-origin"),notes:R.getAttribute("data-notes")};qa(b)})}),L.querySelectorAll(".btn-table-add").forEach(R=>{R.addEventListener("click",b=>{b.stopPropagation(),b.preventDefault();const tt=R.getAttribute("data-parent-id")||"",Wt=R.getAttribute("data-parent-name")||"Tokoh Ini",wt=parseInt(R.getAttribute("data-gen")||"1")||1;oo({id:tt,fullName:Wt},wt)})})};v.addEventListener("input",()=>{d=v.value,w=1,H()}),_.addEventListener("change",()=>{c=_.value||"all";const N=document.getElementById("master-status-filter");N&&N.value!==c&&(N.value=c),w=1,H()}),i.querySelectorAll(".ot-sortable-th").forEach(N=>{const Y=()=>{const W=N.getAttribute("data-sort");if(!W)return;f===W?y=y==="asc"?"desc":"asc":(f=W,y="asc"),i.querySelectorAll(".ot-sortable-th").forEach(Q=>{Q.setAttribute("aria-sort","none");const Z=Q.querySelector(".ot-sort-indicator");Z&&(Z.textContent="")}),N.setAttribute("aria-sort",y==="asc"?"ascending":"descending");const U=N.querySelector(".ot-sort-indicator");U&&(U.textContent=y==="asc"?"↑":"↓"),w=1,H()};N.addEventListener("click",Y),N.addEventListener("keydown",W=>{const U=W;(U.key==="Enter"||U.key===" ")&&(U.preventDefault(),Y())})}),B.addEventListener("change",()=>{h=parseInt(B.value,10)||10,w=1,H()}),k.addEventListener("click",()=>{w>1&&(w-=1,H())}),x.addEventListener("click",()=>{w<A&&(w+=1,H())}),H()}catch(r){console.error("Gagal memuat tabel silsilah:",r),i.innerHTML='<div class="ot-card" style="text-align: center; color: var(--accent-red); padding: 40px;">Gagal memuat tabel silsilah.</div>'}}}function $d(o){var c,f;const t=document.getElementById("modal-command-palette"),n=document.getElementById("cmd-palette-input"),a=document.getElementById("cmd-palette-list");if(!t||!n||!a)return;let e=0,i=[],r=[],s=null;window.addEventListener("tarombo:proposals-updated",()=>{r=[]}),window.addEventListener("tarombo:tree-updated",()=>{r=[]});const l=async()=>{if(r.length>0)return r;try{const{rootData:y}=await Xe(),w=[],A=h=>{if(!h)return;w.push({name:h.fullName||h.taromboName||"-",gen:Number(h.generationLevel||h.generation||1),huta:h.originVillage||h.origin||"Samosir"});const L=h.children||h._children||[];Array.isArray(L)&&L.forEach(A)};Array.isArray(y)?y.forEach(A):A(y),r=w}catch{r=[]}return r},u=()=>{t.classList.contains("show")&&(t.classList.remove("show"),t.setAttribute("aria-hidden","true"),n.value="",s&&s.isConnected&&s.focus(),s=null)},p=async y=>{const w=y.trim().toLowerCase(),A=[{kind:"action",label:q("Bungka Bagan Tarombo","Buka Bagan Silsilah"),sublabel:q("Tampilan grafik pohon tarombo interaktif","Tampilan grafik pohon silsilah interaktif"),badge:q("Navigasi","Navigasi"),run:()=>o.navigateToSection("view-tree")},{kind:"action",label:q("Bungka Halaman Bona & Dashboard","Buka Halaman Beranda & Dashboard"),sublabel:q("Ringkasan KPI, dangka ompu, & usulan tarombo","Ringkasan KPI, cabang leluhur, & usulan silsilah"),badge:q("Navigasi","Navigasi"),run:()=>o.navigateToSection("view-dashboard")},{kind:"action",label:q("Bungka Turiturian & Sejarah","Buka Halaman Sejarah Lengkap"),sublabel:q("Kronologi 7 babak, kamus tutur, & formulir pangidoan","Kronologi 7 babak, kamus istilah, & formulir usulan"),badge:q("Navigasi","Navigasi"),run:()=>o.navigateToSection("view-sejarah")},{kind:"action",label:q("Cek Partuturon / Martutur","Cek Kekerabatan / Partuturon"),sublabel:q("Etong parhundulan tutur ni dua tokoh","Hitung hubungan kekerabatan antar dua tokoh"),badge:q("Ulaon","Alat"),run:()=>o.openPartuturon()},{kind:"action",label:q("Bungka Gombar & Pustaha","Buka Galeri & Naskah"),sublabel:q("Inventaris prasasti tugu & surat parpadanan","Inventaris prasasti tugu & surat parpadanan"),badge:q("Navigasi","Navigasi"),run:()=>o.navigateToSection("view-gallery")},{kind:"action",label:q("Paraturan Akun & Sistem","Pengaturan Akun & Sistem"),sublabel:q("Profil, sandi, hata, tema, & cadangan JSON","Profil, kata sandi, bahasa, tema, & cadangan JSON"),badge:q("Navigasi","Navigasi"),run:()=>o.navigateToSection("view-settings")},{kind:"action",label:q("Ganti Tema Visual (Tiur / Golap)","Ganti Tema Visual (Terang / Gelap)"),sublabel:q("Ubah rupa tampilan tiur manang golap","Ubah tampilan terang atau gelap"),badge:q("Tema","Tema"),run:()=>o.toggleTheme()},{kind:"action",label:q("Pintasan Keyboard (?)","Pintasan Keyboard (?)"),sublabel:q("Bereng daftar tombol hatop kanvas & aplikasi","Lihat daftar tombol cepat kanvas & aplikasi"),badge:q("Pangurupion","Bantuan"),run:()=>o.openShortcuts()}],h=await l(),L=A.filter(C=>!w||ka(`${C.label} ${C.sublabel}`,w)),T=h.filter(C=>!w||ka(`${C.name} ${C.huta}`,w)).slice(0,w?8:5).map(C=>({kind:"member",label:C.name,sublabel:`Sundut G${C.gen} · ${C.huta}`,badge:`G${C.gen}`,run:()=>o.focusMember(C.name)}));if(i=[...L,...T],e>=i.length&&(e=0),i.length===0){a.innerHTML=`<div style="padding: 24px 16px; text-align: center; font-size: 12.5px; color: var(--text-muted);">${q("Ndang adong hasil na hombar tu","Tidak ada hasil yang cocok untuk")} "${z(y)}".</div>`;return}a.innerHTML=i.map((C,k)=>`
        <button type="button" class="ot-cmd-item${k===e?" active":""}" data-cmd-idx="${k}" role="option" aria-selected="${k===e}">
          <div style="min-width: 0;">
            <strong style="display: block; font-size: 13px; color: var(--text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${z(C.label)}</strong>
            <span style="display: block; font-size: 11.5px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${z(C.sublabel)}</span>
          </div>
          <span class="ot-cmd-badge">${z(C.badge)}</span>
        </button>`).join("")},g=async()=>{s=document.activeElement,n.value="",e=0,t.classList.add("show"),t.setAttribute("aria-hidden","false"),await p(""),setTimeout(()=>n.focus(),30)},d=y=>{const w=i[y];w&&(u(),w.run())};n.addEventListener("input",()=>{e=0,p(n.value)}),t.addEventListener("keydown",y=>{if(y.key==="Escape"){y.preventDefault(),y.stopPropagation(),u();return}if(y.key==="Tab"){Jo(t,y);return}if(y.key==="ArrowDown"){y.preventDefault(),i.length>0&&(e=(e+1)%i.length,p(n.value));return}if(y.key==="ArrowUp"){y.preventDefault(),i.length>0&&(e=(e-1+i.length)%i.length,p(n.value));return}y.key==="Enter"&&(y.preventDefault(),d(e))}),a.addEventListener("click",y=>{const w=y.target.closest(".ot-cmd-item");if(!w)return;const A=parseInt(w.getAttribute("data-cmd-idx")||"0",10);d(A)}),t.addEventListener("click",y=>{y.target===t&&u()}),(c=document.getElementById("btn-close-cmd-palette"))==null||c.addEventListener("click",u),(f=document.getElementById("btn-open-cmd-palette"))==null||f.addEventListener("click",g),document.addEventListener("keydown",y=>{if(y.key==="Escape"&&t.classList.contains("show")){y.preventDefault(),y.stopPropagation(),u();return}(y.metaKey||y.ctrlKey)&&y.key.toLowerCase()==="k"&&(y.preventDefault(),t.classList.contains("show")?u():g())})}function _d(){if(localStorage.getItem("tarombo_tour_done")==="1")return;const o=document.getElementById("container-tree-graphic");if(!o||document.getElementById("ot-tree-tour-card"))return;const t=[{title:q("1. Seret & Zoom Kanvas","1. Geser & Zoom Kanvas"),desc:q("Seret kanvas marhite mouse/jari, pangke scroll 2-arah, manang tombol + / − / Fit di siamun toru.","Seret kanvas dengan mouse/sentuhan, gunakan scroll 2-arah, atau tombol + / − / Fit di kanan bawah.")},{title:q("2. Klik Tokoh & Bereng Keluarga","2. Klik Tokoh & Lihat Keluarga"),desc:q("Klik kartu tokoh laho mambungka Detail, navigasi Amang/Ianakhon, manang tekan / laho mangalului hatop.","Klik kartu tokoh untuk membuka Detail, navigasi Amang/Ianakhon, atau tekan tombol / untuk mencari cepat.")},{title:q("3. Etong Partuturon","3. Hitung Hubungan Partuturon"),desc:q("Pangke tombol Cek Partuturon di toolbar manang Cmd/Ctrl + K laho mangalului tokoh dohot fitur.","Gunakan tombol Cek Partuturon di toolbar atau Cmd/Ctrl + K untuk melompat ke tokoh & fitur mana saja.")}];let n=0;const a=document.createElement("aside");a.id="ot-tree-tour-card",a.className="ot-tree-tour-card",a.setAttribute("role","region"),a.setAttribute("aria-label",q("Panogunoguon Singkat Bagan Tarombo","Panduan Singkat Bagan Tarombo"));const e=()=>{localStorage.setItem("tarombo_tour_done","1"),a.remove()},i=()=>{var l,u;const r=t[n],s=n===t.length-1;a.innerHTML=`
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px;">
        <span style="font-family: var(--font-mono); font-size: 10px; font-weight: 700; color: var(--accent-red); text-transform: uppercase;">${q("Panogunoguon","Panduan")} ${n+1} / ${t.length}</span>
        <button id="ot-tour-skip" type="button" style="background: transparent; border: none; color: var(--text-muted); font-size: 11px; cursor: pointer;">${q("Boluson","Lewati")}</button>
      </div>
      <strong style="font-size: 13.5px; color: var(--text-main);">${z(r.title)}</strong>
      <p style="margin: 0; font-size: 12px; line-height: 1.5; color: var(--text-secondary);">${z(r.desc)}</p>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
        <div style="display: flex; gap: 4px;">
          ${t.map((p,g)=>`<span style="width: ${g===n?16:6}px; height: 6px; border-radius: 99px; background: ${g===n?"var(--accent-red)":"var(--border-strong)"}; transition: width 0.2s;"></span>`).join("")}
        </div>
        <button id="ot-tour-next" type="button" class="ot-btn-primary" style="height: 28px; padding: 0 12px; font-size: 11.5px;">${s?q("Sae","Selesai"):q("Torushon","Lanjut")}</button>
      </div>
    `,(l=a.querySelector("#ot-tour-skip"))==null||l.addEventListener("click",e),(u=a.querySelector("#ot-tour-next"))==null||u.addEventListener("click",()=>{s?e():(n+=1,i())})};i(),o.appendChild(a)}function Pd(o){const t=c=>String(c||"-").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),n=t(o.fullName||"Tokoh Tarombo"),a=o.taromboName&&o.taromboName!==o.fullName?t(`(${o.taromboName})`):"",e=t(`Sundut G${o.generationLevel||1}`),i=t(o.spouseInfo&&o.spouseInfo.trim()!==""?o.spouseInfo:q("Ndang diisi dope","Belum diisi")),r=t(o.originVillage&&o.originVillage.trim()!==""?o.originVillage:"Samosir"),s=o.isAlive?"Mangolu (Dihahipason)":"Nunga Marujung Ngolu",l=`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="760" height="420" viewBox="0 0 760 420">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FAF7F2"/>
      <stop offset="100%" stop-color="#EFE8DC"/>
    </linearGradient>
    <linearGradient id="accentBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#9D2929"/>
      <stop offset="100%" stop-color="#C69B52"/>
    </linearGradient>
  </defs>
  <rect width="760" height="420" rx="20" fill="url(#bgGrad)"/>
  <rect x="14" y="14" width="732" height="392" rx="16" fill="none" stroke="#D8CEBE" stroke-width="1.5"/>
  <rect x="14" y="14" width="732" height="8" rx="4" fill="url(#accentBar)"/>

  <text x="44" y="64" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#9D2929" letter-spacing="2">TAROMBO RAJA SIDABUKKE · KARTU TUTUR</text>
  <rect x="600" y="42" width="116" height="30" rx="15" fill="#9D2929" fill-opacity="0.12"/>
  <text x="658" y="62" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#9D2929">${e}</text>

  <text x="44" y="128" font-family="Georgia, serif" font-size="34" font-weight="700" fill="#171717">${n}</text>
  ${a?`<text x="44" y="160" font-family="sans-serif" font-size="16" fill="#6B655B">${a}</text>`:""}

  <line x1="44" y1="186" x2="716" y2="186" stroke="#DFD6C7" stroke-width="1.5"/>

  <text x="44" y="226" font-family="sans-serif" font-size="12" font-weight="700" fill="#7A7267">PARRIPEAN (ISTRI / BORU)</text>
  <text x="44" y="252" font-family="sans-serif" font-size="18" font-weight="600" fill="#171717">${i}</text>

  <text x="400" y="226" font-family="sans-serif" font-size="12" font-weight="700" fill="#7A7267">HUTA / BONA PASOGIT</text>
  <text x="400" y="252" font-family="sans-serif" font-size="18" font-weight="600" fill="#171717">${r}</text>

  <text x="44" y="308" font-family="sans-serif" font-size="12" font-weight="700" fill="#7A7267">STATUS</text>
  <text x="44" y="334" font-family="sans-serif" font-size="16" font-weight="600" fill="#2D6A4F">${t(s)}</text>

  <line x1="44" y1="362" x2="716" y2="362" stroke="#DFD6C7" stroke-width="1"/>
  <text x="44" y="388" font-family="sans-serif" font-size="12" fill="#7A7267">Punguan Raja Sidabukke Dohot Boruna · Sangkal Sibatubatu, Samosir</text>
</svg>`,u=(o.fullName||"tokoh").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""),p=new Blob([l],{type:"image/svg+xml;charset=utf-8"}),g=URL.createObjectURL(p),d=new Image;d.onload=()=>{try{const c=document.createElement("canvas");c.width=760,c.height=420;const f=c.getContext("2d");if(!f)throw new Error("No canvas context");f.drawImage(d,0,0),c.toBlob(y=>{if(URL.revokeObjectURL(g),!y)return;const w=URL.createObjectURL(y),A=document.createElement("a");A.href=w,A.download=`kartu-tutur-${u||"sidabukke"}.png`,document.body.appendChild(A),A.click(),A.remove(),URL.revokeObjectURL(w),et(q("Kartu Tutur PNG marhasil diunduh!","Kartu Tutur PNG berhasil diunduh!"),"success")},"image/png")}catch{URL.revokeObjectURL(g)}},d.onerror=()=>{const c=document.createElement("a");c.href=g,c.download=`kartu-tutur-${u||"sidabukke"}.svg`,document.body.appendChild(c),c.click(),c.remove(),URL.revokeObjectURL(g),et(q("Kartu Tutur SVG marhasil diunduh!","Kartu Tutur SVG berhasil diunduh!"),"success")},d.src=g}let zn=null,Ni=null,Wr=0;async function Nd(o){const t=++Wr,n=document.getElementById("detail-family-links");if(n){n.innerHTML="";try{const{rootData:a}=await Xe();if(t!==Wr||!a)return;let e=null,i=null;const r=(p,g)=>{if(!i){if(o.id&&p.id===o.id||p.fullName&&p.fullName===o.fullName){i=p,e=g;return}for(const d of p.children||[])r(d,p)}};if(r(a,null),!i)return;const s=((e==null?void 0:e.children)||[]).filter(p=>p!==i),l=i.children||[],u=[];if(e&&u.push({role:"Amang",node:e}),s.slice(0,4).forEach(p=>u.push({role:"Haha/Anggi",node:p})),l.slice(0,6).forEach(p=>u.push({role:"Ianakhon",node:p})),u.length===0)return;n.innerHTML=`
      <span class="ot-label" style="margin-bottom: 0;">Keluarga Inti (Klik laho mamereng)</span>
      <div class="ot-family-chips">
        ${u.map((p,g)=>`
          <button type="button" class="ot-family-chip" data-fam-idx="${g}">
            <span class="ot-family-chip-role">${z(p.role)}</span>
            <span>${z(p.node.fullName||"-")}</span>
          </button>
        `).join("")}
      </div>
    `,n.querySelectorAll(".ot-family-chip").forEach(p=>{p.addEventListener("click",()=>{var c;const g=Number(p.getAttribute("data-fam-idx")),d=(c=u[g])==null?void 0:c.node;d&&qa(d)})}),Yi(n,".ot-family-chip")}catch{}}}function nl(){const o=document.activeElement;o&&o!==document.body&&!o.closest("#modal-member-detail, #modal-add-member")&&(zn=o)}function Ci(){zn&&zn.isConnected&&zn.focus(),zn=null}function qa(o,t){Ni=o,nl();const n=document.getElementById("modal-add-member");n&&(n.classList.remove("show"),n.style.display="none",n.setAttribute("aria-hidden","true"));const a=document.getElementById("modal-member-detail");if(!a)return;const e=document.getElementById("detail-view-mode"),i=document.getElementById("form-edit-member"),r=document.getElementById("detail-name"),s=document.getElementById("detail-alias"),l=document.getElementById("detail-status"),u=document.getElementById("detail-gen"),p=document.getElementById("detail-spouse"),g=document.getElementById("detail-origin"),d=document.getElementById("detail-notes"),c=document.getElementById("edit-member-id"),f=(o.fullName||"Tokoh").trim();r&&(r.innerText=f),s&&(s.innerText=o.taromboName&&o.taromboName!==o.fullName?`(${o.taromboName})`:"");const y=document.getElementById("detail-avatar");if(y){const C=f.replace(/\b(op\.|ompu|raja)\b/gi,"").trim().split(/\s+/).filter(Boolean),k=C.length>=2?`${C[0][0]}${C[1][0]}`.toUpperCase():f.slice(0,2).toUpperCase();y.textContent=k||"RS";const x=f.toLowerCase();y.style.background=x.includes("marsait")||x.includes("lipan")?"#C69B52":x.includes("unggul")?"#3B5B75":"#9D2929"}l&&(!!o.isAlive?(l.innerText=q("Mangolu (Dihahipason)","Hidup (Sehat)"),l.style.background="rgba(45, 106, 79, 0.14)",l.style.color="var(--accent-emerald)"):(l.innerText=q("Nunga Marujung Ngolu","Wafat"),l.style.background="rgba(107, 114, 128, 0.14)",l.style.color="var(--text-muted)")),u&&(u.innerText=q(`Sundut Pa-${o.generationLevel||1}`,`Generasi Ke-${o.generationLevel||1}`)),p&&(p.innerText=o.spouseInfo&&o.spouseInfo.trim()!==""?o.spouseInfo:q("(Ndang diisi dope)","(Belum diisi)"),p.style.fontStyle=o.spouseInfo?"normal":"italic"),g&&(g.innerText=o.originVillage&&o.originVillage.trim()!==""?o.originVillage:q("(Ndang diisi dope)","(Belum diisi)"),g.style.fontStyle=o.originVillage?"normal":"italic"),d&&(d.innerText=o.notes&&o.notes.trim()!==""?o.notes:q("(Ndang diisi dope — Klik tombol di toru laho manambai)","(Belum diisi — Klik tombol di bawah untuk melengkapi)"),d.style.fontStyle=o.notes?"normal":"italic"),c&&(c.value=o.id||"");const w=document.getElementById("edit-proposer"),A=document.getElementById("edit-spouse"),h=document.getElementById("edit-origin"),L=document.getElementById("edit-notes");w&&(w.value=localStorage.getItem("username")||""),A&&(A.value=o.spouseInfo||""),h&&(h.value=o.originVillage||""),L&&(L.value=o.notes||""),e&&(e.style.display="block"),i&&(i.style.display="none"),Nd(o),a.classList.add("show"),a.style.display="flex",a.style.pointerEvents="auto",a.setAttribute("aria-hidden","false");const T=a.querySelector(".modal-box-animated");Ta(T),t&&md(t,document.getElementById("detail-avatar")||T),setTimeout(()=>{var C;(C=document.getElementById("btn-close-detail")||document.getElementById("btn-close-detail-x"))==null||C.focus()},40)}function oo(o,t){nl();const n=document.getElementById("modal-member-detail");n&&(n.classList.remove("show"),n.style.display="none",n.style.pointerEvents="none",n.setAttribute("aria-hidden","true"));const a=document.getElementById("modal-add-member");if(!a){console.error("Elemen #modal-add-member tidak ditemukan!");return}const e=document.getElementById("add-parent-id"),i=document.getElementById("add-parent-name"),r=document.getElementById("add-generation"),s=document.getElementById("add-fullname"),l=document.getElementById("add-tarombo-name"),u=document.getElementById("add-spouse"),p=document.getElementById("add-origin"),g=document.getElementById("add-gender"),d=document.getElementById("add-is-alive");e&&(e.value=o.id||""),i&&(i.innerText=o.fullName||"Tokoh Ini"),r&&(r.value=`${(Number(t)||1)+1}`),s&&(s.value=""),l&&(l.value=""),u&&(u.value=""),p&&(p.value=""),g&&(g.value="MALE"),d&&(d.value="true"),[s,l,u,p].forEach(f=>{f&&(f.removeAttribute("disabled"),f.removeAttribute("readonly"),f.style.pointerEvents="auto",f.style.userSelect="text")}),a.classList.add("show"),a.style.display="flex",a.style.pointerEvents="auto",a.style.zIndex="999999",a.setAttribute("aria-hidden","false");const c=a.querySelector(".modal-box-animated");c&&(c.style.pointerEvents="auto",c.onmousedown=f=>f.stopPropagation(),c.onpointerdown=f=>f.stopPropagation(),c.onclick=f=>f.stopPropagation(),c.onkeydown=f=>{if(f.key==="Escape"){f.stopPropagation(),ol();return}f.key==="Tab"&&Jo(a,f),f.stopPropagation()},Ta(c)),setTimeout(()=>{s&&s.focus()},100)}function ol(){let o=!1;const t=document.getElementById("modal-member-detail"),n=document.getElementById("modal-add-member");return t!=null&&t.classList.contains("show")&&(Vo(t.querySelector(".modal-box-animated"),()=>{t.classList.remove("show"),t.style.display="none",t.setAttribute("aria-hidden","true")}),o=!0),n!=null&&n.classList.contains("show")&&(Vo(n.querySelector(".modal-box-animated"),()=>{n.classList.remove("show"),n.style.display="none",n.setAttribute("aria-hidden","true")}),o=!0),o&&Ci(),o}function Cd(){var f,y,w;const o=document.getElementById("modal-member-detail"),t=document.getElementById("btn-close-detail"),n=document.getElementById("btn-close-detail-x"),a=document.getElementById("btn-open-edit-member"),e=document.getElementById("btn-cancel-edit"),i=document.getElementById("detail-view-mode"),r=document.getElementById("form-edit-member"),s=()=>{o&&Vo(o.querySelector(".modal-box-animated"),()=>{o.classList.remove("show"),o.style.display="none",o.setAttribute("aria-hidden","true"),r&&(r.style.display="none"),i&&(i.style.display="block"),Ci()})};t==null||t.addEventListener("click",s),n==null||n.addEventListener("click",s),o==null||o.addEventListener("click",A=>{A.target===o&&s()});const l=document.getElementById("btn-detail-copy-tutur");l==null||l.addEventListener("click",async()=>{var v,_,B,H,N,Y,W,U,Q,Z,dt,R,b;const A=((_=(v=document.getElementById("detail-name"))==null?void 0:v.textContent)==null?void 0:_.trim())||"-",h=((H=(B=document.getElementById("detail-alias"))==null?void 0:B.textContent)==null?void 0:H.trim())||"",L=((Y=(N=document.getElementById("detail-gen"))==null?void 0:N.textContent)==null?void 0:Y.trim())||"-",T=((U=(W=document.getElementById("detail-spouse"))==null?void 0:W.textContent)==null?void 0:U.trim())||"-",C=((Z=(Q=document.getElementById("detail-origin"))==null?void 0:Q.textContent)==null?void 0:Z.trim())||"-",k=((R=(dt=document.getElementById("detail-notes"))==null?void 0:dt.textContent)==null?void 0:R.trim())||"-",x=[`Nama: ${A}${h?` ${h}`:""}`,`Sundut: ${L}`,`Parripean: ${T}`,`Huta: ${C}`,`Catatan: ${k}`].join(`
`);try{await((b=navigator.clipboard)==null?void 0:b.writeText(x));const tt=l.textContent||"Salin Tutur";l.textContent="Tersalin ✓",setTimeout(()=>{l.textContent=tt},2e3),et("Data tutur tokoh berhasil disalin ke clipboard!","success")}catch{et("Gagal menyalin data tutur.","error")}}),(f=document.getElementById("btn-detail-focus-tree"))==null||f.addEventListener("click",()=>{var h,L;const A=((L=(h=document.getElementById("detail-name"))==null?void 0:h.textContent)==null?void 0:L.trim())||"";s(),A&&A!=="-"&&window.dispatchEvent(new CustomEvent("tarombo:focus-member",{detail:A}))}),(y=document.getElementById("btn-detail-download-card"))==null||y.addEventListener("click",()=>{Ni&&(Pd(Ni),et("Kartu tutur PNG nunga diunduh!","success"))}),(w=document.getElementById("btn-detail-partuturon"))==null||w.addEventListener("click",()=>{var h,L;const A=((L=(h=document.getElementById("detail-name"))==null?void 0:h.textContent)==null?void 0:L.trim())||"";s(),window.dispatchEvent(new CustomEvent("tarombo:open-partuturon",{detail:A!=="-"?A:""}))}),a==null||a.addEventListener("click",()=>{i&&(i.style.display="none"),r&&(r.style.display="flex"),setTimeout(()=>{var A;(A=document.getElementById("edit-spouse"))==null||A.focus()},40)}),e==null||e.addEventListener("click",()=>{r&&(r.style.display="none"),i&&(i.style.display="block")});const u=document.getElementById("modal-add-member"),p=document.getElementById("btn-close-add-modal"),g=document.getElementById("btn-cancel-add"),d=document.getElementById("form-add-member"),c=()=>{u&&Vo(u.querySelector(".modal-box-animated"),()=>{u.classList.remove("show"),u.style.display="none",u.setAttribute("aria-hidden","true"),Ci()})};p==null||p.addEventListener("click",c),g==null||g.addEventListener("click",c),u==null||u.addEventListener("click",A=>{A.target===u&&c()}),d==null||d.addEventListener("submit",async A=>{var R,b,tt,Wt,wt,O;A.preventDefault();const h=d.querySelector('button[type="submit"]'),L=document.getElementById("add-parent-id").value.trim(),T=document.getElementById("add-fullname").value.trim();if(T.length<2){et("Goar lengkap tokoh minimal 2 karakter.","error");return}if(!L){et("Pilih tokoh induk terlebih dahulu sebelum menambah keturunan.","error");return}const C=document.getElementById("add-tarombo-name").value.trim(),k=parseInt(document.getElementById("add-generation").value,10);if(Number.isNaN(k)||k<1||k>30){et("Sundut / generasi harus di antara 1 sampai 30.","error");return}const v=(((R=document.getElementById("add-gender"))==null?void 0:R.value)||"MALE")==="FEMALE"?"FEMALE":"MALE",B=(((b=document.getElementById("add-is-alive"))==null?void 0:b.value)||"true")!=="false",H=document.getElementById("add-spouse").value.trim(),N=document.getElementById("add-origin").value.trim();if(!localStorage.getItem("token")){et("Silakan login terlebih dahulu untuk mengusulkan atau menambah keturunan.","error");return}const W=sn(),U=(localStorage.getItem("role")||"").toUpperCase(),Q=localStorage.getItem("username")||"Ruas Pomparan",Z=U.includes("ADMIN");la(h,"loading");const dt=(F,K="info")=>{const it=ca("tarombo_pending_proposals");it.unshift({id:`prop-${Date.now()}`,time:new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}),name:T,desc:`Usulan pomparan baru (Sundut G${k})${N?` · ${N}`:""}`,type:"add",parentId:L,fullName:T,taromboName:C||T,generationLevel:k,gender:v,isAlive:B,spouseInfo:H,originVillage:N,proposer:Q,status:"pending"}),localStorage.setItem("tarombo_pending_proposals",JSON.stringify(it)),window.dispatchEvent(new CustomEvent("tarombo:proposals-updated")),et(F,K),d.reset(),c()};if(!Z){const F=JSON.stringify({type:"add",parentId:L,fullName:T,taromboName:C||T,generationLevel:k,gender:v,isAlive:B,spouseInfo:H,originVillage:N,proposer:Q});if(!W.Authorization){dt("Disimpan di antrean lokal Admin (Mode Offline).","info"),la(h,"idle");return}try{const K=await Se(`${Oe}/api/claims`,{method:"POST",headers:{"Content-Type":"application/json",...W},body:JSON.stringify({personId:L,proposedName:T,proposedTarombo:C||T,proposedNotes:F,reason:`[USULAN TAMBAH ANAK] [Parent: ${L}] [Sundut: G${k}] [Gender: ${v}] [Status: ${B?"Hidup":"Wafat"}] [Parripean: ${H||"-"}] [Huta: ${N||"-"}] [Pengusul: ${Q}]`})},2e3),it=await K.json().catch(()=>({}));if(!K.ok){et(it.message||"Gagal mengirim usulan keturunan baru.","error"),la(h,"idle");return}window.dispatchEvent(new CustomEvent("tarombo:proposals-updated")),et("Pangidoan nunga ditongos! Paimahon verifikasi sian Admin.","success"),la(h,"success"),d.reset(),setTimeout(()=>{la(h,"idle"),c()},380)}catch{dt("Server tidak terjangkau. Usulan disimpan di antrean lokal Admin.","info"),la(h,"idle")}return}if(!W.Authorization){dt("Mode Offline: penambahan tokoh disimpan di antrean lokal.","info"),la(h,"idle");return}try{et("Menyimpan pomparan dan memperbarui silsilah...","info");const F=await Se(`${Oe}/api/genealogy/add-and-seed`,{method:"POST",headers:{"Content-Type":"application/json",...W},body:JSON.stringify({parentId:L,fullName:T,taromboName:C||T,generationLevel:k,gender:v,isAlive:B,spouseInfo:H,originVillage:N})},2e3),K=await F.json().catch(()=>({}));if(F.ok){Yo(),window.dispatchEvent(new CustomEvent("tarombo:tree-updated")),et("Horas! Anggota berhasil ditambahkan & data tersinkronisasi.","success"),la(h,"success"),d.reset(),setTimeout(()=>{la(h,"idle"),c()},380);const it=((tt=document.getElementById("master-branch-filter"))==null?void 0:tt.value)||"",M=parseInt(((Wt=document.getElementById("master-gen-filter"))==null?void 0:Wt.value)||"0",10),at=M>0?M:void 0,X=(wt=document.getElementById("master-status-filter"))==null?void 0:wt.value,ot=X==="alive"||X==="deceased"?X:"all",mt=(O=document.querySelector(".btn-sub-view.active"))==null?void 0:O.getAttribute("data-view");mt==="list"?tl("#container-tree-list",it,at,ot):mt==="generation"?el("#container-tree-gen",it,at,ot):mt==="table"?al("#container-tree-table",it,at,"",ot):il("#genealogy-svg",it,at,ot)}else et(K.message||"Gagal menambahkan pomparan baru.","error"),la(h,"idle")}catch{dt("Disimpan di antrean lokal Admin (Mode Offline).","info"),la(h,"idle")}})}function Ke(o){var r,s,l;const t=o.ancestors?o.ancestors()[o.ancestors().length-1]:o,n=(((r=t==null?void 0:t.data)==null?void 0:r.fullName)||"").toLowerCase(),a=n.includes("dukit talun")||n.includes("marsait lipan")||n.includes("guru marsait")||n.includes("ni unggul");let e=o;if(a)e=t;else for(;e.parent&&e.parent.depth>=1;)e=e.parent;const i=(((s=e==null?void 0:e.data)==null?void 0:s.fullName)||((l=o==null?void 0:o.data)==null?void 0:l.fullName)||"").toLowerCase();return i.includes("dukit talun")?{key:"dukit",label:"op-dukit-talun",color:"#9D2929"}:i.includes("marsait lipan")||i.includes("guru marsait")?{key:"lipan",label:"op-marsait-lipan",color:"#C69B52"}:i.includes("ni unggul")?{key:"unggul",label:"op-ni-unggul",color:"#3B5B75"}:{key:"main",label:"bona",color:"#171717"}}function Xr(o,t){const n=o.x,a=o.y+66,e=t.x,i=t.y-18;if(Math.abs(n-e)<1)return`M ${n} ${a} L ${e} ${i}`;const r=a+(i-a)*.5,s=e-n,l=Math.min(14,Math.abs(s)/2,Math.abs(i-a)/2),u=s>0?1:-1;return[`M ${n} ${a}`,`L ${n} ${r-l}`,`Q ${n} ${r} ${n+u*l} ${r}`,`L ${e-u*l} ${r}`,`Q ${e} ${r} ${e} ${r+l}`,`L ${e} ${i}`].join(" ")}function Jr(o){const t=o._children||[];let n=0;for(const a of t)n+=1+Wi(a);return n}function Wi(o){const t=o.children||o._children||[];let n=0;for(const a of t)n+=1+Wi(a);return n}let Ne=!1,fa=null,Eo=null,Ao=null,Mi=null,Xn=null,Ri=null,ba=[],An=0,Ge={minX:-500,maxX:500,minY:0,maxY:800};function Zr(o){const t=document.getElementById("ot-minimap-viewport"),n=document.querySelector("#container-tree-graphic");if(!t||!n)return;const a=n.clientWidth||1200,e=n.clientHeight||640,{minX:i,maxX:r,minY:s,maxY:l}=Ge,u=Math.max(1,r-i),p=Math.max(1,l-s),g=Math.min(148/u,98/p),d=(160-u*g)/2,c=(110-p*g)/2,f=(0-o.x)/o.k,y=(0-o.y)/o.k,w=a/o.k,A=e/o.k,h=d+(f-i)*g,L=c+(y-s)*g,T=Math.max(8,w*g),C=Math.max(8,A*g);t.setAttribute("x",h.toFixed(1)),t.setAttribute("y",L.toFixed(1)),t.setAttribute("width",T.toFixed(1)),t.setAttribute("height",C.toFixed(1))}async function il(o,t,n,a="all"){const e=Ze(o);if(e.empty())return;fa=null,ba=[],An=0;const i=document.getElementById("ot-search-match-nav");i&&(i.style.display="none"),e.selectAll("*").remove();const r=document.querySelector("#container-tree-graphic"),s=r?r.clientWidth:1200,l=document.getElementById("tree-hover-tooltip"),u=document.getElementById("tt-name"),p=document.getElementById("tt-gen"),g=document.getElementById("tt-spouse"),d=document.getElementById("tt-origin"),c=document.getElementById("tt-notes-box");e.append("rect").attr("width","100%").attr("height","100%").attr("fill","transparent").style("pointer-events","all").style("cursor","grab");const f=e.append("g").attr("class","tree-group"),y=f.append("g").attr("class","travel-dots-layer");let w=0,A=Ca;const h=cl().scaleExtent([.15,3]).filter(x=>{const v=x.target;return v.closest(".modal-backdrop-blur")||v.tagName==="INPUT"||v.tagName==="SELECT"||v.tagName==="BUTTON"||v.tagName==="TEXTAREA"?!1:!x.button}).on("start",()=>{e.select("rect").style("cursor","grabbing")}).on("zoom",x=>{f.attr("transform",x.transform);const v=document.getElementById("ot-zoom-pct");v&&(v.textContent=`${Math.round(x.transform.k*100)}%`),A=x.transform,w||(w=requestAnimationFrame(()=>{w=0,Zr(A)})),l&&(l.style.display="none")}).on("end",()=>{e.select("rect").style("cursor","grab")});e.call(h),e.on("wheel",x=>{if(x.ctrlKey||x.metaKey)return;x.preventDefault();const v=ro(e.node()),_=x.shiftKey?-x.deltaY:-x.deltaX,B=x.shiftKey?0:-x.deltaY,H=v.translate(_/v.k,B/v.k);e.call(h.transform,H),l&&(l.style.display="none")},{passive:!1}),Mi=h;const L=120,T=x=>{if(!r||r.offsetParent===null||document.querySelector(".modal-backdrop-blur.show, .ot-mobile-drawer.show"))return;const v=document.activeElement;if(v&&(v.tagName==="INPUT"||v.tagName==="TEXTAREA"||v.tagName==="SELECT"||v.isContentEditable))return;if(x.key==="+"||x.key==="="){x.preventDefault(),e.transition().duration(180).call(h.scaleBy,1.2),l&&(l.style.display="none");return}if(x.key==="-"||x.key==="_"){x.preventDefault(),e.transition().duration(180).call(h.scaleBy,.82),l&&(l.style.display="none");return}if(x.key==="Escape"&&Ne&&fa){fa=null,f.selectAll("g.node").classed("ot-graph-focus-dim",!1),f.selectAll("path.link").classed("ot-graph-focus-dim",!1).classed("ot-link-ancestor",!1).classed("ot-link-descendant",!1).attr("stroke-opacity",.72).attr("stroke-width",2.2);return}if(x.key==="0"){x.preventDefault();const Y=(r==null?void 0:r.clientWidth)||s;e.transition().duration(300).call(h.transform,Ca.translate(Y/2,L).scale(.68)),l&&(l.style.display="none");return}const _=80;let B=0,H=0;if(x.key==="ArrowLeft")B=_;else if(x.key==="ArrowRight")B=-_;else if(x.key==="ArrowUp")H=_;else if(x.key==="ArrowDown")H=-_;else return;x.preventDefault();const N=ro(e.node());e.transition().duration(120).call(h.transform,N.translate(B/N.k,H/N.k)),l&&(l.style.display="none")};Eo&&window.removeEventListener("keydown",Eo),Eo=T,window.addEventListener("keydown",Eo),Ze("#btn-zoom-in").on("click",()=>{e.transition().duration(240).call(h.scaleBy,1.3),l&&(l.style.display="none")}),Ze("#btn-zoom-out").on("click",()=>{e.transition().duration(240).call(h.scaleBy,.7),l&&(l.style.display="none")}),Ze("#btn-zoom-reset").on("click",()=>{const x=(r==null?void 0:r.clientWidth)||s;e.transition().duration(360).call(h.transform,Ca.translate(x/2,L).scale(.68)),l&&(l.style.display="none")});const C=x=>{const v=document.getElementById("ot-tree-source-dot"),_=document.getElementById("ot-tree-source-text");v&&(v.style.background=x?"var(--accent-emerald)":"var(--accent-gold)"),_&&(_.textContent=x?"Server Aktif":"Mode Arsip Offline")},k=x=>{const v=document.getElementById("ot-tree-breadcrumb");if(!v||!x)return;const _=(x.ancestors?x.ancestors():[x]).slice().reverse().map(B=>{var H;return((H=B.data)==null?void 0:H.fullName)||""}).filter(Boolean);_.length>0&&(v.textContent=_.join(" → "))};try{let x=function(M,at,X){if(Q||!M.getTotalLength)return;const ot=y.append("circle").attr("r",3.2).attr("fill",at).attr("opacity",0);zt.to(ot.node(),{motionPath:{path:M,align:M,alignOrigin:[.5,.5]},duration:.72,delay:X,ease:"power2.inOut",onStart:()=>{ot.attr("opacity",.95)},onComplete:()=>{ot.transition().duration(180).attr("opacity",0).remove()}})},v=function(M){const at=document.getElementById("ot-tree-breadcrumb");if(!M){if(f.selectAll("g.node").classed("ot-graph-focus-dim",!1),f.selectAll("path.link").classed("ot-graph-focus-dim",!1).classed("ot-link-ancestor",!1).classed("ot-link-descendant",!1).attr("stroke-opacity",.72).attr("stroke-width",2.2),at&&Xn){const V=H.fullName||"Raja Sinalin";at.textContent=`${V} · ${f.selectAll("g.node").size()} tokoh tampil`}return}const X=new Set(M.ancestors()),ot=new Set(M.descendants()),mt=new Set([...X,...ot]);if(f.selectAll("g.node").classed("ot-graph-focus-dim",V=>!mt.has(V)),f.selectAll("path.link").classed("ot-graph-focus-dim",V=>!(mt.has(V.source)&&mt.has(V.target))).classed("ot-link-ancestor",V=>X.has(V.source)&&X.has(V.target)).classed("ot-link-descendant",V=>ot.has(V.source)&&ot.has(V.target)).attr("stroke-opacity",V=>mt.has(V.source)&&mt.has(V.target)?1:.16).attr("stroke-width",V=>mt.has(V.source)&&mt.has(V.target)?3.2:1.5),at){const V=M.ancestors().slice().reverse();at.innerHTML=V.map((ft,xt)=>{var I;const Ot=z(((I=ft.data)==null?void 0:I.fullName)||"Tokoh");return xt===V.length-1?`<strong style="color:var(--text-main)">${Ot}</strong>`:`<button type="button" class="ot-breadcrumb-link" data-bc-idx="${xt}">${Ot}</button>`}).join(" &rsaquo; ")+` · &uarr; ${Math.max(0,X.size-1)} · &darr; ${Math.max(0,ot.size-1)}`,at.querySelectorAll(".ot-breadcrumb-link").forEach(ft=>{ft.addEventListener("click",()=>{var Ot,I;const xt=V[Number(ft.getAttribute("data-bc-idx"))];xt&&(fa=((Ot=xt.data)==null?void 0:Ot.id)||((I=xt.data)==null?void 0:I.fullName),v(xt),e.transition().duration(480).call(h.transform,Ca.translate(s/2-xt.x*1.1,240-xt.y*1.1).scale(1.1)))})})}},_=function(M){const at=Y(N),X=at.descendants(),ot=at.links(),mt=document.getElementById("ot-tree-breadcrumb");if(mt&&!(Ne&&fa)){const E=H.fullName||"Raja Sinalin";mt.textContent=`${E} · ${X.length} tokoh tampil`}X.forEach(E=>{E.y=E.depth*164});const V=f.selectAll("path.link").data(ot,E=>{var j;return((j=E.target.data)==null?void 0:j.id)||E.target._uid||(E.target._uid=++W)}),ft=V.enter().insert("path","g").attr("class","link").attr("fill","none").attr("stroke",E=>Ke(E.target).color).attr("stroke-opacity",.72).attr("stroke-width",2.2).attr("stroke-linecap","round").attr("d",E=>{if(U&&!Q)return Xr(E.source,E.target);const j=M.x0??M.x,st=(M.y0??M.y)+66;return`M ${j} ${st} L ${j} ${st}`});U&&!Q?ft.each(function(E,j){const st=this,nt=st.getTotalLength?st.getTotalLength():200,kt=Math.min(j*.025,.55);Ze(st).attr("stroke-dasharray",`${nt} ${nt}`).attr("stroke-dashoffset",nt).transition().duration(620).delay(kt*1e3).ease(br).attr("stroke-dashoffset",0).on("end",()=>{Ze(st).attr("stroke-dasharray",null).attr("stroke-dashoffset",null)}),x(st,Ke(E.target).color,kt)}):V.merge(ft).transition().duration(340).attr("stroke",E=>Ke(E.target).color).attr("stroke-opacity",.72).attr("d",E=>Xr(E.source,E.target)),V.exit().transition().duration(240).attr("stroke-opacity",0).attr("d",()=>{const E=M.x,j=M.y+66;return`M ${E} ${j} L ${E} ${j}`}).remove();const xt=f.selectAll("g.node").data(X,E=>{var j;return((j=E.data)==null?void 0:j.id)||E._uid||(E._uid=++W)}),Ot=E=>{var j,st;if(l&&(l.style.display="none"),Ne){const nt=((j=E.data)==null?void 0:j.id)||((st=E.data)==null?void 0:st.fullName);fa===nt?(fa=null,v(null)):(fa=nt,v(E));return}qa(E.data)};let I=0;const rt=xt.enter().append("g").attr("class","node").attr("role","button").attr("tabindex","0").attr("aria-label",E=>{var kt,Ht,jt;const j=((kt=E.data)==null?void 0:kt.fullName)||"Ndang adong goar",st=((Ht=E.data)==null?void 0:Ht.generationLevel)||E.depth+1,nt=((jt=E.data)==null?void 0:jt.originVillage)||"Samosir";return`${j}, Sundut G${st}, ${nt}`}).attr("transform",()=>`translate(${M.x0},${M.y0})`).style("cursor","pointer").on("click",(E,j)=>{const st=E.target;st&&(st.closest(".node-bottom-btn")||st.closest(".node-quick-actions"))||Ot(j)}).on("keydown",(E,j)=>{const st=E.target;st&&(st.closest(".node-bottom-btn")||st.closest(".node-quick-actions"))||E.key!=="Enter"&&E.key!==" "||(E.preventDefault(),E.stopPropagation(),Ot(j))}).on("dblclick",(E,j)=>{if(!Ne)return;const st=E.target;st&&(st.closest(".node-bottom-btn")||st.closest(".node-quick-actions"))||(E.stopPropagation(),l&&(l.style.display="none"),qa(j.data))}).on("mouseenter",function(E,j){k(j);const st=Ke(j);if(!Ne){const kt=new Set(j.ancestors());f.selectAll("path.link").attr("stroke-opacity",Ht=>kt.has(Ht.target)?1:.22).attr("stroke-width",Ht=>kt.has(Ht.target)?3.2:1.7)}if(Ze(this).select("rect.node-card").attr("stroke",st.color).attr("stroke-width",1.5),!l)return;const nt=j.data||{};if(u&&(u.innerText=nt.fullName||"Ndang adong goar"),p&&(p.innerText=`Sundut G${nt.generationLevel||j.depth+1}`),g&&(g.innerText=nt.spouseInfo&&nt.spouseInfo.trim()!==""?nt.spouseInfo:"-"),d&&(d.innerText=nt.originVillage&&nt.originVillage.trim()!==""?nt.originVillage:"-"),c){const kt=nt.notes&&nt.notes.trim()!==""?nt.notes:"Klik laho mamereng Jujur Ngolu ni tokoh.";c.innerText=kt.length>72?kt.substring(0,69)+"...":kt}l.style.display="block",requestAnimationFrame(()=>l.classList.add("visible"))}).on("mousemove",function(E){if(!l||!r)return;const j=E.clientX,st=E.clientY;I||(I=requestAnimationFrame(()=>{I=0;const nt=r.getBoundingClientRect(),kt=j-nt.left,Ht=st-nt.top,jt=Math.max(8,nt.width-(l.offsetWidth||260)-12),Vt=Math.max(8,nt.height-(l.offsetHeight||160)-12);l.style.left=`${Math.min(kt+16,jt)}px`,l.style.top=`${Math.min(Ht+16,Vt)}px`}))}).on("mouseleave",function(E,j){const st=Ke(j);Ne||f.selectAll("path.link").attr("stroke-opacity",.72).attr("stroke-width",2.2),Ze(this).select("rect.node-card").attr("stroke",j.depth===0?st.color:"var(--border-strong)").attr("stroke-width",j.depth===0?1.5:1),l&&(l.classList.remove("visible"),l.style.display="none")});rt.append("rect").attr("class","node-card").attr("x",-108).attr("y",-18).attr("width",216).attr("height",84).attr("rx",12).attr("fill","var(--bg-card)").attr("stroke",E=>E.depth===0?Ke(E).color:"var(--border-strong)").attr("stroke-width",E=>E.depth===0?1.5:1),rt.append("rect").attr("x",-107).attr("y",-17).attr("width",214).attr("height",23).attr("rx",11).attr("fill","var(--bg-subtle)"),rt.append("g").attr("transform","translate(0, -18)").each(function(E){const j=Ke(E),st=!!E.data.isAlive,nt=E.depth<=1,kt=Ze(this);nt&&!Q&&(kt.append("circle").attr("class","gh-commit-pulse").attr("r",8).attr("fill","none").attr("stroke",j.color).attr("stroke-width",1.5),kt.append("circle").attr("class","gh-dot-orbit").attr("r",10.5).attr("fill","none").attr("stroke",j.color).attr("stroke-width",1.3).attr("stroke-dasharray","4 3").attr("stroke-linecap","round")),kt.append("circle").attr("r",6.5).attr("fill",st?"var(--bg-card)":j.color).attr("stroke",j.color).attr("stroke-width",2),kt.append("circle").attr("r",2.2).attr("fill",st?j.color:"#F7F5F0")}),rt.append("text").attr("x",92).attr("y",-1).attr("text-anchor","end").attr("fill","var(--text-muted)").style("font-family","var(--font-mono)").style("font-size","9.5px").style("font-weight","600").text(E=>{const j=Wi(E);return j>0?`G${E.data.generationLevel||E.depth+1} · ${j}`:`G${E.data.generationLevel||E.depth+1}`}),rt.append("text").attr("x",-90).attr("y",-1).attr("fill",E=>Ke(E).color).style("font-family","var(--font-mono)").style("font-size","9px").style("font-weight","600").text(E=>Ke(E).label),rt.append("text").attr("x",-90).attr("y",23).attr("text-anchor","start").attr("fill","var(--text-main)").style("font-family","var(--font-heritage)").style("font-size","12.5px").style("font-weight","700").text(E=>{const j=E.data.fullName||"Ndang adong goar";return j.length>22?j.substring(0,20)+"…":j}),rt.append("text").attr("x",-90).attr("y",41).attr("text-anchor","start").attr("fill","var(--text-muted)").style("font-size","10.5px").text(E=>{const j=E.data.originVillage||E.data.spouseInfo||(E.data.isAlive?"Mangolu":"Marujung Ngolu");return j.length>28?j.substring(0,26)+"…":j});const Rt=E=>{if(l&&(l.style.display="none"),R(E))Array.isArray(E.children)&&E.children.length>0?(E._children=E.children,E.children=null):(E.children=E._children,E._children=null),_(E);else{const st=E.data.generationLevel||E.depth+1;oo(E.data,st)}},It=rt.append("g").attr("class","node-bottom-btn").attr("role","button").attr("tabindex","0").attr("aria-label",E=>R(E)?"Bungka atau tutup cabang":"Tambah anak").attr("transform","translate(0, 66)").style("cursor","pointer").on("click",(E,j)=>{E.stopPropagation(),E.preventDefault(),Rt(j)}).on("keydown",(E,j)=>{E.key!=="Enter"&&E.key!==" "||(E.preventDefault(),E.stopPropagation(),Rt(j))});It.append("rect").attr("class","toggle-pill-bg").attr("x",-16).attr("y",-9).attr("width",32).attr("height",18).attr("rx",9).attr("fill",E=>R(E)?Array.isArray(E._children)&&E._children.length>0?"#C69B52":Ke(E).color:"#2D6A4F").attr("stroke","var(--bg-card)").attr("stroke-width",1.8),It.append("text").attr("class","toggle-pill-label").attr("y",3.5).attr("text-anchor","middle").attr("fill","#FFFFFF").style("font-family","var(--font-mono)").style("font-size","10px").style("font-weight","700").text(E=>Array.isArray(E._children)&&E._children.length>0?`+${Jr(E)}`:Array.isArray(E.children)&&E.children.length>0?"−":"+"),It.append("title").text(E=>R(E)?"Bungka / Tutup Dangka":"+ Tambai Anak");const Qt=rt.append("g").attr("class","node-quick-actions").attr("transform","translate(0, -68)");if([{label:"Detail",x:-64,w:42,onClick:E=>qa(E.data)},{label:"+ Anak",x:-19,w:44,onClick:E=>oo(E.data,E.data.generationLevel||E.depth+1)},{label:"Tutur",x:28,w:40,onClick:E=>{var j;return window.dispatchEvent(new CustomEvent("tarombo:open-partuturon",{detail:((j=E.data)==null?void 0:j.fullName)||""}))}}].forEach(E=>{const j=Qt.append("g").attr("class","node-qa-btn").attr("role","button").attr("tabindex","0").style("cursor","pointer").on("click",(st,nt)=>{st.stopPropagation(),st.preventDefault(),l&&(l.style.display="none"),E.onClick(nt)}).on("keydown",(st,nt)=>{st.key!=="Enter"&&st.key!==" "||(st.preventDefault(),st.stopPropagation(),l&&(l.style.display="none"),E.onClick(nt))});j.append("rect").attr("x",E.x).attr("y",-10).attr("width",E.w).attr("height",18).attr("rx",9).attr("fill","var(--bg-card)").attr("stroke","var(--border-strong)").attr("stroke-width",1),j.append("text").attr("x",E.x+E.w/2).attr("y",2.5).attr("text-anchor","middle").attr("fill","var(--text-main)").style("font-size","9.5px").style("font-weight","700").text(E.label)}),U&&!Q?(rt.attr("transform",E=>`translate(${E.x},${E.y-10})`).style("opacity",0).transition().duration(460).delay((E,j)=>Math.min(j*22,460)).ease(br).attr("transform",E=>`translate(${E.x},${E.y})`).style("opacity",E=>Z(E)?.28:1),U=!1):(U=!1,xt.merge(rt).transition().duration(340).attr("transform",E=>`translate(${E.x},${E.y})`).style("opacity",E=>Z(E)?.28:1)),xt.select(".toggle-pill-bg").transition().duration(220).attr("fill",E=>R(E)?Array.isArray(E._children)&&E._children.length>0?"#C69B52":Ke(E).color:"#2D6A4F"),xt.select(".toggle-pill-label").text(E=>Array.isArray(E._children)&&E._children.length>0?`+${Jr(E)}`:Array.isArray(E.children)&&E.children.length>0?"−":"+"),xt.exit().transition().duration(260).attr("transform",()=>`translate(${M.x},${M.y})`).style("opacity",0).remove(),X.forEach(E=>{E.x0=E.x,E.y0=E.y}),X.length>0){if(!dt){const st=X.map(kt=>kt.x),nt=X.map(kt=>kt.y);dt={minX:Math.min(...st)-130,maxX:Math.max(...st)+130,minY:Math.min(...nt)-40,maxY:Math.max(...nt)+110}}Ge=dt;const E=document.getElementById("ot-minimap-nodes");if(E){const st=Math.max(1,Ge.maxX-Ge.minX),nt=Math.max(1,Ge.maxY-Ge.minY),kt=Math.min(148/st,98/nt),Ht=(160-st*kt)/2,jt=(110-nt*kt)/2;E.innerHTML=X.map(Vt=>{const At=(Ht+(Vt.x-Ge.minX)*kt).toFixed(1),oa=(jt+(Vt.y-Ge.minY)*kt).toFixed(1),ee=Ke(Vt).color;return`<circle cx="${At}" cy="${oa}" r="2.1" fill="${ee}" opacity="0.85"></circle>`}).join("")}const j=document.getElementById("ot-minimap-svg");j&&!j.getAttribute("data-wired")&&(j.setAttribute("data-wired","1"),j.addEventListener("click",st=>{const nt=j.getBoundingClientRect();if(!nt.width||!nt.height)return;const kt=(st.clientX-nt.left)/nt.width*160,Ht=(st.clientY-nt.top)/nt.height*110,jt=Math.max(1,Ge.maxX-Ge.minX),Vt=Math.max(1,Ge.maxY-Ge.minY),At=Math.min(148/jt,98/Vt),oa=(160-jt*At)/2,ee=(110-Vt*At)/2,Je=Ge.minX+(kt-oa)/At,pa=Ge.minY+(Ht-ee)/At,Ae=r?r.clientWidth:1200,ke=r?r.clientHeight:640,yt=ro(e.node());e.transition().duration(320).call(h.transform,Ca.translate(Ae/2-Je*yt.k,ke/2-pa*yt.k).scale(yt.k))})),Zr(ro(e.node()))}};const B=await Xe();let H=B.rootData;if(C(B.isLiveServer),!H){r.innerHTML='<div style="text-align: center; color: var(--text-muted); padding: 40px;">Ndang adong data tarombo.</div>';return}if(t&&t.trim()!==""){const M=io(H,t);M&&(H=M)}const N=ul(H);N.x0=s/2,N.y0=L,n&&n>0&&N.descendants().forEach(M=>{(M.data.generationLevel||M.depth+1)>=n&&M.children&&(M._children=M.children,M.children=null)});const Y=pl().nodeSize([214,152]);let W=0,U=!0;const Q=Dt(),Z=M=>{var at,X;return a==="alive"?!((at=M.data)!=null&&at.isAlive):a==="deceased"?!!((X=M.data)!=null&&X.isAlive):!1};let dt=null;const R=M=>Array.isArray(M==null?void 0:M.children)&&M.children.length>0||Array.isArray(M==null?void 0:M._children)&&M._children.length>0;Xn=N,Ri=_,_(N),e.call(h.transform,Ca.translate(s/2,L).scale(.68));const b=document.getElementById("btn-tree-expand-all");b&&(b.onclick=()=>{N.descendants().forEach(M=>{var X;const at=((X=M.data)==null?void 0:X.generationLevel)||M.depth+1;n&&n>0&&at>=n||M._children&&(M.children=M._children,M._children=null)}),_(N)});const tt=document.getElementById("btn-tree-collapse-all");tt&&(tt.onclick=()=>{N.descendants().forEach(M=>{M.depth>=1&&M.children&&(M._children=M.children,M.children=null)}),_(N)});const Wt=document.getElementById("btn-tree-center-root");Wt&&(Wt.onclick=()=>{const M=(r==null?void 0:r.clientWidth)||s;fa=null,v(null),e.transition().duration(500).call(h.transform,Ca.translate(M/2,L).scale(.9))});const wt=document.getElementById("btn-tree-fullscreen");if(wt&&r){const M=()=>{const at=!!(document.fullscreenElement===r||r.classList.contains("ot-canvas-fullscreen"));wt.setAttribute("aria-pressed",String(at))};wt.onclick=async()=>{try{document.fullscreenElement===r?await document.exitFullscreen():r.classList.contains("ot-canvas-fullscreen")?r.classList.remove("ot-canvas-fullscreen"):r.requestFullscreen?await r.requestFullscreen():r.classList.toggle("ot-canvas-fullscreen")}catch{r.classList.toggle("ot-canvas-fullscreen")}M()},Ao&&document.removeEventListener("fullscreenchange",Ao),Ao=M,document.addEventListener("fullscreenchange",Ao)}const O=document.getElementById("btn-tree-focus-mode");O&&(O.setAttribute("aria-pressed",String(Ne)),O.style.background=Ne?"var(--accent-red-soft)":"transparent",O.style.color=Ne?"var(--accent-red)":"var(--text-muted)",O.onclick=()=>{Ne=!Ne,O.setAttribute("aria-pressed",String(Ne)),O.style.background=Ne?"var(--accent-red-soft)":"transparent",O.style.color=Ne?"var(--accent-red)":"var(--text-muted)",Ne?et("Mode Fokus aktif: klik tokoh di bagan untuk menyoroti garis keturunannya.","info"):(fa=null,v(null))});const F=()=>{var It;const M=document.getElementById("genealogy-svg");if(!M)return null;const at=M.querySelector("g.tree-group"),X=at==null?void 0:at.getBBox(),ot=M.cloneNode(!0);(It=ot.querySelector(".travel-dots-layer"))==null||It.remove(),ot.querySelectorAll(".node-quick-actions").forEach(Qt=>Qt.remove());const mt=ot.querySelector("g.tree-group");mt&&mt.removeAttribute("transform");const V=48;let ft=1200,xt=800;if(X&&X.width>0&&X.height>0){const Qt=Math.floor(X.x-V),pe=Math.floor(X.y-V);ft=Math.ceil(X.width+V*2),xt=Math.ceil(X.height+V*2),ot.setAttribute("viewBox",`${Qt} ${pe} ${ft} ${xt}`),ot.setAttribute("width",String(ft)),ot.setAttribute("height",String(xt)),ot.removeAttribute("style")}const Ot=getComputedStyle(document.body),I=Qt=>Qt.replace(/var\((--[a-zA-Z0-9-]+)\)/g,(pe,E)=>Ot.getPropertyValue(E).trim()||"#171717"),rt=Ot.getPropertyValue("--bg-card").trim()||"#F7F5F0",re=document.createElementNS("http://www.w3.org/2000/svg","rect");return X&&X.width>0&&X.height>0?(re.setAttribute("x",String(Math.floor(X.x-V))),re.setAttribute("y",String(Math.floor(X.y-V))),re.setAttribute("width",String(ft)),re.setAttribute("height",String(xt))):(re.setAttribute("width","100%"),re.setAttribute("height","100%")),re.setAttribute("fill",rt),ot.insertBefore(re,ot.firstChild),ot.querySelectorAll("*").forEach(Qt=>{["fill","stroke"].forEach(E=>{const j=Qt.getAttribute(E);j&&j.includes("var(")&&Qt.setAttribute(E,I(j))});const pe=Qt.getAttribute("style");pe&&pe.includes("var(")&&Qt.setAttribute("style",I(pe))}),{source:new XMLSerializer().serializeToString(ot),vw:ft,vh:xt}},K=document.getElementById("btn-tree-export-svg");K&&(K.onclick=()=>{const M=F();if(!M)return;const at=new Blob([`<?xml version="1.0" standalone="no"?>\r
${M.source}`],{type:"image/svg+xml;charset=utf-8"}),X=URL.createObjectURL(at),ot=document.createElement("a");ot.href=X,ot.download="tarombo-raja-sidabukke.svg",document.body.appendChild(ot),ot.click(),document.body.removeChild(ot),URL.revokeObjectURL(X),et("Bagan tarombo berhasil diekspor ke file SVG!","success")});const it=document.getElementById("btn-tree-export-png");it&&(it.onclick=()=>{const M=F();if(!M)return;const at=Math.min(2,Math.max(1,Math.floor(3200/Math.max(1,M.vw)))),X=new Blob([`<?xml version="1.0" standalone="no"?>\r
${M.source}`],{type:"image/svg+xml;charset=utf-8"}),ot=URL.createObjectURL(X),mt=new Image;mt.onload=()=>{const V=document.createElement("canvas");V.width=M.vw*at,V.height=M.vh*at;const ft=V.getContext("2d");if(!ft){URL.revokeObjectURL(ot);return}ft.scale(at,at),ft.drawImage(mt,0,0,M.vw,M.vh),V.toBlob(xt=>{if(URL.revokeObjectURL(ot),!xt)return;const Ot=URL.createObjectURL(xt),I=document.createElement("a");I.href=Ot,I.download="tarombo-raja-sidabukke.png",document.body.appendChild(I),I.click(),I.remove(),URL.revokeObjectURL(Ot),et("Bagan tarombo PNG resolusi tinggi berhasil diunduh!","success")},"image/png")},mt.onerror=()=>{URL.revokeObjectURL(ot),et("Gagal mengekspor PNG. Gunakan Ekspor SVG.","error")},mt.src=ot})}catch(x){console.error("Gagal manggambar bagan tarombo:",x)}}function ui(o){const t=o.trim().toLowerCase();if(!t)return!1;if(Xn&&Ri){let r=!1;const s=l=>{var d,c;const u=ka(`${((d=l.data)==null?void 0:d.fullName)||""} ${((c=l.data)==null?void 0:c.taromboName)||""}`,t);let p=!1;const g=[...l.children||[],...l._children||[]];for(const f of g)s(f)&&(p=!0);return p&&l._children&&(l.children=l._children,l._children=null,r=!0),u||p};s(Xn),r&&Ri(Xn)}const a=Ze("#genealogy-svg").selectAll("g.node");ba=[],An=0,a.each(function(r){var s,l;ka(`${((s=r.data)==null?void 0:s.fullName)||""} ${((l=r.data)==null?void 0:l.taromboName)||""}`,t)&&ba.push({node:r,el:this})});const e=document.getElementById("ot-search-match-nav"),i=document.getElementById("ot-search-match-count");return ba.length>0?(e&&(e.style.display=ba.length>1?"inline-flex":"none"),i&&(i.textContent=`1/${ba.length}`),rl(0),!0):(e&&(e.style.display="none"),!1)}function rl(o){if(ba.length===0)return;const t=ba.length;An=(o%t+t)%t;const n=ba[An],a=document.getElementById("ot-search-match-count");a&&(a.textContent=`${An+1}/${t}`);const e=Ze("#genealogy-svg"),i=document.querySelector("#container-tree-graphic"),r=i?i.clientWidth:1200,s=i?i.clientHeight:640,l=1.15;Mi&&e.transition().duration(650).call(Mi.transform,Ca.translate(r/2-n.node.x*l,s/2-n.node.y*l).scale(l)),Ze(n.el).select("rect.node-card").transition().duration(200).attr("stroke","#C69B52").attr("stroke-width",2.8).transition().duration(800).attr("stroke",Ke(n.node).color).attr("stroke-width",1.8)}function Qr(o){ba.length!==0&&rl(An+o)}const ts=`
  <svg class="gorga-stroke-anim" width="128" height="22" viewBox="0 0 128 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4 11 H36 L44 4 L52 18 L60 4 L64 11 L68 4 L76 18 L84 4 L92 11 H124" stroke="#9D2929" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="64" cy="11" r="4" fill="#C69B52"/>
    <circle cx="44" cy="11" r="2" fill="#9D2929"/>
    <circle cx="84" cy="11" r="2" fill="#9D2929"/>
  </svg>
`,Md=`
  <svg class="gorga-stroke-anim" width="44" height="44" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="24" cy="24" r="20" stroke="#9D2929" stroke-width="1.6" stroke-dasharray="4 3"/>
    <polygon points="24,6 28,20 42,24 28,28 24,42 20,28 6,24 20,20" stroke="#C69B52" stroke-width="1.5" fill="rgba(157, 41, 41, 0.10)"/>
    <circle cx="24" cy="24" r="4.5" fill="#9D2929"/>
  </svg>
`,pi=new Map,gi=new Map,es={dukit:{key:"dukit",filterValue:"Dukit Talun",title:"Op. Dukit Talun",order:"Anak Siangkangan",color:"#9D2929",bonaPasogit:"Huta Sangkal Sibatubatu, Samosir",summary:"Anak siangkangan ni Raja Sinalin (Raja Sidabukke) na maringanan di bona pasogit Sangkal Sibatubatu.",notes:"Godangan pinompar ni Op. Dukit Talun mar-hulahula tu marga Napitu jala mangaramoti tugu dohot prasasti batu di Samosir."},lipan:{key:"lipan",filterValue:"Guru Marsait Lipan",title:"Op. Guru Marsait Lipan",order:"Anak Paduahon",color:"#C69B52",bonaPasogit:"Huta Silalahi Nabolak",summary:"Anak paduahon ni Raja Sinalin na laho marhuta tu Silalahi Nabolak jala gabe partomuan ni tutur.",notes:"Alani ndang marpinompar langsung, Op. Guru Marsait Lipan mangain anak ni anggina Op. Ni Unggul, i ma Ompu Ombing, na marserak tu Tongging dohot Simalungun."},unggul:{key:"unggul",filterValue:"Ni Unggul",title:"Op. Ni Unggul",order:"Anak Siampudan",color:"#3B5B75",bonaPasogit:"Huta Sidabungke, Samosir",summary:"Anak siampudan ni Raja Sinalin na rap maringanan di Huta Sidabungke jala manuraphon godang dangka di parserahan.",notes:"Sian garis ni Op. Ni Unggul tubu Ompu Ombing na marserak tu Tanah Karo, Pakpak Dairi, dohot Simalungun."}};async function sl(o){var N,Y,W,U,Q,Z,dt,R,b,tt,Wt,wt;const t=document.getElementById(o);if(!t)return;const n=pi.get(o);n&&(n.revert(),pi.delete(o)),(N=gi.get(o))==null||N(),gi.delete(o);let a=42,e=7;try{const O=await Se(`${Oe}/api/genealogy/stats`,{},2e3);if(O.ok){const F=await O.json();(Y=F==null?void 0:F.data)!=null&&Y.totalMembers&&(a=F.data.totalMembers),(W=F==null?void 0:F.data)!=null&&W.totalGenerations&&(e=F.data.totalGenerations)}else throw new Error("Stats offline")}catch{try{const O=await Se("/Tarombo_Sidabukke_App/seed.json",{},2e3);if(O.ok){const F=await O.json(),K=Array.isArray(F)?F:[];K.length>0&&(a=K.length,e=Math.max(...K.map(it=>Number(it.generationLevel)||1)))}}catch{}}const i="/Tarombo_Sidabukke_App/",r=[{num:"01",era:"Babak I · Bona Ni Pinompar di Sibatubatu",title:"Huta Sangkal Sibatubatu & Parsadaan Napitu Raja",text:"Di na jolo, di Huta Sangkal Sibatubatu Samosir, maringanan do parsadaan ni Napitu Raja rap dohot Ompu Boru Malau, maranak tolu: Ompu Bahal Batu, Ompu Bunga Dapdap, dohot Raja Sinalin (Sidabungke).",quote:"Napitu Raja marurat sian Sangkal Sibatubatu, maranak tolu sian Ompu Boru Malau."},{num:"02",era:"Babak II · Pangalaosion Tona Ni Raja Nai Ambaton",title:"Sangkap Ni Raja Sinalin Mangoli Boru Sidabutar",text:"Anak siangkangan ni Napitu Raja na margoar Raja Sinalin lomo rohana mangoli boru ni Raja Sidabutar, hape marga Sidabutar dohot Napitu sarupa pomparan Parna na dihot Tona ni Raja Nai Ambaton.",quote:"Tona ni Raja Nai Ambaton: Sisada anak sisada boru, na so jadi marsioli."},{num:"03",era:"Babak III · Uhum Adat & Harangan Pamburuon",title:"Pamburuon Tu Harangan & Mambungka Hauma",text:"Alani pangalaosion adat i, dipabali Napitu Raja ma Raja Sinalin rap dohot Boru Sidabutar tu tonga ni harangan. Disi ma nasida mambungka hauma jala marpinompar dao sian parsaoran ni huta.",quote:"Mambungka hauma di tonga harangan, dao sian pardomuan sosial."},{num:"04",era:"Babak IV · Horja Bius Sibatubatu",title:"‘Bungke On Ma Di Au’ — Bona Ni Goar Sidabukke",text:"Tikki Horja Bius di Sangkal Sibatubatu, disuru Napitu Raja ma mangalapi anakna i. Alai didok Raja Sinalin huhut manangkul: ‘Di hamu ma pestamu na i, bungke on ma di au.’ Jadi dijou halak ma ibana Si Bungke / Sidabukke.",quote:"‘Di hamu ma pestamu na i, bungke on ma di au’ — bona ni goar Sidabukke."},{num:"05",era:"Babak V · Ruhut Tutur Imbaru",title:"Adat Mar-Hulahula Tu Boru Napitu & Marga Parna",text:"Marga Sidabungke di Sibatubatu gabe mar-hulahula tu marga Napitu dohot marga Parna na asing, songon i gabe jongjong sandiri di ruar ni Parsadaan Nai Ambaton (Parna).",quote:"Sidabungke mar-hulahula tu Napitu, gabe ruar sian ruhut parsadanan Parna."},{num:"06",era:"Babak VI · Tolu Dangka Ompu",title:"Op. Dukit Talun, Guru Marsait Lipan, & Op. Ni Unggul",text:"Tolu anak ni Raja Sinalin na manoruskon marga Sidabukke: Op. Dukit Talun di Sibatubatu, Guru Marsait Lipan di Silalahi Nabolak, dohot Op. Ni Unggul di Huta Sidabungke.",quote:"Tolu dangka ompu na manuraphon rami ni pomparan sahat tu sadari on."},{num:"07",era:"Babak VII · Parserahan Tu Simalungun & Tongging",title:"Ompu Ombing & Goar Saragih Sidabungke",text:"Ompu Ombing na diain Guru Marsait Lipan marale-ale dohot Ompu Partumpuan Saragi di Tongging, marhasohotan tu Boru Silalahi, jala pinomparna marserak tu Simalungun mamangke goar Saragih Sidabungke.",quote:"Hatorangan tutur Saragi/Saragih Sidabungke sian bona Ompu Ombing."}],s=[{quote:"Marhite tarombo digital on, angka sundut na poso di parserahan boi tangkas mananda tutur Dalihan Na Tolu jala ndang mago jejak bona pasogit.",author:"St. M. Sidabukke",role:"Natua-tua Adat Parsadaan · Samosir"},{quote:"Pamisahon ni catatan parripean dohot urutan ianakhon mansai mangurupi hami tikki mangarade ulaon adat asa unang sala manjou hulahula manang boru.",author:"Ir. R. Sidabukke",role:"Pomparan Op. Dukit Talun · Jakarta"},{quote:"Bagan tarombo interaktif dohot turi-turian Jujur Ngolu mambahen angka ianakhon lomo rohana marsiajar barita ni Raja Sinalin dohot tolu dangka ompu.",author:"Drs. H. Saragih Sidabungke",role:"Pomparan Parserahan · Pematangsiantar"}];t.innerHTML=`
    <div id="${o}-landing" style="display: flex; flex-direction: column; gap: 64px; padding-bottom: 40px;">

      <!-- 1. HERO SECTION -->
      <section class="ot-history-hero yv-hero">
        <div style="display: flex; flex-direction: column; gap: 18px;">
          <div class="ot-yovela-eyebrow">
            <span class="ot-gorga-crest" style="display: inline-flex; align-items: center;">${Md}</span>
            <span class="font-batak">ᯂᯬᯒᯘ᯲ · ᯅᯬᯉ ᯇᯘᯬᯎᯪᯖ᯲ ᯘᯔᯬᯘᯪᯒ᯲</span>
          </div>

          <h1 class="ot-hero-title yv-reveal-text">
            Mangaramoti Tutur &amp; Jejak Ompu <span style="color: var(--accent-red); font-style: italic;">Raja Sidabukke</span>
          </h1>

          <p class="yv-reveal-text" style="margin: 0; font-size: 14.5px; line-height: 1.7; color: var(--text-secondary);">
            Arsip digital tarombo pomparan Raja Sinalin sian Sangkal Sibatubatu, Samosir—padomuhon bagan tarombo interaktif, riwayat Jujur Ngolu, dohot catatan tutur adat tu sude sundut.
          </p>

          <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 4px;">
            <button id="yv-btn-open-tree" class="ot-btn-primary" type="button" style="height: 44px; padding: 0 22px; border-radius: 10px; font-weight: 600;">
              Bungka Bagan Tarombo
              <svg class="ui-icon" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
            <button id="yv-btn-scroll-about" class="ot-btn-secondary" type="button" style="height: 44px; padding: 0 20px; border-radius: 10px;">
              Parsiajari Bona Ni Marga
            </button>
          </div>

          <div class="ot-yovela-metrics" style="margin-top: 8px; padding-top: 18px;">
            <div class="ot-yovela-metric-item">
              <strong class="yv-counter" data-target="${e}">0</strong>
              <span>Rongkanan Sundut</span>
            </div>
            <div class="ot-yovela-metric-item">
              <strong class="yv-counter" data-target="${a}">0</strong>
              <span>Torop Ni Pomparan</span>
            </div>
            <div class="ot-yovela-metric-item">
              <strong class="yv-counter" data-target="3">0</strong>
              <span>Dangka Ompu Bolon</span>
            </div>
          </div>
        </div>

        <div class="yv-parallax-media" style="display: flex; flex-direction: column; gap: 12px;">
          <div class="ot-history-media-frame" style="box-shadow: var(--shadow-lg); border-radius: 18px;">
            <img src="${i}samosir-heritage.svg" alt="Ilustrasi Ruma Bolon Batak Toba dohot Tugu Raja Sidabukke di Samosir" />
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; background: var(--bg-elevated); border: 1px solid var(--border-color); border-radius: 12px;">
            <span style="font-size: 12.5px; color: var(--text-secondary); font-weight: 500;">Sangkal Sibatubatu · Samosir</span>
            <span class="font-editorial" style="font-size: 13.5px; font-style: italic; color: var(--accent-red); font-weight: 600;">Parpadanan 1950</span>
          </div>
        </div>
      </section>

      <!-- 2. BONA NI MARGA & 2 PILAR DIGITALISASI -->
      <section id="sec-about" class="ot-history-cultural-grid yv-section">
        <div class="ot-stacked-media">
          <div class="ot-history-media-frame" style="border-radius: 16px; box-shadow: var(--shadow-md);">
            <img src="${i}samosir-heritage.svg" alt="Bona Pasogit Raja Sidabukke" />
          </div>
          <div class="ot-stacked-secondary">
            <img src="${i}ulos-gorga-heritage.svg" alt="Ornamen Gorga dohot Ulos" style="width: 100%; display: block;" />
          </div>
        </div>

        <div class="ot-card" style="padding: 32px; gap: 18px; justify-content: center;">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯅᯬᯉ ᯇᯘᯬᯎᯪᯖ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 30px; font-weight: 700; color: var(--text-main); line-height: 1.2;">
            Sian Sangkal Sibatubatu Tu Arsip Digital Sude Sundut
          </h2>
          <p style="margin: 0; font-size: 14px; line-height: 1.75; color: var(--text-secondary);">
            Mamungka sian turi-turian ni Raja Sinalin (Sidabukke) di Huta Sangkal Sibatubatu, tarombo on diwarishon marhite tutur lisan, batu ginjang prasasti tugu, dohot Naskah Parpadanan 1950 asa sude pomparan hot sada di Dalihan Na Tolu.
          </p>

          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 4px;">
            <div style="padding: 16px; border-radius: 12px; background: var(--bg-elevated); border: 1px solid var(--border-color);">
              <strong style="display: block; font-size: 13.5px; color: var(--text-main); margin-bottom: 4px;">01. Sintong Hombar Tu Prasasti</strong>
              <span style="font-size: 12.5px; color: var(--text-muted); line-height: 1.55; display: block;">Manjaga hasintongan ni data tokoh hombar tu batu nisan tugu dohot panindangion ni natua-tua adat.</span>
            </div>
            <div style="padding: 16px; border-radius: 12px; background: var(--bg-elevated); border: 1px solid var(--border-color);">
              <strong style="display: block; font-size: 13.5px; color: var(--text-main); margin-bottom: 4px;">02. Mura Tu Parserahan</strong>
              <span style="font-size: 12.5px; color: var(--text-muted); line-height: 1.55; display: block;">Mangurupi pomparan di dia pe maringanan manulusuri sundut, parripean, jala mangidohon paturehon data.</span>
            </div>
          </div>
        </div>
      </section>

      <div class="ot-gorga-divider" aria-hidden="true"><span class="ot-gorga-divider-line"></span>${ts}<span class="ot-gorga-divider-line"></span></div>

      <!-- 3. TOLU DANGKA OMPU + MODAL HATORANGAN (3D Tilt Cards) -->
      <section id="sec-cabang" class="ot-yovela-section yv-section">
        <div class="ot-yovela-section-head">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯖᯬᯞᯮ ᯑᯰᯂ ᯀᯬᯔ᯲ᯇᯮ</span>
          <h2 class="ot-section-title">Tolu Dangka Utama Ni Raja Sinalin</h2>
          <p style="margin: 0; font-size: 14px; color: var(--text-muted); line-height: 1.6;">
            Pillit sada dangka ompu laho manjaha barita singkatna manang langsung mamillit dangka i di bagan tarombo.
          </p>
        </div>

        <div class="ot-yovela-pillars">
          ${["dukit","lipan","unggul"].map((O,F)=>{const K=es[O];return`
                <article class="ot-yovela-pillar-card ot-card-tilt">
                  <span style="font-family: var(--font-mono); font-size: 11px; font-weight: 600; color: ${K.color};">0${F+1} · ${K.order}</span>
                  <h3 class="ot-card-title" style="font-size: 21px;">${K.title}</h3>
                  <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">${K.summary}</p>
                  <div style="margin-top: auto; padding-top: 12px; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; gap: 8px;">
                    <span style="font-size: 11.5px; color: var(--text-muted);">${K.bonaPasogit}</span>
                    <button type="button" class="ot-btn-secondary yv-btn-branch-detail" data-branch-key="${K.key}" style="height: 32px; padding: 0 12px; font-size: 12px;">Bereng Hatorangan</button>
                  </div>
                </article>
              `}).join("")}
        </div>
      </section>

      <!-- 4. BENTO GRID ARSITEKTUR ARSIP -->
      <section class="ot-yovela-section yv-section">
        <div class="ot-yovela-section-head">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯇᯒ᯲ᯘᯑᯀᯉ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main);">Arsitektur Arsip Tarombo Na Modern</h2>
          <p style="margin: 0; font-size: 14px; color: var(--text-muted); line-height: 1.6;">
            Dirancang khusus laho mangatur ruhut tutur Batak Toba marhite struktur data na tangkas jala mura dijaha.
          </p>
        </div>

        <div class="ot-bento-4">
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-red); font-weight: 600;">01 · BAGAN INTERAKTIF</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Bagan &amp; Dangka Interaktif</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Kanvas tarombo mar-gaya cabang GitHub na boi di-zoom dua arah, manorangi garis ompu, jala mangalului goar tokoh satongkin.
            </p>
          </div>
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-gold); font-weight: 600;">02 · RUHUT TUTUR</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Pamisahon Parripean &amp; Ianakhon</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Ganup simpul mamisahkon barita parripean (istri/boru) sian urutan ianakhon asa tutur hulahula dohot boru ndang marbalik.
            </p>
          </div>
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-emerald); font-weight: 600;">03 · BARITA NGOLU</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Riwayat Jujur Ngolu</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Manimpan catatan pardalanan ngolu, huta bona pasogit, dohot jejak parserahan ni tokoh di bagasan modal hatorangan.
            </p>
          </div>
          <div class="ot-bento-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-blue); font-weight: 600;">04 · VERIFIKASI DATA</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 22px; color: var(--text-main);">Status Turiturian &amp; Estimasi</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Manandai status ngolu (Mangolu / Marujung Ngolu) dohot mamillit data naung sah prasasti sian pangidoan paturehon imbaru.
            </p>
          </div>
        </div>
      </section>

      <div class="ot-gorga-divider" aria-hidden="true"><span class="ot-gorga-divider-line"></span>${ts}<span class="ot-gorga-divider-line"></span></div>

      <!-- 5. STICKY STORYTELLING: KRONOLOGI 7 BABAK & KAMUS TUTUR EXPANDABLE -->
      <section id="sec-sejarah" class="ot-sticky-story yv-section">
        <aside class="ot-sticky-left">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯖᯮᯒᯪᯖᯮᯒᯪᯀᯉ᯲</span>
          <h2 class="ot-section-title" style="line-height: 1.18;">
            Kronologi 7 Babak &amp; Kamus Tutur
          </h2>
          <p style="margin: 0; font-size: 13.5px; color: var(--text-secondary); line-height: 1.65;">
            Panel hambirang on hot mandampingi tikki hamu manulusuri pitu babak turiturian Raja Sidabukke. Klik istilah di toru on laho mambungka hatoranganna.
          </p>
          <div id="yv-babak-pills" class="ot-babak-pills" aria-label="Lompat Babak Turiturian">
            ${["I","II","III","IV","V","VI","VII"].map((O,F)=>`<button type="button" class="ot-babak-pill${F===0?" active":""}" data-babak="${F}">Babak ${O}</button>`).join("")}
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 12px;">
            <span style="font-size: 11.5px; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em;">Kamus Tutur</span>
            <button id="yv-btn-toggle-kamus" type="button" class="ot-btn-ghost" style="height: 26px; padding: 0 8px; font-size: 11px; color: var(--accent-red);">Bungka Sude</button>
          </div>
          <div style="display: flex; flex-direction: column; gap: 8px; font-size: 12.5px;">
            <div class="ot-card-expandable open" role="button" tabindex="0" aria-expanded="true" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Sundut</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Tingkatan generasi sian Ompu Parsadaan sahat tu pinompar saonari.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Parripean</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Catatan istri manang marga boru na nioli ni sada tokoh.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Bona Pasogit</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Huta haroroan ni ompu najolo (Huta Sangkal Sibatubatu).</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Jujur Ngolu</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Riwayat ngolu, parserahan, dohot ulaon ni tokoh di tingkina.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Hulahula</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Keluarga parboruon (pihak pemberi istri) na dipasangap di ulaon adat Dalihan Na Tolu.</div></div>
            </div>
            <div class="ot-card-expandable" role="button" tabindex="0" aria-expanded="false" style="padding: 10px 14px; cursor: pointer;">
              <div style="display: flex; justify-content: space-between; align-items: center;"><strong style="color: var(--text-main);">Boru / Bere</strong><span aria-hidden="true" style="color: var(--accent-red); font-weight: 700;">▾</span></div>
              <div class="ot-card-expandable-body"><div class="ot-card-expandable-inner" style="padding-top: 4px; color: var(--text-muted);">Keluarga na mangoli boru Sidabukke dohot angka ianakhon nasida (bere).</div></div>
            </div>
          </div>
        </aside>

        <div class="ot-story-timeline-rail">
          ${r.map(O=>`
            <div class="ot-story-node">
              <span class="ot-story-node-dot">${O.num}</span>
              <article class="ot-timeline-card yv-story-card" style="padding: 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px;">
                  <span style="font-size: 11.5px; font-weight: 600; color: var(--accent-red);">${O.era}</span>
                </div>
                <h3 class="font-editorial" style="margin: 0; font-size: 22px; font-weight: 700; color: var(--text-main);">${O.title}</h3>
                <p style="margin: 0; font-size: 13.5px; line-height: 1.7; color: var(--text-secondary);">${O.text}</p>
                <blockquote class="font-editorial ot-timeline-quote" style="margin: 0; font-size: 15px;">“${O.quote}”</blockquote>
              </article>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- 6. PROFIL OMPU & NATUA-TUA PANYUSUN + UMPASA -->
      <section class="ot-yovela-section yv-section">
        <div class="ot-yovela-section-head">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯀᯬᯔ᯲ᯇᯮ ᯇᯒ᯲ᯘᯑᯀᯉ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main);">Tokoh Ompu &amp; Natua-tua Panyusun</h2>
        </div>

        <div class="ot-yovela-pillars">
          <div class="ot-yovela-pillar-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-red); font-weight: 600;">SUNDUT G1 · OMPU PARSADAAN</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 24px; color: var(--text-main);">Raja Sinalin (Sidabukke)</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Anak siangkangan ni Napitu Raja na gabe bona ni marga Sidabukke jala manuraphon tolu dangka ompu di Samosir.
            </p>
            <p class="font-editorial" style="margin: auto 0 0; font-size: 15px; font-style: italic; color: var(--accent-gold);">
              “Bona ni pinompar na manuraphon tutur sahat tu sude parserahan.”
            </p>
          </div>

          <div class="ot-yovela-pillar-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-emerald); font-weight: 600;">ARSIP PARPADANAN 1950</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 24px; color: var(--text-main);">Natua-tua Adat Sibatubatu</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Papunguhon naskah parpadanan dohot prasasti tugu taon 1982 gabe rujukan na sintong di tarombo pomparan.
            </p>
            <p class="font-editorial" style="margin: auto 0 0; font-size: 15px; font-style: italic; color: var(--accent-gold);">
              “Anakhonhi do hamoraon di ahu, tarombo do sulu-sulu ni tutur.”
            </p>
          </div>

          <div class="ot-yovela-pillar-card">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-blue); font-weight: 600;">KURATOR TAROMBO DIGITAL</span>
            <h3 class="font-editorial" style="margin: 0; font-size: 24px; color: var(--text-main);">Pengurus Parsadaan</h3>
            <p style="margin: 0; font-size: 13px; color: var(--text-secondary); line-height: 1.65;">
              Manguji jala manolopi pangidoan paturehon sundut imbaru sian angka keluarga di bona pasogit dohot parserahan.
            </p>
            <p class="font-editorial" style="margin: auto 0 0; font-size: 15px; font-style: italic; color: var(--accent-gold);">
              “Horas tondi madingin, pir tondi matogu.”
            </p>
          </div>
        </div>
      </section>

      <!-- 7. GALERI HORIZONTAL & HATA HUHUASI SLIDER -->
      <section class="ot-yovela-section yv-section">
        <div style="display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap;">
          <div class="ot-yovela-section-head">
            <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯎᯞᯩᯒᯪ ᯉᯘ᯲ᯂᯂ᯲</span>
            <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main);">Galeri Dokumentasi &amp; Hata Huhuasi</h2>
          </div>
          <div style="display: flex; gap: 8px;">
            <button id="yv-gal-prev" class="ot-btn-secondary" type="button" aria-label="Geser galeri ke kiri" style="width: 36px; padding: 0;">&lsaquo;</button>
            <button id="yv-gal-next" class="ot-btn-secondary" type="button" aria-label="Geser galeri ke kanan" style="width: 36px; padding: 0;">&rsaquo;</button>
          </div>
        </div>

        <div id="yv-gallery-track" class="ot-gallery-track">
          <div class="ot-gallery-slide">
            <img src="${i}samosir-heritage.svg" alt="Tugu Parningotan Samosir" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Prasasti Tugu 1982</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Pamasu-masuon Tugu Raja Sidabukke di Bona Pasogit.</span>
            </div>
          </div>
          <div class="ot-gallery-slide">
            <img src="${i}ulos-gorga-heritage.svg" alt="Ornamen Gorga Desa Na Ualu" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Ornamen Gorga &amp; Ulos</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Tanda parsadaan Dalihan Na Tolu marga Sidabukke.</span>
            </div>
          </div>
          <div class="ot-gallery-slide">
            <img src="${i}samosir-heritage.svg" alt="Ruma Bolon Sangkal Sibatubatu" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Huta Sangkal Sibatubatu</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Inganan haroroan ni Raja Sinalin di pulo Samosir.</span>
            </div>
          </div>
          <div class="ot-gallery-slide">
            <img src="${i}ulos-gorga-heritage.svg" alt="Naskah Parpadanan 1950" style="width: 100%; height: 180px; object-fit: cover;" />
            <div style="padding: 16px;">
              <strong style="display: block; font-size: 14px; color: var(--text-main);">Naskah Parpadanan 1950</strong>
              <span style="font-size: 12px; color: var(--text-muted);">Arsip na manuratkon tolu dangka ni ompu bolon.</span>
            </div>
          </div>
        </div>

        <!-- Hata Huhuasi Slider -->
        <div class="ot-card" style="padding: 28px; gap: 16px;">
          <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap;">
            <span style="font-family: var(--font-mono); font-size: 11px; color: var(--accent-red); font-weight: 600;">Hata Huhuasi Ni Natua-tua &amp; Parserahan · <span id="yv-testi-counter">1 / ${s.length}</span></span>
            <div style="display: flex; gap: 8px;">
              <button id="yv-testi-prev" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Najolo</button>
              <button id="yv-testi-next" class="ot-btn-secondary" type="button" style="height: 30px; padding: 0 10px; font-size: 12px;">Muse</button>
            </div>
          </div>
          <blockquote id="yv-testi-quote" class="font-editorial" style="margin: 0; font-size: 22px; font-style: italic; color: var(--text-main); line-height: 1.45;">
            “${s[0].quote}”
          </blockquote>
          <div>
            <strong id="yv-testi-author" style="font-size: 13.5px; color: var(--text-main);">${s[0].author}</strong>
            <span id="yv-testi-role" style="font-size: 12px; color: var(--text-muted); margin-left: 8px;">${s[0].role}</span>
          </div>
        </div>
      </section>

      <!-- 8. FORMULIR PANGIDOAN PATUREHON DATA -->
      <section id="sec-ajukan" class="ot-landing-form-grid yv-section">
        <div style="display: flex; flex-direction: column; gap: 12px;">
          <span class="font-batak" style="font-size: 12px; color: var(--accent-red);">ᯇᯰᯎᯪᯑᯬᯀᯉ᯲</span>
          <h2 class="font-editorial" style="margin: 0; font-size: 32px; font-weight: 700; color: var(--text-main); line-height: 1.18;">
            Tongos Pangidoan Paturehon Data
          </h2>
          <p style="margin: 0; font-size: 13.5px; color: var(--text-secondary); line-height: 1.7;">
            Angka dongan tubu manang pinompar di parserahan na so tarsurat dope goarna boi manongos goar, dangka ni ompu, dohot silsilah ni amang/parripean asa dipareso pengurus.
          </p>
        </div>

        <form id="yv-form-submit-claim" style="display: flex; flex-direction: column; gap: 12px;">
          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>
              <label class="ot-label" for="yv-claim-name">Goar Lengkap</label>
              <input id="yv-claim-name" class="ot-input" style="width: 100%;" required placeholder="Umpama: Gindo Sidabukke" />
            </div>
            <div>
              <label class="ot-label" for="yv-claim-branch">Dangka Ni Ompu</label>
              <select id="yv-claim-branch" class="ot-select" style="width: 100%; height: 38px;">
                <option value="Op. Dukit Talun">Op. Dukit Talun</option>
                <option value="Op. Guru Marsait Lipan">Op. Guru Marsait Lipan</option>
                <option value="Op. Ni Unggul">Op. Ni Unggul</option>
              </select>
            </div>
          </div>

          <div class="ot-grid-2col" style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
            <div>
              <label class="ot-label" for="yv-claim-gen">Sundut Pa-</label>
              <input id="yv-claim-gen" type="number" min="1" max="30" class="ot-input" style="width: 100%;" required placeholder="Umpama: 8" />
            </div>
            <div>
              <label class="ot-label" for="yv-claim-wa">Nomor WhatsApp</label>
              <input id="yv-claim-wa" class="ot-input" style="width: 100%;" required placeholder="0812xxxxxxxx" />
              <small id="yv-claim-wa-hint" class="ot-field-hint">Format: 0812xxxxxxxx manang 62812xxxxxxxx</small>
            </div>
          </div>

          <div>
            <label class="ot-label" for="yv-claim-family">Goar Ni Amang, Inang, &amp; Parripean</label>
            <textarea id="yv-claim-family" rows="3" maxlength="300" class="ot-textarea" style="width: 100%;" required placeholder="Suratkon goar ni Amang, Inang, parripean dohot huta haroroan"></textarea>
            <small id="yv-claim-family-count" class="ot-field-hint">0/300 karakter</small>
          </div>

          <button id="yv-btn-submit-claim" type="submit" class="ot-btn-primary" style="height: 42px;">
            Tongos Pangidoan Tu Pengurus
          </button>
          <div id="yv-claim-feedback" style="display: none; padding: 10px 14px; border-radius: 10px; font-size: 12.5px; line-height: 1.5;"></div>
        </form>
      </section>
    </div>

    <!-- MODAL HATORANGAN DANGKA OMPU -->
    <div id="ot-branch-modal" class="modal-backdrop-blur" role="dialog" aria-modal="true" aria-labelledby="bm-title" aria-hidden="true">
      <div class="modal-box-animated" style="max-width: 480px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--border-color); padding-bottom: 12px; margin-bottom: 14px;">
          <div>
            <span id="bm-order" style="font-family: var(--font-mono); font-size: 11px; font-weight: 600; color: var(--accent-red);">-</span>
            <h3 id="bm-title" class="font-editorial" style="margin: 2px 0 0; font-size: 24px; color: var(--text-main);">-</h3>
          </div>
          <button id="bm-close-x" type="button" aria-label="Tutup modal keterangan cabang" style="background: transparent; border: none; color: var(--text-muted); font-size: 20px; cursor: pointer;">&times;</button>
        </div>
        <p id="bm-summary" style="margin: 0 0 10px; font-size: 13.5px; line-height: 1.65; color: var(--text-secondary);"></p>
        <div style="padding: 12px; border-radius: 10px; background: var(--bg-subtle); border: 1px solid var(--border-color); font-size: 12.5px; color: var(--text-muted); line-height: 1.6; margin-bottom: 16px;">
          <strong style="color: var(--text-main); display: block; margin-bottom: 4px;">Hatorangan &amp; Bona Pasogit:</strong>
          <span id="bm-notes"></span>
        </div>
        <div style="display: flex; gap: 10px;">
          <button id="bm-filter-tree" class="ot-btn-primary" type="button" style="flex: 1;">Bereng Dangka di Bagan Tarombo</button>
          <button id="bm-close-btn" class="ot-btn-secondary" type="button">Tutup</button>
        </div>
      </div>
    </div>
  `,(U=t.querySelector("#yv-btn-open-tree"))==null||U.addEventListener("click",()=>{const O=document.querySelector(".nav-pill-btn[data-target='view-tree']");O==null||O.click()}),(Q=t.querySelector("#yv-btn-scroll-about"))==null||Q.addEventListener("click",()=>{var O;(O=t.querySelector("#sec-about"))==null||O.scrollIntoView({behavior:Dt()?"auto":"smooth",block:"start"})});const l=t.querySelector("#ot-branch-modal");let u="",p=null;const g=()=>{l!=null&&l.classList.contains("show")&&(l.classList.remove("show"),l.setAttribute("aria-hidden","true"),p&&p.isConnected&&p.focus(),p=null)};(Z=t.querySelector("#bm-close-x"))==null||Z.addEventListener("click",g),(dt=t.querySelector("#bm-close-btn"))==null||dt.addEventListener("click",g),l==null||l.addEventListener("click",O=>{O.target===l&&g()}),l==null||l.addEventListener("keydown",O=>{O.key==="Escape"?(O.stopPropagation(),g()):O.key==="Tab"&&Jo(l,O)}),t.querySelectorAll(".yv-btn-branch-detail").forEach(O=>{O.addEventListener("click",()=>{const F=O.getAttribute("data-branch-key")||"dukit",K=es[F];if(!K)return;p=document.activeElement,u=K.filterValue;const it=t.querySelector("#bm-order"),M=t.querySelector("#bm-title"),at=t.querySelector("#bm-summary"),X=t.querySelector("#bm-notes");it&&(it.textContent=K.order),M&&(M.textContent=K.title),at&&(at.textContent=K.summary),X&&(X.textContent=`${K.bonaPasogit} — ${K.notes}`),l==null||l.classList.add("show"),l==null||l.setAttribute("aria-hidden","false");const ot=l==null?void 0:l.querySelector(".modal-box-animated");Ta(ot),setTimeout(()=>{var mt;return(mt=t.querySelector("#bm-close-x"))==null?void 0:mt.focus()},40)})});const d=O=>{const F=O.classList.toggle("open");O.setAttribute("aria-expanded",String(F))};t.querySelectorAll(".ot-card-expandable").forEach(O=>{O.addEventListener("click",()=>d(O)),O.addEventListener("keydown",F=>{const K=F;K.key!=="Enter"&&K.key!==" "||(F.preventDefault(),d(O))})});const c=t.querySelector("#yv-btn-toggle-kamus");c==null||c.addEventListener("click",()=>{const O=Array.from(t.querySelectorAll(".ot-card-expandable")),F=O.every(K=>K.classList.contains("open"));O.forEach(K=>{K.classList.toggle("open",!F),K.setAttribute("aria-expanded",String(!F))}),c.textContent=F?"Bungka Sude":"Tutup Sude"}),(R=t.querySelector("#bm-filter-tree"))==null||R.addEventListener("click",()=>{g(),window.dispatchEvent(new CustomEvent("tarombo:open-branch",{detail:u}))});const f=t.querySelector("#yv-gallery-track");(b=t.querySelector("#yv-gal-prev"))==null||b.addEventListener("click",()=>{f==null||f.scrollBy({left:-340,behavior:Dt()?"auto":"smooth"})}),(tt=t.querySelector("#yv-gal-next"))==null||tt.addEventListener("click",()=>{f==null||f.scrollBy({left:340,behavior:Dt()?"auto":"smooth"})});let y=0;const w=()=>{const O=s[y],F=t.querySelector("#yv-testi-quote"),K=t.querySelector("#yv-testi-author"),it=t.querySelector("#yv-testi-role"),M=t.querySelector("#yv-testi-counter");F&&(F.textContent=`“${O.quote}”`),K&&(K.textContent=O.author),it&&(it.textContent=O.role),M&&(M.textContent=`${y+1} / ${s.length}`)};(Wt=t.querySelector("#yv-testi-prev"))==null||Wt.addEventListener("click",()=>{y=(y-1+s.length)%s.length,w()}),(wt=t.querySelector("#yv-testi-next"))==null||wt.addEventListener("click",()=>{y=(y+1)%s.length,w()});const A=(O,F,K,it,M)=>{try{const at=ca("tarombo_pending_proposals");at.unshift({id:`prop-${Date.now()}`,time:new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}),name:O,desc:`[Dangka: ${F}] [Sundut: ${K}] [WA: ${it}] ${M}`,proposer:`${O} (${it})`,status:"pending",type:"edit",parentId:"",fullName:O,taromboName:O,generationLevel:Number(K)||8,spouseInfo:"",originVillage:F}),localStorage.setItem("tarombo_pending_proposals",JSON.stringify(at)),window.dispatchEvent(new CustomEvent("tarombo:proposals-updated"))}catch{}},h=Array.from(t.querySelectorAll(".ot-babak-pill")),L=Array.from(t.querySelectorAll(".ot-story-node"));h.forEach(O=>{O.addEventListener("click",()=>{const F=Number(O.getAttribute("data-babak")||"0"),K=L[F];K&&(K.scrollIntoView({behavior:Dt()?"auto":"smooth",block:"center"}),h.forEach((it,M)=>it.classList.toggle("active",M===F)))})});const T=document.querySelector(".ot-main-column");if(T){let O=0;const F=()=>{O||L.length===0||(O=requestAnimationFrame(()=>{O=0;const K=window.innerHeight*.42;let it=0;for(let M=0;M<L.length;M++)L[M].getBoundingClientRect().top<=K&&(it=M);h.forEach((M,at)=>M.classList.toggle("active",at===it))}))};T.addEventListener("scroll",F,{passive:!0}),gi.set(o,()=>{T.removeEventListener("scroll",F),O&&cancelAnimationFrame(O)})}const C=t.querySelector("#yv-claim-wa"),k=t.querySelector("#yv-claim-wa-hint");C==null||C.addEventListener("input",()=>{const O=C.value.replace(/\D/g,"");if(!O){k&&(k.textContent=q("Format: 0812xxxxxxxx manang 62812xxxxxxxx","Format: 0812xxxxxxxx atau 62812xxxxxxxx"),k.className="ot-field-hint");return}const F=/^(08|628)\d{7,12}$/.test(O);k&&(k.textContent=F?q("Nomor WhatsApp sintong ✓","Nomor WhatsApp valid ✓"):q("Suratkon nomor WA na aktif (08... manang 628..., 9–14 digit)","Masukkan nomor WA aktif (08... atau 628..., 9–14 digit)"),k.className=`ot-field-hint ${F?"is-valid":"is-invalid"}`)});const x=t.querySelector("#yv-claim-family"),v=t.querySelector("#yv-claim-family-count");x==null||x.addEventListener("input",()=>{if(v){const O=x.value.length;v.textContent=`${O}/300 karakter`,v.className=`ot-field-hint ${O>=12?"is-valid":""}`}});const _=t.querySelector("#yv-form-submit-claim");_==null||_.addEventListener("submit",async O=>{O.preventDefault();const F=t.querySelector("#yv-claim-name").value.trim(),K=t.querySelector("#yv-claim-branch").value,it=t.querySelector("#yv-claim-gen").value,M=t.querySelector("#yv-claim-wa").value.trim(),at=t.querySelector("#yv-claim-family").value.trim(),X=t.querySelector("#yv-btn-submit-claim");X&&(X.disabled=!0,X.textContent="Manongos pangidoan...");try{const ot=await Se(`${Oe}/api/claims`,{method:"POST",headers:{"Content-Type":"application/json",...sn()},body:JSON.stringify({proposedName:F,reason:`[Dangka: ${K}] [Sundut: ${it}] [WA: ${M}] ${at}`})},2e3),mt=t.querySelector("#yv-claim-feedback"),V=(ft,xt)=>{mt&&(mt.style.display="block",mt.style.background=xt?"rgba(45, 106, 79, 0.12)":"rgba(198, 155, 82, 0.14)",mt.style.border=`1px solid ${xt?"rgba(45, 106, 79, 0.35)":"rgba(198, 155, 82, 0.4)"}`,mt.style.color=xt?"var(--accent-emerald)":"var(--text-main)",mt.textContent=ft)};if(ot.ok){window.dispatchEvent(new CustomEvent("tarombo:proposals-updated"));const ft="Mauliate! Nunga ditongos pangidoan paturehon data tu pengurus.";et(ft,"success"),V(ft,!0),_.reset()}else{A(F,K,it,M,at);const ft="Nunga dicatat pangidoan di perangkat on. Bongot tu akun molo server aktif.";et(ft,"info"),V(ft,!1),_.reset()}}catch{A(F,K,it,M,at);const ot=t.querySelector("#yv-claim-feedback");ot&&(ot.style.display="block",ot.style.background="rgba(198, 155, 82, 0.14)",ot.style.border="1px solid rgba(198, 155, 82, 0.4)",ot.style.color="var(--text-main)",ot.textContent="Nunga disimpan sementara pangidoan di perangkat on."),et("Nunga disimpan sementara pangidoan di perangkat on.","info"),_.reset()}finally{X&&(X.disabled=!1,X.textContent="Tongos Pangidoan Tu Pengurus")}});const B=document.querySelector(".ot-main-column"),H=zt.context(()=>{const O=Dt();O||zt.from(".yv-hero",{y:16,opacity:0,duration:.45,force3D:!0,ease:"power2.out",clearProps:"transform"}),t.querySelectorAll(".yv-counter").forEach(F=>{const K=parseInt(F.getAttribute("data-target")||"0",10);if(O){F.textContent=String(K).padStart(2,"0");return}const it={val:0};zt.to(it,{val:K,duration:.9,ease:"power2.out",onUpdate:()=>{F.textContent=String(Math.round(it.val)).padStart(2,"0")}})}),B&&!O&&(zt.to(".yv-parallax-media",{y:-14,force3D:!0,ease:"none",scrollTrigger:{trigger:".yv-hero",scroller:B,start:"top top",end:"bottom top",scrub:!0}}),zt.utils.toArray(".yv-section").forEach(F=>{zt.from(F,{y:16,opacity:0,duration:.4,force3D:!0,ease:"power2.out",clearProps:"transform",scrollTrigger:{trigger:F,scroller:B,start:"top 88%",once:!0}})})),yd(t,".ot-card-tilt"),vd(t)},t);pi.set(o,H)}let jn=null;const Rd="#modal-auth, #ot-mobile-drawer, #modal-meeting-role, #modal-partuturon, #modal-shortcuts, #modal-upload-gallery, #modal-gallery-preview, #modal-command-palette";function Xa(){const o=document.activeElement;o&&o!==document.body&&!o.closest(Rd)&&(jn=o)}function Da(){jn&&jn.isConnected&&jn.focus(),jn=null}const as={batak:{tree:{subtag:"Bagan Tarombo Interaktif",title:"Bagan Tarombo Ni Raja Sidabukke",desc:"Seret kanvas manang pangke panah di keyboard laho manulusuri dangka ni pinompar"},list:{subtag:"Daftar Tarombo Marsusun",title:"Daftar Tutur & Sundut Marurutan",desc:"Manulusuri silsilah sian Ompu Parsadaan Raja Sidabukke sahat tu pinompar di ujung ni dangka"},generation:{subtag:"Rongkanan Sundut Pomparan",title:"Tarombo Hombar Tu Sundut (Generasi)",desc:"Pangkulinghonon ni tokoh keluarga hombar tu tingkatan sundut sian generasi parjolo sahat tu saonari"},table:{subtag:"Direktori Data Pomparan",title:"Daftar Tabel Tarombo Lengkap",desc:"Rangkuman data ni sude pomparan di format tabel laho mamereng amang, sundut, parripean, dohot bona pasogit"}},id:{tree:{subtag:"Bagan Silsilah Interaktif",title:"Bagan Silsilah Raja Sidabukke",desc:"Seret kanvas atau gunakan tombol panah keyboard untuk menelusuri cabang keturunan"},list:{subtag:"Daftar Silsilah Tersusun",title:"Daftar Tutur & Generasi Berurutan",desc:"Menelusuri silsilah dari Leluhur Utama Raja Sidabukke hingga keturunan di ujung cabang"},generation:{subtag:"Pengelompokan Generasi",title:"Silsilah Berdasarkan Generasi",desc:"Pengelompokan tokoh keluarga berdasarkan tingkatan generasi dari generasi pertama hingga saat ini"},table:{subtag:"Direktori Data Keturunan",title:"Daftar Tabel Silsilah Lengkap",desc:"Ringkasan data seluruh keturunan dalam format tabel untuk melihat ayah, generasi, istri, dan kampung asal"}}},To={batak:{"view-tree":"Bagan Tarombo","view-dashboard":"Barita & Bona","view-sejarah":"Turiturian & Sejarah","view-gallery":"Gombar & Pustaha","view-settings":"Paraturan"},id:{"view-tree":"Bagan Silsilah","view-dashboard":"Beranda","view-sejarah":"Sejarah","view-gallery":"Galeri & Naskah","view-settings":"Pengaturan"}};document.addEventListener("DOMContentLoaded",()=>{var Fe,Na,Ka,sa,Xi,Ji,Zi,Qi,tr,er,ar,nr,or,ir,rr,sr,lr,dr,cr,ur,pr,gr,mr,fr,hr;Ad(),Cd(),Yi(document),ci("ot-tugu-header-slot",{width:"100%",height:"100%",mode:"reveal",glow:!0,replayOnClick:!1}),ci("dashboard-tugu-showcase",{width:"100%",height:"100%",mode:"reveal",glow:!0,replayOnClick:!0});const o=document.getElementById("ot-splash-screen");if(o&&!sessionStorage.getItem("tarombo_splash_seen")){sessionStorage.setItem("tarombo_splash_seen","1"),o.classList.add("show"),ci("ot-splash-tugu-slot",{width:260,height:188,mode:"both",glow:!0,replayOnClick:!0});const m=()=>{o.classList.add("fade-out"),setTimeout(()=>o.classList.remove("show","fade-out"),460)};(Fe=document.getElementById("btn-skip-splash"))==null||Fe.addEventListener("click",m),setTimeout(m,2100)}const t=localStorage.getItem("token"),n=localStorage.getItem("username"),a=localStorage.getItem("full_name")||n||"";let e=n||"";const i=localStorage.getItem("role")||"Anggota Pomparan",r=localStorage.getItem("user_phone")||"",s=!!(t&&n);let l="",u,p="all",g="",d="tree",c="view-dashboard";const f=document.getElementById("ot-shell"),y=document.getElementById("btn-guest-login"),w=document.querySelectorAll(".ot-auth-only"),A=document.getElementById("pill-user-wrapper"),h=document.getElementById("pill-user-name"),L=document.getElementById("pill-avatar-initial"),T=document.getElementById("dropdown-info-name"),C=document.getElementById("dropdown-info-role"),k=document.getElementById("btn-pill-user"),x=document.getElementById("pill-user-dropdown"),v=document.getElementById("btn-pill-logout"),_=document.getElementById("modal-auth"),B=document.getElementById("auth-inline-error"),H=()=>{if(Xa(),B&&(B.style.display="none",B.textContent=""),_){_.classList.add("show"),_.setAttribute("aria-hidden","false");const m=_.querySelector(".modal-box-animated");Ta(m),requestAnimationFrame(()=>{var P;const S=Jt&&Jt.style.display!=="none";(P=document.getElementById(S?"reg-fullname":"auth-identifier")||document.getElementById("btn-close-auth"))==null||P.focus()})}};if(s){f==null||f.classList.remove("ot-guest-mode"),y&&(y.style.display="none"),w.forEach(G=>G.style.display="flex");const m=a||n;A&&(A.style.display="block"),h&&(h.innerText=m),T&&(T.innerText=m),C&&(C.innerText=i),L&&(L.innerText=m.charAt(0).toUpperCase());const S=document.getElementById("set-fullname"),$=document.getElementById("set-username"),P=document.getElementById("set-phone");S&&(S.value=m),$&&($.value=n),P&&(P.value=r),k==null||k.setAttribute("aria-expanded","false"),k==null||k.addEventListener("click",G=>{if(G.stopPropagation(),!x)return;const D=x.style.display==="flex";x.style.display=D?"none":"flex",k.setAttribute("aria-expanded",String(!D)),!D&&!Dt()&&zt.fromTo(x,{opacity:0,y:-8,scale:.96},{opacity:1,y:0,scale:1,duration:.22,ease:"power2.out",clearProps:"transform"})}),v==null||v.addEventListener("click",()=>{localStorage.removeItem("token"),localStorage.removeItem("username"),localStorage.removeItem("full_name"),localStorage.removeItem("role"),localStorage.removeItem("user_phone"),et("Horas! Anda telah keluar dari akun.","info"),setTimeout(()=>window.location.reload(),500)})}else f==null||f.classList.add("ot-guest-mode"),w.forEach(m=>m.style.display="none"),A&&(A.style.display="none"),y&&(y.style.display="inline-flex",y.addEventListener("click",H));document.addEventListener("click",m=>{x&&!x.contains(m.target)&&(x.style.display="none",k==null||k.setAttribute("aria-expanded","false"))});const N=document.querySelectorAll(".nav-pill-btn"),Y=document.querySelectorAll(".ot-mobile-slot[data-target]"),W=document.querySelectorAll(".app-viewport > section"),U=document.getElementById("ot-active-breadcrumb"),Q=m=>{const $=!!(localStorage.getItem("token")&&localStorage.getItem("username"))?".ot-header-nav.ot-nav-auth":".ot-header-nav.ot-nav-guest",P=document.querySelector($),G=P==null?void 0:P.querySelector(".ot-nav-indicator"),D=P==null?void 0:P.querySelector(".nav-pill-btn.active");if(!G||!P||!D)return;const bt=P.getBoundingClientRect(),ct=D.getBoundingClientRect();if(bt.width===0||ct.width===0)return;const Et=ct.left-bt.left,Lt=ct.width;Dt()?(G.style.transform=`translateX(${Et}px)`,G.style.width=`${Lt}px`):zt.to(G,{x:Et,width:Lt,duration:.32,ease:"power3.out"})},Z=document.getElementById("ot-mobile-drawer"),dt=document.getElementById("ot-drawer-backdrop"),R=(m=!0)=>{Z!=null&&Z.classList.contains("show")&&(Z.classList.remove("show"),dt==null||dt.classList.remove("show"),Z.setAttribute("aria-hidden","true"),m&&Da())};(Na=document.getElementById("btn-mobile-drawer"))==null||Na.addEventListener("click",()=>{Xa(),Z==null||Z.classList.add("show"),Z==null||Z.setAttribute("aria-hidden","false"),dt==null||dt.classList.add("show"),Z&&!Dt()&&zt.fromTo(Z,{x:-280},{x:0,duration:.28,ease:"power3.out",clearProps:"transform"}),setTimeout(()=>{var m;return(m=document.getElementById("btn-close-drawer"))==null?void 0:m.focus()},40)}),(Ka=document.getElementById("btn-close-drawer"))==null||Ka.addEventListener("click",()=>R()),dt==null||dt.addEventListener("click",()=>R());function b(m){var G;const S=!!(localStorage.getItem("token")&&localStorage.getItem("username"));if((m==="view-sejarah"||m==="view-gallery"||m==="view-settings")&&!S){H();return}N.forEach(D=>{D.classList.remove("active"),D.removeAttribute("aria-current")}),Y.forEach(D=>{D.classList.remove("active"),D.removeAttribute("aria-current")}),W.forEach(D=>D.style.display="none"),document.querySelectorAll(`.nav-pill-btn[data-target="${m}"], .ot-mobile-slot[data-target="${m}"]`).forEach(D=>{D.id!=="btn-brand-dashboard"&&(D.classList.add("active"),D.setAttribute("aria-current","page"))}),c=m,document.body.setAttribute("data-active-view",m);const $=localStorage.getItem("tarombo_lang")==="id"?"id":"batak";U&&(U.textContent=To[$][m]||To[$]["view-tree"]);const P=document.getElementById(m);if(P&&(P.style.display="flex",S&&!Dt()&&zt.fromTo(P,{opacity:0,y:12},{opacity:1,y:0,duration:.3,ease:"power2.out",clearProps:"transform,opacity"})),m==="view-tree")V(d,l),_d();else if(m==="view-dashboard")Oo(S);else if(m==="view-sejarah"){const D=document.getElementById("sejarah-view-container");D&&!D.hasChildNodes()&&sl("sejarah-view-container")}else m==="view-gallery"&&(Od(),La());requestAnimationFrame(()=>Q()),R(!1),(G=document.querySelector(".ot-main-column"))==null||G.scrollTo({top:0,behavior:Dt()?"auto":"smooth"})}Dt()||document.querySelectorAll(".ot-nav-auth .nav-pill-btn").forEach(m=>{m.addEventListener("mouseenter",()=>zt.to(m,{y:-1.5,scale:1.03,duration:.18,ease:"power2.out"})),m.addEventListener("mouseleave",()=>zt.to(m,{y:0,scale:1,duration:.18,ease:"power2.out"}))});const tt=document.getElementById("modal-meeting-role"),Wt=()=>{tt!=null&&tt.classList.contains("show")&&(tt.classList.remove("show"),tt.setAttribute("aria-hidden","true"),Da())};(sa=document.getElementById("btn-dropdown-meeting"))==null||sa.addEventListener("click",()=>{Xa(),x&&(x.style.display="none"),ll(),tt==null||tt.classList.add("show"),tt==null||tt.setAttribute("aria-hidden","false"),Ta((tt==null?void 0:tt.querySelector(".modal-box-animated"))||null),setTimeout(()=>{var m;return(m=document.getElementById("btn-close-meeting-modal"))==null?void 0:m.focus()},40)}),(Xi=document.getElementById("btn-close-meeting-modal"))==null||Xi.addEventListener("click",Wt),tt==null||tt.addEventListener("click",m=>{m.target===tt&&Wt()}),(Ji=document.getElementById("btn-dropdown-gallery"))==null||Ji.addEventListener("click",()=>{x&&(x.style.display="none"),b("view-gallery")}),(Zi=document.getElementById("btn-dropdown-settings"))==null||Zi.addEventListener("click",()=>{x&&(x.style.display="none"),b("view-settings")});const wt=document.getElementById("ot-center-brand");wt==null||wt.addEventListener("click",m=>{m.preventDefault(),b("view-tree")}),(Qi=document.getElementById("dash-cta-tree"))==null||Qi.addEventListener("click",()=>b("view-tree")),(tr=document.getElementById("dash-cta-gallery"))==null||tr.addEventListener("click",()=>b("view-gallery")),(er=document.getElementById("btn-dash-open-gallery"))==null||er.addEventListener("click",()=>b("view-gallery"));const O=(m,S)=>{const $=document.getElementById(m);$&&($.addEventListener("click",S),$.addEventListener("keydown",P=>{(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),S())}))};O("kpi-card-members",()=>{d="table",b("view-tree")}),O("kpi-card-generations",()=>{d="generation",b("view-tree")}),O("kpi-card-claims",()=>{var m;(m=document.getElementById("dashboard-history-box"))==null||m.scrollIntoView({behavior:Dt()?"auto":"smooth",block:"start"})}),O("kpi-card-parpadanan",()=>b("view-gallery")),document.querySelectorAll(".ot-branch-jump-row").forEach(m=>{m.addEventListener("click",()=>{l=m.getAttribute("data-branch")||"",b("view-tree")})}),(ar=document.getElementById("btn-open-author-info"))==null||ar.addEventListener("click",async()=>{try{const m=await Se(`${Oe}/api/auth/author`,{},2e3);if(m.ok){const S=await m.json(),$=(S==null?void 0:S.data)||S||{},P=$.compiler||"Parsadaan Pomparan Raja Sidabukke",G=Array.isArray($.sources)?$.sources.join("; "):$.sources||"Prasasti Tugu 1982 & Naskah Parpadanan 1950";et(`Penyusun: ${P} · Sumber: ${G}`,"info");return}}catch{}et("Penyusun: Parsadaan Pomparan Raja Sidabukke · Sumber: Prasasti Tugu 1982 & Naskah Parpadanan 1950","info")});const F=document.getElementById("ot-tugu-header-slot");Dt()||(zt.from(".ot-header-inner > *",{y:-10,opacity:0,duration:.45,stagger:.06,ease:"power2.out",clearProps:"transform,opacity"}),F&&(wt==null||wt.addEventListener("mouseenter",()=>{zt.to(F,{scale:1.06,y:-3,duration:.24,ease:"back.out(1.7)"})}),wt==null||wt.addEventListener("mouseleave",()=>{zt.to(F,{scale:1,y:0,duration:.24,ease:"power2.out"})}))),window.addEventListener("resize",()=>Q()),N.forEach(m=>{m.addEventListener("click",S=>{S.preventDefault();const $=m.getAttribute("data-anchor");if($){b("view-dashboard"),setTimeout(()=>{var G;(G=document.getElementById($))==null||G.scrollIntoView({behavior:Dt()?"auto":"smooth",block:"start"})},80);return}let P=m.getAttribute("data-target");P&&(m.id==="btn-brand-dashboard"&&(P="view-dashboard"),b(P))})}),Y.forEach(m=>{m.addEventListener("click",S=>{S.preventDefault();const $=m.getAttribute("data-target");$&&b($)})}),(nr=document.getElementById("btn-mobile-account"))==null||nr.addEventListener("click",()=>{!!(localStorage.getItem("token")&&localStorage.getItem("username"))?b("view-settings"):H()});const K=document.getElementById("container-tree-graphic"),it=document.getElementById("container-tree-list"),M=document.getElementById("container-tree-gen"),at=document.getElementById("container-tree-table"),X=document.getElementById("view-tree");function ot(){K&&(K.style.display="none"),it&&(it.style.display="none",it.innerHTML=""),M&&(M.style.display="none",M.innerHTML=""),at&&(at.style.display="none",at.innerHTML="")}function mt(m){document.querySelectorAll(".ot-branch-quick-btn").forEach(S=>{const P=(S.getAttribute("data-branch")||"")===m;S.classList.toggle("active",P),S.setAttribute("aria-pressed",String(P))})}function V(m,S=""){d=m,l=S,X&&(X.style.display="flex"),document.querySelectorAll(".btn-sub-view").forEach(ct=>{ct.classList.remove("active"),ct.setAttribute("aria-pressed","false")});const $=document.querySelector(`.btn-sub-view[data-view="${m}"]`);$&&($.classList.add("active"),$.setAttribute("aria-pressed","true"));const P=localStorage.getItem("tarombo_lang")==="id"?"id":"batak",G=as[P][m];if(G){const ct=document.getElementById("master-banner-subtag"),Et=document.getElementById("master-banner-title"),Lt=document.getElementById("master-banner-desc");ct&&(ct.textContent=G.subtag),Et&&(Et.innerHTML=z(G.title).replace(/Sidabukke/g,'<span class="ot-sidabukke-red">Sidabukke</span>')),Lt&&(Lt.textContent=G.desc)}const D=document.getElementById("master-branch-filter");D&&D.value!==S&&(D.value=S);const bt=document.getElementById("btn-reset-tree-filters");if(bt&&(bt.style.display=l||u||p!=="all"?"inline-flex":"none"),mt(S),c==="view-tree"){const ct=new URLSearchParams;S&&ct.set("branch",S),(m!=="tree"||S)&&ct.set("view",m);const Et=ct.toString(),Lt=`${window.location.pathname}${Et?`?${Et}`:""}`;window.history.replaceState(null,"",Lt)}if(ot(),m==="tree")K&&(K.style.display="block"),il("#genealogy-svg",l||void 0,u,p);else if(m==="list")it&&(it.style.display="block",it.scrollTop=0),tl("#container-tree-list",l||void 0,u,p);else if(m==="generation")M&&(M.style.display="block",M.scrollTop=0),el("#container-tree-gen",l||void 0,u,p);else if(m==="table"){at&&(at.style.display="block",at.scrollTop=0);const ct=g;g="",al("#container-tree-table",l||void 0,u,ct,p)}}window.addEventListener("tarombo:open-branch",m=>{l=m.detail||"",b("view-tree")}),window.addEventListener("tarombo:filter-huta",m=>{var $;g=(($=m.detail)==null?void 0:$.trim())||"",d="table",b("view-tree")}),window.addEventListener("tarombo:open-gen",m=>{const S=Number(m.detail||0);l="",u=S>0?S:void 0;const $=document.getElementById("master-branch-filter"),P=document.getElementById("master-gen-filter");$&&($.value=""),P&&(P.value=String(S>0?S:0)),d="generation",b("view-tree")}),window.addEventListener("tarombo:data-source",m=>{var G;const S=!!((G=m.detail)!=null&&G.isLiveServer),$=document.getElementById("dash-data-source-label"),P=document.getElementById("dash-data-source-dot");$&&($.textContent=S?"Server API Aktif":"Arsip Lokal (Seed)"),P&&(P.style.background=S?"var(--accent-emerald)":"var(--accent-gold)")}),(or=document.getElementById("btn-sync-data"))==null||or.addEventListener("click",async()=>{const m=document.getElementById("btn-sync-data");m&&(m.disabled=!0),Yo();try{const{isLiveServer:S}=await Xe(!0);await Oo(!!(localStorage.getItem("token")&&localStorage.getItem("username"))),et(S?"Data tersinkron dari Server API!":"Mode offline: memuat arsip lokal (seed).",S?"success":"info")}finally{m&&(m.disabled=!1)}}),window.addEventListener("tarombo:focus-member",m=>{var $;const S=($=m.detail)==null?void 0:$.trim();S&&(d="tree",b("view-tree"),setTimeout(()=>{const P=document.getElementById("input-tree-search");P&&(P.value=S);const G=ui(S);if(!G&&(l||u||p!=="all")){l="",u=void 0,p="all";const D=document.getElementById("master-branch-filter"),bt=document.getElementById("master-gen-filter"),ct=document.getElementById("master-status-filter");D&&(D.value=""),bt&&(bt.value="0"),ct&&(ct.value="all"),V("tree",""),setTimeout(()=>{ui(S)||et(`Tokoh "${S}" ndang tardapot di bagan saat ini.`,"info")},350)}else G||et(`Tokoh "${S}" ndang tardapot di bagan saat ini.`,"info")},280))}),document.addEventListener("click",m=>{const S=m.target,$=S.closest(".btn-sub-view");if($){const G=$.getAttribute("data-view");G&&V(G,l);return}const P=S.closest(".ot-branch-quick-btn");P&&(l=P.getAttribute("data-branch")||"",b("view-tree"))}),(ir=document.getElementById("btn-reset-tree-filters"))==null||ir.addEventListener("click",()=>{l="",u=void 0,p="all";const m=document.getElementById("master-branch-filter"),S=document.getElementById("master-gen-filter"),$=document.getElementById("master-status-filter");m&&(m.value=""),S&&(S.value="0"),$&&($.value="all"),V(d,""),et("Filter bagan direset.","info")}),document.addEventListener("change",m=>{const S=m.target;if(S.id==="master-branch-filter"){const $=S.value;V(d,$)}else if(S.id==="master-gen-filter"){const $=parseInt(S.value||"0",10);u=$>0?$:void 0,V(d,l)}else if(S.id==="master-status-filter"){const $=S.value;p=$==="alive"||$==="deceased"?$:"all",V(d,l)}});const ft=new URLSearchParams(window.location.search),xt=ft.get("branch")||"",Ot=ft.get("view"),I=new Set(["tree","list","generation","table"]);xt||Ot&&I.has(Ot)?(l=xt,d=Ot&&I.has(Ot)?Ot:"tree",b("view-tree")):b("view-dashboard");const rt=document.getElementById("input-tree-search"),re=document.getElementById("btn-tree-search"),Rt=document.getElementById("ot-search-autocomplete");rt==null||rt.setAttribute("aria-autocomplete","list"),rt==null||rt.setAttribute("aria-controls","ot-search-autocomplete"),rt==null||rt.setAttribute("aria-expanded","false"),Rt==null||Rt.setAttribute("role","listbox");const It=m=>{Rt&&(Rt.style.display=m?"flex":"none",rt==null||rt.setAttribute("aria-expanded",String(m)))},Qt=()=>{const m=rt==null?void 0:rt.value.trim();if(!m)return;It(!1),ui(m)||et(`Tokoh "${m}" ndang tardapot (tidak ditemukan).`,"info")};re==null||re.addEventListener("click",Qt),(rr=document.getElementById("btn-search-prev"))==null||rr.addEventListener("click",()=>Qr(-1)),(sr=document.getElementById("btn-search-next"))==null||sr.addEventListener("click",()=>Qr(1)),rt==null||rt.addEventListener("keydown",m=>{if(m.key==="Enter"&&Qt(),m.key==="Escape"&&(Rt&&Rt.style.display!=="none"&&(m.preventDefault(),m.stopPropagation()),It(!1)),m.key==="ArrowDown"&&Rt&&Rt.style.display!=="none"){const S=Rt.querySelector(".ot-search-ac-item");S&&(m.preventDefault(),S.focus())}}),document.addEventListener("keydown",m=>{var $,P;if(m.key!=="/"||c!=="view-tree")return;const S=($=m.target)==null?void 0:$.tagName;S==="INPUT"||S==="TEXTAREA"||S==="SELECT"||(P=m.target)!=null&&P.isContentEditable||(m.preventDefault(),rt==null||rt.focus(),rt==null||rt.select())});let pe=null;rt==null||rt.addEventListener("input",()=>{if(!Rt)return;pe!==null&&window.clearTimeout(pe);const m=rt.value.trim().toLowerCase();if(!m){const S=document.getElementById("ot-search-match-nav");S&&(S.style.display="none")}if(m.length<2){It(!1),Rt.innerHTML="";return}pe=window.setTimeout(async()=>{try{const{rootData:S}=await Xe(),$=[],P=D=>{D&&($.push(D),Array.isArray(D.children)&&D.children.forEach(P))};Array.isArray(S)?S.forEach(P):P(S);const G=$.filter(D=>ka(`${D.fullName||""} ${D.taromboName||""} ${D.originVillage||""}`,m)).slice(0,8);if(G.length===0){It(!1),Rt.innerHTML="";return}Rt.innerHTML=G.map(D=>{const bt=D.fullName||D.taromboName||"-",ct=D.generationLevel||D.generation||1,Et=D.originVillage||"Samosir";return`<button type="button" role="option" class="ot-search-ac-item" data-name="${z(bt)}">
            <span><strong>${z(bt)}</strong></span>
            <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono);">G${ct} · ${z(Et)}</span>
          </button>`}).join(""),It(!0)}catch{It(!1)}},120)});const E=m=>{if(!rt)return;const S=m.getAttribute("data-name")||"";rt.value=S,It(!1),Qt()};Rt==null||Rt.addEventListener("mousedown",m=>{const S=m.target.closest(".ot-search-ac-item");S&&(m.preventDefault(),E(S))}),Rt==null||Rt.addEventListener("keydown",m=>{var G,D;const S=Array.from(Rt.querySelectorAll(".ot-search-ac-item")),$=m.target.closest(".ot-search-ac-item");if(!$||S.length===0)return;const P=S.indexOf($);m.key==="ArrowDown"?(m.preventDefault(),(G=S[(P+1)%S.length])==null||G.focus()):m.key==="ArrowUp"?(m.preventDefault(),P<=0?rt==null||rt.focus():(D=S[P-1])==null||D.focus()):m.key==="Enter"?(m.preventDefault(),E($)):m.key==="Escape"&&(m.preventDefault(),It(!1),rt==null||rt.focus())}),document.addEventListener("click",m=>{Rt&&!Rt.contains(m.target)&&m.target!==rt&&It(!1)});const j=document.querySelector(".ot-main-column"),st=document.getElementById("ot-scroll-progress"),nt=document.getElementById("btn-back-to-top");let kt=0;j==null||j.addEventListener("scroll",()=>{kt||(kt=requestAnimationFrame(()=>{kt=0;const m=j.scrollTop,S=j.scrollHeight-j.clientHeight;if(st){const $=S>0?Math.min(100,Math.max(0,m/S*100)):0;st.style.width=`${$.toFixed(1)}%`}nt==null||nt.classList.toggle("show",m>320)}))},{passive:!0}),nt==null||nt.addEventListener("click",()=>{j==null||j.scrollTo({top:0,behavior:Dt()?"auto":"smooth"})});const Ht=document.getElementById("btn-copy-share-link");Ht==null||Ht.addEventListener("click",async()=>{var m;try{await((m=navigator.clipboard)==null?void 0:m.writeText(window.location.href));const S=Ht.textContent||"Bagikan";Ht.textContent="Tersalin ✓",setTimeout(()=>{Ht.textContent=S},2e3),et("Tautan tarombo berhasil disalin ke clipboard!","success")}catch{et("Salin URL dari address bar browser.","info")}}),(lr=document.getElementById("btn-print-view"))==null||lr.addEventListener("click",()=>{window.print()}),(dr=document.getElementById("btn-export-csv"))==null||dr.addEventListener("click",async()=>{try{const{rootData:m}=await Xe(),S=[],$=(ut,qt)=>{if(!ut)return null;if((ut.fullName||ut.taromboName||"").toLowerCase().includes(qt.toLowerCase()))return ut;if(Array.isArray(ut.children))for(const Va of ut.children){const Qo=$(Va,qt);if(Qo)return Qo}return null},P=(ut,qt)=>{if(!ut)return;const Zt=ut.fullName||ut.taromboName||"-",Va=ut.generationLevel||ut.generation||1;(!u||Va<=u)&&((p==="all"||(p==="alive"?ut.isAlive:!ut.isAlive))&&S.push({name:Zt,tarombo:ut.taromboName||"-",gen:Va,parent:qt,spouse:ut.spouseInfo||ut.spouse||"-",origin:ut.originVillage||ut.origin||"Samosir",status:ut.status||"APPROVED"}),Array.isArray(ut.children)&&ut.children.forEach(dl=>P(dl,Zt)))};let G=Array.isArray(m)?m:[m];if(l)for(const ut of G){const qt=$(ut,l);if(qt){G=[qt];break}}G.forEach(ut=>P(ut,"Raja Sidabukke (Bona)"));const D=ut=>`"${String(ut).replace(/"/g,'""')}"`,bt=["No","Nama Lengkap","Goar Tarombo","Sundut","Amang / Pangkal","Parripean","Huta","Status"].map(D).join(","),ct=S.map((ut,qt)=>[qt+1,ut.name,ut.tarombo,`G${ut.gen}`,ut.parent,ut.spouse,ut.origin,ut.status].map(D).join(",")).join(`
`),Et=new Blob(["\uFEFF"+bt+`
`+ct],{type:"text/csv;charset=utf-8;"}),Lt=URL.createObjectURL(Et),Ct=document.createElement("a");Ct.href=Lt,Ct.download=`tarombo-sidabukke${l?`-${l.toLowerCase().replace(/\s+/g,"-")}`:""}.csv`,document.body.appendChild(Ct),Ct.click(),Ct.remove(),URL.revokeObjectURL(Lt),et(`Berhasil ekspor ${S.length} tokoh tu file CSV!`,"success")}catch{et("Gagal mengekspor data CSV.","error")}});const jt=document.getElementById("modal-partuturon"),Vt=document.getElementById("partuturon-person-a"),At=document.getElementById("partuturon-person-b"),oa=document.getElementById("partuturon-result-box");let ee=[],Je="";const pa=(m,S,$,P)=>{if(m===0&&S===0)return{title:q("Diri Sandiri (Tokoh na Sarupa)","Diri Sendiri (Tokoh yang Sama)"),desc:q(`${$} i ma tokoh na sarupa dohot ${P}.`,`${$} adalah tokoh yang sama dengan ${P}.`)};if(m===0)return S===1?{title:"Amang / Inang -> Anak",desc:q(`${$} i ma Amang (Natoras) langsung ni ${P}.`,`${$} adalah Amang (Orangtua) langsung dari ${P}.`)}:S===2?{title:"Ompu -> Pahompu",desc:q(`${$} i ma Ompu ni ${P}.`,`${$} adalah Ompu (Kakek) dari ${P}.`)}:{title:q(`Ompu Parsadaan (Holang ${S} Sundut)`,`Leluhur Utama (Jarak ${S} Generasi)`),desc:q(`${$} i ma ompu parsadaan ${S} sundut di ginjang ni ${P}.`,`${$} adalah leluhur langsung ${S} generasi di atas ${P}.`)};if(S===0)return m===1?{title:"Anak -> Amang / Inang",desc:q(`${$} manjou ${P} songon Amang (Bapa).`,`${$} memanggil ${P} sebagai Amang (Ayah).`)}:m===2?{title:"Pahompu -> Ompu",desc:q(`${$} i ma Pahompu ni ${P}.`,`${$} adalah Pahompu (Cucu) dari ${P}.`)}:{title:q(`Pinompar (Holang ${m} Sundut)`,`Keturunan (Jarak ${m} Generasi)`),desc:q(`${$} i ma pinompar langsung ${m} sundut di toru ni ${P}.`,`${$} adalah keturunan langsung ${m} generasi di bawah ${P}.`)};if(m===1&&S===1)return{title:"Haha / Anggi (Marhahamaranggi)",desc:q(`${$} dohot ${P} i ma haha-anggi (sada Amang).`,`${$} dan ${P} adalah saudara sekandung (satu Amang).`)};if(m===S)return{title:q("Haha / Anggi Sapomparan (Sundut Sarupa)","Haha / Anggi Seketurunan (Generasi Sama)"),desc:q(`${$} dohot ${P} di sundut na sarupa (holang ${m} sundut sian Ompu Parsadaan), jadi martutur Haha/Anggi.`,`${$} dan ${P} berada pada generasi yang sama (jarak ${m} generasi dari leluhur), sehingga martutur Haha/Anggi.`)};if(m<S){const D=S-m;return D===1?{title:"Amangtua / Amanguda -> Anak",desc:q(`${$} sasundut di ginjang ni ${P} (martutur Amangtua/Amanguda).`,`${$} satu generasi di atas ${P} (martutur Amangtua/Amanguda).`)}:{title:q(`Ompu -> Pahompu (${D} Sundut di ginjang)`,`Ompu -> Pahompu (${D} Generasi di atas)`),desc:q(`${$} ${D} sundut umtimbo sian ${P}.`,`${$} berada ${D} generasi lebih tinggi dari ${P}.`)}}const G=m-S;return G===1?{title:"Anak -> Amangtua / Amanguda",desc:q(`${$} manjou ${P} songon Amangtua/Amanguda (1 sundut di ginjang).`,`${$} memanggil ${P} sebagai Amangtua/Amanguda (1 generasi di atas).`)}:{title:q(`Pahompu -> Ompu (${G} Sundut di toru)`,`Pahompu -> Ompu (${G} Generasi di bawah)`),desc:q(`${$} ${G} sundut di toru ni ${P}.`,`${$} berada ${G} generasi di bawah ${P}.`)}},Ae=()=>{if(!Vt||!At||!oa)return;const m=ee.find(Ct=>Ct.key===Vt.value),S=ee.find(Ct=>Ct.key===At.value);if(!m||!S)return;let $=0;const P=Math.min(m.path.length,S.path.length);for(let Ct=0;Ct<P&&m.path[Ct].key===S.path[Ct].key;Ct++)$=Ct;const G=m.path[$],D=m.path.length-1-$,bt=S.path.length-1-$,ct=pa(D,bt,m.name,S.name),Et=Ct=>Ct.slice($).map(ut=>`<strong>${z(ut.name)}</strong> (G${ut.gen})`).join(" &rsaquo; "),Lt=Ct=>Ct.slice($).map(ut=>`${ut.name} (G${ut.gen})`).join(" > ");Je=[`Partuturon: ${ct.title}`,ct.desc,`Ompu Parsadaan: ${G.name} (Sundut G${G.gen})`,`Jalur A (${D} langkah): ${Lt(m.path)}`,`Jalur B (${bt} langkah): ${Lt(S.path)}`].join(`
`),oa.innerHTML=`
      <span class="ot-partuturon-badge">${z(ct.title)}</span>
      <p style="margin: 0; font-size: 13px; color: var(--text-main); line-height: 1.55;">${z(ct.desc)}</p>
      <div class="ot-lca-diagram" aria-label="Diagram titik temu leluhur">
        <span class="ot-lca-node">${z(m.name)} (G${m.gen})</span>
        <span class="ot-lca-arrow">&rarr; ${D} sundut &rarr;</span>
        <span class="ot-lca-node is-hub">${z(G.name)} (G${G.gen})</span>
        <span class="ot-lca-arrow">&larr; ${bt} sundut &larr;</span>
        <span class="ot-lca-node">${z(S.name)} (G${S.gen})</span>
      </div>
      <div class="ot-partuturon-paths">
        <div class="ot-partuturon-path"><div style="font-weight:600; color:var(--text-main); margin-bottom:4px;">Jalur A (${D} langkah)</div>${Et(m.path)}</div>
        <div class="ot-partuturon-path"><div style="font-weight:600; color:var(--text-main); margin-bottom:4px;">Jalur B (${bt} langkah)</div>${Et(S.path)}</div>
      </div>
    `},ke=document.getElementById("partuturon-filter-a"),yt=document.getElementById("partuturon-filter-b"),ga=(m,S)=>{if(!m||ee.length===0)return;const $=S.trim().toLowerCase(),P=m.value,G=ee.filter(D=>!$||ka(`${D.name} g${D.gen}`,$));m.innerHTML=G.length>0?G.map(D=>`<option value="${z(D.key)}">${z(D.name)} (G${D.gen})</option>`).join(""):'<option value="">Ndang adong hasil...</option>',G.some(D=>D.key===P)&&(m.value=P),Ae()};ke==null||ke.addEventListener("input",()=>ga(Vt,ke.value)),yt==null||yt.addEventListener("input",()=>ga(At,yt.value));const _e=async m=>{if(!(!jt||!Vt||!At))try{const{rootData:S}=await Xe();ee=[];let $=0;const P=(D,bt)=>{if(!D)return;$+=1;const ct=String(D.id??`k-${$}`),Et=D.fullName||D.taromboName||"-",Lt=D.generationLevel||D.generation||1,Ct=[...bt,{key:ct,name:Et,gen:Lt}];ee.push({key:ct,name:Et,gen:Lt,path:Ct}),Array.isArray(D.children)&&D.children.forEach(ut=>P(ut,Ct))};Array.isArray(S)?S.forEach(D=>P(D,[])):P(S,[]),ke&&(ke.value=""),yt&&(yt.value="");const G=ee.map(D=>`<option value="${z(D.key)}">${z(D.name)} (G${D.gen})</option>`).join("");if(Vt.innerHTML=G,At.innerHTML=G,ee.length>2&&(Vt.selectedIndex=1,At.selectedIndex=2),m&&m.trim()!==""){const D=m.trim().toLowerCase(),bt=ee.findIndex(Et=>Et.name.toLowerCase()===D),ct=bt>=0?bt:ee.findIndex(Et=>Et.name.toLowerCase().includes(D));ct>=0&&(Vt.selectedIndex=ct,At.selectedIndex===ct&&ee.length>1&&(At.selectedIndex=ct===0?1:0))}Ae(),Xa(),jt.classList.add("show"),jt.setAttribute("aria-hidden","false"),Ta(jt.querySelector(".modal-box-animated")),setTimeout(()=>(m?yt||At:ke||Vt).focus(),40)}catch{et("Gagal memuat data tarombo untuk Partuturon.","error")}},je=()=>{jt!=null&&jt.classList.contains("show")&&(jt.classList.remove("show"),jt.setAttribute("aria-hidden","true"),Da())};(cr=document.getElementById("btn-open-partuturon"))==null||cr.addEventListener("click",()=>_e()),window.addEventListener("tarombo:open-partuturon",m=>{_e(m.detail)}),Vt==null||Vt.addEventListener("change",Ae),At==null||At.addEventListener("change",Ae),(ur=document.getElementById("btn-swap-partuturon"))==null||ur.addEventListener("click",()=>{if(!Vt||!At)return;const m=Vt.value;Vt.value=At.value,At.value=m,Ae()});const ye=document.getElementById("btn-copy-partuturon");ye==null||ye.addEventListener("click",async()=>{var m;if(Je)try{await((m=navigator.clipboard)==null?void 0:m.writeText(Je));const S=ye.textContent||"Salin Hasil Partuturon";ye.textContent="Tersalin ✓",setTimeout(()=>{ye.textContent=S},2e3),et("Hasil Partuturon berhasil disalin ke clipboard!","success")}catch{et("Gagal menyalin hasil Partuturon.","error")}}),(pr=document.getElementById("btn-close-partuturon"))==null||pr.addEventListener("click",je),jt==null||jt.addEventListener("click",m=>{m.target===jt&&je()});const oe=document.getElementById("modal-shortcuts"),ma=()=>{oe&&(Xa(),oe.classList.add("show"),oe.setAttribute("aria-hidden","false"),Ta(oe.querySelector(".modal-box-animated")),setTimeout(()=>{var m;return(m=document.getElementById("btn-close-shortcuts"))==null?void 0:m.focus()},40))},Ue=()=>{oe!=null&&oe.classList.contains("show")&&(oe.classList.remove("show"),oe.setAttribute("aria-hidden","true"),Da())};(gr=document.getElementById("btn-open-shortcuts"))==null||gr.addEventListener("click",ma),(mr=document.getElementById("btn-close-shortcuts"))==null||mr.addEventListener("click",Ue),oe==null||oe.addEventListener("click",m=>{m.target===oe&&Ue()}),$d({navigateToSection:b,toggleTheme:()=>{var m;return(m=document.getElementById("btn-quick-theme"))==null?void 0:m.click()},openPartuturon:()=>_e(),openShortcuts:ma,focusMember:m=>window.dispatchEvent(new CustomEvent("tarombo:focus-member",{detail:m}))}),document.addEventListener("keydown",m=>{var S,$,P;if(m.key==="Tab"){const G=["modal-command-palette","modal-add-member","modal-member-detail","modal-gallery-preview","modal-upload-gallery","modal-partuturon","modal-shortcuts","modal-meeting-role","modal-auth","ot-mobile-drawer"].find(D=>{var bt;return(bt=document.getElementById(D))==null?void 0:bt.classList.contains("show")});G&&Jo(document.getElementById(G),m);return}if(m.key==="?"){const G=(S=m.target)==null?void 0:S.tagName;if(G==="INPUT"||G==="TEXTAREA"||G==="SELECT"||($=m.target)!=null&&$.isContentEditable)return;m.preventDefault(),oe!=null&&oe.classList.contains("show")?Ue():ma();return}if(m.key==="Escape"){x&&(x.style.display="none"),k==null||k.setAttribute("aria-expanded","false");const G=document.getElementById("lang-dropdown-menu");G&&(G.style.display="none"),(P=document.getElementById("btn-lang-dropdown"))==null||P.setAttribute("aria-expanded","false"),ol(),R();let D=!1;["modal-command-palette","modal-partuturon","modal-upload-gallery","modal-gallery-preview","modal-auth","modal-meeting-role","modal-shortcuts"].forEach(bt=>{const ct=document.getElementById(bt);ct!=null&&ct.classList.contains("show")&&(ct.classList.remove("show"),ct.setAttribute("aria-hidden","true"),D=!0)}),D&&Da()}});const Te=document.getElementById("form-edit-member"),vt=document.getElementById("detail-view-mode");window.addEventListener("tarombo:proposals-updated",()=>{const m=(localStorage.getItem("role")||"").toUpperCase().includes("ADMIN");Ia(m)}),window.addEventListener("tarombo:tree-updated",()=>{!!(localStorage.getItem("token")&&localStorage.getItem("username"))&&Oo(!0)}),Te==null||Te.addEventListener("submit",async m=>{var ut;m.preventDefault();const S=Te.querySelector('button[type="submit"]');S&&(S.disabled=!0);const $=document.getElementById("edit-member-id").value.trim(),P=document.getElementById("detail-name").innerText.trim(),G=document.getElementById("edit-spouse").value.trim(),D=document.getElementById("edit-origin").value.trim(),bt=document.getElementById("edit-notes").value.trim(),ct=((ut=document.getElementById("edit-proposer"))==null?void 0:ut.value.trim())||e||"Tamu Pomparan",Et=sn(),Lt={personId:$||void 0,proposedName:P,proposedNotes:JSON.stringify({type:"edit",personId:$,spouse:G,origin:D,notes:bt,proposer:ct}),reason:`[Pengusul: ${ct}] [Tokoh ID: ${$}] Parripean: ${G||"-"} | Huta: ${D||"-"} | Catatan: ${bt||"-"}`},Ct=()=>{const qt=ca("tarombo_pending_proposals");qt.unshift({id:`prop-${Date.now()}`,time:new Date().toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}),name:P,desc:bt||`Koreksi parripean: ${G||"-"} · Huta: ${D||"-"}`,proposer:ct,type:"edit",status:"pending"}),localStorage.setItem("tarombo_pending_proposals",JSON.stringify(qt));const Zt=(localStorage.getItem("role")||"").toUpperCase().includes("ADMIN");Ia(Zt)};if(!Et.Authorization){Ct(),et("Usulan paturehon disimpan di antrean lokal (Mode Offline).","info"),Te.reset(),Te.style.display="none",vt&&(vt.style.display="block"),S&&(S.disabled=!1);return}try{const qt=await Se(`${Oe}/api/claims`,{method:"POST",headers:{"Content-Type":"application/json",...Et},body:JSON.stringify(Lt)},2e3);if(qt.ok){const Zt=(localStorage.getItem("role")||"").toUpperCase().includes("ADMIN");await Ia(Zt),et("Mauliate! Usulan paturehon data nunga dikirim tu Admin.","success"),Te.reset(),Te.style.display="none",vt&&(vt.style.display="block")}else{const Zt=await qt.json().catch(()=>({}));et(Zt.message||"Gagal mengirim usulan paturehon data.","error")}}catch{Ct(),et("Usulan disimpan lokal tu verifikasi Admin.","success"),Te.reset(),Te.style.display="none",vt&&(vt.style.display="block")}finally{S&&(S.disabled=!1)}});const gt=document.getElementById("form-user-settings");gt==null||gt.addEventListener("submit",async m=>{var Et;m.preventDefault();const S=document.getElementById("set-fullname").value.trim(),$=document.getElementById("set-phone").value.trim(),P=((Et=document.getElementById("set-password-old"))==null?void 0:Et.value)||"",G=document.getElementById("set-password-new").value,D=document.getElementById("set-password-confirm").value;if(G&&G!==D){et("Konfirmasi kata sandi baru tidak cocok.","error");return}if(G&&!P){et("Masukkan sandi lama untuk mengubah kata sandi.","error");return}const bt=()=>{const Lt=S||e;localStorage.setItem("full_name",Lt),localStorage.setItem("user_phone",$),h&&(h.innerText=Lt),T&&(T.innerText=Lt),L&&Lt&&(L.innerText=Lt.charAt(0).toUpperCase())},ct=sn();if(!ct.Authorization){bt(),et("Perubahan profil disimpan lokal (Mode Offline).","info");return}try{const Lt=await Se(`${Oe}/api/auth/profile`,{method:"PUT",headers:{"Content-Type":"application/json",...ct},body:JSON.stringify({fullName:S,phone:$})},2e3);if(!Lt.ok){const qt=await Lt.json().catch(()=>({}));et(qt.message||"Gagal memperbarui profil.","error");return}const Ct=await Lt.json().catch(()=>({}));if(Ct!=null&&Ct.token&&localStorage.setItem("token",Ct.token),G){const qt=await Se(`${Oe}/api/auth/password`,{method:"PUT",headers:{"Content-Type":"application/json",...ct},body:JSON.stringify({oldPassword:P,newPassword:G})},2e3);if(!qt.ok){const Zt=await qt.json().catch(()=>({}));et(Zt.message||"Gagal mengubah kata sandi.","error");return}}bt(),et("Profil dan preferensi akun berhasil diperbarui.","success");const ut=document.getElementById("set-password-old");ut&&(ut.value=""),document.getElementById("set-password-new").value="",document.getElementById("set-password-confirm").value=""}catch{bt(),et("Profil disimpan secara offline.","info")}});const Nt=document.getElementById("select-theme"),J=document.getElementById("select-lang"),ht=document.getElementById("btn-quick-theme"),pt=document.getElementById("ot-theme-icon"),St='<svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',ge='<svg class="ui-icon" style="width: 14px; height: 14px;" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',Bt=m=>{const S=m==="dark"?"dark":"normal";document.body.setAttribute("data-theme",S),localStorage.setItem("tarombo_theme",S),Nt&&(Nt.value=S),pt&&(pt.innerHTML=S==="dark"?ge:St),ht==null||ht.setAttribute("aria-pressed",String(S==="dark"))};Bt(localStorage.getItem("tarombo_theme")||"normal"),Nt&&Nt.addEventListener("change",()=>Bt(Nt.value)),ht==null||ht.addEventListener("click",()=>{const m=document.body.getAttribute("data-theme")||"normal";Bt(m==="dark"?"normal":"dark")});const Xt=document.getElementById("select-accessibility-mode"),fe=m=>{const S=m==="elder"?"elder":"normal";document.body.setAttribute("data-a11y",S),localStorage.setItem("tarombo_a11y",S),Xt&&(Xt.value=S)};fe(localStorage.getItem("tarombo_a11y")||"normal"),Xt==null||Xt.addEventListener("change",()=>fe(Xt.value));const Ft=document.getElementById("btn-refresh-tree-cache");Ft==null||Ft.addEventListener("click",async()=>{Ft&&(Ft.disabled=!0),Yo();try{const{isLiveServer:m}=await Xe(!0);et(m?"Cache tarombo disegarkan langsung dari server aktif!":"Cache tarombo disegarkan dari arsip lokal (Mode Offline).","success")}catch{et("Gagal menyegarkan data tarombo.","error")}finally{Ft&&(Ft.disabled=!1)}}),(fr=document.getElementById("btn-export-local-backup"))==null||fr.addEventListener("click",async()=>{try{const{rootData:m}=await Xe(),S={exportedAt:new Date().toISOString(),app:"Tarombo Raja Sidabukke",gallery:ca("tarombo_gallery_items"),proposals:ca("tarombo_pending_proposals"),genealogy:m},$=new Blob([JSON.stringify(S,null,2)],{type:"application/json;charset=utf-8;"}),P=URL.createObjectURL($),G=document.createElement("a");G.href=P,G.download="tarombo-sidabukke-backup.json",document.body.appendChild(G),G.click(),G.remove(),URL.revokeObjectURL(P),et("Cadangan JSON tarombo berhasil diunduh!","success")}catch{et("Gagal mengekspor cadangan JSON.","error")}});const Gt=document.getElementById("input-import-local-backup");(hr=document.getElementById("btn-import-local-backup"))==null||hr.addEventListener("click",()=>{Gt==null||Gt.click()}),Gt==null||Gt.addEventListener("change",async()=>{var S;const m=(S=Gt.files)==null?void 0:S[0];if(m)try{const $=await m.text(),P=JSON.parse($);let G=0,D=0;Array.isArray(P==null?void 0:P.gallery)&&(localStorage.setItem("tarombo_gallery_items",JSON.stringify(P.gallery)),G=P.gallery.length),Array.isArray(P==null?void 0:P.proposals)&&(localStorage.setItem("tarombo_pending_proposals",JSON.stringify(P.proposals)),D=P.proposals.length),La(),Zn();const bt=(localStorage.getItem("role")||"").toUpperCase().includes("ADMIN");await Ia(bt),et(`Cadangan dipulihkan: ${G} arsip galeri & ${D} usulan.`,"success")}catch{et("File cadangan JSON tidak valid.","error")}finally{Gt.value=""}});const Tt=document.getElementById("btn-lang-dropdown"),de=document.getElementById("lang-dropdown-menu"),te=document.getElementById("ot-lang-badge"),we=m=>{var P,G;const S=m==="id"?"id":"batak";localStorage.setItem("tarombo_lang",S),J&&(J.value=S),te&&(te.textContent=S==="id"?"ID":"BATAK"),document.querySelectorAll(".ot-lang-option").forEach(D=>{const bt=D.getAttribute("data-lang")===S;D.classList.toggle("active",bt),D.setAttribute("aria-pressed",String(bt))}),Qs(S),U&&(U.textContent=To[S][c]||To[S]["view-tree"]);const $=as[S][d];if($&&c==="view-tree"){const D=document.getElementById("master-banner-subtag"),bt=document.getElementById("master-banner-title"),ct=document.getElementById("master-banner-desc");D&&(D.textContent=$.subtag),bt&&(bt.innerHTML=z($.title).replace(/Sidabukke/g,'<span class="ot-sidabukke-red">Sidabukke</span>')),ct&&(ct.textContent=$.desc)}requestAnimationFrame(()=>Q()),(G=(P=document.fonts)==null?void 0:P.ready)==null||G.then(()=>Q())};we(localStorage.getItem("tarombo_lang")||"batak"),Tt==null||Tt.setAttribute("aria-expanded","false"),Tt==null||Tt.addEventListener("click",m=>{if(m.stopPropagation(),!de)return;const S=de.style.display==="flex";de.style.display=S?"none":"flex",Tt.setAttribute("aria-expanded",String(!S)),!S&&!Dt()&&zt.fromTo(de,{opacity:0,y:-6,scale:.97},{opacity:1,y:0,scale:1,duration:.18,ease:"power2.out",clearProps:"transform"})}),document.querySelectorAll(".ot-lang-option").forEach(m=>{m.addEventListener("click",()=>{we(m.getAttribute("data-lang")||"batak"),de&&(de.style.display="none"),Tt==null||Tt.setAttribute("aria-expanded","false")})}),document.addEventListener("click",m=>{de&&!de.contains(m.target)&&(de.style.display="none",Tt==null||Tt.setAttribute("aria-expanded","false"))}),J&&J.addEventListener("change",()=>we(J.value));const ie=document.getElementById("tab-btn-login"),ae=document.getElementById("tab-btn-register"),ne=document.getElementById("form-auth"),Jt=document.getElementById("form-register"),ia=document.getElementById("btn-close-auth"),ra=document.getElementById("btn-submit-login"),se=document.getElementById("btn-submit-register"),le=(m,S)=>{const $=document.getElementById(m),P=document.getElementById(S);$==null||$.addEventListener("click",()=>{P&&(P.type=P.type==="password"?"text":"password")})};le("btn-toggle-auth-pass","auth-password"),le("btn-toggle-reg-pass","reg-password");const ce=m=>{B&&(B.textContent=m,B.style.display="block")},_a=()=>{B&&(B.style.display="none",B.textContent="")};ie==null||ie.addEventListener("click",()=>{_a(),ie.classList.add("active"),ae==null||ae.classList.remove("active"),ne&&(ne.style.display="flex"),Jt&&(Jt.style.display="none")}),ae==null||ae.addEventListener("click",()=>{_a(),ae.classList.add("active"),ie==null||ie.classList.remove("active"),ne&&(ne.style.display="none"),Jt&&(Jt.style.display="flex")});const Fa=()=>{_!=null&&_.classList.contains("show")&&(_.classList.remove("show"),_.setAttribute("aria-hidden","true"),Da())};ia==null||ia.addEventListener("click",Fa),_==null||_.addEventListener("click",m=>{m.target===_&&Fa()});const Pa=async m=>{var P;try{if((P=window.crypto)!=null&&P.subtle){const G=await window.crypto.subtle.digest("SHA-256",new TextEncoder().encode(m));return Array.from(new Uint8Array(G)).map(D=>D.toString(16).padStart(2,"0")).join("")}}catch{}const S=new TextEncoder().encode(m);let $="";return S.forEach(G=>{$+=String.fromCharCode(G)}),`legacy:${btoa($)}`};ne==null||ne.addEventListener("submit",async m=>{var P,G,D,bt,ct;m.preventDefault(),_a();const S=document.getElementById("auth-identifier").value.trim(),$=document.getElementById("auth-password").value;if(!S||!$){ce("Isi username/WhatsApp dan kata sandi.");return}ra&&(ra.disabled=!0,ra.textContent="Memverifikasi...");try{const Et=await Se(`${Oe}/api/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier:S,password:$})},2e3),Lt=await Et.json().catch(()=>({}));if(Et.ok){const Ct=((P=Lt.user)==null?void 0:P.username)||S,ut=((G=Lt.user)==null?void 0:G.fullName)||Ct;localStorage.setItem("token",Lt.token),localStorage.setItem("username",Ct),localStorage.setItem("full_name",ut),localStorage.setItem("role",((D=Lt.user)==null?void 0:D.role)||"Anggota Pomparan");const qt=((bt=Lt.user)==null?void 0:bt.phone)||((ct=Lt.user)==null?void 0:ct.contact);qt&&localStorage.setItem("user_phone",qt),et("Horas! Marhasil bongot tu akun.","success"),Fa(),setTimeout(()=>window.location.reload(),400)}else ce(Lt.message||"Username manang kata sandi ndang sintong.")}catch{const Et=S.toLowerCase(),Lt=await Pa($),Ct=ca("tarombo_local_users"),ut=(Et==="admin_tarombo"||Et==="admin@sidabukke.org")&&$==="Sidabukke2026!"?{username:"admin_tarombo",fullName:"Admin Tarombo",role:"ADMIN · Pengurus Parsadaan",phone:"081234567890"}:(Et==="keluarga_sidabukke"||Et==="keluarga@sidabukke.org")&&$==="Sidabukke2026!"?{username:"keluarga_sidabukke",fullName:"Keluarga Sidabukke",role:"MEMBER · Ruas Pomparan",phone:"081298765432"}:null,qt=Ct.find(Zt=>(Zt.username.toLowerCase()===Et||Zt.phone&&Zt.phone.toLowerCase()===Et)&&(Zt.passwordHash&&Zt.passwordHash===Lt||!Zt.passwordHash&&Zt.password===$));if(ut||qt){const Zt=ut||{username:qt.username,fullName:qt.fullName||qt.username,role:qt.role||"MEMBER · Ruas Pomparan",phone:qt.phone||""};localStorage.setItem("token","offline-demo-token"),localStorage.setItem("username",Zt.username),localStorage.setItem("full_name",Zt.fullName),localStorage.setItem("role",Zt.role),Zt.phone&&localStorage.setItem("user_phone",Zt.phone),et("Horas! Marhasil bongot (Mode Arsip Offline).","success"),Fa(),setTimeout(()=>window.location.reload(),400)}else ce("Server offline & username/kata sandi ndang sintong (pakai admin_tarombo / Sidabukke2026!).")}finally{ra&&(ra.disabled=!1,ra.textContent="Mambongoti Akun")}}),Jt==null||Jt.addEventListener("submit",async m=>{var bt;m.preventDefault(),_a();const S=document.getElementById("reg-fullname").value.trim(),$=document.getElementById("reg-username").value.trim(),P=document.getElementById("reg-phone").value.trim(),G=document.getElementById("reg-password").value,D=((bt=document.getElementById("reg-token"))==null?void 0:bt.value.trim())||"";if(S.length<2){ce("Nama lengkap minimal 2 karakter.");return}if($.length<3){ce("Username minimal 3 karakter.");return}if(P.length<9){ce("Nomor WhatsApp minimal 9 digit.");return}if(G.length<6){ce("Kata sandi minimal 6 karakter.");return}se&&(se.disabled=!0,se.textContent="Mendaftarkan...");try{const ct=await Se(`${Oe}/api/auth/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fullName:S,username:$,password:G,phone:P,...D?{inviteToken:D}:{}})},2e3),Et=await ct.json().catch(()=>({}));ct.ok?(et("Akun marhasil dibahen! Silakan bongot.","success"),Jt.reset(),ie==null||ie.click()):ce(Et.message||"Pendaftaran gagal. Pareso muse data muna.")}catch{const ct="MEMBER · Ruas Pomparan";if(D){ce(q("Token undangan holan boi diverifikasi tingki server aktif (online).","Token undangan hanya dapat diverifikasi saat server online."));return}const Et=ca("tarombo_local_users"),Lt=$.toLowerCase(),Ct=new Set(["admin_tarombo","keluarga_sidabukke","admin@sidabukke.org","keluarga@sidabukke.org"]),ut=new Set(["081234567890","081298765432"]);if(Ct.has(Lt)||ut.has(P)||Et.some(Va=>Va.username.toLowerCase()===Lt||P&&Va.phone===P)){ce("Username manang nomor WhatsApp nunga terdaftar.");return}const Zt=await Pa(G);Et.push({username:$,fullName:S,passwordHash:Zt,phone:P,role:ct,pendingSync:!0}),localStorage.setItem("tarombo_local_users",JSON.stringify(Et)),et(`Akun terdaftar lokal (${ct}). Catatan: belum tersinkron ke server.`,"info"),Jt.reset(),ie==null||ie.click()}finally{se&&(se.disabled=!1,se.textContent="Pajongjong Akun")}})});const mi=[{id:"gal-1982",category:"Prasasti & Tugu",title:"Prasasti Pamasu-masuon Tugu 1982",person:"Pomparan Tugu Raja Sidabukke",year:"1982 · Tomok, Samosir",author:"Pengurus Tugu",imageUrl:"./samosir-heritage.svg"},{id:"gal-1950",category:"Naskah Parpadanan",title:"Naskah Parpadanan Pomparan 1950",person:"Raja Sinalin & Tolu Ompu",year:"1950 · Sangkal Sibatubatu",author:"Arsip Parsadaan",imageUrl:"./ulos-gorga-heritage.svg"}];let ns=!1,un="",_n=!1;function Di(o){const t=(o||"").trim();return t.startsWith("./")||t.startsWith("/")||t.startsWith("http://")||t.startsWith("https://")||t.startsWith("data:image/")?z(t):"./samosir-heritage.svg"}function Jn(){try{const o=localStorage.getItem("tarombo_gallery_items");if(!o)return mi;const t=JSON.parse(o);return Array.isArray(t)&&t.length>0?t:mi}catch{return mi}}let fi="grid",Lo="all",pn="",os=!1;function Dd(o,t=960,n=.78){return new Promise((a,e)=>{const i=new FileReader;i.onload=()=>{const r=new Image;r.onload=()=>{const s=Math.min(1,t/Math.max(r.width||1,r.height||1)),l=Math.max(1,Math.round((r.width||t)*s)),u=Math.max(1,Math.round((r.height||t)*s)),p=document.createElement("canvas");p.width=l,p.height=u;const g=p.getContext("2d");if(!g){a(String(i.result||""));return}g.drawImage(r,0,0,l,u);const d=p.toDataURL("image/jpeg",n);a(d||String(i.result||""))},r.onerror=()=>e(new Error("Invalid image")),r.src=String(i.result||"")},i.onerror=()=>e(new Error("Read error")),i.readAsDataURL(o)})}function La(){var l,u;const o=document.getElementById("gallery-grid-container"),t=document.getElementById("gallery-table-card"),n=document.getElementById("table-archive-body");if(!n&&!o)return;os||(os=!0,(l=document.getElementById("gal-filter-category"))==null||l.addEventListener("change",p=>{Lo=p.target.value||"all",La()}),(u=document.getElementById("gal-search-input"))==null||u.addEventListener("input",p=>{pn=p.target.value.trim().toLowerCase(),La()}),document.querySelectorAll("#gal-view-mode-group .btn-gal-mode").forEach(p=>{p.setAttribute("aria-pressed",String(p.classList.contains("active"))),p.addEventListener("click",()=>{document.querySelectorAll("#gal-view-mode-group .btn-gal-mode").forEach(g=>{g.classList.remove("active"),g.setAttribute("aria-pressed","false")}),p.classList.add("active"),p.setAttribute("aria-pressed","true"),fi=p.getAttribute("data-gal-mode")||"grid",La()})}));const a=Jn(),e=a.filter(p=>{const g=Lo==="all"||p.category===Lo,d=!pn||p.title.toLowerCase().includes(pn)||p.person.toLowerCase().includes(pn)||p.year.toLowerCase().includes(pn);return g&&d}),i=document.getElementById("ot-gallery-count");i&&(i.textContent=`${e.length} / ${a.length} Arsip`);const s=(localStorage.getItem("tarombo_lang")==="id"?"id":"batak")==="id"?"Lihat":"Bereng";o&&t&&(o.style.display=fi==="grid"?"grid":"none",t.style.display=fi==="table"?"block":"none"),o&&(o.innerHTML=e.length===0?'<div style="grid-column: 1 / -1; text-align: center; padding: 36px 16px; color: var(--text-muted); font-size: 13px; display: flex; flex-direction: column; align-items: center; gap: 10px;"><span>Ndang adong arsip galeri na hombar tu filter.</span><button type="button" class="ot-btn-secondary btn-gal-reset-filter" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button></div>':e.map(p=>`
              <article class="ot-gallery-card dashboard-card-hover">
                <div class="ot-gallery-thumb-wrap">
                  <img src="${Di(p.imageUrl)}" alt="${z(p.title)}" loading="lazy" />
                  <span class="ot-gallery-cat-badge">${z(p.category)}</span>
                </div>
                <div class="ot-gallery-card-body">
                  <h4>${z(p.title)}</h4>
                  <p class="ot-gallery-meta">${z(p.person)} · ${z(p.year||"Samosir")}</p>
                  <div class="ot-gallery-card-foot">
                    <span style="font-size: 11px; color: var(--text-muted);">${z(p.author)}</span>
                    <div style="display: flex; gap: 6px;">
                      <button class="ot-btn-secondary btn-gal-preview" data-gal-id="${z(p.id)}" type="button" style="height: 28px; padding: 0 10px; font-size: 11px;">${s}</button>
                      <button class="ot-btn-ghost btn-gal-delete" data-gal-id="${z(p.id)}" type="button" style="height: 28px; padding: 0 8px; font-size: 11px; color: var(--accent-red);" title="Hapus arsip">&times;</button>
                    </div>
                  </div>
                </div>
              </article>`).join("")),n&&(n.innerHTML=e.length===0?'<tr><td colspan="6" style="text-align: center; padding: 28px; color: var(--text-muted);"><div style="display: flex; flex-direction: column; align-items: center; gap: 10px;"><span>Ndang adong arsip galeri na hombar tu filter.</span><button type="button" class="ot-btn-secondary btn-gal-reset-filter" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button></div></td></tr>':e.map((p,g)=>`
              <tr class="dashboard-row-hover">
                <td style="font-family: var(--font-mono);">${g+1}</td>
                <td>
                  <img src="${Di(p.imageUrl)}" alt="${z(p.title)}" style="width: 60px; height: 42px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-color); display: block;" />
                </td>
                <td>
                  <strong style="color: var(--text-main);">${z(p.title)}</strong><br>
                  <span style="color: var(--accent-red); font-size: 11px; font-weight: 600;">${z(p.category)}</span>
                  <span style="color: var(--text-muted); font-size: 11px;"> · ${z(p.year||"Samosir")}</span>
                </td>
                <td>${z(p.person)}</td>
                <td>${z(p.author)}</td>
                <td style="text-align: right; white-space: nowrap;">
                  <button class="ot-btn-secondary btn-gal-preview" data-gal-id="${z(p.id)}" type="button" style="height: 30px; padding: 0 10px; font-size: 11.5px;">${s}</button>
                  <button class="ot-btn-ghost btn-gal-delete" data-gal-id="${z(p.id)}" type="button" style="height: 30px; padding: 0 8px; font-size: 12px; color: var(--accent-red);" title="Hapus arsip">&times;</button>
                </td>
              </tr>`).join("")),document.querySelectorAll(".btn-gal-reset-filter").forEach(p=>{p.addEventListener("click",()=>{Lo="all",pn="";const g=document.getElementById("gal-filter-category"),d=document.getElementById("gal-search-input");g&&(g.value="all"),d&&(d.value=""),La()})})}function Od(){var y,w,A,h,L,T,C,k,x;if(ns)return;ns=!0;const o=document.getElementById("modal-upload-gallery"),t=document.getElementById("modal-gallery-preview"),n=document.getElementById("gal-file"),a=document.getElementById("gal-dropzone"),e=document.getElementById("gal-file-meta"),i=document.getElementById("gal-preview-wrap"),r=document.getElementById("gal-preview-img"),s=document.getElementById("form-upload-gallery");let l=[],u=0;const p=()=>{o!=null&&o.classList.contains("show")&&(o.classList.remove("show"),o.setAttribute("aria-hidden","true"),Da())},g=()=>{var v;t!=null&&t.classList.contains("show")&&((v=document.getElementById("gp-img"))==null||v.classList.remove("is-zoomed"),t.classList.remove("show"),t.setAttribute("aria-hidden","true"),Da())},d=async v=>{_n=!0;try{if(un=await Dd(v),_n=!1,r&&un&&(r.src=un,i&&(i.style.display="block")),e){const _=Math.max(1,Math.round(v.size/1024)),B=Math.max(1,Math.round(un.length*.75/1024));e.textContent=`${v.name} · ${_} KB → ${B} KB (terkompresi)`,e.style.display="block"}}catch{_n=!1,et("Gagal memproses file gambar.","error")}};(y=document.getElementById("btn-upload-photo"))==null||y.addEventListener("click",()=>{Xa(),un="",_n=!1,i&&(i.style.display="none"),e&&(e.textContent="",e.style.display="none"),s==null||s.reset(),o==null||o.classList.add("show"),o==null||o.setAttribute("aria-hidden","false"),Ta((o==null?void 0:o.querySelector(".modal-box-animated"))||null),setTimeout(()=>{var v;return(v=document.getElementById("gal-title"))==null?void 0:v.focus()},40)}),(w=document.getElementById("btn-close-upload-gallery"))==null||w.addEventListener("click",p),(A=document.getElementById("btn-cancel-upload-gallery"))==null||A.addEventListener("click",p),(h=document.getElementById("btn-close-gp"))==null||h.addEventListener("click",g),o==null||o.addEventListener("click",v=>{v.target===o&&p()}),t==null||t.addEventListener("click",v=>{v.target===t&&g()}),a==null||a.addEventListener("dragover",v=>{v.preventDefault(),a.classList.add("dragover")}),a==null||a.addEventListener("dragleave",()=>{a.classList.remove("dragover")}),a==null||a.addEventListener("drop",v=>{var B,H;v.preventDefault(),a.classList.remove("dragover");const _=(H=(B=v.dataTransfer)==null?void 0:B.files)==null?void 0:H[0];_&&_.type.startsWith("image/")?d(_):_&&et("Pilih file gambar (PNG, JPG, WebP).","info")}),n==null||n.addEventListener("change",async()=>{var _;const v=(_=n.files)==null?void 0:_[0];v&&await d(v)}),s==null||s.addEventListener("submit",v=>{var W,U,Q,Z;if(v.preventDefault(),_n){et("Sedang mengompres gambar, tunggu sebentar...","info");return}const _=((W=document.getElementById("gal-category"))==null?void 0:W.value)||"Foto Ompu / Tokoh",B=(U=document.getElementById("gal-title"))==null?void 0:U.value.trim(),H=(Q=document.getElementById("gal-person"))==null?void 0:Q.value.trim(),N=((Z=document.getElementById("gal-year"))==null?void 0:Z.value.trim())||"2026";if(!B||!H)return;const Y=Jn();Y.unshift({id:`gal-${Date.now()}`,category:_,title:B,person:H,year:N,author:localStorage.getItem("username")||"Ruas Pomparan",imageUrl:un||"./samosir-heritage.svg"});try{localStorage.setItem("tarombo_gallery_items",JSON.stringify(Y))}catch{et("Penyimpanan browser penuh. Gunakan gambar yang lebih kecil.","error");return}La(),Zn(),p(),et("Mauliate! Gombar/naskah berhasil ditambahkan ke galeri.","success")});const c=v=>{if(l.length===0)return;const _=l.length;u=(v%_+_)%_;const B=l[u],H=document.getElementById("gp-category"),N=document.getElementById("gp-title"),Y=document.getElementById("gp-img"),W=document.getElementById("gp-desc"),U=document.getElementById("gp-counter");if(H&&(H.textContent=`${B.category} · ${B.year}`),N&&(N.textContent=B.title),U&&(U.textContent=`${u+1} / ${_}`),Y){Y.classList.remove("is-zoomed");const Q=(B.imageUrl||"").trim();Y.src=Q.startsWith("./")||Q.startsWith("/")||Q.startsWith("http://")||Q.startsWith("https://")||Q.startsWith("data:image/")?Q:"./samosir-heritage.svg"}W&&(W.textContent=`Tokoh: ${B.person} · Diunggah oleh: ${B.author}`)};(L=document.getElementById("btn-gp-prev"))==null||L.addEventListener("click",()=>c(u-1)),(T=document.getElementById("btn-gp-next"))==null||T.addEventListener("click",()=>c(u+1)),(C=document.getElementById("btn-gp-zoom"))==null||C.addEventListener("click",()=>{var v;(v=document.getElementById("gp-img"))==null||v.classList.toggle("is-zoomed")}),document.addEventListener("keydown",v=>{t!=null&&t.classList.contains("show")&&(v.key==="ArrowLeft"&&(v.preventDefault(),c(u-1)),v.key==="ArrowRight"&&(v.preventDefault(),c(u+1)))});const f=v=>{const _=v.target,B=_.closest(".btn-gal-delete");if(B){const W=B.getAttribute("data-gal-id"),U=Jn(),Q=U.filter(Z=>Z.id!==W);localStorage.setItem("tarombo_gallery_items",JSON.stringify(Q)),La(),Zn(),et("Arsip galeri dihapus.","info",4500,{label:"Batalkan",onClick:()=>{localStorage.setItem("tarombo_gallery_items",JSON.stringify(U)),La(),Zn()}});return}const H=_.closest(".btn-gal-preview");if(!H||!t)return;const N=H.getAttribute("data-gal-id");l=Jn();const Y=l.findIndex(W=>W.id===N);Y<0||(c(Y),Xa(),t.classList.add("show"),t.setAttribute("aria-hidden","false"),Ta(t.querySelector(".modal-box-animated")),setTimeout(()=>{var W;return(W=document.getElementById("btn-close-gp"))==null?void 0:W.focus()},40))};(k=document.getElementById("table-archive-body"))==null||k.addEventListener("click",f),(x=document.getElementById("gallery-grid-container"))==null||x.addEventListener("click",f)}let Io="all",Bo="",is=!1;function zd(o,t){if(t&&t.trim().startsWith("{"))try{const r=JSON.parse(t);if(r&&r.type==="add")return{type:"add",parentId:r.parentId?String(r.parentId).trim():void 0,taromboName:r.taromboName?String(r.taromboName).trim():void 0,generationLevel:Number(r.generationLevel)||void 0,gender:r.gender==="FEMALE"?"FEMALE":"MALE",isAlive:r.isAlive!==!1,spouseInfo:r.spouseInfo?String(r.spouseInfo).trim():void 0,originVillage:r.originVillage?String(r.originVillage).trim():void 0}}catch{}if(!o.includes("[USULAN TAMBAH ANAK]"))return{};const n=r=>{const s=o.match(new RegExp(`\\[${r}:\\s*([^\\]]+)\\]`));return s?s[1].trim():""},a=n("Sundut").replace(/^G/i,""),e=n("Gender").toUpperCase(),i=n("Status").toLowerCase();return{type:"add",parentId:n("Parent")||void 0,generationLevel:parseInt(a,10)||void 0,gender:e==="FEMALE"?"FEMALE":"MALE",isAlive:i?i!=="wafat"&&i!=="false":!0,spouseInfo:n("Parripean")||void 0,originVillage:n("Huta")||void 0}}async function Ia(o){var g,d;const t=document.getElementById("dashboard-history-body");if(!t)return;is||(is=!0,(g=document.getElementById("dash-history-search"))==null||g.addEventListener("input",c=>{Bo=c.target.value.trim().toLowerCase();const f=(localStorage.getItem("role")||"").toUpperCase().includes("ADMIN");Ia(f)}),document.querySelectorAll("#dash-history-filters .btn-hist-filter").forEach(c=>{c.setAttribute("aria-pressed",String(c.classList.contains("active"))),c.addEventListener("click",()=>{document.querySelectorAll("#dash-history-filters .btn-hist-filter").forEach(y=>{y.classList.remove("active"),y.setAttribute("aria-pressed","false")}),c.classList.add("active"),c.setAttribute("aria-pressed","true"),Io=c.getAttribute("data-status")||"all";const f=(localStorage.getItem("role")||"").toUpperCase().includes("ADMIN");Ia(f)})}));const n=sn();let a=[];if(n.Authorization)try{const c=await Se(`${Oe}/api/claims`,{headers:n},2e3);if(c.ok){const f=await c.json();a=(Array.isArray(f==null?void 0:f.data)?f.data:[]).map(w=>{var L;const A=zd(w.reason||"",w.proposedNotes),h=String(w.status||"PENDING").toLowerCase();return{id:String(w.id),time:w.createdAt?new Date(w.createdAt).toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"}):"-",name:w.proposedName||((L=w.person)==null?void 0:L.fullName)||"Tokoh Tarombo",desc:w.reason||w.proposedNotes||"-",proposer:w.submitterName||"Ruas Pomparan",status:h==="approved"?"approved":h==="rejected"?"rejected":"pending",fromApi:!0,fullName:w.proposedName||void 0,taromboName:A.taromboName||w.proposedTarombo||void 0,parentId:A.parentId||w.personId||void 0,type:A.type,generationLevel:A.generationLevel,gender:A.gender,isAlive:A.isAlive,spouseInfo:A.spouseInfo,originVillage:A.originVillage}})}}catch{}const e=ca("tarombo_pending_proposals"),i=a.length>0?e.filter(c=>!a.some(f=>(f.name||"").trim().toLowerCase()===(c.name||"").trim().toLowerCase()&&(f.proposer||"").trim().toLowerCase()===(c.proposer||"").trim().toLowerCase())):e,r=[...a,...i,...a.length===0&&i.length===0?[{id:"base-1982",time:"26 Okt 2026",name:"Op. Dukit Talun",desc:"Penyelarasan urutan pomparan hombar tu batu ginjang prasasti 1982",proposer:"Pengurus Parsadaan",status:"approved"}]:[]],s=r.filter(c=>c.status==="pending").length,l=document.getElementById("ot-pill-notif-dot");l&&l.classList.toggle("show",o&&s>0);const u=r.filter(c=>{const f=Io==="all"||c.status===Io,y=!Bo||ka(`${c.name} ${c.desc} ${c.proposer}`,Bo);return f&&y}),p=document.getElementById("dash-history-count");if(p&&(p.textContent=`${u.length} / ${r.length} usulan`),u.length===0){t.innerHTML=`
      <tr>
        <td colspan="5" style="text-align: center; padding: 28px 16px; color: var(--text-muted);">
          <div style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
            <span>Ndang adong riwayat usulan na hombar tu filter.</span>
            <button id="btn-history-reset-filter" type="button" class="ot-btn-secondary" style="height: 30px; padding: 0 12px; font-size: 12px;">Reset Filter</button>
          </div>
        </td>
      </tr>`,(d=document.getElementById("btn-history-reset-filter"))==null||d.addEventListener("click",()=>{Io="all",Bo="";const c=document.getElementById("dash-history-search");c&&(c.value=""),document.querySelectorAll("#dash-history-filters .btn-hist-filter").forEach(f=>{const y=f.getAttribute("data-status")==="all";f.classList.toggle("active",y),f.setAttribute("aria-pressed",String(y))}),Ia(o)});return}t.innerHTML=u.map(c=>{const f=c.status==="approved"?'<span class="ot-dash-status-pill approved">Dipaloas</span>':c.status==="rejected"?'<span class="ot-dash-status-pill rejected">Ditolak</span>':'<span class="ot-dash-status-pill pending">Paimahon Admin</span>',y=o&&c.status==="pending"?`<div style="display:inline-flex; gap:4px; margin-left:6px;">
             <button type="button" class="ot-btn-secondary btn-prop-action" data-prop-id="${z(c.id)}" data-action="approved" style="height:24px; padding:0 8px; font-size:10.5px; color:var(--accent-emerald);">${q("Paloas","Setujui")}</button>
             <button type="button" class="ot-btn-secondary btn-prop-action" data-prop-id="${z(c.id)}" data-action="rejected" style="height:24px; padding:0 8px; font-size:10.5px; color:var(--accent-red);">${q("Tolak","Tolak")}</button>
           </div>`:"";return`
      <tr class="dashboard-row-hover">
        <td>${z(c.time)}</td>
        <td style="font-weight: 600; color: var(--text-main);">${z(c.name)}</td>
        <td>${z(c.desc)}</td>
        <td>${z(c.proposer)}</td>
        <td style="text-align: right;">${f}${y}</td>
      </tr>`}).join(""),t.querySelectorAll(".btn-prop-action").forEach(c=>{c.addEventListener("click",async()=>{const f=c.getAttribute("data-prop-id"),y=c.getAttribute("data-action"),w=r.find(C=>C.id===f);if(!w)return;const A=sn();let h=!1;if(w.fromApi&&A.Authorization)try{const C=await Se(`${Oe}/api/claims/${encodeURIComponent(w.id)}/status`,{method:"PUT",headers:{"Content-Type":"application/json",...A},body:JSON.stringify({status:y==="approved"?"APPROVED":"REJECTED"})},2e3);if(!C.ok){const x=await C.json().catch(()=>({}));et(x.message||"Gagal memperbarui status usulan.","error");return}const k=await C.json().catch(()=>({}));h=!!(k!=null&&k.addedToTree)}catch{et("Gagal menghubungi server untuk memperbarui usulan.","error");return}if(!h&&y==="approved"&&w.type==="add"&&w.fullName&&A.Authorization)if(!w.parentId)et("Usulan tidak memiliki ID tokoh induk (parentId) yang valid untuk ditambahkan ke bagan.","warning");else try{const C=await Se(`${Oe}/api/genealogy/add-and-seed`,{method:"POST",headers:{"Content-Type":"application/json",...A},body:JSON.stringify({parentId:w.parentId,fullName:w.fullName,taromboName:w.taromboName||w.fullName,generationLevel:w.generationLevel||8,gender:w.gender||"MALE",isAlive:w.isAlive!==!1,spouseInfo:w.spouseInfo||"-",originVillage:w.originVillage||"Samosir"})},2e3);if(C.ok)h=!0;else{const k=await C.json().catch(()=>({}));et(k.message||"Status usulan diperbarui, tapi gagal menambah node ke bagan otomatis.","warning")}}catch{et("Status usulan diperbarui, tapi koneksi bagan gagal.","warning")}const L=ca("tarombo_pending_proposals");let T=!1;for(const C of L){const k=C.id===f,x=w.fromApi&&(C.name||"").trim().toLowerCase()===(w.name||"").trim().toLowerCase()&&(C.proposer||"").trim().toLowerCase()===(w.proposer||"").trim().toLowerCase();(k||x)&&(C.status=y,T=!0)}T&&localStorage.setItem("tarombo_pending_proposals",JSON.stringify(L)),h?(Yo(),await Oo(!0)):await Ia(o),et(y==="approved"?"Usulan disetujui Admin!":"Usulan ditolak Admin.",y==="approved"?"success":"info")})})}let rs=!1;function ll(){const o=localStorage.getItem("role")||"MEMBER · Ruas Pomparan",t=localStorage.getItem("user_phone")||"-",n=localStorage.getItem("token")||"offline-demo-token",a=document.getElementById("dash-user-role"),e=document.getElementById("dash-meeting-role"),i=document.getElementById("dash-session-token");if(a&&(a.textContent=o),e&&(e.textContent=t!=="-"?`Terverifikasi WA (${t})`:"Terverifikasi WA"),i&&(i.textContent=n.length>18?`${n.slice(0,14)}...`:n),!rs){rs=!0;const r=u=>{if(!u)return;const p=u.textContent||"Salin";u.textContent="Tersalin ✓",setTimeout(()=>{u.textContent=p},2e3)},s=document.getElementById("btn-copy-meeting-token");s==null||s.addEventListener("click",()=>{var p,g;const u=((p=document.getElementById("dash-meeting-token"))==null?void 0:p.textContent)||"SIDABUKKE-REG-2026";(g=navigator.clipboard)==null||g.writeText(u),r(s),et(`Token Undangan Registrasi (${u}) berhasil disalin.`,"success")});const l=document.getElementById("btn-copy-session-token");l==null||l.addEventListener("click",()=>{var p;const u=localStorage.getItem("token")||"offline-demo-token";(p=navigator.clipboard)==null||p.writeText(u),r(l),et("Token Sesi berhasil disalin.","success")})}}function jd(o){const t=document.getElementById("dashboard-sundut-bars");if(!t)return;const n=Math.max(7,...Object.keys(o).map(r=>Number(r)||0)),a=Array.from({length:n},(r,s)=>s+1),e=document.getElementById("dashboard-sundut-title");e&&(e.textContent=`Distribusi Sundut (G1–G${n})`);const i=Math.max(1,...a.map(r=>o[r]||0));t.innerHTML=a.map(r=>{const s=o[r]||0,l=s===0?0:Math.max(10,Math.round(s/i*100));return`
        <div class="ot-sundut-bar-col" role="button" tabindex="0" aria-label="Lihat Sundut G${r} (${s} tokoh)" data-gen="${r}" style="cursor: pointer;" title="Klik untuk melihat Sundut G${r} (${s} tokoh)">
          <span style="font-family: var(--font-mono); font-size: 10px; color: var(--text-secondary);">${s}</span>
          <div class="ot-sundut-bar-track">
            <div class="ot-sundut-bar-fill" style="height: ${l}%;"></div>
          </div>
          <span class="ot-sundut-bar-label">G${r}</span>
        </div>`}).join(""),t.querySelectorAll(".ot-sundut-bar-col").forEach(r=>{const s=()=>{const l=parseInt(r.getAttribute("data-gen")||"0",10);l&&window.dispatchEvent(new CustomEvent("tarombo:open-gen",{detail:l}))};r.addEventListener("click",s),r.addEventListener("keydown",l=>{const u=l.key;(u==="Enter"||u===" ")&&(l.preventDefault(),s())})})}function Zn(){const o=document.getElementById("dashboard-gallery-mini");if(!o)return;const t=Jn(),n=t.slice(0,2);o.innerHTML=n.map(a=>`<img class="ot-gallery-mini-thumb" src="${Di(a.imageUrl)}" alt="${z(a.title)}" title="${z(a.title)}" />`).join("")+`<span style="font-size: 11.5px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${t.length} Arsip Tersimpan</span>`}let ss=!1;async function Oo(o=!1){var p;["dashboard-main-banner","dashboard-stats-grid","dashboard-mid-grid","dashboard-huta-spotlight-grid","dashboard-history-box"].forEach(g=>{const d=document.getElementById(g);d&&(d.style.display=o?"":"none")});const n=document.getElementById("history-timeline-container");if(o){n&&(n.innerHTML=""),ll(),Zn();const g=(localStorage.getItem("role")||"").toUpperCase().includes("ADMIN");Ia(g),!ss&&!Dt()&&(ss=!0,zt.from("#dashboard-main-banner, #dashboard-stats-grid .ot-kpi-card, #dashboard-mid-grid > *, #dashboard-history-box",{y:16,opacity:0,duration:.42,stagger:.06,ease:"power2.out",clearProps:"transform,opacity"}))}else await sl("history-timeline-container");const a=localStorage.getItem("tarombo_lang")==="id"?"id":"batak";if(Qs(a),setTimeout(()=>{const g=document.querySelector("#history-timeline-container button, .btn-back-dashboard");g&&!o&&(g.innerHTML="&lsaquo; Mulak tu Bagan Tarombo",g.onclick=d=>{d.preventDefault(),d.stopPropagation();const c=document.querySelector(".nav-pill-btn[data-target='view-tree']");c&&c.click()})},60),!o)return;const e=(g,d)=>{bd(g,d)},i=(g,d,c,f,y,w,A)=>{const h=document.getElementById("stat-total-members"),L=document.getElementById("stat-total-generations"),T=document.getElementById("stat-total-claims"),C=ca("tarombo_pending_proposals").filter(Y=>(!Y.status||Y.status==="pending")&&!String(Y.id||"").startsWith("api-")).length;e(h,g),e(L,d),e(T,c+C);const k=g||1,x=document.getElementById("badge-branch-1"),v=document.getElementById("badge-branch-2"),_=document.getElementById("badge-branch-3");x&&(x.innerText=`${f} Jiwa`),v&&(v.innerText=`${y} Jiwa`),_&&(_.innerText=`${w} Jiwa`);const B=document.getElementById("bar-branch-1"),H=document.getElementById("bar-branch-2"),N=document.getElementById("bar-branch-3");B&&(B.style.width=`${Math.min(100,Math.round(f/k*100))}%`),H&&(H.style.width=`${Math.min(100,Math.round(y/k*100))}%`),N&&(N.style.width=`${Math.min(100,Math.round(w/k*100))}%`),A&&jd(A)};let r=[],s=0;try{const{rootData:g}=await Xe();if(g){const d=(c,f=null)=>{s+=1;const y=c.id!=null&&c.id!==""?c.id:`__auto_${s}`;r.push({...c,id:y,parentId:c.parentId??f}),Array.isArray(c.children)&&c.children.forEach(w=>d(w,y))};Array.isArray(g)?g.forEach(c=>d(c,c.parentId??null)):d(g,g.parentId??null)}}catch{}const l=document.getElementById("dashboard-huta-bars"),u=document.getElementById("dashboard-spotlight-card");if(r.length>0){const g=r.reduce((w,A)=>Math.max(w,A.generationLevel||A.generation||1),1),d={};r.forEach(w=>{const A=w.generationLevel||w.generation||1;d[A]=(d[A]||0)+1});const c=w=>{const A=r.find(T=>(T.fullName||"").toLowerCase().includes(w));if(!A||A.id==null)return 0;const h=new Set([String(A.id)]);let L=!0;for(;L;)L=!1,r.forEach(T=>{T.id!=null&&T.parentId!=null&&h.has(String(T.parentId))&&!h.has(String(T.id))&&(h.add(String(T.id)),L=!0)});return h.size};if(i(r.length,g,0,c("dukit talun"),c("marsait lipan"),c("ni unggul"),d),l){const w={};r.forEach(L=>{const T=(L.originVillage||L.origin||"Samosir").trim();!T||T==="-"||(w[T]||(w[T]={count:0,sampleName:L.fullName||L.taromboName||""}),w[T].count+=1)});const A=Object.entries(w).sort((L,T)=>T[1].count-L[1].count).slice(0,5),h=Math.max(1,((p=A[0])==null?void 0:p[1].count)||1);l.innerHTML=A.map(([L,T])=>{const C=Math.max(12,Math.round(T.count/h*100));return`
            <button type="button" class="ot-dash-huta-row" data-huta="${z(L)}" title="Klik laho mangalului tokoh sian ${z(L)}">
              <div style="display: flex; justify-content: space-between; font-size: 12px;">
                <span style="font-weight: 600; color: var(--text-main);">${z(L)}</span>
                <span style="font-family: var(--font-mono); color: var(--accent-red); font-weight: 600;">${T.count} jiwa</span>
              </div>
              <div style="width: 100%; height: 6px; background: var(--bg-subtle); border-radius: 99px; overflow: hidden;">
                <div style="width: ${C}%; height: 100%; background: linear-gradient(90deg, var(--accent-red), var(--accent-gold)); border-radius: 99px;"></div>
              </div>
            </button>`}).join(""),l.querySelectorAll(".ot-dash-huta-row").forEach(L=>{L.addEventListener("click",()=>{const T=L.getAttribute("data-huta")||"";T&&window.dispatchEvent(new CustomEvent("tarombo:filter-huta",{detail:T}))})})}const f=document.getElementById("btn-spotlight-shuffle"),y=document.getElementById("btn-spotlight-open");if(u){let w="",A=null,h=-1;u.setAttribute("role","button"),u.setAttribute("tabindex","0"),u.style.cursor="pointer",u.title="Klik laho mamereng detail tokoh";const L=k=>{const x=(k%r.length+r.length)%r.length;h=x;const v=r[x];if(!v)return;A=v;const _=v.fullName||v.taromboName||"Raja Sidabukke";w=_;const B=v.generationLevel||v.generation||1,H=v.originVillage||v.origin||"Samosir",N=v.spouseInfo||v.spouse||"-";u.innerHTML=`
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px;">
            <div>
              <strong style="font-size: 15px; color: var(--text-main); display: block;">${z(_)}</strong>
              ${v.taromboName&&v.taromboName!==_?`<span style="font-size: 11.5px; color: var(--text-muted);">(${z(v.taromboName)})</span>`:""}
            </div>
            <span style="font-family: var(--font-mono); font-size: 10.5px; font-weight: 700; color: var(--accent-red); background: var(--accent-red-soft); padding: 3px 8px; border-radius: 99px;">Sundut G${B}</span>
          </div>
          <div style="display: flex; gap: 14px; flex-wrap: wrap; font-size: 12px; color: var(--text-secondary); margin-top: 4px;">
            <span>Huta: <strong style="color: var(--text-main);">${z(H)}</strong></span>
            <span>Parripean: <strong style="color: var(--text-main);">${z(N)}</strong></span>
          </div>
          <span style="font-size: 11px; color: var(--accent-red); font-weight: 600; margin-top: 4px;">Klik kartu laho mamereng Jujur Ngolu &rsaquo;</span>
        `},T=()=>{A&&qa(A)};u.onclick=T,u.onkeydown=k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),T())};const C=new Date().getDate()%r.length;L(C),f&&(f.onclick=()=>{if(r.length<=1)return;let k=Math.floor(Math.random()*r.length);k===h&&(k=(h+1)%r.length),L(k)}),y&&(y.onclick=()=>{w&&window.dispatchEvent(new CustomEvent("tarombo:focus-member",{detail:w}))})}}else i(0,0,0,0,0,0,{}),l&&(l.innerHTML='<div style="font-size: 12.5px; color: var(--text-muted); padding: 14px 0;">Ndang adong data huta tarombo na tampil saonari.</div>'),u&&(u.innerHTML='<div style="font-size: 12.5px; color: var(--text-muted); padding: 14px 0;">Data tokoh sorotan ndang tardapot.</div>');try{const g=await Se(`${Oe}/api/genealogy/stats`,{},2e3);if(g.ok){const{data:d}=await g.json();if(d&&typeof d.totalClaims=="number"){const c=document.getElementById("stat-total-claims"),f=ca("tarombo_pending_proposals").filter(y=>(!y.status||y.status==="pending")&&!String(y.id||"").startsWith("api-")).length;e(c,d.totalClaims+f)}}}catch{}}
