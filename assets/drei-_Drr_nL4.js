import{r as e}from"./rolldown-runtime-hePW80VL.js";import{c as t,i as n,r,s as i}from"./react-B1Y1jTNQ.js";import{Ar as a,Dr as o,E as s,Ii as c,Lt as l,Qn as u,U as d,Wr as f,an as p,ar as m,fa as h,io as g,ir as _,jn as v,ka as y,kr as b,ma as x,mo as S,no as C,on as w,pn as T,qa as E,ro as D,ta as O,tr as k}from"./three-core-DtjtRha-.js";import{n as A}from"./three-DCrACQgN.js";function j(){return j=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},j.apply(null,arguments)}var M=e(t()),N=e(i()),P=new D,ee=new D,F=new D,I=new C;function te(e,t,n){let r=P.setFromMatrixPosition(e.matrixWorld);r.project(t);let i=n.width/2,a=n.height/2;return[r.x*i+i,-(r.y*a)+a]}function ne(e,t){let n=P.setFromMatrixPosition(e.matrixWorld),r=ee.setFromMatrixPosition(t.matrixWorld),i=n.sub(r),a=t.getWorldDirection(F);return i.angleTo(a)>Math.PI/2}function re(e,t,n,r){let i=P.setFromMatrixPosition(e.matrixWorld),a=i.clone();a.project(t),I.set(a.x,a.y),n.setFromCamera(I,t);let o=n.intersectObjects(r,!0);if(o.length){let e=o[0].distance;return i.distanceTo(n.ray.origin)<e}return!0}function ie(e,t){if(t instanceof o)return t.zoom;if(t instanceof b){let n=P.setFromMatrixPosition(e.matrixWorld),r=ee.setFromMatrixPosition(t.matrixWorld),i=t.fov*Math.PI/180,a=n.distanceTo(r);return 1/(2*Math.tan(i/2)*a)}return 1}function ae(e,t,n){if(t instanceof b||t instanceof o){let r=P.setFromMatrixPosition(e.matrixWorld),i=ee.setFromMatrixPosition(t.matrixWorld),a=r.distanceTo(i),o=(n[1]-n[0])/(t.far-t.near),s=n[1]-o*t.far;return Math.round(o*a+s)}}var oe=e=>Math.abs(e)<1e-10?0:e;function L(e,t,n=``){let r=`matrix3d(`;for(let n=0;n!==16;n++)r+=oe(t[n]*e.elements[n])+(n===15?`)`:`,`);return n+r}var se=(e=>t=>L(t,e))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),ce=(e=>(t,n)=>L(t,e(n),`translate(-50%,-50%)`))(e=>[1/e,1/e,1/e,1,-1/e,-1/e,-1/e,-1,1/e,1/e,1/e,1,1,1,1,1]);function le(e){return e&&typeof e==`object`&&`current`in e}var R=M.forwardRef(({children:e,eps:t=.001,style:i,className:a,prepend:o,center:s,fullscreen:c,portal:l,distanceFactor:u,sprite:d=!1,transform:f=!1,occlude:p,onOcclude:m,castShadow:h,receiveShadow:g,material:_,geometry:v,zIndexRange:y=[16777271,0],calculatePosition:b=te,as:x=`div`,wrapperClass:S,pointerEvents:C=`auto`,...w},T)=>{let{gl:E,camera:O,scene:k,size:A,raycaster:P,events:ee,viewport:F}=n(),[I]=M.useState(()=>document.createElement(x)),L=M.useRef(null),R=M.useRef(null),ue=M.useRef(0),z=M.useRef([0,0]),B=M.useRef(null),de=M.useRef(null),V=l?.current||ee.connected||E.domElement.parentNode,H=M.useRef(null),U=M.useRef(!1),W=M.useMemo(()=>p&&p!==`blending`||Array.isArray(p)&&p.length&&le(p[0]),[p]);M.useLayoutEffect(()=>{let e=E.domElement;p&&p===`blending`?(e.style.zIndex=`${Math.floor(y[0]/2)}`,e.style.position=`absolute`,e.style.pointerEvents=`none`):(e.style.zIndex=null,e.style.position=null,e.style.pointerEvents=null)},[p]),M.useLayoutEffect(()=>{if(R.current){let e=L.current=N.createRoot(I);if(k.updateMatrixWorld(),f)I.style.cssText=`position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;`;else{let e=b(R.current,O,A);I.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${e[0]}px,${e[1]}px,0);transform-origin:0 0;`}return V&&(o?V.prepend(I):V.appendChild(I)),()=>{V&&V.removeChild(I),e.unmount()}}},[V,f]),M.useLayoutEffect(()=>{S&&(I.className=S)},[S]);let G=M.useMemo(()=>f?{position:`absolute`,top:0,left:0,width:A.width,height:A.height,transformStyle:`preserve-3d`,pointerEvents:`none`}:{position:`absolute`,transform:s?`translate3d(-50%,-50%,0)`:`none`,...c&&{top:-A.height/2,left:-A.width/2,width:A.width,height:A.height},...i},[i,s,c,A,f]),fe=M.useMemo(()=>({position:`absolute`,pointerEvents:C}),[C]);M.useLayoutEffect(()=>{if(U.current=!1,f){var t;(t=L.current)==null||t.render(M.createElement(`div`,{ref:B,style:G},M.createElement(`div`,{ref:de,style:fe},M.createElement(`div`,{ref:T,className:a,style:i,children:e}))))}else{var n;(n=L.current)==null||n.render(M.createElement(`div`,{ref:T,style:G,className:a,children:e}))}});let K=M.useRef(!0);r(e=>{if(R.current){O.updateMatrixWorld(),R.current.updateWorldMatrix(!0,!1);let e=f?z.current:b(R.current,O,A);if(f||Math.abs(ue.current-O.zoom)>t||Math.abs(z.current[0]-e[0])>t||Math.abs(z.current[1]-e[1])>t){let t=ne(R.current,O),n=!1;W&&(Array.isArray(p)?n=p.map(e=>e.current):p!==`blending`&&(n=[k]));let r=K.current;if(n){let e=re(R.current,O,P,n);K.current=e&&!t}else K.current=!t;r!==K.current&&(m?m(!K.current):I.style.display=K.current?`block`:`none`);let i=Math.floor(y[0]/2),a=p?W?[y[0],i]:[i-1,0]:y;if(I.style.zIndex=`${ae(R.current,O,a)}`,f){let[e,t]=[A.width/2,A.height/2],n=O.projectionMatrix.elements[5]*t,{isOrthographicCamera:r,top:i,left:a,bottom:o,right:s}=O,c=se(O.matrixWorldInverse),l=r?`scale(${n})translate(${oe(-(s+a)/2)}px,${oe((i+o)/2)}px)`:`translateZ(${n}px)`,f=R.current.matrixWorld;d&&(f=O.matrixWorldInverse.clone().transpose().copyPosition(f).scale(R.current.scale),f.elements[3]=f.elements[7]=f.elements[11]=0,f.elements[15]=1),I.style.width=A.width+`px`,I.style.height=A.height+`px`,I.style.perspective=r?``:`${n}px`,B.current&&de.current&&(B.current.style.transform=`${l}${c}translate(${e}px,${t}px)`,de.current.style.transform=ce(f,1/((u||10)/400)))}else{let t=u===void 0?1:ie(R.current,O)*u;I.style.transform=`translate3d(${e[0]}px,${e[1]}px,0) scale(${t})`}z.current=e,ue.current=O.zoom}}if(!W&&H.current&&!U.current){if(f){if(B.current){let e=B.current.children[0];if(e!=null&&e.clientWidth&&e!=null&&e.clientHeight){let{isOrthographicCamera:t}=O;if(t||v)w.scale&&(Array.isArray(w.scale)?w.scale instanceof D?H.current.scale.copy(w.scale.clone().divideScalar(1)):H.current.scale.set(1/w.scale[0],1/w.scale[1],1/w.scale[2]):H.current.scale.setScalar(1/w.scale));else{let t=(u||10)/400,n=e.clientWidth*t,r=e.clientHeight*t;H.current.scale.set(n,r,1)}U.current=!0}}}else{let t=I.children[0];if(t!=null&&t.clientWidth&&t!=null&&t.clientHeight){let e=1/F.factor,n=t.clientWidth*e,r=t.clientHeight*e;H.current.scale.set(n,r,1),U.current=!0}H.current.lookAt(e.camera.position)}}});let pe=M.useMemo(()=>({vertexShader:f?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[f]);return M.createElement(`group`,j({},w,{ref:R}),p&&!W&&M.createElement(`mesh`,{castShadow:h,receiveShadow:g,ref:H},v||M.createElement(`planeGeometry`,null),_||M.createElement(`shaderMaterial`,{side:2,vertexShader:pe.vertexShader,fragmentShader:pe.fragmentShader})))}),ue=parseInt(`186`.replace(/\D+/g,``)),z=ue>=125?`uv1`:`uv2`,B=Object.defineProperty,de=(e,t,n)=>t in e?B(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,V=(e,t,n)=>(de(e,typeof t==`symbol`?t:t+``,n),n),H=class{constructor(){V(this,`_listeners`)}addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},U=Object.defineProperty,W=(e,t,n)=>t in e?U(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,G=(e,t,n)=>(W(e,typeof t==`symbol`?t:t+``,n),n),fe=new c,K=new a,pe=Math.cos(Math.PI/180*70),me=(e,t)=>(e%t+t)%t,he=class extends H{constructor(e,t){super(),G(this,`object`),G(this,`domElement`),G(this,`enabled`,!0),G(this,`target`,new D),G(this,`minDistance`,0),G(this,`maxDistance`,1/0),G(this,`minZoom`,0),G(this,`maxZoom`,1/0),G(this,`minPolarAngle`,0),G(this,`maxPolarAngle`,Math.PI),G(this,`minAzimuthAngle`,-1/0),G(this,`maxAzimuthAngle`,1/0),G(this,`enableDamping`,!1),G(this,`dampingFactor`,.05),G(this,`enableZoom`,!0),G(this,`zoomSpeed`,1),G(this,`enableRotate`,!0),G(this,`rotateSpeed`,1),G(this,`enablePan`,!0),G(this,`panSpeed`,1),G(this,`screenSpacePanning`,!0),G(this,`keyPanSpeed`,7),G(this,`zoomToCursor`,!1),G(this,`autoRotate`,!1),G(this,`autoRotateSpeed`,2),G(this,`reverseOrbit`,!1),G(this,`reverseHorizontalOrbit`,!1),G(this,`reverseVerticalOrbit`,!1),G(this,`keys`,{LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`}),G(this,`mouseButtons`,{LEFT:u.ROTATE,MIDDLE:u.DOLLY,RIGHT:u.PAN}),G(this,`touches`,{ONE:y.ROTATE,TWO:y.DOLLY_PAN}),G(this,`target0`),G(this,`position0`),G(this,`zoom0`),G(this,`_domElementKeyEvents`,null),G(this,`getPolarAngle`),G(this,`getAzimuthalAngle`),G(this,`setPolarAngle`),G(this,`setAzimuthalAngle`),G(this,`getDistance`),G(this,`getZoomScale`),G(this,`listenToKeyEvents`),G(this,`stopListenToKeyEvents`),G(this,`saveState`),G(this,`reset`),G(this,`update`),G(this,`connect`),G(this,`dispose`),G(this,`dollyIn`),G(this,`dollyOut`),G(this,`getScale`),G(this,`setScale`),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>d.phi,this.getAzimuthalAngle=()=>d.theta,this.setPolarAngle=e=>{let t=me(e,2*Math.PI),r=d.phi;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),p.phi=t-r,n.update()},this.setAzimuthalAngle=e=>{let t=me(e,2*Math.PI),r=d.theta;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),p.theta=t-r,n.update()},this.getDistance=()=>n.object.position.distanceTo(n.target),this.listenToKeyEvents=e=>{e.addEventListener(`keydown`,X),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener(`keydown`,X),this._domElementKeyEvents=null},this.saveState=()=>{n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=()=>{n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(r),n.update(),c=s.NONE},this.update=(()=>{let t=new D,i=new D(0,1,0),a=new f().setFromUnitVectors(e.up,i),u=a.clone().invert(),g=new D,_=new f,v=2*Math.PI;return function(){let f=n.object.position;a.setFromUnitVectors(e.up,i),u.copy(a).invert(),t.copy(f).sub(n.target),t.applyQuaternion(a),d.setFromVector3(t),n.autoRotate&&c===s.NONE&&I(ee()),n.enableDamping?(d.theta+=p.theta*n.dampingFactor,d.phi+=p.phi*n.dampingFactor):(d.theta+=p.theta,d.phi+=p.phi);let y=n.minAzimuthAngle,x=n.maxAzimuthAngle;isFinite(y)&&isFinite(x)&&(y<-Math.PI?y+=v:y>Math.PI&&(y-=v),x<-Math.PI?x+=v:x>Math.PI&&(x-=v),y<=x?d.theta=Math.max(y,Math.min(x,d.theta)):d.theta=d.theta>(y+x)/2?Math.max(y,d.theta):Math.min(x,d.theta)),d.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,d.phi)),d.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.zoomToCursor&&M||n.object.isOrthographicCamera?d.radius=ce(d.radius):d.radius=ce(d.radius*m),t.setFromSpherical(d),t.applyQuaternion(u),f.copy(n.target).add(t),n.object.matrixAutoUpdate||n.object.updateMatrix(),n.object.lookAt(n.target),n.enableDamping===!0?(p.theta*=1-n.dampingFactor,p.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(p.set(0,0,0),h.set(0,0,0));let S=!1;if(n.zoomToCursor&&M){let r=null;if(n.object instanceof b&&n.object.isPerspectiveCamera){let e=t.length();r=ce(e*m);let i=e-r;n.object.position.addScaledVector(A,i),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let e=new D(j.x,j.y,0);e.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/m)),n.object.updateProjectionMatrix(),S=!0;let i=new D(j.x,j.y,0);i.unproject(n.object),n.object.position.sub(i).add(e),n.object.updateMatrixWorld(),r=t.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),n.zoomToCursor=!1;r!==null&&(n.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(r).add(n.object.position):(fe.origin.copy(n.object.position),fe.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(fe.direction))<pe?e.lookAt(n.target):(K.setFromNormalAndCoplanarPoint(n.object.up,n.target),fe.intersectPlane(K,n.target))))}else n.object instanceof o&&n.object.isOrthographicCamera&&(S=m!==1,S&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/m)),n.object.updateProjectionMatrix()));return m=1,M=!1,S||g.distanceToSquared(n.object.position)>l||8*(1-_.dot(n.object.quaternion))>l?(n.dispatchEvent(r),g.copy(n.object.position),_.copy(n.object.quaternion),S=!1,!0):!1}})(),this.connect=e=>{n.domElement=e,n.domElement.style.touchAction=`none`,n.domElement.addEventListener(`contextmenu`,Oe),n.domElement.addEventListener(`pointerdown`,Ce),n.domElement.addEventListener(`pointercancel`,J),n.domElement.addEventListener(`wheel`,Te)},this.dispose=()=>{var e,t,r,i,a,o;n.domElement&&(n.domElement.style.touchAction=`auto`),(e=n.domElement)==null||e.removeEventListener(`contextmenu`,Oe),(t=n.domElement)==null||t.removeEventListener(`pointerdown`,Ce),(r=n.domElement)==null||r.removeEventListener(`pointercancel`,J),(i=n.domElement)==null||i.removeEventListener(`wheel`,Te),(a=n.domElement)==null||a.ownerDocument.removeEventListener(`pointermove`,q),(o=n.domElement)==null||o.ownerDocument.removeEventListener(`pointerup`,J),n._domElementKeyEvents!==null&&n._domElementKeyEvents.removeEventListener(`keydown`,X)};let n=this,r={type:`change`},i={type:`start`},a={type:`end`},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c=s.NONE,l=1e-6,d=new x,p=new x,m=1,h=new D,g=new C,_=new C,v=new C,S=new C,w=new C,T=new C,E=new C,O=new C,k=new C,A=new D,j=new C,M=!1,N=[],P={};function ee(){return 2*Math.PI/60/60*n.autoRotateSpeed}function F(){return .95**n.zoomSpeed}function I(e){n.reverseOrbit||n.reverseHorizontalOrbit?p.theta+=e:p.theta-=e}function te(e){n.reverseOrbit||n.reverseVerticalOrbit?p.phi+=e:p.phi-=e}let ne=(()=>{let e=new D;return function(t,n){e.setFromMatrixColumn(n,0),e.multiplyScalar(-t),h.add(e)}})(),re=(()=>{let e=new D;return function(t,r){n.screenSpacePanning===!0?e.setFromMatrixColumn(r,1):(e.setFromMatrixColumn(r,0),e.crossVectors(n.object.up,e)),e.multiplyScalar(t),h.add(e)}})(),ie=(()=>{let e=new D;return function(t,r){let i=n.domElement;if(i&&n.object instanceof b&&n.object.isPerspectiveCamera){let a=n.object.position;e.copy(a).sub(n.target);let o=e.length();o*=Math.tan(n.object.fov/2*Math.PI/180),ne(2*t*o/i.clientHeight,n.object.matrix),re(2*r*o/i.clientHeight,n.object.matrix)}else i&&n.object instanceof o&&n.object.isOrthographicCamera?(ne(t*(n.object.right-n.object.left)/n.object.zoom/i.clientWidth,n.object.matrix),re(r*(n.object.top-n.object.bottom)/n.object.zoom/i.clientHeight,n.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),n.enablePan=!1)}})();function ae(e){n.object instanceof b&&n.object.isPerspectiveCamera||n.object instanceof o&&n.object.isOrthographicCamera?m=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),n.enableZoom=!1)}function oe(e){ae(m/e)}function L(e){ae(m*e)}function se(e){if(!n.zoomToCursor||!n.domElement)return;M=!0;let t=n.domElement.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top,a=t.width,o=t.height;j.x=r/a*2-1,j.y=-(i/o)*2+1,A.set(j.x,j.y,1).unproject(n.object).sub(n.object.position).normalize()}function ce(e){return Math.max(n.minDistance,Math.min(n.maxDistance,e))}function le(e){g.set(e.clientX,e.clientY)}function R(e){se(e),E.set(e.clientX,e.clientY)}function ue(e){S.set(e.clientX,e.clientY)}function z(e){_.set(e.clientX,e.clientY),v.subVectors(_,g).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(I(2*Math.PI*v.x/t.clientHeight),te(2*Math.PI*v.y/t.clientHeight)),g.copy(_),n.update()}function B(e){O.set(e.clientX,e.clientY),k.subVectors(O,E),k.y>0?oe(F()):k.y<0&&L(F()),E.copy(O),n.update()}function de(e){w.set(e.clientX,e.clientY),T.subVectors(w,S).multiplyScalar(n.panSpeed),ie(T.x,T.y),S.copy(w),n.update()}function V(e){se(e),e.deltaY<0?L(F()):e.deltaY>0&&oe(F()),n.update()}function H(e){let t=!1;switch(e.code){case n.keys.UP:ie(0,n.keyPanSpeed),t=!0;break;case n.keys.BOTTOM:ie(0,-n.keyPanSpeed),t=!0;break;case n.keys.LEFT:ie(n.keyPanSpeed,0),t=!0;break;case n.keys.RIGHT:ie(-n.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),n.update())}function U(){if(N.length==1)g.set(N[0].pageX,N[0].pageY);else{let e=.5*(N[0].pageX+N[1].pageX),t=.5*(N[0].pageY+N[1].pageY);g.set(e,t)}}function W(){if(N.length==1)S.set(N[0].pageX,N[0].pageY);else{let e=.5*(N[0].pageX+N[1].pageX),t=.5*(N[0].pageY+N[1].pageY);S.set(e,t)}}function he(){let e=N[0].pageX-N[1].pageX,t=N[0].pageY-N[1].pageY,n=Math.sqrt(e*e+t*t);E.set(0,n)}function ge(){n.enableZoom&&he(),n.enablePan&&W()}function _e(){n.enableZoom&&he(),n.enableRotate&&U()}function ve(e){if(N.length==1)_.set(e.pageX,e.pageY);else{let t=ke(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);_.set(n,r)}v.subVectors(_,g).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(I(2*Math.PI*v.x/t.clientHeight),te(2*Math.PI*v.y/t.clientHeight)),g.copy(_)}function ye(e){if(N.length==1)w.set(e.pageX,e.pageY);else{let t=ke(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);w.set(n,r)}T.subVectors(w,S).multiplyScalar(n.panSpeed),ie(T.x,T.y),S.copy(w)}function be(e){let t=ke(e),r=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(r*r+i*i);O.set(0,a),k.set(0,(O.y/E.y)**+n.zoomSpeed),oe(k.y),E.copy(O)}function xe(e){n.enableZoom&&be(e),n.enablePan&&ye(e)}function Se(e){n.enableZoom&&be(e),n.enableRotate&&ve(e)}function Ce(e){var t,r;n.enabled!==!1&&(N.length===0&&((t=n.domElement)==null||t.ownerDocument.addEventListener(`pointermove`,q),(r=n.domElement)==null||r.ownerDocument.addEventListener(`pointerup`,J)),Z(e),e.pointerType===`touch`?Ee(e):Y(e))}function q(e){n.enabled!==!1&&(e.pointerType===`touch`?De(e):we(e))}function J(e){var t,r,i;Q(e),N.length===0&&((t=n.domElement)==null||t.releasePointerCapture(e.pointerId),(r=n.domElement)==null||r.ownerDocument.removeEventListener(`pointermove`,q),(i=n.domElement)==null||i.ownerDocument.removeEventListener(`pointerup`,J)),n.dispatchEvent(a),c=s.NONE}function Y(e){let t;switch(e.button){case 0:t=n.mouseButtons.LEFT;break;case 1:t=n.mouseButtons.MIDDLE;break;case 2:t=n.mouseButtons.RIGHT;break;default:t=-1}switch(t){case u.DOLLY:if(n.enableZoom===!1)return;R(e),c=s.DOLLY;break;case u.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enablePan===!1)return;ue(e),c=s.PAN}else{if(n.enableRotate===!1)return;le(e),c=s.ROTATE}break;case u.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enableRotate===!1)return;le(e),c=s.ROTATE}else{if(n.enablePan===!1)return;ue(e),c=s.PAN}break;default:c=s.NONE}c!==s.NONE&&n.dispatchEvent(i)}function we(e){if(n.enabled!==!1)switch(c){case s.ROTATE:if(n.enableRotate===!1)return;z(e);break;case s.DOLLY:if(n.enableZoom===!1)return;B(e);break;case s.PAN:if(n.enablePan===!1)return;de(e)}}function Te(e){n.enabled===!1||n.enableZoom===!1||c!==s.NONE&&c!==s.ROTATE||(e.preventDefault(),n.dispatchEvent(i),V(e),n.dispatchEvent(a))}function X(e){n.enabled!==!1&&n.enablePan!==!1&&H(e)}function Ee(e){switch($(e),N.length){case 1:switch(n.touches.ONE){case y.ROTATE:if(n.enableRotate===!1)return;U(),c=s.TOUCH_ROTATE;break;case y.PAN:if(n.enablePan===!1)return;W(),c=s.TOUCH_PAN;break;default:c=s.NONE}break;case 2:switch(n.touches.TWO){case y.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ge(),c=s.TOUCH_DOLLY_PAN;break;case y.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;_e(),c=s.TOUCH_DOLLY_ROTATE;break;default:c=s.NONE}break;default:c=s.NONE}c!==s.NONE&&n.dispatchEvent(i)}function De(e){switch($(e),c){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ve(e),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ye(e),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;xe(e),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Se(e),n.update();break;default:c=s.NONE}}function Oe(e){n.enabled!==!1&&e.preventDefault()}function Z(e){N.push(e)}function Q(e){delete P[e.pointerId];for(let t=0;t<N.length;t++)if(N[t].pointerId==e.pointerId){N.splice(t,1);return}}function $(e){let t=P[e.pointerId];t===void 0&&(t=new C,P[e.pointerId]=t),t.set(e.pageX,e.pageY)}function ke(e){let t=e.pointerId===N[0].pointerId?N[1]:N[0];return P[t.pointerId]}this.dollyIn=(e=F())=>{L(e),n.update()},this.dollyOut=(e=F())=>{oe(e),n.update()},this.getScale=()=>m,this.setScale=e=>{ae(e),n.update()},this.getZoomScale=()=>F(),t!==void 0&&this.connect(t),this.update()}},ge=new s,_e=new D,ve=class extends p{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new l([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new l([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new w(t,6,1);return this.setAttribute(`instanceStart`,new T(n,3,0)),this.setAttribute(`instanceEnd`,new T(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new w(n,t*2,1);return this.setAttribute(`instanceColorStart`,new T(r,t,0)),this.setAttribute(`instanceColorEnd`,new T(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new S(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new s);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ge.setFromBufferAttribute(t),this.boundingBox.union(ge))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new h),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)_e.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(_e)),_e.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(_e));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},ye=class extends ve{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},be=class extends O{constructor(e){super({type:`LineMaterial`,uniforms:E.clone(E.merge([A.common,A.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new C(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${ue>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},xe=new g,Se=new D,Ce=new D,q=new g,J=new g,Y=new g,we=new D,Te=new _,X=new v,Ee=new D,De=new s,Oe=new h,Z=new g,Q,$;function ke(e,t,n){return Z.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Z.multiplyScalar(1/Z.w),Z.x=$/n.width,Z.y=$/n.height,Z.applyMatrix4(e.projectionMatrixInverse),Z.multiplyScalar(1/Z.w),Math.abs(Math.max(Z.x,Z.y))}function Ae(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){X.start.fromBufferAttribute(i,r),X.end.fromBufferAttribute(a,r),X.applyMatrix4(n);let o=new D,s=new D;Q.distanceSqToSegment(X.start,X.end,s,o),s.distanceTo(o)<$*.5&&t.push({point:s,pointOnLine:o,distance:Q.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[z]:null})}}function je(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;Q.at(1,Y),Y.w=1,Y.applyMatrix4(t.matrixWorldInverse),Y.applyMatrix4(r),Y.multiplyScalar(1/Y.w),Y.x*=i.x/2,Y.y*=i.y/2,Y.z=0,we.copy(Y),Te.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(q.fromBufferAttribute(s,t),J.fromBufferAttribute(c,t),q.w=1,J.w=1,q.applyMatrix4(Te),J.applyMatrix4(Te),q.z>u&&J.z>u)continue;if(q.z>u){let e=q.z-J.z,t=(q.z-u)/e;q.lerp(J,t)}else if(J.z>u){let e=J.z-q.z,t=(J.z-u)/e;J.lerp(q,t)}q.applyMatrix4(r),J.applyMatrix4(r),q.multiplyScalar(1/q.w),J.multiplyScalar(1/J.w),q.x*=i.x/2,q.y*=i.y/2,J.x*=i.x/2,J.y*=i.y/2,X.start.copy(q),X.start.z=0,X.end.copy(J),X.end.z=0;let o=X.closestPointToPointParameter(we,!0);X.at(o,Ee);let l=k.lerp(q.z,J.z,o),d=l>=-1&&l<=1,f=we.distanceTo(Ee)<$*.5;if(d&&f){X.start.fromBufferAttribute(s,t),X.end.fromBufferAttribute(c,t),X.start.applyMatrix4(a),X.end.applyMatrix4(a);let r=new D,i=new D;Q.distanceSqToSegment(X.start,X.end,i,r),n.push({point:i,pointOnLine:r,distance:Q.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[z]:null})}}}var Me=class extends m{constructor(e=new ve,t=new be({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Se.fromBufferAttribute(t,e),Ce.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Se.distanceTo(Ce);let i=new w(r,2,1);return e.setAttribute(`instanceDistanceStart`,new T(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new T(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;Q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;$=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),Oe.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?$*.5:ke(r,Math.max(r.near,Oe.distanceToPoint(Q.origin)),s.resolution),Oe.radius+=c,Q.intersectsSphere(Oe)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),De.copy(o.boundingBox).applyMatrix4(a);let l;l=n?$*.5:ke(r,Math.max(r.near,De.distanceToPoint(Q.origin)),s.resolution),De.expandByScalar(l),Q.intersectsBox(De)!==!1&&(n?Ae(this,t):je(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(xe),this.material.uniforms.resolution.value.set(xe.z,xe.w))}},Ne=class extends Me{constructor(e=new ye,t=new be({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type=`Line2`}},Pe=M.forwardRef(function({points:e,color:t=16777215,vertexColors:r,linewidth:i,lineWidth:a,segments:o,dashed:s,...c},l){var u;let f=n(e=>e.size),p=M.useMemo(()=>o?new Me:new Ne,[o]),[m]=M.useState(()=>new be),h=(r==null||(u=r[0])==null?void 0:u.length)===4?4:3,_=M.useMemo(()=>{let n=o?new ve:new ye,i=e.map(e=>{let t=Array.isArray(e);return e instanceof D||e instanceof g?[e.x,e.y,e.z]:e instanceof C?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(n.setPositions(i.flat()),r){t=16777215;let e=r.map(e=>e instanceof d?e.toArray():e);n.setColors(e.flat(),h)}return n},[e,o,r,h]);return M.useLayoutEffect(()=>{p.computeLineDistances()},[e,p]),M.useLayoutEffect(()=>{s?m.defines.USE_DASH=``:delete m.defines.USE_DASH,m.needsUpdate=!0},[s,m]),M.useEffect(()=>()=>{_.dispose(),m.dispose()},[_]),M.createElement(`primitive`,j({object:p,ref:l},c),M.createElement(`primitive`,{object:_,attach:`geometry`}),M.createElement(`primitive`,j({object:m,attach:`material`,color:t,vertexColors:!!r,resolution:[f.width,f.height],linewidth:i??a??1,dashed:s,transparent:h===4},c)))}),Fe=M.forwardRef(({makeDefault:e,camera:t,regress:i,domElement:a,enableDamping:o=!0,keyEvents:s=!1,onChange:c,onStart:l,onEnd:u,...d},f)=>{let p=n(e=>e.invalidate),m=n(e=>e.camera),h=n(e=>e.gl),g=n(e=>e.events),_=n(e=>e.setEvents),v=n(e=>e.set),y=n(e=>e.get),b=n(e=>e.performance),x=t||m,S=a||g.connected||h.domElement,C=M.useMemo(()=>new he(x),[x]);return r(()=>{C.enabled&&C.update()},-1),M.useEffect(()=>(s&&C.connect(s===!0?S:s),C.connect(S),()=>void C.dispose()),[s,S,i,C,p]),M.useEffect(()=>{let e=e=>{p(),i&&b.regress(),c&&c(e)},t=e=>{l&&l(e)},n=e=>{u&&u(e)};return C.addEventListener(`change`,e),C.addEventListener(`start`,t),C.addEventListener(`end`,n),()=>{C.removeEventListener(`start`,t),C.removeEventListener(`end`,n),C.removeEventListener(`change`,e)}},[c,l,u,C,p,_]),M.useEffect(()=>{if(e){let e=y().controls;return v({controls:C}),()=>v({controls:e})}},[e,C]),M.createElement(`primitive`,j({ref:f,object:C,enableDamping:o},d))}),Ie=(0,M.createContext)(null);function Le({iterations:e=10,ms:t=250,threshold:n=.75,step:i=.1,factor:a=.5,flipflops:o=1/0,bounds:s=e=>e>100?[60,100]:[40,60],onIncline:c,onDecline:l,onChange:u,onFallback:d,children:f}){let[p,m]=(0,M.useState)(()=>({fps:0,index:0,factor:a,flipped:0,refreshrate:0,fallback:!1,frames:[],averages:[],subscriptions:new Map,subscribe:e=>{let t=Symbol();return p.subscriptions.set(t,e.current),()=>void p.subscriptions.delete(t)}})),h=0;return r(()=>{let{frames:r,averages:a}=p;if(!p.fallback&&a.length<e){r.push(performance.now());let f=r[r.length-1]-r[0];if(f>=t){if(p.fps=Math.round(r.length/f*1e3*1)/1,p.refreshrate=Math.max(p.refreshrate,p.fps),a[p.index++%e]=p.fps,a.length===e){let[t,r]=s(p.refreshrate),f=a.filter(e=>e>=r),m=a.filter(e=>e<t);f.length>e*n&&(p.factor=Math.min(1,p.factor+i),p.flipped++,c&&c(p),p.subscriptions.forEach(e=>e.onIncline&&e.onIncline(p))),m.length>e*n&&(p.factor=Math.max(0,p.factor-i),p.flipped++,l&&l(p),p.subscriptions.forEach(e=>e.onDecline&&e.onDecline(p))),h!==p.factor&&(h=p.factor,u&&u(p),p.subscriptions.forEach(e=>e.onChange&&e.onChange(p))),p.flipped>o&&!p.fallback&&(p.fallback=!0,d&&d(p),p.subscriptions.forEach(e=>e.onFallback&&e.onFallback(p))),p.averages=[]}p.frames=[]}}}),M.createElement(Ie.Provider,{value:p},f)}export{R as i,Fe as n,Pe as r,Le as t};