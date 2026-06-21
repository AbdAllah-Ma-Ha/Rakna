/*export const BOURGUIBA = [32.8950080, 13.1726548]
export const PARKING_ZOOM = 19
export const APPROACH_RADIUS_METERS = 150

export const ZONES = {
  A: {
    id: 'A', name: 'منطقة A — التاكسي', nameEn: 'Zone A — Taxi',
    color: '#FACC15', colorDark: '#A16207',
    count: 8, vehicleType: 'taxi', layout: 'taxi',
  },
  B: {
    id: 'B', name: 'منطقة B — التسجيل', nameEn: 'Zone B — Registration',
    color: '#3B82F6', colorDark: '#1D4ED8',
    count: 13, vehicleType: 'car', layout: 'registration',
  },
  C: {
    id: 'C', name: 'منطقة C — عام', nameEn: 'Zone C — Generic Parking',
    color: '#0F224D', colorDark: '#0A1838',
    count: 32, vehicleType: 'car', layout: 'generic',
  },
  D: {
    id: 'D', name: 'منطقة D — الحافلات', nameEn: 'Zone D — Buses',
    color: '#06B6D4', colorDark: '#0E7490',
    count: 3, vehicleType: 'bus', layout: 'buses',
  },
}

const PRICES = { taxi: 3.0, car: 2.5, bus: 6.0, accessible: 2.5 }

function makeSpace(zoneKey, num, vehicleType, status) {
  return {
    id: `${zoneKey}${num}`,
    zone: zoneKey,
    spaceNumber: `${zoneKey}-${String(num).padStart(2,'0')}`,
    vehicleType,
    status,
  }
}

const STATUS_CYCLE = ['available','available','available','reserved','occupied']
const pick = i => STATUS_CYCLE[i % STATUS_CYCLE.length]

export const ALL_SPACES = [
  ...Array.from({length:8},  (_,i) => makeSpace('A', i+1, 'taxi', pick(i))),
  ...Array.from({length:13}, (_,i) => makeSpace('B', i+1, 'car',  pick(i+2))),
  ...Array.from({length:24}, (_,i) => makeSpace('C', i+1, 'car',  pick(i+1))),
  ...Array.from({length:8},  (_,i) => makeSpace('C', i+25, 'accessible', pick(i))),
  ...Array.from({length:3},  (_,i) => makeSpace('D', i+1, 'bus', pick(i+3))),
]

export function getSpacePrice(vehicleType) { return PRICES[vehicleType] || 2.5 }

export function getZoneStats(zoneKey) {
  const spaces = ALL_SPACES.filter(s => s.zone === zoneKey)
  return {
    total: spaces.length,
    available: spaces.filter(s=>s.status==='available').length,
    reserved:  spaces.filter(s=>s.status==='reserved').length,
    occupied:  spaces.filter(s=>s.status==='occupied').length,
  }
}

export function getOverallStats() {
  return {
    total: ALL_SPACES.length,
    available: ALL_SPACES.filter(s=>s.status==='available').length,
    reserved:  ALL_SPACES.filter(s=>s.status==='reserved').length,
    occupied:  ALL_SPACES.filter(s=>s.status==='occupied').length,
  }
}

export function distanceInMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000
  const dLat = (lat2-lat1)*Math.PI/180
  const dLng = (lng2-lng1)*Math.PI/180
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
}
*/
// ══════════════════════════════════════════════════════════
// بيانات مواقف بورقيبة الحقيقية — مستخرجة من GeoJSON المعماريين
// المصدر: تصدير ArcGIS، مطابقة مع المخطط: A=Taxi, B=Registration, C=Generic, D=Buses
// ══════════════════════════════════════════════════════════

export const BOURGUIBA = [32.8950080, 13.1726548]
export const PARKING_ZOOM = 19
export const APPROACH_RADIUS_METERS = 150

