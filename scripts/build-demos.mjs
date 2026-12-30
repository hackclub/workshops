// Builds the finished examples in examples/ into public/demos/, where the
// guides link to them as live demos. Run with: node scripts/build-demos.mjs
import { execSync } from 'node:child_process'
import { cpSync, mkdirSync, rmSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const demos = join(root, 'public', 'demos')

// Vite projects: install, then build straight into public/demos/<name>/
for (const name of ['clicker-game', 'tier-list']) {
  const dir = join(root, 'examples', name, 'final')
  const out = join(demos, name)
  console.log(`Building ${name}`)
  execSync('bun install', { cwd: dir, stdio: 'inherit' })
  execSync(`bunx vite build --outDir ${JSON.stringify(out)} --emptyOutDir`, {
    cwd: dir,
    stdio: 'inherit'
  })
}

// Plain HTML projects: copy as they are
for (const name of [
  'colorful-grammar',
  'geometric-pattern',
  'particle-physics',
  'pomodoro-app',
  'that-was-easy',
  'thunderstorm',
  'whackamole'
]) {
  const out = join(demos, name)
  console.log(`Copying ${name}`)
  rmSync(out, { recursive: true, force: true })
  mkdirSync(out, { recursive: true })
  cpSync(join(root, 'examples', name, 'final'), out, { recursive: true })
}
