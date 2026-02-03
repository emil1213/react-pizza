import {Button, Modal, Table} from 'react-bootstrap';
import {FaRegImage} from 'react-icons/fa'
import {FiSettings} from 'react-icons/fi'
import {RiDeleteBin6Line} from 'react-icons/ri'

function Cart({order, data, setOrder, removeFromOrder, changeQuant, ...modalprops}) {
  let total = 0  
  return (
    <Modal
      {...modalprops}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          Sifariş
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Table striped bordered hover>
            <thead>
                <tr className="text-center">
                    <th><FaRegImage /></th>
                    <th>Adi</th>
                    <th>Ölçü</th>
                    <th>Qiymət</th>
                    <th>Miqdar</th>
                    <th>Cəm</th>
                    <th><FiSettings /></th>
                </tr>
            </thead>
            <tbody>
              {
                order.map( (o, i) => {
                  let item = data.find( p => p.id === o.pid ) 
                  total += item.price[o.size] * o.quant
                  return (
                    <tr key={i} className='text-center'>
                      <td><img className='thumb' src={'assets/img/' + item.img} alt={item.name} /></td>
                      <td>{item.name}</td>
                      <td>{o.size}</td>
                      <td className="text-nowrap">{item.price[o.size]} ₼</td>
                      <td className="text-nowrap">
                        <Button size="sm" variant="outline-dark"
                                onClick={ () => { changeQuant(o.id, o.quant - 1) } }> - </Button>
                        <span className="px-2">{o.quant}</span>
                        <Button size="sm" variant="outline-dark"
                                onClick={ () => { changeQuant(o.id, o.quant + 1) } }> + </Button>
                      </td>
                      <th className="text-nowrap">{item.price[o.size] * o.quant} ₼</th>
                      <td><RiDeleteBin6Line onClick={ () => { removeFromOrder(o.id) } } /></td>
                    </tr>
                  )
                } )
              }
                <tr className="text-center fs-5">
                  <th></th>
                  <th></th>
                  <th></th>
                  <th></th>
                  <th>CƏMİ</th>
                  <th className='text-primary'>{total} ₼</th>
                  <th></th>
                </tr>
            </tbody>
        </Table>
      </Modal.Body>
      <Modal.Footer>
        <Button onClick={modalprops.onHide}>Close</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default Cart;