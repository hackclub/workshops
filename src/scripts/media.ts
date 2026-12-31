// Pictures, clips, videos, PDFs, 3D models and KiCad drawings inside a guide.
// The markup comes from src/lib/embeds.ts; this file makes it work in the browser.
// Heavy parts (pdf.js, three.js) only load when that kind of embed scrolls into view.

// Going to another page swaps the guide without loading the site again, so what a guide set up outside its own text
// (the picture viewer, a running 3D model, an observer) is put away when the reader leaves it.
let leaving: (() => void)[] = []
const onLeave = (fn: () => void) => leaving.push(fn)

const reduceMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Run `fn` once, the first time `el` comes near the screen. */
function whenNear(el: Element, fn: () => void, margin = '400px') {
  const io = new IntersectionObserver(
    entries => {
      if (entries.some(e => e.isIntersecting)) {
        io.disconnect()
        fn()
      }
    },
    { rootMargin: margin }
  )
  io.observe(el)
  onLeave(() => io.disconnect())
}

/* ---------- Pictures: a gallery viewer over every picture in the guide ---------- */

function setUpViewer(root: HTMLElement) {
  const pics = [
    ...root.querySelectorAll<HTMLImageElement>(
      'figure.media:not(.clip) img, .sl-markdown-content > p img'
    )
  ].filter(img => !img.closest('a, .next, .finish, .file-card'))
  if (!pics.length) return

  const dlg = document.createElement('dialog')
  dlg.className = 'viewer'
  dlg.setAttribute('aria-label', 'Picture viewer')
  dlg.innerHTML = `
    <div class="viewer-top">
      <span class="viewer-count" aria-live="polite"></span>
      <button type="button" class="viewer-btn viewer-close" aria-label="Close">✕</button>
    </div>
    <div class="viewer-stage"><img alt="" /></div>
    <button type="button" class="viewer-btn viewer-prev" aria-label="Previous picture">‹</button>
    <button type="button" class="viewer-btn viewer-next" aria-label="Next picture">›</button>
    <p class="viewer-caption"></p>`
  document.body.append(dlg)
  onLeave(() => dlg.remove())

  const stage = dlg.querySelector<HTMLElement>('.viewer-stage')!
  const big = stage.querySelector('img')!
  const count = dlg.querySelector<HTMLElement>('.viewer-count')!
  const caption = dlg.querySelector<HTMLElement>('.viewer-caption')!
  const prev = dlg.querySelector<HTMLButtonElement>('.viewer-prev')!
  const next = dlg.querySelector<HTMLButtonElement>('.viewer-next')!
  let at = 0

  const show = (i: number) => {
    at = (i + pics.length) % pics.length
    const img = pics[at]
    big.src = img.dataset.full ?? img.src // the original, not the smaller copy in the page
    big.alt = img.alt
    const cap = img
      .closest('figure')
      ?.querySelector('figcaption')
      ?.textContent?.trim()
    caption.textContent = cap || img.alt || ''
    count.textContent = pics.length > 1 ? `${at + 1} of ${pics.length}` : ''
    dlg.classList.remove('actual')
    stage.scrollTo(0, 0)
  }
  const one = pics.length < 2
  prev.hidden = next.hidden = one

  pics.forEach((img, i) => {
    img.classList.add('zoomable')
    img.tabIndex = 0
    img.setAttribute('role', 'button')
    img.setAttribute('aria-label', `See bigger: ${img.alt || 'picture'}`)
    const open = () => {
      show(i)
      dlg.showModal()
    }
    img.addEventListener('click', open)
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        open()
      }
    })
  })

  prev.addEventListener('click', () => show(at - 1))
  next.addEventListener('click', () => show(at + 1))
  dlg
    .querySelector('.viewer-close')!
    .addEventListener('click', () => dlg.close())
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1)
    if (e.key === 'ArrowRight') show(at + 1)
  })
  // Tap outside the picture to close; tap the picture to see it at full size.
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target === stage) dlg.close()
  })
  big.addEventListener('click', () => {
    if (
      big.naturalWidth > stage.clientWidth ||
      big.naturalHeight > stage.clientHeight
    )
      dlg.classList.toggle('actual')
  })

  // Swipe left or right on a phone.
  let x0: number | null = null
  stage.addEventListener(
    'touchstart',
    e => {
      x0 = e.touches.length === 1 ? e.touches[0].clientX : null
    },
    { passive: true }
  )
  stage.addEventListener('touchend', e => {
    if (x0 === null || one || dlg.classList.contains('actual')) return
    const dx = e.changedTouches[0].clientX - x0
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1))
    x0 = null
  })
}

