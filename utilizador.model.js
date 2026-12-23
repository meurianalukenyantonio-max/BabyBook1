import pool from "./db.js";

export async function create({ nome, email, palavraPasse }) {
  const sql = `
    INSERT INTO utilizadores (nome, email, palavra_passe)
    VALUES ($1, $2, $3)
    RETURNING id_utilizador, nome, email
  `;
  const result = await pool.query(sql, [nome, email, palavraPasse]);
  return result.rows[0];
}

export async function findById(id) {
  const sql = `
    SELECT id_utilizador, nome, email
    FROM utilizadores
    WHERE id_utilizador = $1
  `;
  const result = await pool.query(sql, [id]);
  return result.rows[0] ?? null;
}

export async function findByEmail(email) {
  const sql = `
    SELECT id_utilizador, nome, email, palavra_passe
    FROM utilizadores
    WHERE email = $1
  `;
  const result = await pool.query(sql, [email]);
  return result.rows[0] ?? null;
}

export async function updateById(id, { nome, email }) {
  const sql = `
    UPDATE utilizadores
    SET nome = $1, email = $2
    WHERE id_utilizador = $3
    RETURNING id_utilizador, nome, email
  `;
  const result = await pool.query(sql, [nome, email, id]);
  return result.rows[0] ?? null;
}

export async function remove(id) {
  const sql = `
    DELETE FROM utilizadores
    WHERE id_utilizador = $1
    RETURNING id_utilizador
  `;
  const result = await pool.query(sql, [id]);
  return result.rowCount === 1;
}