import { KeyboardArrowDown } from "@mui/icons-material"
import { useState, useRef } from "react"

const FilterField = ({ name, placeholder, options }) => {

    const [selectedOption, setSelectedOption] = useState("");

    const conditionalTextColor = selectedOption ? "" : "text-[#919191]";
    const selectFieldRef = useRef(null);

    return (
        <div className="flex flex-col gap-[clamp(8px,1.4vh,16px)]">
            <div className="text-[clamp(14px,1vw,16px)]">{name}</div>
            <div
                className="flex border-[1.2px] border-[#E7E7ED] rounded-lg p-[clamp(8px,1.2vh,12px)]"
                onClick={() => {
                    console.log(selectFieldRef);
                    selectFieldRef.current?.focus();
                }}
            >
                <select
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    ref={selectFieldRef}
                    className={`appearance-none outline-none flex-1 min-w-0 ${conditionalTextColor} cursor-pointer`}
                >
                    <option value="" disabled hidden>{placeholder}</option>
                    {
                        options?.map((option) => (
                            <option value={option}>{option}</option>
                        ))
                    }
                </select>
                <div><KeyboardArrowDown sx={{ fontSize: "clamp(20px,2.2vh,32px)", cursor: "auto" }} /></div>
            </div>
        </div>
    )
}

export default function FilterOptions({ title, fieldData }) {

    return (
        <div className="flex flex-col gap-[clamp(10px,2vh,30px)]">
            <div className="text-[clamp(18px,1.4vw,28px)]">{title}</div>
            <div className="flex flex-col gap-8 rounded-xl border-[1.2px] border-[#E7E7ED] p-[clamp(12px,3vh,40px)]">
                {
                    fieldData.map(({ field, placeholder, options }) => (
                        <FilterField name={field} placeholder={placeholder} options={options} />
                    ))
                }
            </div>
        </div>
    )
}