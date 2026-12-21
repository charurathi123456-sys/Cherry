import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
  actionLabel?: string;
  onAction?: () => void;
}

export function Toast({ message, actionLabel, onAction }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-40 max-w-[340px] rounded-full bg-[#231A0F] text-[#FAF6EE] pl-4 pr-3 py-2.5 flex items-center gap-3 shadow-lg animate-fade-slide-up"
    >
      <Check className="w-4 h-4 text-[#FFDAD8] shrink-0" aria-hidden="true" />
      <span className="text-[13px] font-medium truncate">{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="px-3 py-1 rounded-full bg-[#D5C4B2] text-[#231A0F] text-[12px] font-semibold hover:bg-[#F2E0CD] transition-colors whitespace-nowrap shrink-0"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
