import "./App.css";
import { useState } from "react";

function App() {
  const [Message, setMessage] = useState("Greeting Message")
  const [inputText, setInputText] = useState("");

  const handleUpdate = () => {
    setMessage(inputText);
  };

  return (
    <div className="App">
      <div className="greeting-container">{Message}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input
          id="greeting-message"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handleUpdate}>Update text</button>
      </div>
    </div>
  );
}

export default App;
