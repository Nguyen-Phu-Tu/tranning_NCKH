import { useEffect, useRef } from 'react'
import { CircuitBoard, Timer } from 'lucide-react'
import type { AgentStepState, Direction } from '../types/simulation'
import { directionNames, sumQueues } from '../traffic'

type Context = CanvasRenderingContext2D
interface Props { title: string; isAI: boolean; state: AgentStepState; step: number }
const approaches: Direction[] = ['north', 'east', 'south', 'west']

// Ground coordinates are east (+x) and south (+y). Heights are measured along +z.
// Both canvases share the same orthographic camera, looking from the southeast.
type Point = [number, number, number]
type Face = Point[]
type Footprint = { x: number; y: number; w: number; d: number }
type SceneObject = Footprint & { paint: () => void }
const unit = 1.26
function project([x, y, z]: Point) {
  return { x: 210 + (x - y) * unit * Math.sqrt(3) / 2, y: 224 + (x + y) * unit / 2 - z * unit }
}

function face(c: Context, points: Face, fill: string, stroke?: string, width = .65) {
  c.beginPath()
  points.forEach((p, i) => {
    const { x, y } = project(p)
    if (i === 0) c.moveTo(x, y)
    else c.lineTo(x, y)
  })
  c.closePath()
  c.fillStyle = fill
  c.fill()
  if (stroke) { c.lineWidth = width; c.strokeStyle = stroke; c.stroke() }
}

function rect(x: number, y: number, w: number, d: number, z = 0): Face {
  return [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]
}

// A convex cap and its base share the same winding. The camera is on the
// (1, 1, 1) diagonal, so a face is visible if its outward normal sums to > 0.
function solid(c: Context, base: Face, cap: Face, roof: string, east: string, south: string, rim?: string) {
  for (let i = 0; i < base.length; i++) {
    const j = (i + 1) % base.length
    const dx = base[j][0] - base[i][0]
    const dy = base[j][1] - base[i][1]
    const height = cap[i][2] - base[i][2]
    const incline = dx * (cap[i][1] - base[i][1]) - dy * (cap[i][0] - base[i][0])
    if ((dy - dx) * height + incline > 0) {
      face(c, [base[i], base[j], cap[j], cap[i]], dy > 0 ? east : south)
    }
  }
  face(c, cap, roof, rim)
}

function block(c: Context, x: number, y: number, w: number, d: number, bottom: number,
  height: number, roof: string, east: string, south: string, rim?: string) {
  solid(c, rect(x, y, w, d, bottom), rect(x, y, w, d, bottom + height), roof, east, south, rim)
}

// Rotate local approach geometry around the junction. Local +y is inbound,
// and the two right-hand inbound lanes always have negative local x.
function toWorld(x: number, y: number, z: number, i: number): Point {
  switch (i) {
    case 1: return [-y, x, z]
    case 2: return [-x, -y, z]
    case 3: return [y, -x, z]
    default: return [x, y, z]
  }
}

function laneRect(i: number, x: number, y: number, w: number, d: number, z = 0) {
  return rect(x, y, w, d, z).map(([a, b, h]) => toWorld(a, b, h, i))
}

const tile: Face = [[-134,-112,0],[-112,-134,0],[42,-134,0],[134,-42,0],
  [134,112,0],[112,134,0],[-42,134,0],[-134,42,0]]

