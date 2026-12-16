const assert = require('node:assert/strict')
const source = require('node:fs').readFileSync(process.argv[2] || `${__dirname}/client.js`, 'utf8')
const start = source.indexOf('    const SCENES =')
const end = source.indexOf('    function TankCanvas(')
assert.ok(start > 0 && end > start)
const {createTank, sceneList, schoolList, preferences, waterBox, layers, current, levelFor, fitPanel, photoWidth, photoCrop, fishOffset} = Function(source.slice(start,end) + '\nreturn {createTank, sceneList, schoolList, preferences, waterBox, layers, current, levelFor, fitPanel, photoWidth, photoCrop, fishOffset}')()
assert.deepEqual(sceneList.map(row=>row[1]), ['荷兰景','苔木溪湾','晴川草坡','青龙石峰','白沙峡谷','红霞草坡','月光浮岛','竹影双岸','实景·雨林沉木缸','实景·荷兰水草缸','实景·青龙石草坡缸'])
for (const scene of ['lilies','foil']) assert.deepEqual(preferences({scene,school:'neon'}),{scene:'dutch',school:'neon'})
assert.equal(layers.length,3)
for (const [scene] of sceneList) for(const [school] of schoolList) assert.deepEqual(preferences({scene,school}), {scene,school})
for (const scene of ['nature','iwagumi','bare','zen','river','blackwater','reef','photoNature','photoReef']) assert.deepEqual(preferences({scene,school:'clown'}),{scene:'dutch',school:'mixed'})
for (const [w,h] of [[460,250],[300,600],[800,170],[600,300]]) for(const photo of [true,false]) {
  const crop=photoCrop(w,h)
  assert.ok(crop.x>=-1e-6 && crop.y>=-1e-6 && crop.x+crop.sw<=1774.001 && crop.y+crop.sh<=887.001)
  assert.ok(Math.abs(crop.sw/crop.sh-w/h)<1e-6 && (Math.abs(crop.sw-1774)<.001 || Math.abs(crop.sh-887)<.001))
  const b=waterBox(w,h,h*.4,photo)
  assert.equal(b.left,0)
  assert.equal(b.surface,h*.4)
  assert.equal(b.scale,Math.min(w/1774,(b.bed-b.surface)/887)*(photo?1.2:1.5))
  const t=createTank(), f=t.fish[10]
  f.pitch=.4
  const offset=fishOffset(f,b), mx=.46*f.len*f.sx*Math.cos(f.pitch), my=.46*f.len*Math.sin(f.pitch)
  assert.ok(Math.abs((f.x+mx+offset.x)*b.scale-(f.x+mx)*b.xScale)<.001)
  assert.ok(Math.abs((f.y+my+offset.y)*b.scale-(f.y+my)*b.yScale)<.001)
  assert.equal(t.tap((f.x+offset.x)*b.scale/b.xScale,(f.y+offset.y)*b.scale/b.yScale,0,0,b),true)
  assert.ok(b.surface>=0 && b.bed<=h+.001 && b.left>=-.001)
  assert.ok(Math.abs(b.left+887*b.xScale-w/2)<.001)
}
assert.ok(levelFor(0)>levelFor(1))
assert.notEqual(current(1,.1),current(1,.9))
assert.equal(photoWidth(460,250,2),1000)
assert.equal(photoWidth(2000,1200,2),1774)
for (const [width,height] of [[614,375],[250,140],[1280,800]]) {
  const b=fitPanel({w:460,h:250},{x:900,y:520},width,height)
  assert.ok(b.x>=8 && b.y>=8 && b.x+b.w<=width-8 && b.y+b.h<=height-8)
  assert.deepEqual(fitPanel(b,b,width,height),b)
}
const wide=waterBox(800,170,25.5,false), probe=createTank(), target=probe.fish[10]
assert.equal(probe.tap(target.x-50,target.y,4/wide.scale,0,wide),false)
const center=target.x+.46*target.len*(1-wide.scale/wide.xScale)
assert.equal(probe.tap(center,target.y,0,0,wide),true)
const front=probe.fish[4], regular=waterBox(460,250,30,false)
assert.equal(probe.tap(front.x,front.y,0,1,regular),true)
const rush=createTank()
rush.step(8)
for (const x of [1715,528,1384,1037,1029]) assert.equal(rush.feed(x),true)
assert.equal(rush.feed(300),false)
const reverse=rush.fish.map(()=>0)
for(let frame=0;frame<1800 && rush.pellets.length;frame++) {
  const xs=rush.fish.map(f=>f.x)
  rush.step(1/60)
  rush.fish.forEach((f,i)=>{
    const d=(f.x-xs[i])*f.face
    reverse[i]=Math.abs(f.sx)>.99 && d<0 ? reverse[i]-d : 0
    assert.ok(reverse[i]<5,`fish ${i} swam backwards ${reverse[i]}px`)
  })
}
assert.equal(rush.pellets.length,0)
console.log('Bounds, render size, wide-window taps, depth and 20-pellet regression passed')
for (const fps of [30,60,120]) {
  const t=createTank()
  for(let i=0;i<fps*30;i++){
    const old=t.fish.map(f=>[f.x,f.y]);t.step(1/fps)
    t.fish.forEach((f,k)=>assert.ok(Math.hypot(f.x-old[k][0],f.y-old[k][1])<160/fps))
  }
}
console.log(`${sceneList.length} scenes, preferences, water box and frame rate checks passed`)
const tank = createTank()
assert.equal(tank.fish.length, 12)
const stats = tank.fish.map(() => ({ distance: 0, turns: 0, min: Infinity, max: 0 }))
for (let i = 0; i < 120 * 60; i++) {
  const before = tank.fish.map(f => ({ ...f }))
  tank.step(1 / 60)
  tank.fish.forEach((f, j) => {
    const s = stats[j], prev = before[j]
    assert.ok(f.x >= 0 && f.x <= 1774 && f.y >= 0 && f.y <= 887)
    assert.ok(Math.abs(f.len - (70 + 62*f.z)*1.16) < .001 && f.z >= 0 && f.z <= 1)
    assert.ok(Math.abs(f.face) === 1 && f.sx * f.face >= .349)
    s.distance += Math.hypot(f.x - prev.x, f.y - prev.y)
    if (f.face !== prev.face) s.turns++
    if (j < 2) {
      assert.ok(f.z < .46 && f.y >= 460 && f.y <= 650)
      s.min = Math.min(s.min, f.x)
      s.max = Math.max(s.max, f.x)
    }
  })
}
assert.ok(stats.slice(0, 2).every(s => s.min <= 500 && s.max >= 1150))
const speeds = stats.map(s => s.distance / 120)
assert.ok(speeds.every(v => v >= 75 && v <= 112.5))
assert.ok(stats.every(s => s.turns <= 17))
console.log('120s cruise, px/s:', Math.min(...speeds).toFixed(1), 'to', Math.max(...speeds).toFixed(1))

