import { createContext, useState } from "react";
import runChat from "../config/Gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [imageResult, setImageResult] = useState("");

  // ⏳ Gradual display of text response
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 50 * index);
  };

  // 🆕 Reset everything for a new chat
  const newChat = () => {
    setLoading(false);
    setShowResult(false);
    setResultData("");
    setImageResult("");
    setRecentPrompt("");
    setInput("");
  };

  // 🧠 Handle text prompts
  const onSent = async (prompt) => {
    setResultData("");
    setImageResult("");
    setLoading(true);
    setShowResult(true);

    let response;
    if (prompt !== undefined) {
      response = await runChat(prompt);
      setRecentPrompt(prompt);
    } else {
      setPrevPrompts((prev) => [...prev, input]);
      setRecentPrompt(input);
      response = await runChat(input);
    }

    let responseArray = response.split("**");
    let newResponse = "";
    for (let i = 0; i < responseArray.length; i++) {
      if (i === 0 || i % 2 !== 1) {
        newResponse += responseArray[i];
      } else {
        newResponse += `<u>${responseArray[i]}</u>`;
      }
    }

    let newResponse2 = newResponse.split("*").join("<br/>");
    let newResponseArray = newResponse2.split(" ");
    for (let i = 0; i < newResponseArray.length; i++) {
      const nextWord = newResponseArray[i];
      delayPara(i, nextWord + " ");
    }

    setPrevPrompts((prev) => [...prev, prompt || input]);
    setLoading(false);
    setInput("");
  };

  // 📁 Handle image/file response results
  const handleImageResponse = (fileName, formattedResponse) => {
    setShowResult(true);
    setLoading(false);
    setResultData(""); // Clear text result
    setImageResult(formattedResponse);
    const promptLabel = `📂 File analyzed: ${fileName}`;
    setRecentPrompt(promptLabel);
    setPrevPrompts((prev) => [...prev, promptLabel]);
  };

  // Context shared to all components
  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    recentPrompt,
    setRecentPrompt,
    showResult,
    loading,
    resultData: imageResult || resultData, // Prioritize image result
    input,
    setInput,
    newChat,
    handleImageResponse, // 👈 Added for file upload
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
