import { useEffect, useState } from 'react'
import { ChatInput } from './components/ChatInput';
import './App.css'
import ChatMessages from './components/ChatMessages';





function App() {
  /* const [chatMessages, setChatMessages] = useState([{
       message: 'hello chatbot',
       sender: "user",
       id: '1',
       time: 1736127288920
   },
   {
       message: "Hello! How can I help you?",
       sender: "robot",
       id: '2',
       time: 1736127291230
   },
   {
       message: "can you get me today dayte?",
       sender: "user",
       id: '3',
       time: 1736127385356
 
   },
   {
       message: "Today is March 1",
       sender: "robot",
       id: '4',
        time: 1736127385500
 
   },
   ])*/
  // const [chatMessages,setChatMessages]= array;
  // const chatMessages = array[0];//THE CURRENT DATA
  // const setChatMessages = array[1] // is function that updates this data 


  const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || [{
    message: 'hello chatbot',
    sender: 'user',
    id: 'id1',

  }]);
  useEffect(() => {
    localStorage.setItem('messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  return (
    <div className="app-container" >
      {chatMessages.length === 0 && (
        <p className="welcome-message">
          Welcome to the chatbot project! Send a message using the textbox below.
        </p>
      )}

      <ChatMessages
        chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}

      />
    </div>
  )
}


export default App
