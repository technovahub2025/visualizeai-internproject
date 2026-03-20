import { motion } from "framer-motion";
import { Ruler } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";

const SizeEstimation = () => {
  const { userImage, poseStatus } = useApp();
  const [estimatedSize, setEstimatedSize] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (poseStatus === "valid") {
      setLoading(true);

      // Simulated AI body measurement
      setTimeout(() => {
        const sizes = ["XS", "S", "M", "L", "XL"];
        const randomSize = sizes[Math.floor(Math.random() * sizes.length)];

        setEstimatedSize(randomSize);
        setLoading(false);
      }, 1500);
    }
  }, [poseStatus]);

  if (!userImage || poseStatus !== "valid") return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 flex items-center gap-4"
    >
      <Ruler className="text-indigo-600" size={20} />

      <div>
        <p className="text-sm font-medium text-gray-700">
          AI Size Recommendation
        </p>

        {loading ? (
          <p className="text-sm text-gray-500 animate-pulse">
            Estimating body measurements...
          </p>
        ) : (
          <p className="text-lg font-bold text-indigo-700">
            Suggested Size: {estimatedSize}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default SizeEstimation;