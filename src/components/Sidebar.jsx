import { osloIcon, profilePicture } from "../assets";
import {
    HomeOutlined, Home, RocketLaunchOutlined, RocketLaunch, EditNoteOutlined, EditNote, PeopleAltOutlined, PeopleAlt, PieChartOutlined, PieChart, EmailOutlined, Email, LogoutOutlined, SettingsOutlined
} from "@mui/icons-material";

const NavIcon = ({ pageName, isActivePage, onPageChange }) => {

    const Icon = getRespectiveIcon(pageName, !isActivePage);
    const iconColor = isActivePage ? "#FFBD58" : "#807CA3";

    return (
        <div
            className="cursor-pointer"
            onClick={() => onPageChange(pageName)}
        >
            <Icon sx={{ color: iconColor, fontSize: "28px" }} />
        </div>
    );
}

export default function Sidebar({ activePage, onPageChange, pageList }) {

    return (
        <div className="flex flex-col gap-40 px-8 py-12 bg-white overflow-scroll h-screen">
            <div className="flex flex-col gap-16 items-center">
                <div className="flex flex-col gap-12 items-center">
                    <div><img src={osloIcon} /></div>
                    <div className="rounded-2xl overflow-clip"><img src={profilePicture} /></div>
                </div>
                <ul className="flex flex-col gap-10 ">
                    {
                        pageList.map((pageName, index) =>
                            <li key={index}>
                                <NavIcon
                                    pageName={pageName}
                                    isActivePage={pageName === activePage}
                                    onPageChange={onPageChange}
                                />
                            </li>)
                    }
                </ul>
            </div>
            <ul className="flex flex-col justify-between gap-10 items-center">
                <li className="cursor-pointer" onClick={() => {console.log("Settings Clicked") }}>
                    <SettingsOutlined sx={{ color: "#807CA3", fontSize: "28px" }} />
                </li>
                <li className="cursor-pointer" onClick={() => {console.log("Logout Clicked")}}>
                    <LogoutOutlined sx={{ color: "#807CA3", fontSize: "28px" }} />
                </li>
            </ul>
        </div>
    );
}

function getRespectiveIcon(iconName, isOutLined) {
    switch (iconName) {
        case "home": {
            return (isOutLined) ? HomeOutlined : Home
        }
        case "rocket": {
            return (isOutLined) ? RocketLaunchOutlined : RocketLaunch
        }
        case "edit": {
            return (isOutLined) ? EditNoteOutlined : EditNote
        }
        case "people": {
            return (isOutLined) ? PeopleAltOutlined : PeopleAlt
        }
        case "chart": {
            return (isOutLined) ? PieChartOutlined : PieChart
        }
        case "mail": {
            return (isOutLined) ? EmailOutlined : Email
        }
    }
}