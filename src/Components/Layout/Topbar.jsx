import { Bell } from "lucide-react";
import { useLocation } from "react-router";

const pageTitles = {
    "/" : "Dashboard",
    "/applications" : "Applications",
    "/kanban" : "Kanban Board",
    "/analytics" : "Analytics",
}

function Topbar () {
    const location = useLocation();
    const title = pageTitles[location.pathname] || "Application Details";

    return (
        <header
            className="px-3 pr-4 pt-4 pb-4 shrink-0"
        >
            <div
                className="bg-[#292D37] border border-[#3A3F4B] px-5 py-3 rounded-xl flex justify-between"
            >
                <div>
                    <h1
                        className="text-sm text-[#F1F2F4] selection:bg-[#F26A35]/50"
                    >
                        {title}
                    </h1>
                    <p
                        className="text-sm text-[#A8AFBD] selection:bg-[#F26A35]/50 selection:text-[#F1F2F4]/80"
                    >
                        Welcome back! Here's your application overview.
                    </p>
                </div>
                <div
                    className="flex gap-4 items-center"
                >
                    <button
                        className="p-2 rounded-xl bg-[#303541] text-[#A8AFBD] hover:bg-[#303541] hover:text-[#F1F2F4] transition-colors duration-200 cursor-pointer"
                        aria-label="Notifications"
                    >
                        <Bell  size={20}/>
                    </button>
                    <button 
                        className="h-9 w-9 rounded-full bg-[#F26A35] hover:bg-[#D95729] text-[#F1F2F4] hover:text-[#F1F2F4] flex items-center justify-center font-semibold transition-colors cursor-pointer selection:bg-[#F26A35]/50"
                    >
                        A
                    </button>
                </div>
            </div>
        </header>
    )
}
export default Topbar;