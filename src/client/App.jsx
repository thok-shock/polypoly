import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";
import { io } from "socket.io-client";
import { Col, Container, ListGroup, ListGroupItem, Row } from "react-bootstrap";
import Lobby from "./Landing";
import GameLobby from "./GameLobby";

const socket = io('http://localhost:3000')

function App() {
  const [count, setCount] = useState(0);
  const [playerName, setPlayerName] = useState("");
  const [lobbyId, setLobbyId] = useState('')
  const [players, setPlayers] = useState({})
  const [inLobby, setInLobby] = useState(false)
  const [lobbies, setLobbies] = useState([])
  const [gameTitle, setGameTitle] = useState("")
  const [gameSize, setGameSize] = useState('')
  const [lobby, setLobby] = useState({})

  useEffect(() => {
    socket.on("lobbyUpdate", lobby => {
      setPlayers(lobby.players);
      setLobby(lobby)
    });

    return () => {
      socket.off("lobbyUpdate");
    };
  }, []);

  useEffect(() => {
    // Initial fetch
    fetch("http://localhost:3000/lobbies")
      .then(res => res.json())
      .then(setLobbies);

    // Live updates
    socket.on("lobbyListUpdate", updatedList => {
      setLobbies(updatedList);
    });

    return () => {
      socket.off("lobbyListUpdate");
    };
  }, []);


  const createLobby = () => {
    socket.emit("createLobby", playerName, gameTitle, gameSize, data => {
      console.log(data)
      setLobbyId(data.lobbyId);
      setPlayers(data.players);
      setInLobby(true);
    });
  };

  const joinLobby = (id) => {
    socket.emit("joinLobby", { lobbyId: id, playerName }, data => {
      if (data.error) {
        alert(data.error);
      } else {
        setPlayers(data.lobby.players);
        setLobby(data.lobby)
        setLobbyId(id)
        setInLobby(true);
      }
    });
  };

  const leaveLobby = () => {
    socket.emit('leaveLobby', { lobbyId }, data => {
      if (data.error) {
        alert(data.error);
      } else {
        if (data.success) {
          setLobbyId()
          setInLobby(false)
        }
      }
    })
  }

  if (!inLobby) {
    return (
      <Lobby lobbies={lobbies} playerName={playerName} setPlayerName={setPlayerName} createLobby={createLobby} joinLobby={joinLobby} gameTitle={gameTitle} setGameTitle={setGameTitle} gameSize={gameSize} setGameSize={setGameSize} ></Lobby>
    );
  } else if (inLobby) {
    return (<GameLobby leaveLobby={leaveLobby} lobby={lobby} />)
  } else {
    <p>shouldn't be here . . .</p>
  }
}

export default App;
