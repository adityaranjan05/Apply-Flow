import { BriefcaseBusiness, Plus } from "lucide-react";

function WelcomeSection ({ onAddClick }) {
    return (
        <div
            className="flex justify-between bg-[#292D37]/70 backdrop-blur-2xl border border-[#F26A35]/15 rounded-2xl px-5 py-7"
        >
            <div
                className="flex gap-5"
            >
                <span
                    className="bg-[#F26A35]/10 backdrop-blur-4xl rounded-2xl border border-[#F26A35]/30 p-4 flex items-center justify-center"
                >
                    <BriefcaseBusiness className="text-[#F26A35] h-10 w-10" />
                </span>
                <span
                    className="flex flex-col justify-center"
                >
                    <p
                        className="text-[#F1F2F4] text-3xl font-semibold selection:bg-[#F26A35]/50"
                    >
                        Good morning, Aditya!
                    </p>
                    <p
                        className="text-[#A8AFBD] text-sm leading-loose selection:bg-[#F26A35]/50"
                    >
                        Let's keep up the momentum. You've got this!
                    </p>
                </span>
            </div>
            <div
                className="flex items-center"
            >
                <button
                    className="flex items-center gap-2 px-5 py-3 rounded-xl transition-all duration-300 bg-linear-to-r from-[#F26A35] to-[#F26A35] hover:from-[#F26A35] hover:to-[#F26A35] text-white font-medium shadow-lg shadow-indigo-500/20 cursor-pointer selection:bg-[#F26A35]/50"
                    onClick={onAddClick}
                >
                    <Plus size={20} />
                    <span>
                        Add Application
                    </span>
                </button>
            </div>
        </div>
    )
}

export default WelcomeSection;