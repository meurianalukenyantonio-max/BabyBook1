import * as fotografiaModel from "../models/fotografia.model.js";

export async function listarPorBebe(request, response, next) {
  try {
    const idBebe = Number(request.params.idBebe);
    const fotografias = await fotografiaModel.findAllByBebe(idBebe);
    return response.json(fotografias);
  } catch (erro) {
    next(erro);
  }
}

export async function obterPorId(request, response, next) {
  try {
    const id = Number(request.params.id);
    const fotografia = await fotografiaModel.findById(id);

    if (!fotografia) {
      return response.status(404).json({ erro: "Fotografia não encontrada" });
    }

    return response.json(fotografia);
  } catch (erro) {
    next(erro);
  }
}

export async function criar(request, response, next) {
  try {
    const { idBebe, idMarco, urlFicheiro, legenda } = request.body;

    if (!idBebe || !urlFicheiro) {
      return response
        .status(400)
        .json({ erro: "idBebe e urlFicheiro são obrigatórios" });
    }

    const criada = await fotografiaModel.create({
      idBebe,
      idMarco: idMarco ?? null,
      urlFicheiro,
      legenda: legenda ?? null
    });

    return response.status(201).json(criada);
  } catch (erro) {
    next(erro);
  }
}

export async function atualizar(request, response, next) {
  try {
    const id = Number(request.params.id);
    const { idMarco, urlFicheiro, legenda } = request.body;

    const atualizada = await fotografiaModel.updateById(id, {
      idMarco: idMarco ?? null,
      urlFicheiro,
      legenda: legenda ?? null
    });

    if (!atualizada) {
      return response.status(404).json({ erro: "Fotografia não encontrada" });
    }

    return response.json(atualizada);
  } catch (erro) {
    next(erro);
  }
}

export async function remover(request, response, next) {
  try {
    const id = Number(request.params.id);
    const apagada = await fotografiaModel.remove(id);

    if (!apagada) {
      return response.status(404).json({ erro: "Fotografia não encontrada" });
    }

    return response.status(204).send();
  } catch (erro) {
    next(erro);
  }
}