import pool from "./db.js";

export async function create({ idBebe, idMarco = null, urlFicheiro, legenda }) {
  const sql = `
    INSERT INTO fotografias (id_bebe, id_marco, url_ficheiro, legenda)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  const result = await pool.query(sql, [
    idBebe,
    idMarco,
    urlFicheiro,
    legenda
  ]);
  return result.rows[0];
}

export async function findAllByBebe(idBebe) {
  const sql = `
    SELECT id_foto, id_bebe, id_marco, url_ficheiro, legenda, data_upload
    FROM fotografias
    WHERE id_bebe = $1
    ORDER BY data_upload DESC, id_foto DESC
  `;
  const result = await pool.query(sql, [idBebe]);
  return result.rows;
}

export async function findById(id) {
  const sql = `
    SELECT id_foto, id_bebe, id_marco, url_ficheiro, legenda, data_upload
    FROM fotografias
    WHERE id_foto = $1
  `;
  const result = await pool.query(sql, [id]);
  return result.rows[0] ?? null;
}

export async function updateById(id, { idMarco = null, urlFicheiro, legenda }) {
  const sql = `
    UPDATE fotografias
    SET id_marco = $1, url_ficheiro = $2, legenda = $3
    WHERE id_foto = $4
    RETURNING *
  `;
  const result = await pool.query(sql, [idMarco, urlFicheiro, legenda, id]);
  return result.rows[0] ?? null;
}

export async function remove(id) {
  const sql = `
    DELETE FROM fotografias
    WHERE id_foto = $1
    RETURNING id_foto
  `;
  const result = await pool.query(sql, [id]);
  return result.rowCount === 1;
}