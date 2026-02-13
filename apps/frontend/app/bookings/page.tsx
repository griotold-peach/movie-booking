"use client";

import { useState } from "react";
import { Ticket } from "lucide-react";
import { bookings } from "../lib/mock-data";
import { BookingCard } from "../components/BookingCard";

type StatusFilter = "all" | "upcoming" | "completed" | "cancelled";

const filters: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "전체" },
  { id: "upcoming", label: "예정" },
  { id: "completed", label: "완료" },
  { id: "cancelled", label: "취소" },
];

export default function BookingsPage() {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const filtered =
    filter === "all"
      ? bookings
      : bookings.filter((b) => b.status === filter);

  return (
    <div className="min-h-screen max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Ticket size={28} className="text-cta" />
        <h1 className="font-heading text-3xl text-text">예매 내역</h1>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 cursor-pointer ${
              filter === f.id
                ? "bg-cta text-bg"
                : "bg-bg-card border border-border text-text-muted hover:text-text hover:border-secondary"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Booking list */}
      <div className="space-y-4">
        {filtered.length > 0 ? (
          filtered.map((booking) => (
            <BookingCard key={booking.id} booking={booking} />
          ))
        ) : (
          <div className="bg-bg-card border border-border rounded-2xl p-12 text-center">
            <Ticket size={40} className="mx-auto text-text-muted mb-4" />
            <p className="text-text-muted">해당 조건의 예매 내역이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
