import{a as Ie}from"./chunk-GWAPXW6Q.js";import{a as Te}from"./chunk-HWB6N2ZH.js";import"./chunk-S7RBGFVS.js";import{b as M,c as Pe,o as Be}from"./chunk-MBXNVYSS.js";import{$ as fe,Aa as _e,Ba as K,Ca as Y,Da as I,Ea as a,F as Z,Fa as o,G as i,Ga as be,Ib as ye,J as H,K as L,M as q,N as pe,Na as J,Ob as xe,P as F,Pa as X,Q as B,Ra as _,S as he,Sa as b,Ta as m,Ua as ee,Ub as Me,V as ue,Va as te,Wa as w,Wb as ke,Xa as v,Y as P,Yb as R,_ as T,ab as y,bb as u,ca as U,cc as re,da as l,eb as p,f as g,fb as z,ga as ge,gb as ne,ib as x,ic as De,k as W,kb as we,lc as Oe,n as ce,nc as Ee,o as k,oa as f,oc as Se,pb as ve,pc as C,qc as Fe,r as le,s as G,sa as D,t as Q,tb as Ce,u as me,wa as $,wb as A,x as N,xa as O,ya as E,z as h}from"./chunk-NHG56TZO.js";var V=["*"],Ge=["content"],ze=[[["mat-drawer"],["mat-sidenav"]],[["mat-drawer-content"],["mat-sidenav-content"]],"*"],Ae=["mat-drawer, mat-sidenav","mat-drawer-content, mat-sidenav-content","*"];function Qe(r,d){if(r&1){let e=J();a(0,"div",1),X("click",function(){H(e);let n=_();return L(n._onBackdropClicked())}),o()}if(r&2){let e=_();u("mat-drawer-shown",e._isShowingBackdrop())}}function Ne(r,d){r&1&&(a(0,"mat-drawer-content"),m(1,2),o())}function Ze(r,d){if(r&1){let e=J();a(0,"div",1),X("click",function(){H(e);let n=_();return L(n._onBackdropClicked())}),o()}if(r&2){let e=_();u("mat-drawer-shown",e._isShowingBackdrop())}}function He(r,d){r&1&&(a(0,"mat-sidenav-content"),m(1,2),o())}var Le=`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--mat-sidenav-content-text-color, var(--mat-sys-on-background));
  background-color: var(--mat-sidenav-content-background-color, var(--mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--mat-sidenav-scrim-color, color-mix(in srgb, var(--mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--mat-sidenav-container-text-color, var(--mat-sys-on-surface-variant));
  box-shadow: var(--mat-sidenav-container-elevation-shadow, none);
  background-color: var(--mat-sidenav-container-background-color, var(--mat-sys-surface));
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  width: var(--mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`;var qe=new Z("MAT_DRAWER_DEFAULT_AUTOSIZE",{providedIn:"root",factory:()=>!1}),ae=new Z("MAT_DRAWER_CONTAINER"),S=(()=>{class r extends M{_platform=i(R);_changeDetectorRef=i(A);_element=i(T);_ngZone=i(B);_isInert=!1;_container=i(oe);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(e){e.opened?this._ngZone.runOutsideAngular(()=>{e._animationEnd.pipe(me(50),G(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let e=this._container._isShowingBackdrop();if(e!==this._isInert){let t=this._element.nativeElement;this._isInert=e,e?t.setAttribute("inert","true"):t.removeAttribute("inert")}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:e,end:t}=this._container;return e!=null&&e.mode!=="over"&&e.opened||t!=null&&t.mode!=="over"&&t.opened}static \u0275fac=(()=>{let e;return function(n){return(e||(e=P(r)))(n||r)}})();static \u0275cmp=f({type:r,selectors:[["mat-drawer-content"]],hostAttrs:[1,"mat-drawer-content"],hostVars:6,hostBindings:function(t,n){t&2&&(y("margin-left",n._container._contentMargins.left,"px")("margin-right",n._container._contentMargins.right,"px"),u("mat-drawer-content-hidden",n._shouldBeHidden()))},features:[x([{provide:M,useExisting:r}]),D],ngContentSelectors:V,decls:1,vars:0,template:function(t,n){t&1&&(b(),m(0))},encapsulation:2})}return r})(),ie=(()=>{class r{_elementRef=i(T);_focusTrapFactory=i(Se);_focusMonitor=i(Oe);_platform=i(R);_ngZone=i(B);_renderer=i(ge);_interactivityChecker=i(Ee);_doc=i(pe);_container=i(ae,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(e){e=e==="end"?"end":"start",e!==this._position&&(this._isAttached&&this._updatePositionInParent(e),this._position=e,this.onPositionChanged.emit())}_position="start";get mode(){return this._mode}set mode(e){this._mode=e,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode="over";get disableClose(){return this._disableClose}set disableClose(e){this._disableClose=C(e)}_disableClose=!1;get autoFocus(){let e=this._autoFocus;return e??(this.mode==="side"?"dialog":"first-tabbable")}set autoFocus(e){(e==="true"||e==="false"||e==null)&&(e=C(e)),this._autoFocus=e}_autoFocus;get opened(){return this._opened()}set opened(e){this.toggle(C(e))}_opened=he(!1);_openedVia=null;_animationStarted=new g;_animationEnd=new g;openedChange=new F(!0);_openedStream=this.openedChange.pipe(k(e=>e),W(()=>{}));openedStart=this._animationStarted.pipe(k(()=>this.opened),Q(void 0));_closedStream=this.openedChange.pipe(k(e=>!e),W(()=>{}));closedStart=this._animationStarted.pipe(k(()=>!this.opened),Q(void 0));_destroyed=new g;onPositionChanged=new F;_content;_modeChanged=new g;_injector=i(q);_changeDetectorRef=i(A);constructor(){this.openedChange.pipe(h(this._destroyed)).subscribe(e=>{e?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||"program")}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let e=this._renderer,t=this._elementRef.nativeElement;return[e.listen(t,"keydown",n=>{n.keyCode===27&&!this.disableClose&&!De(n)&&this._ngZone.run(()=>{this.close(),n.stopPropagation(),n.preventDefault()})}),e.listen(t,"transitionend",this._handleTransitionEvent),e.listen(t,"transitioncancel",this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(e,t){let n=this._elementRef.nativeElement.querySelector(e);n&&(this._interactivityChecker.isFocusable(n)||(n.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let s=()=>{c(),je(),n.removeAttribute("tabindex")},c=this._renderer.listen(n,"blur",s),je=this._renderer.listen(n,"mousedown",s)})),n.focus(t))}_takeFocus(){if(!this._focusTrap)return;let e=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case"dialog":return;case!0:case"first-tabbable":U(()=>{!this._focusTrap.focusInitialElement()&&typeof e.focus=="function"&&e.focus()},{injector:this._injector});break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]');break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(e){this.autoFocus!=="dialog"&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,e):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let e=this._doc.activeElement;return!!e&&this._elementRef.nativeElement.contains(e)}ngAfterViewInit(){this._isAttached=!0,this._position==="end"&&this._updatePositionInParent("end"),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(e){return this.toggle(!0,e)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,"mouse")}toggle(e=!this.opened,t){e&&t&&(this._openedVia=t);let n=this._setOpen(e,!e&&this._isFocusWithinDrawer(),this._openedVia||"program");return e||(this._openedVia=null),n}_setOpen(e,t,n){return e===this.opened?Promise.resolve(e?"open":"close"):(this._opened.set(e),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()}),this._elementRef.nativeElement.classList.toggle("mat-drawer-opened",e),!e&&t&&this._restoreFocus(n),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(s=>{this.openedChange.pipe(G(1)).subscribe(c=>s(c?"open":"close"))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(e){this._elementRef.nativeElement.classList.toggle("mat-drawer-animating",e)}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(e){if(!this._platform.isBrowser)return;let t=this._elementRef.nativeElement,n=t.parentNode;e==="end"?(this._anchor||(this._anchor=this._doc.createComment("mat-drawer-anchor"),n.insertBefore(this._anchor,t)),n.appendChild(t)):this._anchor&&this._anchor.parentNode.insertBefore(t,this._anchor)}_handleTransitionEvent=e=>{let t=this._elementRef.nativeElement;e.target===t&&this._ngZone.run(()=>{e.type==="transitionend"&&this._setIsAnimating(!1),this._animationEnd.next(e)})};static \u0275fac=function(t){return new(t||r)};static \u0275cmp=f({type:r,selectors:[["mat-drawer"]],viewQuery:function(t,n){if(t&1&&te(Ge,5),t&2){let s;w(s=v())&&(n._content=s.first)}},hostAttrs:[1,"mat-drawer"],hostVars:12,hostBindings:function(t,n){t&2&&($("align",null)("tabIndex",n.mode!=="side"?"-1":null),y("visibility",!n._container&&!n.opened?"hidden":null),u("mat-drawer-end",n.position==="end")("mat-drawer-over",n.mode==="over")("mat-drawer-push",n.mode==="push")("mat-drawer-side",n.mode==="side"))},inputs:{position:"position",mode:"mode",disableClose:"disableClose",autoFocus:"autoFocus",opened:"opened"},outputs:{openedChange:"openedChange",_openedStream:"opened",openedStart:"openedStart",_closedStream:"closed",closedStart:"closedStart",onPositionChanged:"positionChanged"},exportAs:["matDrawer"],ngContentSelectors:V,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(t,n){t&1&&(b(),a(0,"div",1,0),m(2),o())},dependencies:[M],encapsulation:2})}return r})(),oe=(()=>{class r{_dir=i(Me,{optional:!0});_element=i(T);_ngZone=i(B);_changeDetectorRef=i(A);_animationDisabled=Fe();_transitionsEnabled=!1;_allDrawers;_drawers=new fe;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(e){this._autosize=C(e)}_autosize=i(qe);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(e){this._backdropOverride=e==null?null:C(e)}_backdropOverride=null;backdropClick=new F;_start=null;_end=null;_left=null;_right=null;_destroyed=new g;_doCheckSubject=new g;_contentMargins={left:null,right:null};_contentMarginChanges=new g;get scrollable(){return this._userContent||this._content}_injector=i(q);constructor(){let e=i(R),t=i(Pe);this._dir?.change.pipe(h(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),t.change().pipe(h(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&e.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add("mat-drawer-transition"),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(N(this._allDrawers),h(this._destroyed)).subscribe(e=>{this._drawers.reset(e.filter(t=>!t._container||t._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(N(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(e=>{this._watchDrawerToggle(e),this._watchDrawerPosition(e),this._watchDrawerMode(e)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(le(10),h(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(e=>e.open())}close(){this._drawers.forEach(e=>e.close())}updateContentMargins(){let e=0,t=0;if(this._left&&this._left.opened){if(this._left.mode=="side")e+=this._left._getWidth();else if(this._left.mode=="push"){let n=this._left._getWidth();e+=n,t-=n}}if(this._right&&this._right.opened){if(this._right.mode=="side")t+=this._right._getWidth();else if(this._right.mode=="push"){let n=this._right._getWidth();t+=n,e-=n}}e=e||null,t=t||null,(e!==this._contentMargins.left||t!==this._contentMargins.right)&&(this._contentMargins={left:e,right:t},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(e){e._animationStarted.pipe(h(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),e.mode!=="side"&&e.openedChange.pipe(h(this._drawers.changes)).subscribe(()=>this._setContainerClass(e.opened))}_watchDrawerPosition(e){e.onPositionChanged.pipe(h(this._drawers.changes)).subscribe(()=>{U({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(e){e._modeChanged.pipe(h(ce(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(e){let t=this._element.nativeElement.classList,n="mat-drawer-container-has-open";e?t.add(n):t.remove(n)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(e=>{e.position=="end"?(this._end!=null,this._end=e):(this._start!=null,this._start=e)}),this._right=this._left=null,this._dir&&this._dir.value==="rtl"?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!="over"||this._isDrawerOpen(this._end)&&this._end.mode!="over"}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(e=>e&&!e.disableClose&&this._drawerHasBackdrop(e)).forEach(e=>e._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(e){return e!=null&&e.opened}_drawerHasBackdrop(e){return this._backdropOverride==null?!!e&&e.mode!=="side":this._backdropOverride}static \u0275fac=function(t){return new(t||r)};static \u0275cmp=f({type:r,selectors:[["mat-drawer-container"]],contentQueries:function(t,n,s){if(t&1&&ee(s,S,5)(s,ie,5),t&2){let c;w(c=v())&&(n._content=c.first),w(c=v())&&(n._allDrawers=c)}},viewQuery:function(t,n){if(t&1&&te(S,5),t&2){let s;w(s=v())&&(n._userContent=s.first)}},hostAttrs:[1,"mat-drawer-container"],hostVars:2,hostBindings:function(t,n){t&2&&u("mat-drawer-container-explicit-backdrop",n._backdropOverride)},inputs:{autosize:"autosize",hasBackdrop:"hasBackdrop"},outputs:{backdropClick:"backdropClick"},exportAs:["matDrawerContainer"],features:[x([{provide:ae,useExisting:r}])],ngContentSelectors:Ae,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(t,n){t&1&&(b(ze),O(0,Qe,1,2,"div",0),m(1),m(2,1),O(3,Ne,2,0,"mat-drawer-content")),t&2&&(E(n.hasBackdrop?0:-1),l(3),E(n._content?-1:3))},dependencies:[S],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--mat-sidenav-content-text-color, var(--mat-sys-on-background));
  background-color: var(--mat-sidenav-content-background-color, var(--mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--mat-sidenav-scrim-color, color-mix(in srgb, var(--mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--mat-sidenav-container-text-color, var(--mat-sys-on-surface-variant));
  box-shadow: var(--mat-sidenav-container-elevation-shadow, none);
  background-color: var(--mat-sidenav-container-background-color, var(--mat-sys-surface));
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  width: var(--mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})}return r})(),j=(()=>{class r extends S{static \u0275fac=(()=>{let e;return function(n){return(e||(e=P(r)))(n||r)}})();static \u0275cmp=f({type:r,selectors:[["mat-sidenav-content"]],hostAttrs:[1,"mat-drawer-content","mat-sidenav-content"],features:[x([{provide:M,useExisting:r},{provide:S,useExisting:r}]),D],ngContentSelectors:V,decls:1,vars:0,template:function(t,n){t&1&&(b(),m(0))},encapsulation:2})}return r})(),se=(()=>{class r extends ie{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(e){this._fixedInViewport=C(e)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(e){this._fixedTopGap=re(e)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(e){this._fixedBottomGap=re(e)}_fixedBottomGap=0;static \u0275fac=(()=>{let e;return function(n){return(e||(e=P(r)))(n||r)}})();static \u0275cmp=f({type:r,selectors:[["mat-sidenav"]],hostAttrs:[1,"mat-drawer","mat-sidenav"],hostVars:16,hostBindings:function(t,n){t&2&&($("tabIndex",n.mode!=="side"?"-1":null)("align",null),y("top",n.fixedInViewport?n.fixedTopGap:null,"px")("bottom",n.fixedInViewport?n.fixedBottomGap:null,"px"),u("mat-drawer-end",n.position==="end")("mat-drawer-over",n.mode==="over")("mat-drawer-push",n.mode==="push")("mat-drawer-side",n.mode==="side")("mat-sidenav-fixed",n.fixedInViewport))},inputs:{fixedInViewport:"fixedInViewport",fixedTopGap:"fixedTopGap",fixedBottomGap:"fixedBottomGap"},exportAs:["matSidenav"],features:[x([{provide:ie,useExisting:r}]),D],ngContentSelectors:V,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(t,n){t&1&&(b(),a(0,"div",1,0),m(2),o())},dependencies:[M],encapsulation:2})}return r})(),Re=(()=>{class r extends oe{_allDrawers=void 0;_content=void 0;static \u0275fac=(()=>{let e;return function(n){return(e||(e=P(r)))(n||r)}})();static \u0275cmp=f({type:r,selectors:[["mat-sidenav-container"]],contentQueries:function(t,n,s){if(t&1&&ee(s,j,5)(s,se,5),t&2){let c;w(c=v())&&(n._content=c.first),w(c=v())&&(n._allDrawers=c)}},hostAttrs:[1,"mat-drawer-container","mat-sidenav-container"],hostVars:2,hostBindings:function(t,n){t&2&&u("mat-drawer-container-explicit-backdrop",n._backdropOverride)},exportAs:["matSidenavContainer"],features:[x([{provide:ae,useExisting:r},{provide:oe,useExisting:r}]),D],ngContentSelectors:Ae,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(t,n){t&1&&(b(ze),O(0,Ze,1,2,"div",0),m(1),m(2,1),O(3,He,2,0,"mat-sidenav-content")),t&2&&(E(n.hasBackdrop?0:-1),l(3),E(n._content?-1:3))},dependencies:[j],styles:[Le],encapsulation:2})}return r})();var Ue=r=>["/products",r],$e=(r,d)=>d.id;function Ke(r,d){if(r&1&&(a(0,"a",17)(1,"mat-icon",18),p(2),o(),a(3,"span",19),p(4),o()()),r&2){let e=d.$implicit,t=_();u("active",e===t.category()),I("routerLink",we(5,Ue,e)),l(2),ne(" ",e==="All"?"apps":e==="Audio"?"headphones":e==="Wearables"?"watch":e==="Home"?"home":e==="Kitchen"?"kitchen":e==="Fashion"?"checkroom":e==="Workspace"?"computer":e==="Tech"?"devices":e==="Fitness"?"fitness_center":e==="Outdoors"?"terrain":e==="Photography"?"camera_alt":e==="Accessories"?"bag":e==="Furniture"?"chair":e==="Stationery"?"edit":e==="Beauty"?"auto_awesome":"category"," "),l(2),z(e)}}function Ye(r,d){if(r&1&&(a(0,"app-product-card",16),be(1,"app-toggle-wishlist-button",20),o()),r&2){let e=d.$implicit,t=d.$index;I("product",e)("idx",t),l(),y("view-transition-name","wishlist-button-"+e.id),I("product",e)}}var de=class r{category=Ce("All");store=i(Be);filteredProducts=this.store.filteredProducts;categories=ve(()=>["All",...new Set(this.store.products().map(d=>d.category.charAt(0).toUpperCase()+d.category.slice(1)))]);constructor(){ue(()=>{this.store.setCategory(this.category())})}static \u0275fac=function(e){return new(e||r)};static \u0275cmp=f({type:r,selectors:[["app-products-grid"]],inputs:{category:[1,"category"]},decls:32,vars:3,consts:[["mode","side","opened","true"],[1,"sidebar-inner"],[1,"sidebar-brand"],[1,"brand-icon"],[1,"brand-label"],[1,"sidebar-section-label"],[1,"nav-item",3,"active","routerLink"],[1,"content-area"],[1,"page-header"],[1,"header-content"],[1,"breadcrumb"],[1,"sep"],[1,"page-title"],[1,"product-count"],[1,"products-area"],[1,"responsive-grid"],[3,"product","idx"],[1,"nav-item",3,"routerLink"],[1,"nav-icon"],[1,"nav-label"],[3,"product"]],template:function(e,t){e&1&&(a(0,"mat-sidenav-container")(1,"mat-sidenav",0)(2,"div",1)(3,"div",2)(4,"div",3)(5,"mat-icon"),p(6,"store"),o()(),a(7,"span",4),p(8,"Browse"),o()(),a(9,"p",5),p(10,"Categories"),o(),K(11,Ke,5,7,"a",6,_e),o()(),a(13,"mat-sidenav-content")(14,"div",7)(15,"div",8)(16,"div",9)(17,"p",10)(18,"span"),p(19,"Store"),o(),a(20,"span",11),p(21,"\u203A"),o(),a(22,"span"),p(23),o()(),a(24,"h1",12),p(25),o(),a(26,"p",13),p(27),o()()(),a(28,"div",14)(29,"div",15),K(30,Ye,2,5,"app-product-card",16,$e),o()()()()()),e&2&&(l(11),Y(t.categories()),l(12),z(t.category()),l(2),z(t.category()),l(2),ne("",t.filteredProducts().length," products found"),l(3),Y(t.filteredProducts()))},dependencies:[ye,Te,se,Re,j,ke,xe,Ie],styles:["mat-sidenav-container[_ngcontent-%COMP%]{height:100%;background:#f8fafc}.sidebar-inner[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100%;background:#fff;padding:1.25rem .75rem;border-right:1px solid #e2e8f0}.sidebar-brand[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.6rem;padding:0 .5rem 1.1rem;border-bottom:1px solid #f1f5f9;margin-bottom:1rem}.sidebar-brand[_ngcontent-%COMP%]   .brand-icon[_ngcontent-%COMP%]{width:30px;height:30px;border-radius:8px;background:linear-gradient(135deg,#6366f1,#8b5cf6);display:flex;align-items:center;justify-content:center}.sidebar-brand[_ngcontent-%COMP%]   .brand-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:17px;width:17px;height:17px;color:#fff}.sidebar-brand[_ngcontent-%COMP%]   .brand-label[_ngcontent-%COMP%]{font-size:.82rem;font-weight:700;color:#1e293b;letter-spacing:.03em;text-transform:uppercase}.sidebar-section-label[_ngcontent-%COMP%]{font-size:.63rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#94a3b8;padding:0 .75rem;margin-bottom:.4rem}.nav-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.55rem;padding:.55rem .75rem;border-radius:.5rem;cursor:pointer;text-decoration:none;transition:background .15s,color .15s;margin-bottom:2px}.nav-item[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%]{font-size:16px;width:16px;height:16px;color:#94a3b8;transition:color .15s;flex-shrink:0}.nav-item[_ngcontent-%COMP%]   .nav-label[_ngcontent-%COMP%]{font-size:.875rem;font-weight:500;color:#64748b;transition:color .15s}.nav-item[_ngcontent-%COMP%]:hover{background:#f1f5f9}.nav-item[_ngcontent-%COMP%]:hover   .nav-icon[_ngcontent-%COMP%], .nav-item[_ngcontent-%COMP%]:hover   .nav-label[_ngcontent-%COMP%]{color:#4f46e5}.nav-item.active[_ngcontent-%COMP%]{background:#eef2ff}.nav-item.active[_ngcontent-%COMP%]   .nav-icon[_ngcontent-%COMP%]{color:#4f46e5}.nav-item.active[_ngcontent-%COMP%]   .nav-label[_ngcontent-%COMP%]{color:#4338ca;font-weight:600}.content-area[_ngcontent-%COMP%]{display:flex;flex-direction:column;height:100%;overflow-y:auto;background:#f8fafc}.page-header[_ngcontent-%COMP%]{padding:1.5rem 2rem 1.25rem;background:#fff;border-bottom:1px solid #e2e8f0}.page-header[_ngcontent-%COMP%]   .header-content[_ngcontent-%COMP%]{position:relative}.page-header[_ngcontent-%COMP%]   .breadcrumb[_ngcontent-%COMP%]{font-size:.75rem;color:#94a3b8;margin-bottom:.3rem;display:flex;align-items:center;gap:.3rem}.page-header[_ngcontent-%COMP%]   .breadcrumb[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{color:#94a3b8}.page-header[_ngcontent-%COMP%]   .breadcrumb[_ngcontent-%COMP%]   .sep[_ngcontent-%COMP%]{color:#cbd5e1}.page-header[_ngcontent-%COMP%]   .page-title[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:700;color:#0f172a;margin:0 0 .25rem;line-height:1.2}.page-header[_ngcontent-%COMP%]   .product-count[_ngcontent-%COMP%]{font-size:.8rem;color:#94a3b8;margin:0}.products-area[_ngcontent-%COMP%]{padding:1.75rem 2rem;flex:1}.product-card[_ngcontent-%COMP%]{background:#fff;border-radius:1rem;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 1px 3px #0000000f,0 1px 2px #0000000a;transition:transform .28s ease,box-shadow .28s ease,border-color .28s ease;position:relative;display:flex;flex-direction:column;cursor:pointer}.product-card[_ngcontent-%COMP%]:hover{transform:translateY(-5px);box-shadow:0 16px 40px #6366f126,0 4px 12px #00000014;border-color:#c7d2fe}.product-card[_ngcontent-%COMP%]:hover   .image-overlay[_ngcontent-%COMP%]{opacity:1}.product-card[_ngcontent-%COMP%]:hover   .product-image[_ngcontent-%COMP%]{transform:scale(1.06)}.product-card.out-of-stock[_ngcontent-%COMP%]{opacity:.72}.badge-wrap[_ngcontent-%COMP%]{position:absolute;top:.75rem;left:.75rem;z-index:10;display:flex;flex-direction:column;gap:.35rem;align-items:flex-start}.category-badge[_ngcontent-%COMP%]{background:#6366f1e6;color:#fff;font-size:.68rem;font-weight:600;padding:.2rem .65rem;border-radius:999px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);letter-spacing:.02em}.stock-badge[_ngcontent-%COMP%]{font-size:.63rem;font-weight:700;padding:.18rem .6rem;border-radius:999px;text-transform:uppercase;letter-spacing:.06em}.stock-badge.in[_ngcontent-%COMP%]{background:#10b981e6;color:#fff}.stock-badge.out[_ngcontent-%COMP%]{background:#ef4444e6;color:#fff}.product-image-wrap[_ngcontent-%COMP%]{position:relative;height:210px;overflow:hidden;background:#f8fafc}.product-image[_ngcontent-%COMP%]{width:100%;height:100%;object-fit:cover;transition:transform .45s ease}.image-overlay[_ngcontent-%COMP%]{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,.25),transparent 40%);opacity:0;transition:opacity .28s ease;display:flex;align-items:flex-end;justify-content:flex-end;padding:.75rem}.wishlist-btn[_ngcontent-%COMP%]{background:#ffffffe6;border:none;color:#6366f1;border-radius:50%;width:36px;height:36px;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px #00000026;transition:background .2s,transform .2s,color .2s}.wishlist-btn[_ngcontent-%COMP%]:hover{background:#ec4899;color:#fff;transform:scale(1.12)}.wishlist-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%]{flex-shrink:0}.product-info[_ngcontent-%COMP%]{padding:1rem 1.1rem 1.1rem;display:flex;flex-direction:column;gap:.45rem;flex:1}.product-name[_ngcontent-%COMP%]{font-size:.95rem;font-weight:700;color:#0f172a;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.product-desc[_ngcontent-%COMP%]{font-size:.8rem;color:#94a3b8;margin:0;line-height:1.55;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.rating-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.4rem}.stars[_ngcontent-%COMP%]{display:flex;gap:2px}.star[_ngcontent-%COMP%]{fill:#e2e8f0;stroke:#e2e8f0}.star.filled[_ngcontent-%COMP%]{fill:#f59e0b;stroke:#f59e0b}.rating-value[_ngcontent-%COMP%]{font-size:.8rem;font-weight:700;color:#f59e0b}.review-count[_ngcontent-%COMP%]{font-size:.75rem;color:#cbd5e1}.product-footer[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;margin-top:auto;padding-top:.75rem;border-top:1px solid #f1f5f9}.product-price[_ngcontent-%COMP%]{font-size:1.2rem;font-weight:800;color:#4f46e5}.add-to-cart-btn[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.35rem;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;border:none;border-radius:.55rem;padding:.45rem .85rem;font-size:.8rem;font-weight:600;cursor:pointer;transition:opacity .2s,transform .2s,box-shadow .2s;letter-spacing:.01em}.add-to-cart-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{font-size:16px;width:16px;height:16px}.add-to-cart-btn[_ngcontent-%COMP%]:hover:not(:disabled){box-shadow:0 4px 14px #6366f173;transform:translateY(-1px)}.add-to-cart-btn[_ngcontent-%COMP%]:disabled{background:#e2e8f0;color:#94a3b8;cursor:not-allowed}@media(max-width:768px){.page-header[_ngcontent-%COMP%]{padding:1.5rem 1.25rem 1.25rem}.products-area[_ngcontent-%COMP%]{padding:1.25rem}.page-title[_ngcontent-%COMP%]{font-size:1.4rem!important}}"],changeDetection:1})};export{de as default};