/* ---------- Short clips: play while on screen, with a pause button ---------- */

function setUpClips(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('.clip-frame').forEach(frame => {
    const video = frame.querySelector('video')!
    const btn = frame.querySelector<HTMLButtonElement>('.clip-toggle')!
    let paused = reduceMotion() // someone who asked for less motion starts paused
    const sync = () => {
      const playing = !video.paused
      btn.setAttribute(
        'aria-label',
        playing ? 'Pause the clip' : 'Play the clip'
      )
      frame.classList.toggle('is-paused', !playing)
    }
    video.addEventListener('play', sync)
    video.addEventListener('pause', sync)
    btn.addEventListener('click', () => {
      paused = !video.paused
      if (paused) video.pause()
      else video.play().catch(() => {})
    })
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !paused) video.play().catch(() => {})
        else if (!e.isIntersecting) video.pause()
      },
      { threshold: 0.4 }
    )
    io.observe(frame)
    onLeave(() => io.disconnect())
    sync()
  })
}

/* ---------- YouTube and Vimeo: load the player only when someone presses play ---------- */

function setUpVideos(root: HTMLElement) {
  root.querySelectorAll<HTMLButtonElement>('.play-video').forEach(btn => {
    btn.addEventListener('click', () => {
      const frame = document.createElement('iframe')
      frame.src = btn.dataset.embed!
      frame.title = btn.getAttribute('aria-label') ?? 'Video'
      frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'
      frame.allowFullscreen = true
      btn.replaceWith(frame)
    })
  })
}

/* ---------- PDFs: draw the pages right in the guide (works on phones too) ---------- */

export async function loadPdfJs() {
  const pdfjs = await import('pdfjs-dist')
  pdfjs.GlobalWorkerOptions.workerPort ??= new Worker(
    new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url),
    { type: 'module' }
  )
  return pdfjs
}

function setUpPdfs(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-pdf]').forEach(fig => {
    whenNear(fig, async () => {
      const box = fig.querySelector<HTMLElement>('[data-pdf-box]')!
      const label = fig.querySelector<HTMLElement>('[data-pdf-count]')
      try {
        const pdfjs = await loadPdfJs()
        const doc = await pdfjs.getDocument({ url: fig.dataset.pdf! }).promise
        if (!fig.isConnected) return void doc.loadingTask.destroy() // the reader left while it was loading
        const n = doc.numPages
        if (label) label.textContent = n === 1 ? '1 page' : `${n} pages`
        box.innerHTML = ''
        box.setAttribute(
          'aria-label',
          `${n === 1 ? 'Page' : 'Pages'} of the PDF`
        )

        const canvases: HTMLCanvasElement[] = []
        const drawn = new Map<number, number>() // page -> width it was drawn at
        const draw = async (i: number) => {
          const canvas = canvases[i - 1]
          const w = box.clientWidth
          if (!w || drawn.get(i) === w) return
          drawn.set(i, w)
          const page = await doc.getPage(i)
          const base = page.getViewport({ scale: 1 })
          const scale =
            (w / base.width) * Math.min(window.devicePixelRatio || 1, 2.5)
          const view = page.getViewport({ scale })
          canvas.width = Math.floor(view.width)
          canvas.height = Math.floor(view.height)
          canvas.style.aspectRatio = `${base.width} / ${base.height}`
          await page.render({
            canvas,
            canvasContext: canvas.getContext('2d')!,
            viewport: view
          }).promise
        }

        for (let i = 1; i <= n; i++) {
          const canvas = document.createElement('canvas')
          canvas.className = 'pdf-page'
          canvas.setAttribute('role', 'img')
          canvas.setAttribute('aria-label', `Page ${i} of ${n}`)
          canvases.push(canvas)
          if (i > 1) canvas.hidden = true
          box.append(canvas)
        }
        await draw(1)
        if (!fig.isConnected) return void doc.loadingTask.destroy()

        if (n > 1) {
          const more = document.createElement('button')
          more.type = 'button'
          more.className = 'pdf-more'
          more.textContent = `Show all ${n} pages`
          more.addEventListener('click', async () => {
            const open = canvases[1].hidden
            canvases.slice(1).forEach(c => (c.hidden = !open))
            more.textContent = open
              ? 'Show only the first page'
              : `Show all ${n} pages`
            if (open) for (let i = 2; i <= n; i++) await draw(i)
            else fig.scrollIntoView({ block: 'nearest' })
          })
          fig.append(more)
        }

        // Redraw sharp pages when the column changes width (phone turned, window resized).
        let t = 0
        const ro = new ResizeObserver(() => {
          clearTimeout(t)
          t = window.setTimeout(
            () =>
              canvases.forEach((c, i) => {
                if (!c.hidden) draw(i + 1)
              }),
            200
          )
        })
        ro.observe(box)
        onLeave(() => {
          ro.disconnect()
          clearTimeout(t)
          doc.loadingTask.destroy()
        })
      } catch {
        fig.classList.add('pdf-failed') // the fallback link stays in the box
      }
    })
  })
}

