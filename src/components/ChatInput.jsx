import { Search, Mic } from "@mui/icons-material"
import { useState } from "react"

export default function ChatInput({onMessageSubmit}) {

    const [userMessage, setUserMessage] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    const conditionalBorderStyle = isFocused? "border-[1.6px] border-[#FFBD58]": "border-[1.2px] border-[#E3E3E3]";

    return (
        <div className={`flex rounded-xl ${conditionalBorderStyle} w-full h-14 shadow-[12px_16px_27px_rgba(55,59,114,0.06)]`}>
            <div className="flex items-center justify-center w-1/12">
                <Search sx={{ color: "#BCB9DB", fontSize: "clamp(22px,3vh,28px)" }} />
            </div>
            <input
                className="flex-1 min-w-0 px-[clamp(4px,0.8vw,10px)] text-[clamp(14px,1.1vw,16px)]"
                style={{ outline: "none"}}
                type="text"
                value={userMessage}
                onChange={(e) => {
                    console.log(e.target.value);
                    setUserMessage(e.target.value);
                }}
                onFocus={() => {setIsFocused(true)}}
                onBlur={() => {setIsFocused(false)}}
                onKeyDown={(e) => {
                    if(e.key === "Enter" && !e.shiftKey) {
                        setIsFocused(false);
                        onMessageSubmit(userMessage);
                        setUserMessage("");
                    }
                }}
            />
            <div className="flex items-center justify-center w-1/12 cursor-pointer">
                <Mic sx={{ color: "#FFBD58", fontSize: "clamp(22px,3vh,28px)" }} />
            </div>
        </div>
    )
}