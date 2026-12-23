import * as bebeModel from "../models/bebe.model.js";

export async function listarPorUtilizador(request, response, next) {
  try {
    const idUtilizador = Number(request.params.idUtilizador);
    const bebes = await bebeModel.findAllByUtilizador(idUtilizador);
    return response.json(bebes);
  } catch (erro) {
    next(erro);
  }
}

export async function obterPorId(request, response, next) {
  try {
    const id = Number(request.params.id);
    const bebe = await bebeModel.findById(id);

    if (!bebe) {
      return response.status(404).json({ erro: "Bebé não encontrado" });
    }

    return response.json(bebe);
  } catch (erro) {
    next(erro);
  }
}

export async function criar(request, response, next) {
  try {
    const {
      idUtilizador,
      nome,
      dataNascimento,
      genero,
      pesoNascimento,
      alturaNascimento
    } = request.body;

    if (!idUtilizador || !nome || !dataNascimento) {
      return response
        .status(400)
        .json({ erro: "idUtilizador, nome e dataNascimento são obrigatórios" });
    }

    const criado = await bebeModel.create({
      idUtilizador,
      nome,
      dataNascimento,
      genero: genero ?? null,
      pesoNascimento: pesoNascimento ?? null,
      alturaNascimento: alturaNascimento ?? null
    });

    return response.status(201).json(criado);
  } catch (erro) {
    next(erro);
  }
}

export async function atualizar(request, response, next) {
  try {
    const id = Number(request.params.id);
    const {
      nome,
      dataNascimento,
      genero,
      pesoNascimento,
      alturaNascimento
    } = request.body;

    const atualizado = await bebeModel.updateById(id, {
      nome,
      dataNascimento,
      genero: genero ?? null,
      pesoNascimento: pesoNascimento ?? null,
      alturaNascimento: alturaNascimento ?? null
    });

    if (!atualizado) {
      return response.status(404).json({ erro: "Bebé não encontrado" });
    }

    return response.json(atualizado);
  } catch (erro) {
    next(erro);
  }
}

export async function remover(request, response, next) {
  try {
    const id = Number(request.params.id);
    const apagado = await bebeModel.remove(id);

    if (!apagado) {
      return response.status(404).json({ erro: "Bebé não encontrado" });
    }

    return response.status(204).send();
  } catch (erro) {
    next(erro);
  }
}