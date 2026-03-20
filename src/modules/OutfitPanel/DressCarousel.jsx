import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

const mockDresses = [
  { id: 1, name: "Classic Suit", image: "https://source.unsplash.com/300x400/?suit" },
  { id: 2, name: "Street Casual", image: "https://source.unsplash.com/300x400/?streetwear" },
  { id: 3, name: "Sports Fit", image: "https://source.unsplash.com/300x400/?sportswear" },
  { id: 4, name: "Traditional Wear", image: "https://source.unsplash.com/300x400/?traditional-clothes" },
];

const DressCarousel = () => {
  const { selectedDress, setSelectedDress } = useApp();

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {mockDresses.map((dress) => (
        <motion.div
          key={dress.id}
          whileHover={{ scale: 1.05 }}
          onClick={() => setSelectedDress(dress)}
          className={`min-w-[160px] cursor-pointer rounded-2xl overflow-hidden border transition-all
            ${selectedDress?.id === dress.id
              ? "border-indigo-600 shadow-lg"
              : "border-gray-200"
            }`}
        >
          <img
            src={dress.image}
            alt={dress.name}
            className="h-[200px] w-full object-cover"
          />
          <div className="p-2 text-sm font-medium text-center">
            {dress.name}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default DressCarousel;