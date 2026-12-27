window.buildStreetBlocks=function(U){const w=window.THREE,ve=window.HK_BLOCK_DATA[U],j=new w.Group,G=[],oe=[],te=[],ae=[],ne=[],re=[],V=[],A=new w.Color,I=c=>(A.set("#"+c),[A.r,A.g,A.b]),P=window.HK_STREET_FRONTS?.[U],pe=(P?.cuts??[]).map(([c,h,n,M,x=1e3])=>[...[[c,h],[n,M]].map(([g,S])=>[P.origin[0]+g*P.along[0]+S*P.along[1],P.origin[1]+g*P.along[1]-S*P.along[0]]),x]),de=(c,h)=>pe.find(([n,M])=>[[c,h],[h,c]].some(([x,g])=>Math.hypot(x.x-n[0],x.y-n[1])<.2&&Math.hypot(g.x-M[0],g.y-M[1])<.2))?.[2]??0;let W;const H=(c,h,n,M,x,g,S,_,q,p=W.kind)=>(G.push(c,h,n),oe.push(M,x,g),te.push(S,_,q,W.h),ae.push(p,W.floor,W.bay,W.seed),ne.push(...p===9?W.roof:p===8?W.plant:W.wall),re.push(...W.glass,W.foot),G.length/3-1);function N(c,h,n,M,x,g,S,_=1){const q=n-c,p=M-h,u=Math.hypot(q,p);if(u<.05)return;const d=p/u*_,f=-q/u*_,R=H(c,x,h,d,0,f,0,x,u,S),K=H(n,x,M,d,0,f,u,x,u,S),E=H(n,g,M,d,0,f,u,g,u,S),m=H(c,g,h,d,0,f,0,g,u,S);_>0?V.push(R,E,K,R,m,E):V.push(R,K,E,R,E,m)}function C(c,h,n,M,x,g,S,_,q=8){const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([d,f])=>[c+d*n/2*x-f*M/2*g,h+d*n/2*g+f*M/2*x]);for(let d=0;d<4;d++)N(...p[d],...p[(d+1)%4],S,_,q);const u=p.map(([d,f])=>H(d,_,f,0,1,0,d,f,9,8));V.push(u[0],u[2],u[1],u[0],u[3],u[2])}const ue=c=>()=>{c=Math.imul(c^c>>>15,2246822519)+2654435769|0;const h=Math.imul(c^c>>>13,3266489917);return((h^h>>>16)>>>0)/4294967296};for(const[c,h,n,M,x,g,S,_,q]of ve){const p=[],u=q[0];for(let e=0;e<u.length;e+=2)p.push(new w.Vector2(u[e]/10,u[e+1]/10));w.ShapeUtils.area(p)<0&&p.reverse();const d=q.slice(1).map(e=>{const o=[];for(let l=0;l<e.length;l+=2)o.push(new w.Vector2(e[l]/10,e[l+1]/10));return w.ShapeUtils.area(o)>0&&o.reverse(),o}),f=ue((c+Math.round(h*10))%2147483647|0),R=h>0?h:4.4,K=Math.max(1,h>0?M:M-1);W={kind:x,h:n,foot:h>0?h:0,floor:Math.max(2.5,(n-R)/Math.max(1,Math.round((n-R)/Math.max(2.5,Math.min(5,(n-R)/K))))),bay:[1.45,1.5,2.5+f()*.9,3.2+f()*1.2,4,7.5][x]??3,seed:f()*100,wall:I(g),glass:I(S),roof:I(_),plant:I(_).map((e,o)=>e*.45+I(g)[o]*.55)};let E=0,m=1,k=0;p.forEach((e,o)=>{const l=p[(o+1)%p.length],i=e.distanceTo(l);i>E&&(E=i,m=(l.x-e.x)/i,k=(l.y-e.y)/i)});const Z=n>9?1.1:.5;for(const e of[p,...d]){const o=e.length;for(let i=0;i<o;i++){const y=e[i],L=e[(i+1)%o],F=h>0?h:de(y,L);F<n&&N(y.x,y.y,L.x,L.y,F,n+Z,x)}const l=e.map((i,y)=>{const L=e[(y+o-1)%o],F=e[(y+1)%o],t=new w.Vector2().subVectors(i,L).normalize(),r=new w.Vector2().subVectors(F,i).normalize(),s=new w.Vector2(-t.y-r.y,t.x+r.x),a=Math.max(.5,s.lengthSq()/2);return new w.Vector2(i.x+s.x*.25/a,i.y+s.y*.25/a)});for(let i=0;i<o;i++){const y=(i+1)%o,L=e[i],F=e[y],t=l[y],r=l[i];N(r.x,r.y,t.x,t.y,n,n+Z,8,-1);const s=[L,F,t,r].map(a=>H(a.x,n+Z,a.y,0,1,0,a.x,a.y,9,8));V.push(s[0],s[2],s[1],s[0],s[3],s[2])}}const $=G.length/3;for(const e of[p,...d])for(const o of e)H(o.x,n,o.y,0,1,0,o.x*m+o.y*k,o.y*m-o.x*k,9,9);for(const[e,o,l]of w.ShapeUtils.triangulateShape(p,d))V.push($+e,$+l,$+o);if(h>0&&h<9){const e=G.length/3;for(const o of[p,...d])for(const l of o)H(l.x,h,l.y,0,-1,0,l.x,l.y,9,8);for(const[o,l,i]of w.ShapeUtils.triangulateShape(p,d))V.push(e+o,e+l,e+i)}const ee=(e,o)=>{let l=!1,i=1e9;for(const y of[p,...d])for(let L=0,F=y.length-1;L<y.length;F=L++){const t=y[L],r=y[F];t.y>o!=r.y>o&&e<(r.x-t.x)*(o-t.y)/(r.y-t.y)+t.x&&(l=!l);const s=r.x-t.x,a=r.y-t.y,v=Math.max(0,Math.min(1,((e-t.x)*s+(o-t.y)*a)/(s*s+a*a||1)));i=Math.min(i,Math.hypot(e-t.x-s*v,o-t.y-a*v))}return l?i:-i},se=p.map(e=>e.x),ie=p.map(e=>e.y),le=Math.min(...se),me=Math.max(...se),ce=Math.min(...ie),xe=Math.max(...ie),T=[];for(let e=0;e<60;e++){const o=le+(me-le)*f(),l=ce+(xe-ce)*f(),i=ee(o,l);i>1.3&&T.push([i,o,l])}if(T.sort((e,o)=>o[0]-e[0]),T.length&&n>12&&x!==5){const e=T[0][0],o=f(),l=e<3?o<.55?4:1:o<.26?0:o<.48?1:o<.7?2:o<.88?3:4,i=[],y=(t,r,s,a,v,b)=>(C(r,s,a,v,m,k,n,n+b),i.push([r,s,Math.hypot(a,v)/2]),n+b),L=T.find(([t])=>t>e*.35&&t<e*.65)??T[0];if(l===0){const[t,r,s]=T[0],a=Math.min(t*1.2,9),v=Math.min(t*1.45,13),b=y(t,r,s,v,a,2.8+f()*2.2);t>3&&C(r-v*.18*m,s-v*.18*k,v*.42,a*.62,m,k,b,b+1.6+f())}if(l===1){const[t,r,s]=L,a=Math.min(t*1.3,6),v=y(t,r,s,a*(.9+f()*.4),a,3.4+f()*2.6);f()<.6&&C(r,s,a*.5,a*.5,m,k,v,v+1.8)}if(l===2){let t=0,r=T[0];const s=(v,b)=>{let z=0;for(;z<16&&ee(v+m*(z+1),b+k*(z+1))>1.2&&ee(v-m*(z+1),b-k*(z+1))>1.2;)z++;return z};for(const v of T.slice(0,8)){const b=s(v[1],v[2]);b>t&&(t=b,r=v)}const a=Math.min(r[0]*.95,5.5);y(r[0],r[1],r[2],Math.max(a,t*1.7),a,2.6+f()*1.6)}if(l===3){const[t,r,s]=T[0],a=Math.min(t*1.25,14),v=Math.min(t*1.4,18),b=2.6+f()*1.6,z=.18;for(const O of[-1,1])C(r-O*a/2*k,s+O*a/2*m,v,z,m,k,n,n+b),C(r+O*v/2*m,s+O*v/2*k,z,a,m,k,n,n+b);for(let O=0;O<4;O++){const fe=(O%2?.24:-.24)*v,he=(O<2?.24:-.24)*a;C(r+fe*m-he*k,s+fe*k+he*m,v*.28,a*.28,m,k,n,n+b*(.45+.4*f()))}i.push([r,s,Math.hypot(v,a)/2])}if(l===4){const[t,r,s]=L,a=Math.min(2.2+f(),t*1.2);y(t,r,s,a*1.3,a,2.4+f()*.5)}const F=Math.floor((l===4?1:2)+f()*(1+e/3));for(const[t,r,s]of T.slice(1)){if(i.length>F)break;const a=Math.min(.7+f()*1.7,t*.8);i.some(([v,b,z])=>Math.hypot(v-r,b-s)<z+a)||(i.push([r,s,a]),C(r,s,a*(1.1+f()*.9),a*(.7+f()*.6),m,k,n+.25,n+1+f()*1.3))}}}const J=new w.Vector3,Q={value:1},X=new w.MeshStandardMaterial({color:"#ffffff",roughness:.85,metalness:0});X.customProgramCacheKey=()=>"hk-blocks",X.onBeforeCompile=c=>{c.uniforms.hkEye={value:J},c.uniforms.hkIn=Q,c.vertexShader=`attribute vec4 wall;attribute vec4 look;attribute vec3 tint;attribute vec4 pane;varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;
`+c.vertexShader.replace("#include <project_vertex>",`vWall=wall;vLook=look;vTint=tint;vPane=pane.rgb;vFoot=pane.w;vOut=normal;vWorld=(modelMatrix*vec4(position,1.)).xyz;
#include <project_vertex>`),c.fragmentShader=`varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;uniform vec3 hkEye;uniform float hkIn;
      float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
      float n3(vec2 p){return .5*n1(p)+.3*n1(p*2.7+9.)+.2*n1(p*6.1+31.);}
      // 1 inside lo..hi, with an edge one pixel wide.
      float span(float x,float lo,float hi,float a){return smoothstep(lo-a*.5,lo+a*.5,x)*(1.-smoothstep(hi-a*.5,hi+a*.5,x));}
      vec3 hkGlow;float hkMirror;
      // What a pane returns: open sky above, the buildings opposite below.
      // From far away (soft = 1) a whole wall returns one direction, so the skyline opposite is averaged.
      vec3 sky(vec3 r,float soft){
        float turn=atan(r.z,r.x)*9.,line=mix(.10+.34*h1(vec2(floor(turn),3.))+.10*h1(vec2(floor(turn*2.7),8.)),.30,soft),blur=mix(.03,.34,soft),far=smoothstep(line+blur,line-blur,r.y);
        vec3 c=mix(vec3(.50,.58,.63),vec3(.17,.30,.45),smoothstep(0.,.75,r.y));
        float rows=mix(.75+.25*step(.45,fract(r.y*38.)),.89,soft);
        return mix(c,vec3(.16,.17,.17)*mix(.6+.8*h1(vec2(floor(turn),5.)),1.,soft)*rows,far*.85);
      }
      vec3 facade(vec3 ray,out float rough){
        float u=vWall.x,v=vWall.y,L=vWall.z,H=vWall.w,kind=vLook.x,fh=vLook.y,seed=vLook.w;
        rough=.88;hkGlow=vec3(0.);hkMirror=0.;
        vec2 at=vec2(u+seed*7.,v);float px=max(fwidth(u),fwidth(v)),near=smoothstep(.10,.015,px);
        float broad=n3(at*vec2(.05,.03)+seed),grain=n3(at*vec2(1.3,.9));
        // Rain runs down from every ledge; the top and the foot of a wall are the dirtiest.
        float run=n1(vec2(u*1.9+seed,v*.05))*n1(vec2(u*.55,v*.02+seed)),dirt=run*.55+.25*smoothstep(H*.72,H+1.,v)*run+.22*smoothstep(7.,0.,v);
        vec3 body=vTint*(.86+.24*broad)*(.95+.10*grain);body*=kind>3.5&&kind<8.5?vec3(1.15,1.,.83):vec3(1.05,1.,.93);body*=1.-.42*dirt;body=mix(body,vec3(dot(body,vec3(.33)))*vec3(1.02,1.,.95),.25*dirt);
        if(kind>8.5){ // roof: slabs or paint, ponding stains, no pattern far away
          vec2 p=vec2(u,v);float pond=smoothstep(.55,.75,n3(p*.16+seed));vec2 f=abs(fract(p/2.4)-.5)*2.4;float j=(1.-smoothstep(.02,.02+px,1.2-max(f.x,f.y)))*smoothstep(.35,.08,px);
          rough=.95;return vTint*(.72+.42*n3(p*.09+seed))*(1.-.22*pond)*(1.-.10*j)*(.93+.14*n3(p*1.7));}
        if(kind>7.5){float louvre=.86+.14*step(.5,fract(v*4.));rough=.8;return body*mix(1.,louvre,near*step(.5,h1(vec2(seed,2.)))*step(abs(vOut.y),.5));}
        float edge=min(u,L-u);
        if(kind>3.5&&kind<4.5||L<2.2)return body;
        float street=vFoot>.1?vFoot:kind>4.5?0.:4.4,margin=kind<.5?.12:min(.8,L*.08),n=max(1.,floor((L-2.*margin)/vLook.z+.5)),b=(L-2.*margin)/n;
        vec3 t=normalize(cross(vOut,vec3(0.,1.,0.)));float into=max(.08,-dot(ray,vOut));vec2 slope=vec2(dot(ray,t),ray.y)/into;
        vec3 refl=reflect(ray,vOut);float fres=.05+.95*pow(1.-into,5.);
        if(v<street&&vFoot<.1){ // street floor: columns, a plain fascia, glass with light behind
          float bays=max(1.,floor(L/4.6+.5)),w=L/bays,c=fract(u/w),i=floor(u/w),a=fwidth(u)/w;float open=span(c,.07,.93,a)*span(v,.25,3.25,fwidth(v));
          float shut=step(kind>1.5?.45:.80,h1(vec2(i+seed,1.)));vec2 q=vec2(fract((u+slope.x*2.5)/w),v+slope.y*2.5);
          // Behind the glass: a lit wall with shelves of goods up to head height, a door every third pane.
          vec2 z=vec2(q.x*w,q.y),g=floor(z/vec2(.42,.40)),gf=fract(z/vec2(.42,.40));float soft=smoothstep(.02,.10,px),one=h1(g+seed+i*7.);
          vec3 back=vec3(.34,.29,.22)*(.55+.6*h1(vec2(i,seed))),ware=mix(vec3(.26,.22,.17),vec3(.07,.075,.085),one)*(.5+.9*h1(g+3.+i));ware=mix(back*.45,ware,step(gf.y,.45+.4*one)*step(.05,gf.x));
          vec3 room=mix(back,mix(ware,back*.5,soft),step(z.y,2.0)*step(.3,h1(vec2(i,seed+5.))))*(.45+.55*smoothstep(0.,2.6,q.y));
          vec3 inside=mix(room,vec3(.30,.31,.31)*(.8+.2*step(.5,fract(v*9.))),shut);
          inside=mix(inside,sky(refl,0.),(1.-shut)*clamp(fres+.08,0.,.7));hkGlow=room*.35*open*(1.-shut);
          float pane=fract(c*3.),fr=1.-span(pane,.03,.97,a*3.)*span(v,.38,3.18,fwidth(v));inside=mix(inside,vec3(.10,.10,.105),fr*(1.-shut)*.9);rough=mix(.8,.25,open*(1.-shut));vec3 fascia=mix(body,vec3(.20,.20,.20)*(.6+.9*h1(vec2(i+3.,seed))),span(v,3.35,4.15,fwidth(v))*span(c,.03,.97,a));
          return mix(fascia,inside,open)*mix(.8,1.,smoothstep(0.,.5,v));}
        float fx=(u-margin)/b,fy=(v-street)/fh,cx=fract(fx),cy=fract(fy),ax=fwidth(fx),ay=fwidth(fy);vec2 cell=vec2(floor(fx),floor(fy));
        float inner=step(0.,fx)*step(fx,n)*step(v,H-.35)*step(street,v);
        float far=smoothstep(.28,.75,max(ax,ay));   // cells under two pixels melt into their mean
        if(kind>4.5){ // car park: open decks behind a parapet
          float gap=span(cy,.42,.90,ay)*inner;vec3 deck=vec3(.035)+vec3(.10,.095,.08)*smoothstep(.95,.6,cy);return mix(body,mix(deck,body*.5,step(.93,cx)),mix(gap,.45,far));}
        // lo/hi of the glass in a cell, how deep it sits, and how far a slab edge shows.
        vec2 lo=vec2(.03,.02),hi=vec2(.97,.98);float deep=.05,share=.92;
        if(kind>.5){lo=vec2(-.1,.30);hi=vec2(1.1,.86);deep=.22;share=.56;}
        if(kind>1.5){float wide=.62+.22*h1(vec2(seed,4.));lo=vec2(.5-wide*.5,.30);hi=vec2(.5+wide*.5,.84);deep=.24;share=wide*.54;}
        if(kind>2.5){lo=vec2(.17,.22);hi=vec2(.83,.97);deep=.40;share=.50;}
        float open=span(cx,lo.x,hi.x,ax)*span(cy,lo.y,hi.y,ay)*inner;
        // Looking past the edge of the opening: the reveal, not the glass.
        vec2 s=vec2(cx,cy)+slope*deep/vec2(b,fh);float clear=span(s.x,lo.x,hi.x,ax)*span(s.y,lo.y,hi.y,ay);
        vec3 reveal=body*(s.y>hi.y?.42:s.y<lo.y?.95:.62);
        // Behind the glass: a dim room, a ceiling with lights, a blind in some of the windows.
        float who=h1(cell+seed),who2=h1(cell*1.7+seed+40.);
        vec2 q=vec2(s.x,s.y)+slope*vec2(1.6/b,1.6/fh);vec3 room=mix(vec3(.028,.032,.036),vec3(.10,.10,.092),smoothstep(.55,1.2,q.y))*(kind<.5?.85+.3*who:.6+.9*who);
        float along=h1(vec2(floor(cell.x/5.+seed),cell.y)+seed);float blind=kind<.5?step(.86,along)*step(1.-.55*along*who2-.2,s.y):step(.52,who)*step(1.-.75*who2,s.y);room=mix(room,vec3(.40,.39,.36)*(.55+.5*who2)*(.88+.12*step(.5,fract(s.y*fh*11.))*near),blind*.8);
        float lit=step(.90,who2)*step(.8,fract(q.y));room+=vec3(.55,.50,.40)*lit*.5;
        vec3 mullion=kind<.5?mix(vPane*.6,vec3(.30,.31,.32),.4):vec3(.16,.165,.17);
        float frame=1.-span(s.x,lo.x+.045,hi.x-.045,ax)*span(s.y,lo.y+.03,hi.y-.03,ay);
        if(kind>.5&&kind<1.5)frame=max(1.-span(s.y,lo.y+.03,hi.y-.03,ay),1.-span(cx,.02,.98,ax));
        if(kind>1.5&&kind<2.5)frame=max(frame,span(s.x,.485,.515,ax));
        float gleam=kind<.5?.64:.24,bent=kind<.5?.014:.05,tilt=(who-.5)*bent;vec3 r=normalize(refl+vec3(tilt,(who2-.5)*bent,-tilt));
        vec3 paned=mix(room*(.35+vPane*1.9),sky(r,far)*(.55+vPane*1.5),clamp(gleam*(.65+.7*vPane.b)+fres,0.,.92));
        if(kind<.5){float slab=1.-span(cy,.20,.985,ay);paned=mix(paned,vPane*.55+sky(r,far)*.25,slab*.75);}   // opaque glass at the slab
        vec3 hole=mix(reveal,mix(paned,mullion,frame*.85),clear);
        hkMirror=open*clear*(1.-frame);rough=mix(.88,.30,hkMirror);
        vec3 outer=body;
        if(kind>.5&&kind<2.5){ // a ledge under the glass with its shadow, and air conditioners on the older walls
          outer*=1.-.28*span(cy,lo.y-.055,lo.y-.005,ay)*span(cx,lo.x-.03,hi.x+.03,ax);outer*=1.-.10*smoothstep(lo.y-.30,lo.y,cy)*step(cy,lo.y)*n1(vec2(u*5.,cell.y));
          if(kind>1.5){float has=step(.45,h1(vec2(seed,9.)))*step(.42,who2);float unit=span(cx,.56,.86,ax)*span(cy,.055,.215,ay)*has*inner;float under=span(cx,.57,.90,ax)*span(cy,.0,.055,ay)*has*inner;
            outer*=1.-.45*under;outer=mix(outer,vec3(.42,.41,.38)*(.65+.5*who)*(.9+.2*(step(.5,fract(cy*fh*14.))-.5)*smoothstep(.02,.008,px)),unit);}
        }
        if(kind>2.5)outer=mix(body*.72,body,max(1.-span(cx,lo.x,hi.x,ax),step(abs(cy-.11),0.)));   // spandrels set back between the piers
        vec3 colour=mix(outer,hole,open);
        vec3 mean=mix(body*(kind>2.5?.85:.95),mix(vec3(.10,.105,.11)*(.4+vPane*1.7),sky(refl,1.)*(.55+vPane*1.5),clamp(gleam+fres,0.,.85)),share*inner);
        rough=mix(rough,.65,far);hkMirror=mix(hkMirror,share*.6,far);
        return mix(colour,mean,far);
      }
      `+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float hkRough;vec3 hkRay=normalize(vWorld-hkEye);diffuseColor.rgb=facade(hkRay,hkRough);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;").replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.25,hkMirror*.85)+hkGlow;
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if(hkIn<1.){float up=step(.5,vOut.y),shade=up>.5?1.2:(.86+.2*dot(vOut.xz,vec2(-.55,-.83)))*mix(.74,1.,clamp(vWall.y/vWall.w,0.,1.));
          vec3 plain=mix(vec3(.0242,.0497,.0685),vec3(.0561,.1070,.1559),min(1.,vWall.w/260.))*shade;gl_FragColor.rgb=mix(linearToOutputTexel(vec4(plain,1.)).rgb,gl_FragColor.rgb,hkIn);}`)};const Y=new w.BufferGeometry,B=(c,h,n)=>Y.setAttribute(c,new w.Float32BufferAttribute(h,n));B("position",G,3),B("normal",oe,3),B("wall",te,4),B("look",ae,4),B("tint",ne,3),B("pane",re,4),Y.setIndex(V);const D=new w.Mesh(Y,X);return D.name="street-blocks",D.castShadow=D.receiveShadow=!0,j.add(D),j.userData.eye=J,j.userData.show=c=>{Q.value=c},P&&j.add(window.buildStreetFronts(U,J,Q)),j};
