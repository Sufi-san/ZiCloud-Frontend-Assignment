import { Sidebar } from "./components";
import { HomePage } from "./pages";
import { useState } from "react";

const PageWrapper = ({ children }) => (
  <div className="h-screen w-full p-6 bg-gray-50 ">
    <div className="h-full rounded-xl border-[#E7E7ED] border-[1.2px] bg-white">
      {children}
    </div>
  </div>
);

const pageNames = ["home", "rocket", "edit", "people", "chart", "mail"];

export default function App() {

  const [activePage, setActivePage] = useState("home");

  return (
    <div className="flex">
      <Sidebar
        pageList={pageNames}
        activePage={activePage}
        onPageChange={(nextPage) => setActivePage(nextPage)}
      />
      <PageWrapper>
        {getPageComponent(activePage)}
      </PageWrapper>
    </div>
  );

}

// can replace this setup with react-router in a full-fledged app
function getPageComponent(pageName) {
  if (pageName === "home") return <HomePage />;
  else
    return (
      <div className="flex items-center justify-center h-full text-4xl font-bold">
        <div>Sorry !! This section is still under development.</div>
      </div>
    );
}
