import { create } from "zustand";


const useFilterStore = create((set) => ({
  location: "",
  setLocation: (newLocation) => set({ location: newLocation }),
  status: "All",
  setStatus: (newStatus) => set({ status: newStatus }),
  propertyType: "All",
  setPropertyType: (newPropertyType) => set({ propertyType: newPropertyType }),
}));

export default useFilterStore;
