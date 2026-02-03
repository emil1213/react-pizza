import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from "./Footer";
import Header from "./Header";
import Main from "./Main";
import Cart from "./Cart";
import { useState } from 'react';

const sizes = {xs: 'Mini, 15sm', sm: 'Kiçik, 23sm', md: 'Orta, 30sm', lg: 'Böyük, 35sm', xl: 'NY Style, 40sm '}
const data = [
  {id: 1, name:'Qril Çiken Parmezan', cat: ['chick'], price: {xs: 5.5, sm: 9, md: 14, lg: 19} ,img:'Grill-Ciken-Parmezan.png',desc:'Sarımsaqlı Parmezan sousu, Qril Toyuğu, Vetçina, Pomidor, Mozzarella Pendiri, Halapeno Bibəri'},
  {id: 2, name:'Acılı Çiken Ranç', cat: ['chick', 'spicy'], price: {xs: 5.5, sm: 11, md: 16, lg: 22} ,img:'New-York-Style-Margarita.jpg', desc:'Ranch Sousu, Toyuq Əti, Göbələklər,  Halapenyo Bibəri, Təzə Doğranmış Pomidorlar və Mozzarella Pendiri'},
  {id: 3, name:'Amerikan Hot', cat: ['spicy'], price: {xs: 5.5, sm: 9, md: 14, lg: 19} ,img:'american-hot.png',desc:'Pizza Sous, Mozzarella pendiri, Pepperoni və Halapenyo Bibəri'},
  {id: 4, name:'Karnaval', cat: ['meat'], price: {sm: 9, md: 14, lg: 19} ,img:'Karnaval.jpg',desc:'Pizza Sous, Göbələk, Qara Zeytun, Pepperoni, Mozzarella '},
  {id: 5, name:'New York Style Marqarita (40 sm)', cat: ['vegan'], price: {xl: 20} ,img:'New-York-Style-Margarita.jpg',desc:'Pizza Sous, Mozzarella, Pomidor, Oreqano'},
  {id: 6, name:'New York Style Qril Çiken (40 sm)', cat: ['chick'], price: {xl: 26} ,img:'New-York-Style-Grill-Chiken.jpg',desc:'Pizza Sous, Qril Toyuğu, Mozzarella Pendiri, Pomidor'},
  {id: 7, name:'New York Style Pepperoni (40 sm)', cat: ['meat'], price: {xl: 23} ,img:'Cheddar-Dabl-Burger.png',desc:'1000 ada sousu, Mal əti, Pomidor, Mozzarella, Cheddar'},
  {id: 8, name:'Cheddar Dabl Burger', cat: ['meat'], price: {sm: 12, md: 20, lg: 25} ,img:'Cheddar-Dabl-Burger.png',desc:'Qril Toyuq, Pomidor, Ranç Sousu, Mozzarella Pendiri'},
  {id: 9, name:'Çiken Ranç', cat: ['chick'], price: {xs: 5.5, sm: 10, md: 16, lg: 21} ,img:'chicken_ranch.jpg',desc:'Halapenyo Bibəri, Pomidor, Göbələk, Qara Zeytun, Yaşıl Bibər və Mozzarella Pendiri'},
  {id: 10, name:'Acılı Vegetarian', cat: ['vegan', 'spicy'], price: {xs: 5.5, sm: 9, md: 13, lg: 18} ,img:'vegetarian-acili.png',desc:'Çiken BBQ, Hot&Spaysi, Marqarita, Klassik Pepperoni'},
  {id: 11, name:'Papa Miks', cat: ['chick', 'meat', 'spicy'], price: {lg: 20} ,img:'papamiks-sayt.png',desc:'Qril Toyuq, Göbələk, Barbekyu Sousu, Mozzarella Pendiri'},
  {id: 12, name:'Çiken Barbekyu', cat: ['chick'], price: {sm: 11, md: 18, lg: 22} ,img:'chicken_barbekyu.jpg',desc:'Qril toyuğu, Pomidor, Vetçina, Mozzarella, Cheddar, Ranç sousu'},
  {id: 13, name:'Cheddar Çiken Club', cat: ['chick'], price: {xs: 5.5, sm: 10, md: 16, lg: 22} ,img:'Cheddar-Ciken-Club.png',desc:'Pizza sousu, Mozzarella Pendiri, Feta Penidiri, Parmezan Pendiri, Cheddar Pendiri'},
  {id: 14, name:'4 Pendir', cat: ['vegan'], price: {sm: 11, md: 16, lg: 22} ,img:'4-pendir.png',desc:'Qril Toyuq, Pomidor, Göbələk, Yaşıl Bibər, Halapenyo Bibəri, Mozzarella Pendiri'},
  {id: 15, name:'Meksika', cat: ['chick', 'spicy'], price: {xs: 5.5, sm: 9, md: 15, lg: 20} ,img:'meksika.jpg',desc:'Pepperoni, İtalyan Sosisi, Mal Ətindən Vetçina, Göbələk, Yaşıl Bibər, Qara Zeytun, Mozzarella Pendiri'},
  {id: 16, name:'Super Papa', cat: ['vegan', 'spicy'], price: {sm: 12, md: 18, lg: 23} ,img:'yunan.jpg',desc:'Pomidor, Zeytun, Feta Pendiri, Oreqano, Acılı Bibər, Mozzarella Pendiri'},
  {id: 17, name:'Yunan', cat: ['chick', 'spicy'], price: {sm: 8, md: 13, lg: 16} ,img:'yunan.jpg',desc:'Qril Toyuq, Turşu Xiyar, Pomidor, Mozzarella Pendiri, Sous'},
  {id: 18, name:'Aylend Spays', cat: ['chick', 'spicy'], price: {sm: 10, md: 16, lg: 20} ,img:'Aylend-Spays.png',desc:'Pomidor, Oreqano, Mozzarella Pendiri'},
  {id: 19, name:'Çiken Çizburger', cat: ['chick'], price: {sm: 12, md: 19, lg: 23} ,img:'chicken_cheeseburger.jpg',desc:'Qril Toyuq, Turşu Xiyar, Pomidor, Mozzarella Pendiri, Sous'},
  {id: 20, name:'Margarita', cat: ['vegan'], price: {xs: 5.5, sm: 8, md: 13, lg: 16} ,img:'margarita.jpg',desc:'Pomidor, Oreqano, Mozzarella Pendiri'},
]

