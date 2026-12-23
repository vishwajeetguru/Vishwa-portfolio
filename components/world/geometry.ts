import * as T from "three";
export const C={paper:0xfaf6ee,ink:0x191815,red:0xd9480f,redDark:0x973510,amber:0xf59e0b,brass:0xb38c4c,steel:0x65645d,cream:0xe7dcc1,skin:0xc89067,black:0x21211f,white:0xfff6df};
const ramp=new T.DataTexture(new Uint8Array([52,128,209,255]),4,1,T.RedFormat);
ramp.needsUpdate=true;ramp.minFilter=T.NearestFilter;ramp.magFilter=T.NearestFilter;
const mats=new Map<number,T.MeshToonMaterial>(), outlines=new T.MeshBasicMaterial({color:C.ink,side:T.BackSide});
export const mat=(color:number)=>{if(!mats.has(color))mats.set(color,new T.MeshToonMaterial({color,gradientMap:ramp}));return mats.get(color)!};
export const emissive=(color= C.amber)=>new T.MeshBasicMaterial({color});
export const inkMat=new T.LineBasicMaterial({color:C.ink});
const boxGeo=new T.BoxGeometry(1,1,1),sphereGeo=new T.SphereGeometry(1,20,14),cylGeo=new T.CylinderGeometry(1,1,1,24);
export function mesh(parent:T.Object3D,geo:T.BufferGeometry,material:T.Material,x=0,y=0,z=0,sx=1,sy=1,sz=1,outline=false){
 const m=new T.Mesh(geo,material);m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);
 if(outline){const o=new T.Mesh(geo,outlines);o.scale.set(1.045,1.045,1.045);o.renderOrder=-1;m.add(o)}
 return m;
}
export function box(p:T.Object3D,w:number,h:number,d:number,x:number,y:number,z:number,c:number,line=true){return mesh(p,boxGeo,mat(c),x,y,z,w,h,d,line)}
export function ball(p:T.Object3D,sx:number,sy:number,sz:number,x:number,y:number,z:number,c:number,line=true){return mesh(p,sphereGeo,mat(c),x,y,z,sx,sy,sz,line)}
export function cyl(p:T.Object3D,r:number,h:number,x:number,y:number,z:number,c:number,line=true){return mesh(p,cylGeo,mat(c),x,y,z,r,h,r,line)}
export function lathe(p:T.Object3D,points:number[][],x:number,y:number,z:number,c:number,sx=1,sy=1,sz=1,line=true){return mesh(p,new T.LatheGeometry((points[0][1]>points[points.length-1][1]?[...points].reverse():points).map(([r,h])=>new T.Vector2(r,h)),24),mat(c),x,y,z,sx,sy,sz,line)}
export function line(p:T.Object3D,points:number[][],color=C.ink){const g=new T.BufferGeometry().setFromPoints(points.map(v=>new T.Vector3(v[0],v[1],v[2])));const l=new T.Line(g,new T.LineBasicMaterial({color,transparent:true,opacity:.92}));p.add(l);return l;}
export function rod(p:T.Object3D,a:number[],b:number[],r:number,c:number,outline=false){const start=new T.Vector3(...a),end=new T.Vector3(...b),d=new T.Vector3().subVectors(end,start);const m=cyl(p,r,d.length(),...start.clone().add(end).multiplyScalar(.5).toArray(),c,outline);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m;}
export function ring(p:T.Object3D,r:number,t:number,x:number,y:number,z:number,c:number,axis="z"){const m=mesh(p,new T.TorusGeometry(r,t,8,60),mat(c),x,y,z,1,1,1,false);if(axis==="y")m.rotation.x=Math.PI/2;return m}
export function group(p:T.Object3D,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;}
export function rng(seed:number){return ()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
export function shadow(p:T.Object3D,x:number,z:number,rx:number,rz:number){const m=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x5a4a32,transparent:true,opacity:.13,depthWrite:false}));m.position.set(x,.04,z);m.rotation.x=-Math.PI/2;m.scale.set(rx,rz,1);p.add(m);return m}
export function textPanel(p:T.Object3D,w:number,h:number,x:number,y:number,z:number,kind:number){
 const g=group(p,x,y,z);box(g,w,h,.07,0,0,0,0x2a2822,true);box(g,w*.91,h*.86,.06,0,0,.05,0xd8bc79,false);
 for(let j=0;j<5;j++){const k=(j+kind)%4;box(g,w*(.24+k*.1),.023,.025,-w*.32+w*(.24+k*.1)/2,h*.31-j*h*.14,.097,C.ink,false)}
 for(let j=0;j<4;j++)box(g,.038+(kind%2)*.01,h*(.12+.055*j),.025,w*(.15+j*.13),-h*.30+h*(.06+.0275*j),.1,C.redDark,false);
 return g;
}
