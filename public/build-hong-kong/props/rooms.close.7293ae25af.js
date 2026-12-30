window.HK_PROPS.rooms=function({hk:C,seed:S=1}){const c=window.THREE;Number.isFinite(S)||(S=Math.floor(window.HK_PROPS.lib.rng(String(S)+":rooms")()*97)+1);const V={home:{hang:[.3,.16,.2,.16],slats:.25,cell:[3.2,3],depth:3.6,lit:.12,lamp:[1,.82,.58],power:.3,mirror:.16,fill:.8,shelves:0,panels:0,wall:[.74,.71,.64],floor:[.36,.27,.19],cloth:[[.8,.77,.7],[.62,.6,.57],[.55,.44,.34],[.45,.53,.58]],glass:[.88,.94,.92]},hotel:{hang:[.42,.34,0,.14],slats:0,cell:[3.6,3.1],depth:5,lit:.16,lamp:[1,.83,.6],power:.34,mirror:.2,fill:.6,shelves:0,panels:0,wall:[.7,.66,.58],floor:[.34,.29,.24],cloth:[[.82,.8,.74],[.8,.78,.73],[.6,.53,.43],[.66,.6,.51]],glass:[.86,.92,.92]},office:{hang:[0,0,.42,0],slats:.7,cell:[3,3.6],depth:8,lit:.62,lamp:[.95,1,.97],power:.3,mirror:.3,fill:.7,shelves:0,panels:1,wall:[.7,.71,.7],floor:[.3,.32,.34],cloth:[[.8,.8,.77],[.72,.73,.72],[.62,.63,.62],[.76,.74,.68]],glass:[.78,.88,.88]},shop:{hang:[0,0,0,0],slats:0,cell:[4.5,3.6],depth:6,lit:.95,lamp:[1,.95,.85],power:.55,mirror:.12,fill:.5,shelves:1,panels:1,wall:[.8,.78,.73],floor:[.52,.49,.44],cloth:[[.8,.8,.8],[.8,.8,.8],[.8,.8,.8],[.8,.8,.8]],glass:[.92,.96,.95]},hall:{hang:[0,0,0,0],slats:0,cell:[6,6],depth:9,lit:.5,lamp:[1,.74,.45],power:.12,mirror:.08,fill:.35,shelves:0,panels:0,wall:[.42,.34,.27],floor:[.28,.25,.22],cloth:[[.6,.5,.4],[.6,.5,.4],[.6,.5,.4],[.6,.5,.4]],glass:[.86,.9,.88]}},P={value:0},E=new Map,R=C.view??{},N=R.eye??new c.Vector3,L=R.onMap??{value:!1},D=`flat varying vec3 rMid,rAlong,rUpward;flat varying vec2 rHalf;varying vec2 rAt;
`,K=`
    vec4 rc=vec4(roomMid,1.),ru=vec4(roomAlong,0.),rv=vec4(roomUp,0.);
    #ifdef USE_INSTANCING
      rc=instanceMatrix*rc;ru=instanceMatrix*ru;rv=instanceMatrix*rv;
    #endif
    mat4 rm=hkLocal*modelMatrix;
    rMid=(rm*rc).xyz;ru=rm*ru;rv=rm*rv;rHalf=vec2(length(ru.xyz),length(rv.xyz));
    rAlong=ru.xyz/max(rHalf.x,1e-5);rUpward=rv.xyz/max(rHalf.y,1e-5);
    rAt=vec2(dot(hkPos-rMid,rAlong),dot(hkPos-rMid,rUpward));`,I=`${D}
    uniform bool rAtlas;uniform vec3 rEye,rLamp,rWall,rFloor,rGlass,rCloth[4];uniform vec4 rHang,rRoom,rMore;uniform vec2 rCell;uniform float rNight,rDay,rSeed,rCity;uniform sampler2D rSky;
    float rHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float rBox(vec2 p,vec2 c,vec2 h,float s){vec2 d=abs(p-c)-h;return 1.-smoothstep(-s,s,max(d.x,d.y));}`,_=`{
    vec3 rn=inverseTransformDirection(normal,viewMatrix);
    vec3 ri=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(rAtlas?rEye:cameraPosition));
    vec3 light=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));
    vec3 inside=rWall*light*.05,shade=rn;
    float mirror=rRoom.w,far=1.;
    if(min(rHalf.x,rHalf.y)>.04){
      vec3 il=normalize((hkLocal*vec4(ri,0.)).xyz);
      vec3 d=vec3(dot(il,rAlong),dot(il,rUpward),max(.04,abs(dot(il,cross(rAlong,rUpward)))));
      d.xy=mix(d.xy,vec2(1e-3),step(abs(d.xy),vec2(1e-3)));
      vec2 whole=2.*rHalf,many=max(vec2(1.),floor(whole/rCell+.5)),cell=whole/many;
      vec2 at=(rAt+rHalf)/cell,id=clamp(floor(at),vec2(0.),many-1.),q=(at-id-.5)*cell,h=.5*cell;
      vec2 key=floor(vec2(dot(rMid,vec3(3.1,0.,1.7)),rMid.y*4.+dot(rMid,vec3(-1.3,0.,2.9)))+.5)+id*vec2(37.,59.)+rSeed*7.;
      vec4 a=vec4(rHash(key),rHash(key+11.3),rHash(key+27.1),rHash(key+41.7)),b=vec4(rHash(key+53.9),rHash(key+67.3),rHash(key+79.1),rHash(key+97.7));
      vec2 px=fwidth(rAt);float s=max(max(px.x,px.y),.0015);
      far=smoothstep(.3,1.2,s/min(h.x,h.y));
      float fine=1.-smoothstep(.012,.05,s);
      // The room: a little wider than its window, a storey high, with the parapet below the sill.
      float side=h.x+.3+.9*b.x,top=h.y+.28,low=h.y+max(.05,2.75-cell.y-.28),deep=rRoom.x*(.75+.5*b.y);
      vec3 to=vec3((sign(d.x)*side-q.x)/d.x,((d.y>0.?top:-low)-q.y)/d.y,deep/d.z);
      float t=min(min(to.x,to.y),to.z);vec3 hit=vec3(q,0.)+d*t;
      vec3 tone=rWall*mix(vec3(.82,.88,.95),vec3(1.1,1.,.9),b.z)*(.72+.4*b.w);
      float up=hit.y+low,lamp=step(a.w,rRoom.y+rNight*.32*(1.-rRoom.y)),ceiling=0.;
      vec3 skin=tone;
      if(t==to.y){
        skin=d.y>0.?vec3(.82):rFloor*(.7+.6*b.x);
        if(d.y>0.){vec2 g=vec2(fract(hit.x/1.5+b.x)-.5,fract(hit.z/2.4+b.y)-.5)*vec2(1.5,2.4);
          ceiling=mix(rBox(vec2(hit.x,hit.z-deep*.45),vec2(0.),vec2(.24),s*2.),rBox(g,vec2(0.),vec2(.15,.6),s*3.),rMore.z);}
      }else{
        float x=t==to.z?hit.x:hit.z;
        float door=rBox(vec2(x,up),vec2((b.z-.5)*side,1.),vec2(.43,1.05),s*2.);
        float shelf=rBox(vec2(x,up),vec2((a.x-.5)*1.6*side,.5+.5*a.y),vec2(.45+.5*a.z,.5+.5*a.y),s*2.);
        float frame=rBox(vec2(x,up),vec2((a.z-.5)*side,1.65),vec2(.2+.25*b.w,.16+.2*b.x),s*2.);
        skin=mix(skin,tone*.55,door*step(.5,b.w)*step(t,to.z+1e-3)*(t==to.z?1.:0.));
        skin=mix(skin,vec3(.33,.25,.18)*(.6+.9*b.y),shelf*rMore.x);
        skin=mix(skin,vec3(.25)+.5*vec3(a.xy,b.x)*vec3(.9,.7,.6),frame*rMore.x*step(.4,a.w));
        vec2 rack=vec2(x/(.09+.12*rHash(vec2(floor(up/.42),key.x))),up/.42),good=floor(rack);
        float r=rHash(good+key),stock=step(fract(rack.y),.45+.45*r)*step(.12,fract(rack.y))*step(up,2.3);
        vec3 goods=mix(vec3(.75,.72,.66),.15+.75*vec3(r,rHash(good+3.1+key),rHash(good+7.7+key)),.38)*(.7+.4*r);
        skin=mix(skin,mix(vec3(.42,.36,.3),mix(goods*.4,goods,stock),fine*.8+.1),rMore.y*step(up,2.35));
      }
      // Furniture half way in, as a dark skyline of tables, chairs and shelves.
      float mid=min(deep*.6,1.1+1.4*a.x),reach=mid/d.z;vec2 m=q+d.xy*reach;
      float slot=floor(m.x/.5+a.y*9.),high=.38+.75*rHash(vec2(slot,key.y))*step(.45,rHash(vec2(key.x,slot)));
      float piece=(1.-smoothstep(-s,s,m.y+low-high))*step(reach,t)*step(abs(m.x),side-.1)*step(rHash(vec2(slot+3.,key.x)),rMore.x);
      float z=mix(hit.z,mid,piece);
      skin=mix(skin,mix(vec3(.30,.23,.17),vec3(.34,.36,.38),b.y)*(.55+.8*rHash(vec2(slot,key.x))),piece);
      // Daylight from the window falls off inwards; a lamp lights the whole room from its ceiling.
      float soft=.75+.25*smoothstep(0.,.5,min(min(side-abs(hit.x)+.12,top-hit.y+.12),up+.12));
      vec3 glow=rLamp*rRoom.z*(1.+1.6*rNight)*lamp;
      inside=skin*soft*(light*.2*exp(-.42*z)+glow*(.65+.35*smoothstep(0.,2.6,up)))+ceiling*(1.-piece)*(glow*2.6+light*.03);
      // Just behind the glass: curtains, a sheer, a blind.
      vec2 c=q+d.xy/d.z*.09;float pick=a.x*.999,cover=0.,through=0.,fold=1.;
      vec3 cloth=rCloth[int(floor(a.y*3.999))]*(.86+.24*b.z);
      float wave=c.x*(34.+16.*b.y)+2.2*sin(c.x*7.+b.x*6.3);fold=mix(.84,.7+.3*(.5+.5*sin(wave)),fine);
      if(pick<rHang.x){vec2 open=h.x*vec2(.35+.55*b.x,.35+.55*b.y);cover=max(smoothstep(-s,s,-open.x-c.x),smoothstep(-s,s,c.x-open.y));}
      else if(pick<rHang.x+rHang.y){cover=.74;through=.35;cloth=mix(cloth,vec3(.85,.85,.82),.7);fold=mix(1.,fold,.45);}
      else if(pick<rHang.x+rHang.y+rHang.z){float edge=h.y-2.*h.y*(.12+.8*floor(b.x*5.)/5.+.05*b.y);
        cover=smoothstep(-s,s,c.y-edge);float slat=step(b.w,rMore.w);
        fold=mix(1.,mix(1.,.62+.42*smoothstep(.1,.55,fract(c.y/.05)),fine),slat)*(1.-.35*rBox(vec2(0.,c.y-edge-.02),vec2(0.),vec2(1.,.018),s));cloth=mix(cloth,vec3(dot(cloth,vec3(.333))),.5);}
      else if(pick<dot(rHang,vec4(1.))){cover=1.-.9*(1.-smoothstep(0.,.02+s,abs(c.x-(b.x-.5)*h.x*.5)-.03*step(.6,b.y)))*step(.6,b.y);}
      cover*=step(.02,pick+1.);
      inside=mix(inside,cloth*fold*(light*.52+glow*(.45+.5*through)),cover);
      inside*=rGlass;
      // Panes are never quite in one plane, so each mirrors a slightly different piece of sky.
      vec3 tilt=(vec3(b.x,b.y,b.z)-.5)*.02;shade=normalize(rn+tilt);
      vec3 mean=rGlass*(light*.13+glow*.3);inside=mix(inside,mean,far*.7);
    }
    vec3 rr=reflect(ri,shade);
    vec3 sky=mix(vec3(.80,.85,.87),vec3(.36,.52,.70),smoothstep(.0,.75,rr.y));
    sky=mix(vec3(.36,.38,.36),sky,smoothstep(-.10,.05,rr.y+.03*sin(rr.x*17.+rr.z*11.)));
    if(rCity>.5)sky=texture2D(rSky,vec2(.5+atan(rr.z,rr.x)*.159155+dot(hkPos.xz,vec2(-rr.z,rr.x))*.0012,.5+rr.y*.2)).rgb;
    float graze=pow(1.-min(1.,abs(dot(shade,ri))),4.);
    outgoingLight=mix(inside,sky*rDay*(1.-.94*rNight),clamp(mirror+.72*graze,0.,.92))+reflectedLight.directSpecular*.5;
  }`;function B(n,g="home",v={}){if(!V[g])throw new Error(`HK_PROPS.rooms: no kind "${g}". There are: ${Object.keys(V).join(", ")}.`);if(!n.isMeshStandardMaterial)throw new Error("HK_PROPS.rooms: the glass must be a MeshStandardMaterial.");const s={...V[g],...v},h=t=>new c.Vector3(...Array.isArray(t)?t:new c.Color(t).toArray());Object.assign(n,{transparent:!1,opacity:1,metalness:0,roughness:Math.max(.08,Math.min(n.roughness,.25)),depthWrite:!0});const x={rEye:{value:N},rAtlas:L,rNight:P,rDay:C.strength,rSeed:{value:S},rLamp:{value:h(s.lamp)},rWall:{value:h(s.wall)},rFloor:{value:h(s.floor)},rGlass:{value:h(s.glass)},rCloth:{value:s.cloth.map(h)},rHang:{value:new c.Vector4(...s.hang)},rRoom:{value:new c.Vector4(s.depth,s.lit,s.power,s.mirror)},rMore:{value:new c.Vector4(s.fill,s.shelves,s.panels,s.slats)},rCell:{value:new c.Vector2(...s.cell)},rCity:{value:s.city&&window.HK_SKYLINE?1:0},rSky:{value:window.HK_SKYLINE??null}};C.shader(n,"hk-rooms",_,x,"uniform mat4 hkLocal;"+I);const u=n.onBeforeCompile;return n.onBeforeCompile=(t,m)=>{u.call(n,t,m),t.vertexShader="attribute vec3 roomMid,roomAlong,roomUp;"+D+t.vertexShader.replace("#include <project_vertex>",K+`
#include <project_vertex>`)},n.userData.mergeable=!1,E.set(n,s),n}function F(n,g,v){const s=n.attributes.position,h=n.index,x=h?h.count:s.count,u=e=>h?h.getX(e):e,t=[],m=e=>{for(;t[e]!==e;)e=t[e]=t[t[e]];return e},y=[],b=new Map,w=new c.Vector3,z=new c.Vector3,H=new c.Vector3,p=new c.Vector3,r=new c.Vector3;for(let e=0;e+2<x;e+=3){const a=y.length;t.push(a),w.fromBufferAttribute(s,u(e)),z.fromBufferAttribute(s,u(e+1)),H.fromBufferAttribute(s,u(e+2)),p.subVectors(z,w).cross(r.subVectors(H,w));const o=p.length();o>0&&p.divideScalar(o);const l=[p.x,p.y,p.z].map(i=>Math.round(i*50)).join()+"|"+Math.round(p.dot(w)*v.length()*12);y.push({plane:l,n:p.clone(),area:o});for(const i of[w,z,H]){const f=l+"|"+[i.x*v.x,i.y*v.y,i.z*v.z].map(M=>Math.round(M*500)).join();b.has(f)?t[m(a)]=m(b.get(f)):b.set(f,a)}}const d=new Map;for(let e=0;e<y.length;e++){const a=m(e);let o=d.get(a);if(!o){const l=y[e].n,i=Math.hypot(l.x,l.z);o={plane:y[e].plane,n:l,u:i>.3?new c.Vector3(l.z/i,0,-l.x/i):null,lo:[1e9,1e9],hi:[-1e9,-1e9],tris:[]},o.u&&(o.v=new c.Vector3().crossVectors(l,o.u).normalize(),o.k=[r.copy(o.u).multiply(v).length(),r.copy(o.v).multiply(v).length()]),d.set(a,o)}if(o.tris.push(e),o.u)for(let l=0;l<3;l++)w.fromBufferAttribute(s,u(e*3+l)),[o.u,o.v].forEach((i,f)=>{const M=w.dot(i);o.lo[f]=Math.min(o.lo[f],M),o.hi[f]=Math.max(o.hi[f],M)})}const A=[...d.values()],k=new Map;for(const e of A)e.u&&(k.has(e.plane)||k.set(e.plane,[]),k.get(e.plane).push(e));if(g>0)for(const e of k.values())for(const a of[0,1]){const o=1-a;e.sort((l,i)=>l.lo[o]-i.lo[o]||l.lo[a]-i.lo[a]);for(let l=0;l+1<e.length;){const i=e[l],f=e[l+1],M=(f.lo[a]-i.hi[a])*i.k[a];M>-.01&&M<=g&&Math.abs(i.lo[o]-f.lo[o])*i.k[o]<.05&&Math.abs(i.hi[o]-f.hi[o])*i.k[o]<.05&&(f.hi[a]-i.lo[a])*i.k[a]<3.4?(i.hi[a]=Math.max(i.hi[a],f.hi[a]),i.tris.push(...f.tris),f.gone=!0,e.splice(l+1,1)):l++}}return A.filter(e=>!e.gone)}function O(n,g,v){const s=F(n,g,v),h=new Int32Array(n.attributes.position.count).fill(-1),x=n.index,u=x&&s.some((r,d)=>r.tris.some(A=>[0,1,2].some(k=>{const e=x.getX(A*3+k);return h[e]<0&&(h[e]=d),h[e]!==d}))),t=u?n.toNonIndexed():n,m=t.attributes.position.count,y=r=>!u&&x?x.getX(r):r,b=new Float32Array(m*3),w=new Float32Array(m*3),z=new Float32Array(m*3),H=new c.Vector3,p=new c.Vector3;for(const r of s){if(!r.u)continue;const[d,A]=[0,1].map(a=>(r.lo[a]+r.hi[a])/2),[k,e]=[0,1].map(a=>(r.hi[a]-r.lo[a])/2);H.fromBufferAttribute(t.attributes.position,y(r.tris[0]*3)),p.copy(r.u).multiplyScalar(d).addScaledVector(r.v,A).addScaledVector(r.n,H.dot(r.n));for(const a of r.tris)for(let o=0;o<3;o++){const l=y(a*3+o)*3;b.set([p.x,p.y,p.z],l),w.set([r.u.x*k,r.u.y*k,r.u.z*k],l),z.set([r.v.x*e,r.v.y*e,r.v.z*e],l)}}for(const[r,d]of[["roomMid",b],["roomAlong",w],["roomUp",z]])t.setAttribute(r,new c.BufferAttribute(d,3));return{geometry:t,windows:s.filter(r=>r.u&&Math.min(...[0,1].map(d=>(r.hi[d]-r.lo[d])*r.k[d]))>.08).length}}return B.finish=function(n,{join:g=.14}={}){const v=new Map,s=new c.Vector3,h=new c.Matrix4,x=new c.Matrix4;let u=0;if(n.updateMatrixWorld(!0),n.traverse(t=>{if(!t.isMesh||![].concat(t.material).some(b=>E.has(b)))return;const m=t.geometry;v.has(m)||(x.copy(t.matrixWorld),t.isInstancedMesh&&t.count&&(t.getMatrixAt(0,h),x.multiply(h)),v.set(m,O(m,g,s.setFromMatrixScale(x).clone())));const y=v.get(m);t.geometry=y.geometry,u+=y.windows*(t.isInstancedMesh?t.count:1)}),E.size&&!v.size)throw new Error("HK_PROPS.rooms: finish() found no pane under this root. Build the meshes first.");return{windows:u}},B.night=P,B.KINDS=V,B};
