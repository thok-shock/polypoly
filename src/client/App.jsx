import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import "./App.css";
import socket from "./socket";
import { Col, Container, ListGroup, ListGroupItem, Row } from "react-bootstrap";
import Lobby from "./Landing";
import GameLobby from "./GameLobby";
import { SampleNames1, SampleNames2 } from "./SampleNames";

function App() {
  const [count, setCount] = useState(0);
  const [playerName, setPlayerName] = useState(generateName());
  const [lobbyId, setLobbyId] = useState('')
  const [inLobby, setInLobby] = useState(false)
  const [lobbies, setLobbies] = useState([])
  const [gameTitle, setGameTitle] = useState("")
  const [gameSize, setGameSize] = useState('')
  const [lobby, setLobby] = useState({})

  function generateName() {
    const word1 = SampleNames1[Math.floor(Math.random() * SampleNames1.length)]
    const word2 = SampleNames2[Math.floor(Math.random() * SampleNames2.length)]
    const numero = Math.floor(Math.random() * 100)
    return `${word1}${word2}${numero}`
  };

  useEffect(() => {
    socket.connect()
    socket.on("lobbyUpdate", lobby => {
      console.log("lobby data: ", lobby)
      setLobby(lobby)
    });

    //debug
    // socket.onAny((eventName, ...args) => {
    //   console.log(eventName); // 'hello'
    //   console.log(args); // [ 1, '2', { 3: '4', 5: ArrayBuffer (1) [ 6 ] } ]
    // });

    return () => {
      socket.off("lobbyUpdate");
      socket.offAny()
      socket.disconnect()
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
      //console.log(data)
      setLobbyId(data);
      setInLobby(true);
    });
  };

  const joinLobby = (id) => {
    socket.emit("joinLobby", { lobbyId: id, playerName }, data => {
      if (data.error) {
        alert(data.error);
      } else {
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
  function updateLobby(updates) {
    socket.emit("updateLobby", { lobbyId, updates }, (response) => {
      if (response.error) {
        alert(response.error);
      } else {
        console.log("Lobby updated!", response.lobby);
      }
    });
  }

  useEffect(() => {
    if (inLobby && lobbyId) {
      console.log('here')
      socket.emit("updateName", {lobbyId, playerName}, (response) => {
        if (response.error) {
          alert(response.error);
        } else {
          console.log("name updated", response.lobby)
        }
      })
    }
  }, [playerName])

  if (!inLobby) {
    return (
      <Lobby lobbies={lobbies} playerName={playerName} setPlayerName={setPlayerName} createLobby={createLobby} joinLobby={joinLobby} gameTitle={gameTitle} setGameTitle={setGameTitle} gameSize={gameSize} setGameSize={setGameSize} ></Lobby>
    );
  } else if (inLobby) {
    return (<GameLobby leaveLobby={leaveLobby} lobby={lobby} currentPlayerId={socket.id} gameTitle={gameTitle} setGameTitle={setGameTitle} updateLobby={updateLobby} setPlayerName={setPlayerName} playerName={playerName} />)
  } else {
    <p>shouldn't be here . . .</p>
  }
}

export default App;
