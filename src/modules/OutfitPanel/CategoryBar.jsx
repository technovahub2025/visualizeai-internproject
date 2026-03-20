import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

const categories = ["casual", "formal", "sports", "traditional"];

const CategoryBar = () => {
  const { category, setCategory } = useApp();

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {categories.map((cat) => (
        <motion.button
          key={cat}
          whileTap={{ scale: 0.95 }}
          onClick={() => setCategory(cat)}
          className={`px-4 py-2 rounded-full whitespace-nowrap capitalize text-sm font-medium transition-all
            ${category === cat
              ? "bg-purple-600 text-white shadow-md"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
        >
          {cat}
        </motion.button>
      ))}
    </div>
  );
};

export default CategoryBar;