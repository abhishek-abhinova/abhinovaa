import * as THREE from 'three'

const cache = {}

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

const NAVY = '#0d1b3d'
const CARD = '#16285a'
const CARD_LINE = '#2b4175'
const BLUE = '#3d6bff'
const ORANGE = '#ff9500'
const TEXT = '#ffffff'
const MUTED = '#9fb2dc'

function drawDashboard(ctx, w, h, { crm = false } = {}) {
  ctx.fillStyle = NAVY
  ctx.fillRect(0, 0, w, h)

  ctx.fillStyle = '#0a142e'
  ctx.fillRect(0, 0, w, 46)
  ctx.fillStyle = '#1b2c5c'
  rr(ctx, 12, 14, 16, 3, 2)
  ctx.fill()
  rr(ctx, 12, 22, 10, 3, 2)
  ctx.fill()
  ctx.fillStyle = CARD_LINE
  rr(ctx, 210, 16, 40, 14, 7)
  ctx.fill()
  ctx.fillStyle = ORANGE
  rr(ctx, 218, 20, 24, 6, 3)
  ctx.fill()

  ctx.fillStyle = '#0a142e'
  ctx.fillRect(0, 46, 42, h - 46)
  const sidebarItems = ['Overview', 'Leads', 'Customers', 'Tasks']
  sidebarItems.forEach((label, i) => {
    ctx.fillStyle = i === 0 ? BLUE : MUTED
    ctx.font = '500 7px Inter, sans-serif'
    ctx.fillText(label, 10, 76 + i * 14)
  })

  const cards = crm
    ? [
        { label: 'Leads', val: '248' },
        { label: 'Customers', val: '132' },
        { label: 'Sales', val: '₹6.2L' },
      ]
    : [
        { label: 'Visitors', val: '8.4k' },
        { label: 'Conversions', val: '12%' },
        { label: 'Revenue', val: '₹1.8L' },
      ]
  cards.forEach((c, i) => {
    const x = 58 + i * 74
    ctx.fillStyle = CARD
    rr(ctx, x, 62, 66, 52, 8)
    ctx.fill()
    ctx.strokeStyle = CARD_LINE
    rr(ctx, x, 62, 66, 52, 8)
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.fillStyle = MUTED
    ctx.font = '500 6px Inter, sans-serif'
    ctx.fillText(c.label.toUpperCase(), x + 8, 76)
    ctx.fillStyle = TEXT
    ctx.font = '700 14px Inter, sans-serif'
    ctx.fillText(c.val, x + 8, 98)
  })

  const chartX = 58
  const chartY = 128
  const chartW = 214
  const chartH = 58
  ctx.fillStyle = CARD
  rr(ctx, chartX, chartY, chartW, chartH, 8)
  ctx.fill()
  ctx.strokeStyle = CARD_LINE
  ctx.lineWidth = 1
  rr(ctx, chartX, chartY, chartW, chartH, 8)
  ctx.stroke()
  ctx.fillStyle = MUTED
  ctx.font = '500 6px Inter, sans-serif'
  ctx.fillText(crm ? 'SALES PULSE' : 'TRAFFIC OVERVIEW', chartX + 8, chartY + 14)
  const pts = [0.55, 0.7, 0.5, 0.78, 0.62, 0.9, 0.75, 1.0, 0.82]
  ctx.strokeStyle = BLUE
  ctx.lineWidth = 2
  ctx.beginPath()
  pts.forEach((p, i) => {
    const x = chartX + 8 + (i * (chartW - 20)) / (pts.length - 1)
    const y = chartY + chartH - 12 - p * (chartH - 26)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  ctx.stroke()
  ctx.strokeStyle = ORANGE
  ctx.lineWidth = 2
  ctx.beginPath()
  const pts2 = [0.4, 0.5, 0.45, 0.6, 0.72, 0.66, 0.8]
  pts2.forEach((p, i) => {
    const x = chartX + 8 + (i * (chartW - 20)) / (pts2.length - 1)
    const y = chartY + chartH - 12 - p * (chartH - 26)
    if (i === 0) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  })
  ctx.stroke()

  for (let i = 0; i < 3; i++) {
    const y = 202 + i * 18
    ctx.fillStyle = CARD
    rr(ctx, 58, y, 214, 12, 6)
    ctx.fill()
    ctx.fillStyle = BLUE
    rr(ctx, 66, y + 3, (i + 1) * 40, 6, 3)
    ctx.fill()
    ctx.fillStyle = MUTED
    ctx.font = '500 5px Inter, sans-serif'
    ctx.fillText(['Lead Rahul K.', 'Order #1042', 'Follow-up set'][i], 120, y + 9)
  }
}

function drawPhone(ctx, w, h) {
  ctx.fillStyle = '#121c38'
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#1d2c58'
  ctx.beginPath()
  ctx.arc(w / 2, 10, 14, 0, Math.PI * 2)
  ctx.fill()

  const tiles = [
    ['#3d6bff', 'Store'],
    ['#ff9500', 'Chat'],
    ['#22b573', 'Pay'],
    ['#7a5cff', 'Stats'],
    ['#0ea5e9', 'CRM'],
    ['#f43f5e', 'AI'],
  ]
  tiles.forEach((t, i) => {
    const col = i % 3
    const row = Math.floor(i / 3)
    const x = 26 + col * 62
    const y = 46 + row * 58
    ctx.fillStyle = t[0]
    rr(ctx, x, y, 46, 46, 14)
    ctx.fill()
    ctx.fillStyle = '#ffffff'
    ctx.font = '700 8px Inter, sans-serif'
    ctx.fillText(t[1], x + 9, y + 58)
  })

  ctx.fillStyle = '#0c1530'
  ctx.fillRect(0, h - 56, w, 56)
  const nav = ['Home', 'Apps', 'Account']
  nav.forEach((n, i) => {
    ctx.fillStyle = i === 0 ? ORANGE : MUTED
    ctx.font = '600 8px Inter, sans-serif'
    ctx.fillText(n, 38 + i * 52, h - 26)
  })
}

function getTexture(kind) {
  if (cache[kind]) return cache[kind]
  const c = makeCanvas(512, 384)
  const ctx = c.getContext('2d')
  if (kind === 'phone') {
    c.width = 300
    c.height = 560
    drawPhone(c.getContext('2d'), c.width, c.height)
  } else {
    drawDashboard(ctx, c.width, c.height, { crm: kind === 'crm' })
  }
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  cache[kind] = tex
  return tex
}

export function dashboardTexture() {
  return getTexture('dashboard')
}
export function crmTexture() {
  return getTexture('crm')
}
export function phoneTexture() {
  return getTexture('phone')
}