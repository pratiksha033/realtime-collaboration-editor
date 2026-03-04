const documentService = require("../../services/document/document.service");

const createDocument = async (req, res) => {
  try {
    const document = await documentService.createDocument(
      req.user.userId,
      req.body
    );

    res.status(201).json(document);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getDocuments = async (req, res) => {
  try {
    const documents = await documentService.getDocuments(req.user.userId);
    res.json(documents);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getDocumentById = async (req, res) => {
  try {
    const document = await documentService.getDocumentById(req.params.id);
    res.json(document);
  } catch (error) {
    res.status(404).json({ error: error.message });
  }
};

const deleteDocument = async (req, res) => {
  try {
    await documentService.deleteDocument(req.params.id);

    res.json({
      message: "Document deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  createDocument,
  getDocuments,
  getDocumentById,
  deleteDocument,
};