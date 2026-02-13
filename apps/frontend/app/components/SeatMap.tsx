"use client";

import type { Seat } from "../lib/mock-data";

interface SeatMapProps {
  seats: Seat[];
  selectedSeats: string[];
  onSeatClick: (seatId: string) => void;
}

export function SeatMap({ seats, selectedSeats, onSeatClick }: SeatMapProps) {
  const rows = Array.from(new Set(seats.map((s) => s.row)));
  const seatsPerRow = Math.max(...seats.map((s) => s.number));

  return (
    <div className="w-full">
      {/* Screen */}
      <div className="flex justify-center mb-8">
        <div className="w-3/4 max-w-md">
          <div className="h-2 bg-gradient-to-r from-transparent via-cta/60 to-transparent rounded-full mb-1" />
          <p className="text-center text-text-muted text-xs">SCREEN</p>
        </div>
      </div>

      {/* Seats grid */}
      <div className="flex flex-col items-center gap-1.5">
        {rows.map((row) => (
          <div key={row} className="flex items-center gap-1.5">
            <span className="w-5 text-xs text-text-muted text-right mr-1">
              {row}
            </span>
            {Array.from({ length: seatsPerRow }, (_, i) => {
              const seat = seats.find(
                (s) => s.row === row && s.number === i + 1
              );
              if (!seat) return <div key={i} className="w-7 h-7 sm:w-8 sm:h-8" />;

              const isSelected = selectedSeats.includes(seat.id);
              const isTaken = seat.status === "taken";

              return (
                <button
                  key={seat.id}
                  onClick={() => !isTaken && onSeatClick(seat.id)}
                  disabled={isTaken}
                  aria-label={`좌석 ${seat.id}${isTaken ? " (예약됨)" : isSelected ? " (선택됨)" : ""}`}
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-t-lg text-[10px] font-medium transition-all duration-200 ${
                    isTaken
                      ? "bg-[#374151] text-[#6B7280] cursor-not-allowed opacity-50"
                      : isSelected
                        ? "bg-cta text-bg cursor-pointer shadow-[0_0_8px_rgba(202,138,4,0.4)] scale-110"
                        : "bg-secondary text-text-muted cursor-pointer hover:bg-secondary/80 hover:text-text"
                  }`}
                >
                  {seat.number}
                </button>
              );
            })}
            <span className="w-5 text-xs text-text-muted ml-1">{row}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-6 text-xs text-text-muted">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-t-md bg-secondary" />
          <span>선택 가능</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-t-md bg-cta" />
          <span>선택됨</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-t-md bg-[#374151] opacity-50" />
          <span>예약됨</span>
        </div>
      </div>
    </div>
  );
}
