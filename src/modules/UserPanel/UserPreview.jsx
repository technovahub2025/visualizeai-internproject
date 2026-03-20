import { motion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import { useApp } from "../../context/AppContext";

const UserPreview = () => {
  const { userImage } = useApp();

  return (
    <div className="w-full">
      <div className="relative w-full h-[350px] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 flex items-center justify-center">

        {!userImage ? (
          <div className="flex flex-col items-center text-gray-400">
            <ImageIcon size={40} />
            <p className="mt-2 text-sm font-medium">
              Uploaded image will appear here
            </p>
          </div>
        ) : (
          <motion.img
            key={userImage}
            src={userImage}
            alt="User Preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full object-cover"
          />
        )}

      </div>
    </div>
  );
};

export default UserPreview;