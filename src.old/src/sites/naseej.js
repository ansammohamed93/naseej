import { BoxGeometry, BufferGeometry, CanvasTexture, Color, CylinderGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, Vector3 } from 'three';
import { definePalette } from '../hero/palette.js';
import { drawing, sample, tau } from '../hero/draw.js';
const light = definePalette({
  cloth:'#efe3cf',line:'#ffffff',lineDim:'#dce9ff',face:'#11182d',faceRim:'#283854',warm:'#df876b',warmHot:'#ffc8a4',water:'#8eabc8',
  skyBase:'#b3bece',skyBand:'#e8eceb',glow:'#fcf5ed',glowDir:[-.83,.04,.46],glowPower:.29,
  groundNear:'#8896ab',groundFar:'#c9cfd9',groundLightSide:.28,shadowColor:[.09,.12,.17],shadowAlpha:.49,
  gridColor:'#fff',gridOpacity:0,clear:'#bec8d5',exposure:1,bloom:{strength:.40,radius:.25,threshold:.74},grade:{vignette:.08,grain:.004},
});
const dark = definePalette({
  ...light, cloth:'#b0a795',line:'#ffffff',lineDim:'#d0dffc',face:'#080b19',faceRim:'#263659',warm:'#e88e71',
  skyBase:'#121825',skyBand:'#32394e',glow:'#a5bae9',glowPower:.37,groundNear:'#1b2335',groundFar:'#282f46',
  shadowColor:[.012,.016,.03],shadowAlpha:.49,clear:'#131928',bloom:{strength:.47,radius:.26,threshold:.67},grade:{vignette:.14,grain:.005},
});
function contactShadow(p, { w, h, x = 0, z = 0, alpha = .4, color = '#2a2237' }) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.38, 'rgba(255,255,255,.82)');
  g.addColorStop(.70, 'rgba(255,255,255,.34)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const tex = new CanvasTexture(cv); tex.needsUpdate = true;
  const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({
    map: tex, color: new Color(color), transparent: true, opacity: alpha, depthWrite: false, side: 2,
  }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.02, z); m.renderOrder = -3;
  return m;
}
function createLoom(p) {
  const d=drawing();
  const frame = new Group();
  d.root.add(frame);
  function beam(a,b,w,z,from,to,op=.9) {
    const delta = new Vector3(...b).sub(new Vector3(...a));
    const g=new Group(); frame.add(g);
    g.position.copy(new Vector3(...a).lerp(new Vector3(...b),.5));
    g.quaternion.setFromUnitVectors(new Vector3(0,1,0),delta.clone().normalize());
    d.face(g,new BoxGeometry(w,delta.length(),z),{from:from+.045,to:to+.09,base:p.face,rim:p.faceRim});
    const ys=[-delta.length()/2,delta.length()/2];
    for (const x of [-w/2,w/2]) for (const q of [-z/2,z/2]) {
      d.stroke(g,[[x,ys[0],q],[x,ys[1],q]],{from,to,color:q>0?p.line:p.lineDim,opacity:q>0?op:.55,head:.56});
    }
    for (const y of ys) d.stroke(g,[[-w/2,y,-z/2],[-w/2,y,z/2],[w/2,y,z/2],[w/2,y,-z/2],[-w/2,y,-z/2]],{from:from+.02,to:to+.04,color:p.lineDim,opacity:op*.74,head:.51});
  }
  const x=8.35;
  for (const [i,side] of [-1,1].entries()) {
    beam([side*x,.35,-4.1],[side*x,.35,3.62],.98,1.03,.016+i*.054,.19+i*.07);
    beam([side*x,.46,.28],[side*x,11.5,-1.65],.99,.99,.028+i*.063,.235+i*.038);
    beam([side*x,.95,2.86],[side*x,5.5,-.61],.55,.68,.12+i*.07,.29+i*.05,.66);
  }
  for (const side of [-1,1]) for (const [zz,dir] of [[3.62,1],[-4.1,-1]]) {
    const cz=zz+dir*.02;
    d.stroke(frame,[[side*x-.49,.35-0.52,cz],[side*x-.49,.35+0.52,cz],[side*x+.49,.35+0.52,cz],[side*x+.49,.35-0.52,cz],[side*x-.49,.35-0.52,cz]],{from:.06,to:.22,color:p.line,opacity:.8,head:.4});
    d.stroke(frame,[[side*x-.49,.35-0.52,cz],[side*x+.49,.35+0.52,cz]],{from:.08,to:.24,color:p.lineDim,opacity:.6,head:.4});
  }
  beam([-8.5,10.99,-1.65],[8.5,10.99,-1.65],.76,.9,.13,.34);
  beam([-8.7,2.26,-.3],[8.7,2.26,-.3],.73,.9,.12,.31);
  beam([-7.94,5.35,.48],[7.94,5.35,.48],.43,.67,.33,.55,.78);
  for (const [i,[y,z]] of [[3.2,.36],[10.25,-1.24]].entries()) {
    const cylinder = new CylinderGeometry(.32,.32,16.25,24);
    cylinder.rotateZ(Math.PI*.5);
    const roll=d.face(frame,cylinder,{from:.26+i*.04,to:.48+i*.03,base:p.face,rim:p.faceRim});
    roll.position.set(0,y,z);
    for (const a of [0,.93,2.5]) d.stroke(frame,[[-8.13,y+Math.cos(a)*.33,z+Math.sin(a)*.33],[8.13,y+Math.cos(a)*.33,z+Math.sin(a)*.33]],{from:.23+i*.04,to:.43+i*.08,color:p.lineDim,opacity:.68});
    for (const end of [-8.16,8.16]) d.stroke(frame,sample(30,t=>[end,y+Math.cos(t*tau)*.36,z+Math.sin(t*tau)*.36]),{from:.25+i*.04,to:.47+i*.05,color:p.line,opacity:.77});
  }
  const nx=34, ny=39;
  const yy=(j)=>3.29 + j*.139;
  for (let i=0;i<nx;i++) {
    const a=-7.75+i*15.5/(nx-1);
    const edge=Math.pow(Math.abs(i-(nx-1)/2)/((nx-1)/2),2.6);
    const fade=.34+.66*(1-edge);
    d.stroke(frame,sample(90,(t)=>{
      const y=3.27+t*(6.72+.30*Math.sin(i*2.1));
      const amplitude=.155+.058*Math.sin(Math.PI*t);
      return [a,y,.42-1.65*t + amplitude*Math.sin(t*Math.PI) + (i%2 ? -1 : 1)*.037*Math.cos((y-3.29)*Math.PI/.139)];
    }),{from:.24+i*.004,to:.51+i*.004,color:i%9===0?p.line:p.lineDim,opacity:(i%9===0?1:.94)*fade,head:.60});
  }
  const clothV=[], clothUV=[], clothI=[];
  const low=3.22, high=yy(ny-1)+.05;
  for(let j=0;j<=ny;j++) {
    const y=low+(high-low)*j/ny;
    const t=(y-3.27)/6.86;
    const z=.42-1.65*t + (.155+.058*Math.sin(Math.PI*t))*Math.sin(Math.PI*t)-.085;
    clothV.push(-7.76,y,z,7.76,y,z); clothUV.push(0,j/ny,1,j/ny);
    if(j<ny) {const k=j*2; clothI.push(k,k+1,k+2,k+2,k+1,k+3);}
  }
  const clothG = new BufferGeometry();
  clothG.setAttribute('position',new Float32BufferAttribute(clothV,3));
  clothG.setAttribute('uv',new Float32BufferAttribute(clothUV,2));
  clothG.setIndex(clothI);
  const clothMaterial = new ShaderMaterial({
    uniforms:{uProgress:{value:0},uFace:{value:new Color(p.face)},uThread:{value:new Color(p.warm)},uCloth:{value:new Color(p.cloth)}},
    vertexShader:`varying vec2 vUV;void main(){vUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUV;uniform float uProgress;uniform vec3 uFace;uniform vec3 uThread;uniform vec3 uCloth;
      void main(){
        float row=floor(vUV.y*39.)/39.;
        if(row>uProgress)discard;
        float warp=1.-abs(fract(vUV.x*33.)*2.-1.);
        float weft=1.-abs(fract(vUV.y*39.)*2.-1.);
        float slub=.5+.5*sin(vUV.x*345.1+cos(vUV.y*382.2));
        float bundle=smoothstep(.45,.9,weft)*(.20+.27*warp+.13*slub);
        float weave=.52+.48*clamp(bundle*2.1,0.,1.);
        vec3 surface=uCloth*(.50+.50*weave)+uThread*(.05+.14*bundle);
        float feather=(smoothstep(0.,.20,vUV.x)*(1.-smoothstep(.80,1.,vUV.x)))
                     *(smoothstep(0.,.14,vUV.y)*(1.-smoothstep(.86,1.,vUV.y)));
        gl_FragColor=vec4(surface,feather);
      }`,side:DoubleSide, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:2, polygonOffsetUnits:5,
  });
  const cloth=new Mesh(clothG,clothMaterial); cloth.renderOrder=5; frame.add(cloth);
  for (let j=0;j<ny;j++) {
    const y=yy(j);
    const rowFade=.55+.45*Math.min(1,Math.min(j,ny-1-j)/4);
    const t=(y-3.27)/6.86;
    const zz=.42-1.65*t + (.155+.058*Math.sin(Math.PI*t))*Math.sin(Math.PI*t);
    d.stroke(frame,sample(150,(s)=> {
      const q=j%2?s:1-s;
      const inset=.10+.34*Math.abs(Math.sin(j*1.7));
      return [-7.77+inset+(15.54-2*inset)*q,y+.02*Math.sin(q*Math.PI),zz-(j%2?-1:1)*.059*Math.cos(q*(nx-1)*Math.PI)];
    }),{from:.566+j*.010,to:.615+j*.010,color:j%10>6?p.line:p.warm,opacity:(j%10>6?.92:.89)*rowFade,head:.58});
  }
  for (const sx of [-7.76,7.76]) {
    d.stroke(frame,sample(70,t=>{const y=3.3+t*6.7;const tt=(y-3.27)/6.86;return [sx,y,.42-1.65*tt+(.155+.058*Math.sin(Math.PI*tt))*Math.sin(Math.PI*tt)-.06];}),
      {from:.58,to:.72,color:p.lineDim,opacity:.55,head:.5});
  }
  for (const c of [-1,1]) {
    for (const y of [1.13,9.99]) {
      d.stroke(frame,sample(27,t=>[c*x+.32*Math.cos(t*tau),y+.31*Math.sin(t*tau),.63-(y-1)*.165]),{from:.57,to:.81,color:p.warmHot,opacity:.70});
    }
  }
  const shuttle = new Group();
  frame.add(shuttle); shuttle.position.set(3.72,6.55,.54);
  const outline = [[-1.37,-.095],[-.9,-.25],[.97,-.25],[1.46,0],[.91,.23],[-.92,.23],[-1.37,-.095]];
  d.polygon(shuttle,outline,.07,{from:.63,to:.84,base:p.face,rim:p.faceRim});
  d.stroke(shuttle,outline.map(([x,y])=>[x,y,.11]),{from:.58,to:.86,color:p.line});
  d.stroke(shuttle,[[-.85,-.04,.13],[.69,-.04,.13]],{from:.67,to:.90,color:p.warmHot,opacity:.85});
  return {root:d.root,setBuild(v){d.setBuild(v); cloth.visible=true; clothMaterial.uniforms.uProgress.value=1; shuttle.position.x=4.15-6.2*Math.max(0,(v-.61)/.39);},setPower(){},setIdle(){}};
}
export const site = {id:'naseej',palette:light,createObject:createLoom,introTo:.62,introSeconds:2.6,
  wideRadiusLtr:1.14,wideTargetXLtr:.25,narrowRadius:.70,narrowRadiusLtr:.72,narrowTargetY:-.12,narrowTargetYLtr:-.08,
  shots:[{p:0,r:32,elev:.20,az:.38,tx:.32,ty:5.7},{p:.49,r:30.2,elev:.28,az:.59,tx:.22,ty:5.62},{p:1,r:31,elev:.15,az:-.26,tx:.16,ty:5.7}],
};
export const darkSite={...site,palette:dark};
