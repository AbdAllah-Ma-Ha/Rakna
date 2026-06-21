export default function ParkingSpaceIcon({ status, vehicleType = 'car', size = 1 }) {
  const palette = {
    available: { body:'#22c55e', dark:'#15803d', glass:'#bbf7d0' },
    reserved:  { body:'#ef4444', dark:'#b91c1c', glass:'#fecaca' },
    occupied:  { body:'#9ca3af', dark:'#6b7280', glass:'#e5e7eb' },
  }
  const c = palette[status] || palette.available

  if (vehicleType === 'bus') {
    const w = 38 * size, h = 96 * size
    return (
      <g opacity={status==='available'?1:0.45}>
        <rect x={-w/2} y={-h/2} width={w} height={h} rx={8} fill={c.body}/>
        <rect x={-w/2+4} y={-h/2+8} width={w-8} height={h*0.62} rx={4} fill={c.glass} opacity={0.55}/>
        {Array.from({length:5}).map((_,i)=>(
          <rect key={i} x={-w/2+4} y={-h/2+14+i*(h*0.62-10)/5} width={w-8} height={2} fill={c.dark} opacity={0.3}/>
        ))}
        <rect x={-w/2+4} y={h/2-h*0.22} width={w-8} height={h*0.18} rx={4} fill={c.dark} opacity={0.5}/>
        <circle cx={-w/2+3} cy={-h*0.28} r={4} fill={c.dark}/>
        <circle cx={w/2-3}  cy={-h*0.28} r={4} fill={c.dark}/>
        <circle cx={-w/2+3} cy={h*0.28}  r={4} fill={c.dark}/>
        <circle cx={w/2-3}  cy={h*0.28}  r={4} fill={c.dark}/>
      </g>
    )
  }

  if (vehicleType === 'accessible') {
    const w = 32 * size, h = 54 * size
    return (
      <g opacity={status==='available'?1:0.45}>
        <rect x={-w/2} y={-h/2} width={w} height={h} rx={w*0.3} fill={c.body}/>
        <rect x={-w*0.34} y={-h*0.36} width={w*0.68} height={h*0.22} rx={w*0.1} fill={c.glass} opacity={0.7}/>
        <circle cx="0" cy={h*0.06} r={w*0.26} fill="white"/>
        <text x="0" y={h*0.06+4.5} textAnchor="middle" fontSize={w*0.34} fontWeight="700" fill={c.dark}>♿</text>
      </g>
    )
  }

  const w = 30 * size, h = 52 * size
  const isTaxi = vehicleType === 'taxi'
  return (
    <g opacity={status==='available'?1:0.45}>
      <rect x={-w/2} y={-h/2} width={w} height={h} rx={w*0.34} fill={isTaxi ? '#FACC15' : c.body}
        stroke={status!=='available' ? c.dark : 'none'} strokeWidth={status!=='available'?1.5:0}/>
      {isTaxi && (
        <>
          <rect x={-w*0.16} y={-h*0.5} width={w*0.32} height={h*0.08} rx={2} fill="#1A1A1A"/>
          <circle cx="0" cy={-h*0.42} r={2.5} fill="#1A1A1A"/>
        </>
      )}
      <rect x={-w*0.36} y={-h*0.34} width={w*0.72} height={h*0.2} rx={w*0.1}
        fill={isTaxi ? '#fef9c3' : c.glass} opacity={0.85}/>
      <rect x={-w*0.36} y={h*0.16} width={w*0.72} height={h*0.16} rx={w*0.08}
        fill={isTaxi ? '#fef9c3' : c.glass} opacity={0.85}/>
      <rect x={-1} y={-h*0.08} width={2} height={h*0.18} fill={isTaxi?'#a16207':c.dark} opacity={0.35}/>
      <rect x={-w*0.6} y={-h*0.06} width={w*0.1} height={h*0.07} rx={2} fill={isTaxi?'#a16207':c.dark}/>
      <rect x={w*0.5}  y={-h*0.06} width={w*0.1} height={h*0.07} rx={2} fill={isTaxi?'#a16207':c.dark}/>
    </g>
  )
}