/* ---------- 3D models (STL, GLB/GLTF, OBJ, 3MF, FBX, Collada, PLY): turn them with a finger or the mouse ---------- */

// Loads one model file as a group, in the viewer's upright orientation. STL and 3MF are Z-up (3D printing
// tools), so they are turned to stand up; GLB/GLTF and OBJ are already Y-up.
async function loadModel(THREE: typeof import('three'), url: string) {
  const ext = url.split('?')[0].split('.').pop()!.toLowerCase()
  const bytes = await (await fetch(url)).arrayBuffer()
  const paint = new THREE.MeshStandardMaterial({
    color: 0xec3750,
    roughness: 0.55,
    metalness: 0.05
  })
  const group = new THREE.Group()
  if (ext === 'stl') {
    const { STLLoader } =
      await import('three/examples/jsm/loaders/STLLoader.js')
    const geo = new STLLoader().parse(bytes)
    geo.computeVertexNormals()
    const mesh = new THREE.Mesh(geo, paint)
    mesh.rotation.x = -Math.PI / 2
    group.add(mesh)
  } else if (ext === '3mf') {
    const { ThreeMFLoader } =
      await import('three/examples/jsm/loaders/3MFLoader.js')
    const obj = new ThreeMFLoader().parse(bytes)
    obj.rotation.x = -Math.PI / 2
    group.add(obj)
  } else if (ext === 'obj') {
    const { OBJLoader } =
      await import('three/examples/jsm/loaders/OBJLoader.js')
    const obj = new OBJLoader().parse(new TextDecoder().decode(bytes))
    obj.traverse(o => {
      if ((o as any).isMesh && !(o as any).material?.map)
        (o as any).material = paint
    })
    group.add(obj)
  } else if (ext === 'ply') {
    const { PLYLoader } =
      await import('three/examples/jsm/loaders/PLYLoader.js')
    const geo = new PLYLoader().parse(bytes)
    const colored = !!geo.getAttribute('color')
    // A PLY with no faces is a cloud of points (a scan), so it is drawn as dots.
    if (geo.index) {
      geo.computeVertexNormals()
      const mat = colored
        ? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 })
        : paint
      const mesh = new THREE.Mesh(geo, mat)
      mesh.rotation.x = -Math.PI / 2
      group.add(mesh)
    } else {
      const pts = new THREE.Points(
        geo,
        new THREE.PointsMaterial({
          size: 0.01,
          vertexColors: colored,
          color: colored ? 0xffffff : 0xec3750
        })
      )
      pts.rotation.x = -Math.PI / 2
      group.add(pts)
    }
  } else if (ext === 'fbx') {
    const { FBXLoader } =
      await import('three/examples/jsm/loaders/FBXLoader.js')
    group.add(new FBXLoader().parse(bytes, ''))
  } else if (ext === 'dae') {
    const { ColladaLoader } =
      await import('three/examples/jsm/loaders/ColladaLoader.js')
    const dae = new ColladaLoader().parse(new TextDecoder().decode(bytes), '')
    if (dae) group.add(dae.scene)
  } else {
    const { GLTFLoader } =
      await import('three/examples/jsm/loaders/GLTFLoader.js')
    const gltf = await new GLTFLoader().parseAsync(bytes, '')
    group.add(gltf.scene)
  }
  return group
}

