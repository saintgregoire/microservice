import { listProducts } from "../services/products.service.js";

export async function list(_req, res, next) {
    try {
        const products = await listProducts();
        res.json(products);
    } catch (e) {
        next(e);
    }
}
