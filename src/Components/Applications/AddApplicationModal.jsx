import { BriefcaseBusiness, Plus, X } from "lucide-react"
import { useState, useContext } from "react"
import ApplicationContext from "../../context/ApplicationContext";

const AddApplicationModal = ( {onClose} ) => {
    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [appliedStatus, setAppliedStatus] = useState("");
    const [appliedDate, setAppliedDate] = useState("");
    const [interviewDate, setInterviewDate] = useState("");
    const [notes, setNotes] = useState("");

    const { addApplication } = useContext(ApplicationContext);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        const application = {
            company: company,
            role: role,
            status: appliedStatus,
            appliedDate: appliedDate,
            interviewDate: appliedStatus === "Interview" ? interviewDate : null,
            notes: notes,
        }
        addApplication(application);
        onClose();
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300"
        >
            <div
                className="w-full max-w-xl bg-[#292D37] border border-[#3A3F4B] rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-300"
            >
                <div
                    className="flex justify-between items-center"
                >
                    <div
                        className="flex gap-5"
                    >
                        <div
                            className="p-3 rounded-xl bg-[#F26A35]/10 border border-[#F26A35]/20"
                        >
                            <BriefcaseBusiness className="w-7 h-7 text-[#F26A35] drop-shadow-md drop-shadow-[#F26A35]/70" />
                        </div>
                        <div
                            className="flex flex-col"
                        >
                            <p
                                className="text-[#F1F2F4] text-2xl font-semibold"
                            >
                                Add New Application
                            </p>
                            <p
                                className="text-[#A8AFBD] text-sm"
                            >
                                Track your job application details
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="cursor-pointer p-1 rounded-lg border border-[#303541] text-[#F1F2F4]/70 hover:border-[#F26A35] hover:text-[#F1F2F4] hover:bg-[#303541] transition-colors"
                        onClick={onClose}
                    >
                        <X size={18} />
                    </button>
                </div>
                <div className="border-t border-[#3A3F4B] mt-4 -mx-6"></div>
                <form className="mt-4" onSubmit={handleSubmit}>
                    <div
                        className="grid grid-cols-2 gap-5"
                    >
                        <div className="flex flex-col gap-2">
                            <label className="text-[#F1F2F4]/90" htmlFor="company">
                                Company
                            </label>
                            <input 
                                type="text"
                                id="company"
                                className="py-2 px-4 text-sm flex-1 border border-[#3A3F4B] rounded-lg text-[#F1F2F4]/80 focus:outline-none focus:ring-0 focus:ring-[#F26A35]/20 focus:border-[#F26A35] hover:border-[#3A3F4B]"
                                onChange={(e) => setCompany(e.target.value)}
                                value={company}
                                required
                            >
                            </input>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-[#F1F2F4]/90" htmlFor="role">
                                Role
                            </label>
                            <input 
                                type="text"
                                id="role"
                                className="py-2 px-4 text-sm flex-1 border border-[#3A3F4B] rounded-lg text-[#F1F2F4]/80 focus:outline-none focus:ring-0 focus:ring-[#F26A35]/20 focus:border-[#F26A35] hover:border-[#3A3F4B]"
                                onChange={(e) => setRole(e.target.value)}
                                value={role}
                                required
                            >
                            </input>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-[#F1F2F4]/90" htmlFor="applied-status">
                                Applied Status
                            </label>
                            <select
                                id="applied-status"
                                className="py-2 px-4 text-sm flex-1 border border-[#3A3F4B] rounded-lg text-[#F1F2F4]/80 focus:outline-none focus:ring-0 focus:ring-[#F26A35]/20 focus:border-[#F26A35] hover:border-[#3A3F4B]"
                                onChange={(e) => setAppliedStatus(e.target.value)}
                                value={appliedStatus}
                                required
                            >
                                <option value="" disabled className="bg-[#303541] text-[#A8AFBD] scheme-dark">Select application status</option>
                                <option
                                    value="Applied"
                                    className="text-[#F1F2F4] bg-[#303541]"
                                >
                                    Applied
                                </option>
                                <option 
                                    value="Assessment"
                                    className="text-[#F1F2F4] bg-[#303541]"
                                >
                                    Assessment
                                </option>
                                <option 
                                    value="Interview"
                                    className="text-[#F1F2F4] bg-[#303541]"
                                >
                                    Interview
                                </option>
                                <option 
                                    value="Offer"
                                    className="text-[#F1F2F4] bg-[#303541]"
                                >
                                    Offer
                                </option>
                                <option 
                                    value="Rejected"
                                    className="text-[#F1F2F4] bg-[#303541]"
                                >
                                    Rejected
                                </option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-[#F1F2F4]/90" htmlFor="applied-date">
                                Applied Date
                            </label>
                            <input 
                                id="applied-date"
                                type="date"
                                className="py-2 px-4 text-sm flex-1 border border-[#3A3F4B] rounded-lg text-[#F1F2F4]/80 focus:outline-none focus:ring-0 focus:border-[#F26A35] hover:border-[#3A3F4B] outline-none transition-all duration-200 focus:ring-[#F26A35]/20 scheme-dark"
                                onClick={(e) => e.target.showPicker()}
                                onChange={(e) => setAppliedDate(e.target.value)}
                                value={appliedDate}
                                required
                            >
                            </input>
                        </div>
                    </div>
                    {appliedStatus === "Interview" && (
                        <div className="flex flex-col gap-2 mt-4">
                            <label className="text-[#F1F2F4]/90" htmlFor="interview-date">
                                Interview Date
                            </label>
                            <input 
                                id="interview-date"
                                type="date"
                                className="py-2 px-4 text-sm flex-1 border border-[#3A3F4B] rounded-lg text-[#F1F2F4]/80 focus:outline-none focus:ring-0 focus:border-[#F26A35] hover:border-[#3A3F4B] outline-none transition-all duration-200 focus:ring-[#F26A35]/20 scheme-dark"
                                onClick={(e) => e.target.showPicker()}
                                onChange={(e) => setInterviewDate(e.target.value)}
                                value={interviewDate}
                                required
                            >
                            </input>
                        </div>
                    )}
                    <div className="flex flex-col gap-2 mt-5">
                        <label htmlFor="notes" className="text-[#F1F2F4]/90">
                            Notes
                        </label>
                        <textarea
                            id="notes"
                            placeholder="Add any notes about this application..."
                            rows={3}
                            className="py-2 px-4 text-sm flex-1 border border-[#3A3F4B] rounded-lg text-[#F1F2F4]/80 focus:outline-none focus:ring-0 focus:ring-[#F26A35]/20 focus:border-[#F26A35] resize-none overflow-y-auto scrollbar-thin scrollbar-track-[#292D37] scrollbar-thumb-[#303541] hover:border-[#3A3F4B]"
                            onChange={(e) => setNotes(e.target.value)}
                            value={notes}
                        />
                    </div>
                    <div className="border-t border-[#3A3F4B] mt-4 -mx-6"></div>
                    <div className="flex gap-5 items-center justify-end mt-4">
                        <button
                            type="button"
                            className="border border-[#3A3F4B] text-[#F1F2F4] px-4 py-2 rounded-lg"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 bg-linear-to-r from-[#F26A35] to-[#F26A35] hover:from-[#F26A35] hover:to-[#F26A35] text-[#F1F2F4] font-medium shadow-lg shadow-orange-500/20 cursor-pointer selection:bg-[#F26A35]/50"
                        >
                            <Plus />
                            Add Application
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddApplicationModal