const pool = require("../models/Template");

// Controller para obter todos os templates
exports.getAllTemplates = async (req, res) => {
  try {
    const templates = await Template.getAll();
    res.json(templates);
    res.status(200);
  } catch (error) {
    res.status(500).json({ error: error.message });
    res.json({ message: "Erro ao obter todos os Template" });
  }
};

// Controller para obter um template pelo id
exports.getTemplateById = async (req, res) => {
  try {
    const template = await Template.getById(req.params.id);
    if (!template) {
      res.status(404).json({ error: "Template não encontrado" });
    }

    res.json(template);
  } catch (error) {
    res.status(500).json({ error: error.message });
    res.json({ message: "Erro ao obter Template por Id" });
  }
};

// Controller para criar um novo template
exports.createTemplate = async (req, res) => {
  try {
    const template = await Template.create(req.body);
    res.status(201);
  } catch (error) {
    res.status(500).json({ error: error.message });
    res.json({ message: "Erro ao criar Template" });
  }
};

// Controller para atualizar um template
exports.updateTemplate = async (req, res) => {
  try {
    const template = await Template.update(req.params.id, req.body);
    if (!template) {
      return res.status(404).json({ error: "Template não encontrado" });
    }

    res.json(template);
  } catch (error) {
    res.status(500).json({ error: error.message });
    res.json({ message: "Erro ao atualizar Template" });
  }
};

// Controller para deletar um template
exports.deleteTemplate = async (req, res) => {
  try {
    const template = await Template.delete(req.params.id);
    if (!template) {
      return res.status(404).json({ error: "Template não encontrado" });
    }

    res.json({ message: "Template deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ error: error.message });
    res.json({ message: "Erro ao deletar Template" });
  }
};

// Controller para obter o codigo de um template
exports.getTemplateCode = async (req, res) => {
  try {
    const template = await Template.getById();
    if (!template) {
      return res.status(404).json({ error: "Template não encontrado" });
    }

    const { type } = req.params;
    let code = "";

    switch (type) {
      case "html":
        code: template.html_template;
        break;
      case "css":
        code: template.css_template;
        break;
      case "js":
        code: template.js_template;
        break;
      default:
        return res.status(404).json({ error: "Template nao encontrado" });
    }

    res.json({ code });
  } catch (error) {
    res.status(500).json({ error: error.message });
    res.json({ message: "Erro ao obter o Codigo do Template" });
  }
};
