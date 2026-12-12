import { products } from './products.js'

export function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.map(product => ({ ...product }))), 2000)
  })
}
