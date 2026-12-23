import * as T from "three";
import {C,mat,mesh,box,ball,cyl,lathe,line,rod,ring,group,emissive} from "./geometry";
export type Actor={root:T.Group;update:(t:number,walk:number,mode:number)=>void};
export function createActor(parent:T.Object3D):Actor{
 const root=group(parent),body=group(root,0,1.97,0),head=group(body,0,1.16,0);
 // Tailored coat, sculpted shoulders and layered collar.
 lathe(body,[[0,-.08],[.28,-.08],[.39,.08],[.34,.35],[.43,.66],[.40,.82],[.25,.90],[0,.90]],0,0,0,C.red,1,1,.68);
 lathe(body,[[.17,.00],[.25,.13],[.30,.62],[.24,.82],[0,.83]],0,0,.095,C.cream,1,1,.36,false);
 box(body,.065,.83,.055,0,.43,.245,C.redDark,false);
 for(let j=0;j<4;j++)ball(body,.035,.035,.02,-.055,.2+j*.17,.278,C.ink,false);
 const collarL=box(body,.20,.34,.09,-.15,.72,.22,C.redDark);collarL.rotation.z=-.58;const collarR=box(body,.20,.34,.09,.15,.72,.22,C.redDark);collarR.rotation.z=.58;
 ball(body,.36,.22,.24,0,.83,-.14,C.redDark,true);ball(body,.29,.17,.23,0,.87,-.10,C.red,true);
 for(const side of [-1,1]){box(body,.20,.045,.035,side*.23,.15,.21,C.ink,false).rotation.z=side*.19;line(body,[[side*.31,.7,.14],[side*.27,.4,.21],[side*.32,.14,.14]],C.redDark)}
 // Open coat skirt with animated vertex waves, fronts split naturally.
 const skirtGeo=new T.BufferGeometry();const vertices:number[]=[],idx:number[]=[];const seg=32,rows=6;
 for(let j=0;j<=rows;j++){const v=j/rows;for(let k=0;k<=seg;k++){const a=.50+(Math.PI*2-1)*k/seg;const r=.31+.29*v;vertices.push(Math.sin(a)*r,-v*.91,Math.cos(a)*r*.72-.11*v);}}
 for(let j=0;j<rows;j++)for(let k=0;k<seg;k++){const i=j*(seg+1)+k;idx.push(i,i+1,i+seg+1,i+1,i+seg+2,i+seg+1)}
 skirtGeo.setAttribute("position",new T.Float32BufferAttribute(vertices,3));skirtGeo.setIndex(idx);skirtGeo.computeVertexNormals();const clothM=mat(C.red).clone();clothM.side=T.DoubleSide;const skirt=mesh(body,skirtGeo,clothM,0,.03,0);
 const hem=line(body,Array.from({length:seg+1},(_,k)=>vertices.slice((rows*(seg+1)+k)*3,(rows*(seg+1)+k)*3+3)),C.ink);
 // Face, hand-s sculpted jaw, individual hair locks, spectacle rims.
 cyl(body,.12,.28,0,.98,0,C.skin);
 ball(head,.235,.30,.22,0,.03,0,C.skin);ball(head,.185,.20,.19,0,-.13,.035,C.skin,false);
 ball(head,.043,.085,.045,-.236,.006,0,C.skin);ball(head,.043,.085,.045,.236,.006,0,C.skin);
 ball(head,.05,.066,.072,0,-.035,.228,C.skin,false);
 lathe(head,[[.0,.36],[.16,.34],[.25,.25],[.257,.13],[.235,.055],[.21,.035],[0,.035]],0,0,-.025,C.black,1,1,1.02);
 for(let i=0;i<8;i++){const r=ball(head,.095,.16,.095,-.195+i*.057,.27+Math.sin(i*.6)*.07,.065,C.black,false);r.rotation.z=-.5+i*.08}
 for(const s of [-1,1]){ball(head,.052,.034,.022,s*.097,.038,.216,C.white,false);ball(head,.018,.020,.018,s*.09,.035,.234,C.ink,false);line(head,[[s*.166,.11,.21],[s*.096,.13,.241],[s*.045,.115,.22]]); const eye=ring(head,.098,.012,s*.107,.042,.237,C.ink);eye.scale.y=.72;rod(head,[s*.19,.05,.24],[s*.24,.05,.02],.009,C.ink)}
 rod(head,[-.016,.044,.24],[.016,.044,.24],.011,C.ink);
 line(head,[[-.055,-.142,.199],[0,-.149,.215],[.056,-.141,.199]]);
 // Hips, knees and ankle articulation.
 const legs:{hip:T.Group;knee:T.Group;foot:T.Group}[]=[];
 for(const s of [-1,1]){
  const hip=group(root,s*.17,1.92,0);
  lathe(hip,[[0,-.03],[.13,0],[.155,-.12],[.13,-.56],[.10,-.71],[0,-.72]],0,0,0,C.black,1,1,.92);
  const knee=group(hip,0,-.66,0);ball(knee,.12,.13,.12,0,.02,0,C.black,false);
  lathe(knee,[[0,0],[.12,0],[.115,-.2],[.088,-.66],[.092,-.80],[0,-.82]],0,0,0,C.steel,1,1,.8);
  const foot=group(knee,0,-.80,.035);ball(foot,.135,.115,.23,0,-.07,.095,C.black);box(foot,.245,.052,.41,0,-.145,.085,C.cream,false);
  for(let j=0;j<3;j++) rod(foot,[-.07,-.001,.1+j*.047],[.07,-.001,.1+j*.047],.009,C.cream);
  legs.push({hip,knee,foot})
 }
 const arms:{shoulder:T.Group;elbow:T.Group;hand:T.Group}[]=[];
 for(const s of [-1,1]){
  const shoulder=group(body,s*.40,.69,0);
  ball(shoulder,.175,.17,.15,0,0,0,C.red);
  lathe(shoulder,[[0,0],[.15,0],[.14,-.18],[.125,-.44],[.115,-.49],[0,-.49]],0,0,0,C.red,1,1,.91);
  const elbow=group(shoulder,0,-.46,0);
  lathe(elbow,[[0,0],[.12,0],[.12,-.1],[.097,-.43],[0,-.44]],0,0,0,C.red,1,1,.94);
  cyl(elbow,.105,.055,0,-.425,0,C.redDark);
  const hand=group(elbow,0,-.51,0);ball(hand,.082,.127,.08,0,-.04,.015,C.skin);ball(hand,.04,.085,.038,-s*.065,-.015,.04,C.skin,false);
  for(let j=0;j<3;j++)line(hand,[[-.043+j*.036,-.11,.057],[-.043+j*.036,-.045,.071]],C.redDark);
  arms.push({shoulder,elbow,hand});
 }
 const lantern=group(arms[1].hand,0,-.24,.035);ring(lantern,.15,.018,0,.11,0,C.ink);
 box(lantern,.28,.04,.24,0,-.08,0,C.brass);box(lantern,.30,.045,.25,0,-.43,0,C.brass);
 mesh(lantern,new T.BoxGeometry(.22,.31,.18),emissive(0xffbf56),0,-.255,0,1,1,1,false);
 for(const x of [-.122,.122])for(const z of [-.103,.103])rod(lantern,[x,-.08,z],[x,-.43,z],.014,C.ink);
 const lamp=new T.PointLight(0xffb84b,1.3,2.4,2);lamp.position.y=-.22;lantern.add(lamp);
 return {root,update(t,walk,mode){
  const step=Math.sin(t*5.6)*walk; const shift=Math.cos(t*5.6)*walk;
  root.position.y=(-.32+Math.abs(shift)*.065)*root.scale.y;
  body.rotation.z=Math.sin(t*6)*walk*.045+Math.sin(t*1.3)*.012;body.rotation.x=-walk*.07;
  head.rotation.y=Math.sin(t*1.2)*.045;head.rotation.x=mode===1?.16:0;
  legs.forEach((l,i)=>{const k=i===0?1:-1;l.hip.rotation.x=step*k*.66;l.knee.rotation.x=Math.max(0,-step*k)*.82;l.foot.rotation.x=-l.knee.rotation.x*.5});
  arms.forEach((a,i)=>{const k=i===0?1:-1;
   a.shoulder.rotation.z=k*.11;a.shoulder.rotation.x=mode===1?-.65+Math.sin(t*4+i)*.08:-step*k*.33;
   a.elbow.rotation.x=mode===1?-1.08+Math.sin(t*3+i)*.12:-.12-(i===1?Math.max(0,-step)*.13:0);});
  lantern.visible=mode!==1;lantern.rotation.x=Math.sin(t*5.5)*walk*.1;lamp.intensity=1.1+Math.sin(t*11)*.18;
  const attr=skirtGeo.attributes.position;for(let j=0;j<=rows;j++)for(let k=0;k<=seg;k++){const i=j*(seg+1)+k,v=j/rows;attr.setXYZ(i,vertices[i*3]+Math.sin(t*2.3+k*.22)*v*v*.07,vertices[i*3+1]+Math.sin(t*2.8+k*.3)*v*.034,vertices[i*3+2]-.11*walk*v+Math.sin(t*2.4+k*.32)*v*v*.13)}attr.needsUpdate=true;
  const ha=hem.geometry.attributes.position;for(let k=0;k<=seg;k++){const i=rows*(seg+1)+k;ha.setXYZ(k,attr.getX(i),attr.getY(i),attr.getZ(i))}ha.needsUpdate=true;
 }};
}
