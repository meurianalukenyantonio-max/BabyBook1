import bcrypt from "bcrypt";
import * as utilizadorModel from "../models/utilizador.model.js";

export async function registar(request, response, next) {
  try {
    const { nome, email, palavraPasse } = request.body;

    if (!nome || !email || !palavraPasse) {
      return response
        .status(400)
        .json({ erro: "Nome, email e palavra-passe são obrigatórios" });
    }

    const existente = await utilizadorModel.findByEmail(email);
    if (existente) {
      return response
        .status(409)
        .json({ erro: "Já existe um utilizador com esse email" });
    }

    const hash = await bcrypt.hash(palavraPasse, 10);
    const criado = await utilizadorModel.create({
      nome,
      email,
      palavraPasse: hash
    });

    return response.status(201).json(criado);
  } catch (erro) {
    next(erro);
  }
}

export async function login(request, response, next) {
  try {
    const { email, palavraPasse } = request.body;

    if (!email || !palavraPasse) {
      return response
        .status(400)
        .json({ erro: "Email e palavra-passe são obrigatórios" });
    }

    const utilizador = await utilizadorModel.findByEmail(email);
    if (!utilizador) {
      return response.status(401).json({ erro: "Credenciais inválidas" });
    }

    const ok = await bcrypt.compare(palavraPasse, utilizador.palavra_passe);
    if (!ok) {
      return response.status(401).json({ erro: "Credenciais inválidas" });
    }

    return response.json({
      id_utilizador: utilizador.id_utilizador,
      nome: utilizador.nome,
      email: utilizador.email
    });
  } catch (erro) {
    next(erro);
  }
}