// const fake = [
//   {id: 1, pid: 8, size: 'lg', quant: 1},
//   {id: 2, pid: 10, size: 'md', quant: 2},
//   {id: 3, pid: 16, size: 'lg', quant: 1},
//   {id: 4, pid: 16, size: 'md', quant: 2}
// ] 

function App() {
  const [filtdata, setFiltdata] = useState(data)
  const [order, setOrder] = useState([])
  const [modalShow, setModalShow] = useState(false)

  function filter(str) {
    setFiltdata( str === 'all' ? data :  data.filter( p => p.cat.includes(str) ) )
  }

  function addToOrder(pid, size) {
    if(order.some( p => p.pid === pid && p.size === size)){
      let obj = order.find( p => p.pid === pid && p.size === size )
      changeQuant(obj.id, obj.quant + 1)
    } else setOrder([...order, {id: order.length + 1, pid: pid, size: size, quant: 1}])
  }

  function removeFromOrder(id) {
    console.log('Sil: ', id)
    setOrder( order.filter( o => o.id !== id ) )
  }

  function changeQuant(id, qu) {
    let narr = [...order]
    if (qu >= 1) narr.find( o => o.id == id).quant = qu 
    else {
      removeFromOrder(id)
      return
    }
    setOrder(narr)
  }

  return (
    <>
      <Header order={order} setModalShow={setModalShow} />
      <Main addToOrder={addToOrder} data={filtdata} sizes={sizes} filter={filter} setModalShow={setModalShow} />
      <Footer />

      <Cart order={order} data={data} changeQuant={changeQuant} removeFromOrder={removeFromOrder} setOrder={setOrder} show={modalShow} onHide={() => setModalShow(false)} />
    </>
  );
}

export default App;