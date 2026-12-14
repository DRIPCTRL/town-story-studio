// Procedural Android-friendly 3D story scene. Every script paragraph gets its own timed beat.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export default {
 async create({THREE,scene,kit,makeCharacter}){
  scene.background=new THREE.Color('#8295a8');scene.fog=new THREE.Fog('#8295a8',24,95);
  scene.add(new THREE.HemisphereLight('#dcecff','#6d5c50',2));
  const sun=new THREE.DirectionalLight('#fff0d8',3);sun.position.set(-12,22,15);sun.castShadow=true;sun.shadow.mapSize.set(768,768);scene.add(sun);
  const floor=kit.ground(180,'ground');floor.position.y=-.04;scene.add(floor);
  for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
   if(Math.abs(i)<2&&Math.abs(j)<2)continue;
   const h=3+((i*i*7+j*j*11+Math.abs(i*j)*3)%11), color=['#c5b6a4','#9eafbd','#b8a6a0','#d2c6b3'][(i*i+j*j+30)%4];
   const b=kit.box(4.2,h,4.2,color);b.position.set(i*8,h/2-.05,j*8-18);scene.add(b);
   const roof=kit.box(4.35,.18,4.35,'#454c59');roof.position.set(i*8,h-.05,j*8-18);scene.add(roof);
   for(let y=1.2;y<h-.4;y+=1.5)for(const x of [-1.2,1.2]){const w=kit.box(.55,.7,.07,'#e7d9a6');w.position.set(i*8+x,y,j*8-15.86);scene.add(w)}
  }
  const hero=makeCharacter({body:'#273b63',skin:'#d9a77d'});hero.position.set(0,0,0);scene.add(hero);
  const aura=new THREE.Mesh(new THREE.TorusGeometry(1.35,.045,8,48),new THREE.MeshBasicMaterial({color:'#8cecff'}));aura.rotation.x=Math.PI/2;aura.position.y=.08;scene.add(aura);
  const particles=[];for(let i=0;i<55;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.07+(i%4)*.025,0),new THREE.MeshBasicMaterial({color:'#a9eaff',transparent:true,opacity:.7}));m.userData={phase:i*1.73,radius:1.5+(i%8)*.34,speed:.35+(i%7)*.09};scene.add(m);particles.push(m)}
  return {hero,aura,particles};
 },
 update({THREE,scene,camera,state,raw,dur,index,globalT,line}){
  const p=clamp(raw/Math.max(.01,dur)),text=String(line||'').toLowerCase();
  const power=/time stop|freeze|stopped time|frozen/.test(text)?'time':/fire|flame|burn|heat/.test(text)?'fire':/electric|lightning|shock|thunder/.test(text)?'electric':/ice|snow/.test(text)?'ice':/teleport|disappear|vanish/.test(text)?'teleport':/fly|float|gravity|lift/.test(text)?'gravity':/speed|fast|run/.test(text)?'speed':'energy';
  const colors={time:'#a9c8ff',fire:'#ff713d',electric:'#fff36b',ice:'#8cf5ff',teleport:'#d9a0ff',gravity:'#b9ffca',speed:'#fff0a6',energy:'#8cecff'},c=new THREE.Color(colors[power]);
  state.aura.material.color.copy(c);state.aura.scale.setScalar(1+.13*Math.sin(globalT*3));
  state.hero.position.x=Math.sin(globalT*.45+index)*.55;state.hero.rotation.y=Math.sin(globalT*.6)*.14;
  state.hero.userData.armR.rotation.x=Math.sin(raw*3)*.3;state.hero.userData.head.rotation.y=Math.sin(raw*1.7)*.12;
  state.particles.forEach((m,i)=>{const q=m.userData.phase+globalT*m.userData.speed*(power==='time'?.04:1),r=m.userData.radius*(power==='gravity'?1+.25*Math.sin(globalT*2):1);m.position.set(Math.cos(q)*r,1.4+Math.sin(q*1.3)*(.4+(power==='gravity'?1:0)),Math.sin(q)*r);m.material.color.copy(c);m.visible=power!=='time'||i%3===0});
  camera.position.set(Math.sin(globalT*.22)*.45,2.25,7.7-.65*Math.sin(p*Math.PI));camera.lookAt(0,1.15,0);
  const bg=power==='time'?'#53617d':'#8295a8';scene.fog.color.set(bg);scene.background.set(bg);
 }
};
