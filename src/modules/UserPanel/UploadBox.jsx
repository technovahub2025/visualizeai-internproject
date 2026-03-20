import { useRef } from "react";
import { motion } from "framer-motion";
import { UploadCloud } from "lucide-react";
import { useApp } from "../../context/AppContext";

const UploadBox = () => {
  const fileInputRef = useRef(null);
  const { setUserImage, setPoseStatus } = useApp();

  const handleFileChange = (file) => {
    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setUserImage(reader.result);

      // Simulate AI pose validation
      setPoseStatus("validating");

      setTimeout(() => {
        // Later this becomes backend AI response
        setPoseStatus("valid");
      }, 1500);
    };

    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    const file = e.target.files[0];
    handleFileChange(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    handleFileChange(file);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={() => fileInputRef.current.click()}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className="border-2 border-dashed border-gray-300 hover:border-indigo-500 transition-all duration-300 rounded-2xl p-8 text-center cursor-pointer bg-gray-50"
    >
      <UploadCloud className="mx-auto mb-4 text-indigo-600" size={40} />
      <p className="font-medium text-gray-700">
        Click or drag image to upload
      </p>
      <p className="text-sm text-gray-500 mt-1">
        Front-facing full body recommended
      </p>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />
    </motion.div>
  );
};

export default UploadBox;