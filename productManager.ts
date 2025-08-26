import { Product } from './product'

export class ProductManager {
  private products: Product[] = []

  createProduct(product: Product): void {
    this.products.push(product)
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id)
  }

  updateProduct(id: number, updatedProduct: Partial<Product>): boolean {
    const index = this.products.findIndex(p => p.id === id)
    if (index === -1) return false
    this.products[index] = { ...this.products[index], ...updatedProduct }
    return true
  }

  deleteProduct(id: number): boolean {
    const index = this.products.findIndex(p => p.id === id)
    if (index === -1) return false
    this.products.splice(index, 1)
    return true
  }

  getAllProducts(): Product[] {
    return this.products
  }
}