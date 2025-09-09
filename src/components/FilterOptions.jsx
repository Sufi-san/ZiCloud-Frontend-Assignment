import { KeyboardArrowDown } from "@mui/icons-material"
import { useState, useRef } from "react"

const FilterField = ({ name, placeholder, options }) => {

    const [selectedOption, setSelectedOption] = useState("");

    const conditionalTextColor = selectedOption ? "" : "text-[#919191]";
    const selectFieldRef = useRef(null);

    return (
        <div className="flex flex-col gap-6">
            <div>{name}</div>
            <div
                className="flex border-[1.2px] border-[#E7E7ED] rounded-lg p-3 cursor-pointer"
                onClick={() => {
                    console.log(selectFieldRef);
                    selectFieldRef.current?.focus();
                }}
            >
                <select
                    value={selectedOption}
                    onChange={(e) => setSelectedOption(e.target.value)}
                    ref={selectFieldRef}
                    className={`appearance-none w-[95%] ${conditionalTextColor}`}
                >
                    <option value="" disabled hidden>{placeholder}</option>
                    {
                        options?.map((option) => (
                            <option value={option}>{option}</option>
                        ))
                    }
                </select>
                <div><KeyboardArrowDown sx={{ fontSize: "32px" }} /></div>
            </div>
        </div>
    )
}

export default function FilterOptions({ title, fieldData }) {

    return (
        <div className="flex flex-col gap-6">
            <div className="text-2xl">{title}</div>
            <div className="flex flex-col gap-8 rounded-xl border-[1.2px] border-[#E7E7ED] p-8">
                {
                    fieldData.map(({ field, placeholder, options }) => (
                        <FilterField name={field} placeholder={placeholder} options={options} />
                    ))
                }
            </div>
        </div>
    )
}