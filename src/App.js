import "./App.css";
import React, { useState } from "react";

function App() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState('');
  const [message, setMessage] = useState('');

  const calcBmi = (e) => {
    e.preventDefault();

    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height) / 100; // cm to m

    if (!weightNum || !heightNum || weightNum <= 0 || heightNum <= 0) {
      alert("Please enter a valid weight and height");
      return;
    }

    const bmiVal = weightNum / (heightNum * heightNum);
    setBmi(bmiVal.toFixed(2));

    if (bmiVal < 18.5) {
      setMessage("You are underweight, need to have calorie surplus");
    } else if (bmiVal >= 18.5 && bmiVal <= 24.9) {
      setMessage("Your BMI is normal, keep maintaining it");
    } else if (bmiVal >= 25 && bmiVal <= 29.9) {
      setMessage("You are overweight, need to go to the gym");
    } else {
      setMessage("You are obese, need to go to the gym");
    }
  };

  const reload = () => {
    window.location.reload();
  };

  return (
    <div className="App">
      <div className="container">
        <h2>BMI CALCULATOR</h2>
        <form onSubmit={calcBmi}>
          <div>
            <label>Weight (kg)</label>
            <input
              type="number"
              placeholder="Enter weight"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
            />
          </div>

          <div>
            <label>Height (cm)</label>
            <input
              type="number"
              placeholder="Enter height"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>

          <div>
            <button className="btn" type="submit">
              Submit
            </button>
            <button className="btn btn-outline" onClick={reload} type="button">
              Reload
            </button>
          </div>

          <div className="center">
            <h3>Your BMI is: {bmi}</h3>
            <p>{message}</p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default App;
