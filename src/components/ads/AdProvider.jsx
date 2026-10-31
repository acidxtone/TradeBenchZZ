import { createContext, useContext, useState } from 'react';

const AdContext = createContext(null);

export function AdProvider({ children }) {
  const [quizMode, setQuizMode] = useState(false);

  return (
    <AdContext.Provider value={{ quizMode, setQuizMode }}>
      {children}
    </AdContext.Provider>
  );
}

export function useAds() {
  const context = useContext(AdContext);
  if (!context) {
    return { quizMode: false, setQuizMode: () => {} };
  }
  return context;
}
