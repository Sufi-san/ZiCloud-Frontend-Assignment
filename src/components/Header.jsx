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
        <div className="flex flex-col items-center gap-[clamp(4px,0.6vw,10px)] px-[clamp(2px,0.3vw,6px)] cursor-pointer pt-[clamp(6px,1vh,16px)]">
            <div className={`py-[clamp(2px,0.5vh,6px)] w-[clamp(40px,10vw,180px)] rounded-lg ${backgroundColorStyle}`} ></div>
            <div className={`font-semibold text-[clamp(12px,1vw,16px)] leading-[clamp(16px,2vw,24px)] ${sectionNameColorStyle}`}>{sectionName}</div>
        </div>
    )
}

export default function Header({
    activeFormSection, listTitle, onListTitleChange, formSectionList, formFields, onSubmitButtonClick
}) {

    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const completedSections = sectionOrderMap[activeFormSection];

    console.log(formFields);

    return (
        <div className="flex h-[11%] py-[clamp(2px,0.5vh,8px)] px-[clamp(12px,2vw,40px)] items-center justify-between border-b-[1.2px] border-[#E7E7ED]">
            <div>
                <div className="flex gap-4">
                    <button className="border border-[#E7E7ED] rounded-lg p-[clamp(6px,0.8vw,12px)] cursor-pointer">
                        <KeyboardArrowLeft sx={{ color: "#888A97", fontSize: "clamp(20px,2vw,26px)" }} />
                    </button>

                    <div className="text-[clamp(16px,1.2vw,20px)] w-[clamp(120px,20vw,200px)]">
                        {
                            isEditingTitle ?
                                <input
                                    className="border border-[#E7E7ED] h-full w-full px-[clamp(6px,0.8vw,12px)]"
                                    value={listTitle}
                                    onChange={(e) => onListTitleChange(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") setIsEditingTitle(false);
                                    }}
                                    onBlur={() => setIsEditingTitle(false)}
                                    autoFocus
                                /> :
                                <div
                                    className="flex items-center gap-[clamp(4px,0.5vw,8px)] h-full border border-[#E7E7ED] rounded-lg px-[clamp(6px,0.8vw,12px)] py-[clamp(2px,0.5vh,6px)]"
                                    onClick={() => setIsEditingTitle(true)}
                                >
                                    <div className="truncate text-ellipsis w-full  ">{listTitle}</div>
                                    <DriveFileRenameOutline sx={{ fontSize: "clamp(20px,2vw,28px)" }} />
                                </div>
                        }
                    </div>
                </div>
            </div>


            <ul className="flex justify-end pl-[clamp(8px,2vw,40px)] pr-[clamp(8px,2vw,64px)] gap-[4px]">
                {formSectionList.map((sectionName, index) => (
                    <li key={sectionName}>
                        <SectionHighlighter
                            sectionName={sectionName}
                            isCompleted={index <= completedSections}
                        />
                    </li>
                ))}
            </ul>


            <div className="font-semibold text-[clamp(10px,1vw,18px)]">
                <div className="flex gap-[clamp(12px,2vw,32px)]">
                    <button className="text-[#4F4F4F] text-[clamp(14px,1vw,16px)] cursor-pointer">Save</button>
                    <button
                        className="px-[clamp(10px,1.2vw,24px)] py-[clamp(4px,1vw,12px)] bg-gradient-to-r from-[#FFE74E] to-[#FFA81C] text-white rounded-md cursor-pointer"
                        onClick={() => {
                            onSubmitButtonClick();
                            let resultString = "";
                            let showSummary = true;

                            Object.entries(formFields).forEach((entry) => {
                                if(!showSummary) return;

                                const formName = entry[0];
                                const formFields = entry[1];
                                resultString.concat(formName, ":");
                                
                                formFields.forEach((formField) => {
                                    if(!formField.selected) {
                                        showSummary = false;
                                        return;
                                    }
                                    resultString = resultString.concat(`\n ${formField.field}: ${formField.selected}`);
                                });
                                
                            });

                            if(!showSummary) return;
                            alert(resultString);
                        }}
                    >
                        Make Campaign
                    </button>
                </div>
            </div>
        </div>
    )
}
