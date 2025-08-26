import { ProductManager } from './productManager'

const manager = new ProductManager()

manager.createProduct({ id: 1, name: 'Laptop', price: 1000, category: 'Electronics' })
manager.createProduct({ id: 2, name: 'Phone', price: 500, category: 'Electronics', description: 'Smartphone' })

console.log(manager.getAllProducts())

manager.updateProduct(2, { price: 600 })

console.log(manager.getProductById(2))

manager.deleteProduct(1)

console.log(manager.getAllProducts())