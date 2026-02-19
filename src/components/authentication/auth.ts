import { deleteCookie, setCookie } from "cookies-next/client";
import { create } from "zustand";

type Auth = {
  token: string | null;
  open: boolean;
  setOpen: (newOpen: boolean) => void;
  setToken: (newToken: string | null) => void;
};

export const useAuth = create<Auth>()((set) => ({
  token: null,
  open: false,
  setOpen: (newOpen) => set((state) => ({ ...state, open: newOpen })),
  setToken: (newToken) =>
    set((state) => {
      if (newToken) {
        setCookie("token", newToken);
      } else {
        deleteCookie("token");
      }

      return { ...state, token: newToken };
    }),
}));
