import { createContext, useContext, useState } from "react";

const AppContext = createContext(undefined);

export const AppProvider = ({ children }) => {
  const [userImage, setUserImage] = useState(null);
  const [selectedDress, setSelectedDress] = useState(null);
  const [poseStatus, setPoseStatus] = useState("idle");
  const [gender, setGender] = useState("male");
  const [category, setCategory] = useState("casual");

  const value = {
    userImage,
    setUserImage,
    selectedDress,
    setSelectedDress,
    poseStatus,
    setPoseStatus,
    gender,
    setGender,
    category,
    setCategory,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return context;
};