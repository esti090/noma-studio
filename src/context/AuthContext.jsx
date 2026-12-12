import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth, requireFirebase } from '../firebase/config.js'

export const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(auth))
  const [error, setError] = useState('')
  useEffect(() => {
    if (!auth) return
    return onAuthStateChanged(auth, current => { setUser(current); setLoading(false) }, () => {
      setError('No se pudo validar la sesión.')
      setLoading(false)
    })
  }, [])
  const register = (email, password) => { requireFirebase(); return createUserWithEmailAndPassword(auth, email, password) }
  const login = (email, password) => { requireFirebase(); return signInWithEmailAndPassword(auth, email, password) }
  const logout = () => { requireFirebase(); return signOut(auth) }
  return <AuthContext.Provider value={{ user, loading, error, register, login, logout }}>{children}</AuthContext.Provider>
}
