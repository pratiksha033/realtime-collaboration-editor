const prisma = require("../config/prisma");
module.exports = (io) => {

    io.on("connection", (socket) => {
    
      console.log("Socket connected:", socket.id);
  
      socket.on("join-document", (documentId) => {
  
        socket.join(documentId);
  
        console.log(`User joined document ${documentId}`);
  
      });
  
      socket.on("send-changes",async ({ documentId, content }) => {
        try{
          socket.to(documentId).emit("receive-changes", content);

          await prisma.document.update({
            where: {id: documentId},
            data: {content}
          });
          await prisma.documentVersion.create({
            data: {
              documentId,
              content
            }
          });


        } catch(error){
          console.error("Autosave failed:", error);
        }
  
  
      });
  
      socket.on("disconnect", () => {
  
        console.log("Socket disconnected:", socket.id);
  
      });
  
    });
  
  };

  