import './App.css';

import { useSelector, useDispatch } from 'react-redux';

function App() {

  const counter = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const Increment = () => {
    // dispatching action --- INCREMENT ---
    dispatch({ type: 'INCREMENT' });
  }

  const Decrement = () => {
    // dispatching action --- DECREMENT ---
    dispatch({ type: 'DECREMENT' });
  }

  const Add = () => {
    // dispatching action --- ADD_FIVE ---
    dispatch({ type: 'ADD_FIVE', payload: 5 });
  }

  const Reset = () => {
    // dispatching action --- RESET ---
    dispatch({ type: 'RESET' });
  }

  return (
    <div className="App">
      <h1> React Redux Tutorial </h1>
      <h2> counter: {counter} </h2>
      <button onClick={Increment}>Increment</button>
      <button onClick={Decrement}>Decrement</button>
      <button onClick={Add}>AddFive</button>
      <button onClick={Reset}>Reset</button>
    </div>
  );
}

export default App;