function ground(c: Context) {
  const sky = c.createRadialGradient(210, 215, 30, 210, 215, 285)
  sky.addColorStop(0, '#203548')
  sky.addColorStop(1, '#0b1524')
  c.fillStyle = sky
  c.fillRect(0, 0, 420, 420)
  // Survey grid behind the raised street model.
  c.lineWidth = .55
  c.strokeStyle = '#29394b'
  c.beginPath()
  for (let i = -400; i <= 400; i += 19) {
    for (const [a, b] of [[[i,-550,-10],[i,550,-10]], [[-550,i,-10],[550,i,-10]]] as [Point, Point][]) {
      const start = project(a), end = project(b)
      c.moveTo(start.x, start.y)
      c.lineTo(end.x, end.y)
    }
  }
  c.stroke()
  c.save()
  c.shadowColor = '#030911'
  c.shadowBlur = 12
  c.shadowOffsetY = 7
  face(c, tile.map(([x,y]) => [x,y,-6]), '#102031')
  c.restore()
  solid(c, tile.map(([x,y]) => [x,y,-6]), tile, '#344759', '#203347', '#192c3e', '#536675')

  // All markings sit on the asphalt. Keep the crossings clear of the stop lines.
  for (let i = 0; i < 4; i++) {
    face(c, laneRect(i, -34, -134, 68, 100), '#1e293b')
    for (const x of [-34, 33]) face(c, laneRect(i, x, -134, 1, 96), '#99a8ac')
    for (const x of [-1.25, .4]) face(c, laneRect(i, x, -134, .85, 90), '#e7ba59')
    for (const x of [-17.25, 16.75]) {
      for (let y = -132; y < -46; y += 14) face(c, laneRect(i, x, y, .8, 6.8), '#a8b9c4')
    }
    for (let x = -31; x < 32; x += 6.2) face(c, laneRect(i, x, -42.5, 3.7, 5.8), '#e0e6e5')
    face(c, laneRect(i, -32, -46.5, 29.5, 1.5), '#e6ece9')
  }
  face(c, rect(-34.1, -34.1, 68.2, 68.2), '#1e293b')
}

function building(c: Context, x: number, y: number, w: number, d: number, h: number) {
  block(c, x - 1, y - 1, w + 2, d + 2, 0, 1.4, '#506476', '#344959', '#273d4d')
  block(c, x, y, w, d, 1.4, h, '#7890a1', '#526b80', '#384e63')
  // Recessed window bands on the two exposed street façades.
  for (let z = 4; z < h - 2; z += 7) {
    for (let u = 3; u < d - 4; u += 7) {
      const xx = x + w
      face(c, [[xx,y+u,z],[xx,y+u+4.4,z],[xx,y+u+4.4,z+3.2],[xx,y+u,z+3.2]],
        (u + z) % 5 === 0 ? '#d8bc83' : '#8daeb9')
    }
    for (let u = 3; u < w - 4; u += 7) {
      const yy = y + d
      face(c, [[x+u,yy,z],[x+u+4.4,yy,z],[x+u+4.4,yy,z+3.2],[x+u,yy,z+3.2]],
        (u + z) % 4 === 0 ? '#c4b183' : '#698998')
    }
  }
  block(c, x-.7, y-.7, w+1.4, d+1.4, h+1.4, 1.5, '#8299a9', '#61798c', '#51687c')
  face(c, rect(x+2, y+2, w-4, d-4, h+2.9), '#637c8e')
  block(c, x+4, y+4, w*.47, d*.38, h+2.9, 3, '#91a5af', '#587181', '#4b6172')
  for (let u = 5; u < w*.47 + 2; u += 3) {
    face(c, rect(x+u, y+5.5, 1, d*.38-3, h+5.9), '#627b8b')
  }
}

function tree(c: Context, x: number, y: number, r: number) {
  block(c, x-1.3, y-1.3, 2.6, 2.6, 0, 8, '#816d55', '#685948', '#514333')
  // Faceted crown with a sunlit top and progressively darker sides.
  const ring = (radius: number, z: number): Face => Array.from({ length: 8 }, (_, i) => {
    const a = (i + .5) * Math.PI / 4
    return [x + Math.cos(a)*radius, y + Math.sin(a)*radius, z]
  })
  const middle = ring(r, 8+r*.32)
  solid(c, ring(r*.64, 6), middle, '#3e796e', '#346858', '#2b554d')
  solid(c, middle, ring(r*.52, 8+r*1.2), '#6b9b84', '#4e846e', '#396c5c')
}

