import { Button, Form, Modal } from "react-bootstrap";

export default function CreateLobbyModal(props) {

    return <Modal show={props.showModal} onHide={() => props.setShowModal(false)}>

            <Modal.Header closeButton>
            <Modal.Title>Create Lobby</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form>
                    <Form.Group controlId='gameTitle'>
                        <Form.Label>Lobby Name</Form.Label>
                        <Form.Control type='text' value={props.gameTitle} onChange={e => props.setGameTitle(e.target.value)}></Form.Control>
                    </Form.Group>
                    <Form.Group controlId='gameDescription'>
                        <Form.Label>Lobby Description</Form.Label>
                        <Form.Control type='text'></Form.Control>
                    </Form.Group>
                    <Form.Group controlId='gameSize'>
                        <Form.Label>Game Size</Form.Label>
                        <Form.Control type='number' min={1} max={8} value={props.gameSize} onChange={e => props.setGameSize(e.target.value)}></Form.Control>
                    </Form.Group>
                </Form>
                <Button className='mt-5' onClick={props.createLobby}>Create Game</Button>
            </Modal.Body>

    </Modal>
}