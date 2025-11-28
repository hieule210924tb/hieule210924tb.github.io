import Counter from "./components/Counter";
import { Users } from "./components/Users";

function App() {
  return (
    <>
      <div style={{ padding: "20px" }}>
        <h1>Redux Classic Demo</h1>
        <Counter />
        <hr />
        <Users />
      </div>
    </>
  );
}

export default App;
