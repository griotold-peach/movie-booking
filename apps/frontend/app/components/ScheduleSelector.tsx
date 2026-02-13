"use client";

import { Calendar, Clock, MapPin, Users } from "lucide-react";
import type { Schedule } from "../lib/mock-data";

interface ScheduleSelectorProps {
  schedules: Schedule[];
  selectedScheduleId: string | null;
  onSelect: (scheduleId: string) => void;
}

export function ScheduleSelector({
  schedules,
  selectedScheduleId,
  onSelect,
}: ScheduleSelectorProps) {
  const dates = Array.from(new Set(schedules.map((s) => s.date)));

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const days = ["일", "월", "화", "수", "목", "금", "토"];
    return {
      month: date.getMonth() + 1,
      day: date.getDate(),
      weekday: days[date.getDay()],
    };
  };

  return (
    <div className="space-y-4">
      {dates.map((date) => {
        const { month, day, weekday } = formatDate(date);
        const dateSchedules = schedules.filter((s) => s.date === date);

        return (
          <div key={date}>
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={14} className="text-cta" />
              <span className="text-sm font-medium text-text">
                {month}월 {day}일 ({weekday})
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {dateSchedules.map((schedule) => {
                const isSelected = selectedScheduleId === schedule.id;
                const isSoldOut = schedule.availableSeats === 0;
                const isLow = schedule.availableSeats <= 10;

                return (
                  <button
                    key={schedule.id}
                    onClick={() => !isSoldOut && onSelect(schedule.id)}
                    disabled={isSoldOut}
                    className={`p-3 rounded-xl border text-left transition-all duration-200 ${
                      isSoldOut
                        ? "border-border bg-bg-card/30 opacity-50 cursor-not-allowed"
                        : isSelected
                          ? "border-cta bg-cta/10 cursor-pointer"
                          : "border-border bg-bg-card cursor-pointer hover:border-secondary hover:bg-bg-card-hover"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-text">
                        <Clock size={13} />
                        {schedule.time}
                      </span>
                      <span className="text-sm font-medium text-cta">
                        {schedule.price.toLocaleString()}원
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-text-muted">
                      <span className="flex items-center gap-1">
                        <MapPin size={11} />
                        {schedule.theater}
                      </span>
                      <span
                        className={`flex items-center gap-1 ${
                          isSoldOut
                            ? "text-danger"
                            : isLow
                              ? "text-cta"
                              : "text-success"
                        }`}
                      >
                        <Users size={11} />
                        {isSoldOut
                          ? "매진"
                          : `잔여 ${schedule.availableSeats}석`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
