import FilterOptions from "./FilterOptions";
import { Scrollbar } from "react-scrollbars-custom";

// const companyProfileFields = [
//     {
//         field: "Company Headcount",
//         placeholder: "1-10..",
//         options: ["1-10", "11-50", "51-200", "201-500", "500+"],
//     },
//     {
//         field: "Company HQ Locations",
//         placeholder: "India..",
//         options: ["India", "USA", "UK", "Singapore", "Germany"],
//     },
//     {
//         field: "Revenue range",
//         placeholder: "50L-1Cr..",
//         options: ["<50L", "50L-1Cr", "1Cr-10Cr", "10Cr-100Cr", "100Cr+"],
//     },
// ];

// const prospectProfileFields = [
//     {
//         field: "Department",
//         placeholder: "Search department..",
//         options: ["Engineering", "Sales", "Marketing", "Finance", "HR"],
//     },
//     {
//         field: "Job Title",
//         placeholder: "Select job..",
//         options: ["Software Engineer", "Product Manager", "Sales Executive", "Data Analyst"],
//     },
// ];

// const advancedFilterFields = [
//   {
//     field: "Company names to exclude",
//     placeholder: "Select companies",
//     options: ["Google", "Amazon", "Infosys", "TCS"],
//   },
//   {
//     field: "Company names",
//     placeholder: "Select companies",
//     options: ["Microsoft", "Accenture", "Wipro", "IBM"],
//   },
// ];


export default function FilterPanel({ formFields, setFormFields, submitButtonClicked }) {
    return (
        <Scrollbar
            style={{ width: "45%" }}
            trackYProps={{ style: { width: "clamp(6px,0.6vw,12px)", height: "52%", borderRadius: "100px", marginRight: "clamp(6px,1vw,12px)", marginTop: "18%" } }}
        >
            <div className="flex flex-col gap-[clamp(12px,3.4vh,56px)] py-[clamp(12px,2vh,40px)] px-[clamp(12px,1.8vw,50px)]">
                <div>
                    <div className="font-medium text-[clamp(20px,2.2vw,36px)] mb-[clamp(6px,1vh,12px)]">
                        Let’s define your
                        <span className="text-transparent bg-gradient-to-r from-[#FFC835] to-[#FFA81C] bg-clip-text ml-2">
                            targets
                        </span>
                    </div>
                    <div className="text-[#6F6F6F] text-[clamp(13px,1vw,16px)] mb-[clamp(6px,1vh,8px)]">
                        Focus on the most relevant fields to shape your ICP — all fields are optional
                    </div>
                </div>

                <FilterOptions
                    title="Company Profile"
                    sectionKey="companyProfileFields"
                    fieldData={formFields.companyProfileFields}
                    setFormFields={setFormFields}
                    submitButtonClicked={submitButtonClicked}
                />
                <FilterOptions
                    title="Prospect Profile"
                    sectionKey="prospectProfileFields"
                    fieldData={formFields.prospectProfileFields}
                    setFormFields={setFormFields}
                    submitButtonClicked={submitButtonClicked}
                />
                <FilterOptions
                    title="Advanced Filters"
                    sectionKey="advancedFilterFields"
                    fieldData={formFields.advancedFilterFields}
                    setFormFields={setFormFields}
                    submitButtonClicked={submitButtonClicked}
                />
            </div>
        </Scrollbar>
    );
}
