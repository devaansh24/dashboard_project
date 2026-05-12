import { AlertCircle } from 'lucide-react';

export default function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <AlertCircle size={32} className="text-red-400" />
      <p className="text-sm text-gray-600">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="text-xs text-[#1a9e8f] hover:underline font-medium"
        >
          Try again
        </button>
      )}
    </div>
  );
}
