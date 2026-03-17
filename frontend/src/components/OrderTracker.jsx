import { ORDER_STAGES } from "../utils/constants";

export default function OrderTracker({ currentStatus }) {
  const activeIndex = Math.max(ORDER_STAGES.indexOf(currentStatus), 0);

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="font-display text-base font-semibold text-slate-900">Order Tracking</h3>
      <div className="grid gap-3 md:grid-cols-5">
        {ORDER_STAGES.map((stage, index) => {
          const active = index <= activeIndex;
          return (
            <div key={stage} className="relative rounded-xl border p-3 text-center text-xs">
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                  active ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"
                }`}
              >
                {index + 1}
              </span>
              <p className="mt-2 font-semibold text-slate-700">{stage}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
