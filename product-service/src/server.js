import "dotenv/config";
import app from "./app.js";
import { runSqlFile } from "./db/sqlite.js";


const NODE_ENV = process.env.NODE_ENV || "development";
const PORT = process.env.PORT || 3000;

runSqlFile("sql/001_init.sql")

app.listen(PORT, () => {
    console.log(`HTTP up on http://localhost:${PORT} (env=${NODE_ENV})`);
});
