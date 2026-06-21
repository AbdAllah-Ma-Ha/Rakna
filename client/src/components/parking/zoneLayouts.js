export function layoutTaxi(spaces) {
  const positions = []
  const left  = spaces.slice(0, 4)
  const right = spaces.slice(4, 8)
  left.forEach((s,i)  => positions.push({ x:40,  y:50+i*60, rotate:0, space:s }))
  right.forEach((s,i) => positions.push({ x:220, y:50+i*60, rotate:0, space:s }))
  return {
    positions,
    width: 280, height: 290,
    entrance: { x:40, y:280 },
    exit:     { x:220, y:10 },
  }
}

export function layoutRegistration(spaces) {
  const positions = []
  const left  = spaces.slice(0, 6)
  const right = spaces.slice(6, 13)
  left.forEach((s,i)  => positions.push({ x:40,  y:40+i*48, rotate:0, space:s }))
  right.forEach((s,i) => positions.push({ x:220, y:30+i*48, rotate:0, space:s }))
  return {
    positions,
    width: 280, height: 380,
    entrance: { x:40, y:370 },
    exit:     { x:220, y:10 },
  }
}

export function layoutGeneric(spaces) {
  const positions = []
  const accessible = spaces.filter(s => s.vehicleType === 'accessible')
  const regular     = spaces.filter(s => s.vehicleType === 'car')

  const topAccessible = accessible.slice(0, 4)
  const topRegular     = regular.slice(0, 8)
  const midLeft        = regular.slice(8, 14)
  const midRight        = regular.slice(14, 20)
  const botAccessible  = accessible.slice(4, 8)
  const botRegular      = regular.slice(20, 24)

  topAccessible.forEach((s,i) => positions.push({ x:20+i*55,  y:20, rotate:180, space:s }))
  topRegular.forEach((s,i)    => positions.push({ x:260+i*42, y:20, rotate:180, space:s }))
  midLeft.forEach((s,i)        => positions.push({ x:70,        y:90+i*42, rotate:90, space:s }))
  midRight.forEach((s,i)       => positions.push({ x:520,       y:90+i*42, rotate:-90, space:s }))
  botAccessible.forEach((s,i)  => positions.push({ x:20+i*55,  y:380, rotate:0, space:s }))
  botRegular.forEach((s,i)     => positions.push({ x:260+i*42, y:380, rotate:0, space:s }))

  return {
    positions,
    width: 600, height: 410,
    entrance: { x:300, y:400 },
    exit:     { x:560, y:20 },
  }
}

export function layoutBuses(spaces) {
  const positions = spaces.map((s,i) => ({
    x: 80, y: 60 + i*110, rotate: -25, space: s,
  }))
  return {
    positions,
    width: 220, height: 360,
    entrance: { x:80, y:340 },
    exit:     { x:80, y:20 },
  }
}

export const LAYOUT_FNS = {
  taxi: layoutTaxi,
  registration: layoutRegistration,
  generic: layoutGeneric,
  buses: layoutBuses,
}