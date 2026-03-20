import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

const GenderSelector = () => {
  const { gender, setGender } = useApp();

  return (
    <div className="flex gap-4">
      {["male", "female"].map((g) => (
        <motion.button
          key={g}
          whileTap={{ scale: 0.95 }}
          onClick={() => setGender(g)}
          className={`flex-1 py-2 rounded-xl font-medium capitalize transition-all
            ${gender === g
              ? "bg-indigo-600 text-white shadow-lg"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
        >
          {g}
        </motion.button>
      ))}
    </div>
  );
};

export default GenderSelector;