import React, { useContext, useState } from "react";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";
// import GeminiFileUpload from "./GeminiFileUpload";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    setInput,
    input,
  } = useContext(Context);

  // ✅ State for Gemini file upload response
  const [loadingFile, setLoadingFile] = useState(false);
  const [resultFile, setResultFile] = useState("");

  // Determine which result to display (file result takes priority)
  const displayResult = resultFile || resultData;
  const isLoading = loading || loadingFile;

  return (
    <div className="main">
      {/* === Navigation Bar === */}
      <div className="nav">
        <div className="first">
          <p>Gemini</p>
          <div className="version">
            <span>2.5 Flash</span>
            <img src="src/img/downarrow.svg" style={{ width: "25px" }} alt="" />
          </div>
        </div>
        <div className="second">
          <div className="upgrade">
            <img
              alt=""
              className="gds-icon-s"
              src="https://www.gstatic.com/lamda/images/gemini_sparkle_aurora_33f86dc0c0257da337c63.svg"
            />
            <span>Upgrade</span>
          </div>
          <img src="src/Khilesh_Profile.png" alt="" />
        </div>
      </div>

      {/* === Main Content === */}
      <div className="main-container">
        {!displayResult ? (
          <>
            {/* --- Greeting & Cards --- */}
            <div className="greet">
              <p><span>Hello, Khilesh.</span></p>
              <p>How can I help you today?</p>
            </div>

            <div className="cards">
              <div
                onClick={() => onSent("Suggest beautiful places to see on an upcoming road trip")}
                className="card"
              >
                <p>Suggest beautiful places to see on an upcoming road trip</p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div
                onClick={() => onSent("Briefly summarize this concept: urban planning")}
                className="card"
              >
                <p>Briefly summarize this concept: urban planning</p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div
                onClick={() => onSent("Brainstorm team bonding activities for our work retreat")}
                className="card"
              >
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div
                onClick={() => onSent("Tell me about React js and React native")}
                className="card"
              >
                <p>Tell me about React js and React native</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          // --- Show Result ---
          <div className="result">
            <div className="result-title">
              <img src="src/Khilesh_Profile.png" alt="" />
              <p>{resultFile ? "File Upload Result" : recentPrompt}</p>
            </div>

            <div className="result-data">
              <img src={assets.gemini_icon} alt="Gemini" />
              {isLoading ? (
                <div className="loader"><hr /><hr /><hr /></div>
              ) : (
                <p
                  className="whitespace-pre-wrap text-gray-300 font-sans text-base leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: displayResult }}
                ></p>
              )}
            </div>
          </div>
        )}

        {/* === Bottom Input Section === */}
        <div className="main-bottom">
          <div className="search-box">
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Ask Gemini"
            />
            <div className="input-actions">
              {/* ✅ Pass setResultFile and setLoadingFile to GeminiFileUpload */}
              {/* <GeminiFileUpload
                setResultFile={(res) => {
                  setResultFile(res); // file result
                  // Clear text prompt result to avoid conflicts
                  if (res) setInput(""); 
                }}
                setLoadingFile={setLoadingFile}
                loadingFile={loadingFile}
              /> */}

              <img src={assets.mic_icon} alt="mic" />

              {input && (
                <img
                  onClick={() => {
                    setResultFile(""); // clear previous file result
                    onSent();
                  }}
                  src={assets.send_icon}
                  alt="send"
                />
              )}
            </div>
          </div>

          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
