(()=>{const l=new Uint8Array(5),v=new Uint8Array(5);window.HK_PROPS.street=window.inSteps(function*({hk:i,detail:z,ground:y=""}){const n=window.THREE,S=z==="mapExterior",d=`
    uniform mat4 hkLocal; uniform vec3 hkEye; uniform bool hkAtlas; uniform float hkStrength;
    float hsHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float hsValue(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hsHash(i),hsHash(i+vec2(1.,0.)),f.x),mix(hsHash(i+vec2(0.,1.)),hsHash(i+vec2(1.,1.)),f.x),f.y);}
    vec3 hsAxis(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define hsRay() hsAxis(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition)))
    vec3 hsStreet(vec3 p,vec3 r){
      vec3 s=mix(vec3(.74,.80,.84),vec3(.25,.40,.58),smoothstep(0.,.8,r.y));
      s=mix(s,vec3(.95,.96,.97),.6*smoothstep(.45,.75,hsValue(r.xz*3./(.25+abs(r.y))+4.)));
      vec3 q=vec3(r.x==0.?1e-4:r.x,r.y,r.z==0.?1e-4:r.z);
      vec2 w=(62.*sign(q.xz)-p.xz)/q.xz;
      float t=min(w.x,w.y);
      vec3 h=p+q*t;
      if(h.y<0.){
        vec3 g=p-q*(p.y/min(q.y,-1e-4));
        return vec3(.25,.243,.232)*(.6+.7*hsValue(g.xz*.16));
      }
      float u=(w.x<w.y?h.z+300.:h.x+90.)*.06;
      float id=floor(u),f=fract(u);
      float m=smoothstep(.86,1.,f);
      float a=mix(hsHash(vec2(id,3.)),hsHash(vec2(id+1.,3.)),m),b=mix(hsHash(vec2(id,11.)),hsHash(vec2(id+1.,11.)),m);
      float top=16.+58.*a*a;
      vec3 c=mix(vec3(.03,.035,.04),vec3(.42,.39,.36),b*b);
      c*=.75+.5*smoothstep(0.,top,h.y);
      // Soft edges: the cladding is rolled sheet, and hard ones would crawl on thin rods.
      c=mix(c,vec3(.055,.10,.035)*(.6+.9*hsValue(h.xz*.5+h.y)),(1.-smoothstep(4.,9.,h.y))*smoothstep(.35,.6,a));
      return mix(s,c,.92*(1.-smoothstep(top-2.,top+2.,h.y)));
    }`,w=`
    vec3 hsGround(vec3 p,vec3 r,float b){
      float t=min(p.y/max(-r.y,.012),160.);
      vec2 g=p.xz+r.xz*t;
      float e=.05+b*t*1.5;
      // Paving that is lighter in the open than under the building, and asphalt further out.
      vec3 c=mix(vec3(.13,.137,.142),vec3(.245,.26,.27),smoothstep(2.,14.,t));
      ${y}
      c*=mix(1.12,.66,smoothstep(.25,1.,-r.y));
      return c;
    }
    vec3 hsSoft(vec3 p,vec3 r,float b){
      vec2 az=r.xz/max(length(r.xz),.05);
      float n=hsValue(az*1.6+p.xz*.012+11.),k=hsValue(az*3.1+p.xz*.018+3.),y=r.y;
      vec3 sky=mix(vec3(.84,.88,.91),vec3(.34,.47,.62),smoothstep(0.,.95,y));
      sky=mix(sky,vec3(1.02,1.02,1.01),.6*smoothstep(.3,.75,hsValue(r.xz*1.25+5.)));
      vec3 c=mix(vec3(.045,.05,.056),vec3(.235,.225,.215),k*k);
      c=mix(c,sky,smoothstep(.02+.44*n-b,.14+.44*n+b*1.5,y));
      c=mix(c,vec3(.055,.077,.038),(1.-smoothstep(.0,.17+b,y))*smoothstep(.25,.65,hsValue(az*2.2+p.xz*.015+20.)));
      return y<.03+b?mix(hsGround(p,vec3(r.x,min(y,-.012),r.z),b),c,smoothstep(-.05-b*.6,.03+b,y)):c;
    }`,f=new n.MeshStandardMaterial;HK_DUE(l,v,0)&&(yield),i.satin.steps?yield*i.satin.steps(f,0):i.satin(f,0),HK_DUE(l,v,1)&&(yield);const m={uniforms:{},vertexShader:"",fragmentShader:""};f.onBeforeCompile.steps?yield*f.onBeforeCompile.steps(m):f.onBeforeCompile(m),HK_DUE(l,v,2)&&(yield),f.dispose(),HK_DUE(l,v,3)&&(yield);const u=()=>({hkEye:m.uniforms.hkEye,hkAtlas:{value:S},hkStrength:i.strength}),$=`
#define hsJoint(d,w,fw) mir*=1.-.93*(1.-smoothstep((w)*.5,(w)*.5+(fw),(d)))*min(1.,(w)/((fw)*.75)+.12);
`;function g(e,{tint:s=[.6,.6,.59],blur:t=.1,wave:o=.05,grain:c=.5,key:a="",body:r=""}={}){const h=t<.04;return i.shader(e,"hk-steel-v1-"+(h?"mirror-":"")+a+y,`
      vec3 mn=hsAxis(inverseTransformDirection(normal,viewMatrix)),ray=hsRay();
      vec3 wp=hkPos*.42;
      mn=normalize(mn+hsWave*(vec3(hsValue(wp.xy+wp.z),hsValue(wp.zy+7.3),hsValue(wp.xz+wp.y+3.1))-.5));
      vec3 tx=normalize(abs(mn.y)>.9?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),mn)),ty=cross(mn,tx);
      vec3 mir=${h?"hsStreet(hkPos,reflect(ray,mn))":"hsSoft(hkPos,reflect(ray,mn),hsBlur)"};
      ${h?"":`// Fine horizontal brushing, seen only from close by.
      float bw=max(length(fwidth(hkPos)),1e-4);
      mir*=1.+hsGrain*.16*(1.-smoothstep(.002,.009,bw))*(hsValue(vec2(dot(hkPos,tx)*5.,dot(hkPos,ty)*310.))-.5);`}
      ${r}
      float fres=pow(1.-abs(dot(mn,ray)),5.);
      outgoingLight=mir*mix(hsTint,vec3(.9),fres*.8)*hkStrength+outgoingLight*.12;
    `,{...u(),hsTint:{value:new n.Color(...s)},hsBlur:{value:t},hsWave:{value:o},hsGrain:{value:c}},d+w+$+"uniform vec3 hsTint;uniform float hsBlur,hsWave,hsGrain;"),e}const x=yield*stepsOf(i.canvas,4,4,(e,s,t)=>{e.fillStyle="#fff",e.fillRect(0,0,s,t)});HK_DUE(l,v,4)&&(yield);const k=(e,s,t="")=>`
    vec2 juv=vec2(vMapUv.x,abs(vMapUv.y));
    vec2 jf=max(vec2(fwidth(juv.x),fwidth(juv.y)),1e-4);
    mir*=.96+.08*hsHash(vec2(floor(juv.x/${e.toFixed(2)}),${s.length?s.map(o=>`step(${o.toFixed(2)},juv.y)`).join("+"):"0."}));
    hsJoint(abs(fract(juv.x/${e.toFixed(2)}+.5)-.5)*${e.toFixed(2)},.012,jf.x)
    ${s.map(o=>`hsJoint(abs(juv.y-${o.toFixed(2)}),.012,jf.y)`).join(`
`)}
    ${t}`,P=(e,s,t=[],o={})=>g(new n.MeshStandardMaterial({color:2895408,map:x,roughness:.42,metalness:.8,side:n.DoubleSide}),{tint:[.56,.56,.565],blur:.1,wave:.03,...o,key:`sheets-${s}-${t.join("-")}-${e}`,body:k(s,t)+(o.body??"")}),F=(e,s,t=1)=>{const o=new n.MeshStandardMaterial({color:e,roughness:.86,metalness:0});return i.shader(o,"hk-paving-v1",`
      float lum=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(outgoingLight,lum*vec3(1.015,1.,.97),.6);
      vec2 p=hkPos.xz,fw=max(fwidth(p),vec2(1e-4));
      // Five rows (.1 .2 .15 .1 .2 of a .75 m band) or, for slabs, one plain row.
      float band=floor(p.y/hsSett.y),v=fract(p.y/hsSett.y),row=0.,lo=0.,hi=1.;
      if(hsPatch>0.){vec4 e=vec4(.1333,.4,.6,.7333);row=dot(step(e,vec4(v)),vec4(1.));
        lo=row<.5?0.:row<1.5?e.x:row<2.5?e.y:row<3.5?e.z:e.w;hi=row<.5?e.x:row<1.5?e.y:row<2.5?e.z:row<3.5?e.w:1.;}
      float id=band*5.+row,w=hsSett.x*(hsPatch>0.?.8+.5*hkNoise(vec2(id,5.)):1.),q=p.x/w+hkNoise(vec2(id,3.))*7.,col=floor(q),f=fract(q);
      vec2 d=vec2(min(f,1.-f)*w,min(v-lo,hi-v)*hsSett.y),cell=vec2(col,id);
      vec2 j=(1.-smoothstep(vec2(.002),vec2(.006)+fw,d))*vec2(.006)/(fw*.75+vec2(.006));
      float far=smoothstep(.06,.22,max(fw.x,fw.y)),n1=hkNoise(cell),n2=hkNoise(cell+19.);
      // The three greys lie in fields whose edges step from stone to stone.
      vec2 z=vec2(col*w,(band+lo)*hsSett.y)+(n1-.5)*.7;
      float zone=sin(z.x*.29+1.3*sin(z.y*.23+1.))+sin(z.y*.37-z.x*.21+2.)+.7*sin(z.x*.9+z.y*.7);
      float grey=mix(1.,.83,smoothstep(.3,.34,zone))*mix(1.,.86,smoothstep(1.25,1.3,zone));
      float k=mix(1.,grey,hsPatch)*(.93+.14*mix(n1,.5,far)*(.4+.6*step(.2,n2)));
      // Flamed surface: pits and crystals, gone beyond a few metres.
      vec2 g=floor(p*210.),g2=floor(p*70.);float close=1.-smoothstep(.002,.009,max(fw.x,fw.y));
      k*=1.+close*((hkNoise(g)-.5)*.2+(hkNoise(g2)-.5)*.1-.16*step(.93,hkNoise(g+3.)));
      k*=1.-.5*clamp(max(j.x,j.y),0.,1.);
      // Worn paths, drips and rain marks.
      vec2 b=p*.35;float s1=sin(b.x+sin(b.y*1.7))*sin(b.y+sin(b.x*1.3)),s2=sin(p.x*1.9+sin(p.y*1.1))*sin(p.y*2.3+sin(p.x*1.7));
      outgoingLight*=k*(.96+.05*s1+.022*s2);
      outgoingLight*=1.-.1*smoothstep(.72,.95,hkNoise(floor(p*3.1))*(.6+.5*s2))*(1.-far);
    `,{hsSett:{value:new n.Vector2(...s)},hsPatch:{value:t}},"uniform vec2 hsSett;uniform float hsPatch;"),o},M=(e,s,t,{jitter:o=.25,vary:c=.3,gap:a=.008,circle:r=null,layer:h=1}={})=>{const b=new n.MeshStandardMaterial({color:s,map:x,roughness:.86,side:n.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-h,polygonOffsetUnits:-h});return i.shader(b,`hk-setts-${e}-${[...t,o,c,a,...r??[]].join("-")}`,`
      vec2 S=vec2(${t.map(p=>p.toFixed(3)).join(",")}),sp=vMapUv;
      ${r?`vec2 cq=hkPos.xz-vec2(${r.map(p=>p.toFixed(2)).join(",")});float cr=length(cq),cn=max(3.,floor(6.2832*(floor(cr/S.y)+.5)*S.y/S.x+.5));
      sp=vec2((atan(cq.y,cq.x)/6.2832+.5)*cn*S.x,cr);`:""}
      float row=floor(sp.y/S.y),u=sp.x/S.x+${r?"0.":"hkNoise(vec2(row,5.))+mod(row,2.)*.5"},i=floor(u),f=u-i;
      float a=(hkNoise(vec2(i,row+.37))-.5)*${o.toFixed(2)},b=(hkNoise(vec2(i+1.,row+.37))-.5)*${o.toFixed(2)};
      if(f<a){i-=1.;f+=1.;b=a+1.-1.;a=(hkNoise(vec2(i,row+.37))-.5)*${o.toFixed(2)};}else if(f>1.+b){i+=1.;f-=1.;a=b;b=(hkNoise(vec2(i+1.,row+.37))-.5)*${o.toFixed(2)};}
      float fy=fract(sp.y/S.y),d=min(min(f-a,1.+b-f)*S.x,min(fy,1.-fy)*S.y);
      float fw=max(length(fwidth(hkPos.xz)),1e-4),near=1.-smoothstep(S.y*.35,S.y*1.1,fw);
      float grout=(1.-smoothstep(${(a/2).toFixed(4)},${(a/2).toFixed(4)}+fw,d))*min(1.,${a.toFixed(4)}/fw+.15);
      float edge=smoothstep(0.,.02,d);
      float tone=1.+(hkNoise(vec2(i,row)+9.)-.5)*${c.toFixed(2)}*near;
      // Rough faces close by; worn, darker tracks where the wheels run.
      float grit=hkNoise(floor(hkPos.xz*260.))*.5+hkNoise(floor(hkPos.xz*90.))*.5;
      tone*=1.+(grit-.5)*.22*(1.-smoothstep(.002,.012,fw));
      float wear=sin(hkPos.x*.9+sin(hkPos.z*.5)*1.3)*sin(hkPos.z*.7+sin(hkPos.x*.6));
      outgoingLight*=tone*mix(.94,mix(.76,1.,edge),near)*(1.-.72*grout*near)*(.96+.06*wear);`),b};let H;return{steel:g,sheets:P,joints:k,paving:F,setts:M,granite:()=>H??=(()=>{const e=i.canvas(1024,1024,(t,o,c)=>{t.fillStyle="#9c9a95",t.fillRect(0,0,o,c);const a=i.rng(4142);for(let r=0;r<9e4;r++){t.fillStyle=["#7b7975","#b9b6af","#545250","#a7a49e","#cbc8c0"][Math.floor(a()*5)];const h=1.4+a()*2.8;t.fillRect(a()*o,a()*c,h,h)}});e.wrapS=e.wrapT=n.RepeatWrapping,e.repeat.set(.95,.95);const s=new n.MeshStandardMaterial({map:e,color:12895169,roughness:.75});return i.shader(s,"hk-granite-v1","outgoingLight=mix(vec3(dot(outgoingLight,vec3(.3,.5,.2)))*vec3(1.012,1.,.972),outgoingLight,.25);"),s})(),white:x,STREET:d+w,uniforms:u}})})();
