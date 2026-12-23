export const vertex=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export const composite=`
 varying vec2 vUv;
 uniform sampler2D uFrom,uTo;
 uniform vec2 uResolution;
 uniform float uTime,uMix,uFromChapter,uToChapter;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float n=0.;float a=.5;for(int i=0;i<4;i++){n+=a*noise(p);p=p*2.04+vec2(2.2,1.6);a*=.5;}return n;}
 vec3 paper(vec2 uv,float chapter){
  vec3 cream=vec3(.87,.84,.77);float fine=hash(gl_FragCoord.xy+vec2(7.2,4.3))-.5;
  cream+=fine*.044+fbm(uv*vec2(15.,10.))*.038;
  float dark=step(chapter,.4)+step(2.6,chapter);
  // Directional ink cloud: irregular streaks with dry-brush grain.
  vec2 q=vec2((uv.x+uv.y*.28)*6.5,(uv.y-uv.x*.21)*19.-uTime*.035);
  float f=fbm(q),streak=fbm(vec2(uv.x*10.+uv.y*12.,(uv.y-uv.x*.20)*64.));
  float edge=.74+.15*sin(uv.x*5.8+.3)+.06*sin(uv.x*14.);
  float cloud=smoothstep(edge-.06,edge+.14,uv.y+(f-.48)*.41);
  float brush=smoothstep(.27,.7,f+streak*.20);
  float mask=cloud*dark*(.45+brush*.55);
  cream=mix(cream,vec3(.035,.032,.026)+(fine+.5)*.035,mask);
  if(chapter>2.5){float burst=exp(-length((uv-vec2(.62,.66))*vec2(1.6,1.))*4.7);cream=mix(cream,vec3(1.,.86,.49),burst*.38);}
  return cream;
 }
 vec3 imageLayer(sampler2D tex,vec2 uv,float chapter){
  vec4 col=texture2D(tex,uv);vec3 bg=paper(uv,chapter);
  vec2 dd=1./uResolution;float c=dot(col.rgb,vec3(.299,.587,.114));
  float a=dot(texture2D(tex,uv+vec2(dd.x*1.25,0.)).rgb,vec3(.299,.587,.114));float b=dot(texture2D(tex,uv+vec2(0.,dd.y*1.25)).rgb,vec3(.299,.587,.114));
  float edge=clamp((abs(c-a)+abs(c-b))*1.38,0.,.56);
  float hatch=step(.87,fract((gl_FragCoord.x+gl_FragCoord.y)*.189))*smoothstep(.64,.19,c)*.22;
  vec3 shaded=col.rgb*(1.-hatch-edge*.72)+vec3((hash(gl_FragCoord.xy)-.5)*.02);
  return mix(bg,shaded,col.a);
 }
 void main(){
  vec2 p=vUv;float time=uTime;
  if(uMix>=.999){gl_FragColor=vec4(imageLayer(uTo,p,uToChapter),1.);
   #include <colorspace_fragment>
   return;
  }
  float f=fbm(vec2(p.x*5.5,p.y*5.2)+vec2(time*.12,0.));float ripple=sin(p.y*21.+time*2.)*.075;
  float m=clamp(uMix,0.,1.);float threshold=p.x*.53+p.y*.18+f*.29+ripple;
  float k=m<=.001?0.:m>=.999?1.:smoothstep(threshold-.075,threshold+.075,m*1.23-.115);
  float warp=sin(m*3.14159)*.028;
  vec2 d=vec2(sin(p.y*30.+time*3.)+f-.5,cos(p.x*22.-time*2.)+f-.5)*warp;
  vec3 a=imageLayer(uFrom,clamp(p+d,vec2(0.),vec2(1.)),uFromChapter);
  vec3 b=imageLayer(uTo,clamp(p-d,vec2(0.),vec2(1.)),uToChapter);
  vec3 color=mix(a,b,k);
  float inkRim=(1.-abs(2.*k-1.))*step(.001,m)*step(m,.999);
  color=mix(color,vec3(.77,.14,.018),inkRim*.86);
  float darkEdge=smoothstep(.48,.96,inkRim);color=mix(color,vec3(.03,.019,.013),darkEdge*.7);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }
`;
