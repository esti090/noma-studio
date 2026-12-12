import { createContext, useContext, useState } from 'react'

export const CartContext = createContext(null)
export const useCart = () => useContext(CartContext)

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])
  function addItem(item, quantity) {
    if (!Number.isInteger(quantity) || quantity <= 0) return
    setCart(prev => {
      const existing = prev.find(p => p.id === item.id)
      const next = Math.min(item.stock, (existing?.quantity ?? 0) + quantity)
      if (next <= 0) return prev
      return existing
        ? prev.map(p => p.id === item.id ? { ...p, quantity: next } : p)
        : [...prev, { ...item, quantity: next }]
    })
  }
  const removeItem = id => setCart(prev => prev.filter(p => p.id !== id))
  const clear = () => setCart([])
  const isInCart = id => cart.some(p => p.id === id)
  const totalItems = cart.reduce((sum, p) => sum + p.quantity, 0)
  const totalPrice = cart.reduce((sum, p) => sum + Math.round(p.price * 100) * p.quantity, 0) / 100
  return <CartContext.Provider value={{ cart, addItem, removeItem, clear, isInCart, totalItems, totalPrice }}>{children}</CartContext.Provider>
}
