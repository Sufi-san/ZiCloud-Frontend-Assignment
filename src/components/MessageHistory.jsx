import { ContentCopyOutlined, Replay } from "@mui/icons-material"

const AgentMessage = ({ message }) => (
    <div className="flex flex-col gap-2 w-full text-[#52515C]">
        <div className="max-w-[78%]">{message}</div>
        <div className="flex gap-2">
            <ContentCopyOutlined sx={{ fontSize: "19px", color: "#52515C", cursor: "pointer" }} />
            <Replay sx={{ transform: "scaleX(-1)", rotate: "40deg", fontSize: "19px", color: "#52515C", cursor: "pointer" }} />
        </div>
    </div>
)

const UserMessage = ({ message }) => (
    <div className="flex justify-end">
        <div className=" bg-[#F8F8F8] py-4 px-8 rounded-xl text-[#2F2357] max-w-[78%]">{message}</div>
    </div>
)

export default function MessageHistory({ chatMessages }) {
    return (
        <div className="flex flex-col gap-[clamp(10px,1.5vh,24px)] text-[clamp(14px,1.2vw,18px)] px-[clamp(8px,1vw,16px)] font-medium">
            {chatMessages.map(({ from, message }, index) => (
                from === "user" ?
                    <UserMessage key={index} message={message} /> :
                    <AgentMessage key={index} message={message} />
            ))}
        </div>
    )
}