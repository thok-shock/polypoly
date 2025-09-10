import { Col, Container, FormGroup, ListGroup, ListGroupItem, Row, Form, Button } from "react-bootstrap"
import CreateLobbyModal from "./CreateLobbyModal"
import { useState } from "react"

export default function Landing(props) {

    const [showModal, setShowModal] = useState(false)

    return <Container>
        <Row>
            <Col><h1 className='text-uppercase mt-3'>Squares</h1><p>An online territory control and acquisition game.</p></Col>
        </Row>
        <hr />
        <Row>
            <Col>
                <h3>Player Information</h3>
                <p>Before you can play, please enter a name. In the future, you will be able to login to save your scores and play history</p>
                <Form className='my-3'>
                    <Form.Group controlId='playerName'>
                        <Form.Label>Player Name</Form.Label>
                        <Form.Control type='text' value={props.playerName} onChange={e => props.setPlayerName(e.target.value)}></Form.Control>
                    </Form.Group>
                </Form>
            </Col>
            <Col></Col>
            <hr />
        </Row>
        <Row>
            <Col>
                <h3>How To Play</h3>
                <p>Squares is a fast-paced territory control and acquisiton game. The goal is to defeat your enemies.</p>
                <ul>
                    <li>Claim territory</li>
                    <li>Acquire Resources</li>
                    <li>Use these resources to destroy</li>
                </ul>
                <p>Seems simple enough.</p>
            </Col>
            <Col>
                <h3>Lobbies</h3>
                <p>Search coming soon</p>
                <Button className='mb-3' onClick={() => setShowModal(true)} disabled={!props.playerName}>Create New Game</Button>
                <ListGroup>
                    {props.lobbies && props.lobbies.map(lobby => {
                        return <ListGroupItem key={lobby.id} action={lobby.playerCount < lobby.gameSize} onClick={() => {lobby.playerCount < lobby.gameSize ? props.joinLobby(lobby.id) : alert('Game is full') }}>
                            <div className='d-flex flex-column'>
                                <strong>{lobby.gameTitle}</strong>
                                <div>Created {new Date(lobby.createdAt).toLocaleTimeString()}</div>
                                <div>{`${lobby.playerCount} of ${lobby.gameSize} players`}</div>
                            </div>
                        </ListGroupItem>
                    })}
                </ListGroup>
            </Col>
        </Row>
        <CreateLobbyModal showModal={showModal} setShowModal={setShowModal} {...props}></CreateLobbyModal>
    </Container>
}