const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middlewares/auth.middleware");
const documentController = require("../../controllers/document/document.controller");
router.use(authMiddleware);

router.post("/", documentController.createDocument);

router.get("/", documentController.getDocuments);

router.get("/:id", documentController.getDocumentById);

router.delete("/:id", documentController.deleteDocument);

module.exports = router;