import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { AssistantMessage } from '../services/assistantService';
import { getInitialAssistantMessage } from '../services/assistantService';

type AirmedysContextData = {
  isChatOpen: boolean;
  isMinimized: boolean;
  messages: AssistantMessage[];
  initialPrompt: string | null;
  openAirmedys: (prompt?: string) => void;
  closeAirmedys: () => void;
  minimizeAirmedys: () => void;
  setMessages: React.Dispatch<React.SetStateAction<AssistantMessage[]>>;
  clearInitialPrompt: () => void;
};

const AirmedysContext = createContext<AirmedysContextData>({} as AirmedysContextData);

export function AirmedysProvider({ children }: { children: ReactNode }) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<AssistantMessage[]>(() => [getInitialAssistantMessage()]);
  const [initialPrompt, setInitialPrompt] = useState<string | null>(null);

  function openAirmedys(prompt?: string) {
    if (prompt) {
      setInitialPrompt(prompt);
    }
    setIsChatOpen(true);
    setIsMinimized(false);
  }

  function closeAirmedys() {
    setIsChatOpen(false);
    // When strictly closed (not minimized), we usually don't consider it minimized either,
    // but we can let it be minimized so the floating button knows there's history.
    // Let's reset minimized state if they closed it from the UI.
    setIsMinimized(false);
  }

  function minimizeAirmedys() {
    setIsChatOpen(false);
    setIsMinimized(true);
  }

  function clearInitialPrompt() {
    setInitialPrompt(null);
  }

  return (
    <AirmedysContext.Provider
      value={{
        closeAirmedys,
        initialPrompt,
        isChatOpen,
        isMinimized,
        messages,
        minimizeAirmedys,
        openAirmedys,
        setMessages,
        clearInitialPrompt
      }}
    >
      {children}
    </AirmedysContext.Provider>
  );
}

export function useAirmedys() {
  const context = useContext(AirmedysContext);
  if (!context) {
    throw new Error('useAirmedys must be used within an AirmedysProvider');
  }
  return context;
}
