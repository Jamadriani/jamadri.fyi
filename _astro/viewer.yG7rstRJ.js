import{$ as e,A,C,D as t,E as i,F as a,G as o,J as s,K,L,M,O,Q,R,S,T as n,W,X,Z as r,a as y,b,c,d,et as h,g,i as T,j,m,n as ee,o as te,p as ne,r as re,s as D,t as ie,v as ae,x}from"./lean.CnlYz42E.js";var oe=class extends W{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new c;e.deleteAttribute(`uv`);let t=new j({side:1}),n=new j,r=new R(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new O(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new S(e,n,6),o=new M;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new O(e,v(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let K=new O(e,v(50));K.position.set(-16.109,18.021,-8.207),K.scale.set(.1,2.425,2.751),this.add(K);let L=new O(e,v(17));L.position.set(14.904,12.198,-1.832),L.scale.set(.15,4.265,6.331),this.add(L);let Q=new O(e,v(43));Q.position.set(-.462,8.89,14.52),Q.scale.set(4.38,5.441,.088),this.add(Q);let C=new O(e,v(20));C.position.set(3.235,11.486,-12.541),C.scale.set(2.5,2,.1),this.add(C);let W=new O(e,v(100));W.position.set(0,20,0),W.scale.set(1,.1,1),this.add(W)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function v(e){return new A({color:0,emissive:0xffffff,emissiveIntensity:e})}var E=new D,u=new Q,N=class extends b{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new g([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new g([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new x(t,6,1);this.setAttribute(`instanceStart`,new C(e,3,0)),this.setAttribute(`instanceEnd`,new C(e,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===t.length/6)n.data.array=t,n.data.needsUpdate=!0;else{let e=new x(t,6,1);this.setAttribute(`instanceColorStart`,new C(e,3,0)),this.setAttribute(`instanceColorEnd`,new C(e,3,3))}return this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new h(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new D);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),E.setFromBufferAttribute(t),this.boundingBox.union(E))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new s),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)u.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(u)),u.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(u));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}};y.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new r},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},T.line={uniforms:X.merge([y.common,y.fog,y.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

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

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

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

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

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

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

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
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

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

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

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

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var P=class extends o{constructor(e){super({type:`LineMaterial`,uniforms:X.clone(T.line.uniforms),vertexShader:T.line.vertexShader,fragmentShader:T.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE=``:delete this.defines.USE_ALPHA_TO_COVERAGE)}},F=new e,I=new Q,l=new Q,p=new e,z=new e,B=new e,V=new Q,H=new t,U=new n,w=new Q,G=new D,k=new s,q=new e,J,Y;function _(e,t,n){return q.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),q.multiplyScalar(1/q.w),q.x=Y/n.width,q.y=Y/n.height,q.applyMatrix4(e.projectionMatrixInverse),q.multiplyScalar(1/q.w),Math.abs(Math.max(q.x,q.y))}var se=class extends O{constructor(e=new N,t=new P({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)I.fromBufferAttribute(t,e),l.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+I.distanceTo(l);let i=e.attributes.instanceDistanceStart;if(i!==void 0&&i.count===t.count)i.data.array=r,i.data.needsUpdate=!0;else{let t=new x(r,2,1);e.setAttribute(`instanceDistanceStart`,new C(t,1,0)),e.setAttribute(`instanceDistanceEnd`,new C(t,1,1))}return this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;if(r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let a=e.params.Line2===void 0?0:e.params.Line2.threshold||0;J=e.ray;let o=this.matrixWorld,s=this.geometry,K=this.material,L,M;Y=K.linewidth+a,s.boundingSphere===null&&s.computeBoundingSphere(),k.copy(s.boundingSphere).applyMatrix4(o),L=n?Y*.5:_(r,Math.max(r.near,k.distanceToPoint(J.origin)),K.resolution),k.radius+=L,J.intersectsSphere(k)!==!1&&(s.boundingBox===null&&s.computeBoundingBox(),G.copy(s.boundingBox).applyMatrix4(o),M=n?Y*.5:_(r,Math.max(r.near,G.distanceToPoint(J.origin)),K.resolution),G.expandByScalar(M),J.intersectsBox(G)!==!1&&(n?function(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){U.start.fromBufferAttribute(i,r),U.end.fromBufferAttribute(a,r),U.applyMatrix4(n);let o=new Q,s=new Q;J.distanceSqToSegment(U.start,U.end,s,o),s.distanceTo(o)<Y*.5&&t.push({point:s,pointOnLine:o,distance:J.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}(this,t):function(e,t,n){let r=t.projectionMatrix,a=e.material.resolution,o=e.matrixWorld,s=e.geometry,K=s.attributes.instanceStart,L=s.attributes.instanceEnd,M=Math.min(s.instanceCount,K.count),O=-t.near;J.at(1,B),B.w=1,B.applyMatrix4(t.matrixWorldInverse),B.applyMatrix4(r),B.multiplyScalar(1/B.w),B.x*=a.x/2,B.y*=a.y/2,B.z=0,V.copy(B),H.multiplyMatrices(t.matrixWorldInverse,o);for(let t=0,s=M;t<s;t++){if(p.fromBufferAttribute(K,t),z.fromBufferAttribute(L,t),p.w=1,z.w=1,p.applyMatrix4(H),z.applyMatrix4(H),p.z>O&&z.z>O)continue;if(p.z>O){let e=p.z-z.z,t=(p.z-O)/e;p.lerp(z,t)}else if(z.z>O){let e=z.z-p.z,t=(z.z-O)/e;z.lerp(p,t)}p.applyMatrix4(r),z.applyMatrix4(r),p.multiplyScalar(1/p.w),z.multiplyScalar(1/z.w),p.x*=a.x/2,p.y*=a.y/2,z.x*=a.x/2,z.y*=a.y/2,U.start.copy(p),U.start.z=0,U.end.copy(z),U.end.z=0;let s=U.closestPointToPointParameter(V,!0);U.at(s,w);let M=i.lerp(p.z,z.z,s),R=M>=-1&&M<=1,S=V.distanceTo(w)<Y*.5;if(R&&S){U.start.fromBufferAttribute(K,t),U.end.fromBufferAttribute(L,t),U.start.applyMatrix4(o),U.end.applyMatrix4(o);let r=new Q,i=new Q;J.distanceSqToSegment(U.start,U.end,i,r),n.push({point:i,pointOnLine:r,distance:J.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}(this,r,t)))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(F),this.material.uniforms.resolution.value.set(F.z,F.w))}},Z=[`boiler`,`safety_valve`,`collar`,`upper_chamber`,`spout`,`handle`,`hinge`,`lid`,`knob`],ce=[`lid`,`knob`],le=[`boiler`,`upper_chamber`,`lid`],ue=new d(`#98a2a8`),{clamp:de,smoothstep:et}=i,f=(e,t,n)=>de((e-t)/(n-t),0,1);function tt(e,t,n){let r=new m(e,n).attributes.position,i=[];for(let e=0;e<r.count;e+=2){let t=[r.getX(e),r.getY(e),r.getZ(e),r.getX(e+1),r.getY(e+1),r.getZ(e+1)];i.push({line:t,at:t[1]+t[4]+Math.atan2(t[0],t[2])*.004})}i.sort((e,t)=>e.at-t.at);let a=new se(new N().setPositions(i.flatMap(e=>e.line)),t);return a.userData.count=i.length,a.frustumCulled=!1,a}var $=[0,.24,.68,1];function nt(e){let t=e.querySelector(`canvas`),n;try{n=new te({canvas:t,antialias:!0,alpha:!0})}catch{e.closest(`.build`)?.classList.add(`still`);return}n.toneMapping=7,n.shadowMap.enabled=!0,n.shadowMap.type=1;let r=new W;r.environment=new re(n).fromScene(new oe,.04).texture,r.environmentIntensity=1.15;let o=new ne(`#fff`,2.4);o.position.set(-2.5,4.5,3),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),o.shadow.radius=6,o.shadow.normalBias=.01,Object.assign(o.shadow.camera,{left:-2,right:2,top:2,bottom:-2,far:12});let s=new O(new L(12,12),new K({opacity:.2}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,r.add(o,s);let M=new a(24,1,.1,30),R=new ae;r.add(R);let S=-1.15,C=0,X=0,A=null,y=0,b=6,c=!0,d=()=>{!X&&c&&(y=performance.now(),X=requestAnimationFrame(N))},h=e.closest(`.build`),g=h?.querySelector(`.pin`),T=h?[...h.querySelectorAll(`.steps li`)]:[],j=h?.querySelector(`.walk b`),m=matchMedia(`(prefers-reduced-motion: reduce)`),x=null,v=null,E=1,u=ie(d);function N(e){X=0;let t=i.clamp((e-y)/1e3,0,.05),a=u.ease(t);x&&function(e){let[t,n]=function(){let e=h.getBoundingClientRect().top,t=h.offsetHeight-g.offsetHeight;return t<10?[1,1]:[(innerHeight-e)/(innerHeight-64),(64-e)/t].map(e=>i.clamp(e,0,1))}(),r=v===null?1:1-Math.exp(-e*7);v=v===null?t:v+(t-v)*r,E+=(n-E)*r;let a=Math.abs(t-v)+Math.abs(n-E)>4e-4;a||(v=t,E=n),x(v,E,m.matches);let o=E<$[1]?0:E<$[2]?1:2;T.forEach((e,t)=>e.toggleAttribute(`data-now`,t===o));let s=(o+(E-$[o])/($[o+1]-$[o]))/3;return j.style.transform=`translateX(${(s*100).toFixed(2)}%)`,a}(t)&&(a=!0),!A&&Math.abs(C)>5e-4&&(S+=C,C*=.94,a=!0),R.rotation.y=S-(x&&!m.matches?(1-E)*2.6:0);let o=u.x*.16;M.position.set(Math.sin(o)*b,1+b*(.26+u.y*.05),Math.cos(o)*b),M.lookAt(0,x?1.08:.98,0),n.render(r,M),a&&c&&(y=e,X=requestAnimationFrame(N))}function F(){let{width:e,height:r}=t.getBoundingClientRect();e&&r&&(n.setPixelRatio(Math.min(devicePixelRatio,2)),n.setSize(e,r,!1),M.aspect=e/r,b=(h?6.9:6.1)*Math.max(1,.86/M.aspect),M.updateProjectionMatrix(),d())}new ee().load(e.dataset.model,({scene:n})=>{let r=new D().setFromObject(n),i=r.getSize(new Q),a=r.getCenter(new Q),o=2/i.y;n.scale.multiplyScalar(o),n.position.set(-a.x*o,-r.min.y*o,-a.z*o),n.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0)}),R.add(n),h&&(x=function(e,t){let n={value:3},r=new P({color:`#10181d`,linewidth:1,transparent:!0}),i=new P({color:`#ffd60a`,linewidth:3,transparent:!0}),a=[];e.traverse(e=>{e.isMesh&&a.push(e)});let o=a.map(e=>{e.geometry.computeBoundingBox(),e.material=e.material.clone(),e.material.onBeforeCompile=e=>{e.uniforms.paint=n,e.uniforms.grey={value:ue},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vHigh;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vHigh = (modelMatrix * vec4(transformed, 1.0)).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHigh;
uniform float paint;
uniform vec3 grey;`).replace(`#include <color_fragment>`,`#include <color_fragment>
float painted = 1.0 - smoothstep(paint - 0.03, paint, vHigh);
diffuseColor.rgb = mix(grey, diffuseColor.rgb, painted);`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor *= painted;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(0.95, roughnessFactor, painted);`)};let t=le.includes(e.name)?12:32,a=tt(e.geometry,r,t);a.position.copy(e.position),e.parent.add(a);let o=ce.includes(e.name),s=o?tt(e.geometry,i,t):null;return s&&e.add(s),{mesh:e,lines:a,picked:o,rest:e.position.clone(),centre:e.geometry.boundingBox.getCenter(new Q),i:Math.max(0,Z.indexOf(e.name))/Z.length}});return function(e,a,s){let K=e*.5+f(a,0,.2)*.5,L=f(a,.24,.5);n.value=-.1+f(a,.52,.66)*3.2,r.opacity=1-f(a,.52,.64);let M=et(a,.7,.78)*(1-et(a,.92,.99));i.opacity=M;for(let{mesh:e,lines:n,picked:i,rest:a,centre:O,i:Q}of o){n.geometry.instanceCount=Math.round(n.userData.count*f(K,Q*.5,Q*.5+.5)),n.visible=r.opacity>0&&n.geometry.instanceCount>0;let o=f(L,Q*.6,Q*.6+.4),R=s?Number(o>0):1-(1-o)**3;e.visible=R>.001,e.scale.setScalar(Math.max(R,.001)),e.position.copy(a).addScaledVector(O,1-R),i&&!s&&(e.position.y+=M*.26/t)}}}(n,o),addEventListener(`scroll`,d,{passive:!0})),new ResizeObserver(F).observe(t),new IntersectionObserver(([e])=>{c=e.isIntersecting,d()}).observe(t),F(),e.classList.add(`ready`)}),t.addEventListener(`pointerdown`,e=>{A=e.clientX,C=0,t.setPointerCapture(e.pointerId)}),t.addEventListener(`pointermove`,e=>{A!==null&&(C=(e.clientX-A)*.008,S+=C,A=e.clientX,d())});let I=()=>{A=null,matchMedia(`(prefers-reduced-motion: reduce)`).matches&&(C=0),d()};t.addEventListener(`pointerup`,I),t.addEventListener(`pointercancel`,I),t.addEventListener(`keydown`,e=>{let t={ArrowLeft:-.2,ArrowRight:.2}[e.key];t&&(e.preventDefault(),S+=t,d())})}export{nt as startViewer};