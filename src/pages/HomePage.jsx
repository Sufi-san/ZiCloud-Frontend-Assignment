import { Header, ChatWindow, FilterPanel } from "../components"
import { useState } from "react";

const formSectionNames = ["Who", "What/Why", "Where", "When"];

const defaultFormFields = {
    companyProfileFields: [
        {
            field: "Company Headcount",
            placeholder: "1-10..",
            options: ["1-10", "11-50", "51-200", "201-500", "500+"],
            selected: ""
        },
        {
            field: "Company HQ Locations",
            placeholder: "India..",
            options: ["India", "USA", "UK", "Singapore", "Germany"],
            selected: ""
        },
        {
            field: "Revenue range",
            placeholder: "50L-1Cr..",
            options: ["<50L", "50L-1Cr", "1Cr-10Cr", "10Cr-100Cr", "100Cr+"],
            selected: ""
        },
    ],
    prospectProfileFields: [
        {
            field: "Department",
            placeholder: "Search department..",
            options: ["Engineering", "Sales", "Marketing", "Finance", "HR"],
            selected: ""
        },
        {
            field: "Job Title",
            placeholder: "Select job..",
            options: ["Software Engineer", "Product Manager", "Sales Executive", "Data Analyst"],
            selected: ""
        },
    ],
    advancedFilterFields: [
        {
            field: "Company names to exclude",
            placeholder: "Select companies",
            options: ["Google", "Amazon", "Infosys", "TCS"],
            selected: ""
        },
        {
            field: "Company names",
            placeholder: "Select companies",
            options: ["Microsoft", "Accenture", "Wipro", "IBM"],
            selected: ""
        },
    ]
};

export default function HomePage() {

    const [listTitle, setListTitle] = useState("Untitled List");
    const [activeFormSection, setActiveFormSection] = useState("Who");
    const [submitButtonClicked, setSubmitButtonClicked] = useState(false);
    const [formFields, setFormFields] = useState(defaultFormFields);

    return (
        <div className="h-full">
            <Header
                activeFormSection={activeFormSection}
                listTitle={listTitle}
                onListTitleChange={(nextTitle) => setListTitle(nextTitle)}
                formSectionList={formSectionNames}
                formFields={formFields}
                onSubmitButtonClick={() => setSubmitButtonClicked(true)}
            />
            <div className="flex h-[89%] ">
                <ChatWindow />
                <FilterPanel formFields={formFields} setFormFields={setFormFields} submitButtonClicked={submitButtonClicked}/>
            </div>
        </div>
    )
}