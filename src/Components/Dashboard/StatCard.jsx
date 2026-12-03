const cardStyles = {
  "Total Applications": "bg-[#292D37] text-blue-400 border border-blue-500/30 shadow-blue-500/10",
  "Interviews": "bg-[#292D37] text-purple-400 border border-purple-500/30 shadow-purple-500/10",
  "Offers": "bg-[#292D37] text-emerald-400 border border-emerald-500/30 shadow-emerald-500/10",
  "Assessments": "bg-[#292D37] text-amber-400 border border-amber-500/30 shadow-amber-500/10",
  "Rejections": "bg-[#292D37] text-red-400 border border-red-500/30 shadow-red-500/10",
};

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-[#292D37] border border-[#3A3F4B] rounded-2xl p-4 flex flex-col items-start gap-4 hover:border-[#3A3F4B] transition-all duration-200">

      <div
        className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center p-2 shadow-lg ${cardStyles[title]}`}
      >
        {icon}
      </div>

      <div className="flex flex-col space-y-3">
        <p className="text-[#A8AFBD] text-sm selection:bg-[#F26A35]/50 selection:text-[#F1F2F4]/90">{title}</p>
        <p className="text-[#F1F2F4] text-4xl font-semibold selection:bg-[#F26A35]/50">{value}</p>
      </div>

    </div>
  );
}

export default StatCard;