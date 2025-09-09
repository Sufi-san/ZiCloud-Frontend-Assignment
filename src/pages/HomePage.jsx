import { Header, ChatWindow, FilterPanel } from "../components"
import { useState } from "react";

const formSectionNames = ["Who", "What/Why", "Where", "When"];

export default function HomePage() {

    const [listTitle, setListTitle] = useState("Untitled List");
    const [activeFormSection, setActiveFormSection] = useState("Who");

    return (
        <div className="h-full">
            <Header
                activeFormSection={activeFormSection}
                listTitle={listTitle}
                onListTitleChange={(nextTitle) => setListTitle(nextTitle)}
                formSectionList={formSectionNames}
            />
            <div className="flex h-[89%] ">
                <ChatWindow />
                <FilterPanel />
            </div>
        </div>
    )
}