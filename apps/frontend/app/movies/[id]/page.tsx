"use client";

import { use, useState, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Star, Clock, User, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { movies, schedules, generateSeats } from "../../lib/mock-data";
import { ScheduleSelector } from "../../components/ScheduleSelector";
import { SeatMap } from "../../components/SeatMap";
import { BookingSummary } from "../../components/BookingSummary";

export default function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const movie = movies.find((m) => m.id === id);
  const movieSchedules = schedules.filter((s) => s.movieId === id);

  const [selectedScheduleId, setSelectedScheduleId] = useState<string | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

  const seats = useMemo(() => generateSeats(8, 10), []);

  const selectedSchedule = movieSchedules.find((s) => s.id === selectedScheduleId) ?? null;

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-text-muted">영화를 찾을 수 없습니다.</p>
      </div>
    );
  }

  const handleScheduleSelect = (scheduleId: string) => {
    setSelectedScheduleId(scheduleId);
    setSelectedSeats([]);
  };

  const handleSeatClick = (seatId: string) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId)
        ? prev.filter((s) => s !== seatId)
        : prev.length < 8
          ? [...prev, seatId]
          : prev
    );
  };

  const handleCheckout = () => {
    if (!selectedSchedule || selectedSeats.length === 0) return;
    const query = new URLSearchParams({
      movie: movie.title,
      poster: movie.poster,
      date: selectedSchedule.date,
      time: selectedSchedule.time,
      theater: selectedSchedule.theater,
      seats: selectedSeats.join(","),
      price: String(selectedSchedule.price * selectedSeats.length),
      unitPrice: String(selectedSchedule.price),
    });
    router.push(`/checkout?${query.toString()}`);
  };

  return (
    <div className="min-h-screen">
      {/* Backdrop */}
      <div className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <Image
          src={movie.backdrop}
          alt={movie.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/70 to-bg/30" />

        <div className="absolute top-6 left-4 z-10">
          <Link
            href="/"
            className="flex items-center gap-2 text-text-muted hover:text-text transition-colors duration-200 cursor-pointer text-sm"
          >
            <ArrowLeft size={18} />
            목록으로
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-32 relative z-10">
        {/* Movie info */}
        <div className="flex flex-col sm:flex-row gap-6 mb-10">
          <div className="relative w-40 sm:w-48 aspect-[2/3] rounded-2xl overflow-hidden shrink-0 border border-border card-glow">
            <Image
              src={movie.poster}
              alt={movie.title}
              fill
              sizes="192px"
              className="object-cover"
            />
          </div>

          <div className="flex-1 pt-4">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="text-xs bg-secondary/60 text-text-muted px-2.5 py-1 rounded-lg"
                >
                  {g}
                </span>
              ))}
              <span className="text-xs bg-cta/20 text-cta px-2.5 py-1 rounded-lg">
                {movie.ageRating}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl text-text mb-1">
              {movie.title}
            </h1>
            <p className="text-text-muted text-sm mb-4">{movie.titleEn}</p>

            <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
              <span className="flex items-center gap-1 text-cta font-medium">
                <Star size={14} fill="currentColor" />
                {movie.rating}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {movie.duration}분
              </span>
              <span className="flex items-center gap-1">
                <User size={14} />
                {movie.director}
              </span>
            </div>

            <p className="text-text-muted text-sm leading-relaxed mb-4">
              {movie.synopsis}
            </p>

            <div className="flex flex-wrap gap-2">
              {movie.cast.map((name) => (
                <span
                  key={name}
                  className="text-xs bg-bg-card border border-border px-3 py-1.5 rounded-lg text-text-muted"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Booking section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Schedule + Seats */}
          <div className="lg:col-span-2 space-y-8">
            {/* Schedule selection */}
            <section>
              <h2 className="font-heading text-xl text-text mb-4">
                상영 시간 선택
              </h2>
              {movieSchedules.length > 0 ? (
                <ScheduleSelector
                  schedules={movieSchedules}
                  selectedScheduleId={selectedScheduleId}
                  onSelect={handleScheduleSelect}
                />
              ) : (
                <div className="bg-bg-card border border-border rounded-2xl p-8 text-center">
                  <p className="text-text-muted">
                    현재 상영 스케줄이 없습니다.
                  </p>
                </div>
              )}
            </section>

            {/* Seat selection */}
            {selectedScheduleId && (
              <section>
                <h2 className="font-heading text-xl text-text mb-4">
                  좌석 선택
                </h2>
                <div className="bg-bg-card border border-border rounded-2xl p-6 overflow-x-auto">
                  <SeatMap
                    seats={seats}
                    selectedSeats={selectedSeats}
                    onSeatClick={handleSeatClick}
                  />
                </div>
              </section>
            )}
          </div>

          {/* Right: Booking summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h2 className="font-heading text-xl text-text mb-4">예매 정보</h2>
              <BookingSummary
                movieTitle={movie.title}
                schedule={selectedSchedule}
                selectedSeats={selectedSeats}
                onCheckout={handleCheckout}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
