import { useEffect } from 'react';
import { useAirmedys } from '../../contexts/AirmedysContext';
import { AirmedysChatWidget } from './AirmedysChatWidget';

export function GlobalAirmedysWidget() {
  const {
    isChatOpen,
    closeAirmedys,
    minimizeAirmedys,
    messages,
    setMessages,
    initialPrompt,
    clearInitialPrompt
  } = useAirmedys();

  // If there's an initialPrompt set via openAirmedys('prompt'),
  // we want to submit it to the chat widget automatically.
  // The widget itself has a local state for input, but we can't easily trigger submit from outside
  // unless we pass initialPrompt to the widget, or we append it to messages here.
  // Actually, AirmedysChatWidget doesn't take initialPrompt natively. We'll update it!

  return (
    <AirmedysChatWidget
      initialPrompt={initialPrompt}
      messages={messages}
      onClose={closeAirmedys}
      onMinimize={minimizeAirmedys}
      onPromptHandled={clearInitialPrompt}
      setMessages={setMessages}
      visible={isChatOpen}
    />
  );
}