function setUpModels(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-model]').forEach(fig => {
    whenNear(fig, async () => {
      const stage = fig.querySelector<HTMLElement>('[data-model-stage]')!
      const hint = stage.querySelector<HTMLElement>('.model-hint')!
      try {
        const [THREE, { OrbitControls }] = await Promise.all([
          import('three'),
          import('three/examples/jsm/controls/OrbitControls.js')
        ])
        const model = await loadModel(THREE, fig.dataset.model!)

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        stage.prepend(renderer.domElement)

        const scene = new THREE.Scene()
        scene.add(new THREE.HemisphereLight(0xffffff, 0x8492a6, 2.2))
        const sun = new THREE.DirectionalLight(0xffffff, 1.6)
        sun.position.set(1, 2, 1.5)
        scene.add(sun)
        scene.add(model)

        // Centre the model on its own middle, then size the camera to its bounds.
        const box = new THREE.Box3().setFromObject(model)
        const sphere = box.getBoundingSphere(new THREE.Sphere())
        model.position.sub(sphere.center)
        const r = sphere.radius || 1
        const camera = new THREE.PerspectiveCamera(35, 1, r / 100, r * 100)
        camera.position.set(r * 1.9, r * 1.4, r * 2.3)

        const controls = new OrbitControls(camera, renderer.domElement)
        controls.enableDamping = true
        controls.enablePan = false
        controls.autoRotate = !reduceMotion()
        controls.autoRotateSpeed = 1.2
        controls.minDistance = r * 1.5
        controls.maxDistance = r * 8

        // On a touch screen, one finger should still scroll the page until the model is tapped.
        const touch = window.matchMedia('(pointer: coarse)').matches
        controls.enabled = !touch
        hint.textContent = touch ? 'Tap to turn it' : 'Drag to turn it'
        stage.classList.add('ready')
        const stop = () => {
          controls.autoRotate = false
          hint.hidden = true
        }
        controls.addEventListener('start', stop)
        if (touch) {
          stage.addEventListener(
            'click',
            () => {
              controls.enabled = true
              stage.classList.add('active')
              stop()
            },
            { once: true }
          )
        }

        const size = () => {
          const w = stage.clientWidth,
            h = stage.clientHeight
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
        }
        new ResizeObserver(size).observe(stage)
        size()

        let visible = true
        new IntersectionObserver(([e]) => {
          visible = e.isIntersecting
        }).observe(stage)
        renderer.setAnimationLoop(() => {
          if (!visible) return
          controls.update()
          renderer.render(scene, camera)
        })
        // Browsers keep only a few 3D canvases alive, so a page gives its own back.
        const free = () => {
          renderer.setAnimationLoop(null)
          controls.dispose()
          renderer.dispose()
        }
        if (stage.isConnected) onLeave(free)
        else free() // the reader left while the model was loading
      } catch {
        hint.textContent = 'This model can’t be shown here. Download it below.'
        stage.classList.add('failed')
      }
    })
  })
}

/* ---------- KiCad schematics and boards: KiCanvas draws them once the reader asks ---------- */

// KiCanvas (https://kicanvas.org) is a third-party script, so it loads only when the button is pressed. It reads
// the file from its address, so a file on another site has to allow that (raw GitHub files do).
let kicanvas: Promise<void> | undefined
const KICANVAS_SCRIPT = 'https://kicanvas.org/kicanvas/kicanvas.js'
function loadKicanvas(script: string) {
  // The only script this ever loads is KiCanvas itself, whatever the page's markup says.
  if (script !== KICANVAS_SCRIPT)
    return Promise.reject(new Error('Unexpected viewer address'))
  kicanvas ??= new Promise<void>((resolve, reject) => {
    const el = document.createElement('script')
    el.type = 'module'
    el.src = script
    el.onload = () => resolve()
    el.onerror = () => reject(new Error('KiCanvas did not load'))
    document.head.append(el)
  })
  return kicanvas
}

function setUpKicad(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-kicanvas]').forEach(fig => {
    const stage = fig.querySelector<HTMLElement>('[data-kicad-stage]')!
    const btn = stage.querySelector<HTMLButtonElement>('.kicad-show')!
    const note = stage.querySelector<HTMLElement>('small')!
    btn.addEventListener('click', async () => {
      btn.disabled = true
      btn.textContent = 'Loading…'
      try {
        await loadKicanvas(fig.dataset.kicanvasScript!)
        await customElements.whenDefined('kicanvas-embed')
        const viewer = document.createElement('kicanvas-embed')
        viewer.setAttribute('src', fig.dataset.kicanvas!)
        viewer.setAttribute('controls', 'basic')
        viewer.setAttribute('controlslist', 'nodownload')
        stage.replaceChildren(viewer)
        stage.classList.add('ready')
      } catch {
        btn.hidden = true
        note.textContent =
          'This file can’t be shown here. Download it below and open it in KiCad.'
        stage.classList.add('failed')
      }
    })
  })
}

/** Makes a guide's pictures, clips, videos, PDFs and models work. Returns the function that puts them away again. */
export function setUpMedia(root: HTMLElement) {
  leaving = []
  setUpViewer(root)
  setUpClips(root)
  setUpVideos(root)
  setUpPdfs(root)
  setUpModels(root)
  setUpKicad(root)
  const mine = leaving
  return () => mine.splice(0).forEach(fn => fn())
}
