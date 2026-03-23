interface Props {
  webhookUrl: string;
  onChange: (url: string) => void;
  onStart: () => void;
}

export const SetupScreen = ({ webhookUrl, onChange, onStart }: Props) => (
  <div>
    <p className="description">
      Вставьте Production URL из ноды <b>Chat Trigger</b> вашего процесса n8n.
    </p>
    <input
      type="text"
      className="url-input"
      value={webhookUrl}
      onChange={(e) => onChange(e.target.value)}
      placeholder="https://n8n.joskmo.ru/webhook/..."
    />
    <button className="btn-primary" onClick={onStart}>
      Подключить чат
    </button>
  </div>
);