export const ZONES = {
  A: { id:'A', name:'منطقة A — التاكسي', nameEn:'Zone A — Taxi', color:'#FACC15', colorDark:'#A16207', vehicleType:'taxi' },
  B: { id:'B', name:'منطقة B — التسجيل', nameEn:'Zone B — Registration', color:'#3B82F6', colorDark:'#1D4ED8', vehicleType:'car' },
  C: { id:'C', name:'منطقة C — عام', nameEn:'Zone C — Generic Parking', color:'#0F224D', colorDark:'#0A1838', vehicleType:'car' },
  D: { id:'D', name:'منطقة D — الحافلات', nameEn:'Zone D — Buses', color:'#06B6D4', colorDark:'#0E7490', vehicleType:'bus' },
}

const PRICES = { taxi:3.0, car:2.5, bus:6.0, accessible:2.5 }
export function getSpacePrice(vehicleType) { return PRICES[vehicleType] || 2.5 }

// كل نقطة: إحداثيات حقيقية [lat, lng] من ArcGIS
export const ALL_SPACES = [
  { id:'A1', zone:'A', spaceNumber:'A-01', vehicleType:'taxi', status:'available', lat:32.895220584, lng:13.172136265 },
  { id:'A2', zone:'A', spaceNumber:'A-02', vehicleType:'taxi', status:'available', lat:32.895203499, lng:13.172180765 },
  { id:'A3', zone:'A', spaceNumber:'A-03', vehicleType:'taxi', status:'available', lat:32.895191579, lng:13.172118385 },
  { id:'A4', zone:'A', spaceNumber:'A-04', vehicleType:'taxi', status:'available', lat:32.895180057, lng:13.172166859 },
  { id:'A5', zone:'A', spaceNumber:'A-05', vehicleType:'taxi', status:'reserved',  lat:32.895164164, lng:13.172112028 },
  { id:'A6', zone:'A', spaceNumber:'A-06', vehicleType:'taxi', status:'occupied',  lat:32.895147874, lng:13.172154542 },
  { id:'A7', zone:'A', spaceNumber:'A-07', vehicleType:'taxi', status:'available', lat:32.895105253, lng:13.172500974 },
  { id:'A8', zone:'A', spaceNumber:'A-08', vehicleType:'taxi', status:'available', lat:32.895096088, lng:13.172550552 },
  { id:'A9', zone:'A', spaceNumber:'A-09', vehicleType:'taxi', status:'available', lat:32.895079423, lng:13.172488475 },
  { id:'A10',zone:'A', spaceNumber:'A-10', vehicleType:'taxi', status:'available', lat:32.895074710, lng:13.172066487 },
  { id:'A11',zone:'A', spaceNumber:'A-11', vehicleType:'taxi', status:'reserved',  lat:32.895070804, lng:13.172096432 },
  { id:'A12',zone:'A', spaceNumber:'A-12', vehicleType:'taxi', status:'occupied',  lat:32.895069007, lng:13.172533471 },
  { id:'A13',zone:'A', spaceNumber:'A-13', vehicleType:'taxi', status:'available', lat:32.895057784, lng:13.172120518 },
  { id:'A14',zone:'A', spaceNumber:'A-14', vehicleType:'taxi', status:'available', lat:32.895057133, lng:13.172254619 },
  { id:'A15',zone:'A', spaceNumber:'A-15', vehicleType:'taxi', status:'available', lat:32.895054842, lng:13.172483892 },
  { id:'A16',zone:'A', spaceNumber:'A-16', vehicleType:'taxi', status:'reserved',  lat:32.895048671, lng:13.172155670 },
  { id:'A17',zone:'A', spaceNumber:'A-17', vehicleType:'taxi', status:'occupied',  lat:32.895045259, lng:13.172520555 },
  { id:'A18',zone:'A', spaceNumber:'A-18', vehicleType:'taxi', status:'available', lat:32.895041510, lng:13.172186917 },
  { id:'A19',zone:'A', spaceNumber:'A-19', vehicleType:'taxi', status:'available', lat:32.895030528, lng:13.172636227 },
  { id:'A20',zone:'A', spaceNumber:'A-20', vehicleType:'taxi', status:'available', lat:32.895006930, lng:13.172624295 },
  { id:'A21',zone:'A', spaceNumber:'A-21', vehicleType:'taxi', status:'reserved',  lat:32.894986099, lng:13.172615129 },
  { id:'A22',zone:'A', spaceNumber:'A-22', vehicleType:'taxi', status:'occupied',  lat:32.894972350, lng:13.172381403 },
  { id:'A23',zone:'A', spaceNumber:'A-23', vehicleType:'taxi', status:'available', lat:32.894964851, lng:13.172410150 },
  { id:'A24',zone:'A', spaceNumber:'A-24', vehicleType:'taxi', status:'available', lat:32.894959851, lng:13.172442230 },
  { id:'A25',zone:'A', spaceNumber:'A-25', vehicleType:'taxi', status:'available', lat:32.894953185, lng:13.172472644 },

  { id:'B1', zone:'B', spaceNumber:'B-01', vehicleType:'car', status:'reserved',  lat:32.895335100, lng:13.172102941 },
  { id:'B2', zone:'B', spaceNumber:'B-02', vehicleType:'car', status:'occupied',  lat:32.895326481, lng:13.172137261 },
  { id:'B3', zone:'B', spaceNumber:'B-03', vehicleType:'car', status:'available', lat:32.895316065, lng:13.172163092 },
  { id:'B4', zone:'B', spaceNumber:'B-04', vehicleType:'car', status:'available', lat:32.895305233, lng:13.172197671 },
  { id:'B5', zone:'B', spaceNumber:'B-05', vehicleType:'car', status:'available', lat:32.895297734, lng:13.172217669 },
  { id:'B6', zone:'B', spaceNumber:'B-06', vehicleType:'car', status:'reserved',  lat:32.895290183, lng:13.172257223 },
  { id:'B7', zone:'B', spaceNumber:'B-07', vehicleType:'car', status:'occupied',  lat:32.895278465, lng:13.172276752 },
  { id:'B8', zone:'B', spaceNumber:'B-08', vehicleType:'car', status:'available', lat:32.895270653, lng:13.172312556 },
  { id:'B9', zone:'B', spaceNumber:'B-09', vehicleType:'car', status:'available', lat:32.895235657, lng:13.172477226 },
  { id:'B10',zone:'B', spaceNumber:'B-10', vehicleType:'car', status:'available', lat:32.895218992, lng:13.172521389 },
  { id:'B11',zone:'B', spaceNumber:'B-11', vehicleType:'car', status:'reserved',  lat:32.895211909, lng:13.172321409 },
  { id:'B12',zone:'B', spaceNumber:'B-12', vehicleType:'car', status:'occupied',  lat:32.895200131, lng:13.172572837 },
  { id:'B13',zone:'B', spaceNumber:'B-13', vehicleType:'car', status:'available', lat:32.895189824, lng:13.172602674 },
  { id:'B14',zone:'B', spaceNumber:'B-14', vehicleType:'car', status:'available', lat:32.895186637, lng:13.172309260 },
  { id:'B15',zone:'B', spaceNumber:'B-15', vehicleType:'car', status:'available', lat:32.895173007, lng:13.172660719 },
  { id:'B16',zone:'B', spaceNumber:'B-16', vehicleType:'car', status:'reserved',  lat:32.895164164, lng:13.172112028 },
  { id:'B17',zone:'B', spaceNumber:'B-17', vehicleType:'car', status:'occupied',  lat:32.895159174, lng:13.172301123 },
  { id:'B18',zone:'B', spaceNumber:'B-18', vehicleType:'car', status:'available', lat:32.895127642, lng:13.172286883 },
  { id:'B19',zone:'B', spaceNumber:'B-19', vehicleType:'car', status:'available', lat:32.895105739, lng:13.172672111 },
  { id:'B20',zone:'B', spaceNumber:'B-20', vehicleType:'car', status:'available', lat:32.895104248, lng:13.172274677 },
  { id:'B21',zone:'B', spaceNumber:'B-21', vehicleType:'car', status:'reserved',  lat:32.895096088, lng:13.172550552 },
  { id:'B22',zone:'B', spaceNumber:'B-22', vehicleType:'car', status:'occupied',  lat:32.895080243, lng:13.172661262 },
  { id:'B23',zone:'B', spaceNumber:'B-23', vehicleType:'car', status:'available', lat:32.895079836, lng:13.172268574 },
  { id:'B24',zone:'B', spaceNumber:'B-24', vehicleType:'car', status:'available', lat:32.895069007, lng:13.172533471 },
  { id:'B25',zone:'B', spaceNumber:'B-25', vehicleType:'car', status:'available', lat:32.895057133, lng:13.172254619 },
  { id:'B26',zone:'B', spaceNumber:'B-26', vehicleType:'car', status:'reserved',  lat:32.895056916, lng:13.172649870 },
  { id:'B27',zone:'B', spaceNumber:'B-27', vehicleType:'car', status:'occupied',  lat:32.895053000, lng:13.172545136 },
  { id:'B28',zone:'B', spaceNumber:'B-28', vehicleType:'car', status:'available', lat:32.895030528, lng:13.172636227 },

  { id:'C1', zone:'C', spaceNumber:'C-01', vehicleType:'car', status:'available', lat:32.895074710, lng:13.172066487 },
  { id:'C2', zone:'C', spaceNumber:'C-02', vehicleType:'car', status:'reserved',  lat:32.895070396, lng:13.172921378 },
  { id:'C3', zone:'C', spaceNumber:'C-03', vehicleType:'car', status:'occupied',  lat:32.895063244, lng:13.172948793 },
  { id:'C4', zone:'C', spaceNumber:'C-04', vehicleType:'car', status:'available', lat:32.895052516, lng:13.172978592 },
  { id:'C5', zone:'C', spaceNumber:'C-05', vehicleType:'car', status:'available', lat:32.895040596, lng:13.173009186 },
  { id:'C6', zone:'C', spaceNumber:'C-06', vehicleType:'car', status:'available', lat:32.895030340, lng:13.173034218 },
  { id:'C7', zone:'C', spaceNumber:'C-07', vehicleType:'car', status:'reserved',  lat:32.895025374, lng:13.173066500 },
  { id:'C8', zone:'C', spaceNumber:'C-08', vehicleType:'car', status:'occupied',  lat:32.895012957, lng:13.173098162 },
  { id:'C9', zone:'C', spaceNumber:'C-09', vehicleType:'car', status:'available', lat:32.895002404, lng:13.173126099 },
  { id:'C10',zone:'C', spaceNumber:'C-10', vehicleType:'car', status:'available', lat:32.894994954, lng:13.172885842 },
  { id:'C11',zone:'C', spaceNumber:'C-11', vehicleType:'car', status:'available', lat:32.894991279, lng:13.172838941 },
  { id:'C12',zone:'C', spaceNumber:'C-12', vehicleType:'car', status:'reserved',  lat:32.894985641, lng:13.172911916 },
  { id:'C13',zone:'C', spaceNumber:'C-13', vehicleType:'car', status:'occupied',  lat:32.894984400, lng:13.173190664 },
  { id:'C14',zone:'C', spaceNumber:'C-14', vehicleType:'car', status:'available', lat:32.894975708, lng:13.173218601 },
  { id:'C15',zone:'C', spaceNumber:'C-15', vehicleType:'car', status:'available', lat:32.894971363, lng:13.172969032 },
  { id:'C16',zone:'C', spaceNumber:'C-16', vehicleType:'car', status:'available', lat:32.894969500, lng:13.172949165 },
  { id:'C17',zone:'C', spaceNumber:'C-17', vehicleType:'car', status:'reserved',  lat:32.894961429, lng:13.172998210 },
  { id:'C18',zone:'C', spaceNumber:'C-18', vehicleType:'car', status:'occupied',  lat:32.894960475, lng:13.172785493 },
  { id:'C19',zone:'C', spaceNumber:'C-19', vehicleType:'car', status:'available', lat:32.894955744, lng:13.173262075 },
  { id:'C20',zone:'C', spaceNumber:'C-20', vehicleType:'car', status:'available', lat:32.894952738, lng:13.173034218 },
  { id:'C21',zone:'C', spaceNumber:'C-21', vehicleType:'car', status:'available', lat:32.894944192, lng:13.173297716 },
  { id:'C22',zone:'C', spaceNumber:'C-22', vehicleType:'car', status:'reserved',  lat:32.894940487, lng:13.172824446 },
  { id:'C23',zone:'C', spaceNumber:'C-23', vehicleType:'car', status:'occupied',  lat:32.894940322, lng:13.173057809 },
  { id:'C24',zone:'C', spaceNumber:'C-24', vehicleType:'car', status:'available', lat:32.894935355, lng:13.173096300 },
  { id:'C25',zone:'C', spaceNumber:'C-25', vehicleType:'car', status:'available', lat:32.894929552, lng:13.172855215 },
  { id:'C26',zone:'C', spaceNumber:'C-26', vehicleType:'car', status:'available', lat:32.894926664, lng:13.173125478 },
  { id:'C27',zone:'C', spaceNumber:'C-27', vehicleType:'car', status:'reserved',  lat:32.894920455, lng:13.173147828 },
  { id:'C28',zone:'C', spaceNumber:'C-28', vehicleType:'car', status:'occupied',  lat:32.894919381, lng:13.172881915 },
  { id:'C29',zone:'C', spaceNumber:'C-29', vehicleType:'car', status:'available', lat:32.894913532, lng:13.172915736 },
  { id:'C30',zone:'C', spaceNumber:'C-30', vehicleType:'car', status:'available', lat:32.894907418, lng:13.173181352 },
  { id:'C31',zone:'C', spaceNumber:'C-31', vehicleType:'car', status:'available', lat:32.894907095, lng:13.173311947 },
  { id:'C32',zone:'C', spaceNumber:'C-32', vehicleType:'car', status:'reserved',  lat:32.894904123, lng:13.172944216 },
  { id:'C33',zone:'C', spaceNumber:'C-33', vehicleType:'car', status:'occupied',  lat:32.894895223, lng:13.172977273 },
  { id:'C34',zone:'C', spaceNumber:'C-34', vehicleType:'car', status:'available', lat:32.894888103, lng:13.173002956 },
  { id:'C35',zone:'C', spaceNumber:'C-35', vehicleType:'car', status:'available', lat:32.894877693, lng:13.173302014 },
  { id:'C36',zone:'C', spaceNumber:'C-36', vehicleType:'car', status:'available', lat:32.894875135, lng:13.173037031 },
  { id:'C37',zone:'C', spaceNumber:'C-37', vehicleType:'car', status:'reserved',  lat:32.894867760, lng:13.172817279 },
  { id:'C38',zone:'C', spaceNumber:'C-38', vehicleType:'car', status:'occupied',  lat:32.894864455, lng:13.173066020 },
  { id:'C39',zone:'C', spaceNumber:'C-39', vehicleType:'car', status:'available', lat:32.894857430, lng:13.172858203 },
  { id:'C40',zone:'C', spaceNumber:'C-40', vehicleType:'car', status:'available', lat:32.894856239, lng:13.173096300 },
  { id:'C41',zone:'C', spaceNumber:'C-41', vehicleType:'car', status:'available', lat:32.894853059, lng:13.173288505 },
  { id:'C42',zone:'C', spaceNumber:'C-42', vehicleType:'car', status:'reserved',  lat:32.894850419, lng:13.173128311 },
  { id:'C43',zone:'C', spaceNumber:'C-43', vehicleType:'car', status:'occupied',  lat:32.894844716, lng:13.172889567 },
  { id:'C44',zone:'C', spaceNumber:'C-44', vehicleType:'car', status:'available', lat:32.894834899, lng:13.173158381 },
  { id:'C45',zone:'C', spaceNumber:'C-45', vehicleType:'car', status:'available', lat:32.894834162, lng:13.172923712 },
  { id:'C46',zone:'C', spaceNumber:'C-46', vehicleType:'car', status:'available', lat:32.894831206, lng:13.173281751 },
  { id:'C47',zone:'C', spaceNumber:'C-47', vehicleType:'car', status:'reserved',  lat:32.894822366, lng:13.172950407 },
  { id:'C48',zone:'C', spaceNumber:'C-48', vehicleType:'car', status:'occupied',  lat:32.894816158, lng:13.172975240 },
  { id:'C49',zone:'C', spaceNumber:'C-49', vehicleType:'car', status:'available', lat:32.894808559, lng:13.173011173 },
  { id:'C50',zone:'C', spaceNumber:'C-50', vehicleType:'car', status:'available', lat:32.894805604, lng:13.173273233 },
  { id:'C51',zone:'C', spaceNumber:'C-51', vehicleType:'car', status:'available', lat:32.894797434, lng:13.173042561 },
  { id:'C52',zone:'C', spaceNumber:'C-52', vehicleType:'accessible', status:'reserved', lat:32.894790282, lng:13.173071566 },
  { id:'C53',zone:'C', spaceNumber:'C-53', vehicleType:'accessible', status:'occupied', lat:32.894780771, lng:13.173103749 },
  { id:'C54',zone:'C', spaceNumber:'C-54', vehicleType:'accessible', status:'available', lat:32.894775805, lng:13.173262058 },
  { id:'C55',zone:'C', spaceNumber:'C-55', vehicleType:'accessible', status:'available', lat:32.894767734, lng:13.173132928 },
  { id:'C56',zone:'C', spaceNumber:'C-56', vehicleType:'accessible', status:'available', lat:32.894763088, lng:13.173169773 },
  { id:'C57',zone:'C', spaceNumber:'C-57', vehicleType:'accessible', status:'reserved', lat:32.894759236, lng:13.171542312 },
  { id:'C58',zone:'C', spaceNumber:'C-58', vehicleType:'accessible', status:'occupied', lat:32.894749223, lng:13.173210036 },
  { id:'C59',zone:'C', spaceNumber:'C-59', vehicleType:'accessible', status:'available', lat:32.894880475, lng:13.172785493 },
  { id:'C60',zone:'C', spaceNumber:'C-60', vehicleType:'accessible', status:'available', lat:32.894822366, lng:13.172950407 },

  { id:'D1', zone:'D', spaceNumber:'D-01', vehicleType:'bus', status:'available', lat:32.895533411, lng:13.171867630 },
  { id:'D2', zone:'D', spaceNumber:'D-02', vehicleType:'bus', status:'reserved',  lat:32.895464319, lng:13.171847813 },
  { id:'D3', zone:'D', spaceNumber:'D-03', vehicleType:'bus', status:'occupied',  lat:32.895427803, lng:13.171808100 },
  { id:'D4', zone:'D', spaceNumber:'D-04', vehicleType:'bus', status:'available', lat:32.895346933, lng:13.171803705 },
  { id:'D5', zone:'D', spaceNumber:'D-05', vehicleType:'bus', status:'available', lat:32.895328259, lng:13.171756821 },
  { id:'D6', zone:'D', spaceNumber:'D-06', vehicleType:'bus', status:'available', lat:32.895230244, lng:13.171756572 },
  { id:'D7', zone:'D', spaceNumber:'D-07', vehicleType:'bus', status:'reserved',  lat:32.894971127, lng:13.171651594 },
  { id:'D8', zone:'D', spaceNumber:'D-08', vehicleType:'bus', status:'occupied',  lat:32.894929743, lng:13.171618154 },
  { id:'D9', zone:'D', spaceNumber:'D-09', vehicleType:'bus', status:'available', lat:32.894864000, lng:13.171606334 },
  { id:'D10',zone:'D', spaceNumber:'D-10', vehicleType:'bus', status:'available', lat:32.894808003, lng:13.171567758 },
  { id:'D11',zone:'D', spaceNumber:'D-11', vehicleType:'bus', status:'available', lat:32.894759236, lng:13.171542312 },
]

export function getZoneStats(zoneKey) {
  const spaces = ALL_SPACES.filter(s => s.zone === zoneKey)
  return {
    total: spaces.length,
    available: spaces.filter(s=>s.status==='available').length,
    reserved:  spaces.filter(s=>s.status==='reserved').length,
    occupied:  spaces.filter(s=>s.status==='occupied').length,
  }
}

export function getOverallStats() {
  return {
    total: ALL_SPACES.length,
    available: ALL_SPACES.filter(s=>s.status==='available').length,
    reserved:  ALL_SPACES.filter(s=>s.status==='reserved').length,
    occupied:  ALL_SPACES.filter(s=>s.status==='occupied').length,
  }
}

export function distanceInMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000
  const dLat = (lat2-lat1)*Math.PI/180
  const dLng = (lng2-lng1)*Math.PI/180
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
}