import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { auth, db, requireFirebase } from '../firebase/config.js'

export async function createOrder(buyer, cart) {
  requireFirebase()
  const user = auth.currentUser
  if (!user || !cart.length) throw new Error('Inicia sesión y añade productos.')
  const items = cart.map(p => ({ id: p.id, name: p.name, price: p.price, quantity: p.quantity }))
  const total = items.reduce((sum, p) => sum + Math.round(p.price * 100) * p.quantity, 0) / 100
  const result = await addDoc(collection(db, 'orders'), { userId: user.uid, email: user.email, buyer, items, total, createdAt: serverTimestamp() })
  return result.id
}
