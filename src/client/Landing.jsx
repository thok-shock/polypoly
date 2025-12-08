import { Col, Container, FormGroup, ListGroup, ListGroupItem, Row, Form, Button } from "react-bootstrap"
import CreateLobbyModal from "./CreateLobbyModal"
import { useState } from "react"
import ViewLobbiesModal from "./ViewLobbiesModal"

export default function Landing(props) {

    const [showModal, setShowModal] = useState(false)
    const [showLobbiesModal, setShowLobbiesModal] = useState(false)

    return <Container>
        <Row>
            <Col>
            <div style={{height: '100vh'}} className='text-center'>
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%,-50%)'
                }}>
                <h1 className='display-1'>POLYPOLY</h1>
                <p className='text-muted'>polypolypolypolypolypoly</p>
                <Button className='m-1' onClick={() => setShowModal(true)}>Create New Game</Button>
                <Button className='m-1' onClick={() => setShowLobbiesModal(true)}>Join Game</Button>
                </div>
            </div>
            </Col>
        </Row>
        <CreateLobbyModal showModal={showModal} setShowModal={setShowModal} {...props}></CreateLobbyModal>
        <ViewLobbiesModal showModal={showLobbiesModal} setShowModal={setShowLobbiesModal} {...props}></ViewLobbiesModal>
    </Container>
}