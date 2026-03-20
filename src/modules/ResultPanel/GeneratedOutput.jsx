import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

const GeneratedOutput = () => {
  const { generatedImage, loading } = useApp();

  if (!generatedImage && !loading) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-3xl shadow-2xl p-6"
    >
      <h2 className="text-xl font-bold mb-4">
        AI Generated Look
      </h2>

      {loading ? (
        <div className="h-[400px] flex items-center justify-center animate-pulse">
          Generating with AI...
        </div>
      ) : (
        <img
          src={generatedImage}
          alt="AI Result"
          className="rounded-xl"
        />
      )}
    </motion.div>
  );
};

export default GeneratedOutput;