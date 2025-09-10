import express from "express";
import ViteExpress from "vite-express";
import { Server } from 'socket.io';
import * as http from 'http'; //ES 6


const app = express();
const server = http.createServer(app)
const io = new Server(server, {cors: {origin: "*"}})
// test

let lobbies = {} //will store lobby information. later will move to db

//// HELPING FUNCTIONS ////

function generateLobbyId() {
  //should in the future check to make sure lobby id not in use, though this should be pretty random
  return Math.floor(Math.random() * (2000000 - 1) + 1)
}

/**
 * When called, will send an update containing all active lobbies
 */
function broadcastLobbyList() {
  const lobbyList = Object.entries(lobbies).map(([id, lobby]) => ({
    id,
    host: lobby.host,
    playerCount: Object.keys(lobby.players).length,
    createdAt: lobby.createdAt,
    gameTitle: lobby.gameTitle,
    gameSize: lobby.gameSize
  }));
  io.emit("lobbyListUpdate", lobbyList);
}

///////////////////

io.on('connection', socket => {
  console.log('Player connected', socket.id);

  //create lobby
  socket.on("createLobby", (playerName, gameTitle, gameSize, callback) => {
    const lobbyId = generateLobbyId()
    lobbies[lobbyId] = {
      host: socket.id,
      players: {},
      createdAt: Date.now(),
      gameTitle: gameTitle,
      gameSize: gameSize
    }
    lobbies[lobbyId].players[socket.id] = playerName
    socket.join(lobbyId)
    console.log(`Lobby ${lobbyId} created by ${playerName} `)
    callback({lobbyId, players: lobbies[lobbyId].players})
    io.to(lobbyId).emit("lobbyUpdate", lobbies[lobbyId]);
    broadcastLobbyList()
  })

  socket.on("joinLobby", ({ lobbyId, playerName }, callback) => {
    if (!lobbies[lobbyId]) {
      callback({ error: "Lobby not found" });
      return;
    }

    lobbies[lobbyId].players[socket.id] = playerName;
    socket.join(lobbyId);
    console.log(`${playerName} joined lobby ${lobbyId}`);
    callback({ lobbyId, lobby: lobbies[lobbyId]});
    io.to(lobbyId).emit("lobbyUpdate", lobbies[lobbyId]);
    broadcastLobbyList()
  });

  socket.on("leaveLobby", ({lobbyId}, callback) => {
    if (!lobbies[lobbyId]) {
      callback({ error: "Lobby not found" });
      return;
    }
    let lobby = lobbies[lobbyId];
    delete lobby.players[socket.id]
    if (lobby.host === socket.id) {
      const playerIds = Object.keys(lobby.players);
      if (playerIds.length === 0) {
        delete lobbies[lobbyId];
        console.log(`Lobby ${lobbyId} closed.`);
      } else {
        lobby.host = playerIds[0];
      }
    }
    callback({success: true});
    io.to(lobbyId).emit("lobbyUpdate", lobbies[lobbyId]);
    broadcastLobbyList()
  })

  socket.on("disconnect", () => {
    console.log("Player disconnected:", socket.id);

    // Remove from any lobby
    for (const [lobbyId, lobby] of Object.entries(lobbies)) {
      if (lobby.players[socket.id]) {
        delete lobby.players[socket.id];
        io.to(lobbyId).emit("lobbyUpdate", lobby);

        // If host leaves, pick a new host or delete lobby
        if (lobby.host === socket.id) {
          const playerIds = Object.keys(lobby.players);
          if (playerIds.length === 0) {
            delete lobbies[lobbyId];
            console.log(`Lobby ${lobbyId} closed.`);
          } else {
            lobby.host = playerIds[0];
          }
        }
      }
    }
    broadcastLobbyList()
  });

})

app.get("/lobbies", (req, res) => {
  const lobbyList = Object.entries(lobbies).map(([id, lobby]) => ({
    id,
    host: lobby.host,
    playerCount: Object.keys(lobby.players).length,
    createdAt: lobby.createdAt,
    gameTitle: lobby.gameTitle,
    gameSize: lobby.gameSize
  }));
  res.json(lobbyList);
});


ViteExpress.bind(app, server)

server.listen(3000, () =>
  console.log("Server is listening on port 3000..."),
);
