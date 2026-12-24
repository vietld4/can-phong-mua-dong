import{W as I,l as W,e as T,a as J,s as O}from"./geometry-BTjYXVuA.js";import{t as K}from"./i18n-uRs0Srz8.js";import{aD as Q,ag as N,M as _,aO as X,S as G,a7 as A,aj as ee,$ as te,aE as ae,a1 as Y,b as H,ab as oe,ad as U,aZ as ne,a2 as re,a as le}from"./vendor-three-44ZNZ56I.js";const w=Math.PI*2,L=`varying vec3 p;varying vec3 n;varying vec2 st;void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;n=normalize(mat3(modelMatrix)*normal);st=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;function E(o,e){return new G({uniforms:{grain:{value:o},kind:{value:e==="walnut"?0:e==="brass"?1:2}},vertexShader:L,fragmentShader:`
    varying vec3 p,n;varying vec2 st;uniform sampler2D grain;uniform int kind;
    void main(){
      vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
      vec3 L=normalize(vec3(-.35,.86,.58));
      float u=atan(p.x,p.z)/6.283185+.5;
      float shade=clamp(.48+.62*dot(L,N),.12,1.2);
      float warp=texture2D(grain,vec2(u*1.8,p.y*.036)).r;
      float figure=texture2D(grain,vec2(u*.16+warp*.04,p.y*.043+warp*.057)).g;
      float fiber=texture2D(grain,vec2(u*.49,p.y*.16+figure*.083)).r;
      float sheen=pow(max(0.,dot(R,normalize(vec3(-.32,.77,.55)))),20.)+
        .78*pow(max(0.,dot(R,normalize(vec3(.88,.32,-.4)))),15.);
      float stripe=pow(max(0.,R.y),8.)+.34*pow(max(0.,R.x),14.);
      vec3 c;
      if(kind==0){
        float vessels=.5+.5*sin(p.y*46.+warp*4.1+figure*4.6+2.1*sin(u*32.));
        float figureMix=clamp(.52*figure+.26*fiber+.14*vessels,0.,1.);
        c=mix(vec3(.020,.008,.003),vec3(.182,.067,.026),figureMix);
        float groove=.18*exp(-abs(p.y+3.16)*25.)+.23*exp(-abs(p.y+1.32)*29.);
        c*=shade*(.73+.25*fiber)*(1.-groove);
        c+=vec3(.56,.34,.18)*(sheen*.49+stripe*.080);
      }else if(kind==1){
        float brush=texture2D(grain,p.xy*vec2(.017,.22)+p.z*.012).g;
        c=mix(vec3(.070,.039,.012),vec3(.40,.238,.079),shade*.73+brush*.12);
        c*=.74+.26*abs(R.y);
        c+=vec3(1.63,1.15,.59)*(sheen*.88+stripe*.54);
        c+=vec3(.24,.23,.16)*pow(1.-max(0.,dot(N,V)),3.);
      }else{
        float hatch=pow(.5+.5*sin(u*5100.+p.y*42.),3.);
        c=mix(vec3(.014,.015,.013),vec3(.083,.064,.029),hatch*.59+fiber*.18)*shade;
        c+=vec3(.22,.14,.06)*(sheen*.6+stripe*.09);
      }
      // The convex upper bead catches the long softbox. The undercut immediately
      // below it is occluded by the overhanging wood and its rolled brass lip.
      float bead=(p.y+1.09)/.21,reveal=(p.y+1.60)/.18;
      c*=1.+.44*exp(-bead*bead)-.205*exp(-reveal*reveal);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`})}function ie(){const o=new U;o.moveTo(.04,-.22),o.bezierCurveTo(.39,-.28,.47,-.5,.62,-.81),o.bezierCurveTo(.85,-1.35,1.53,-1.33,1.65,-.82),o.bezierCurveTo(1.78,-.44,1.43,-.21,1.47,0),o.bezierCurveTo(1.43,.21,1.78,.44,1.65,.82),o.bezierCurveTo(1.53,1.33,.85,1.35,.62,.81),o.bezierCurveTo(.47,.5,.39,.28,.04,.22),o.closePath();for(const e of[-1,1]){const t=new ne;t.absellipse(1.15,e*.75,.3,.33,0,w,!0,e*.2),o.holes.push(t)}return o}const se={en:"MERRY CHRISTMAS",zh:"MERRY CHRISTMAS"};function ce(){const o=document.createElement("canvas");o.width=768,o.height=128;const e=o.getContext("2d"),t=new Y(o);t.colorSpace=H,t.anisotropy=4;const m=(i,l)=>{e.fillStyle="#212323",e.fillRect(0,0,768,128);const r=e.createLinearGradient(0,0,0,128);r.addColorStop(0,"#bf8f51"),r.addColorStop(.42,"#fae7b7"),r.addColorStop(1,"#a77c45"),e.strokeStyle=r,e.lineWidth=4,e.strokeRect(5,5,758,118),e.lineWidth=1,e.strokeRect(12,12,744,104),e.fillStyle=r,e.textAlign="center",e.textBaseline="middle",e.font=i==="zh"?'500 61px "Songti SC",serif':"italic 80px Georgia,serif",e.fillText(l?K(i,"card.newYear"):se[i],384,66,704),t.needsUpdate=!0},n=new _(new oe(3.91,.65),new N({map:t}));return n.position.set(0,-3.67,9.96),n.name="Enamel edition plate",{mesh:n,redraw:m}}function me(o){const e=new I,t=new I,m=E(o,"walnut"),n=E(o,"brass"),i=E(o,"niello"),l=[[0,-5.43],[1,-5.43],[1.12,-5.26],[2.7,-5.2],[2.98,-5.01],[5.25,-4.93],[5.62,-4.72],[8.72,-4.6],[9.05,-4.49],[9.66,-4.46],[9.94,-4.31],[10.03,-4.16],[10.03,-4.06],[9.91,-4],[9.82,-3.96],[9.8,-3.81],[9.75,-3.76],[9.72,-3.33],[9.55,-3.18],[9.22,-3.13],[9.06,-3.01],[9.02,-2.91],[8.85,-2.86],[8.74,-2.73],[8.74,-1.74],[8.83,-1.68],[8.95,-1.62],[9.08,-1.53],[9.12,-1.43],[8.94,-1.35],[9.04,-1.28],[9.53,-1.21],[9.6,-1.1],[9.51,-1.01],[9.5,-.85],[9.67,-.76],[9.67,-.69],[9.55,-.62],[9.73,-.56],[9.83,-.47],[9.87,-.32],[0,-.32]];e.part("French-polished stepped walnut case",W(l,112),m,[0,0,0]);for(const[c,s,v]of[[1.13,-5.26,.052],[2.98,-5.05,.074],[9.96,-4.05,.039],[9.77,-3.78,.047],[9.53,-3.19,.033],[8.76,-2.83,.05],[8.82,-1.72,.048],[9.58,-1.09,.043],[9.6,-.7,.041],[9.82,-.49,.043]])e.ring("Polished bead and fillet",n,[0,s,0],c,v,[Math.PI/2,0,0],112);e.part("Engine-turned niello frieze",W([[8.72,-2.77],[8.8,-2.72],[8.8,-1.81],[8.73,-1.76]],112),i,[0,0,0]);for(let c=0;c<192;c++){const s=c*w/192,v=Math.sin(s)*9.85,b=Math.cos(s)*9.85;e.box("Reeded brass edge",n,[v,-3.93,b],[.061,.2,.066],[0,s,0])}for(let c=0;c<32;c++){const s=c*w/32,v=Math.sin(s)*8.84,b=Math.cos(s)*8.84,M=(R,B)=>[v+R*Math.cos(s),B,b-R*Math.sin(s)],C=c%2?.23:.31;for(const R of[-1,1])e.rod("Pierced lozenge escutcheon",n,M(0,-2.26+C),M(R*C*.91,-2.26),.029,5),e.rod("Pierced lozenge escutcheon",n,M(R*C*.91,-2.26),M(0,-2.26-C),.029,5);e.oval("Rivet",n,[v,-2.26,b],[.055,.055,.055],[0,0,0],6)}const r=new I,g=-2.24;r.drum("Snowflake bezel",i,[0,g,8.88],.64,.71,.19,[Math.PI/2,0,0],32),r.ring("Polished bezel",n,[0,g,9],.64,.052),r.part("Eight point compass rose",T(J(.72,8,.43),.1,.012),n,[0,g,9.01]);for(let c=0;c<8;c++){const s=c*w/8,v=(b,M=0)=>[Math.sin(s)*b+Math.cos(s)*M,g+Math.cos(s)*b-Math.sin(s)*M,9.135];r.rod("Raised snowflake ray",n,v(.09),v(.67),.034,7);for(const b of[-1,1])r.rod("Snowflake side vein",n,v(.41),v(.51,.12*b),.024,6)}r.oval("Central cabochon",n,[0,g,9.15],[.13,.13,.071],[0,0,0],14);const h=e.build("Lathe-turned walnut mechanical plinth"),f=r.build("Octagonal escutcheon"),u=ce();f.add(u.mesh),f.rotation.y=.1,h.add(f);for(const[c,s,v]of[[0,.53,.19],[.2,.38,.22],[.57,.205,.6],[1.01,.26,.16],[1.2,.18,.28]])t.drum("Winding arbor collar",n,[c,0,0],s,s*.94,v,[0,0,Math.PI/2],24);t.part("Pierced butterfly winding bow",T(ie(),.15,.044),n,[1.23,0,-.075]);for(const c of[-1,1])for(const s of[-1,1])t.part("Rolled eyelet rim",new Q(.327,.027,6,36),n,[2.38,s*.75,c*.109],[0,0,s*.2],[.91,1.03,1]);const S=t.build("Turnable winding key");return S.position.set(8.58,-2.23,.45),S.rotation.x=.2,h.add(S),{root:h,key:S,setPlate:u.redraw}}function de(){const o=document.createElement("canvas");o.width=1536,o.height=256;const e=o.getContext("2d"),t=O(39),m=e.createLinearGradient(0,0,0,256);m.addColorStop(0,"#55321b"),m.addColorStop(.21,"#835328"),m.addColorStop(.68,"#a2632d"),m.addColorStop(1,"#35251c"),e.fillStyle=m,e.fillRect(0,0,1536,256);for(let i=0;i<88;i++){const l=t()*o.width;e.fillStyle="rgba(39,23,16,.32)",e.fillRect(l,12,1+2*t(),213)}for(let i=0;i<12;i++){const l=32+i*125,r=82+t()*44,g=e.createRadialGradient(l,r,1,l,r,68);g.addColorStop(0,"rgba(255,197,93,.98)"),g.addColorStop(.2,"rgba(255,174,65,.6)"),g.addColorStop(1,"rgba(236,130,37,0)"),e.fillStyle=g,e.fillRect(l-70,r-70,140,140),e.fillStyle="#ffdfa0",e.beginPath(),e.moveTo(l-6,r-12),e.lineTo(l+7,r-12),e.lineTo(l+13,r+5),e.lineTo(l-13,r+5),e.fill(),e.fillStyle="#5a361d",e.fillRect(l-1,r+6,3,57),e.fillRect(l-21,r+64,46,6);const h=l+24;e.fillStyle="#3e2e23",e.fillRect(h,r+23,34,4),e.fillRect(h,r+44,34,4);for(let f=0;f<7;f++)e.fillStyle=["#783a29","#4b4432","#9b7745"][f%3],e.fillRect(h+f*4,r+9+t()*5,3,14)}for(let i=0;i<8;i++){const l=i*195+55,r=56+t()*30,g=e.createRadialGradient(l,166,0,l,166,r*.94);if(g.addColorStop(0,"rgba(255,181,72,.90)"),g.addColorStop(.41,"rgba(239,131,37,.44)"),g.addColorStop(1,"rgba(202,101,37,0)"),e.fillStyle=g,e.fillRect(l-r,75,2*r,174),i%3===0){const h=l+24;for(let f=0;f<8;f++){const u=f/8;e.fillStyle=f%2?"#3b3c28":"#354432",e.beginPath(),e.moveTo(h,121+55*u),e.lineTo(h+8+13*u,139+54*u),e.lineTo(h-8-13*u,141+54*u),e.closePath(),e.fill()}for(let f=0;f<34;f++){const u=t();e.fillStyle="#f1c073",e.fillRect(h+(t()-.5)*u*37,134+u*54,1.4,1.6)}}else{e.fillStyle="#573624",e.fillRect(l+2,169,46,4),e.fillRect(l+8,173,3,31),e.fillRect(l+39,173,3,31);for(let h=0;h<5;h++)e.fillStyle=h%2?"#73503a":"#4d4637",e.fillRect(l+20,166-h*2.5,14+h%2*3,2)}}for(let i=0;i<730;i++)e.fillStyle="rgba(255,226,149,"+t()*.29+")",e.fillRect(t()*o.width,t()*o.height,1+t()*2,1);const n=new Y(o);return n.wrapS=re,n.colorSpace=H,n}const z=o=>new N({color:o});function ge(o,e){const t=new I,m=z("#4e3221"),n=E(o,"brass"),i=z("#686660"),l=z("#403f3c"),r=z("#a1b4bf"),g=z("#ffdc95"),h=new N({map:de(),color:"#fff5d7"}),f=4.18,u=1.72,S=3.43,c=.16,s=new _(new X(3.63,3.63,2.32,48,1,!0),h);s.position.y=1.35,t.drum("Granite foundation",i,[0,-.015,0],4.36,4.42,.38,[0,0,0],64),t.drum("Pitched walnut upstand",m,[0,.32,0],4.24,4.28,.37,[0,0,0],64);const v=new G({transparent:!0,depthWrite:!1,vertexShader:L,uniforms:{grain:{value:o}},fragmentShader:`
    varying vec3 p,n;varying vec2 st;uniform sampler2D grain;
    void main(){
      vec3 N=normalize(n),V=normalize(cameraPosition-p),R=reflect(-V,N);
      float a=atan(p.x,p.z);
      float light=.5+.5*cos(a*6.+.4);float lamp=exp(-abs(p.y-1.65)*.72)*(.36+.54*light);
      float frost=texture2D(grain,vec2(st.x*1.2,st.y*.6)).g;
      float pool=exp(-length((p.xz-vec2(-1.9,2.6))*.66));
      vec3 pane=mix(vec3(.052,.071,.074),vec3(.52,.213,.039),lamp*.88+.25*pool);
      pane+=vec3(.32,.15,.034)*smoothstep(.42,.82,frost)*lamp;
      float refl=pow(max(0.,dot(R,normalize(vec3(-.65,.75,.25)))),10.);
      pane+=vec3(.23,.30,.32)*refl*.83;
      float facing=abs(dot(N,V));float facade=smoothstep(2.15,3.95,p.y);
      pane+=vec3(.41,.19,.035)*pool;
      float opacity=.070+.23*facade+.29*pow(1.-facing,2.)+.29*refl;
      gl_FragColor=vec4(pane,opacity);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),b=new _(new A(1,56,17,0,w,0,Math.PI/2),v);b.scale.set(f,S,f),b.position.y=u+c,b.renderOrder=1;const M=new G({side:ee,uniforms:{grain:{value:o}},vertexShader:L,fragmentShader:`
    varying vec3 p,n;varying vec2 st;uniform sampler2D grain;
    void main(){
      float u=atan(p.x,p.z);
      float bounce=exp(-abs(p.y-2.)*1.25)*(.42+.58*pow(.5+.5*cos(u*3.+.62),2.));
      vec3 wood=mix(vec3(.046,.020,.009),vec3(.30,.127,.044),bounce);
      float grainNoise=texture2D(grain,vec2(u*.28,.05*p.y)).r;
      gl_FragColor=vec4(wood*(.77+.36*grainNoise),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),C=new _(new A(1,40,10,0,w,0,Math.PI/2),M);C.position.y=u+c,C.scale.set(4.05,S-.08,4.05);const R=z("#ffe1a2"),B=z("#785139");for(let a=0;a<11;a++){const p=a*w/11+.14,d=Math.cos(p)*3.54,x=Math.sin(p)*3.54;t.rod("Pendant cord",B,[d,3.68,x],[d,2.42,x],.025,5),t.drum("Bronze lamp cone",n,[d,2.34,x],.06,.27,.23,[0,0,0],12),t.oval("Opal pendant",R,[d,2.22,x],[.17,.135,.17],[0,0,0],10)}t.rod("Chandelier suspension",n,[0,5.22,0],[0,3.69,0],.037),t.ring("Brass chandelier ring",n,[0,3.5,0],.83,.045,[Math.PI/2,0,0],28);for(let a=0;a<7;a++){const p=.81*Math.cos(a*w/7),d=.81*Math.sin(a*w/7);t.rod("Chandelier spoke",n,[0,3.7,0],[p,3.48,d],.025,6),t.oval("Milk glass globe",R,[p,3.57,d],[.105,.147,.105],[0,0,0],9)}for(let a=0;a<16;a++){const p=w*a/16,d=P=>new le(Math.sin(p)*f*Math.cos(P),u+c+S*Math.sin(P),Math.cos(p)*f*Math.cos(P)),x=d(0);t.rod("Bent walnut window stile",m,[x.x,.42,x.z],[x.x,x.y,x.z],.095,7);const $=Array.from({length:13},(P,k)=>d(k*Math.PI/24)),q=new te($);t.part("Laminated observatory rafter",new ae(q,12,.097,6,!1),m,[0,0,0]);for(const P of[0,.41,.87]){const k=d(P);t.oval("Brass arch saddle",n,[k.x,k.y,k.z],[.13,.133,.131],[0,0,0],7)}}for(const a of[0,.41,.87,1.38]){const p=f*Math.cos(a),d=u+c+S*Math.sin(a);t.ring("Structural glazing rail",m,[0,d,0],p,.073,[Math.PI/2,0,0],64),t.ring("Brass cap flashing",n,[0,d+.031,0],p+.033,.021,[Math.PI/2,0,0],64)}t.ring("Eave flashing",n,[0,.45,0],4.2,.045,[Math.PI/2,0,0],64),t.drum("Lantern finial",n,[0,5.36,0],.1,.32,.19);const y=new I,D=(a,p)=>{const d=new U;return d.moveTo(-a,0),d.lineTo(a,0),d.lineTo(a,p),d.absarc(0,p,a,0,Math.PI,!1),d.closePath(),d};y.part("Stepped entry archivolt",T(D(.89,1.39),.48,.041),m,[0,.18,3.92]),y.part("Door brass reveal",T(D(.76,1.35),.026,.015),n,[0,.2,4.46]),y.part("Enamel door jamb",T(D(.7,1.32),.04,.023),m,[0,.21,4.51]);const Z=new G({uniforms:{lampTint:{value:e}},vertexShader:L,fragmentShader:`
    varying vec3 p,n;varying vec2 st;uniform vec3 lampTint;
    void main(){
      float core=exp(-length((st-vec2(-.11,.84))*vec2(2.4,1.6)));
      float fluted=.50+.5*sin(st.x*28.+sin(st.y*6.2));
      vec3 tint=mix(vec3(.22,.079,.014),vec3(1.21,.54,.12),core*(.88+.12*fluted));
      gl_FragColor=vec4(tint*lampTint,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`});y.part("Lamplit entry lights",T(D(.52,1.32),.015,.003),Z,[0,.29,4.57]),y.box("Entry kick panel",m,[0,.55,4.6],[1.06,.49,.04]),y.box("Door meeting rail",m,[0,1.45,4.6],[.045,1.52,.05]),y.box("Transom rail",m,[0,1.59,4.6],[1.05,.06,.053]),y.oval("Door pull",n,[.36,.9,4.66],[.046,.046,.035]);for(let a=0;a<4;a++){const p=4.36+a*.31;y.box("Frosted stair riser",i,[0,.085-a*.1,p],[2.15+a*.27,.2,.45],[0,0,0],.041),y.box("Snow on stone tread",r,[0,.19-a*.1,p],[2.16+a*.27,.031,.43],[0,0,0],.012)}for(const a of[-1,1])y.box("Door lantern",g,[a*.97,1.21,4.05],[.2,.32,.17],[0,0,0],.028),y.drum("Lantern brass cap",n,[a*.97,1.41,4.05],.032,.17,.11,[0,Math.PI/4,0],4),y.drum("Lantern base",n,[a*.97,1,4.05],.14,.05,.1,[0,Math.PI/4,0],4);const V=O(9);for(let a=0;a<11;a++)for(let p=0;p<3;p++){const d=1.93+(p-1)*.22+a%2*.04;t.box("Chimney fieldstone",V()>.43?l:i,[d,3.98+a*.185,-.57],[.215,.177,.54],[0,.042*V(),0],.026)}t.box("Chimney coping",l,[1.95,5.93,-.57],[.91,.15,.77],[0,0,0],.04),t.drum("Pot collar",n,[1.95,6.06,-.57],.22,.26,.13),t.drum("Clay chimney pot",l,[1.95,6.24,-.57],.19,.22,.33),t.ring("Pot lip",i,[1.95,6.41,-.57],.21,.053,[Math.PI/2,0,0]);const j=t.build("Lamplit observatory");j.add(b,C,s);const F=y.build("Carved vestibule");return F.rotation.y=.12,j.add(F),j}export{me as clockworkBase,ge as luminousCabin,se as plateCopy};
