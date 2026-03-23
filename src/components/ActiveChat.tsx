interface Props {
  webhookUrl: string;
  onReset: () => void;
}

export const ActiveChat = ({ webhookUrl, onReset }: Props) => (
  <div>
    <div className="webhook-info">
      <b>Текущий Webhook:</b>
      <code>{webhookUrl}</code>
    </div>

    <button className="btn-secondary" onClick={onReset}>
      Сбросить и ввести другой URL
    </button>
  </div>
);
