const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middlewares/auth.middleware");
const versionController = require("../../controllers/document/version.controller");

router.get("/:documentId/versions", authMiddleware, versionController.getVersions);

router.post("/versions/:versionId/restore", authMiddleware, versionController.restoreVersion);

module.exports = router;