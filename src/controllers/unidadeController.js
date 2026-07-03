import Unidade from "../db/models/Unidade.js";
import Ferramenta from "../db/models/Ferramenta.js";

// Criar uma nova unidade
export const createUnidade = async (req, res) => {
  try {
    const { nome, endereco } = req.body;

    if (!nome) {
      return res.status(400).json({ error: "O campo 'nome' é obrigatório." });
    }

    const unidade = await Unidade.create({ nome, endereco });
    return res.status(201).json(unidade);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao criar unidade." });
  }
};

// Listar todas as unidades
export const getUnidades = async (req, res) => {
  try {
    const unidades = await Unidade.findAll({
      include: [{ model: Ferramenta }],
    });
    return res.status(200).json(unidades);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao buscar unidades." });
  }
};

// Atualizar uma unidade
export const updateUnidade = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, endereco } = req.body;

    const unidade = await Unidade.findByPk(id);

    if (!unidade) {
      return res.status(404).json({ error: "Unidade não encontrada." });
    }

    await unidade.update({ nome, endereco });
    return res.status(200).json(unidade);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao atualizar unidade." });
  }
};

// Deletar uma unidade
export const deleteUnidade = async (req, res) => {
  try {
    const { id } = req.params;

    const unidade = await Unidade.findByPk(id);

    if (!unidade) {
      return res.status(404).json({ error: "Unidade não encontrada." });
    }

    await unidade.destroy();
    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao deletar unidade." });
  }
};
