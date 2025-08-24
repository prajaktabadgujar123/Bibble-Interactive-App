import React, { useState, useEffect } from "react";
import "./App.css";
import BibbleCharacter from "./components/BibbleCharacter";

function App() {
  const [mood, setMood] = useState("happy");
  const [energy, setEnergy] = useState(50);
  const [interactionCount, setInteractionCount] = useState(0);

  // Auto mood changes based on interactions
  useEffect(() => {
    if (interactionCount > 10) {
      setMood("excited");
    } else if (interactionCount > 5) {
      setMood("giggly");
    }
  }, [interactionCount]);

  // Energy management
  useEffect(() => {
    const energyInterval = setInterval(() => {
      setEnergy((prev) => {
        if (prev > 0) return prev - 1;
        return 0;
      });
    }, 5000);

    return () => clearInterval(energyInterval);
  }, []);

  const handleInteraction = (type) => {
    setInteractionCount((prev) => prev + 1);

    switch (type) {
      case "pet":
        setMood("loved");
        setEnergy((prev) => Math.min(100, prev + 15));
        break;
      case "tickle":
        setMood("giggly");
        setEnergy((prev) => Math.min(100, prev + 20));
        break;
      case "feed":
        setMood("happy");
        setEnergy((prev) => Math.min(100, prev + 25));
        break;
      default:
        break;
    }

    // Reset mood after a while
    setTimeout(() => {
      setMood("happy");
    }, 3000);
  };

  const handleTickle = () => {
    handleInteraction("tickle");
  };

  const handleFeed = () => {
    handleInteraction("feed");
  };

  return (
    <div className="App">
      <div className="app-container">
        <header className="app-header">
          <h1>🌟 Bibble's Magical World 🌟</h1>
          <p>Your adorable fairy friend from Barbie Fairy Topia!</p>
        </header>

        <div className="bibble-world">
          <BibbleCharacter
            mood={mood}
            energy={energy}
            onInteraction={handleInteraction}
          />
        </div>

        <div className="interaction-panel">
          <div className="stats">
            <div className="stat">
              <span className="stat-label">Mood:</span>
              <span className="stat-value">{mood}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Energy:</span>
              <span className="stat-value">{energy}%</span>
            </div>
            <div className="stat">
              <span className="stat-label">Interactions:</span>
              <span className="stat-value">{interactionCount}</span>
            </div>
          </div>

          <div className="action-buttons">
            <button
              className="action-btn tickle-btn"
              onClick={handleTickle}
              disabled={energy < 10}
            >
              🪶 Tickle Bibble
            </button>
            <button
              className="action-btn feed-btn"
              onClick={handleFeed}
              disabled={energy > 90}
            >
              🍯 Feed Bibble
            </button>
          </div>

          <div className="instructions">
            <p>
              💡 <strong>How to play:</strong>
            </p>
            <ul>
              <li>Click on Bibble to pet them</li>
              <li>Use the buttons to tickle or feed</li>
              <li>Watch Bibble fly around when energy is high!</li>
              <li>Drag Bibble around the screen</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
