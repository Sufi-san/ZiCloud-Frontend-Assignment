import { osloIcon } from "../assets";
import ChatInput from "./ChatInput";
import MessageHistory from "./MessageHistory";
import { useState, useRef, useEffect } from "react";


const defaultMessages = [
    {from:"agent", message: "Hello I’m Oslo. Tell me what’s on your mind"},
    {from:"user", message: "Create leads on Tech targets"},
    {from: "agent", message: "ICP updated to target Tech Companies. If you want to specify roles, locations, or other criteria for decision-makers, please let me know"}
]

export default function ChatWindow() {

    const [chatMessages, setChatMessages] = useState(defaultMessages);
    const messageContainerRef = useRef(null);

    const handleMessageSubmit = (newMessage) => {
        setChatMessages([...chatMessages, {from: "user", message: newMessage}]);
    }

    useEffect(() => {
        messageContainerRef.current.scrollTop = messageContainerRef.current.scrollHeight;
    }, [chatMessages]);

    return (
        <div className="w-[55%] h-full px-14 border-r-[1.2px] border-[#E7E7ED]">
            <div className="flex justify-center items-center gap-3 h-[20%] w-full">
                <img src={osloIcon} />
                <div className="text-[clamp(20px,2.2vw,32px)]">Oslo chat</div>
            </div>
            <div className="h-[60%] overflow-y-auto" ref={messageContainerRef}>
                <MessageHistory chatMessages={chatMessages}/>
            </div>
            <div className="flex pt-6 justify-center h-[20%] px-6">
                <ChatInput onMessageSubmit={handleMessageSubmit}/>
            </div>
        </div>
    )
}