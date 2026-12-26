const Alert = ({ type, text, onClose }) => {
  const isDanger = type === 'danger';

  return (
    <div className="fixed inset-x-4 bottom-5 z-50 flex items-center justify-center sm:left-auto sm:right-5 sm:max-w-sm">
      <div
        className={`flex w-full items-center gap-3 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${
          isDanger ? 'border-red-400/30 bg-red-950/90 text-red-50' : 'border-sky-400/30 bg-sky-950/90 text-sky-50'
        }`}
        role={isDanger ? 'alert' : 'status'}
        aria-live={isDanger ? 'assertive' : 'polite'}
      >
        <p
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold uppercase ${
            isDanger ? 'bg-red-500 text-white' : 'bg-sky-400 text-black'
          }`}
        >
          {isDanger ? 'Failed' : 'Success'}
        </p>
        <p className="flex-1 text-left text-sm leading-6">{text}</p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="focus-ring flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
            aria-label="Close notification"
          >
            <img src="/assets/close.svg" alt="" className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
