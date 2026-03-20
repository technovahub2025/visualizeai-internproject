import UploadBox from "./UploadBox";
import UserPreview from "./UserPreview";
import PoseStatus from "./PosesStatus";
import SizeEstimation from "./SizeEstimation";

const UserPanel = () => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-6 space-y-6">

      <h2 className="text-xl font-bold tracking-tight">
        Your Model
      </h2>

      <UploadBox />l
      <UserPreview />
      <PoseStatus />
      <SizeEstimation />
    </div>
  );
};

export default UserPanel;