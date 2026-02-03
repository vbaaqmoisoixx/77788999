const express = require ('express');
const router = express.Router();
const TemplateController = require('../controllers/TemplateController');

// Rotas
router.get('/', TemplateController.getAllTemplates);
router.get('/:id', TemplateController.getTemplateById);
router.post('/', TemplateController.createTemplate);
router.put('/:id', TemplateController.updateTemplate);
router.delete('/:id', TemplateController.deleteTemplate);

// Rotas de codigo
router.get('/:id/code/type', TemplateController.getTemplateCode);

module.exports = router;