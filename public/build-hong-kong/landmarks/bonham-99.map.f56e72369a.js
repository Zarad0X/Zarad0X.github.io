window.Bonham99Surfaces=({T:b,hk:t,M:o,K:f})=>{const p={value:new b.Color(1,1,1)},s=`
    float bHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float bWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bHash(i),bHash(i+vec2(1.,0.)),f.x),mix(bHash(i+vec2(0.,1.)),bHash(i+1.),f.x),f.y);}
    // p: a point of the wall, n: the way it faces, r: the reflected ray, all in the model's metres; soft: blur in metres.
    vec3 bTown(vec3 p,vec3 n,vec3 r,float soft){
      vec3 t=vec3(n.z,0.,-n.x);float ahead=max(dot(r,n),.05),side=dot(r,t)/ahead,up=r.y/ahead,along=dot(p,t);
      vec3 c=mix(vec3(.74,.86,.92),vec3(.36,.56,.70),smoothstep(0.,.95,r.y));
      for(int i=2;i>=0;i--){
        float k=float(i),D=i==0?13.:i==1?36.:85.,W=i==0?10.:i==1?19.:31.,s=along+side*D,y=p.y+up*D;
        float cell=floor(s/W+k*.37),f=s-(cell-k*.37)*W,a=bHash(vec2(cell,k*7.+n.x*3.)),b=bHash(vec2(cell+.5,31.+k*3.));
        float high=i==0?15.+24.*a*a:i==1?30.+100.*a:60.+125.*a,wide=W*(i==0?1.:.62+.3*b),w=soft*(1.+D*.05);
        float in_=smoothstep(w,-w,y-high)*(i==0?1.:smoothstep(-w,w,f)*smoothstep(-w,w,wide-f));
        // The nearest row is old rendered fronts, the towers stand behind it.
        vec3 wall=i==0?mix(vec3(.17,.18,.19),vec3(.42,.41,.38),b):b<.5?vec3(.17,.33,.36):b<.7?vec3(.50,.58,.61):b<.85?vec3(.17,.21,.26):vec3(.40,.38,.34);
        vec2 g=abs(fract(vec2(f/(b<.5?1.45:2.1),y/3.2))-.5);float fine=1.-smoothstep(.25,.9,w);
        float pane=smoothstep(.40,.34,g.x)*smoothstep(.34,.28,g.y);
        wall*=mix(.96,mix(1.10,.86,pane),fine);
        if(i==0){wall=mix(wall,wall*.5,smoothstep(4.6+w,4.2-w,y));wall=mix(wall,vec3(.24,.235,.23),smoothstep(w*.5,-w*.5,y));}
        c=mix(c,wall,in_);
      }
      return c;
    }
    uniform vec3 bEye,bDay;uniform bool bAtlas;
  `,i=`
    vec3 bn=inverseTransformDirection(normal,viewMatrix);
    vec3 bv=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(bAtlas?bEye:cameraPosition));
    vec3 sn=normalize((hkLocal*vec4(bn,0.)).xyz),sv=normalize((hkLocal*vec4(bv,0.)).xyz),sr=reflect(sv,sn);
    vec2 bp=vec2(abs(sn.x)>abs(sn.z)?hkPos.z:hkPos.x,hkPos.y);float bpx=max(length(fwidth(bp)),.0005),bgraze=pow(1.-min(1.,abs(dot(sn,sv))),3.);
  `,r=(a={})=>({bEye:{value:t.view.eye},bAtlas:t.view.onMap,bDay:p,...a}),l="uniform mat4 hkLocal;",h=(a,e,m,n=.014)=>`{
    vec2 q=bp/vec2(${m}),id=floor(q);float still=1.-smoothstep(.15,.6,max(bpx/1.8,0.));
    vec2 lean=(vec2(bHash(id),bHash(id+9.))-.5)*.03;
    vec2 wave=vec2(bWave(bp*vec2(1.1,2.3)+id*7.)-.5,bWave(bp*vec2(1.7,1.2)+id*5.+20.)-.5)*${n};
    vec3 along=vec3(sn.z,0.,-sn.x),r=normalize(sr+(along*(lean.x+wave.x)+vec3(0.,lean.y+wave.y,0.))*still);
    vec3 seen=bTown(hkPos,sn,r,.12+bpx*1.6)*vec3(.76,.91,.97);seen=mix(seen,vec3(.17,.235,.27)*(.8+.4*bHash(id+3.)),.62*smoothstep(-.02,-.5,sr.y));
    float k=clamp(${a}+.42*bgraze,0.,.94);
    ${e}
  }`,v="k*=mix(.22,1.,bDay.r);outgoingLight=mix(outgoingLight,seen*bDay,k);";t.shader(o.spandrel,"bonham-99-spandrel",i+h(".56","seen*=.74;"+v,"1.78,3.219"),r(),s+l),t.shader(o.pane,"bonham-99-pane",i+h(".62",v,"1.78,3.219"),r(),s+l),t.shader(o.black,"bonham-99-black",i+h(".07","seen=vec3(dot(seen,vec3(.33)));"+v,"9.,3.",.012),r(),s+l);const c=(a,e)=>t.shader(a,"bonham-99-metal-"+e,i+`{
    float up=smoothstep(.10,.70,sr.y);
    vec3 glow=mix(vec3(.25,.225,.212),vec3(.60,.625,.64),up);
    glow*=.97+.06*bWave(bp*vec2(.35,.22)+3.);
    ${e===0?`
      // Satin sheet: bright only where it looks well up into the strip of sky, and brighter towards the east end,
      // where the street opens; a slow sheen crosses each sheet.
      float climb=smoothstep(.12,.80,sr.y);
      glow=mix(vec3(.205,.205,.203),vec3(.565,.585,.60),climb*climb*.55+climb*.45);
      glow*=mix(.84,1.04,smoothstep(-5.5,2.5,hkPos.x))*(.90+.20*bWave(vec2(hkPos.x*.8+sr.x*2.,hkPos.y*.13+5.)));`:""}
    ${e===3?"glow=mix(vec3(.13,.125,.115),vec3(.185,.18,.175),smoothstep(1.,8.,hkPos.y));":""}
    ${e>3?`
      // Set back under a lintel: near the top the reflected ray meets the soffit, not the sky.
      float reach=hkPos.y+1.35*max(sr.y,0.)/max(sr.z,.25);
      glow*=mix(.26,1.,smoothstep(.2,-1.9,reach-12.85))*mix(.74,1.,smoothstep(4.4,7.5,hkPos.y));`:""}
    vec3 c=mix(outgoingLight,glow,sn.z>.5||${e===3}?${e>3?".9":".8"}:.6);
    ${e===3?"":"if(sn.z<.5&&hkPos.z>6.62&&hkPos.y<13.)c*=.22;   // the sides of a joint"}
    ${[0,3].includes(e)?"":`if(sn.z>.5){
      // Ribs 34 mm wide at 57 mm, 34 mm deep. Within a groove the ray is followed to its side or its floor; from
      // farther off the pattern is averaged over the pixel, so nothing beats against the grid of the screen.
      float P=.057,G=${e===2||e===5?".52":".4"},x=hkPos.x/P,w=max(1.2*fwidth(x),.002),lo=x-.5*w,hi=x+.5*w;
      float cover=clamp((floor(hi)*G+min(fract(hi),G)-floor(lo)*G-min(fract(lo),G))/w,0.,1.);cover=mix(cover,G,smoothstep(.48,.66,w));
      float slant=abs(sv.x)/max(abs(sv.z),.05),u=fract(x)*P,wide=G*P,dist=clamp(sv.x>0.?wide-u:u,0.,wide),deep=dist/max(slant,.001);
      float near=1.-smoothstep(.10,.30,w),open=clamp(1.-.034*slant/wide,0.,1.);
      float floor_=${e===5?".03":e===2?".07":".24"};
      ${e===2?"floor_+=.22*(1.-smoothstep(.10,.16,abs(fract(hkPos.y/.05)-.5)))*(1.-smoothstep(.01,.03,bpx));":""}
      float exact=deep<.034?${e===2||e===5?"mix(.26,.07,deep/.034)":"mix(.55,.30,deep/.034)"}:floor_,mean=mix(${e===2||e===5?".13":".42"},floor_,open);
      c*=mix(1.,mix(mean,exact,near),cover);
    }`}
    outgoingLight=c*bDay;
  }`,r(),s+l);c(o.metal,0),c(o.ribbed,1),c(o.louvre,2),c(o.reveal,3),c(o.screen,4),c(o.grille,5),t.shader(o.steel,"bonham-99-steel",i+`{
    float bend=(bWave(bp*vec2(9.,1.3))-.5)*.34;vec3 r=normalize(sr+vec3(bend,bend*.6,0.));
    vec3 seen=bTown(hkPos,sn,r,.25+bpx);float l=dot(seen,vec3(.3,.55,.15));
    outgoingLight=mix(outgoingLight*.5,mix(vec3(l),seen,.45)*(.22+1.15*smoothstep(.12,.62,l))+.03,.86)*bDay;
  }`,r(),s+l),t.shader(o.mosaic,"bonham-99-mosaic",i+`{
    vec2 q=bp/vec2(.095,.045);float fw=max(fwidth(q.x),fwidth(q.y)),near=1.-smoothstep(.18,.6,fw);
    float broad=1.-smoothstep(.06,.5,bpx);
    vec2 ripple=(vec2(bWave(bp*vec2(3.1,.8)),bWave(bp*vec2(4.3,1.1)+40.))-.5)*.14+(vec2(bWave(bp*vec2(12.,3.5)+9.),bWave(bp*vec2(14.,5.)+70.))-.5)*.07*broad;
    vec2 id=floor(q);ripple+=(vec2(bHash(id),bHash(id+17.))-.5)*.025*near;
    vec3 r=normalize(sr+vec3(sn.z,0.,-sn.x)*ripple.x+vec3(0.,ripple.y,0.));
    // Only the soft outline of the town survives: sky above, darker below, the more so low down in the street.
    float ahead=max(dot(r,sn),.08),line=dot(hkPos,vec3(sn.z,0.,-sn.x))+dot(r,vec3(sn.z,0.,-sn.x))/ahead*30.;
    float roofs=26.+44.*bWave(vec2(line*.055,sn.x*3.+5.)),y=hkPos.y+r.y/ahead*30.;
    vec3 sky=mix(vec3(.52,.55,.62),vec3(.18,.23,.33),smoothstep(-.05,.95,r.y)),town=vec3(.17,.185,.215)*(.8+.5*bWave(vec2(line*.13,y*.05)));
    vec3 back=mix(town,sky,smoothstep(-9.,11.,y-roofs));
    float wall=step(abs(sn.y),.6);
    outgoingLight=mix(outgoingLight*mix(vec3(1.),bDay,.7),back*bDay,(.50+.4*bgraze)*wall);
    vec2 f=abs(fract(q)-.5);outgoingLight*=1.-.3*max(smoothstep(.46,.5,f.x),smoothstep(.43,.5,f.y))*near;
    float d=abs(fract((hkPos.y-bJoint.y)/bJoint.x+.5)-.5)*bJoint.x,w=max(fwidth(hkPos.y),.004);
    outgoingLight*=1.-.62*(1.-smoothstep(.02,.02+w,d))*min(1.,.04/w)*wall;
  }`,r({bJoint:{value:new b.Vector2(f.joint,f.firstJoint)}}),s+l+"uniform vec2 bJoint;"),t.shader(o.party,"bonham-99-party",i+`{
    float lift=abs(fract(hkPos.y/1.35)-.5)*1.35,w=bpx;
    float stain=bWave(bp*vec2(2.4,.16))*.6+bWave(bp*vec2(.5,.5)+8.)*.4;
    outgoingLight*=(.80+.34*stain)*(1.-.28*(1.-smoothstep(.008,.012+w,lift))*min(1.,.02/w))*(1.-.22*smoothstep(1.6,0.,hkPos.y));
  }`,r(),s+l),t.shader(o.stone,"bonham-99-stone",i+`{
    vec2 g=hkPos.xz;float w=max(length(fwidth(g)),.001),joint=abs(fract((g.x+3.48)/1.493+.5)-.5)*1.493;
    float grain=bWave(g*vec2(1.6,34.))*.6+bWave(g*vec2(5.,90.)+7.)*.4;
    outgoingLight*=(.84+.3*mix(.5,grain,1.-smoothstep(.02,.08,w)))*(.94+.12*bWave(g*1.7))*(1.-.55*(1.-smoothstep(.003,.005+w,joint))*min(1.,.012/w));
  }`,r(),s+l);const x=`{
    float ahead=max(dot(r,sn),.05),x=hkPos.x+r.x/ahead*13.,y=hkPos.y+r.y/ahead*13.,w=.03+bpx,bay=floor(x/3.3),f=fract(x/3.3)*3.3,a=bHash(vec2(bay,5.));
    vec3 shop=a<.4?vec3(.15,.155,.16)*(.93+.12*step(.5,fract(y/.24))):a<.7?mix(vec3(.05,.06,.065),vec3(.36,.31,.23),smoothstep(.75-w,.75+w,y)*smoothstep(2.7+w,2.7-w,y)*(.45+.55*bHash(vec2(floor(f/.55),floor(y/.65)+bay)))):vec3(.07,.085,.09);
    float pier=smoothstep(.42+w,.42-w,f),sign=smoothstep(3.15-w,3.15+w,y);
    shop=mix(shop,vec3(.40,.39,.36),pier);shop=mix(shop,mix(vec3(.12,.13,.14),vec3(.42,.40,.35),bHash(vec2(bay,8.))),sign);
    seen=mix(seen,shop,smoothstep(-w,w,y)*smoothstep(4.4+w,4.4-w,y));
  }`;return{day:p,overRooms(a){const e=a.onBeforeCompile,m=a.customProgramCacheKey();a.onBeforeCompile=(n,w)=>{e.call(a,n,w),n.uniforms.rDay={value:0},Object.assign(n.uniforms,r()),n.fragmentShader=s+n.fragmentShader.replace("#include <opaque_fragment>",i+h(".62",v,"1.78,3.219")+`
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>m+"-bonham-99"},clear(a){t.shader(a,"bonham-99-clear",i+h(".40",x+"k*=mix(.3,1.,bDay.r);float a=mix(diffuseColor.a,1.,k);outgoingLight=(outgoingLight*diffuseColor.a*(1.-k)+seen*.8*bDay*k)/a;diffuseColor.a=a;","9.,9.",.004),r(),s+l)}}};
;
window.Bonham99Plan={podium:{left:-6.05,right:6.12,edge:6.25,front:6.72,top:13.1,open:[-3.48,1],lintel:12.85,screen:5.37,doors:3.72,rows:[0,2.98,4.41,8.77,13.1]},tower:{left:-5.36,right:5.55,front:6.72,step:1.33,west:-6.17,east:5.62,back:-6.71,box:-1.4},sill:14.1,storey:3.219,floors:28,glass:2.245,roof:104.6,shoulder:105.13,crown:113.5,bays:[0,1.98,3.73,5.47,7.24,8.98,10.91],side:[0,1.97,3.69,5.39],wide:5,joint:6.438,firstJoint:97.7,slot:[-4.55,-3],fin:.7},window.buildBonham99=N=>{const y=window.THREE,H=N==="map",i=window.Bonham99Plan,I=new y.Group,R=window.makeHKFinishes(I,N),K=e=>{const s=new y.Group;return s.name="bonham-99_"+e,I.add(s),s},h=K("podium"),u=K("tower"),E=K("roof"),_=K("ground"),k=(e,s,a=0,c={})=>new y.MeshStandardMaterial({color:e,roughness:s,metalness:a,...c}),r={metal:k("#a3a4a6",.5,.2),ribbed:k("#a09d9b",.5,.2),louvre:k("#a09d9b",.5,.2),screen:k("#a3a4a6",.5,.2),grille:k("#a3a4a6",.5,.2),reveal:k("#8b8987",.5,.1),soffit:k("#77716c",.5,.2,{emissive:"#524a3f",emissiveIntensity:.8}),gap:k("#1d1c1b",.9),mosaic:k("#6e7075",.3,.1),frame:k("#3a4347",.45,.4),pane:k("#3f666d",.12,.1),spandrel:k("#2f4c55",.14,.1),black:new y.MeshPhysicalMaterial({color:"#0b0d0f",roughness:.5,specularIntensity:0}),steel:k("#c4c6c7",.22,.5),deck:k("#d3d0c8",.88),coping:k("#e2e0da",.8),plant:k("#5b5f60",.7,.2),concrete:k("#a3a19c",.9),party:k("#8f8d88",.95),stone:k("#6d6c69",.8)},$=new y.BoxGeometry(1,1,1),T=new Map,n=(e,s,a,c,f,l,g,p)=>{const m=e.name+s.uuid;T.has(m)||T.set(m,{g:e,m:s,list:[]}),T.get(m).list.push(new y.Matrix4().makeScale(c-a,l-f,p-g).setPosition((a+c)/2,(f+l)/2,(g+p)/2))},j=new Map,z=(e,s,a,c,f)=>{const l=e.name+s.uuid;j.has(l)||j.set(l,{g:e,m:s,p:[],i:[],uv:[]});const g=j.get(l),p=g.p.length/3;for(const[m,v]of[[0,0],[1,0],[1,1],[0,1]])g.p.push(a[0]+c[0]*m+f[0]*v,a[1]+c[1]*m+f[1]*v,a[2]+c[2]*m+f[2]*v),g.uv.push(m,v);g.i.push(p,p+1,p+2,p,p+2,p+3)},q=window.Bonham99Surfaces({T:y,hk:R,M:r,K:i}),o=i.podium,[b,w]=o.open,d=o.front;for(const[e,s]of[[o.left+.03,b-.06],[w+.06,o.right-.03]])n(h,r.gap,e,s,0,o.top-.03,d-6.6,d-.05);for(const[e,s]of[[-o.edge,o.left+.03],[o.right-.03,o.edge]])n(h,r.party,e,s,0,o.top-.03,d-6.6,d-.52);n(h,r.gap,b-.06,w+.06,o.lintel+.02,o.top-.03,o.screen-.2,d-.09),n(h,r.gap,b-.06,w+.06,8.9,o.lintel+.1,d-6.6,o.screen-.12);for(const[e,s,a]of[[-o.edge+.02,b,0],[w,o.edge-.02,0],[b,w,3.2]])n(h,r.party,e,s,a,o.top-.03,i.tower.back,d-6.55);n(h,r.party,b,w,0,3.2,i.tower.back,-3),n(h,r.party,-2.6,o.edge-.02,0,4.9,-9.15,i.tower.back);for(const[e,s]of[[-o.edge,o.left-.03],[o.right+.03,o.edge]])for(const[a,c]of[[.02,2.86],[2.89,4.29],[4.32,8.6],[8.63,12.85]])n(h,r.metal,e,s,a,c,d-.5,d-.3);for(const[e,s]of[[o.left+.002,o.left+.032],[o.right-.032,o.right-.002]])n(h,r.metal,e,s,.02,o.top-.02,d-.53,d-.081);const ee=[{rib:1,left:[o.left,-5.41,-4.41,b],right:[w,1.8,3.1,4.42,5.5,o.right]},{rib:1,left:[o.left,-5.38,-4.39,b],right:[w,3.12,o.right]},{rib:0,left:[o.left,-5.505,-4.89,b],right:[w,2.38,3.65,4.38,4.89,o.right]},{rib:0,left:[o.left,-4.94,-4.33,b],right:[w,2.31,3.62,4.92,5.55,o.right]}],te=[[-4.19,-3.88,2.2,2.8],[-4.19,-3.88,.95,1.57],[1.61,2.63,3.22,4.17],[3.73,5.25,3.22,4.4]],W=[-5.41,-5.24],C=(e,s,a,c)=>{const f=te.find(g=>g[0]>=e&&g[1]<=s&&g[2]>=a&&g[2]<c);if(!f){c-a>.01&&n(h,r.ribbed,e,s,a,c,d-.08,d);return}const l=Math.min(f[3],c);C(e,s,l,c),n(h,r.ribbed,e,f[0],f[2],l,d-.08,d),n(h,r.louvre,f[0],f[1],f[2],l,d-.08,d),n(h,r.ribbed,f[1],s,f[2],l,d-.08,d),C(e,s,a,f[2])};ee.forEach((e,s)=>[e.left,e.right].forEach(a=>{for(let c=0;c+1<a.length;c++){const f=o.rows[s]+(s?.012:.03),l=o.rows[s+1]-.012,g=e.rib?.005:.009,p=a[c]+(c||a[c]===w?g:0),m=a[c+1]-(c+2<a.length||a[c+1]===b?g:0);e.rib?p<=W[0]+.02&&m>W[1]&&!s?(C(W[1],m,f,l),n(h,r.reveal,p-.012,W[1],f,2.79,d-.08,d-.045)):C(p,m,f,l):n(h,r.metal,p,m,f,l,d-.08,d)}}));const A=[.02,1.45,...o.rows.slice(1,4),o.lintel];for(let e=0;e+1<A.length;e++){const s=A[e]<4.4?o.doors:o.screen;n(h,r.reveal,b-.06,b,A[e]+.01,A[e+1]-.01,s-.05,d-.002),n(h,r.reveal,w,w+.06,A[e]+.01,A[e+1]-.01,s-.05,d-.002)}for(const[e,s]of[[b-.06,b],[w,w+.06]])n(h,r.reveal,e,s,4.42,4.56,o.doors,o.screen-.05);const Q=(w-b)/4;for(let e=0;e<4;e++){const s=b+e*Q+.006,a=b+(e+1)*Q-.006;n(h,r.soffit,s,a,o.lintel,o.lintel+.03,o.screen,d-.07),n(h,r.soffit,s,a,4.545,4.555,o.doors,o.screen+.03);for(const[c,f]of[[4.51,5.56],[7.87,8.85],[8.87,o.lintel-.01]])n(h,r.screen,s,a,c,f,o.screen-.05,o.screen)}for(let e=0;e<3;e++)n(h,r.metal,b+e*(w-b)/3+.01,b+(e+1)*(w-b)/3-.01,o.lintel,o.top,d-.07,d-.005);n(h,r.grille,b,w,5.57,7.86,o.screen-.05,o.screen),n(h,r.metal,b,w,6.36,6.42,o.screen-.02,o.screen+.004),H&&z(h,r.black,[b,0,o.doors],[w-b,0,0],[0,4.55,0]),n(h,r.steel,-2.25,-2.13,.17,3.13,o.doors-.03,o.doors+.05),n(h,r.steel,-.36,-.24,.17,3.13,o.doors-.03,o.doors+.05),n(_,r.stone,b,w,0,.17,o.doors-.05,o.doors+1.1),z(_,r.stone,[b,.012,d-.02],[w-b,0,0],[0,.158,o.doors+1.1-d+.02]);const t=i.tower,O=e=>i.sill+i.storey*e,F=i.floors-1;for(const[e,s]of[[-6.2,t.left-.05],[t.right+.05,6.2]])n(h,r.pane,e,s,o.top,o.top+.92,d-.42,d-.4);const P={o:[t.left,t.front],a:[1,0],n:[0,1],marks:i.bays},L={o:[t.left,t.front],a:[0,-1],n:[-1,0],marks:i.side},U={o:[t.right,t.front],a:[0,-1],n:[1,0],marks:i.side},D=(e,s,a=0)=>[e.o[0]+e.a[0]*s+e.n[0]*a,e.o[1]+e.a[1]*s+e.n[1]*a],J=(e,s,a,c,f,l)=>{const g=s===U||s===P?1:-1,[p,m]=g>0?[a,c]:[c,a],v=D(s,p),Z=D(s,m);z(u,e,[v[0],f,v[1]],[Z[0]-v[0],0,Z[1]-v[1]],[0,l-f,0])},x=(e,s,a,c,f,l,g,p)=>{const m=D(s,a,g),v=D(s,c,p);n(u,e,Math.min(m[0],v[0]),Math.max(m[0],v[0]),f,l,Math.min(m[1],v[1]),Math.max(m[1],v[1]))},G=o.top+.12,oe=[P,L,U];for(const e of oe){const s=e.marks.length-1;for(let a=0;a<=F;a++){const c=e===P||a>F-i.wide?s:1,f=O(a),l=f+i.glass,g=a===F?i.roof:O(a+1);for(let p=0;p<c;p++){if(e===L&&!a){x(r.metal,e,.03,.85,G,l,-.05,0),x(r.gap,e,.85,1.94,G,l,-.05,-.03);for(let m=G+.05;m<l-.05;m+=H?.3:.1)x(r.metal,e,.88,1.91,m,m+(H?.2:.045),-.03,0);J(r.spandrel,e,0,e.marks[1],l,g);continue}J(r.pane,e,e.marks[p],e.marks[p+1],f,l),J(r.spandrel,e,e.marks[p],e.marks[p+1],l,g),a||J(r.spandrel,e,e.marks[p],e.marks[p+1],G,f)}for(const p of e===L&&!a?[l]:[f,l])x(r.frame,e,0,e.marks[c],p-.018,p+.018,-.03,.05)}if(e.marks.forEach((a,c)=>{const f=e===P||c<2?G:O(F-i.wide+1);x(r.frame,e,c===s&&e!==P?a-.09:Math.max(0,a-.02),c===s&&e!==P?a-.05:Math.min(e.marks[s],a+.02),f,i.roof,-.03,.054)}),x(r.frame,e,0,e.marks[s],i.roof-.02,i.roof+.05,-.18,.06),e===P)x(r.metal,e,0,e.marks[s],o.top+.02,G,-.2,-.02);else{const a=O(F-i.wide+1);x(r.mosaic,e,e.marks[1]+.03,e.marks[s]+.05,o.top-.05,a-.16,-.4,0),x(r.coping,e,e.marks[1]+.03,e.marks[1]+.08,o.top,a-.16,-.02,.02),x(r.frame,e,e.marks[1],e.marks[s],a-.16,a-.03,-.03,.03)}}n(u,r.gap,t.left+.45,t.right-.45,o.top-.1,i.roof-1.1,t.step-.1,t.front-.45);const M=.22,[S,V]=i.slot,B=i.roof-1.05;n(u,r.mosaic,t.west,t.east,o.top-.05,B,t.box,t.step),n(u,r.mosaic,t.west,t.west+M,B,i.shoulder,t.box,t.step),n(u,r.mosaic,t.east-M,t.east,B,i.shoulder,t.box,t.step),n(u,r.mosaic,t.west,t.east,o.top-.05,i.crown-1,t.back+1,t.box),n(u,r.mosaic,V,t.east,o.top-.05,i.crown-1,t.back,t.back+1),n(u,r.mosaic,t.west,S,o.top-.05,i.crown-1,t.back,t.back+1),n(u,r.mosaic,S-.16,S,o.top-.05,i.crown,t.back-i.fin,t.back);for(const[e,s,a,c]of[[t.west,t.east,t.box-M,t.box],[t.west,S,t.back,t.back+M],[V,t.east,t.back,t.back+M],[t.west,t.west+M,t.back+M,t.box-M],[t.east-M,t.east,t.back+M,t.box-M]])n(u,r.mosaic,e,s,i.crown-1,i.crown,a,c);n(u,r.gap,S,V,o.top,i.crown-1.4,t.back+.9,t.back+.95),n(u,r.gap,V-.07,V-.06,o.top,i.crown-1.4,t.back+.06,t.back+.9);for(const e of[108.6,102.4,99.2,83.1,79.9]){n(u,r.concrete,S+.05,V-.02,e+1.2,e+1.3,t.back+.2,t.back+.9);for(const s of[t.back-.45,t.back+.3])n(u,r.concrete,S+.02,V+.3,e,e+.08,s,s+.08);n(u,r.concrete,V+.22,V+.3,e,e+.08,t.back-.45,t.back)}for(let e=8;e<=F;e++)n(u,r.frame,t.east-.1,t.east+.05,O(e)+.75,O(e)+1.35,-3.1,-2.75);n(E,r.deck,t.left+.05,t.right-.05,B-.1,B+.07,t.box+.05,t.front-.05),n(E,r.coping,t.left+.04,t.right-.04,B,i.roof-.03,t.front-.4,t.front-.04);for(const[e,s]of[[t.left+.04,t.left+.36],[t.right-.36,t.right-.04]])n(E,r.coping,e,s,B,i.roof-.03,t.step,t.front-.4);n(E,r.deck,t.west+M,t.east-M,i.crown-1.02,i.crown-.94,t.back+.5,t.box-M);for(const e of[-3.1,-5.3])n(E,r.concrete,t.west+1.2,t.east-1,i.crown-.95,i.crown-.35,e,e+.5);const X=[[-3.9,3.6],[-1.9,3.6],[.5,3.6],[2.9,3.6],[-2.2,.6],[2.2,.6]];for(const[e,s]of X)n(E,r.plant,e-.6,e+.6,B+.15,B+1.2,s-.45,s+.45);let Y=()=>{};H||(Y=window.Bonham99Close({T:y,hk:R,K:i,M:r,root:I,podium:h,tower:u,roof:E,ground:_,box:n,sheet:z,std:k,surfaces:q,door:W,units:X,deck:B,studio:!N}));for(const{g:e,m:s,list:a}of T.values()){const c=new y.InstancedMesh($,s,a.length);a.forEach((f,l)=>c.setMatrixAt(l,f)),c.castShadow=c.receiveShadow=!0,e.add(c)}for(const{g:e,m:s,p:a,i:c,uv:f}of j.values()){const l=new y.BufferGeometry;l.setAttribute("position",new y.Float32BufferAttribute(a,3)),l.setAttribute("uv",new y.Float32BufferAttribute(f,2)),l.setIndex(c),l.computeVertexNormals(),e.add(new y.Mesh(l,s))}return Y(),I.userData.detailViews={orbit:{target:[0,56,0],theta:-.62,phi:1.36,span:124,frameWidth:46},street:{target:[-.6,7.4,d],theta:-.12,phi:1.72,distance:15.5,fieldOfView:62,mobile:{distance:18}},entrance:{target:[-1.24,2.3,o.doors],theta:.22,phi:1.63,distance:7.6,fieldOfView:52},corner:{target:[-2.2,91,1],theta:-.72,phi:1.86,distance:44,fieldOfView:38},roof:{target:[0,104,0],theta:-.55,phi:.72,span:32,frameWidth:26},rear:{target:[0,82,-6],theta:3.62,phi:1.9,distance:62,fieldOfView:50},night:{target:[-1.6,90,1],theta:-.66,phi:1.98,distance:48,fieldOfView:44,exposure:.8,lightScale:[.16,.14,.12]}},R.finish(),I};
