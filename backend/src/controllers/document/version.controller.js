const versionService = require("../../services/document/version.service");

const getVersions = async (req, res) => {

  const versions = await versionService.getVersions(req.params.documentId);

  res.json(versions);

};

const restoreVersion = async (req, res) => {

  const version = await versionService.restoreVersion(req.params.versionId);

  res.json({
    message: "Version restored",
    version
  });

};

module.exports = {
  getVersions,
  restoreVersion
};