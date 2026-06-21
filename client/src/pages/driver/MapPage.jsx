import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MapContainer, TileLayer, Marker, CircleMarker, Tooltip,
  Popup, useMap, useMapEvents, Polyline
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import Navbar from '../../components/Navbar'
import BottomNav from '../../components/BottomNav'
import { useLang } from '../../context/LanguageContext'
import {
  BOURGUIBA, ZONES, ALL_SPACES, APPROACH_RADIUS_METERS,
  getOverallStats, getSpacePrice, distanceInMeters
} from '../../data/parkingLayout'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const STATUS_FILL = { available:'#22c55e', reserved:'#ef4444', occupied:'#9ca3af' }

async function fetchRoute(from, to) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`
    const res  = await fetch(url)
    const data = await res.json()
    if (data.routes?.[0])
      return data.routes[0].geometry.coordinates.map(([lng,lat])=>[lat,lng])
  } catch {}
  return null
}

const parkingIcon = new L.DivIcon({
  html:`<div style="background:#0F224D;color:white;border-radius:10px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;box-shadow:0 4px 14px rgba(15,34,77,.45);border:3px solid white;font-family:Arial,sans-serif;">P</div>`,
  className:'', iconSize:[44,44], iconAnchor:[22,22],
})

const userIcon = new L.DivIcon({
  html:`<div style="width:18px;height:18px;background:#2563EB;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(37,99,235,.5);"></div>`,
  className:'', iconSize:[18,18], iconAnchor:[9,9],
})

function ZoomWatcher({ onZoom }) {
  useMapEvents({ zoomend: e => onZoom(e.target.getZoom()) })
  return null
}

function FlyTo({ target }) {
  const map = useMap()
  useEffect(() => { if(target) map.flyTo(target[0], target[1], { duration:1.5 }) }, [target])
  return null
}

function MapLocateButton({ onLocate, onArrived, label }) {
  const map = useMap()
  const [loading, setLoading] = useState(false)

  const locate = async () => {
    if (!navigator.geolocation) return
    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const latlng = [pos.coords.latitude, pos.coords.longitude]
        map.flyTo(latlng, 16, { duration:1.5 })
        const route = await fetchRoute(latlng, BOURGUIBA)
        onLocate(latlng, route)

        const dist = distanceInMeters(latlng[0], latlng[1], BOURGUIBA[0], BOURGUIBA[1])
        if (dist <= APPROACH_RADIUS_METERS) onArrived()

        setLoading(false)
      },
      () => { setLoading(false) }
    )
  }

  useEffect(() => {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      pos => {
        const dist = distanceInMeters(pos.coords.latitude, pos.coords.longitude, BOURGUIBA[0], BOURGUIBA[1])
        if (dist <= APPROACH_RADIUS_METERS) onArrived()
      },
      () => {}
    )
  }, [])

  return (
    <div className="leaflet-top leaflet-left" style={{ top:'auto', bottom:130, left:16 }}>
      <div className="leaflet-control" style={{ border:'none' }}>
        <button onClick={locate} title={label}
          style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:12, width:40, height:40, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', boxShadow:'0 2px 8px rgba(0,0,0,0.12)' }}>
          {loading
            ? <i className="fa-solid fa-spinner fa-spin" style={{ color:'var(--primary)', fontSize:14 }}/>
            : <i className="fa-solid fa-location-crosshairs" style={{ color:'var(--primary)', fontSize:14 }}/>
          }
        </button>
      </div>
    </div>
  )
}

function FlyToParking() {
  const map = useMap()
  return (
    <div className="leaflet-top leaflet-left" style={{ top:'auto', bottom:178, left:16 }}>
      <div className="leaflet-control" style={{ border:'none' }}>
        <button onClick={()=>map.flyTo(BOURGUIBA, 19, { duration:1.5 })}
          style={{ background:'var(--primary)', border:'none', borderRadius:12, width:40, height:40, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', boxShadow:'0 2px 8px rgba(15,34,77,0.4)' }}>
          <i className="fa-solid fa-square-parking" style={{ color:'white', fontSize:14 }}/>
        </button>
      </div>
    </div>
  )
}

export default function MapPage() {
  const navigate = useNavigate()
  const { t, lang, isRTL } = useLang()
  const dir = isRTL ? 'rtl' : 'ltr'

  const [zoom,         setZoom]         = useState(17)
  const [flyTarget,    setFlyTarget]    = useState(null)
  const [search,       setSearch]       = useState('')
  const [results,      setResults]      = useState([])
  const [searching,    setSearching]    = useState(false)
  const [userLocation, setUserLocation] = useState(null)
  const [routeLine,    setRouteLine]    = useState(null)
  const [loadingRoute, setLoadingRoute] = useState(false)
  const [showArrived,  setShowArrived]  = useState(false)

  const stats = getOverallStats()

  const handleSearch = async () => {
    const q = search.trim()
    if (!q) return
    setSearching(true); setResults([])
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q+', Tripoli, Libya')}&format=json&limit=5&accept-language=${lang}`,
        { headers:{ 'User-Agent':'BourguibaParking/1.0' } }
      )
      setResults(await res.json())
    } catch { setResults([]) }
    finally  { setSearching(false) }
  }

  const selectResult = async (item) => {
    const latlng = [parseFloat(item.lat), parseFloat(item.lon)]
    setFlyTarget([latlng, 16])
    setSearch(item.display_name.split(',')[0])
    setResults([])
    setLoadingRoute(true)
    const route = await fetchRoute(latlng, BOURGUIBA)
    if (route) { setRouteLine(route); setUserLocation(latlng) }
    setLoadingRoute(false)

    const dist = distanceInMeters(latlng[0], latlng[1], BOURGUIBA[0], BOURGUIBA[1])
    if (dist <= 1000) setShowArrived(true)
  }

  const handleLocate = (latlng, route) => {
    setUserLocation(latlng)
    setRouteLine(route || [latlng, BOURGUIBA])
    setFlyTarget([latlng, 16])
  }

  const clearRoute = () => { setRouteLine(null); setUserLocation(null) }

  const goToParkingDetail = () => navigate('/parking-detail')

  const handleBookSpace = (space) => {
    if (space.status !== 'available') return
    navigate(`/reserve/${space.id}`, {
      state: {
        space: {
          ...space,
          pricePerHour: getSpacePrice(space.vehicleType),
          parkingName: lang==='ar' ? 'موقف بورقيبة' : 'Bourguiba Parking',
        }
      }
    })
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />

      <div className="flex-1 relative" style={{ zIndex:0 }}>
        <MapContainer center={BOURGUIBA} zoom={17}
          style={{ height:'100%', width:'100%' }} zoomControl={false}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='© OpenStreetMap'/>
          <ZoomWatcher onZoom={setZoom}/>
          {flyTarget && <FlyTo target={flyTarget}/>}
          <MapLocateButton onLocate={handleLocate} onArrived={()=>setShowArrived(true)} label={t('map_locate')}/>
          <FlyToParking/>

          {routeLine && (
            <Polyline positions={routeLine} pathOptions={{ color:'#0F224D', weight:4, opacity:0.85 }}/>
          )}
          {userLocation && <Marker position={userLocation} icon={userIcon}/>}

          {/* أيقونة الموقف العامة — تظهر عند التصغير */}
          {zoom < 18 && (
            <Marker position={BOURGUIBA} icon={parkingIcon}
              eventHandlers={{ click: goToParkingDetail }}>
              <Popup minWidth={220}>
                <div style={{ fontFamily:'Tajawal,sans-serif', direction:dir }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
                    <div style={{ width:38, height:38, background:'#E6EDF8', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <span style={{ fontSize:20 }}>🅿️</span>
                    </div>
                    <div>
                      <p style={{ fontWeight:700, fontSize:14, margin:0 }}>
                        {lang==='ar' ? 'موقف بورقيبة' : 'Bourguiba Parking'}
                      </p>
                      <p style={{ fontSize:11, color:'#6B7280', margin:'2px 0 0' }}>
                        {lang==='ar' ? 'طرابلس — وسط المدينة' : 'Tripoli — City Center'}
                      </p>
                    </div>
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:6, background:'#E6EDF8', borderRadius:10, padding:10, marginBottom:12 }}>
                    {[
                      { val:stats.available, label:lang==='ar'?'فارغ':'Free',  color:'#22c55e' },
                      { val:stats.reserved,  label:lang==='ar'?'محجوز':'Reserved', color:'#ef4444' },
                      { val:stats.total,     label:lang==='ar'?'الكل':'Total', color:'#0F224D' },
                    ].map(({ val, label, color }) => (
                      <div key={label} style={{ textAlign:'center' }}>
                        <p style={{ fontSize:18, fontWeight:700, color, margin:0 }}>{val}</p>
                        <p style={{ fontSize:9, color:'#9CA3AF', margin:0 }}>{label}</p>
                      </div>
                    ))}
                  </div>
                  <button onClick={goToParkingDetail}
                    style={{ width:'100%', padding:'10px', background:'#0F224D', border:'none', borderRadius:8, color:'white', fontFamily:'Tajawal,sans-serif', fontWeight:700, fontSize:12, cursor:'pointer' }}>
                    {lang==='ar' ? 'عرض المخطط التفصيلي ←' : 'View Detailed Layout →'}
                  </button>
                </div>
              </Popup>
            </Marker>
          )}

          {/* نقاط المواقف الحقيقية — تظهر عند التكبير */}
          {zoom >= 18 && ALL_SPACES.map(space => (
            <CircleMarker
              key={space.id}
              center={[space.lat, space.lng]}
              radius={7}
              pathOptions={{
                fillColor: STATUS_FILL[space.status],
                fillOpacity: 0.9,
                color: '#fff',
                weight: 2,
              }}
              eventHandlers={{ click: () => handleBookSpace(space) }}
            >
              <Tooltip direction="top" offset={[0, -8]}>
                {space.spaceNumber} — {lang==='ar' ? ZONES[space.zone].name : ZONES[space.zone].nameEn}
              </Tooltip>
            </CircleMarker>
          ))}
        </MapContainer>

        {/* البحث */}
        <div className="absolute top-3 right-3 left-3 md:left-auto md:right-4 md:top-4 z-[1000]" style={{ maxWidth:300 }}>
          <div className="rounded-2xl shadow-md border overflow-hidden"
            style={{ background:'var(--surface)', borderColor:'var(--border)' }}>
            <div className="flex items-center gap-2 px-3 py-2.5" dir={dir}>
              <button onClick={handleSearch} disabled={searching}
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background:'var(--primary)' }}>
                {searching
                  ? <i className="fa-solid fa-spinner fa-spin text-white text-xs"/>
                  : <i className="fa-solid fa-magnifying-glass text-white text-xs"/>
                }
              </button>
              <input type="text" placeholder={t('map_search')} value={search}
                onChange={e=>setSearch(e.target.value)}
                onKeyDown={e=>e.key==='Enter'&&handleSearch()}
                dir={dir}
                className="flex-1 text-sm outline-none bg-transparent min-w-0"
                style={{ color:'var(--text)' }}
              />
              {search && (
                <button onClick={()=>{ setSearch(''); setResults([]) }} className="flex-shrink-0">
                  <i className="fa-solid fa-xmark text-xs" style={{ color:'var(--text-3)' }}/>
                </button>
              )}
            </div>
            {results.length>0 && (
              <div className="border-t max-h-44 overflow-y-auto" style={{ borderColor:'var(--border-2)' }}>
                {results.map((item,i) => (
                  <button key={i} onClick={()=>selectResult(item)} dir={dir}
                    className="w-full px-4 py-2.5 flex items-start gap-2"
                    style={{ color:'var(--text)', textAlign:isRTL?'right':'left' }}
                    onMouseEnter={e=>e.currentTarget.style.background='var(--surface-2)'}
                    onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                    <i className="fa-solid fa-location-dot text-xs mt-0.5 flex-shrink-0" style={{ color:'var(--primary)' }}/>
                    <span className="text-sm leading-relaxed" style={{ color:'var(--text)' }}>
                      {item.display_name.split(',').slice(0,2).join('، ')}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* بانر الطريق */}
        {routeLine && !showArrived && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000]">
            <div className="rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-md border"
              style={{ background:'var(--surface)', borderColor:'var(--primary-b)' }} dir={dir}>
              <div className="w-2 h-2 rounded-full" style={{ background:'var(--primary)' }}/>
              <span className="text-sm font-medium" style={{ color:'var(--text)' }}>
                {loadingRoute ? (lang==='ar'?'جاري حساب الطريق...':'Calculating route...') : t('map_route_active')}
              </span>
              <button onClick={clearRoute}>
                <i className="fa-solid fa-xmark text-xs" style={{ color:'var(--text-3)' }}/>
              </button>
            </div>
          </div>
        )}

        {/* تلميح تكبير */}
        {zoom < 18 && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[999] pointer-events-none">
            <div className="rounded-2xl px-5 py-3 text-center shadow-md"
              style={{ background:'rgba(0,0,0,0.55)', backdropFilter:'blur(4px)' }}>
              <p className="text-white text-sm font-medium">
                <i className="fa-solid fa-magnifying-glass-plus ml-2"/>
                {lang==='ar' ? 'كبّر أكثر لرؤية المواقف الحقيقية' : 'Zoom in to see real spaces'}
              </p>
            </div>
          </div>
        )}

        {/* زر يدوي */}
        {!showArrived && (
          <div className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[1000]">
            <button onClick={goToParkingDetail}
              className="rounded-full px-5 py-2.5 flex items-center gap-2 text-sm font-medium border shadow-md"
              style={{ background:'var(--surface)', borderColor:'var(--border)', color:'var(--primary)' }}>
              <i className="fa-solid fa-map text-xs"/>
              {lang==='ar' ? 'اذهب لأقرب موقف' : 'Go to nearest parking'}
            </button>
          </div>
        )}

        {/* إحصائيات */}
        <div className="absolute bottom-24 md:bottom-8 right-3 z-[1000]">
          <div className="rounded-2xl shadow-md border p-3"
            style={{ background:'var(--surface)', borderColor:'var(--border)' }} dir={dir}>
            <p className="text-xs font-bold mb-2" style={{ color:'var(--text)' }}>
              {lang==='ar' ? 'موقف بورقيبة' : 'Bourguiba Parking'}
            </p>
            <div className="flex items-center gap-2">
              {[
                { val:stats.available, label:lang==='ar'?'فارغ':'Free',  color:'#22c55e' },
                { val:stats.reserved,  label:lang==='ar'?'محجوز':'Reserved', color:'#ef4444' },
                { val:stats.total,     label:lang==='ar'?'الكل':'Total', color:'var(--text)' },
              ].map(({ val, label, color }, i, arr) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="text-center">
                    <p className="text-base font-bold" style={{ color }}>{val}</p>
                    <p className="text-[9px]" style={{ color:'var(--text-3)' }}>{label}</p>
                  </div>
                  {i<arr.length-1 && <div className="w-px h-4" style={{ background:'var(--border)' }}/>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* كارت وصلت */}
        {showArrived && (
          <div className="absolute inset-0 z-[2000] flex items-end md:items-center justify-center p-4"
            style={{ background:'rgba(0,0,0,0.5)' }}>
            <div className="rounded-2xl shadow-xl p-6 w-full max-w-sm"
              style={{ background:'var(--surface)' }} dir={dir}>
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background:'rgba(34,197,94,0.15)' }}>
                <i className="fa-solid fa-location-check text-2xl" style={{ color:'#22c55e' }}/>
              </div>
              <h3 className="text-lg font-bold text-center mb-1" style={{ color:'var(--text)' }}>
                {lang==='ar' ? 'وصلت لموقف بورقيبة' : 'You arrived at Bourguiba Parking'}
              </h3>
              <p className="text-sm text-center mb-5" style={{ color:'var(--text-3)' }}>
                {lang==='ar' ? 'كبّر الخريطة لرؤية المواقف أو اضغط المخطط التفصيلي' : 'Zoom in to see spaces or view detailed layout'}
              </p>
              <button onClick={goToParkingDetail}
                className="w-full text-white rounded-xl py-3.5 text-sm font-bold flex items-center justify-center gap-2"
                style={{ background:'var(--primary)' }}>
                <i className="fa-solid fa-map text-sm"/>
                {lang==='ar' ? 'عرض مخطط الموقف' : 'View parking layout'}
              </button>
              <button onClick={()=>setShowArrived(false)}
                className="w-full rounded-xl py-3 text-sm font-medium mt-2 border"
                style={{ background:'var(--surface-2)', borderColor:'var(--border)', color:'var(--text-2)' }}>
                {lang==='ar' ? 'البقاء على الخريطة' : 'Stay on map'}
              </button>
            </div>
          </div>
        )}
      </div>
      <BottomNav/>
    </div>
  )
}