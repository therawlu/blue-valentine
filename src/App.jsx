import { useState, useRef } from "react";
import Stars from "./Stars";
import remus from "./remus.png";
import sirius from "./sirius.jpeg";
import song from "./Riptide.mp3";


function App() {
  const [started, setStarted] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [hiddenMsgVisible, setHiddenMsgVisible] = useState(false);
  const thankYouRef = useRef(null);
  const audioRef = useRef(null);

  const messages = [
    { from: "you", text: "hiiii <3" },
    { from: "me", text: "helloo" },
    {
      from: "you",
      text: "this is gonna sound crazy but I have had a crush on you and I want to be friends!",
    },
    { from: "me", text: "omg sure!!! this is crazy I have had a crush on you too!!" },
    { from: "you", text: "hi, Ronnie" },
    { from: "me", text: "hello, Noorie <3" },
  ];

  const startChat = () => {
    setStarted(true);
    audioRef.current?.play();
    messages.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCount((prev) => prev + 1);
      }, 800 * (index + 1));
    });
  };

  return (
    <div style={styles.page}>
      <Stars />
      <audio ref={audioRef} src={song} loop />
      <div style={styles.content}>
        {/* Chat Section */}
        {!started && (
          <button style={styles.button} onClick={startChat}>
            open chat
          </button>
        )}

        {started && (
          <div style={styles.chat}>
            {messages.slice(0, visibleCount).map((msg, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: msg.from === "me" ? "flex-start" : "flex-end",
                  marginBottom: "6px",
                }}
              >
                {msg.from === "me" && (
                  <img
                    src={remus}
                    alt="avatar"
                    style={{ width: "28px", height: "28px", borderRadius: "50%", marginRight: "8px" }}
                  />
                )}

                <div
                  style={{
                    ...styles.bubble,
                    backgroundColor: msg.from === "me" ? "#1c2b5a" : "#2d3f7a",
                  }}
                >
                  {msg.text}
                </div>

                {msg.from !== "me" && (
                  <img
                    src={sirius}
                    alt="avatar"
                    style={{ width: "28px", height: "28px", borderRadius: "50%", marginLeft: "8px" }}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* Scroll Arrow */}
        {started && visibleCount === messages.length && (
          <button
            style={styles.scrollArrow}
            onClick={() => {
              thankYouRef.current?.scrollIntoView();
            }}
          >
            ↓
          </button>
        )}

        {/* Scroll Down Section */}
        {started && visibleCount === messages.length && (
          <div style={styles.thankYouSection} ref={thankYouRef}>
            <p style={styles.thankYouText} onClick={() => setHiddenMsgVisible(true)}>
              to you, who came like a breeze and lingered like a season.
            </p>
            {hiddenMsgVisible && (
              <p style={styles.hiddenText}>
                the moment your name appeared on my screen for the <br></br> first time, I wished it will never stop. <br></br>
                I love you. <br></br>
                Happy Valentine's Day, baby :)
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "200vh", // give space to scroll
    backgroundColor: "#0A1535",
    display: "flex",
    justifyContent: "center",
    fontFamily: "'Poppins', sans-serif",
  },
  content: {
    position: "relative",
    zIndex: 1,
    width: "100%",
    maxWidth: "400px",
    padding: "20px",
    display: "flex",
    justifyContent: "flex-start", // top-align content
    alignItems: "center",
    flexDirection: "column",
    gap: "20px",
    fontFamily: "'Poppins', sans-serif",
  },
  button: {
    marginTop: "50vh",
    backgroundColor: "transparent",
    color: "#ffffff",
    border: "1px solid rgba(255,255,255,0.4)",
    padding: "12px 20px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "14px",
    fontFamily: "'Poppins', sans-serif",
  },
  chat: {
    marginTop: "15vh",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    fontFamily: "'Poppins', sans-serif",
  },
  bubble: {
    padding: "14px 18px",
    borderRadius: "18px",
    color: "#ffffff",
    maxWidth: "85%",
    fontSize: "16px",
    lineHeight: "1.6",
  },
  thankYouSection: {
    marginTop: "50vh", // push it way below the chat
    textAlign: "center",
    cursor: "pointer",
  },
  thankYouText: {
    color: "#ffffff",
    fontSize: "18px",
    fontWeight: "300",
    // textDecoration: "underline",
  },
  hiddenText: {
    color: "#cccccc",
    fontSize: "16px",
    marginTop: "10px",
    fontStyle: "italic",
  },
  scrollArrow: {
    // position: "fixed",
    bottom: "40px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(8px)",
    color: "#ffffff",
    fontSize: "20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 0 20px rgba(120,150,255,0.2)",
  }
};

export default App;
