const Alert = ({ type, text }) => {
  const isDanger = type === 'danger';

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center justify-center px-4">
      <div
        className={`flex max-w-sm items-center rounded-2xl border p-4 shadow-2xl backdrop-blur-xl ${
          isDanger ? 'border-red-400/30 bg-red-950/90 text-red-50' : 'border-sky-400/30 bg-sky-950/90 text-sky-50'
        }`}
        role={isDanger ? 'alert' : 'status'}
        aria-live={isDanger ? 'assertive' : 'polite'}
      >
        <p
          className={`mr-3 rounded-full px-3 py-1 text-xs font-semibold uppercase ${
            isDanger ? 'bg-red-500 text-white' : 'bg-sky-400 text-black'
          }`}
        >
          {isDanger ? 'Failed' : 'Success'}
        </p>
        <p className="text-left text-sm leading-6">{text}</p>
      </div>
    </div>
  );
};

export default Alert;
