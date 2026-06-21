import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import ParkingZoneLayout from '../../components/parking/ParkingZoneLayout'
import { useLang } from '../../context/LanguageContext'
import { ZONES, ALL_SPACES, getZoneStats, getSpacePrice } from '../../data/parkingLayout'

const ZONE_ICONS = { A:'taxi', B:'clipboard-list', C:'square-parking', D:'bus' }

function ZoneCard({ zoneKey, onSelect, lang }) {
  const zone  = ZONES[zoneKey]
  const stats = getZoneStats(zoneKey)

  return (
    <button onClick={() => onSelect(zoneKey)}
      className="rounded-2xl border p-4 text-right transition-all hover:shadow-md w-full"
      style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
      <div className="flex items-center justify-between mb-3">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white flex-shrink-0"
          style={{ background: zone.color }}>
          <i className={`fa-solid fa-${ZONE_ICONS[zoneKey]} text-base`}/>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap"
          style={{
            background: stats.available>0 ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
            color:      stats.available>0 ? '#16a34a' : '#dc2626',
          }}>
          {stats.available} {lang==='ar'?'فارغ':'free'}
        </span>
      </div>
      <p className="text-sm font-bold mb-1" style={{ color:'var(--text)' }}>
        {lang==='ar' ? zone.name : zone.nameEn}
      </p>
      <p className="text-xs" style={{ color:'var(--text-3)' }}>
        {stats.total} {lang==='ar'?'مربع':'spaces'}
      </p>
    </button>
  )
}

export default function ParkingDetailPage() {
  const navigate = useNavigate()
  const { t, lang, isRTL } = useLang()
  const dir = isRTL ? 'rtl' : 'ltr'

  const [activeZone, setActiveZone] = useState(null)
  const [selectedSpace, setSelectedSpace] = useState(null)

  const zoneSpaces = activeZone ? ALL_SPACES.filter(s => s.zone === activeZone) : []

  const handleSelectSpace = (space) => setSelectedSpace(space)

  const handleBook = () => {
    navigate(`/reserve/${selectedSpace.id}`, {
      state: {
        space: {
          ...selectedSpace,
          pricePerHour: getSpacePrice(selectedSpace.vehicleType),
          parkingName: lang==='ar' ? 'موقف بورقيبة' : 'Bourguiba Parking',
        }
      }
    })
  }

  const handleBack = () => {
    if (selectedSpace) { setSelectedSpace(null); return }
    if (activeZone)     { setActiveZone(null); return }
    navigate('/map')
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background:'var(--bg)' }}>
      <Navbar />

      <div className="border-b px-4 md:px-5 py-4 flex items-center gap-3 sticky top-0 z-10"
        style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
        <button onClick={handleBack}
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background:'var(--surface-2)' }}>
          <i className={`fa-solid fa-arrow-${isRTL?'right':'left'} text-sm`} style={{ color:'var(--text-2)' }}/>
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="text-sm md:text-base font-bold truncate" style={{ color:'var(--text)' }}>
            {activeZone
              ? (lang==='ar' ? ZONES[activeZone].name : ZONES[activeZone].nameEn)
              : (lang==='ar' ? 'موقف بورقيبة' : 'Bourguiba Parking')}
          </h1>
          <p className="text-xs mt-0.5 truncate" style={{ color:'var(--text-3)' }}>
            {activeZone
              ? (lang==='ar' ? 'اضغط على مربع فارغ للحجز' : 'Tap a free space to book')
              : (lang==='ar' ? 'اختر منطقة' : 'Select a zone')}
          </p>
        </div>
      </div>

      <div className="flex-1 max-w-4xl mx-auto w-full px-3 md:px-4 py-4 md:py-6 pb-32">

        {!activeZone && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3" dir={dir}>
            {Object.keys(ZONES).map(zoneKey => (
              <ZoneCard key={zoneKey} zoneKey={zoneKey} onSelect={setActiveZone} lang={lang} />
            ))}
          </div>
        )}

        {activeZone && (
          <div className="rounded-2xl border p-3 md:p-4"
            style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
            <ParkingZoneLayout
              zone={ZONES[activeZone]}
              spaces={zoneSpaces}
              onSelectSpace={handleSelectSpace}
              selectedSpaceId={selectedSpace?.id}
              lang={lang}
            />

            <div className="flex items-center justify-center gap-4 mt-3 pt-3 border-t flex-wrap"
              style={{ borderColor:'var(--border-2)' }}>
              {[
                { c:'#22c55e', l: lang==='ar'?'فارغ':'Free'     },
                { c:'#ef4444', l: lang==='ar'?'محجوز':'Reserved' },
                { c:'#9CA3AF', l: lang==='ar'?'مشغول':'Occupied' },
              ].map(it => (
                <div key={it.l} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background:it.c }}/>
                  <span className="text-xs" style={{ color:'var(--text-2)' }}>{it.l}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {selectedSpace && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-[1500] px-4"
          style={{ width:'min(380px, calc(100vw - 24px))' }}>
          <div className="rounded-2xl border p-4 shadow-xl" dir={dir}
            style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-bold text-base" style={{ color:'var(--text)' }}>
                  {selectedSpace.spaceNumber}
                </p>
                <p className="text-xs mt-0.5" style={{ color:'var(--text-3)' }}>
                  {lang==='ar' ? ZONES[selectedSpace.zone].name : ZONES[selectedSpace.zone].nameEn}
                </p>
              </div>
              <button onClick={() => setSelectedSpace(null)}
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background:'var(--surface-2)' }}>
                <i className="fa-solid fa-xmark text-xs" style={{ color:'var(--text-2)' }}/>
              </button>
            </div>
            <div className="flex items-center justify-between rounded-xl px-4 py-3 mb-4"
              style={{ background:'var(--surface-2)' }}>
              <span className="text-sm" style={{ color:'var(--text-2)' }}>
                {lang==='ar' ? 'السعر / ساعة' : 'Price / hour'}
              </span>
              <span className="text-lg font-bold" style={{ color:'var(--primary)' }}>
                {getSpacePrice(selectedSpace.vehicleType)} {lang==='ar'?'د.ل':'LYD'}
              </span>
            </div>
            <button onClick={handleBook}
              className="w-full text-white rounded-xl py-3 text-sm font-bold flex items-center justify-center gap-2"
              style={{ background:'var(--primary)' }}>
              <i className="fa-solid fa-calendar-check text-sm"/>
              {t('map_book_now')}
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  )
}