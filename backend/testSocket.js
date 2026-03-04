const { io } = require("socket.io-client");

const socket = io("http://localhost:5000");

const documentId = "67a6fcd5-80d4-4cf4-8f88-b708c1aafafd";

socket.on("connect", () => {

  console.log("Connected:", socket.id);

  socket.emit("join-document", documentId);

  setTimeout(() => {

    socket.emit("send-changes", {
      documentId,
      content: {
        text: "Hello this is autosave test"
      }
    });

    console.log("Changes sent");

  }, 2000);

});

socket.on("receive-changes", (data) => {
  console.log("Received changes:", data);
});