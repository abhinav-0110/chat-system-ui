import React, {useState} from 'react'

//onJoin function to call when user clicks 'join chat'
//capture the username input
const UserInput = ({ onJoin}) => {

    //hold the username input value
    const [name, setName] = useState('');

    //input value chage
    const handleInputChange = (e) => {
        const userName = e.target.value;
        console.log("username input: ", userName);
        setName(userName);
    }


    return (
        <div>
            <input
                type = "text"
                placeholder="Enter Your name"
                value = {name}
                onChange = {handleInputChange}
            />
            <button onClick = {() => onJoin(name)}> Join Chat</button>
        </div>
    );
};

export default UserInput;
