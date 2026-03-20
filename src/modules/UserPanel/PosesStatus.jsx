import { motion } from "framer-motion";
import { CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { useApp } from "../../context/AppContext";

const PoseStatus = () => {
  const { userImage, poseStatus } = useApp();

  // poseStatus can be:
  // "idle" | "validating" | "valid" | "invalid"

  if (!userImage) return null;

  const statusConfig = {
    validating: {
      icon: <Loader2 className="animate-spin" size={18} />,
      text: "Validating pose...",
      color: "text-yellow-600 bg-yellow-100",
    },
    valid: {
      icon: <CheckCircle size={18} />,
      text: "Perfect pose detected",
      color: "text-green-600 bg-green-100",
    },
    invalid: {
      icon: <AlertCircle size={18} />,
      text: "Front-facing full body required",
      color: "text-red-600 bg-red-100",
    },
  };

  const current = statusConfig[poseStatus] || statusConfig.validating;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl ${current.color}`}
    >
      {current.icon}
      <span className="text-sm font-medium">
        {current.text}
      </span>
    </motion.div>
  );
};

export default PoseStatus;