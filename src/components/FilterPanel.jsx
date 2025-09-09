import FilterOptions from "./FilterOptions";
import { Scrollbar } from "react-scrollbars-custom";

const companyProfileFields = [
    {
        field: "Company Headcount",
        placeholder: "1-10..",
        options: ["1-10", "11-50", "51-200", "201-500", "500+"],
    },
    {
        field: "Company HQ Locations",
        placeholder: "India..",
        options: ["India", "USA", "UK", "Singapore", "Germany"],
    },
    {
        field: "Revenue range",
        placeholder: "50L-1Cr..",
        options: ["<50L", "50L-1Cr", "1Cr-10Cr", "10Cr-100Cr", "100Cr+"],
    },
];

const prospectProfileFields = [
    {
        field: "Department",
        placeholder: "Search department..",
        options: ["Engineering", "Sales", "Marketing", "Finance", "HR"],
    },
    {
        field: "Job Title",
        placeholder: "Select job..",
        options: ["Software Engineer", "Product Manager", "Sales Executive", "Data Analyst"],
    },
];


export default function FilterPanel() {
    return (
        <Scrollbar
            style={{ width: "45%" }}
            trackYProps={{ style: { width: "1.8%", height: "52%", borderRadius: "100px", marginRight: "2.2%", marginTop: "23%"} }}
        >
            <div className="flex flex-col gap-10 py-14 px-10">
                <div>
                    <div className="font-medium text-3xl mb-2">
                        Let’s define your
                        <span className="text-transparent bg-gradient-to-r from-[#FFC835] to-[#FFA81C] bg-clip-text ml-2">
                            targets
                        </span>
                    </div>
                    <div className="text-[#6F6F6F] mb-1">
                        Focus on the most relevant fields to shape your ICP — all fields are optional
                    </div>
                </div>
                <FilterOptions title="Company Profile" fieldData={companyProfileFields} />
                <FilterOptions title="Prospect Profile" fieldData={prospectProfileFields} />
            </div>
        </Scrollbar>
    )
}