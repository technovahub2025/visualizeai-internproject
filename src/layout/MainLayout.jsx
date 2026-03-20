import UserPanel from "../modules/UserPanel/UserPanel";
import OutfitPanel from "../modules/OutfitPanel/OutfitPanel";
import GenerateButton from "../modules/GenerateSection/GenerateButton";
import GeneratedOutput from "../modules/ResultPanel/GeneratedOutput";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8 space-y-10">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <UserPanel />
        <OutfitPanel />
      </div>

      <GenerateButton />

      <GeneratedOutput />

    </div>
  );
};

export default MainLayout;