window.buildStreetBlocks=function(fe){const w=window.THREE,he=window.HK_BLOCK_DATA[fe],E=new w.Group,G=[],Y=[],Z=[],$=[],ee=[],oe=[],R=[],I=new w.Color,B=f=>(I.set("#"+f),[I.r,I.g,I.b]);let W;const H=(f,p,s,q,k,M,_,z,F,v=W.kind)=>(G.push(f,p,s),Y.push(q,k,M),Z.push(_,z,F,W.h),$.push(v,W.floor,W.bay,W.seed),ee.push(...v===9?W.roof:v===8?W.plant:W.wall),oe.push(...W.glass,W.foot),G.length/3-1);function K(f,p,s,q,k,M,_,z=1){const F=s-f,v=q-p,d=Math.hypot(F,v);if(d<.05)return;const u=v/d*z,l=-F/d*z,P=H(f,k,p,u,0,l,0,k,d,_),D=H(s,k,q,u,0,l,d,k,d,_),C=H(s,M,q,u,0,l,d,M,d,_),m=H(f,M,p,u,0,l,0,M,d,_);z>0?R.push(P,C,D,P,m,C):R.push(P,D,C,P,C,m)}function V(f,p,s,q,k,M,_,z,F=8){const v=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,l])=>[f+u*s/2*k-l*q/2*M,p+u*s/2*M+l*q/2*k]);for(let u=0;u<4;u++)K(...v[u],...v[(u+1)%4],_,z,F);const d=v.map(([u,l])=>H(u,z,l,0,1,0,u,l,9,8));R.push(d[0],d[2],d[1],d[0],d[3],d[2])}const ve=f=>()=>{f=Math.imul(f^f>>>15,2246822519)+2654435769|0;const p=Math.imul(f^f>>>13,3266489917);return((p^p>>>16)>>>0)/4294967296};for(const[f,p,s,q,k,M,_,z,F]of he){const v=[],d=F[0];for(let e=0;e<d.length;e+=2)v.push(new w.Vector2(d[e]/10,d[e+1]/10));w.ShapeUtils.area(v)<0&&v.reverse();const u=F.slice(1).map(e=>{const o=[];for(let h=0;h<e.length;h+=2)o.push(new w.Vector2(e[h]/10,e[h+1]/10));return w.ShapeUtils.area(o)>0&&o.reverse(),o}),l=ve((f+Math.round(p*10))%2147483647|0),P=p>0?p:4.4,D=Math.max(1,p>0?q:q-1);W={kind:k,h:s,foot:p>0?p:0,floor:Math.max(2.5,(s-P)/Math.max(1,Math.round((s-P)/Math.max(2.5,Math.min(5,(s-P)/D))))),bay:[1.45,1.5,2.5+l()*.9,3.2+l()*1.2,4,7.5][k]??3,seed:l()*100,wall:B(M),glass:B(_),roof:B(z),plant:B(z).map((e,o)=>e*.45+B(M)[o]*.55)};let C=0,m=1,y=0;v.forEach((e,o)=>{const h=v[(o+1)%v.length],i=e.distanceTo(h);i>C&&(C=i,m=(h.x-e.x)/i,y=(h.y-e.y)/i)});const N=s>9?1.1:.5;for(const e of[v,...u]){const o=e.length;for(let i=0;i<o;i++){const x=e[i],b=e[(i+1)%o];K(x.x,x.y,b.x,b.y,p,s+N,k)}const h=e.map((i,x)=>{const b=e[(x+o-1)%o],T=e[(x+1)%o],t=new w.Vector2().subVectors(i,b).normalize(),n=new w.Vector2().subVectors(T,i).normalize(),r=new w.Vector2(-t.y-n.y,t.x+n.x),a=Math.max(.5,r.lengthSq()/2);return new w.Vector2(i.x+r.x*.25/a,i.y+r.y*.25/a)});for(let i=0;i<o;i++){const x=(i+1)%o,b=e[i],T=e[x],t=h[x],n=h[i];K(n.x,n.y,t.x,t.y,s,s+N,8,-1);const r=[b,T,t,n].map(a=>H(a.x,s+N,a.y,0,1,0,a.x,a.y,9,8));R.push(r[0],r[2],r[1],r[0],r[3],r[2])}}const Q=G.length/3;for(const e of[v,...u])for(const o of e)H(o.x,s,o.y,0,1,0,o.x*m+o.y*y,o.y*m-o.x*y,9,9);for(const[e,o,h]of w.ShapeUtils.triangulateShape(v,u))R.push(Q+e,Q+h,Q+o);const X=(e,o)=>{let h=!1,i=1e9;for(const x of[v,...u])for(let b=0,T=x.length-1;b<x.length;T=b++){const t=x[b],n=x[T];t.y>o!=n.y>o&&e<(n.x-t.x)*(o-t.y)/(n.y-t.y)+t.x&&(h=!h);const r=n.x-t.x,a=n.y-t.y,c=Math.max(0,Math.min(1,((e-t.x)*r+(o-t.y)*a)/(r*r+a*a||1)));i=Math.min(i,Math.hypot(e-t.x-r*c,o-t.y-a*c))}return h?i:-i},ne=v.map(e=>e.x),re=v.map(e=>e.y),ie=Math.min(...ne),pe=Math.max(...ne),se=Math.min(...re),de=Math.max(...re),S=[];for(let e=0;e<60;e++){const o=ie+(pe-ie)*l(),h=se+(de-se)*l(),i=X(o,h);i>1.3&&S.push([i,o,h])}if(S.sort((e,o)=>o[0]-e[0]),S.length&&s>12&&k!==5){const e=S[0][0],o=l(),h=e<3?o<.55?4:1:o<.26?0:o<.48?1:o<.7?2:o<.88?3:4,i=[],x=(t,n,r,a,c,g)=>(V(n,r,a,c,m,y,s,s+g),i.push([n,r,Math.hypot(a,c)/2]),s+g),b=S.find(([t])=>t>e*.35&&t<e*.65)??S[0];if(h===0){const[t,n,r]=S[0],a=Math.min(t*1.2,9),c=Math.min(t*1.45,13),g=x(t,n,r,c,a,2.8+l()*2.2);t>3&&V(n-c*.18*m,r-c*.18*y,c*.42,a*.62,m,y,g,g+1.6+l())}if(h===1){const[t,n,r]=b,a=Math.min(t*1.3,6),c=x(t,n,r,a*(.9+l()*.4),a,3.4+l()*2.6);l()<.6&&V(n,r,a*.5,a*.5,m,y,c,c+1.8)}if(h===2){let t=0,n=S[0];const r=(c,g)=>{let L=0;for(;L<16&&X(c+m*(L+1),g+y*(L+1))>1.2&&X(c-m*(L+1),g-y*(L+1))>1.2;)L++;return L};for(const c of S.slice(0,8)){const g=r(c[1],c[2]);g>t&&(t=g,n=c)}const a=Math.min(n[0]*.95,5.5);x(n[0],n[1],n[2],Math.max(a,t*1.7),a,2.6+l()*1.6)}if(h===3){const[t,n,r]=S[0],a=Math.min(t*1.25,14),c=Math.min(t*1.4,18),g=2.6+l()*1.6,L=.18;for(const O of[-1,1])V(n-O*a/2*y,r+O*a/2*m,c,L,m,y,s,s+g),V(n+O*c/2*m,r+O*c/2*y,L,a,m,y,s,s+g);for(let O=0;O<4;O++){const le=(O%2?.24:-.24)*c,ce=(O<2?.24:-.24)*a;V(n+le*m-ce*y,r+le*y+ce*m,c*.28,a*.28,m,y,s,s+g*(.45+.4*l()))}i.push([n,r,Math.hypot(c,a)/2])}if(h===4){const[t,n,r]=b,a=Math.min(2.2+l(),t*1.2);x(t,n,r,a*1.3,a,2.4+l()*.5)}const T=Math.floor((h===4?1:2)+l()*(1+e/3));for(const[t,n,r]of S.slice(1)){if(i.length>T)break;const a=Math.min(.7+l()*1.7,t*.8);i.some(([c,g,L])=>Math.hypot(c-n,g-r)<L+a)||(i.push([n,r,a]),V(n,r,a*(1.1+l()*.9),a*(.7+l()*.6),m,y,s+.25,s+1+l()*1.3))}}}const te=new w.Vector3,ae={value:1},U=new w.MeshStandardMaterial({color:"#ffffff",roughness:.85,metalness:0});U.customProgramCacheKey=()=>"hk-blocks",U.onBeforeCompile=f=>{f.uniforms.hkEye={value:te},f.uniforms.hkIn=ae,f.vertexShader=`attribute vec4 wall;attribute vec4 look;attribute vec3 tint;attribute vec4 pane;varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;
`+f.vertexShader.replace("#include <project_vertex>",`vWall=wall;vLook=look;vTint=tint;vPane=pane.rgb;vFoot=pane.w;vOut=normal;vWorld=(modelMatrix*vec4(position,1.)).xyz;
#include <project_vertex>`),f.fragmentShader=`varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;uniform vec3 hkEye;uniform float hkIn;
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
          float shut=step(.80,h1(vec2(i+seed,1.)));vec2 q=vec2(fract((u+slope.x*2.5)/w),v+slope.y*2.5);
          vec3 room=mix(vec3(.05,.045,.04),vec3(.42,.33,.23)*(.5+h1(vec2(i,seed))),smoothstep(.2,2.9,q.y)*.75)*(.6+.4*n1(vec2(q.x*7.+i*5.,q.y*2.)));
          vec3 inside=mix(room,vec3(.30,.31,.31)*(.8+.2*step(.5,fract(v*9.))),shut);
          inside=mix(inside,sky(refl,0.),(1.-shut)*clamp(fres+.08,0.,.7));hkGlow=room*.35*open*(1.-shut);
          rough=mix(.8,.25,open*(1.-shut));vec3 fascia=mix(body,vec3(.20,.20,.20)*(.6+.9*h1(vec2(i+3.,seed))),span(v,3.35,4.15,fwidth(v))*span(c,.03,.97,a));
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
      `+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float hkRough;vec3 hkRay=normalize(vWorld-hkEye);diffuseColor.rgb=facade(hkRay,hkRough);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;").replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.25,hkMirror*.85)+hkGlow;
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if(hkIn<1.){float up=step(.5,vOut.y),shade=up>.5?1.2:(.86+.2*dot(vOut.xz,vec2(-.55,-.83)))*mix(.74,1.,clamp(vWall.y/vWall.w,0.,1.));
          vec3 plain=mix(vec3(.0242,.0497,.0685),vec3(.0561,.1070,.1559),min(1.,vWall.w/260.))*shade;gl_FragColor.rgb=mix(linearToOutputTexel(vec4(plain,1.)).rgb,gl_FragColor.rgb,hkIn);}`)};const J=new w.BufferGeometry,j=(f,p,s)=>J.setAttribute(f,new w.Float32BufferAttribute(p,s));j("position",G,3),j("normal",Y,3),j("wall",Z,4),j("look",$,4),j("tint",ee,3),j("pane",oe,4),J.setIndex(R);const A=new w.Mesh(J,U);return A.name="street-blocks",A.castShadow=A.receiveShadow=!0,E.add(A),E.userData.eye=te,E.userData.show=f=>{ae.value=f},E};
