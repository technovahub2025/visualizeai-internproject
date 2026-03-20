import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

const GenerateButton = () => {
  const { userImage, selectedDress, setLoading } = useApp();

  const handleGenerate = () => {
    if (!userImage || !selectedDress) return;
    setLoading(true);

    // Later: Call backend
  };

  return (
    <div className="flex justify-center">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleGenerate}
        className="px-10 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg shadow-xl"
      >
        Generate AI Look
      </motion.button>
    </div>
  );
};

export default GenerateButton;