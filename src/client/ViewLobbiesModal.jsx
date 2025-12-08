import { ListGroup, ListGroupItem, Modal } from "react-bootstrap";

export default function ViewLobbiesModal(props) {
    return <Modal show={props.showModal} onHide={() => props.setShowModal(false)}>
        <Modal.Header closeButton>
            <Modal.Title>Lobby List</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <ListGroup>
            {props.lobbies.map(lobby => {
                return <ListGroupItem action onClick={() => {props.joinLobby(lobby.id)}}>
                    <div>
                    <div><strong>{lobby.gameTitle}</strong> ({lobby.playerCount}/{lobby.gameSize} players)</div>
                    <div>Created {new Date(lobby.createdAt).toLocaleString()}</div>
                    </div>
                    </ListGroupItem>
            })}
            </ListGroup>
            
        </Modal.Body>
    </Modal>
}