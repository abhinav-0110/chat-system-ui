import Recat, {useState} from 'react';
import Message from './Message';

//chat box compponet to display messages and input fields
//message, new message and current user's name.
const ChatBox = ({ messages, onSend, username}) => {

    //local state to hold input message
    const [input, setInput] = useState('');

    //handle sending message
    const handleSend = () => {
        if(input.trim()) {
            console.log("sending message: ", input);
            //to send message 
            onSend(input);

            //clear input field
            setInput('');
        } else {
            console.warn("Send empty message");
        }
    };
    return (
        <div className="containser mt-4 mx-5">
            <div classname="card shadow-sm">
                    <div className = "card-body" style = {{height: '300px', overflowY: 'auto'}}>
                        {messages.map((msg, idx) => (
                            <Message key = {idx} message = {msg} currentUser = {username}/>

                        ))}
                    </div>
                    <div className="card-footer d-flex">
                    <input
                        type = "text"
                        placeholder="Type your message"
                        value = {input}
                        onChange = {(e) => setInput(e.target.value)}
                    />
                    <button onClick={handleSend}>Send</button>
                </div>
            </div>
        </div>
    );
};

export default ChatBox;