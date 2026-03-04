const prisma = require("../../config/prisma");

const getVersions = async (documentId) => {

  return prisma.documentVersion.findMany({
    where: { documentId },
    orderBy: { createdAt: "desc" }
  });

};

const restoreVersion = async (versionId) => {

  const version = await prisma.documentVersion.findUnique({
    where: { id: versionId }
  });

  if (!version) throw new Error("Version not found");

  await prisma.document.update({
    where: { id: version.documentId },
    data: { content: version.content }
  });

  return version;

};

module.exports = {
  getVersions,
  restoreVersion
};