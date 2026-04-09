import { create } from "zustand";

type AuthStoreState = {
  phone: string;
  setPhone: (phone: string) => void;
};

export const useAuthStore = create<AuthStoreState>((set) => ({
  phone: "",
  setPhone: (phone) => set({ phone }),
}));
