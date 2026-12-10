import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  FogExp2,
  GridHelper,
  Group,
  IcosahedronGeometry,
  LatheGeometry,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Points,
  PointsMaterial,
  RepeatWrapping,
  RingGeometry,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Timer,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const ORANGE = 0xff6a00
const ORANGE_LIGHT = 0xffa45c
const INK = 0x0a0a0b

/* ---------------------------------------------------------------- */
/*  Procedural textures (no image downloads)                         */
/* ---------------------------------------------------------------- */
function makeGlowTexture() {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.25, 'rgba(255,200,150,0.65)')
  g.addColorStop(0.6, 'rgba(255,106,0,0.18)')
  g.addColorStop(1, 'rgba(255,106,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

function makeHazardTexture() {
  const w = 256
  const h = 32
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = '#0b0b0c'
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#ff6a00'
  const stripe = 32
  for (let x = -h; x < w + h; x += stripe * 2) {
    ctx.beginPath()
    ctx.moveTo(x, h)
    ctx.lineTo(x + stripe, h)
    ctx.lineTo(x + stripe + h, 0)
    ctx.lineTo(x + h, 0)
    ctx.closePath()
    ctx.fill()
  }
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.wrapS = RepeatWrapping
  texture.repeat.set(9, 1)
  return texture
}

/* ---------------------------------------------------------------- */
/*  Safety helmet built from primitives                              */
/* ---------------------------------------------------------------- */
const DOME_H = 0.92
const BASE_Y = 0.12

function buildHelmet(shellMaterial) {
  const helmet = new Group()

  // Shell profile, from the crown down to the brim lip (x = radius, y = height).
  const profile = []
  for (let i = 0; i <= 28; i++) {
    const a = (i / 28) * (Math.PI / 2)
    profile.push(new Vector2(Math.sin(a) * 1.0 + 0.0001, Math.cos(a) * DOME_H + BASE_Y))
  }
  profile.push(
    new Vector2(1.015, 0.06),
    new Vector2(1.04, 0.01),
    new Vector2(1.1, -0.025),
    new Vector2(1.15, -0.05),
    new Vector2(1.155, -0.075),
    new Vector2(1.12, -0.085),
    new Vector2(1.0, -0.06),
    new Vector2(0.95, -0.03),
  )

  // Start the lathe at the back so the UV seam is hidden.
  const shellGeometry = new LatheGeometry(profile, 112, Math.PI, Math.PI * 2)
  const pos = shellGeometry.attributes.position
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const r = Math.hypot(x, z)
    if (y < 0.06 && r > 0.99) {
      // Pull the brim forward into a peak and tilt it slightly down.
      const front = Math.max(0, z / r) ** 3
      const extra = (r - 0.99) * front * 2.6
      const scale = (r + extra) / r
      pos.setXYZ(i, x * scale, y - extra * 0.3, z * scale)
    }
  }
  shellGeometry.computeVertexNormals()
  helmet.add(new Mesh(shellGeometry, shellMaterial))

  // Ridges (centre + two sides), following the dome curvature.
  const addRidge = (offsetX, tube) => {
    const radius = Math.sqrt(1 - offsetX * offsetX)
    const ridge = new Mesh(new TorusGeometry(radius, tube, 10, 72, Math.PI), shellMaterial)
    ridge.scale.set(1, DOME_H, 1)
    ridge.rotation.y = Math.PI / 2
    ridge.position.set(offsetX, BASE_Y, 0)
    helmet.add(ridge)
  }
  addRidge(0, 0.06)
  addRidge(0.4, 0.035)
  addRidge(-0.4, 0.035)

  // Front emblem: glowing ring + safety cross.
  const angle = 0.98
  const normal = new Vector3(0, Math.cos(angle) / DOME_H, Math.sin(angle)).normalize()
  const emblem = new Group()
  emblem.position.set(0, Math.cos(angle) * DOME_H + BASE_Y, Math.sin(angle) * 1.0).addScaledVector(normal, 0.02)
  emblem.lookAt(emblem.position.clone().add(normal))
  const white = new MeshBasicMaterial({ color: 0xffffff })
  const disc = new Mesh(new CircleGeometry(0.2, 40), new MeshStandardMaterial({ color: INK, roughness: 0.5 }))
  const ring = new Mesh(new TorusGeometry(0.2, 0.018, 8, 48), white)
  const barA = new Mesh(new BoxGeometry(0.2, 0.06, 0.01), white)
  const barB = new Mesh(new BoxGeometry(0.06, 0.2, 0.01), white)
  disc.position.z = -0.005
  emblem.add(disc, ring, barA, barB)
  helmet.add(emblem)

  // Elongate front-to-back like a real hard hat.
  helmet.scale.set(1, 1, 1.1)
  return helmet
}

