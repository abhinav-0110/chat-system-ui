import React, {useState, useEffect } from 'react';
import { connectWebSocket } from './utils/WebSocket';
import UserInput from './components/UserInput';
import ChatBox from './components/ChatBox';
import 'bootstrap/dist/css/bootstrap.min.css';

const App = () => {
  //to hold all chat messages
  const [messages, setMessages] = useState([]);
  
  //stomp client instance for sending messages
  const [stompClient, setStompClient] = useState(null);

  //username of the current user
  const [username, setUsername] = useState('');

  //connect to websocket on component mount
  useEffect( () => {
    console.log("Initializing websocket connection...");
    connectWebSocket(
      (msg) =>{ 
        console.log("Message received: ", msg);
        setMessages((prev) => [...prev, msg]);;},

      (client) => {
        console.log("Websocket connected. STOMP Client ready.")
        setStompClient(client)}
    );
  }, []);
  //send chat message to server
  const sendMessage = (content) => {
    if (!stompClient || !stompClient.connected) {
      console.warn("STOMP client not connected");
      return;
    }

    const messagePayload = {
      sender: username,
      content,
      type: 'CHAT',
    };
    console.log("Sending message: ", messagePayload);
      stompClient.publish({
        destination: '/app/chat.sendMessage',
        body: JSON.stringify(messagePayload),
      });
    
  };

  //join the chat 
  const joinChat = (name) => {
    if (!stompClient || !stompClient.connected){
      console.warn("Stomp client not connected");
      return;
    } 

    setUsername(name);

    const joinPayload = {
      sender: name,
      type: 'JOIN',
    };
    console.log("Joining the chat as: ", username);
    
    stompClient.publish({
      destination: '/app/chat.addUser',
      body: JSON.stringify(joinPayload),
    });
  };

  //render user input / chat box based on username state
  return (
    <div>
      {!username ? (
        <UserInput onJoin={joinChat} />
      ) : (
        <ChatBox messages = {messages} onSend = {sendMessage} username={username} />
      )}
    </div>
  );
};

export default App;

//Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass