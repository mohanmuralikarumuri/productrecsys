import { Star } from "lucide-react";

export default function RatingStars({ rating = 0, count = 0 }) {
  const fullStars = Math.floor(rating);

  return (
    <div className="flex items-center gap-1 text-xs text-slate-600">
      <div className="flex items-center gap-0.5 text-amber-500">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            fill={star <= fullStars ? "currentColor" : "none"}
            strokeWidth={1.8}
          />
        ))}
      </div>
      <span className="font-semibold">{rating.toFixed(1)}</span>
      <span>({count})</span>
    </div>
  );
}
