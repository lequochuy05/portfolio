const Alert = ({ type, text, onClose }) => {
  const isDanger = type === 'danger';

  return (
    <div className="fixed inset-x-4 bottom-5 z-50 flex items-center justify-center sm:left-auto sm:right-5 sm:max-w-sm">
      <div
        className={`flex w-full items-center gap-3 rounded-2xl border bg-[#0B0D1C]/95 p-4 shadow-2xl backdrop-blur-xl ${
          isDanger
            ? 'border-[#FF4D9D]/50 text-[#F4F6FF]'
            : 'border-[#4DF3FF]/50 text-[#F4F6FF]'
        }`}
        role={isDanger ? 'alert' : 'status'}
        aria-live={isDanger ? 'assertive' : 'polite'}
      >
        <p
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold uppercase ${
            isDanger ? 'bg-[#FF4D9D] text-[#05060F]' : 'bg-[#4DF3FF] text-[#05060F]'
          }`}
        >
          {isDanger ? 'Failed' : 'Success'}
        </p>
        <p className="min-w-0 flex-1 text-left text-sm leading-6">{text}</p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="focus-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F4F6FF] transition-colors hover:bg-white/15"
            aria-label="Close notification"
          >
            <img src="/assets/close.svg" alt="" width="14" height="14" className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
