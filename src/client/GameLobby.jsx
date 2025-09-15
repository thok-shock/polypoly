import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, ListGroup, ListGroupItem, Row } from "react-bootstrap";

export default function GameLobby(props) {

    const players = Object.entries(props.lobby?.players ?? {}); // get player names
    const gameSize = parseInt(props.lobby?.gameSize, 10) || 0;

    const slots = [
        ...players,
        ...Array.from({ length: Math.max(gameSize - players.length, 0) }, (_, i) => [null, null]),
    ];


    // useEffect(() => {
    //     const thesePlayers = props.lobby?.players ?? {}; // fallback to empty object
    //     setPlayers(thesePlayers)
    // }, [props.lobby])

    return props.lobby ? <Container>
        <Row>
            <Col><h1 className='text-uppercase mt-3'>Squares</h1><p>An online territory control and acquisition game.</p></Col>
        </Row>
        <hr />
        <Row>
            <Col><h2>{props.lobby?.gameTitle}</h2></Col>
        </Row>
        <Row>
            <Col>
            <Card>
                <Card.Body>
                <h3>Game Setup</h3>
                {props.currentPlayerId === props.lobby.host ? <Form>
                    <Form.Group>
                        <Form.Label>Lobby Name</Form.Label>
                        <Form.Control value={props.gameTitle} onChange={(e) => props.setGameTitle(e.target.value)}></Form.Control>
                    </Form.Group>
                </Form> : <div></div>}
                </Card.Body>
            </Card>
                
            </Col>
            <Col>
            <Card>
                <Card.Body>
                <h3>Players</h3>
                <ListGroup>
                    {slots.map(([id, name], idx) => {
                        if (!id) {
                            return <ListGroupItem key={idx}>
                                <div className='loading-ellipsis'>Awaiting player</div>
                            </ListGroupItem>
                        }

                        let label = name;   
                        if (id === props.lobby.host) {
                            label += " (Host)";
                        }
                        if (id === props.currentPlayerId) {
                            label += " (You)";
                        }
                        return <ListGroupItem key={idx}>
                            {label}
                        </ListGroupItem>


                    })}
                </ListGroup>
                </Card.Body>
            </Card>
                
                <br />
                <Button onClick={props.leaveLobby}>Leave Lobby</Button>
            </Col>
        </Row>
    </Container> : <>loading</>
}