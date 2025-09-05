import { db } from "../db/sqlite.js";

export function ProductRepository() {
    return {
        async findAll() {
            const stmt = db.prepare(
                "SELECT id, name, price AS priceCents, stock FROM products ORDER BY id"
            );
            return stmt.all();
        },
    };
}
