import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [screen, setScreen] = useState(1);
  const [answer, setAnswer] = useState("");
  const [pos, setPos] = useState({ top: "70%", left: "60%" });

  const move = () => {
    setPos({
      top: Math.random() * 80 + "%",
      left: Math.random() * 80 + "%",
    });
  };

  const loveMessages = [
    "I Love You Too 🥰",
    "Forever Yours ❤️",
    "You Are My World 🌎❤️",
    "Cutie Pie 💕",
    "My Favourite Person 🥹",
    "Love You Infinity ♾️❤️",
    "You're So Cute 😘",
    "Always & Forever 💖",
    "My Happiness 😊💕",
    "You + Me = ❤️",
  ];

  const hearts = [...Array(100)].map((_, i) => {
    const message =
      loveMessages[Math.floor(Math.random() * loveMessages.length)];

    return (
      <div
        key={i}
        className="love"
        style={{
          left: Math.random() * 100 + "%",
          top: Math.random() * 100 + "%",
          animationDuration: 5 + Math.random() * 8 + "s",
          animationDelay: Math.random() * 4 + "s",
          fontSize: 18 + Math.random() * 18 + "px",
          transform: `rotate(${Math.random() * 40 - 20}deg)`,
          opacity: 0.7 + Math.random() * 0.3,
        }}
      >
        {message}
      </div>
    );
  });
  if (screen === 99) {
    return <div className="final">{hearts}</div>;
  }

  return (
    <div className="page">
      <div className="card">
        {screen === 1 && (
          <>
            <img
              className="gif"
              src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
              alt="gif"
            />
            <h1>Hey Cutiepie 💖</h1>
            <h2>Waise aap itne pyaare kyu ho?</h2>
            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Your answer..."
            />
            <button onClick={() => setScreen(2)}>Send Answer</button>
          </>
        )}

        {screen === 2 && (
          <>
            <img
              className="gif"
              src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
              alt="gif"
            />
            <h1>Yaar aap bahut pyaare ho 🥹</h1>
            <h2>Mujhe aapse kuch kehna hai</h2>
            <button onClick={() => setScreen(3)}>Kyaaaaa</button>
            <button onClick={() => setScreen(4)}>Mujhe nahi sunna</button>
          </>
        )}

        {screen === 3 && (
          <>
            <h1>Waise main bhi bahut pyaara hun 😎</h1>
            <h2>Do you love me?</h2>
            <button onClick={() => setScreen(5)}>Yes</button>
            <button onClick={() => setScreen(6)}>I don't know</button>
          </>
        )}

        {screen === 4 && (
          <>
            <h1>Sunna padega 😌</h1>
            <h2>Do you love me?</h2>
            <button onClick={() => setScreen(5)}>Yes</button>
            <button onClick={() => setScreen(6)}>I don't know</button>
          </>
        )}

        {screen === 5 && (
          <>
            <h1>Succhi? 🥹</h1>
            <button onClick={() => setScreen(99)}>Succhi 🥹</button>
            <button onClick={() => setScreen(99)}>Mucchi 🥹</button>
          </>
        )}

        {screen === 6 && (
          <>
            <h1>Soch lo 🥺</h1>
            <button onClick={() => setScreen(7)}>Soch liya</button>
            <button onClick={() => setScreen(99)}>
              Accha theek hai baba 🥰
            </button>
          </>
        )}

        {screen === 7 && (
          <>
            <h1>Last time puch raha hun...</h1>
            <h2>Do you love me?</h2>
            <button onClick={() => setScreen(99)}>Theek Hai ❤️</button>
            <button className="run" onMouseEnter={move} style={pos}>
              Nahiiii
            </button>
          </>
        )}
      </div>
    </div>
  );
}
