import { useState } from 'react';
import { Button, Card, Form } from 'react-bootstrap';

function Item({pizza, sizes, addToOrder, setModalShow}) {
    let {id, name, price, img, desc} = pizza
    let [size, setSize] = useState( Object.keys(price)[0] )
    let [qiymet, setQiymet] = useState( Object.values(price)[0] )

    function changePrice(e) {
        setSize( e.target.value )
        setQiymet( price[e.target.value] )
    }

    return (
        <Card className="h-100 pizzacart">
        <Card.Img variant="top" src={'assets/img/' + img} />
        <Card.Body>
            <Card.Title>{name}</Card.Title>
            <div className='d-flex justify-content-between'>
                <Form.Select onChange={changePrice} className='w-75' size="sm">
                    {
                        Object.keys(price).map( (size, i) => <option key={i} value={size}>{sizes[size]}</option> )
                    }
                </Form.Select>
                <h5>{qiymet}₼</h5>
            </div>
            <Card.Text className='mb-4 pb-3'>{desc}</Card.Text>
            <Button variant="primary" onClick={ () => { addToOrder(id, size); setModalShow(true) } }>Ye məni</Button>
        </Card.Body>
        </Card>
    );
}

export default Item;