import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PhotoData } from '../types/models';
import { zustandStorage } from '../services/storage/mmkv';

interface PhotoState {
  photos: PhotoData[];
  addPhoto: (photo: PhotoData) => void;
  updatePhoto: (id: string, updates: Partial<PhotoData>) => void;
  deletePhoto: (id: string) => void;
}

export const usePhotoStore = create<PhotoState>()(
  persist(
    (set) => ({
      photos: [],
      addPhoto: (photo) => 
        set((state) => ({ photos: [photo, ...state.photos] })),
      
      updatePhoto: (id, updates) =>
        set((state) => ({
          photos: state.photos.map((p) => (p.id === id ? { ...p, ...updates } : p)),
        })),
      
      deletePhoto: (id) =>
        set((state) => ({
          photos: state.photos.filter((p) => p.id !== id),
        })),
    }),
    {
      name: 'photo-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);