/* ---------------------------------------------------------------- */
/*  Scene                                                            */
/* ---------------------------------------------------------------- */
export function createHeroScene(canvas, { reducedMotion = false, lowPower = false } = {}) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: !lowPower,
    alpha: true,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2))
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  scene.fog = new FogExp2(INK, 0.045)

  const camera = new PerspectiveCamera(32, 1, 0.1, 100)
  const cameraBase = new Vector3(0, 1.15, 9)
  const lookTarget = new Vector3(0, 0.15, 0)

  const pmrem = new PMREMGenerator(renderer)
  const room = new RoomEnvironment()
  const envMap = pmrem.fromScene(room, 0.04).texture
  room.dispose?.()
  scene.environment = envMap
  scene.environmentIntensity = 0.55

  const glowTexture = makeGlowTexture()
  const hazardTexture = makeHazardTexture()
  hazardTexture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

  /* Lights */
  scene.add(new AmbientLight(0xffffff, 0.18))
  const key = new DirectionalLight(0xffffff, 2.4)
  key.position.set(3.5, 5, 4)
  scene.add(key)
  const rim = new PointLight(ORANGE, 60, 16, 2)
  rim.position.set(-3, 2, -2.5)
  scene.add(rim)
  const fill = new PointLight(ORANGE_LIGHT, 14, 10, 2)
  fill.position.set(2.8, -0.6, 2.6)
  scene.add(fill)

  const root = new Group()
  scene.add(root)

  /* Back glow */
  const backGlow = new Sprite(
    new SpriteMaterial({
      map: glowTexture,
      color: ORANGE,
      transparent: true,
      opacity: 0.5,
      blending: AdditiveBlending,
      depthWrite: false,
      fog: false,
    }),
  )
  backGlow.scale.set(7, 7, 1)
  backGlow.position.set(0, 0.35, -2.2)
  root.add(backGlow)

  /* Helmet */
  const shellMaterial = new MeshPhysicalMaterial({
    color: ORANGE,
    roughness: 0.3,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
    emissive: 0xff3d00,
    emissiveIntensity: 0.07,
    side: DoubleSide,
  })
  const helmetPivot = new Group()
  const helmet = buildHelmet(shellMaterial)
  helmetPivot.add(helmet)
  root.add(helmetPivot)

  /* Wireframe "scan" shell */
  const shellWire = new LineSegments(
    new EdgesGeometry(new IcosahedronGeometry(2.05, 1)),
    new LineBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.2, depthWrite: false }),
  )
  shellWire.position.y = 0.3
  root.add(shellWire)

  const shellNodes = new Points(
    new IcosahedronGeometry(2.05, 1),
    new PointsMaterial({
      color: ORANGE_LIGHT,
      size: 0.09,
      map: glowTexture,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  )
  shellWire.add(shellNodes)

  /* Horizontal scanner ring sweeping over the helmet */
  const scanGeometry = new RingGeometry(1.5, 1.56, 128)
  scanGeometry.rotateX(-Math.PI / 2)
  const scanMaterial = new MeshBasicMaterial({
    color: ORANGE_LIGHT,
    transparent: true,
    opacity: 0,
    side: DoubleSide,
    blending: AdditiveBlending,
    depthWrite: false,
  })
  const scanRing = new Mesh(scanGeometry, scanMaterial)
  root.add(scanRing)

  /* Hazard-tape band */
  const band = new Mesh(
    new CylinderGeometry(2.45, 2.45, 0.2, 180, 1, true),
    new MeshBasicMaterial({ map: hazardTexture, side: DoubleSide, transparent: true, opacity: 0.92 }),
  )
  const bandPivot = new Group()
  bandPivot.position.y = -0.62
  bandPivot.rotation.set(0.1, 0, -0.06)
  bandPivot.add(band)
  root.add(bandPivot)

  /* Platform */
  const platform = new Mesh(
    new CylinderGeometry(1.5, 1.68, 0.14, 96),
    new MeshStandardMaterial({ color: 0x18181b, metalness: 0.85, roughness: 0.32 }),
  )
  platform.position.y = -1.0
  root.add(platform)

  const platformRing = new Mesh(new TorusGeometry(1.68, 0.014, 8, 180), new MeshBasicMaterial({ color: ORANGE }))
  platformRing.rotation.x = Math.PI / 2
  platformRing.position.y = -0.93
  root.add(platformRing)

  const outerRing = new Mesh(
    new TorusGeometry(2.05, 0.006, 6, 180),
    new MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.35 }),
  )
  outerRing.rotation.x = Math.PI / 2
  outerRing.position.y = -1.0
  root.add(outerRing)

  const floorGlow = new Mesh(
    new CircleGeometry(1.45, 64),
    new MeshBasicMaterial({
      map: glowTexture,
      color: ORANGE,
      transparent: true,
      opacity: 0.55,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  )
  floorGlow.rotation.x = -Math.PI / 2
  floorGlow.position.y = -0.92
  root.add(floorGlow)

  /* Floor grid */
  const grid = new GridHelper(36, 72, ORANGE, 0x2a2a2f)
  grid.position.y = -1.08
  grid.material.transparent = true
  grid.material.opacity = 0.32
  grid.material.depthWrite = false
  root.add(grid)

  /* Orbits with travelling nodes */
  const orbits = [
    { radius: 2.7, tilt: [1.25, 0, 0.35], speed: 0.45, phase: 0 },
    { radius: 3.05, tilt: [1.75, 0, -0.5], speed: -0.32, phase: 2.1 },
  ].map(({ radius, tilt, speed, phase }) => {
    const pivot = new Group()
    pivot.rotation.set(...tilt)
    pivot.position.y = 0.3
    const ring = new Mesh(
      new TorusGeometry(radius, 0.006, 6, 220),
      new MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.3 }),
    )
    const node = new Group()
    node.add(new Mesh(new SphereGeometry(0.05, 16, 16), new MeshBasicMaterial({ color: 0xffffff })))
    const halo = new Sprite(
      new SpriteMaterial({
        map: glowTexture,
        color: ORANGE,
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
        fog: false,
      }),
    )
    halo.scale.set(0.6, 0.6, 1)
    node.add(halo)
    pivot.add(ring, node)
    root.add(pivot)
    return { node, radius, speed, phase }
  })

  /* Rising sparks */
  const sparkCount = lowPower ? 140 : 320
  const sparkPositions = new Float32Array(sparkCount * 3)
  const sparkSpeeds = new Float32Array(sparkCount)
  const resetSpark = (i, randomY) => {
    const angle = Math.random() * Math.PI * 2
    const radius = 1.2 + Math.random() * 3.4
    sparkPositions[i * 3] = Math.cos(angle) * radius
    sparkPositions[i * 3 + 1] = randomY ? -1 + Math.random() * 4.5 : -1.05
    sparkPositions[i * 3 + 2] = Math.sin(angle) * radius - 0.5
    sparkSpeeds[i] = 0.12 + Math.random() * 0.4
  }
  for (let i = 0; i < sparkCount; i++) resetSpark(i, true)
  const sparkGeometry = new BufferGeometry()
  sparkGeometry.setAttribute('position', new BufferAttribute(sparkPositions, 3))
  const sparks = new Points(
    sparkGeometry,
    new PointsMaterial({
      color: ORANGE_LIGHT,
      size: 0.07,
      map: glowTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  )
  root.add(sparks)

  /* ------------------------------------------------------------ */
  /*  Interaction, sizing and loop                                 */
  /* ------------------------------------------------------------ */
  const pointer = { x: 0, y: 0 }
  const smoothPointer = { x: 0, y: 0 }
  const onPointerMove = (event) => {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  const resize = () => {
    const parent = canvas.parentElement
    const width = Math.max(1, parent?.clientWidth || canvas.clientWidth || 1)
    const height = Math.max(1, parent?.clientHeight || canvas.clientHeight || 1)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    // Keep the whole composition in frame on narrow (portrait) canvases.
    const tanHalf = Math.tan(MathUtils.degToRad(camera.fov / 2))
    const distance = Math.max(2.15 / tanHalf, 2.75 / (tanHalf * camera.aspect))
    cameraBase.z = MathUtils.clamp(distance, 7.2, 15)
    camera.updateProjectionMatrix()
    if (!running) renderFrame(staticTime)
  }

  const timer = new Timer()
  const staticTime = 2.4
  let running = false
  let frameId = 0

  function update(t, dt) {
    smoothPointer.x += (pointer.x - smoothPointer.x) * 0.05
    smoothPointer.y += (pointer.y - smoothPointer.y) * 0.05
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2)

    helmetPivot.position.y = Math.sin(t * 0.9) * 0.07 + 0.05
    helmetPivot.rotation.y = Math.sin(t * 0.35) * 0.65 + smoothPointer.x * 0.45 + scroll * 1.2
    helmetPivot.rotation.x = Math.sin(t * 0.6) * 0.04 + smoothPointer.y * 0.12 + 0.08
    helmetPivot.rotation.z = Math.sin(t * 0.5) * 0.03

    shellWire.rotation.y = t * 0.07
    shellWire.rotation.x = t * 0.04

    const phase = (t * 0.32) % 1
    scanRing.position.y = -0.25 + phase * 1.45
    scanRing.scale.setScalar(1 - phase * 0.28)
    scanMaterial.opacity = Math.sin(phase * Math.PI) * 0.85

    band.rotation.y = -t * 0.12
    hazardTexture.offset.x = (t * 0.02) % 1
    backGlow.material.opacity = 0.42 + Math.sin(t * 1.4) * 0.08

    orbits.forEach((orbit) => {
      const a = t * orbit.speed + orbit.phase
      orbit.node.position.set(Math.cos(a) * orbit.radius, Math.sin(a) * orbit.radius, 0)
    })

    for (let i = 0; i < sparkCount; i++) {
      sparkPositions[i * 3 + 1] += sparkSpeeds[i] * dt
      if (sparkPositions[i * 3 + 1] > 3.6) resetSpark(i, false)
    }
    sparkGeometry.attributes.position.needsUpdate = true

    root.position.y = scroll * 0.9
    camera.position.set(
      cameraBase.x + smoothPointer.x * 0.45,
      cameraBase.y - smoothPointer.y * 0.25 + scroll * 0.4,
      cameraBase.z + scroll * 1.5,
    )
    camera.lookAt(lookTarget)
  }

  function renderFrame(t, dt = 0) {
    update(t, dt)
    renderer.render(scene, camera)
  }

  let elapsed = 0
  function loop(timestamp) {
    frameId = requestAnimationFrame(loop)
    timer.update(timestamp)
    const dt = Math.min(timer.getDelta(), 0.05)
    elapsed += dt
    renderFrame(elapsed + staticTime, dt)
  }

  function setActive(active) {
    if (reducedMotion) return
    if (active && !running) {
      running = true
      timer.reset()
      frameId = requestAnimationFrame(loop)
    } else if (!active && running) {
      running = false
      cancelAnimationFrame(frameId)
    }
  }

  const onContextLost = (event) => {
    event.preventDefault()
    setActive(false)
  }
  canvas.addEventListener('webglcontextlost', onContextLost)

  resize()
  renderFrame(staticTime)

  function dispose() {
    setActive(false)
    window.removeEventListener('pointermove', onPointerMove)
    canvas.removeEventListener('webglcontextlost', onContextLost)
    scene.traverse((object) => {
      object.geometry?.dispose?.()
      const materials = Array.isArray(object.material) ? object.material : [object.material]
      materials.forEach((material) => material?.dispose?.())
    })
    timer.dispose()
    glowTexture.dispose()
    hazardTexture.dispose()
    envMap.dispose()
    pmrem.dispose()
    renderer.dispose()
  }

  return { resize, setActive, dispose }
}
