import { collection, getDocs, query, where, doc, getDoc } from 'firebase/firestore'
import { db, requireFirebase } from '../firebase/config.js'

export async function getProducts(category) {
  requireFirebase()
  const ref = collection(db, 'products')
  const snapshot = await getDocs(category ? query(ref, where('category', '==', category)) : ref)
  return snapshot.docs.map(d => ({ ...d.data(), id: d.id }))
}

export async function getProductById(id) {
  requireFirebase()
  const snapshot = await getDoc(doc(db, 'products', id))
  return snapshot.exists() ? { ...snapshot.data(), id: snapshot.id } : null
}
