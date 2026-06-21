import { useState } from 'react'
import ParkingSpaceIcon from './ParkingSpaceIcon'
import { LAYOUT_FNS } from './zoneLayouts'

export default function ParkingZoneLayout({ zone, spaces, onSelectSpace, selectedSpaceId, lang }) {
  const [hovered, setHovered] = useState(null)
  const layoutFn = LAYOUT_FNS[zone.layout]
  const { positions, width, height, entrance, exit } = layoutFn(spaces)

  const PAD = 24
  const totalW = width + PAD*2
  const totalH = height + PAD*2 + 30

  const selectedPos = positions.find(p => p.space.id === selectedSpaceId)

  return (
    <div style={{ width:'100%', overflowX:'auto', overflowY:'auto', maxHeight:520 }}>
      <svg viewBox={`0 0 ${totalW} ${totalH}`} width="100%"
        style={{ minWidth:280, display:'block', fontFamily:'Tajawal,sans-serif' }}>

        <rect x={PAD} y={PAD+30} width={width} height={height} rx={10}
          fill={zone.color} opacity={0.05} stroke={zone.color} strokeWidth={1.5} strokeOpacity={0.25}/>

        <text x={totalW/2} y={20} textAnchor="middle" fontSize="13" fontWeight="700" fill={zone.colorDark}>
          {lang==='ar' ? zone.name : zone.nameEn}
        </text>

        {selectedPos && (
          <path
            d={`M ${PAD+entrance.x} ${PAD+30+entrance.y} L ${PAD+selectedPos.x} ${PAD+30+selectedPos.y}`}
            fill="none" stroke="#0F224D" strokeWidth={2.5}
            strokeDasharray="7 5" strokeLinecap="round">
            <animate attributeName="stroke-dashoffset" from="0" to="-24" dur="0.7s" repeatCount="indefinite"/>
          </path>
        )}

        <g transform={`translate(${PAD+entrance.x}, ${PAD+30+entrance.y})`}>
          <circle r="9" fill="#16a34a"/>
          <text y="3.5" textAnchor="middle" fontSize="10" fill="white">↓</text>
          <text y="20" textAnchor="middle" fontSize="8.5" fill="#16a34a" fontWeight="700">
            {lang==='ar' ? 'مدخل' : 'Entrance'}
          </text>
        </g>

        <g transform={`translate(${PAD+exit.x}, ${PAD+30+exit.y})`}>
          <circle r="9" fill="#dc2626"/>
          <text y="3.5" textAnchor="middle" fontSize="10" fill="white">↑</text>
          <text y="-14" textAnchor="middle" fontSize="8.5" fill="#dc2626" fontWeight="700">
            {lang==='ar' ? 'مخرج' : 'Exit'}
          </text>
        </g>

        {positions.map(({ x, y, rotate, space }) => {
          const isAvail    = space.status === 'available'
          const isHov      = hovered === space.id
          const isSelected = selectedSpaceId === space.id
          return (
            <g key={space.id}
              transform={`translate(${PAD+x}, ${PAD+30+y}) rotate(${rotate})`}
              style={{ cursor:isAvail?'pointer':'not-allowed' }}
              onMouseEnter={()=>isAvail&&setHovered(space.id)}
              onMouseLeave={()=>setHovered(null)}
              onClick={()=>isAvail&&onSelectSpace(space)}>
              {isSelected && <circle r="34" fill="#0F224D" opacity={0.12}/>}
              <g style={{ transform:`scale(${isHov||isSelected?1.1:1})`, transition:'transform 0.15s' }}>
                <ParkingSpaceIcon status={space.status} vehicleType={space.vehicleType} />
              </g>
              <text transform={`rotate(${-rotate})`} y={38} textAnchor="middle"
                fontSize="8" fontWeight="700"
                fill={isSelected?'#0F224D':'var(--color-text-secondary,#6B7280)'}>
                {space.spaceNumber}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}