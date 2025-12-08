import { Button, Form, Modal } from "react-bootstrap";

export default function ChangeNameModal(props) {
    return <Modal show={props.showModal} onHide={() => props.setShowModal(false)}>
        <Modal.Header closeButton>
            <Modal.Title>
                Change Name
            </Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>
            <Form.Group controlId='name'>
                <Form.Label>Your Name</Form.Label>
                <Form.Control value={props.playerName} onChange={e => {props.setPlayerName(e.target.value)}}></Form.Control>
                <p className='text-muted'>Name updates live for other players</p>
            </Form.Group>
            </Form>
            <Button className='mt-3' onClick={() => props.setShowModal(false)}>Done</Button>
        </Modal.Body>
    </Modal>
}