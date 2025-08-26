"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductManager = void 0;
class ProductManager {
    constructor() {
        this.products = [];
    }
    createProduct(product) {
        this.products.push(product);
    }
    getProductById(id) {
        return this.products.find(p => p.id === id);
    }
    updateProduct(id, updatedProduct) {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1)
            return false;
        this.products[index] = Object.assign(Object.assign({}, this.products[index]), updatedProduct);
        return true;
    }
    deleteProduct(id) {
        const index = this.products.findIndex(p => p.id === id);
        if (index === -1)
            return false;
        this.products.splice(index, 1);
        return true;
    }
    getAllProducts() {
        return this.products;
    }
}
exports.ProductManager = ProductManager;
