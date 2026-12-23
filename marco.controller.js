import * as marcoModel from "../models/marco.model.js";

export async function listarPorBebe(request, response, next) {
  try {
    const idBebe = Number(request.params.idBebe);
    const marcos = await marcoModel.findAllByBebe(idBebe);
    return response.json(marcos);
  } catch (erro) {
    next(erro);
  }
}

export async function obterPorId(request, response, next) {
  try {
    const id = Number(request.params.id);
    const marco = await marcoModel.findById(id);

    if (!marco) {
      return response.status(404).json({ erro: "Marco não encontrado" });
    }

    return response.json(marco);
  } catch (erro) {
    next(erro);
  }
}

export async function criar(request, response, next) {
  try {
    const { idBebe, titulo, dataMarco, pesoKg, alturaCm, descricao } = request.body;

    if (!idBebe || !titulo || !dataMarco) {
      return response
        .status(400)
        .json({ erro: "idBebe, titulo e dataMarco são obrigatórios" });
    }

    const criado = await marcoModel.create({
      idBebe: Number(idBebe),
      titulo,
      dataMarco,
      pesoKg: pesoKg ?? null,
      alturaCm: alturaCm ?? null,
      descricao: descricao ?? null
    });

    return response.status(201).json(criado);
  } catch (erro) {
    next(erro);
  }
}

export async function atualizar(request, response, next) {
  try {
    const id = Number(request.params.id);
    const { titulo, dataMarco, pesoKg, alturaCm, descricao } = request.body;

    const atualizado = await marcoModel.updateById(id, {
      titulo,
      dataMarco,
      pesoKg: pesoKg ?? null,
      alturaCm: alturaCm ?? null,
      descricao: descricao ?? null
    });

    if (!atualizado) {
      return response.status(404).json({ erro: "Marco não encontrado" });
    }

    return response.json(atualizado);
  } catch (erro) {
    next(erro);
  }
}

export async function remover(request, response, next) {
  try {
    const id = Number(request.params.id);
    const removido = await marcoModel.remove(id);

    if (!removido) {
      return response.status(404).json({ erro: "Marco não encontrado" });
    }

    return response.status(204).send();
  } catch (erro) {
    next(erro);
  }
}