import SockJS from "sockjs-client";
import {Client} from '@stomp/stompjs';

//websocket endpoint
const socketUrl = 'http://localhost:8080/ws';

//establish websocket connection
export const connectWebSocket = (onMessageReceived, onConnected) => {
    console.log("connecting to websocket at: ", socketUrl);
    const stompClient = new Client({
        //sockjs for browsers that dont support websocket
        webSocketFactory: () => new SockJS(socketUrl), 
        
        //auto reconnect after 5sec if discconected
        reconnectDelay: 5000,
        //called when connection is establisehd
        onConnect: () => {
            console.log("connected to websocket");

            //subscribe to public topic to receive messages
            stompClient.subscribe('/topic/public', (message) => {
                try{
                    const parsedMessage = JSON.parse(message.body);
                    console.log("received message from server: ", parsedMessage);
                    onMessageReceived(parsedMessage);
                } catch(error) {
                    console.error("error parsing message: ", error);
                }
                
            });
            // notify when connected
            onConnected(stompClient); 
        },
    });
    //activate the stomp client
    stompClient.activate();
};