(()=>{const o=new Uint8Array(21),n=new Uint8Array(21);window.HK_PROPS=window.HK_PROPS||{},window.HK_PROPS.cladding=function({hk:x,across:y=18,roofs:v=40,seed:w=1,exposure:V=1.15}){b.steps=K,R.steps=W,U.steps=O,j.steps=q;const l=window.THREE,P=x.far?2:3,k=new WeakSet;Number.isFinite(w)||(w=Math.floor(window.HK_PROPS.lib.rng(String(w)+":cladding")()*97)+1);const _=(...c)=>new l.Matrix3().set(...c).invert(),A=_(.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777),F=_(1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602),d=c=>{const a=new l.Color(c),e=new l.Vector3(a.r,a.g,a.b).applyMatrix3(F);for(const t of["x","y","z"]){const i=Math.min(.96,Math.max(4e-4,e[t])),r=1-.983729*i,h=.0245786-.432951*i;e[t]=(Math.sqrt(h*h+4*r*(90537e-9+.238081*i))-h)/(2*r)}return e.applyMatrix3(A).multiplyScalar(.6/V),new l.Vector3(Math.max(0,e.x),Math.max(0,e.y),Math.max(0,e.z))},G=`
    uniform vec3 cEye,cSky,cUp,cTown,cLine;uniform bool cAtlas;uniform float cDay;uniform vec4 cSide,cPane,cLean,cMix,cRib;uniform vec3 cSize;
    float cHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float cWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cHash(i),cHash(i+vec2(1.,0.)),f.x),mix(cHash(i+vec2(0.,1.)),cHash(i+1.),f.x),f.y);}
    // Share of a pixel w wide that lies on a line j wide, one line every P.
    float cRule(float x,float P,float j,float w){float d=abs(fract(x/P+.5)-.5)*P;w*=1.3;return mix(clamp(min(d+.5*w,.5*j)-max(d-.5*w,-.5*j),0.,w)/w,j/P,smoothstep(.3,.7,w/P));}
    // What the ray r from the point p of a wall facing n meets: open sky, or three rows of houses, the nearest cSide.x
    // away and about cSide.y high. rough: how far the surface scatters it, sideways and up, in metres a metre.
    vec3 cWorld(vec3 p,vec3 n,vec3 r,vec2 px,float dist,vec2 rough){
      vec3 t=normalize(vec3(n.z,0.,-n.x)+1e-5);float ahead=max(dot(r,n),.06),side=dot(r,t)/ahead,up=r.y/ahead,s0=dot(p,t),lamps=0.;
      float air=smoothstep(.04,.95,r.y);vec2 q=r.xz/(max(r.y,0.)+.45)+cSide.z;
      vec3 c=mix(cSky,cUp,clamp(air*1.15-.75*air*smoothstep(.42,.72,cWave(q*1.5)*.5+cWave(q*3.9+5.)*.3+cWave(q*9.+9.)*.2),0.,1.));
      float plan=1.-smoothstep(.55,.85,abs(n.y)),low=min(1.,cSide.y/25.);
      for(int i=${P-1};i>=0;i--){
        float k=float(i),D=cSide.x*(i==0?1.:i==1?2.6:6.)+k*7.,W=i==0?11.:i==1?20.:32.;vec2 w=px*(1.+D/dist)*.8+rough*D+.03;
        float x=s0+side*D,y=p.y+up*D,cell=floor(x/W+k*.37),f=x-(cell-k*.37)*W,melt=smoothstep(.12,.5,w.x/W);
        float a=mix(cHash(vec2(cell,k*7.+cSide.z)),.5,melt),b=mix(cHash(vec2(cell+.5,31.+k*3.+cSide.z)),.5,melt),wide=W*(i==0?1.:.62+.3*b);
        float high=i==0?cSide.y*(.72+.56*a):cSide.y*(.45+.25*k)+(45.+55.*k)*a*a*low;
        float in_=(1.-smoothstep(-w.y,w.y,y-high))*(i==0?1.:mix(smoothstep(-w.x,w.x,f)*smoothstep(-w.x,w.x,wide-f),wide/W,melt));
        vec2 g=vec2(f/(b<.5?1.3:2.1),y/3.2),e=abs(fract(g)-.5);float fine=1.-smoothstep(.2,.8,max(w.x,w.y)),pane=(a<.35?1.:smoothstep(.40,.34,e.x))*smoothstep(.30,.24,e.y);
        vec3 wall=cTown*mix(.58,1.42,b)*mix(vec3(1.05,1.,.93),vec3(.93,1.,1.06),a)*mix(.95,mix(1.08,mix(.74,.97,cHash(floor(g)+cell)),pane),fine);
        if(i==0)wall*=mix(.62,1.,smoothstep(3.8-w.y,4.6+w.y,y));
        wall=mix(cTown*.8,mix(wall,cSky,.1*k),smoothstep(-w.y,w.y,y));
        c=mix(c,wall,in_*plan);lamps=mix(lamps,mix(.10,step(.72,cHash(floor(g*vec2(.34,1.))+cell*7.))*pane,fine)*step(0.,y),in_*plan);
      }
      if(n.y<-.7)c=cTown*.8;
      return c*cDay+vec3(1.,.70,.40)*lamps*.3*max(0.,1.-cDay);
    }`,u=c=>`
    vec3 cn=inverseTransformDirection(normal,viewMatrix),ce=cAtlas?cEye:cameraPosition;
    vec3 sn=normalize((hkLocal*vec4(cn,0.)).xyz),sv=normalize((hkLocal*vec4(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):hkWorld-ce,0.)).xyz);
    float dist=isOrthographic?1e4:max(.2,distance(hkWorld,ce)),facing=min(1.,abs(dot(sn,sv)));
    vec3 tt=abs(sn.y)>.8?vec3(1.,0.,0.):normalize(vec3(sn.z,0.,-sn.x));if(tt.x+.37*tt.z<0.)tt=-tt;vec3 tu=abs(sn.y)>.8?vec3(0.,0.,1.):vec3(0.,1.,0.);
    vec2 bp=${c?"vUv":"vec2(dot(hkPos,tt),dot(hkPos,tu))"}-cPane.zw,px=max(fwidth(bp),vec2(2e-4)),id=floor(bp/cPane.xy),at=fract(bp/cPane.xy)-.5;
    float still=1.-smoothstep(.05,.28,max(px.x/cPane.x,px.y/cPane.y));vec4 h=vec4(cHash(id+cSide.z),cHash(id+9.7),cHash(id+23.1),cHash(id+41.9));
    vec2 lean=((h.xy-.5)*2.*cLean.x+at*2.*(h.zw*1.5-.4)*cLean.y+(vec2(cWave(bp*vec2(.9,1.7)+h.x*40.),cWave(bp*vec2(1.6,.8)+h.y*40.))-.5)*cLean.y*.7)*still;
    vec3 ray=reflect(sv,normalize(sn+tt*lean.x+tu*lean.y));vec2 loose=cLean.zw+(cLean.x+cLean.y*.7)*(1.-still);`,E="max(cRule(bp.x,cPane.x,cMix.z,px.x),cRule(bp.y,cPane.y,cMix.z,px.y))",I=c=>`
    vec3 back=cWorld(hkPos,sn,ray,px,dist,loose)*mix(1.,.93+.14*h.z,still);float edge=pow(1.-facing,4.);
    back=mix(back,cSky*cDay,.35*edge*smoothstep(-.1,.2,ray.y));back=mix(back,cLine*cDay,${E});
    float k=cMix.x+(1.-cMix.x)*.9*edge;
    ${c?"float cover=mix(diffuseColor.a,1.,k);outgoingLight=(outgoingLight*diffuseColor.a*(1.-k)+back*k)/cover;diffuseColor.a=cover;":"outgoingLight=mix(outgoingLight,back,k);"}`,N=c=>`
    vec3 back=cWorld(hkPos,sn,ray,px,dist,loose)*(1.+cMix.w*(2.*h.z-1.)*still);
    float lit=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    back*=mix(1.,clamp(lit*1.15,.25,1.4),cMix.y);
    vec2 g=bp*cSize.xy;back*=1.+cSize.z*(cWave(g)*.6+cWave(g*2.7+3.)*.4-.5)*(1.-smoothstep(.3,1.2,max(px.x*cSize.x,px.y*cSize.y)));
    back*=1.-.05*cWave(bp*vec2(1.3,.35))*still;
    ${c?`{float P=cRib.x,G=cRib.y,x=${c==="up"?"bp.x":"bp.y"}/P,w=max(1.3*${c==="up"?"px.x":"px.y"}/P,.002),lo=x-.5*w,hi=x+.5*w;
      float s=dot(sv,${c==="up"?"tt":"tu"}),slant=abs(s)/max(facing,.05),wide=G*P,u=fract(x)*P;
      float cover=clamp((floor(hi)*G+min(fract(hi),G)-floor(lo)*G-min(fract(lo),G))/w,0.,1.);cover=mix(cover,G,smoothstep(.22,.5,w));
      float deep=clamp(s>0.?wide-u:u,0.,wide)/max(slant,.001),open=clamp(1.-cRib.z*slant/wide,0.,1.),shade=mix(.62,.30,min(1.,.5*wide/max(slant,.001)/cRib.z));
      float exact=deep<cRib.z?mix(.62,.30,deep/cRib.z):cRib.w;
      back*=mix(1.,mix(mix(shade,cRib.w,open),exact,1.-smoothstep(.08,.25,w)),cover);}`:""}
    back=mix(back,cLine*cDay*min(1.,lit+.2),${E});outgoingLight=mix(outgoingLight,back,cMix.x);`,B=`
    uniform vec2 cDeep;vec3 cFlat;
    vec2 cLaid(vec2 p,vec2 px){float row=floor(p.y/cSize.y),fine=1.-smoothstep(.12,.45,px.y/cSize.y);
      return p+fine*vec2((cHash(vec2(row,3.7))-.5)*.10*cSize.x+(cWave(vec2(p.x*2.3,row*5.3))-.5)*.07*cSize.x+(cWave(p*vec2(3.,38.)+row)-.5)*.5*cSize.z,cSize.z*((cWave(vec2(p.x*1.3/cSize.y,row*7.3))-.5)*.6+(cWave(p*75.)-.5)*.35*(1.-smoothstep(.004,.012,px.y))));}
    float cRise(float x,float P,float w){float a=smoothstep(.3*cSize.z,.5*cSize.z+cDeep.y,abs(fract((x+.5*w)/P+.5)-.5)*P),b=smoothstep(.3*cSize.z,.5*cSize.z+cDeep.y,abs(fract((x-.5*w)/P+.5)-.5)*P);return cDeep.x*(a-b)/w*(1.-smoothstep(.35,.8,w/P));}`,M=c=>c?"float head=mod(floor(bp.y/cSize.y),2.);vec2 S=vec2(cSize.x*(1.-.5*head),cSize.y),q=bp/S;q.x+=.5*head;vec2 n=floor(q),mid=(n+.5-vec2(.5*head,0.))*S,f=fract(q)*S;":"vec2 S=cSize.xy,q=bp/S;q.x+=cRib.w*mod(floor(q.y),2.);vec2 n=floor(q),mid=(n+.5)*S,f=fract(q)*S;",$="float filled=mix(.65,mix(.3,1.,cHash(vec2(floor(q.x+.5),n.y)+5.1)),1.-smoothstep(.2,.6,px.y/cSize.y)),chip=step(.93,cHash(n+71.))*(1.-smoothstep(.7,1.,length((f-S*step(.5,vec2(cHash(n+81.),cHash(n+83.))))/(min(cSize.y,.09)*(cSize.y>.1?.45+.9*cHash(n+85.):1.)*vec2(.55,.32)))+.7*(cWave(bp*160.)-.5)))*(1.-smoothstep(.1,.4,px.y/cSize.y));",D=c=>c?"{vec3 a=dFdx(hkPos),b=dFdy(hkPos);vec2 c=dFdx(vUv),d=dFdy(vUv);float k=c.x*d.y-c.y*d.x<0.?-1.:1.;tt=normalize((a*d.y-b*c.y)*k+1e-9);tu=normalize((b*c.x-a*d.x)*k+1e-9);}":"",J=(c,a)=>`{${u(c)}${D(c)}
    bp=cLaid(bp,px);${M(a)}${$}
    vec2 w=max(px*1.2,vec2(.001)),slope=vec2(cRise(q.x*S.x,S.x,w.x)*filled,cRise(bp.y,S.y,w.y));
    float sharp=1.-smoothstep(.25,.8,max(px.x/S.x,px.y/S.y)),fine=1.-smoothstep(.003,.012,px.y);
    slope+=(vec2(cHash(n+11.),cHash(n+29.))-.5)*vec2(.03,.05)*sharp+(vec2(cWave(bp*vec2(31.,37.)),cWave(bp*vec2(23.,41.)+9.))-.5)*.12*fine+(vec2(cWave(bp*390.),cWave(bp*430.+9.))-.5)*.30*(1.-smoothstep(.0006,.0022,px.y))+chip*(vec2(cWave(bp*210.),cWave(bp*190.+3.))-.5)*1.2;
    cFlat=normal;normal=normalize((viewMatrix*vec4((sn-tt*slope.x-tu*slope.y)*mat3(hkLocal),0.)).xyz);}`,Q=(c,a,e)=>(c?`${D(e)}
    bp=cLaid(bp,px);${M(a)}${$}
    float sharp=1.-smoothstep(.25,.8,max(px.x/S.x,px.y/S.y)),one=cHash(n+cSide.z),two=cHash(n+57.3);`:`
    float bond=cRib.w;vec2 q=bp/cSize.xy;q.x+=bond*mod(floor(q.y),2.);vec2 n=floor(q),mid=(n+.5)*cSize.xy,f=vec2(fract(q.x),fract(q.y))*cSize.xy;
    float sharp=1.-smoothstep(.25,.8,max(px.x/cSize.x,px.y/cSize.y)),one=cHash(n+cSide.z),two=cHash(n+57.3);`)+`
    // The firing: tile by tile close by, and slow drifts that remain from afar.
    float tone=1.+cMix.x*((one-.5)*2.*sharp+1.1*(cWave(mid*.45+cSide.z)-.5)+.8*(cWave(mid*1.9+7.)-.5));
    vec3 hue=(1.+cMix.x*.5*(two-.5)*sharp*vec3(1.,.1,-1.))*mix(vec3(1.),cRib.xyz,mix(cMix.w,step(1.-cMix.w,cHash(n+113.)),sharp));
    // Patches made good later, cut along the joints, each a tone of its own.
    vec2 bay=vec2(2.9,2.3),b=floor(mid/bay),c0=(vec2(cHash(b+3.1),cHash(b+8.7))*.5+.25)*bay,half_=vec2(.20,.17)+vec2(.52,.40)*vec2(cHash(b+13.3),cHash(b+21.9));
    vec2 e=step(abs(mid-b*bay-c0),half_);float patch_=e.x*e.y*step(1.-cMix.y,cHash(b+31.7+cSide.z));patch_=mix(patch_,cMix.y*.11,smoothstep(.15,.5,max(px.x,px.y)));
    hue*=mix(vec3(1.),cUp*(.94+.12*cHash(b+37.)),patch_);
    float joint=1.-(1.-cRule(q.x*${c?"S.x,S.x":"cSize.x,cSize.x"},cSize.z,px.x)${c?"*filled":""})*(1.-cRule(bp.y,cSize.y,cSize.z,px.y));
    float lit=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    vec3 body=mix(outgoingLight*tone*hue,cLine*lit*mix(1.,1.25,patch_),joint);${c?`
    // A sunk joint sees less of the sky, and its upper part lies in the shade of the course above.
    float lid=min(cDeep.x,.75*cSize.z);body=mix(body,body*cRib.xyz,chip*.8)*(1.-.22*joint)*(1.-.42*${e?"abs(tu.y)*":""}cRule(bp.y-.7*cSize.z+.5*lid,cSize.y,lid,px.y))${e?"*(1.-.42*abs(tt.y)*cRule(q.x*S.x,S.x,cSize.z,px.x))":""}*(1.-.12*chip);`:""}
    // Glaze: every tile lies a little askew, so the sheen breaks up tile by tile.
    if(cMix.z>0.){// Seen along the wall a wave is squeezed into teeth, so there the stone lies flat and the picture in it blurs.
      float flat_=smoothstep(.15,.7,facing);vec2 tip=((vec2(one,two)-.5)*.05*sharp+(vec2(cWave(bp*vec2(2.3,.9)),cWave(bp*vec2(3.1,1.2)+40.))-.5)*.10)*mix(.02,1.,flat_);
      vec3 r=reflect(sv,normalize(sn+tt*tip.x+tu*tip.y));float k=cMix.z*(.35+.65*pow(1.-facing,3.))*(1.-joint);body=mix(body,cWorld(hkPos,sn,r,px,dist,vec2(mix(.3,.12,flat_))),k);}
    outgoingLight=body;`;function g(c,a,e,t,i){if(!c?.isMeshStandardMaterial)throw new Error("HK_PROPS.cladding: the material must be a MeshStandardMaterial.");if(k.has(c))throw new Error("HK_PROPS.cladding: this material is clad already.");k.add(c);const r=Object.hasOwn(c,"onBeforeCompile"),h=r?c.customProgramCacheKey():"",m=!r||c.userData.mergeable;r||x.shader(c,"","");const X=c.onBeforeCompile,Y=window.HK_LOOK.of(c),{eye:T,onMap:C}=x.view;return c.customProgramCacheKey=()=>`hk-cladding-${P}-${a}|${h}`,c.userData.mergeable=m,c.onBeforeCompile=(f,Z)=>{if(X.call(c,f,Z),!f.vertexShader.includes("hkPos"))throw new Error("HK_PROPS.cladding: the material's own shader must come from hk.shader.");Object.assign(f.uniforms,{cEye:{value:T},cAtlas:C,cDay:x.strength},t),i&&!x.far&&(f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${i}`)),f.fragmentShader=(/uniform\s+mat4\s+hkLocal/.test(f.fragmentShader)?"":`uniform mat4 hkLocal;
`)+G+(t.cDeep?B:"")+f.fragmentShader.replace("#include <opaque_fragment>",`{${i&&!x.far?"normal=cFlat;":""}${e}}
#include <opaque_fragment>`)},window.HK_LOOK.set(c,t,{cEye:{value:T},cAtlas:C,cDay:x.strength},Y),c}function b(...c){return HK_STEPS.all(K(...c))}function*K(c,a,e,t){for(const i of e){if(!/^#[0-9a-f]{6}$/i.test(a[i]??""))throw new Error(`HK_PROPS.cladding.${c}: give \`${i}\` as "#rrggbb", read off a dated photograph.`);HK_DUE(o,n,0)&&(yield)}HK_DUE(o,n,1)&&(yield);for(const i of Object.keys(a)){if(!e.includes(i)&&!(i in t))throw new Error(`HK_PROPS.cladding.${c}: no option "${i}". There are: ${[...e,...Object.keys(t)].join(", ")}.`);HK_DUE(o,n,2)&&(yield)}return HK_DUE(o,n,3)&&(yield),{...t,across:y,roofs:v,...a}}const s=(...c)=>({value:new l.Vector4(...c)}),S=Math.PI/180,p=.001,z=(c,[a,e],t)=>({cSky:{value:d(c.sky)},cTown:{value:d(c.town)},cUp:{value:c.up?d(c.up):d(c.sky).multiply(c.finish?new l.Vector3(.63,.67,.72):new l.Vector3(.55,.61,.69))},cSide:s(c.across,c.roofs,w,0),cPane:s(a,e,...c.at??[0,0]),cLine:{value:t}}),H=(c,a)=>{a&&(c.defines={...c.defines,USE_UV:""})};function R(...c){return HK_STEPS.all(W(...c))}function*W(c,a={}){const e=yield*b.steps("glass",a,["sky","town"],{up:null,mirror:.9,pane:[1.5,3.6],at:[0,0],joint:0,line:null,tilt:.25,bow:.5,uv:!1,across:y,roofs:v});if(HK_DUE(o,n,4)&&(yield),e.joint&&!e.line)throw new Error("HK_PROPS.cladding.glass: a joint needs its colour, `line`.");return HK_DUE(o,n,5)&&(yield),g(c,`glass${e.uv?"-uv":""}${c.transparent?"-clear":""}`,u(e.uv)+I(c.transparent),{...z(e,e.pane,d(e.line??e.town)),cLean:s(e.tilt*S,e.bow*S,.003,.003),cMix:s(e.mirror,0,e.joint*p,0)}),HK_DUE(o,n,6)&&(yield),H(c,e.uv),HK_DUE(o,n,7)&&(yield),c}const L={satin:[.8,.8,90,90,.05],brushed:[.2,1.1,7,420,.16],"brushed-up":[1.1,.2,420,7,.16],polished:[.03,.03,1,1,0]};function U(...c){return HK_STEPS.all(O(...c))}function*O(c,a={}){const e=yield*b.steps("metal",a,["sky","town"],{up:null,finish:"satin",panel:[1.5,3.6],at:[0,0],joint:0,line:null,vary:.04,tilt:.2,bow:.5,matte:.4,ribs:null,uv:!1,across:y,roofs:v}),t=L[e.finish],i=e.ribs;if(HK_DUE(o,n,8)&&(yield),!t)throw new Error(`HK_PROPS.cladding.metal: no finish "${e.finish}". There are: ${Object.keys(L).join(", ")}.`);if(HK_DUE(o,n,9)&&(yield),e.joint&&!e.line)throw new Error("HK_PROPS.cladding.metal: a joint needs its colour, `line`.");if(HK_DUE(o,n,10)&&(yield),i&&!(i.pitch>i.width&&i.width>0&&i.depth>0))throw new Error("HK_PROPS.cladding.metal: ribs are {pitch, width, depth} in millimetres, the width of a rib less than the pitch.");return HK_DUE(o,n,11)&&(yield),c.color.set(e.sky),HK_DUE(o,n,12)&&(yield),g(c,`metal${e.uv?"-uv":""}${i?"-"+(i.run??"up"):""}`,u(e.uv)+N(i&&(i.run??"up")),{...z(e,e.panel,d(e.line??e.town)),cLean:s(e.tilt*S,e.bow*S,t[0],t[1]),cMix:s(.94,e.matte,e.joint*p,e.vary),cSize:{value:new l.Vector3(t[2],t[3],t[4])},cRib:i?s(i.pitch*p,1-i.width/i.pitch,i.depth*p,i.behind??.22):s(1,0,1,0)}),HK_DUE(o,n,13)&&(yield),H(c,e.uv),HK_DUE(o,n,14)&&(yield),c}function j(...c){return HK_STEPS.all(q(...c))}function*q(c,a={}){const e=yield*b.steps("tile",a,["color","grout"],{size:[45,45],joint:4,at:[0,0],vary:.06,patches:0,patch:null,second:null,share:.4,gloss:.12,bond:0,relief:0,uv:!1,across:y,roofs:v}),t=new l.Color(e.color),i=e.patch?new l.Color(e.patch):t.clone().multiplyScalar(.86),r=new l.Color(e.grout),h=e.second?new l.Color(e.second):t,m=e.bond==="english";if(HK_DUE(o,n,15)&&(yield),!(e.relief>=0)||e.relief&&!e.joint)throw new Error("HK_PROPS.cladding.tile: `relief` is how deep the joints lie, in millimetres, and needs a `joint`.");if(HK_DUE(o,n,16)&&(yield),m&&!e.relief)throw new Error("HK_PROPS.cladding.tile: English bond is brickwork; give its `relief` too.");return HK_DUE(o,n,17)&&(yield),c.color.copy(t),HK_DUE(o,n,18)&&(yield),g(c,`tile${e.uv?"-uv":""}${e.relief?"-relief":""}${m?"-english":""}`,u(e.uv)+Q(e.relief,m,e.uv),{...z({...e,sky:"#c9d3d8",town:"#6b6c69"},[1.5,1.5],new l.Vector3(r.r,r.g,r.b)),cUp:{value:new l.Vector3(i.r/Math.max(t.r,.01),i.g/Math.max(t.g,.01),i.b/Math.max(t.b,.01))},cLean:s(0,0,0,0),cMix:s(e.vary,e.patches,e.gloss,e.second?e.share:0),cSize:{value:new l.Vector3(e.size[0]*p,e.size[1]*p,e.joint*p)},cRib:s(h.r/Math.max(t.r,.01),h.g/Math.max(t.g,.01),h.b/Math.max(t.b,.01),m?0:e.bond),...e.relief&&{cDeep:{value:new l.Vector2(e.relief*p,Math.min(6,.07*e.size[1])*p)}}},e.relief&&J(e.uv,m)),HK_DUE(o,n,19)&&(yield),H(c,e.uv),HK_DUE(o,n,20)&&(yield),c}return{glass:R,metal:U,tile:j,light:d}}})();