// No taps or food: change only one neighbour's starting position per control.
const school = createTank(), noLeader = createTank(), noPass = createTank()
noLeader.fish[4].x = 480
noPass.fish[9].x = 1650
for (const t of [school, noLeader, noPass]) t.step(4)
const leader = school.fish[4], tail = school.fish[7], solo = noLeader.fish[7]
assert.ok(leader.face === tail.face && leader.x < tail.x && tail.x < solo.x - 25)
const together = Math.abs(leader.y - tail.y)
assert.ok(together < 45 && tail.y > solo.y + 60)
const dodge = noPass.fish[8].y - school.fish[8].y
assert.ok(dodge > 5 && school.fish[8].face === 1 && school.fish[9].face === -1)
school.step(3)
assert.ok(leader.face === tail.face && Math.abs(leader.y - tail.y) > together + 25)
console.log(`No taps: followed then split; passing deflection ${dodge.toFixed(1)}px`)

const tapped = createTank(), idle = createTank()
const rear = tapped.fish[0], near = tapped.fish[11]
assert.equal(tapped.tap(rear.x,rear.y,0,1),false)
assert.equal(tapped.tap(887,45),false)
assert.equal(tapped.tap(near.x,near.y),true)
assert.equal(tapped.pellets.length,0)
tapped.step(.25); idle.step(.25)
assert.ok(idle.fish[11].x-near.x>20)
// 第六条鱼在底部避让区内，向上躲而不是往底砂里钻。
assert.ok(tapped.fish[5].y < idle.fish[5].y - 1)
assert.equal(tapped.fish[9].x,idle.fish[9].x)
tapped.step(2);const lastX=near.x;tapped.step(.1)
assert.ok(Math.abs(near.x-lastX)<12)
console.log('Tap, occlusion, nearby response and recovery passed')

for (const x of [0, 460, 887, 1400, 1774]) {
  const { fish, step, feed, pellets } = createTank()
  feed(x)
  assert.equal(pellets.length, 4)
  assert.ok(pellets.every(p => p.y < 50 && Math.abs(p.x - x) <= 20))
  let frames = 0
  while (pellets.length && frames++ < 900) {
    const old = pellets.slice()
    const y = pellets[0].y
    step(1 / 60)
    assert.ok(Math.abs(old[0].y - y - 25 / 60) < 1e-6)
    for (const p of old) if (!pellets.includes(p)) {
      assert.ok(fish.some(f => Math.hypot(p.x - f.x - f.sx * .46 * f.len * Math.cos(f.pitch),
        p.y - f.y - .46 * f.len * Math.sin(f.pitch)) <= 5))
    }
  }
  assert.equal(pellets.length, 0)
  console.log(`x=${x}: 4 mouth contacts in ${(frames / 60).toFixed(2)}s`)
}
