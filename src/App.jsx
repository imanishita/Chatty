import React, { useState } from 'react';
import "./App.css";
import { IoCodeSlash, IoSend } from 'react-icons/io5';
import { BiPlanet } from 'react-icons/bi';
import { FaPython } from 'react-icons/fa';
import { TbMessageChatbot } from 'react-icons/tb';
import { Route, Routes, Link } from "react-router-dom";
import Contact from "./Contact";

const ChatApp = () => {

  const [message, setMessage] = useState("");
  const [isResponseScreen, setisResponseScreen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);


  const API_KEY = "";

  // send button logic
  const hitRequest = () => {
    if (message.trim() !== "") {
      generateResponse(message);
    } else {
      alert("You must write something!");
    }
  };

  const generateResponse = async (msg) => {
    try {
      setLoading(true);

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: msg }]
              }
            ]
          })
        }
      );

      const data = await response.json();
      console.log("API Response:", data);

      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response received.";

      setMessages((prev) => [
        ...prev,
        { type: "userMsg", text: msg },
        { type: "responseMsg", text },
      ]);

      setisResponseScreen(true);
      setMessage("");

    } catch (error) {
      console.error("Gemini Error:", error);
      alert("API error: Check API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  const newChat = () => {
    setisResponseScreen(false);
    setMessages([]);
  };

  return (
    <>
      <div className="container w-screen min-h-screen overflow-x-hidden bg-[#0E0E0E] text-white">

        <Routes>

          {/* CHAT PAGE */}
          <Route
            path="/"
            element={
              <>
                {isResponseScreen ? (
                  <div className='h-[80vh]'>

                    {/* Header */}
                    <div className="header pt-[25px] flex items-center justify-between w-[100vw] px-[300px]">
                      <h2 className='text-2xl'>Chatty</h2>
                      <button 
                        id='newChatBtn' 
                        className='bg-[#181818] p-[10px] rounded-[30px] cursor-pointer text-[14px] px-[20px]' 
                        onClick={newChat}
                      >
                        New Chat
                      </button>
                    </div>

                    {/* MESSAGES */}
                    <div className="messages">
                      {messages?.map((msg, index) => (
                        <div key={index} className={msg.type}>
                          {msg.text}
                        </div>
                      ))}

                      {loading && (
                        <div className="responseMsg text-gray-400">
                          Chatty is typing...
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="middle h-[80vh] flex items-center flex-col justify-center">
                    <h1 className='text-4xl'>Chatty</h1>

                    {/* Cards */}
                    <div className="boxes mt-[30px] flex items-center gap-2">

                      <div className="card rounded-lg cursor-pointer hover:bg-[#201f1f] px-[20px] bg-[#181818] p-[10px] relative min-h-[20vh]">
                        <p className='text-[18px]'>What is coding ?<br />How we can learn it.</p>
                        <i className='absolute right-3 bottom-3 text-[18px]'><IoCodeSlash /></i>
                      </div>

                      <div className="card rounded-lg cursor-pointer hover:bg-[#201f1f] px-[20px] bg-[#181818] p-[10px] relative min-h-[20vh]">
                        <p className='text-[18px]'>Which is the red<br />planet of solar<br />system</p>
                        <i className='absolute right-3 bottom-3 text-[18px]'><BiPlanet /></i>
                      </div>

                      <div className="card rounded-lg cursor-pointer hover:bg-[#201f1f] px-[20px] bg-[#181818] p-[10px] relative min-h-[20vh]">
                        <p className='text-[18px]'>In which year python<br />was invented?</p>
                        <i className='absolute right-3 bottom-3 text-[18px]'><FaPython /></i>
                      </div>

                      <div className="card rounded-lg cursor-pointer hover:bg-[#201f1f] px-[20px] bg-[#181818] p-[10px] relative min-h-[20vh]">
                        <p className='text-[18px]'>How we can use<br />AI for adopt?</p>
                        <i className='absolute right-3 bottom-3 text-[18px]'><TbMessageChatbot /></i>
                      </div>

                    </div>
                  </div>
                )}

                {/* INPUT */}
                <div className="bottom w-[100%] flex flex-col items-center">

                  <div className="inputBox w-[60%] text-[15px] py-[7px] flex items-center bg-[#181818] rounded-[30px]">

                    <input
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      type="text"
                      className='p-[10px] pl-[15px] bg-transparent flex-1 outline-none'
                      placeholder='Write your message here...'
                    />

                    {message !== "" && !loading && (
                      <i className='text-blue-500 text-[20px] mr-5 cursor-pointer' onClick={hitRequest}>
                        <IoSend />
                      </i>
                    )}
                  </div>

                  {/* FOOTER */}
                  <p className='text-gray-400 text-[14px] my-4 text-center'>
                    © 2025 Manishita Biswas •  
                    <a href="https://imanishita.vercel.app" className="text-blue-400 ml-1" target="_blank">Portfolio</a> •
                    <a href="https://linkedin.com/in/imanishita" className="text-blue-400 ml-1" target="_blank">LinkedIn</a> •
                    <a href="https://github.com/imanishita" className="text-blue-400 ml-1" target="_blank">GitHub</a> •
                    <a href="mailto:imanishita17@gmail.com" className="text-blue-400 ml-1" target="_blank">Email</a> •
                    <Link to="/contact" className="text-blue-400 ml-1 underline">Contact Me</Link>
                  </p>
                </div>
              </>
            }
          />

          {/* CONTACT PAGE */}
          <Route path="/contact" element={<Contact />} />

        </Routes>

      </div>
    </>
  );
};

export default ChatApp;
