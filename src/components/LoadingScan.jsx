export default function LoadingScan({ onCancel }) {
  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm px-4"
    >
      <div className="glass relative w-full max-w-md p-6 text-center">
        <div className="mx-auto mb-4 flex h-44 w-44 items-center justify-center rounded-2xl bg-slate-100 relative overflow-hidden">
          <div className="absolute inset-3 rounded-xl border border-dashed border-slate-300" />
          <div className="absolute inset-0 animate-[scan_1.8s_linear_infinite] scan-overlay" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-10 w-10 rounded-full border-4 border-brand/40 border-t-brand animate-spin" />
          </div>
        </div>
        <h3 className="text-xl font-semibold text-slate-900">
          Scanning… Preparing your QR
        </h3>
        <p className="muted mt-2 text-sm">
          This only takes a moment. You can cancel if you need to adjust details.
        </p>
        <button
          type="button"
          onClick={onCancel}
          className="mt-5 inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  )
}

