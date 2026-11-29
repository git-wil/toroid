import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ToroidState = {
    progress: number;
    artistID: string;
    setProgress: (newProgress: number) => void;
    setArtistID: (newID: string) => void;
};

export const useToroid = create<ToroidState>()(
    persist(
        (set) => ({
            artistID: "",
            progress: 0,
            setProgress: (newProgress: number) =>
                set(() => ({ progress: newProgress })),
            setArtistID: (newID: string) => set(() => ({ artistID: newID })),
        }),
        {
            name: "toroid-storage",
        },
    ),
);
