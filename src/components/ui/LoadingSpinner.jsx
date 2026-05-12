export default function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div className="w-8 h-8 border-[3px] border-[#1a9e8f] border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-[#64748b]">{message}</p>
    </div>
  );
}
