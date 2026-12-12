import { products } from '../mock/products.js'

export function getProductById(productId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find(p => p.id === productId)
      if (product) resolve({ ...product })
      else reject(new Error('Producto no encontrado'))
    }, 500)
  })
}
