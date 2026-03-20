import GenderSelector from "./GenderSelector";
import CategoryBar from "./CategoryBar";
import DressCarousel from "./DressCarousel";

const OutfitPanel = () => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-6 space-y-6">

      <h2 className="text-xl font-bold tracking-tight">
        Choose Outfit
      </h2>

      <GenderSelector />
      <CategoryBar />
      <DressCarousel />

    </div>
  );
};

export default OutfitPanel;