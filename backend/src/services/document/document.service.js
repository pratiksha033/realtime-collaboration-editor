const prisma = require("../../config/prisma");

const createDocument = async (userId, data) =>{
    const document = await prisma.document.create({
        data: {
            title: data.title,
            content: data.content || {},
            ownerId : userId,
        },
    });

    await prisma.documentMember.create({
        data: {
            userId : userId,
            documentId: document.id,
            role: "owner"
        }
    });
    return document;

};

const getDocument = async (userId) => {
    const document = await prisma.document.findMany({
        where : {
            ownerId : userId,
        },

    });

    return document;
};

const getDocumentById = async(id) => {
    const document = await prisma.document.findUnique({
        where: {id},

    });

    if(!document){
        throw new Error("document not found");

    }
    return document;
};

const deleteDocument = async (id) => {
    return prisma.document.delete({
        where: {id},
    });
};

module.exports ={
    createDocument,
    getDocument,
    getDocumentById,
    deleteDocument,
}