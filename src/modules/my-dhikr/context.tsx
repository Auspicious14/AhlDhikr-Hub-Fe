import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { getJsonCookie, removeCookie } from "@/lib/cookies";
import { SavedAnswer } from "./model";

interface MyDhikrContextType {
  savedAnswers: SavedAnswer[];
  isLoaded: boolean;
  saveAnswer: (answer: SavedAnswer) => void;
  removeAnswer: (slug: string) => void;
  isSaved: (slug: string) => boolean;
}

const STORAGE_KEY = "myDhikr";
const MyDhikrContext = createContext<MyDhikrContextType | undefined>(undefined);

/** Reads saved answers, taking over any left in the old cookie (which was capped at about 4 KB). */
const load = (): SavedAnswer[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // Unreadable storage: fall back to the cookie.
  }
  return getJsonCookie<SavedAnswer[]>(STORAGE_KEY) ?? [];
};

export const MyDhikrProvider = ({ children }: { children: ReactNode }) => {
  const [savedAnswers, setSavedAnswers] = useState<SavedAnswer[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setSavedAnswers(load());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedAnswers));
      removeCookie(STORAGE_KEY);
    } catch (error) {
      console.error("Could not save My Dhikr:", error);
    }
  }, [savedAnswers, isLoaded]);

  const saveAnswer = (answer: SavedAnswer) =>
    setSavedAnswers((prev) => (prev.some((a) => a.slug === answer.slug) ? prev : [...prev, answer]));
  const removeAnswer = (slug: string) => setSavedAnswers((prev) => prev.filter((a) => a.slug !== slug));
  const isSaved = (slug: string) => savedAnswers.some((a) => a.slug === slug);

  return (
    <MyDhikrContext.Provider value={{ savedAnswers, isLoaded, saveAnswer, removeAnswer, isSaved }}>
      {children}
    </MyDhikrContext.Provider>
  );
};

export const useMyDhikr = () => {
  const context = useContext(MyDhikrContext);
  if (context === undefined) {
    throw new Error("useMyDhikr must be used within a MyDhikrProvider");
  }
  return context;
};
