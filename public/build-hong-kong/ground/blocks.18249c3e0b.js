window.buildStreetBlocks=function(se){const L=window.THREE,qe=window.HK_BLOCK_DATA[se],ee=new L.Group,oe=[],de=[],ve=[],ue=[],pe=[],me=[],ye=[],B=[],re=new L.Color,C=e=>(re.set("#"+e),[re.r,re.g,re.b]),Z=20,te=[new Uint8Array(Z*4)],ze={stone:1,louvres:2,fins:3,brick:4,panels:5,tiles:6},Le={band:1,open:2,louvres:3,glass:4},ae=e=>[0,2,4].map(r=>parseInt(e.slice(r,r+2),16));function xe(e){if(!e)return 0;const r=new Uint8Array(Z*4),o=(a,...n)=>n.forEach((c,m)=>{r[a*4+m]=Math.max(0,Math.min(255,Math.round(c)))}),{window:b={},skin:x,piers:l,plinth:q,belts:t=[],boards:v=[]}=e;if(o(0,(b.lo??0)*255,(b.hi??0)*255,(b.wide??0)*255,(e.dirt??1)*255),x&&o(1,ze[x[0]],(x[1]??1.2)*20,(x[2]??.8)*20,0),r[7]=(e.hue??0)*255,l){const a=(l.from??0)*10,n=(l.to??6e3)*10;o(2,...ae(l.colour),l.every*10),o(3,l.wide*50,a>>8,a&255),o(7,Math.min(255,n>>8),n>>8>255?255:n&255)}return q&&o(4,...ae(q[1]),q[0]*20),e.frame&&o(5,...ae(e.frame),255),o(6,e.ac===void 0?0:1+e.ac*254,e.shops===!1?1:0,v.length,b.split??0),v.slice(0,4).forEach((a,n)=>o(8+n,...ae(a))),t.slice(0,4).forEach(([a,n,c,m="808080"],f)=>{const z=Math.round(a*10);o(12+f*2,z>>8,z&255,(n-a)*10,Le[c]),o(13+f*2,...ae(m))}),te.push(r)-1}const $=window.HK_STREET_FRONTS?.[se],Se=($?.cuts??[]).map(([e,r,o,b,x=1e3])=>[...[[e,r],[o,b]].map(([l,q])=>[$.origin[0]+l*$.along[0]+q*$.along[1],$.origin[1]+l*$.along[1]-q*$.along[0]]),x]),Te=(e,r)=>Se.find(([o,b])=>[[e,r],[r,e]].some(([x,l])=>Math.hypot(x.x-o[0],x.y-o[1])<.2&&Math.hypot(l.x-b[0],l.y-b[1])<.2))?.[2]??0;let j;const D=(e,r,o,b,x,l,q,t,v,a=j.kind)=>(oe.push(e,r,o),de.push(b,x,l),ve.push(q,t,v,j.h),ue.push(a,j.floor,j.bay,j.seed),pe.push(...a===9?j.roof:a===8?j.plant:j.wall),me.push(...j.glass,j.foot),ye.push(a>7?0:j.said),oe.length/3-1);function J(e,r,o,b,x,l,q,t=1,v=null){const a=o-e,n=b-r,c=Math.hypot(a,n);if(c<.05)return;const m=n/c*t,f=-a/c*t,[z,V,F,h,u]=v??[[m,f],[m,f],0,c,c],_=D(e,x,r,z[0],0,z[1],F,x,u,q),S=D(o,x,b,V[0],0,V[1],h,x,u,q),W=D(o,l,b,V[0],0,V[1],h,l,u,q),T=D(e,l,r,z[0],0,z[1],F,l,u,q);t>0?B.push(_,W,S,_,T,W):B.push(_,S,W,_,W,T)}function Q(e,r,o,b,x,l,q,t,v=8){const a=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([c,m])=>[e+c*o/2*x-m*b/2*l,r+c*o/2*l+m*b/2*x]);for(let c=0;c<4;c++)J(...a[c],...a[(c+1)%4],q,t,v);const n=a.map(([c,m])=>D(c,t,m,0,1,0,c,m,9,8));B.push(n[0],n[2],n[1],n[0],n[3],n[2])}function we(e,r,o){if(!r)return e;const b=e.length,x=L.ShapeUtils.area(e),l=[],q=new Map;if(Array.isArray(r))for(const[t,v,a]of r){let n=0;e.forEach((c,m)=>{Math.hypot(c.x-t,c.y-v)<Math.hypot(e[n].x-t,e[n].y-v)&&(n=m)}),q.set(n,a)}for(let t=0;t<b;t++){const v=e[t],a=e[(t+b-1)%b],n=e[(t+1)%b],c=Array.isArray(r)?q.get(t):r,m=v.distanceTo(a),f=v.distanceTo(n),z=new L.Vector2().subVectors(v,a).divideScalar(m||1),V=new L.Vector2().subVectors(n,v).divideScalar(f||1),F=(z.x*V.y-z.y*V.x)*Math.sign(x),h=Math.acos(Math.max(-1,Math.min(1,z.dot(V))));if(!c||F<=0||h<.5||h>2.6){l.push(v);continue}const u=Math.min(o?c:c*Math.tan(h/2),m*.47,f*.47),_=u/Math.tan(h/2),S=new L.Vector2(v.x-z.x*u,v.y-z.y*u),W=new L.Vector2(v.x+V.x*u,v.y+V.y*u);if(o){l.push(S,W);continue}const T=Math.sign(x),R=[S.x-z.y*_*T,S.y+z.x*_*T],G=Math.max(2,Math.ceil(h/.27)),I=Math.atan2(S.y-R[1],S.x-R[0]),Y={};for(let E=0;E<=G;E++){const P=I+h*T*E/G,s=new L.Vector2(R[0]+Math.cos(P)*_,R[1]+Math.sin(P)*_);s.arc=[Y,[Math.cos(P),Math.sin(P)],_*h*E/G,_*h],l.push(s)}}return l}const ie=(e,r)=>e.arc&&r.arc&&e.arc[0]===r.arc[0]?[e.arc[1],r.arc[1],e.arc[2],r.arc[2],e.arc[3]]:null,ge=(e,r)=>e.map((o,b)=>{const x=e.length,l=e[(b+x-1)%x],q=e[(b+1)%x],t=new L.Vector2().subVectors(o,l).normalize(),v=new L.Vector2().subVectors(q,o).normalize(),a=new L.Vector2(-t.y-v.y,t.x+v.x),n=Math.max(.5,a.lengthSq()/2);return new L.Vector2(o.x+a.x*r/n,o.y+a.y*r/n)});function _e(e,r,o,b){const x=(t,v,a)=>{if(!a)return!0;const n=t.distanceTo(v);return((v.y-t.y)*a[0]-(v.x-t.x)*a[1])/n>.8*Math.hypot(...a)},l=j,q=t=>({...l,plant:C(t),roof:C(t),said:0});for(const[t,v,a,n="b9b7af",c]of o.ledges??[]){j=q(n);const m=ge(e,-v);e.forEach((f,z)=>{const V=(z+1)%e.length,F=e[V],h=m[z],u=m[V];if(!(f.distanceTo(F)<.05||!x(f,F,c))){J(h.x,h.y,u.x,u.y,t,t+a,8,1,ie(f,F)),c&&(J(f.x,f.y,h.x,h.y,t,t+a,8),J(u.x,u.y,F.x,F.y,t,t+a,8));for(const[_,S]of[[t+a,1],[t,-1]]){const W=[h,u,F,f].map(T=>D(T.x,_,T.y,0,S,0,T.x,T.y,9,8));S>0?B.push(W[0],W[2],W[1],W[0],W[3],W[2]):B.push(W[0],W[1],W[2],W[0],W[2],W[3])}}})}for(const[t,v]of[[o.fins,!1],[o.bays,!0]])t&&e.forEach((a,n)=>{const c=e[(n+1)%e.length],m=a.distanceTo(c);if(a.arc&&c.arc&&ie(a,c)||m<t.every*.8||!x(a,c,t.facing))return;const f=(c.x-a.x)/m,z=(c.y-a.y)/m,V=z,F=-f,h=Math.max(1,Math.round(m/t.every)),u=t.from??b,_=Math.min(t.to??r,r+30),S=t.wide/2,W=(T,R)=>[a.x+f*T+V*R,a.y+z*T+F*R];j=v?{...l,kind:t.kind??1,wall:t.wall?C(t.wall):l.wall,glass:t.glass?C(t.glass):l.glass,plant:t.wall?C(t.wall):l.wall,foot:u,said:t.words?xe(t.words):l.said,bay:t.words?.window?.bay??l.bay}:q(t.colour);for(let T=0;T<(v?h:h+1);T++){const R=v?m*(T+.5)/h:Math.max(S,Math.min(m-S,m*T/h)),G=[W(R-S,0),W(R-S,t.deep),W(R+S,t.deep),W(R+S,0)];for(let I=0;I<3;I++)J(...G[I],...G[I+1],u,_,v?j.kind:8);for(const[I,Y]of[[_,1],[u,-1]]){const E=G.map(([P,s])=>D(P,I,s,0,Y,0,P,s,9,8));Y>0?B.push(E[0],E[3],E[2],E[0],E[2],E[1]):B.push(E[0],E[1],E[2],E[0],E[2],E[3])}}});j=l}const Ee=e=>()=>{e=Math.imul(e^e>>>15,2246822519)+2654435769|0;const r=Math.imul(e^e>>>13,3266489917);return((r^r>>>16)>>>0)/4294967296};for(const[e,r,o,b,x,l,q,t,v,a]of qe){let n=[];const c=v[0];for(let s=0;s<c.length;s+=2)n.push(new L.Vector2(c[s]/10,c[s+1]/10));L.ShapeUtils.area(n)<0&&n.reverse(),a&&(n=we(we(n,a.round),a.cut,!0));const m=v.slice(1).map(s=>{const i=[];for(let w=0;w<s.length;w+=2)i.push(new L.Vector2(s[w]/10,s[w+1]/10));return L.ShapeUtils.area(i)>0&&i.reverse(),i}),f=Ee((e+Math.round(r*10))%2147483647|0),z=r>0?r:4.4,V=Math.max(1,r>0?b:b-1);j={kind:x,h:o,foot:r>0?r:0,floor:Math.max(2.5,(o-z)/Math.max(1,Math.round((o-z)/Math.max(2.5,Math.min(5,(o-z)/V))))),bay:[1.45,1.5,2.5+f()*.9,3.2+f()*1.2,4,7.5][x]??3,said:xe(a),seed:f()*100,wall:C(l),glass:C(q),roof:C(t),plant:C(t).map((s,i)=>s*.45+C(l)[i]*.55)};let F=0,h=1,u=0;n.forEach((s,i)=>{const w=n[(i+1)%n.length],k=s.distanceTo(w);k>F&&(F=k,h=(w.x-s.x)/k,u=(w.y-s.y)/k)}),a?.window?.bay&&(j.bay=a.window.bay);const _=a?.rim??(o>9?1.1:.5);for(const s of[n,...m]){const i=s.length;for(let k=0;k<i;k++){const O=s[k],A=s[(k+1)%i],K=r>0?r:Te(O,A);K<o&&J(O.x,O.y,A.x,A.y,K,o+_,x,1,ie(O,A))}const w=ge(s,.25);for(let k=0;k<i;k++){const O=(k+1)%i,A=s[k],K=s[O],d=w[O],y=w[k];J(y.x,y.y,d.x,d.y,o,o+_,8,-1);const g=[A,K,d,y].map(p=>D(p.x,o+_,p.y,0,1,0,p.x,p.y,9,8));B.push(g[0],g[2],g[1],g[0],g[3],g[2])}}a&&_e(n,o,a,r);const S=oe.length/3;for(const s of[n,...m])for(const i of s)D(i.x,o,i.y,0,1,0,i.x*h+i.y*u,i.y*h-i.x*u,9,9);for(const[s,i,w]of L.ShapeUtils.triangulateShape(n,m))B.push(S+s,S+w,S+i);if(r>0&&r<9){const s=oe.length/3;for(const i of[n,...m])for(const w of i)D(w.x,r,w.y,0,-1,0,w.x,w.y,9,8);for(const[i,w,k]of L.ShapeUtils.triangulateShape(n,m))B.push(s+i,s+w,s+k)}const W=(s,i)=>{let w=!1,k=1e9;for(const O of[n,...m])for(let A=0,K=O.length-1;A<O.length;K=A++){const d=O[A],y=O[K];d.y>i!=y.y>i&&s<(y.x-d.x)*(i-d.y)/(y.y-d.y)+d.x&&(w=!w);const g=y.x-d.x,p=y.y-d.y,M=Math.max(0,Math.min(1,((s-d.x)*g+(i-d.y)*p)/(g*g+p*p||1)));k=Math.min(k,Math.hypot(s-d.x-g*M,i-d.y-p*M))}return w?k:-k},T=n.map(s=>s.x),R=n.map(s=>s.y),G=Math.min(...T),I=Math.max(...T),Y=Math.min(...R),E=Math.max(...R),P=[];for(let s=0;s<60;s++){const i=G+(I-G)*f(),w=Y+(E-Y)*f(),k=W(i,w);k>1.3&&P.push([k,i,w])}if(P.sort((s,i)=>i[0]-s[0]),P.length&&o>12&&x!==5){const s=P[0][0],i=f(),w=s<3?i<.55?4:1:i<.26?0:i<.48?1:i<.7?2:i<.88?3:4,k=[],O=(d,y,g,p,M,H)=>(Q(y,g,p,M,h,u,o,o+H),k.push([y,g,Math.hypot(p,M)/2]),o+H),A=P.find(([d])=>d>s*.35&&d<s*.65)??P[0];if(w===0){const[d,y,g]=P[0],p=Math.min(d*1.2,9),M=Math.min(d*1.45,13),H=O(d,y,g,M,p,2.8+f()*2.2);d>3&&Q(y-M*.18*h,g-M*.18*u,M*.42,p*.62,h,u,H,H+1.6+f())}if(w===1){const[d,y,g]=A,p=Math.min(d*1.3,6),M=O(d,y,g,p*(.9+f()*.4),p,3.4+f()*2.6);f()<.6&&Q(y,g,p*.5,p*.5,h,u,M,M+1.8)}if(w===2){let d=0,y=P[0];const g=(M,H)=>{let U=0;for(;U<16&&W(M+h*(U+1),H+u*(U+1))>1.2&&W(M-h*(U+1),H-u*(U+1))>1.2;)U++;return U};for(const M of P.slice(0,8)){const H=g(M[1],M[2]);H>d&&(d=H,y=M)}const p=Math.min(y[0]*.95,5.5);O(y[0],y[1],y[2],Math.max(p,d*1.7),p,2.6+f()*1.6)}if(w===3){const[d,y,g]=P[0],p=Math.min(d*1.25,14),M=Math.min(d*1.4,18),H=2.6+f()*1.6,U=.18;for(const N of[-1,1])Q(y-N*p/2*u,g+N*p/2*h,M,U,h,u,o,o+H),Q(y+N*M/2*h,g+N*M/2*u,U,p,h,u,o,o+H);for(let N=0;N<4;N++){const Me=(N%2?.24:-.24)*M,We=(N<2?.24:-.24)*p;Q(y+Me*h-We*u,g+Me*u+We*h,M*.28,p*.28,h,u,o,o+H*(.45+.4*f()))}k.push([y,g,Math.hypot(M,p)/2])}if(w===4){const[d,y,g]=A,p=Math.min(2.2+f(),d*1.2);O(d,y,g,p*1.3,p,2.4+f()*.5)}const K=Math.floor((w===4?1:2)+f()*(1+s/3));for(const[d,y,g]of P.slice(1)){if(k.length>K)break;const p=Math.min(.7+f()*1.7,d*.8);k.some(([M,H,U])=>Math.hypot(M-y,H-g)<U+p)||(k.push([y,g,p]),Q(y,g,p*(1.1+f()*.9),p*(.7+f()*.6),h,u,o+.25,o+1+f()*1.3))}}}const be=new Uint8Array(te.length*Z*4);te.forEach((e,r)=>be.set(e,r*Z*4));const ke=new L.DataTexture(be,Z,te.length);ke.needsUpdate=!0;const le=new L.Vector3,ce={value:1},fe=new L.MeshStandardMaterial({color:"#ffffff",roughness:.85,metalness:0});fe.customProgramCacheKey=()=>"hk-blocks",fe.onBeforeCompile=e=>{e.uniforms.hkEye={value:le},e.uniforms.hkIn=ce,e.uniforms.hkWords={value:ke},e.uniforms.hkRows={value:te.length},e.vertexShader=`attribute vec4 wall;attribute vec4 look;attribute vec3 tint;attribute vec4 pane;attribute float said;varying float vSaid;varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;
`+e.vertexShader.replace("#include <project_vertex>",`vWall=wall;vLook=look;vTint=tint;vPane=pane.rgb;vFoot=pane.w;vSaid=said;vOut=normal;vWorld=(modelMatrix*vec4(position,1.)).xyz;
#include <project_vertex>`),e.fragmentShader=`varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying float vSaid;varying vec3 vWorld;varying vec3 vOut;uniform sampler2D hkWords;uniform float hkRows;uniform vec3 hkEye;uniform float hkIn;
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
      // The words of a building (see the top of the file), a dot at a time, in bytes.
      vec4 word(float i){return floor(texture2D(hkWords,vec2((i+.5)/${Z}.,(floor(vSaid+.5)+.5)/hkRows))*255.+.5);}
      vec3 tone(vec4 w){return pow(w.rgb/255.,vec3(2.2));}
      float hkHue;
      // What the pane adds of its own colour to what it reflects.
      vec3 through(vec3 c){vec3 own=vPane/max(.02,dot(vPane,vec3(.3,.55,.15)));return c*mix(.55+vPane*1.5,own*.72,hkHue);}
      float joint(float x,float w,float a){float d=abs(fract(x+.5)-.5);return (1.-smoothstep(w,w+a,d))*smoothstep(.6,.2,a);}
      // The face of a wall, w by h metres to a piece.
      vec3 clad(vec3 c,float id,vec2 p,vec2 size,inout float rough){
        if(id<.5)return c;vec2 q=p/size;
        if(id>3.5&&id<4.5){size=vec2(.23,.075);q=p/size;}if(id>5.5){size=vec2(.10,.05);q=p/size;}
        vec2 a=max(fwidth(q),vec2(1e-4));bool small=id>3.5&&id<4.5||id>5.5;if(small)q.x+=.5*mod(floor(q.y),2.);
        if(id>1.5&&id<2.5){float f=fract(q.y);rough=.6;return c*mix(.62,.30+.85*smoothstep(.0,.45,f)*(1.-smoothstep(.75,1.,f)),smoothstep(.8,.2,a.y));}
        if(id>2.5&&id<3.5){float f=fract(q.x);rough=.6;return c*mix(.80,.42+.66*smoothstep(.10,.22,f)*(1.-smoothstep(.62,.74,f)),smoothstep(.8,.2,a.x));}
        float m=max(a.x,a.y),fine=small?smoothstep(.42,.12,m):smoothstep(1.,.3,m),w=id<1.5?.012:id<4.5?.05:id<5.5?.008:.04;
        float j=max(joint(q.x,w/(id<1.5||id>4.5&&id<5.5?size.x:1.),a.x),joint(q.y,w/(id<1.5||id>4.5&&id<5.5?size.y:1.),a.y));
        if(small){j*=fine;c*=mix(id<4.5?.88:.95,1.,fine);}   // far off, joints are only a darker wall
        c*=1.+(h1(floor(q)+3.)-.5)*fine*(id<1.5?.13:id<4.5?.34:id<5.5?.05:.10);if(id>4.5)rough=.5;
        return mix(c,id>3.5&&id<4.5?vec3(.30,.27,.23):c*.5,j*(id<4.5?.75:.6));}
      vec3 facade(vec3 ray,out float rough){
        float u=vWall.x,v=vWall.y,L=vWall.z,H=vWall.w,kind=vLook.x,fh=vLook.y,seed=vLook.w;
        rough=.88;hkGlow=vec3(0.);hkMirror=0.;hkHue=0.;
        bool own=vSaid>.5;vec4 W0=vec4(0.,0.,0.,255.),W1=vec4(0.),W5=vec4(0.),W6=vec4(0.);if(own){W0=word(0.);W1=word(1.);W5=word(5.);W6=word(6.);hkHue=W1.w/255.;}
        vec2 at=vec2(u+seed*7.,v);float px=max(fwidth(u),fwidth(v)),near=smoothstep(.10,.015,px);
        float broad=n3(at*vec2(.05,.03)+seed),grain=n3(at*vec2(1.3,.9));
        // Rain runs down from every ledge; the top and the foot of a wall are the dirtiest.
        float run=n1(vec2(u*1.9+seed,v*.05))*n1(vec2(u*.55,v*.02+seed)),dirt=(run*.55+.25*smoothstep(H*.72,H+1.,v)*run+.22*smoothstep(7.,0.,v))*W0.w/255.;
        vec3 body=vTint*(.86+.24*broad)*(.95+.10*grain);body*=kind>3.5&&kind<8.5?vec3(1.15,1.,.83):vec3(1.05,1.,.93);body*=1.-.42*dirt;body=mix(body,vec3(dot(body,vec3(.33)))*vec3(1.02,1.,.95),.25*dirt);
        if(own){body=clad(body,W1.x,vec2(u,v),max(vec2(.05),W1.yz*.05),rough);vec4 foot=word(4.);body=mix(body,tone(foot)*(.85+.2*grain),step(v,foot.w*.05)*step(.5,foot.w));}
        if(kind>8.5){ // roof: slabs or paint, ponding stains, no pattern far away
          vec2 p=vec2(u,v);float pond=smoothstep(.55,.75,n3(p*.16+seed));vec2 f=abs(fract(p/2.4)-.5)*2.4;float j=(1.-smoothstep(.02,.02+px,1.2-max(f.x,f.y)))*smoothstep(.35,.08,px);
          rough=.95;return vTint*(.72+.42*n3(p*.09+seed))*(1.-.22*pond)*(1.-.10*j)*(.93+.14*n3(p*1.7));}
        if(kind>7.5){float louvre=.86+.14*step(.5,fract(v*4.));rough=.8;return body*mix(1.,louvre,near*step(.5,h1(vec2(seed,2.)))*step(abs(vOut.y),.5));}
        float edge=min(u,L-u);
        if(kind>3.5&&kind<4.5||L<2.2)return body;
        float street=vFoot>.1?vFoot:kind>4.5?0.:4.4;if(W6.y>.5&&v<street)return body;float margin=kind<.5||W0.z>251.?.12:min(.8,L*.08),n=max(1.,floor((L-2.*margin)/vLook.z+.5)),b=(L-2.*margin)/n;
        vec3 t=normalize(cross(vOut,vec3(0.,1.,0.)));float into=max(.08,-dot(ray,vOut));vec2 slope=vec2(dot(ray,t),ray.y)/into;
        vec3 refl=reflect(ray,vOut);float fres=.05+.95*pow(1.-into,5.);
        if(v<street&&vFoot<.1){ // street floor: columns, a plain fascia, glass with light behind
          float bays=max(1.,floor(L/4.6+.5)),w=L/bays,c=fract(u/w),i=floor(u/w),a=fwidth(u)/w;float open=span(c,.07,.93,a)*span(v,.25,3.25,fwidth(v));
          float shut=step(kind>1.5?.45:.80,h1(vec2(i+seed,1.)));vec2 q=vec2(fract((u+slope.x*2.5)/w),v+slope.y*2.5);
          // Behind the glass: a lit wall with shelves of goods up to head height, a door every third pane.
          vec2 z=vec2(q.x*w,q.y),g=floor(z/vec2(.42,.40)),gf=fract(z/vec2(.42,.40));float soft=smoothstep(.02,.10,px),one=h1(g+seed+i*7.);
          vec3 back=vec3(.34,.29,.22)*(.55+.6*h1(vec2(i,seed))),ware=mix(vec3(.26,.22,.17),vec3(.07,.075,.085),one)*(.5+.9*h1(g+3.+i));ware=mix(back*.45,ware,step(gf.y,.45+.4*one)*step(.05,gf.x));
          vec3 room=mix(back,mix(ware,back*.5,soft),step(z.y,2.0)*step(.3,h1(vec2(i,seed+5.))))*(.45+.55*smoothstep(0.,2.6,q.y));
          room=mix(back*.42,room,.45)*.62;   // seen from the bright street a shop is dim, its goods hardly apart
          vec3 inside=mix(room,vec3(.30,.31,.31)*(.8+.2*step(.5,fract(v*9.))),shut);
          inside=mix(inside,sky(refl,0.),(1.-shut)*clamp(fres+.16,0.,.75));hkGlow=room*.22*open*(1.-shut);
          float pane=fract(c*3.),fr=1.-span(pane,.03,.97,a*3.)*span(v,.38,3.18,fwidth(v));inside=mix(inside,vec3(.10,.10,.105),fr*(1.-shut)*.9);rough=mix(.8,.25,open*(1.-shut));vec3 fascia=mix(body,W6.z>.5?tone(word(8.+floor(h1(vec2(i+3.,seed))*W6.z*.999)))*(.75+.3*grain):vec3(.20,.20,.20)*(.6+.9*h1(vec2(i+3.,seed))),span(v,3.35,4.15,fwidth(v))*span(c,.03,.97,a));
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
        if(W0.y>.5){lo.y=W0.x/255.;hi.y=W0.y/255.;share=(hi.y-lo.y)*(hi.x-lo.x>1.?.98:hi.x-lo.x);}
        if(W0.z>.5){float w=W0.z/255.;lo.x=w>.985?-.1:.5-w*.5;hi.x=w>.985?1.1:.5+w*.5;share=(hi.y-lo.y)*w;}
        float open=span(cx,lo.x,hi.x,ax)*span(cy,lo.y,hi.y,ay)*inner;
        // Looking past the edge of the opening: the reveal, not the glass.
        vec2 s=vec2(cx,cy)+slope*deep/vec2(b,fh);float clear=span(s.x,lo.x,hi.x,ax)*span(s.y,lo.y,hi.y,ay);
        vec3 reveal=body*(s.y>hi.y?.42:s.y<lo.y?.95:.62);
        // Behind the glass: a dim room, a ceiling with lights, a blind in some of the windows.
        float who=h1(cell+seed),who2=h1(cell*1.7+seed+40.);
        vec2 q=vec2(s.x,s.y)+slope*vec2(1.6/b,1.6/fh);vec3 room=mix(vec3(.028,.032,.036),vec3(.10,.10,.092),smoothstep(.55,1.2,q.y))*(kind<.5?.85+.3*who:.6+.9*who);
        float along=h1(vec2(floor(cell.x/5.+seed),cell.y)+seed);float blind=kind<.5?step(.86,along)*step(1.-.55*along*who2-.2,s.y):step(.52,who)*step(1.-.75*who2,s.y);room=mix(room,vec3(.40,.39,.36)*(.55+.5*who2)*(.88+.12*step(.5,fract(s.y*fh*11.))*near),blind*.8);
        float lit=step(.90,who2)*step(.8,fract(q.y));room+=vec3(.55,.50,.40)*lit*.5;
        vec3 mullion=kind<.5?mix(vPane*.6,vec3(.30,.31,.32),.4):vec3(.16,.165,.17);if(W5.w>.5)mullion=tone(W5);
        float frame=1.-span(s.x,lo.x+.045,hi.x-.045,ax)*span(s.y,lo.y+.03,hi.y-.03,ay);
        if(kind>.5&&kind<1.5)frame=max(1.-span(s.y,lo.y+.03,hi.y-.03,ay),1.-span(cx,.02,.98,ax));
        if(kind>1.5&&kind<2.5)frame=max(frame,span(s.x,.485,.515,ax));
        if(W6.w>1.5){float m=fract((s.x-lo.x)/(hi.x-lo.x)*W6.w),am=ax*W6.w/(hi.x-lo.x);frame=max(frame,1.-span(m,.05,.95,am));}
        float gleam=kind<.5?.64:.24,bent=kind<.5?.014:.05,tilt=(who-.5)*bent;vec3 r=normalize(refl+vec3(tilt,(who2-.5)*bent,-tilt));
        vec3 paned=mix(room*(.35+vPane*1.9),through(sky(r,far)),clamp(gleam*(.65+.7*vPane.b)+fres,0.,.92));
        if(kind<.5){float slab=1.-span(cy,.20,.985,ay);paned=mix(paned,vPane*.55+sky(r,far)*.25,slab*.75);}   // opaque glass at the slab
        vec3 hole=mix(reveal,mix(paned,mullion,frame*.85),clear);
        hkMirror=open*clear*(1.-frame);rough=mix(.88,.30,hkMirror);
        vec3 outer=body;
        if(kind>.5&&kind<2.5){ // a ledge under the glass with its shadow, and air conditioners on the older walls
          outer*=1.-.28*span(cy,lo.y-.055,lo.y-.005,ay)*span(cx,lo.x-.03,hi.x+.03,ax);outer*=1.-.10*smoothstep(lo.y-.30,lo.y,cy)*step(cy,lo.y)*n1(vec2(u*5.,cell.y));
          if(kind>1.5){float has=W6.x>.5?step(1.-(W6.x-1.)/254.,who2):step(.45,h1(vec2(seed,9.)))*step(.42,who2);float unit=span(cx,.56,.86,ax)*span(cy,.055,.215,ay)*has*inner;float under=span(cx,.57,.90,ax)*span(cy,.0,.055,ay)*has*inner;
            outer*=1.-.45*under;outer=mix(outer,vec3(.42,.41,.38)*(.65+.5*who)*(.9+.2*(step(.5,fract(cy*fh*14.))-.5)*smoothstep(.02,.008,px)),unit);}
        }
        if(kind>2.5)outer=mix(body*.72,body,max(1.-span(cx,lo.x,hi.x,ax),step(abs(cy-.11),0.)));   // spandrels set back between the piers
        vec3 colour=mix(outer,hole,open);
        vec3 mean=mix(body*(kind>2.5?.85:.95),mix(vec3(.10,.105,.11)*(.4+vPane*1.7),through(sky(refl,1.)),clamp(gleam+fres,0.,.85)),share*inner);
        rough=mix(rough,.65,far);hkMirror=mix(hkMirror,share*.6,far);
        return mix(colour,mean,far);
      }
      // Strips and bands that run across wall and glass alike.
      vec3 dressed(vec3 ray,out float rough){
        vec3 c=facade(ray,rough);if(vSaid<.5||vLook.x>7.5)return c;
        float u=vWall.x,v=vWall.y,L=vWall.z,av=fwidth(v),au=fwidth(u),shade=.86+.24*n3(vec2(u+vLook.w*7.,v)*vec2(.05,.03));vec2 slope=vec2(0.,ray.y)/max(.08,-dot(ray,vOut));
        for(int i=0;i<4;i++){
          vec4 a=word(12.+2.*float(i));if(a.w<.5)break;float y0=(a.x*256.+a.y)*.1,y1=y0+a.z*.1,in_=span(v,y0,y1,av);if(in_<.001)continue;
          vec3 t=tone(word(13.+2.*float(i))),b=t*shade;float r=.85,shine=0.;
          if(a.w>1.5&&a.w<2.5){float y=v+slope.y*3.,n=max(1.,floor(L/7.+.5)),f=abs(fract(u/L*n+.5)-.5)*L/n;b=mix(vec3(.022,.024,.026),vTint*.30,smoothstep(y1-.2,y1+1.4,y));b=mix(b,vTint*.62*shade,1.-smoothstep(.42,.42+au,f));b=mix(b,vTint*shade,step(v,y0+1.));}
          else if(a.w>2.5&&a.w<3.5){float q=v/.30,f=fract(q),k=fwidth(q);b*=mix(.62,.28+.9*smoothstep(0.,.4,f)*(1.-smoothstep(.72,1.,f)),smoothstep(.8,.2,k));r=.6;}
          else if(a.w>3.5){vec3 e=reflect(ray,vOut);float fr=.05+.95*pow(1.-max(.08,-dot(ray,vOut)),5.);b=mix(b*.25,through(sky(e,0.)),clamp(.45+fr,0.,.9));float q=u/1.5;b*=1.-.6*joint(q,.025,fwidth(q));r=.3;shine=.9;}
          c=mix(c,b,in_);rough=mix(rough,r,in_);hkMirror=mix(hkMirror,shine,in_);hkGlow*=1.-in_;
        }
        vec4 P=word(2.);if(P.w>.5){
          vec4 q=word(3.),e=word(7.);float from=(q.y*256.+q.z)*.1,to=(e.x*256.+e.y)*.1,n=max(1.,floor(L*10./P.w+.5)),f=abs(fract(u/L*n+.5)-.5)*L/n,wide=q.x*.01;
          float on=step(L*10.,P.w*.6)<.5?span(v,from,to,av):0.,p=(1.-smoothstep(wide-au*.5,wide+au*.5,f))*on;
          c*=1.-.30*on*(1.-p)*(1.-smoothstep(wide,wide+.3,f))*smoothstep(.12,.03,au);c=mix(c,tone(P)*shade,p);rough=mix(rough,.85,p);hkMirror*=1.-p;hkGlow*=1.-p;}
        return c;
      }
      `+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float hkRough;vec3 hkRay=normalize(vWorld-hkEye);diffuseColor.rgb=dressed(hkRay,hkRough);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;").replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.25,hkMirror*.85)+hkGlow;
#include <opaque_fragment>`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if(hkIn<1.){float up=step(.5,vOut.y),shade=up>.5?1.2:(.86+.2*dot(vOut.xz,vec2(-.55,-.83)))*mix(.74,1.,clamp(vWall.y/vWall.w,0.,1.));
          vec3 plain=mix(vec3(.0242,.0497,.0685),vec3(.0561,.1070,.1559),min(1.,vWall.w/260.))*shade;gl_FragColor.rgb=mix(linearToOutputTexel(vec4(plain,1.)).rgb,gl_FragColor.rgb,hkIn);}`)};const he=new L.BufferGeometry,X=(e,r,o)=>he.setAttribute(e,new L.Float32BufferAttribute(r,o));X("position",oe,3),X("normal",de,3),X("wall",ve,4),X("look",ue,4),X("tint",pe,3),X("pane",me,4),X("said",ye,1),he.setIndex(B);const ne=new L.Mesh(he,fe);return ne.name="street-blocks",ne.castShadow=ne.receiveShadow=!0,ee.add(ne),ee.userData.eye=le,ee.userData.show=e=>{ce.value=e},$&&ee.add(window.buildStreetFronts(se,le,ce)),ee};