const carColors = [
  ['#88cfda','#438e9e','#326e80'], ['#a8bcdf','#6985b2','#465f88'],
  ['#c3d1c5','#809b8a','#596f65'],
]
function car(c: Context, i: number, x: number, y: number, colors: string[]) {
  const [roof, east, south] = colors
  const footprint = (w: number, d: number, z: number, offset = 0): Face => {
    const a = w/2, b = d/2, cut = 1
    return [[-a+cut,-b],[a-cut,-b],[a,-b+cut],[a,b-cut],[a-cut,b],[-a+cut,b],[-a,b-cut],[-a,-b+cut]]
      .map(([u,v]) => toWorld(x+u, y+v+offset, z, i))
  }
  solid(c, footprint(7.8, 12.8, .6), footprint(7.8, 12.8, 3.5), roof, east, south)
  solid(c, footprint(6.7, 8.4, 3.5), footprint(5.9, 4.8, 5.8, -.4), roof, '#315769', '#233f51')
  for (const offset of [-3.1, 1.65]) {
    face(c, laneRect(i, x+offset, y+4.8, 1.5, 1.1, 3.5), '#fff4bf')
    face(c, laneRect(i, x+offset, y-5.9, 1.5, .9, 3.5), '#ff8a78')
  }
}

const lampColors = ['#ff5e63', '#ffce45', '#45efa2']
function activeLamp(state: AgentStepState, i: number) {
  if (!state.phase.startsWith(i % 2 ? 'EW' : 'NS')) return 0
  return state.phase.endsWith('YELLOW') ? 1 : 2
}
function signal(c: Context, x: number, y: number, lit: number) {
  block(c, x-2.5, y-2.5, 5, 5, 0, 1.8, '#a6b8bd', '#718490', '#536775')
  block(c, x-1, y-1, 2, 2, 1.8, 13.2, '#afc0cb', '#91a5b0', '#546a79')
  // Orient the three lenses toward the viewer. The mast, housing and lenses
  // all use world-space heights and the same projection as the road.
  const head = (u: number, v: number, z: number): Point =>
    [x + (u+v)*Math.SQRT1_2, y + (v-u)*Math.SQRT1_2, z]
  const corners = (z: number): Face => [[-3.8,-2],[3.8,-2],[3.8,2],[-3.8,2]].map(([u,v]) => head(u,v,z))
  solid(c, corners(14), corners(34), '#637783', '#172633', '#172633', '#8699a0')
  for (let n = 0; n < 3; n++) {
    const z = 30.4 - n*6.35
    const disc: Face = Array.from({ length: 20 }, (_, j) => {
      const a = j * Math.PI / 10
      return head(2.26*Math.cos(a), 2.05, z + 2.5*Math.sin(a))
    })
    c.save()
    if (n === lit) { c.shadowColor = lampColors[n]; c.shadowBlur = 5 }
    face(c, disc, n === lit ? lampColors[n] : '#3c4a56', n === lit ? '#e3eee0' : '#596672', .45)
    c.restore()
  }
}

function paintObjects(c: Context, objects: SceneObject[]) {
  // For disjoint footprints whose screen columns overlap, the first box
  // entirely west or north of the other is behind it. Use that partial order
  // even when a long building footprint straddles another object's depth.
  const behind = (a: Footprint, b: Footprint) =>
    a.x+a.w-a.y > b.x-b.y-b.d && b.x+b.w-b.y > a.x-a.y-a.d &&
    (a.x+a.w <= b.x || a.y+a.d <= b.y)
  objects.sort((a,b) => (a.x+a.y+(a.w+a.d)/2) - (b.x+b.y+(b.w+b.d)/2))
  for (const o of objects) face(c, rect(o.x+1.6, o.y+1.6, o.w, o.d), '#0a192d45')
  const remaining = new Set(objects)
  function paint(o: SceneObject) {
    if (!remaining.delete(o)) return
    for (const other of remaining) if (behind(other, o)) paint(other)
    o.paint()
  }
  objects.forEach(paint)
}

