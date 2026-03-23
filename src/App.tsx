import { useState } from 'react';
import '@n8n/chat/style.css';
import { createChat } from '@n8n/chat';
import { Toaster, toast } from 'sonner';
import { SetupScreen } from './components/SetupScreen';
import { ActiveChat } from './components/ActiveChat';
import './styles/app.css';

const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const App = () => {
  const [webhookUrl, setWebhookUrl] = useState('');
  const [isChatActive, setIsChatActive] = useState(false);

  const handleStartChat = () => {
    const url = webhookUrl.trim();

    if (!url) {
      toast.error('Введите URL вебхука');
      return;
    }

    if (!isValidUrl(url)) {
      toast.error('Некорректный URL. Проверьте формат адреса');
      return;
    }

    createChat({
      webhookUrl: url,
      showWelcomeScreen: true,
      // initialMessages: ['Привет! Я готов к работе. Что вас интересует?'],
      initialMessages: [],
      i18n: {
        en: {
          title: 'AI-Агент',
          subtitle: '',
          footer: '',
          getStarted: 'Начать диалог',
          inputPlaceholder: 'Введите сообщение...',
          closeButtonTooltip: 'Закрыть',
          
        },
      },
    });

    setIsChatActive(true);
    toast.success('Чат успешно подключен!');
  };

  const handleReset = () => {
    window.location.reload();
  };

  return (
    <>
      <Toaster position="top-center" richColors />
      <div className="container">
        <h1>Тестовый стенд AI-Агента</h1>

        {isChatActive ? (
          <ActiveChat webhookUrl={webhookUrl} onReset={handleReset} />
        ) : (
          <SetupScreen
            webhookUrl={webhookUrl}
            onChange={setWebhookUrl}
            onStart={handleStartChat}
          />
        )}
      </div>
    </>
  );
};

export default App;
