/**
 * Visible error banner for API failures (EAX-4, LLD §5).
 */

interface Props {
  message: string;
  onDismiss: () => void;
}

export function ErrorBanner({ message, onDismiss }: Props) {
  return (
    <div className="error-banner" role="alert" aria-live="assertive">
      <span>{message}</span>
      <button
        className="error-banner-close"
        onClick={onDismiss}
        aria-label="Dismiss error"
      >
        ×
      </button>
    </div>
  );
}
