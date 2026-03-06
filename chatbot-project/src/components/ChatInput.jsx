import { useState } from 'react'
import { Chatbot } from 'supersimpledev';
import loadingImage from '../assets/images/loading-spinner.gif';
import './ChatInput.css'
import dayjs from 'dayjs';
export function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    function saveInputText(event) {
        setInputText(event.target.value)
    }
    async function sendMessage() {
        if (isLoading || inputText === '') {
            return;
        } setIsLoading(true);
        const newChatMessages = [...chatMessages,
        {
            message: inputText,
            sender: 'user',
            id: crypto.randomUUID(),
            time: dayjs().valueOf()
        }]
        setChatMessages(newChatMessages)
        setChatMessages([

            ...newChatMessages,
            {
                message: <img src={loadingImage} className="loading-img" />,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ])
        setInputText('')
        const response = await Chatbot.getResponseAsync(inputText)// THIS LINE FROM PACKAGE


        setChatMessages([

            ...newChatMessages,
            {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID(),
                time: dayjs().valueOf()
            }
        ])
        setInputText('');
        setIsLoading(false);
    }

    function handleKeyDown(event) {
        if (event.key === 'Enter') {
            sendMessage();
        } else if (event.key === "Escape" || event.key === "Esc") {
            setInputText('');
        }
    }
    function clearMessage() {
        return setChatMessages([]);

    }
    return (
        <div className="chat-input-container">
            <input
                placeholder="send a message to chabot"
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={handleKeyDown}
                className="chat-input"

            />
            <button onClick={sendMessage} className="send-button" >Send</button>
            <button onClick={clearMessage} className="clear-button">Clear</button>
        </div>
    );
}