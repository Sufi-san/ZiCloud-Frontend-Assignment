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
            <Icon sx={{ color: iconColor, fontSize: "clamp(22px,15vh,28px)" }} />
        </div>
    );
}

export default function Sidebar({ activePage, onPageChange, pageList }) {

    return (
        <div className="flex flex-col gap-[clamp(60px,16vh,160px)] px-10 py-[clamp(16px,12vh,48px)] bg-white overflow-y-auto h-screen">
            <div className="flex flex-col gap-[clamp(36px,10vh,70px)] items-center">
                <div className="flex flex-col gap-[clamp(26px,8vh,48px)] items-center">
                    <div className="w-[clamp(12px,5vh,30px)]">
                        <img src={osloIcon} className="w-full h-full object-contain" /> </div>
                    <div className="rounded-2xl overflow-clip w-[clamp(18px,9vh,40px)]">
                        <img src={profilePicture} className="w-full h-full object-cover" />
                    </div>
                </div>
                <ul className="flex flex-col gap-[clamp(18px,4vh,40px)] ">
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
            <ul className="flex flex-col justify-between gap-[clamp(18px,3vh,40px)] items-center">
                <li className="cursor-pointer" onClick={() => { console.log("Settings Clicked") }}>
                    <SettingsOutlined sx={{ color: "#807CA3", fontSize: "clamp(22px,15vh,28px)" }} />
                </li>
                <li className="cursor-pointer" onClick={() => { console.log("Logout Clicked") }}>
                    <LogoutOutlined sx={{ color: "#807CA3", fontSize: "clamp(22px,15vh,28px)" }} />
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