function draw(c: Context, state: AgentStepState) {
  ground(c)
  const objects: SceneObject[] = []
  // Lower buildings on the near corner preserve the view of the crossing.
  for (const [x,y,w,d,h] of [[-107,-97,43,31,35],[-62,-119,22,29,21],
    [48,-90,30,32,26],[-94,48,33,28,24],[64,72,38,30,17],[48,104,24,20,12]]) {
    objects.push({ x, y, w, d, paint: () => building(c,x,y,w,d,h) })
  }
  for (const [x,y,r] of [[-48,-65,6],[-85,-48,6],[-117,-48,7],[44,-109,6],
    [86,-47,6],[-108,44,6],[-48,90,7],[47,72,6],[115,53,6],[82,113,6]]) {
    objects.push({ x: x-r, y: y-r, w: 2*r, d: 2*r, paint: () => tree(c,x,y,r) })
  }
  approaches.forEach((dir, i) => {
    const count = state.queues[dir]
    for (let n = 0; n < Math.min(12, count); n++) {
      const x = n % 2 ? -25 : -8.5
      const y = -54.5 - Math.floor(n/2)*14.5
      const [cx,cy] = toWorld(x,y,0,i)
      const w = i % 2 ? 12.8 : 7.8, d = i % 2 ? 7.8 : 12.8
      const colors = count >= 7 ? ['#ffb778','#db895a','#a86345'] : carColors[(i+n)%carColors.length]
      objects.push({ x: cx-w/2, y: cy-d/2, w, d, paint: () => car(c,i,x,y,colors) })
    }
    const [x,y] = toWorld(-38.5,-43,0,i)
    objects.push({ x: x-4.2, y: y-4.2, w: 8.4, d: 8.4, paint: () => signal(c,x,y,activeLamp(state,i)) })
  })
  paintObjects(c, objects)

  // Readouts are screen-facing overlays at the projected end of each road.
  // Keep the text upright and show the full count even if the lane is full.
  c.font = '600 14px "Segoe UI", sans-serif'
  c.textAlign = 'left'
  c.textBaseline = 'middle'
  approaches.forEach((dir, i) => {
    const label = directionNames[dir] + ' · ' + state.queues[dir]
    const width = Math.ceil(c.measureText(label).width) + 25
    const anchor = project(toWorld(0,-148,0,i))
    const x = Math.max(5, Math.min(415-width, anchor.x-width/2))
    const y = anchor.y + (i === 0 || i === 3 ? -9 : 9) - 11
    c.beginPath()
    c.roundRect(x, y, width, 22, 6)
    c.fillStyle = '#0c1929'
    c.fill()
    c.lineWidth = .9
    c.strokeStyle = '#5c7386'
    c.stroke()
    c.beginPath()
    c.arc(x+9, y+11, 2.9, 0, 2*Math.PI)
    c.fillStyle = lampColors[activeLamp(state,i)]
    c.fill()
    c.fillStyle = state.queues[dir] >= 7 ? '#ffc28c' : '#eef4f9'
    c.fillText(label, x+17, y+11)
  })
}

export default function IntersectionCanvas({ title, isAI, state, step }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const latest = useRef(state)
  const redraw = useRef<() => void>(() => {})
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    function paint() {
      if (!ctx) return
      const size = Math.max(1, Math.round(el.getBoundingClientRect().width * window.devicePixelRatio))
      if (el.width !== size || el.height !== size) { el.width = size; el.height = size }
      ctx.setTransform(size / 420, 0, 0, size / 420, 0, 0)
      draw(ctx, latest.current)
    }
    redraw.current = paint
    const observer = new ResizeObserver(paint)
    observer.observe(el)
    window.addEventListener('resize', paint)
    paint()
    return () => { observer.disconnect(); window.removeEventListener('resize', paint) }
  }, [])
  useEffect(() => { latest.current = state; redraw.current() }, [state])
  const Icon = isAI ? CircuitBoard : Timer
  const counts = approaches.map(dir => directionNames[dir] + ' ' + state.queues[dir]).join(', ')
  return <article className={'intersection panel ' + (isAI ? 'adaptive' : 'baseline')}>
    <header className="map-title"><span className="icon-tile"><Icon size={19} /></span><h3>{title}</h3></header>
    <div className="map-area"><canvas ref={canvas} width="420" height="420" role="img"
      aria-label={title + ', bước ' + step + ', ' + state.phase + ', hàng chờ ' + counts} /></div>
    <div className="map-readout"><span className="phase"><i className={state.phase.endsWith('GREEN') ? 'green' : 'yellow'} />{state.phase}</span>
      <span>Bước <b>{step}</b></span><span>Chờ <b>{sumQueues(state.queues)} xe</b></span></div>
  </article>
}
