import { ProductRepository } from "../repositories/products.repository.js";

export async function listProducts() {
    const repo = ProductRepository();
    return await repo.findAll();
}
