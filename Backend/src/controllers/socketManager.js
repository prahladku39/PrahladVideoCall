import { Server } from "socket.io";

let connections = {};
let messages = {};
let timeOnline = {};

const connectToSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods:["GET","POST"],
      allowedHeaders:["*"],
      credentials:true
    },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // ================= JOIN CALL =================
    socket.on("join-call", (path) => {
      // room create karo agar exist nahi karta
      if (connections[path] === undefined) {
        connections[path] = [];
      }

      // user add karo room me
      connections[path].push(socket.id);

      // user online time save karo
      timeOnline[socket.id] = new Date();

      console.log("Connections:", connections);

      // old messages bhejo
      if (messages[path] !== undefined) {
        for (let i = 0; i < messages[path].length; i++) {
          io.to(socket.id).emit(
            "chat-message",
            messages[path][i].data,
            messages[path][i].sender,
            messages[path][i]["socket-id-sender"]
          );
        }
      }

      // room ke sab users ko notify karo
      connections[path].forEach((id) => {
        io.to(id).emit("user-joined", socket.id, connections[path]);
      });
    });

    // ================= SIGNAL =================
    socket.on("signal", (toId, message) => {
      io.to(toId).emit("signal", socket.id, message);
    });

    // ================= CHAT MESSAGE =================
    socket.on("chat-message", (data, sender) => {
      // find room of current socket
      const [matchingRoom, found] = Object.entries(connections).reduce(
        ([room, isFound], [roomKey, roomValue]) => {
          if (!isFound && roomValue.includes(socket.id)) {
            return [roomKey, true];
          }

          return [room, isFound];
        },
        ["", false]
      );

      // agar room mila
      if (found === true) {
        // message array create karo
        if (messages[matchingRoom] === undefined) {
          messages[matchingRoom] = [];
        }

        // message save karo
        messages[matchingRoom].push({
          sender: sender,
          data: data,
          "socket-id-sender": socket.id,
        });

        console.log(
          "Message:",
          matchingRoom,
          sender,
          data
        );

        // room ke sab users ko message bhejo
        connections[matchingRoom].forEach((elem) => {
          io.to(elem).emit(
            "chat-message",
            data,
            sender,
            socket.id
          );
        });
      }
    });

    // ================= DISCONNECT =================
    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);

      // online duration
      let diffTime = Math.abs(
        new Date() - timeOnline[socket.id]
      );

      // har room check karo
      for (const [key, value] of Object.entries(connections)) {
        if (value.includes(socket.id)) {
          // baki users ko notify karo
          value.forEach((elem) => {
            io.to(elem).emit("user-left", socket.id);
          });

          // remove socket
          connections[key] = value.filter(
            (id) => id !== socket.id
          );

          // room empty ho gaya toh delete
          if (connections[key].length === 0) {
            delete connections[key];
          }
        }
      }

      delete timeOnline[socket.id];

      console.log("User online for:", diffTime, "ms");
    });
  });

  return io;
};

export default connectToSocket;