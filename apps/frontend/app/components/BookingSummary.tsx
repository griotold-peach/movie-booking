import { Armchair, CreditCard } from "lucide-react";
import type { Schedule } from "../lib/mock-data";

interface BookingSummaryProps {
  movieTitle: string;
  schedule: Schedule | null;
  selectedSeats: string[];
  onCheckout: () => void;
}

export function BookingSummary({
  movieTitle,
  schedule,
  selectedSeats,
  onCheckout,
}: BookingSummaryProps) {
  if (!schedule || selectedSeats.length === 0) {
    return (
      <div className="bg-bg-card border border-border rounded-2xl p-6 text-center">
        <Armchair size={32} className="mx-auto text-text-muted mb-3" />
        <p className="text-text-muted text-sm">
          상영 시간과 좌석을 선택해주세요
        </p>
      </div>
    );
  }

  const totalPrice = schedule.price * selectedSeats.length;

  return (
    <div className="bg-bg-card border border-border rounded-2xl p-6 space-y-4">
      <h3 className="font-heading text-lg text-text">예매 정보</h3>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-text-muted">영화</span>
          <span className="text-text font-medium">{movieTitle}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">일시</span>
          <span className="text-text">{schedule.date} {schedule.time}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">상영관</span>
          <span className="text-text">{schedule.theater}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">좌석</span>
          <span className="text-cta font-medium">
            {selectedSeats.join(", ")}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-text-muted">매수</span>
          <span className="text-text">{selectedSeats.length}매</span>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-text font-medium">총 결제금액</span>
          <span className="font-heading text-2xl text-cta text-glow">
            {totalPrice.toLocaleString()}원
          </span>
        </div>

        <button
          onClick={onCheckout}
          className="w-full flex items-center justify-center gap-2 bg-cta hover:bg-cta-hover text-bg font-semibold py-3 rounded-xl transition-colors duration-200 cursor-pointer"
        >
          <CreditCard size={18} />
          결제하기
        </button>
      </div>
    </div>
  );
}
