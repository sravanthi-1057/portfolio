import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const CERTIFICATE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.pdf'])
const VIRTUAL_CERTS_ID = 'virtual:certificates'
const RESOLVED_VIRTUAL_CERTS_ID = `\0${VIRTUAL_CERTS_ID}`

function formatFileLabel(fileName) {
  const base = fileName.replace(/\.[^.]+$/, '')
  const spaced = base.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
  return spaced || 'Certificate'
}

function ensurePdfThumbnail(pdfPath, thumbDir, baseSlug) {
  try {
    fs.mkdirSync(thumbDir, { recursive: true })
    const thumbFileName = `${baseSlug}.png`
    const thumbPath = path.join(thumbDir, thumbFileName)

    const pdfStat = fs.statSync(pdfPath)
    const needsRender =
      !fs.existsSync(thumbPath) || fs.statSync(thumbPath).mtimeMs < pdfStat.mtimeMs

    if (needsRender) {
      execFileSync(
        'sips',
        ['-s', 'format', 'png', '-Z', '1200', pdfPath, '--out', thumbPath],
        { stdio: 'ignore' }
      )
    }

    if (fs.existsSync(thumbPath)) {
      return `/.cert-thumbs/${encodeURIComponent(thumbFileName)}`
    }
  } catch {
    // Fallback to browser PDF preview when OS thumbnail tool is unavailable
  }
  return null
}

function discoverCertificates(rootDir) {
  const certsDir = path.join(rootDir, 'public', 'certificates')
  const thumbDir = path.join(rootDir, 'public', '.cert-thumbs')

  if (!fs.existsSync(certsDir)) {
    return []
  }

  const files = fs
    .readdirSync(certsDir, { withFileTypes: true })
    .filter((entry) => {
      if (!entry.isFile() || entry.name.startsWith('.')) return false
      const ext = path.extname(entry.name).toLowerCase()
      return CERTIFICATE_EXTENSIONS.has(ext)
    })
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))

  const activeThumbNames = new Set()
  const items = files.map((fileName) => {
    const ext = path.extname(fileName).toLowerCase()
    const isPdf = ext === '.pdf'
    const baseSlug = fileName.replace(/\.[^.]+$/, '')
    const encodedFile = encodeURIComponent(fileName)
    let thumbUrl = null

    if (isPdf) {
      activeThumbNames.add(`${baseSlug}.png`)
      thumbUrl = ensurePdfThumbnail(path.join(certsDir, fileName), thumbDir, baseSlug)
    }

    return {
      id: baseSlug,
      fileName,
      title: formatFileLabel(fileName),
      fileUrl: `/certificates/${encodedFile}`,
      thumbUrl,
      isPdf,
    }
  })

  // Remove stale generated thumbnails if PDFs were deleted
  if (fs.existsSync(thumbDir)) {
    for (const entry of fs.readdirSync(thumbDir)) {
      if (!activeThumbNames.has(entry)) {
        fs.rmSync(path.join(thumbDir, entry), { force: true })
      }
    }
    if (fs.readdirSync(thumbDir).length === 0) {
      fs.rmdirSync(thumbDir)
    }
  }

  return items
}

function certificatesAutoDiscoveryPlugin() {
  let rootDir = process.cwd()

  return {
    name: 'certificates-auto-discovery',
    configResolved(config) {
      rootDir = config.root
    },
    resolveId(id) {
      if (id === VIRTUAL_CERTS_ID) {
        return RESOLVED_VIRTUAL_CERTS_ID
      }
      return null
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_CERTS_ID) {
        const items = discoverCertificates(rootDir)
        return `export default ${JSON.stringify(items)};`
      }
      return null
    },
    configureServer(server) {
      const certsDir = path.join(rootDir, 'public', 'certificates')
      fs.mkdirSync(certsDir, { recursive: true })
      server.watcher.add(certsDir)

      const handleChange = (changedPath) => {
        if (!changedPath.startsWith(certsDir)) return
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_CERTS_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      }

      server.watcher.on('add', handleChange)
      server.watcher.on('unlink', handleChange)
      server.watcher.on('change', handleChange)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), certificatesAutoDiscoveryPlugin()],
})
