import { ArrowLeft } from "lucide-react";
import useBackNavigation from "../hooks/useBackNavigation";

export default function BackButton({ className = "" }) {
  const goBack = useBackNavigation();

  return (
    <button
      type="button"
      onClick={goBack}
      className={`inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-100 ${className}`}
    >
      <ArrowLeft size={16} />
      Back
    </button>
  );
}
