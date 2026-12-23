import * as T from "three";
import {createActor,Actor} from "./character";
import {C,mat,mesh,box,ball,cyl,lathe,line,rod,ring,group,emissive,rng,shadow,textPanel} from "./geometry";
type Tower={group:T.Group;index:number;restY:number;panels:T.Group[]};
export type Stage={scene:T.Scene;camera:T.OrthographicCamera;actor:Actor;update:(t:number,p:number,moving:number,pointer:T.Vector2,hover:number)=>void;targets:T.Object3D[];towers:Tower[]};
function atmosphere(scene:T.Scene,i:number){
 scene.add(new T.HemisphereLight(0xfff8ed,0x756d64,1.35));
 const sun=new T.DirectionalLight(0xfff7ed,1.45);sun.position.set(-5,9,8);scene.add(sun);
 const floor=new T.Mesh(new T.PlaneGeometry(75,29),mat(0xcfc9b9));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,3.5);scene.add(floor);
 // batched fine ink scratches and broken ground brush ribbons.
 const random=rng(171+i),pos:number[]=[],cols:number[]=[];
 for(let j=0;j<220;j++){const x=(random()-.5)*37,z=(random()-.65)*24,y=.022,len=.1+random()*2.2;
   pos.push(x,y,z,x+len,y,z+(random()-.5)*.18);const v=.15+random()*.35;cols.push(v,v*.91,v*.77,v,v*.91,v*.77)}
 const geometry=new T.BufferGeometry();geometry.setAttribute("position",new T.Float32BufferAttribute(pos,3));geometry.setAttribute("color",new T.Float32BufferAttribute(cols,3));
 scene.add(new T.LineSegments(geometry,new T.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.4})));
 // Irregular dry-brush patches on the ground, batched into one geometry.
 const brushPos:number[]=[],brushColours:number[]=[];
 for(let j=0;j<85;j++){const x=(random()-.5)*32,z=(random()-.5)*20-2,w=.18+random()*2.5,h=.025+random()*.14;
  const c=.16+random()*.37;const shape=[[x-w*.5,.026,z],[x-w*.25,.026,z-h*.5],[x+w*.2,.026,z-h*.25],[x+w*.5,.026,z+h*.1],[x+w*.14,.026,z+h*.5],[x-w*.3,.026,z+h*.25]];
  for(let k=1;k<shape.length-1;k++){for(const v of [shape[0],shape[k],shape[k+1]]){brushPos.push(...v);brushColours.push(c,c*.94,c*.84)}}}
 const brushGeo=new T.BufferGeometry();brushGeo.setAttribute("position",new T.Float32BufferAttribute(brushPos,3));brushGeo.setAttribute("color",new T.Float32BufferAttribute(brushColours,3));scene.add(new T.Mesh(brushGeo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.44})));
 const hills=group(scene,0,-.15,-12);
 for(let j=0;j<11;j++){const x=-19+j*3.8,z=-random()*3,h=.27+random()*.9,w=2+random()*2.2;const pts=[-w,0,0,-w*.65,h*.65,0,-w*.20,h,0,w*.25,h*.66,0,w,0,0];const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pts,3));geo.setIndex([0,1,2,0,2,3,0,3,4]);geo.computeVertexNormals();mesh(hills,geo,new T.MeshBasicMaterial({color:j%3===0?0x403b32:0x766e5f,side:T.DoubleSide}),x,0,z)}
 return floor;
}
function consoleMachine(p:T.Object3D){
 const m=group(p,1.25,0,0);
 box(m,1.85,.17,1.5,0,.12,0,C.ink);box(m,1.58,1.38,1.16,0,.85,0,0x726859);
 box(m,1.42,1.03,.08,0,.92,.62,0x989081);box(m,1.12,.74,.08,0,.93,.68,C.steel);
 for(let r=0;r<5;r++)box(m,.78,.032,.045,0,.69+r*.12,.74,C.ink,false);
 for(const s of [-1,1]){box(m,.10,1.23,.12,s*.67,.84,.69,C.brass);for(let j=0;j<4;j++)ball(m,.035,.035,.025,s*.64,.35+j*.35,.77,C.ink,false)}
 const desk=group(m,0,1.64,.05);desk.rotation.x=-.26;
 box(desk,2.02,.27,1.48,0,0,0,C.cream);box(desk,1.8,.045,1.24,0,.16,0,0x4e473d);
 const consoleScreen=box(desk,.9,.044,.68,-.35,.20,.04,0xe8ae51);for(let r=0;r<3;r++)for(let k=0;k<4;k++)box(desk,.127,.056,.105,.3+k*.19,.205,-.34+r*.21,r===1?C.brass:C.cream);
 for(let row=0;row<4;row++)box(desk,.64-row*.09,.014,.028,-.45,.228,-.18+row*.15,0x69451f,false);
 const gear=group(m,.95,1.18,.04);gear.rotation.y=Math.PI/2;
 const wheel=cyl(gear,.42,.16,0,0,0,C.brass);wheel.rotation.x=Math.PI/2;
 ring(gear,.34,.045,0,0,.10,C.ink);for(let j=0;j<12;j++){const a=j*Math.PI/6;const tooth=box(gear,.13,.18,.15,.45*Math.cos(a),.45*Math.sin(a),0,C.steel);tooth.rotation.z=a}
 const holder=group(m,0,2.54,-.35);box(holder,1.68,1.22,.23,0,0,0,C.steel);
 const screen=mesh(holder,new T.PlaneGeometry(1.46,1.00),emissive(0xe7a845),0,0,.13);ring(holder,.28,.024,0,0,.17,C.ink);for(let j=0;j<10;j++){const a=j*Math.PI/5;rod(holder,[Math.cos(a)*.31,Math.sin(a)*.31,.17],[Math.cos(a)*.41,Math.sin(a)*.41,.17],.018,C.ink)}
 for(let j=0;j<3;j++){box(holder,.30,.026,.02,-.49,.35-j*.13,.16,C.ink,false);box(holder,.27,.026,.02,.52,-.28+j*.13,.16,C.ink,false)}
 rod(m,[-.5,1.7,-.5],[-.5,2.55,-.51],.08,C.steel);rod(m,[.5,1.7,-.5],[.5,2.55,-.51],.08,C.steel);
 const orbit=group(m,0,2.4,0);
 const rings=[ring(orbit,1.58,.016,0,0,0,C.amber),ring(orbit,1.75,.012,0,0,-.02,C.brass)];rings[0].rotation.x=.52;rings[1].rotation.x=-.53;
 const panels:T.Group[]=[];
 for(let j=0;j<5;j++){const a=j*Math.PI*2/5;panels.push(textPanel(orbit,.67,.45,Math.cos(a)*1.68,Math.sin(a)*1.0,.31+Math.sin(a)*.18,j))}
 // Cable curls along the floor.
 for(let j=0;j<2;j++){const path=new T.CatmullRomCurve3([new T.Vector3(.65,.35,.15),new T.Vector3(1.2,.26,.4+j*.13),new T.Vector3(1.4,.05,.7+j*.17),new T.Vector3(2.2,.05,.85+j*.18),new T.Vector3(2.45,.05,.6+j*.18)]);mesh(m,new T.TubeGeometry(path,25,.035,6,false),mat(C.ink))}
 return {m,gear,orbit,panels,consoleScreen,screen};
}
function floatingTower(p:T.Object3D,index:number,x:number,y:number,z:number):Tower{
 const g=group(p,x,y,z);g.rotation.y=.30;
 const h=[2.9,2.55,2.25,3.1][index],w=[1.05,1.10,1.08,1.0][index],d=.82;
 const base=box(g,w+0.25,.18,d+.23,0,-.12,0,C.ink);
 box(g,w+.13,.17,d+.13,0,.035,0,C.cream);
 box(g,w,h,d,0,h/2+.12,0,index%2?0xa99c87:0xc4b79d);
 // Thin black mullions/stone slabs, windows on front and exposed side.
 const floors=[5,4,4,5][index];for(let row=0;row<floors;row++){
  const yy=.35+(h-.35)*row/floors;
  box(g,w+.045,.034,d+.035,0,yy-.06,0,C.ink,false);
  for(let col=0;col<2;col++){
   const xx=(col-.5)*w*.43;
   box(g,w*.35,(h-.35)/floors*.64,.035,xx,yy+.16,d*.51,index===1&&row===1?C.brass:C.steel);
   box(g,.018,(h-.35)/floors*.59,.045,xx,yy+.16,d*.535,C.ink,false);
  }
  box(g,.028,(h-.35)/floors*.64,d*.65,w*.51,yy+.16,0,C.steel);
  rod(g,[w*.54,yy-.02,-d*.35],[w*.54,yy+.34,-d*.35],.01,C.ink);
 }
 if(index===0){box(g,w*.75,.22,d*.83,.05,h+.12,0,C.cream);box(g,w*.5,.28,d*.67,-.04,h+.36,0,C.steel)}
 if(index===1){box(g,w+.17,.11,d+.12,0,h+.17,0,C.brass);textPanel(g,.68,.48,0,h*.58,d*.55,1)}
 if(index===2){for(let j=0;j<7;j++){const m=box(g,w/7,.09,.39,-w/2+w/14+j*w/7,.89,d*.62,j%2?C.cream:C.redDark);m.rotation.x=.28}box(g,.65,.58,.04,0,.40,d*.53,C.ink)}
 if(index===3){box(g,w*.84,.55,.06,0,h*.40,d*.54,C.black);const tri=new T.Shape();tri.moveTo(-.07,-.11);tri.lineTo(.14,0);tri.lineTo(-.07,.11);tri.closePath();mesh(g,new T.ShapeGeometry(tri),emissive(C.amber),0,h*.4,d*.59);box(g,w*.60,.34,d*.72,0,h+.22,0,C.ink)}
 // Broken island stone wedges and orbiting data boards.
 for(let j=0;j<6;j++){const a=j*2.4;const rock=mesh(g,new T.DodecahedronGeometry(.14+j*.026,0),mat(j%2?C.steel:C.cream),Math.cos(a)*.40,-.25-(j%3)*.17,Math.sin(a)*.37,1,.85+(.1*j),.85,true);rock.rotation.set(j,.4*j,.2*j)}
 const panels=[textPanel(g,.48,.34,-.68,h*.54,.30,index),textPanel(g,.45,.30,.66,h*.31,.36,index+1)];
 g.traverse(o=>{o.userData.projectIndex=index});
 return {group:g,index,restY:y,panels};
}
function portal(p:T.Object3D){
 const g=group(p,1.65,0,-1.2);
 box(g,2.8,.16,1.48,0,.11,0,C.ink);box(g,2.4,.14,1.25,0,.26,0,C.cream);
 for(const s of [-1,1]){const pillar=lathe(g,[[.34,.0],[.35,.20],[.26,.32],[.21,1.25],[.19,2.9],[.23,3.05],[.17,3.45],[0,3.55]],s*1.06,.30,0,0x6a6254,1,1,.83);box(g,.11,2.45,.08,s*1.06,1.83,.25,C.cream);box(g,.04,2.37,.03,s*1.06,1.83,.30,C.brass);}
 const ringG=group(g,0,2.06,0);const arc=ring(ringG,1.06,.074,0,0,0,C.ink);arc.scale.y=1.68;
 const rim=ring(ringG,1.035,.023,0,0,.05,C.amber);rim.scale.y=1.68;
 const portalMat=new T.ShaderMaterial({uniforms:{uTime:{value:0}},side:T.DoubleSide,vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`
 varying vec2 vUv;uniform float uTime;void main(){vec2 p=(vUv-.5)*2.;float r=length(p);if(r>1.)discard;float a=atan(p.y,p.x);float swirl=sin(11.*r+3.*a-uTime*1.8)+sin(18.*r-6.*a+uTime*1.2);float f=smoothstep(-.4,1.3,swirl)*.22;vec3 c=mix(vec3(.98,.41,.065),vec3(1.,.96,.68),clamp(1.-r*.85+f,0.,1.));gl_FragColor=vec4(c,1.);}`});
 const disk=mesh(ringG,new T.PlaneGeometry(2.04,3.47),portalMat,0,0,-.04);
 const rays=group(g,0,2.15,-.08);for(let j=0;j<18;j++){const a=j*Math.PI*2/18;const r=1.25+.06*(j%3);rod(rays,[Math.cos(a)*r,Math.sin(a)*r*1.55,0],[Math.cos(a)*(r+.30),Math.sin(a)*(r+.30)*1.55,0],.013,j%2?C.amber:C.brass)}
 return {g,ringG,portalMat,disk,rays};
}
export function makeStage(index:number):Stage{
 const scene=new T.Scene();atmosphere(scene,index);const camera=new T.OrthographicCamera(-7,7,3.9,-3.9,.1,80);const actor=createActor(scene);
 let machine:ReturnType<typeof consoleMachine>|null=null,gate:ReturnType<typeof portal>|null=null;
 const towers:Tower[]=[],targets:T.Object3D[]=[];
 if(index===1){machine=consoleMachine(scene);actor.root.position.set(-1.25,0,.3);actor.root.rotation.y=.96;}
 if(index===2){actor.root.scale.setScalar(.64);actor.root.position.set(0,0,2.0);actor.root.rotation.y=2.85;
  [-3.7,-1.25,1.25,3.7].forEach((x,i)=>{const tw=floatingTower(scene,i,x,1.46,-1.9);towers.push(tw);targets.push(tw.group)});
  for(let i=0;i<3;i++){const x=-3.7+i*2.45;line(scene,[[x+.55,2.05,-.72],[x+.8,2.05,-.72],[x+1.1,2.26,-.72],[x+1.55,2.26,-.72],[x+1.9,2.,-.72]],C.brass);ball(scene,.058,.058,.058,x+1.1,2.26,-.72,C.amber,false)}
 }
 if(index===3){gate=portal(scene);actor.root.position.set(-2.1,0,1.25);actor.root.rotation.y=1.85}
 if(index===0){actor.root.position.set(-.1,0,0);actor.root.rotation.y=.90}
 const shade=shadow(scene,actor.root.position.x,actor.root.position.z,.86,.35);
 if(machine)shadow(scene,1.25,0,1.58,.75);if(gate)shadow(scene,1.65,-1.2,1.45,.76);
 // golden moving motes, fixed single point draw call.
 const random=rng(339+index),positions=new Float32Array(70*3),orig=new Float32Array(positions.length);
 for(let j=0;j<70;j++){orig[3*j]=(random()-.5)*15;orig[3*j+1]=random()*6;orig[3*j+2]=(random()-.6)*7}
 const geom=new T.BufferGeometry(),attr=new T.BufferAttribute(positions,3);geom.setAttribute("position",attr);
 const dust=new T.Points(geom,new T.PointsMaterial({color:0xe8a94b,size:.025,transparent:true,opacity:.82,depthWrite:false}));scene.add(dust);
 return {scene,camera,actor,towers,targets,update(t,p,moving,pointer,hover){
  const mobile=(camera.right-camera.left)<10;
  const yaw=[1.45,2.7,1.7,2.6][index]+pointer.x*.75+Math.sin(t*.24)*.25;
  camera.position.set(yaw,index===2?5.4:4.7,15+pointer.y*.6);camera.lookAt(index===3?.20:0,index===2?2.72:2.05,0);
  if(index===0){actor.root.position.x=(p-.5)*(mobile?1.0:2.6);actor.root.rotation.y=.68;actor.update(t,.50+moving*.5,0)}
  else if(index===1){actor.update(t,0,1);if(machine){machine.gear.rotation.z=t*.76;machine.orbit.rotation.z=Math.sin(t*.45)*.16;machine.panels.forEach((pan,j)=>{pan.position.z=.3+Math.sin(t*1.5+j)*.14;pan.rotation.y=Math.sin(t*.7+j)*.13})}}
  else if(index===2){actor.update(t,0,2);towers.forEach((tw,j)=>{tw.group.position.y=tw.restY+Math.sin(t*1.2+j*1.2)*.13;tw.group.rotation.y=.30+Math.sin(t*.65+j)*.05+(hover===j?pointer.x*.19:0);tw.group.scale.lerp(new T.Vector3().setScalar(hover===j?1.075:1),.09);tw.panels.forEach((panel,k)=>panel.position.y+=(Math.sin(t*1.6+j+k)*.02)*.06)})}
  else{actor.update(t,0,3);if(gate){gate.portalMat.uniforms.uTime.value=t;gate.rays.rotation.z=t*.04}}
  shade.position.x=actor.root.position.x;shade.position.z=actor.root.position.z-.05;
  for(let j=0;j<70;j++){positions[j*3]=orig[j*3]+Math.sin(t*.26+j)*.32;positions[j*3+1]=orig[j*3+1]+Math.sin(t*.7+j)*.22;positions[j*3+2]=orig[j*3+2]}attr.needsUpdate=true;
 }};
}
