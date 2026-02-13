import Image from "next/image";
import { Calendar, Clock, MapPin, Armchair } from "lucide-react";
import type { Booking } from "../lib/mock-data";

interface BookingCardProps {
  booking: Booking;
}

const statusConfig = {
  upcoming: { label: "예정", className: "bg-cta/20 text-cta" },
  completed: { label: "관람 완료", className: "bg-success/20 text-success" },
  cancelled: { label: "취소됨", className: "bg-danger/20 text-danger" },
};

export function BookingCard({ booking }: BookingCardProps) {
  const status = statusConfig[booking.status];

  return (
    <div className="bg-bg-card border border-border rounded-2xl overflow-hidden flex flex-col sm:flex-row">
      {/* Poster */}
      <div className="relative w-full sm:w-28 h-40 sm:h-auto shrink-0">
        <Image
          src={booking.poster}
          alt={booking.movieTitle}
          fill
          sizes="(max-width: 640px) 100vw, 112px"
          className="object-cover"
        />
      </div>

      {/* Ticket info */}
      <div className="flex-1 p-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-heading text-lg text-text">
              {booking.movieTitle}
            </h3>
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-lg ${status.className}`}
            >
              {status.label}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm text-text-muted">
            <div className="flex items-center gap-1.5">
              <Calendar size={13} />
              {booking.date}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={13} />
              {booking.time}
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={13} />
              {booking.theater}
            </div>
            <div className="flex items-center gap-1.5">
              <Armchair size={13} />
              {booking.seats.join(", ")}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
          <span className="text-xs text-text-muted">
            예매번호: {booking.id}
          </span>
          <span className="font-heading text-lg text-cta">
            {booking.totalPrice.toLocaleString()}원
          </span>
        </div>
      </div>
    </div>
  );
}
