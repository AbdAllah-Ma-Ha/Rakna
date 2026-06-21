import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { isAuth } from './utils/auth' // ✅ الاستيراد الصحيح

import LoginPage         from './pages/auth/LoginPage'
import RegisterPage      from './pages/auth/RegisterPage'
import WelcomePage       from './pages/auth/WelcomePage'
import MapPage           from './pages/driver/MapPage'
import ProfilePage       from './pages/driver/ProfilePage'
import BookingPage       from './pages/driver/BookingPage'
import TicketPage        from './pages/driver/TicketPage'
import MyBookingsPage    from './pages/driver/MyBookingsPage'
import WalletPage        from './pages/driver/WalletPage'
import AccessibilityPage from './pages/driver/AccessibilityPage'
import ReportsPage       from './pages/driver/ReportsPage'
import ParkingDetailPage from './pages/driver/ParkingDetailPage'


import './index.css'

// ❌ حولنا سطر const isAuth = true بالكامل من هنا

function AuthRoute({ children }) {
  if (isAuth()) return <Navigate to="/map" replace />
  return children
}

function PrivateRoute({ children }) {
  if (!isAuth()) return <Navigate to="/login" replace />
  return children
}

const Soon = ({ name }) => (
  <div style={{ minHeight:'100vh', background:'#0D0D14', display:'flex', alignItems:'center', justifyContent:'center', color:'white', fontSize:20 }}>
    {name} — قريباً
  </div>
)

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        
        <Route path="/login"    element={<AuthRoute><LoginPage /></AuthRoute>} />
        <Route path="/register" element={<AuthRoute><RegisterPage /></AuthRoute>} />

        <Route path="/map"           element={<PrivateRoute><MapPage /></PrivateRoute>} />
        <Route path="/profile"       element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
        <Route path="/bookings"      element={<PrivateRoute><MyBookingsPage /></PrivateRoute>} />
        <Route path="/wallet"        element={<PrivateRoute><WalletPage /></PrivateRoute>} />
        <Route path="/reports"       element={<PrivateRoute><ReportsPage /></PrivateRoute>} />
        <Route path="/accessibility" element={<PrivateRoute><AccessibilityPage /></PrivateRoute>} />
        <Route path="/reserve/:spaceId" element={<PrivateRoute><BookingPage /></PrivateRoute>} />
        <Route path="/ticket/:id"    element={<PrivateRoute><TicketPage /></PrivateRoute>} />
        <Route path="/parking-detail" element={
  <PrivateRoute><ParkingDetailPage /></PrivateRoute>
} />
        <Route path="/operator"      element={<PrivateRoute><Soon name="لوحة المشغّل" /></PrivateRoute>} />
        <Route path="/admin"         element={<PrivateRoute><Soon name="لوحة الإدارة" /></PrivateRoute>} />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}