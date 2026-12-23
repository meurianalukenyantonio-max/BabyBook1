import pg from "pg";
import { dbConfig } from "../config/db.config.js";

const { Pool } = pg;
const pool = new Pool(dbConfig);

export default pool;