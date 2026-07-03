import Ferramenta from "../db/models/Ferramenta.js";
import Unidade from "../db/models/Unidade.js";

// Criar uma nova ferramenta
export const createFerramenta = async (req, res) => {
  try {
    const { nome, quantidade, UnidadeId } = req.body;

    if (!nome || quantidade === undefined || !UnidadeId) {
      return res.status(400).json({
        error: "Os campos 'nome', 'quantidade' e 'UnidadeId' são obrigatórios.",
      });
    }

    const unidade = await Unidade.findByPk(UnidadeId);
    if (!unidade) {
      return res.status(404).json({ error: "Unidade informada não existe." });
    }

    const ferramenta = await Ferramenta.create({
      nome,
      quantidade,
      UnidadeId,
    });

    return res.status(201).json(ferramenta);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao criar ferramenta." });
  }
};

// Listar todas as ferramentas
export const getFerramentas = async (req, res) => {
  try {
    const ferramentas = await Ferramenta.findAll({
      include: [{ model: Unidade }],
    });
    return res.status(200).json(ferramentas);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao buscar ferramentas." });
  }
};

// Atualizar uma ferramenta
export const updateFerramenta = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, quantidade, UnidadeId } = req.body;

    const ferramenta = await Ferramenta.findByPk(id);

    if (!ferramenta) {
      return res.status(404).json({ error: "Ferramenta não encontrada." });
    }

    if (UnidadeId) {
      const unidade = await Unidade.findByPk(UnidadeId);
      if (!unidade) {
        return res.status(404).json({ error: "Unidade informada não existe." });
      }
    }

    await ferramenta.update({
      nome,
      quantidade,
      UnidadeId,
      ultimaMovimentaçao: new Date(),
    });

    return res.status(200).json(ferramenta);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao atualizar ferramenta." });
  }
};

// Deletar uma ferramenta
export const deleteFerramenta = async (req, res) => {
  try {
    const { id } = req.params;

    const ferramenta = await Ferramenta.findByPk(id);

    if (!ferramenta) {
      return res.status(404).json({ error: "Ferramenta não encontrada." });
    }

    await ferramenta.destroy();
    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Erro ao deletar ferramenta." });
  }
};
