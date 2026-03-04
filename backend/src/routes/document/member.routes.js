const express = require("express");
const router = express.Router();

const authMiddleware = require("../../middlewares/auth.middleware");
const memberController = require("../../controllers/document/member.controller");
const { getMembers } = require("../../services/document/member.service");
router.use(authMiddleware);
router.post("/:documentId/members",memberController.addMember);

router.get("/:documentId/members", memberController.getMembers);

module.exports = router;