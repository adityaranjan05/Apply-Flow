import { useContext, useState } from "react";
import WelcomeSection from "../Components/Dashboard/WelcomeSection";
import ApplicationContext from "../context/ApplicationContext";
import AddApplicationModal from "../Components/Applications/AddApplicationModal";
import StatCard from "../Components/Dashboard/StatCard";
import { BriefcaseBusiness, CalendarDays, X, Trophy } from "lucide-react";

function Applications() {
  const [isModalOpen, setModalOpen] = useState(false);
  const { applications } = useContext(ApplicationContext);
  const totalApplications = applications.length;

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  const interviews = applications.filter(
    (app) => app.status === "Interview"
  ).length;

  const offer = applications.filter(
    (app) => app.status === "Offer"
  ).length;

  const rejected = applications.filter(
    (app) => app.status === "Rejected"
  ).length;

  return (
    <div className="h-full space-y-6">
      <WelcomeSection onAddClick={handleOpenModal} />
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <StatCard title="Total Applications" value={totalApplications} icon={<BriefcaseBusiness />} />
        <StatCard title="Interviews" value={interviews} icon={<CalendarDays />} />
        <StatCard title="Offers" value={offer} icon={<Trophy />} />
        <StatCard title="Rejections" value={rejected} icon={<X />} />
      </div>
      {isModalOpen && <AddApplicationModal onClose={handleCloseModal} />}
    </div>
  );
}

export default Applications;
