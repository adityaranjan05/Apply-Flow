import { BriefcaseBusiness, ChartNoAxesColumnIncreasing, Home, LayoutGrid } from "lucide-react";
import { NavLink } from "react-router";

const pages = {
  "/": "Dashboard",
  "/applications": "Applications",
  "/kanban": "Kanban Board",
  "/analytics": "Analytics",
};

const logos = {
  "/" : <Home />,
  "/applications" : <BriefcaseBusiness />,
  "/kanban" : <LayoutGrid />,
  "/analytics" : <ChartNoAxesColumnIncreasing />,
}

function Sidebar() {
  return (
    <aside className="px-3 py-4 shrink-0 h-screen">
      <nav className="bg-[#191C23] border border-[#3A3F4B] px-5 py-6 w-64 h-full flex flex-col rounded-2xl shadow-lg">
        <div className="flex gap-3 w-full justify-center h-fit items-center shrink-0">
          <div className="h-10 w-10 rounded-lg bg-[#292D37] border border-[#3A3F4B] flex items-center justify-center">
            <BriefcaseBusiness size={20} className="text-[#F26A35]" />
          </div>

          <h1 className="text-[#F1F2F4] text-2xl font-semibold selection:bg-[#F26A35]/50">ApplyFlow</h1>
        </div>

        <div className="flex flex-col gap-2 mt-10 w-full selection:bg-[#F26A35]/50 selection:text-[#F1F2F4]/90">
          {Object.entries(pages).map(([path, title]) => {
            return (
              <NavLink
                to={path}
                key={path}
                end={path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-colors duration-200  ${
                    isActive
                      ? "bg-gradient-to-r from-[#F26A35] to-[#F26A35] text-[#F1F2F4]  hover:from-[#F26A35] hover:to-[#F26A35]"
                      : "text-[#A8AFBD] hover:bg-[#303541] hover:text-[#F1F2F4]"
                  }`
                }
              >
                {logos[path]}{title}
              </NavLink>
            );
          })}
          {/* <NavLink
                        to="/"
                        end
                        className={({ isActive }) => 
                            `flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-colors duration-200 ${
                                isActive 
                                    ? "bg-gradient-to-r from-[#F26A35] to-[#F26A35] text-[#F1F2F4]  hover:from-[#F26A35] hover:to-[#F26A35]" 
                                    : "text-[#A8AFBD] hover:bg-[#303541] hover:text-[#F1F2F4]"
                            }`
                        }
                    >
                        Dashboard
                    </NavLink>
                    <NavLink
                        to="/applications"
                        end={false}
                        className={({ isActive }) => 
                            `flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-colors duration-200 ${
                                isActive 
                                    ? "bg-gradient-to-r from-[#F26A35] to-[#F26A35] text-[#F1F2F4]  hover:from-[#F26A35] hover:to-[#F26A35]" 
                                    : "text-[#A8AFBD] hover:bg-[#303541] hover:text-[#F1F2F4]"
                            }`
                        }
                    >
                        Applications
                    </NavLink>
                    <NavLink
                        to="/kanban"
                        className={({ isActive }) => 
                            `flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-colors duration-200 ${
                                isActive 
                                    ? "bg-gradient-to-r from-[#F26A35] to-[#F26A35] text-[#F1F2F4]  hover:from-[#F26A35] hover:to-[#F26A35]" 
                                    : "text-[#A8AFBD] hover:bg-[#303541] hover:text-[#F1F2F4]"
                            }`
                        }
                    >
                        Kanban Board
                    </NavLink>
                    <NavLink
                        to="/analytics"
                        className={({ isActive }) => 
                            `flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-colors duration-200 ${
                                isActive 
                                    ? "bg-gradient-to-r from-[#F26A35] to-[#F26A35] text-[#F1F2F4]  hover:from-[#F26A35] hover:to-[#F26A35]" 
                                    : "text-[#A8AFBD] hover:bg-[#303541] hover:text-[#F1F2F4]"
                            }`
                        }
                    >
                        Analytics
                    </NavLink> */}
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;
