import useCounter from './hooks/useCounter.js';
import './App.css';

function App() {
  const [count, increment, decrement, reset] = useCounter();

  return (
    <div className="container">
      <div className="counter-card">
        <h1>Counter App</h1>
        <h1></h1>

        <div className="count-display">
          {count}
        </div>

        <div className="button-group">
          <button className="increment" onClick={increment}>
            + Increment
          </button>
        

          <button className="decrement" onClick={decrement}>
            − Decrement
          </button>

          <button className="reset" onClick={reset}>
            ↻ Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;