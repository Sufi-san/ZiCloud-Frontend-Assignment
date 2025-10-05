import { KeyboardArrowDown } from "@mui/icons-material"
import { useState, useRef } from "react"

const FilterField = ({ name, placeholder, options, value, onChange, submitButtonClicked }) => {
    const conditionalTextColor = value ? "" : "text-[#919191]";
    const selectFieldRef = useRef(null);

    return (
        <div className="flex flex-col gap-[clamp(8px,1.4vh,16px)]">
            <div className="text-[clamp(14px,1vw,16px)]">{name}</div>
            <div
                className="flex border-[1.2px] border-[#E7E7ED] rounded-lg p-[clamp(8px,1.2vh,12px)]"
                onClick={() => selectFieldRef.current?.focus()}
            >
                <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    ref={selectFieldRef}
                    className={`appearance-none outline-none flex-1 min-w-0 ${conditionalTextColor} cursor-pointer`}
                >
                    <option value="" disabled hidden>{placeholder}</option>
                    {options?.map((option, i) => (
                        <option key={i} value={option}>{option}</option>
                    ))}
                </select>
                <div>
                    <KeyboardArrowDown sx={{ fontSize: "clamp(20px,2.2vh,32px)", cursor: "auto" }} />
                </div>
            </div>
            {!value && submitButtonClicked &&
                <div className="text-sm text-red-500">
                    Please select a value for above field
                </div>
            }
        </div>
    );
};


export default function FilterOptions({ title, sectionKey, fieldData, setFormFields, submitButtonClicked }) {
    return (
        <div className="flex flex-col gap-[clamp(10px,2vh,30px)]">
            <div className="text-[clamp(18px,1.4vw,28px)]">{title}</div>
            <div className="flex flex-col gap-8 rounded-xl border-[1.2px] border-[#E7E7ED] p-[clamp(12px,3vh,40px)]">
                {fieldData.map((field, index) => (
                    <FilterField
                        key={index}
                        name={field.field}
                        placeholder={field.placeholder}
                        options={field.options}
                        value={field.selected}
                        submitButtonClicked={submitButtonClicked}
                        onChange={(newValue) => {
                            setFormFields((prev) => {
                                const updated = { ...prev };
                                updated[sectionKey] = [...prev[sectionKey]];
                                updated[sectionKey][index] = {
                                    ...updated[sectionKey][index],
                                    selected: newValue,
                                };
                                return updated;
                            });
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
