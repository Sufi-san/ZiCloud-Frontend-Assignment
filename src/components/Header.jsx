import { KeyboardArrowLeft, DriveFileRenameOutline } from "@mui/icons-material";
import { useState } from "react";

const sectionOrderMap = {
    "Who": 0,
    "What/Why": 1,
    "Where": 2,
    "When": 3
}

const SectionHighlighter = ({ sectionName, isCompleted }) => {
    const backgroundColorStyle = !isCompleted ? "bg-[#E1E1E1]" : "bg-gradient-to-r from-[#FFC835] to-[#FFA81C]";
    const sectionNameColorStyle =
        !isCompleted ? "text-[#606060]" : `${backgroundColorStyle} text-transparent bg-clip-text`;

    return (
        <div className="flex flex-col items-center gap-2 px-1.5 cursor-pointer pt-4">
            <div className={`py-1 w-full rounded-lg ${backgroundColorStyle}`} ></div>
            <div className={`font-semibold leading-[28px] ${sectionNameColorStyle}`}>{sectionName}</div>
        </div>
    )
}

export default function Header({
    activeFormSection, listTitle, onListTitleChange, formSectionList
}) {

    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const completedSections = sectionOrderMap[activeFormSection];

    return (
        <div className="flex h-[11%] py-1 px-10 items-center justify-between border-b-[1.2px] border-[#E7E7ED]">
            <div>
                <div className="flex gap-4">
                    <button className="border-[1.2px] border-[#E7E7ED] rounded-lg p-3 cursor-pointer">
                        <KeyboardArrowLeft sx={{ color: "#888A97", fontSize: "26px" }} />
                    </button>

                    <div className="text-xl w-46">
                        {
                            isEditingTitle ?
                                <input
                                    className="border-[1px] border-[#E7E7ED] h-full w-full px-4"
                                    value={listTitle}
                                    onChange={(e) => onListTitleChange(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") setIsEditingTitle(false);
                                    }}
                                    onBlur={() => setIsEditingTitle(false)}
                                    autoFocus
                                /> :
                                <div
                                    className="flex items-center gap-2 h-full border-[1.2px] border-[#E7E7ED] rounded-lg px-3 py-1 "
                                    onClick={() => setIsEditingTitle(true)}
                                >
                                    <div className="truncate text-ellipsis w-full  ">{listTitle}</div>
                                    <DriveFileRenameOutline sx={{ fontSize: "28px" }} />
                                </div>
                        }
                    </div>
                </div>
            </div>

            
                <ul className="flex w-[60%] justify-end pr-16 sm:pr-8">
                    {formSectionList.map((sectionName, index) => (
                        <li key={sectionName} className="w-[22%]">
                            <SectionHighlighter
                                sectionName={sectionName}
                                isCompleted={index <= completedSections}
                            />
                        </li>
                    ))}
                </ul>
            

            <div className="font-semibold text-lg">
                <div className="flex gap-8">
                    <button className="text-[#4F4F4F] cursor-pointer">Save</button>
                    <button className="px-6 py-3 bg-gradient-to-r from-[#FFE74E] to-[#FFA81C] text-white rounded-md cursor-pointer">
                        Make Campaign
                    </button>
                </div>
            </div>
        </div>
    )
}
