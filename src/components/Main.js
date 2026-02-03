import { Container } from "react-bootstrap";
import Pizza from "./Pizza";

function Main({data, sizes, filter, addToOrder, setModalShow}) {
    return (
        <main className="mt-5 py-5">
            <Container>
                <Pizza addToOrder={addToOrder} data={data} sizes={sizes} filter={filter} setModalShow={setModalShow} />
            </Container>
        </main>
    );
  }
  
  export default Main;