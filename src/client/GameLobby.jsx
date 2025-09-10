import { Button, Col, Container, ListGroup, ListGroupItem, Row } from "react-bootstrap";

export default function GameLobby(props) {

    const players = props.lobby?.players ?? {}; // fallback to empty object

    return props.lobby ? <Container>
        <Row>
            <Col><h1 className='text-uppercase mt-3'>Squares</h1><p>An online territory control and acquisition game.</p></Col>
        </Row>
        <hr />
        <Row>
            <Col>
            <h3>Game Setup</h3>
            </Col>
            <Col>
            <h3>Players</h3>
            <ListGroup>
                {Object.entries(props.lobby.players).map(([key, value]) => {
                    const isHost = key === props.lobby.host
                    return <ListGroupItem key={key}><div className='d-flex flex-row'>{value} {isHost && <strong>&nbsp;(HOST)</strong>}</div></ListGroupItem>
                })}
            </ListGroup>
            <Button onClick={props.leaveLobby}>Leave Lobby</Button>
            </Col>
        </Row>
    </Container> : <>loading</>
}