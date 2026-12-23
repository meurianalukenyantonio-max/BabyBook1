import pool from "./db.js";

export async function create({ idBebe, titulo, dataMarco, pesoKg = null, alturaCm = null, descricao }) {
  const sql = `
    INSERT INTO marcos (id_bebe, titulo, data_marco, peso_kg, altura_cm, descricao)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;
  const result = await pool.query(sql, [
    idBebe,
    titulo,
    dataMarco,
    pesoKg,
    alturaCm,
    descricao
  ]);
  return result.rows[0];
}

export async function findAllByBebe(idBebe) {
  const sql = `
    SELECT id_marco, id_bebe, titulo, data_marco, peso_kg, altura_cm, descricao
    FROM marcos
    WHERE id_bebe = $1
    ORDER BY data_marco DESC, id_marco DESC
  `;
  const result = await pool.query(sql, [idBebe]);
  return result.rows;
}

export async function findById(id) {
  const sql = `
    SELECT id_marco, id_bebe, titulo, data_marco, peso_kg, altura_cm, descricao
    FROM marcos
    WHERE id_marco = $1
  `;
  const result = await pool.query(sql, [id]);
  return result.rows[0] ?? null;
}

export async function updateById(id, { titulo, dataMarco, pesoKg = null, alturaCm = null, descricao }) {
  const sql = `
    UPDATE marcos
    SET titulo = $1, data_marco = $2, peso_kg = $3, altura_cm = $4, descricao = $5
    WHERE id_marco = $6
    RETURNING *
  `;
  const result = await pool.query(sql, [
    titulo,
    dataMarco,
    pesoKg,
    alturaCm,
    descricao,
    id
  ]);
  return result.rows[0] ?? null;
}

export async function remove(id) {
  const sql = `
    DELETE FROM marcos
    WHERE id_marco = $1
    RETURNING id_marco
  `;
  const result = await pool.query(sql, [id]);
  return result.rowCount === 1;
}