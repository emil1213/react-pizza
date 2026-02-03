import { Col, Form, Row } from "react-bootstrap"
import Item from "./Item"

function Pizza({data, sizes, filter, addToOrder, setModalShow}) {
  const filtarr = ['All', 'Chick', 'Meat', 'Vegan', 'Spicy']
  return (
    <>
      <div className="mb-3 d-flex justify-content-start flex-wrap" >
        {
          filtarr.map( (f, i) => <Form.Check 
                                    onClick={ () => { filter(f.toLowerCase()) } }
                                    defaultChecked={!i} 
                                    name="fff" 
                                    type='radio' 
                                    label={f} 
                                    id={'f'+i} 
                                    key={i} 
                                    className="pe-4" /> )
        }
      </div>
      <Row xs={1} md={2} lg={4}>
          {
            data.map( (pizza, i) => 
            <Col key={i} className="my-2">
              <Item pizza={pizza} sizes={sizes} addToOrder={addToOrder} setModalShow={setModalShow} />
            </Col> )
          }
      </Row>
    </>
  )
}

export default Pizza