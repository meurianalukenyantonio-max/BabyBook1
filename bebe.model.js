import pool from "./db.js";

export async function create({
  idUtilizador,
  nome,
  dataNascimento,
  genero,
  pesoNascimento,
  alturaNascimento
}) {
  const sql = `
    INSERT INTO bebes (
      id_utilizador,
      nome,
      data_nascimento,
      genero,
      peso_nascimento,
      altura_nascimento
    )
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;
  const result = await pool.query(sql, [
    idUtilizador,
    nome,
    dataNascimento,
    genero,
    pesoNascimento,
    alturaNascimento
  ]);
  return result.rows[0];
}

export async function findAllByUtilizador(idUtilizador) {
  const sql = `
    SELECT id_bebe, id_utilizador, nome, data_nascimento, genero, peso_nascimento, altura_nascimento
    FROM bebes
    WHERE id_utilizador = $1
    ORDER BY nome ASC
  `;
  const result = await pool.query(sql, [idUtilizador]);
  return result.rows;
}

export async function findById(id) {
  const sql = `
    SELECT id_bebe, id_utilizador, nome, data_nascimento, genero, peso_nascimento, altura_nascimento
    FROM bebes
    WHERE id_bebe = $1
  `;
  const result = await pool.query(sql, [id]);
  return result.rows[0] ?? null;
}

export async function updateById(id, {
  nome,
  dataNascimento,
  genero,
  pesoNascimento,
  alturaNascimento
}) {
  const sql = `
    UPDATE bebes
    SET nome = $1,
        data_nascimento = $2,
        genero = $3,
        peso_nascimento = $4,
        altura_nascimento = $5
    WHERE id_bebe = $6
    RETURNING *
  `;
  const result = await pool.query(sql, [
    nome,
    dataNascimento,
    genero,
    pesoNascimento,
    alturaNascimento,
    id
  ]);
  return result.rows[0] ?? null;
}

export async function remove(id) {
  const sql = `
    DELETE FROM bebes
    WHERE id_bebe = $1
    RETURNING id_bebe
  `;
  const result = await pool.query(sql, [id]);
  return result.rowCount === 1;
}