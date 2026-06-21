export const getToken      = () => localStorage.getItem('bp_token')

// درنالك حماية إضافية هنا باش لو الذاكرة فاضية ما يضربش الكود ويرجع بيانات افتراضية مؤقتة
export const getUser       = () => { 
  try { 
    const user = JSON.parse(localStorage.getItem('bp_user'))
    return user || { firstName: 'محمد', lastName: 'العربي', email: 'admin@urbanlogic.com', phone: '0912345678', role: 'driver' }
  } catch { 
    return { firstName: 'محمد', lastName: 'العربي', email: 'admin@urbanlogic.com', phone: '0912345678', role: 'driver' }
  } 
}

export const saveToken     = (token) => localStorage.setItem('bp_token', token)

// هذي الدالة الحقيقية اللي تفحص هل أنت مسجل دخول أو لا
export const isAuth        = () => !!localStorage.getItem('bp_token')

export const logout        = () => { 
  localStorage.removeItem('bp_token')
  localStorage.removeItem('bp_user') 
}