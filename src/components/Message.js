import Recat from 'react';

//chat message object conting sender, content, type
//and current user to determine message 
const Message = ({ message, currentUser}) => {
    //check if the message is sent by current user
    const isOwnMessage = message.sender === currentUser;

    //check if the message is a (JOIN/LEAVE) message
    const systemMessage = message.type !== 'CHAT';
   
    //styling based on sender
    const bubbleClass = isOwnMessage ? 'bg-success text-white text-end' : 'bg-light text-start';
    
    //align message to right if own message, left otherwise
    const alignment = isOwnMessage ? 'justify-content-end' : 'justify-content-start';
    
    return (
        <div className={`d-flex ${alignment} mb-2`}>
            <div className={`p-2 rounded ${bubbleClass}`} style={{ maxWidth: '75%'}}>
            {systemMessage ? (
           //render system
                <em>{message.sender} {message.type === 'JOIN' ? 'joined' : 'left'} the chat</em>
            ) : (
                //render chat messge
                <>
                    <strong>{message.sender}:</strong>
                    <span>{message.content}</span>
                </>
            )}
            </div>
        </div>
    );
};

export default Message;