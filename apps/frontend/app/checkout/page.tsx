"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  CreditCard,
  Smartphone,
  Building2,
  CheckCircle,
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Armchair,
} from "lucide-react";
import Link from "next/link";

type PaymentMethod = "card" | "mobile" | "bank";

const paymentMethods: { id: PaymentMethod; label: string; icon: typeof CreditCard }[] = [
  { id: "card", label: "신용/체크카드", icon: CreditCard },
  { id: "mobile", label: "간편결제", icon: Smartphone },
  { id: "bank", label: "계좌이체", icon: Building2 },
];

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const movieTitle = searchParams.get("movie") ?? "";
  const poster = searchParams.get("poster") ?? "";
  const date = searchParams.get("date") ?? "";
  const time = searchParams.get("time") ?? "";
  const theater = searchParams.get("theater") ?? "";
  const seats = searchParams.get("seats")?.split(",") ?? [];
  const totalPrice = Number(searchParams.get("price") ?? 0);
  const unitPrice = Number(searchParams.get("unitPrice") ?? 0);

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);
    }, 2000);
  };

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="bg-bg-card border border-border rounded-2xl p-8 max-w-md w-full text-center">
          <div className="mb-4">
            <CheckCircle size={56} className="mx-auto text-success" />
          </div>
          <h1 className="font-heading text-2xl text-text mb-2">결제 완료!</h1>
          <p className="text-text-muted text-sm mb-6">
            예매가 완료되었습니다. 즐거운 관람 되세요.
          </p>

          <div className="bg-bg/50 border border-border rounded-xl p-4 text-left space-y-2 text-sm mb-6">
            <div className="flex justify-between">
              <span className="text-text-muted">영화</span>
              <span className="text-text font-medium">{movieTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">일시</span>
              <span className="text-text">{date} {time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">좌석</span>
              <span className="text-cta">{seats.join(", ")}</span>
            </div>
            <div className="flex justify-between font-medium pt-2 border-t border-border">
              <span className="text-text">결제금액</span>
              <span className="text-cta">{totalPrice.toLocaleString()}원</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/bookings"
              className="w-full bg-cta hover:bg-cta-hover text-bg font-semibold py-3 rounded-xl transition-colors duration-200 cursor-pointer text-center"
            >
              예매 내역 보기
            </Link>
            <Link
              href="/"
              className="w-full bg-bg-card border border-border hover:border-secondary text-text font-medium py-3 rounded-xl transition-colors duration-200 cursor-pointer text-center"
            >
              홈으로 돌아가기
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen max-w-5xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-text-muted hover:text-text transition-colors duration-200 cursor-pointer text-sm mb-6"
      >
        <ArrowLeft size={18} />
        뒤로가기
      </Link>

      <h1 className="font-heading text-3xl text-text mb-8">결제하기</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Payment form */}
        <div className="lg:col-span-3 space-y-6">
          {/* Payment method */}
          <section>
            <h2 className="font-heading text-lg text-text mb-4">결제 수단</h2>
            <div className="grid grid-cols-3 gap-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isActive = paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "border-cta bg-cta/10 text-cta"
                        : "border-border bg-bg-card text-text-muted hover:border-secondary"
                    }`}
                  >
                    <Icon size={22} />
                    <span className="text-xs font-medium">{method.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Card form */}
          {paymentMethod === "card" && (
            <section className="bg-bg-card border border-border rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-sm text-text-muted mb-1.5" htmlFor="cardNumber">
                  카드 번호
                </label>
                <input
                  id="cardNumber"
                  type="text"
                  placeholder="0000 0000 0000 0000"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-cta focus:outline-none transition-colors duration-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-text-muted mb-1.5" htmlFor="expiry">
                    유효기간
                  </label>
                  <input
                    id="expiry"
                    type="text"
                    placeholder="MM / YY"
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-cta focus:outline-none transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="block text-sm text-text-muted mb-1.5" htmlFor="cvc">
                    CVC
                  </label>
                  <input
                    id="cvc"
                    type="text"
                    placeholder="000"
                    className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-cta focus:outline-none transition-colors duration-200"
                  />
                </div>
              </div>
            </section>
          )}

          {paymentMethod === "mobile" && (
            <section className="bg-bg-card border border-border rounded-2xl p-6">
              <div>
                <label className="block text-sm text-text-muted mb-1.5" htmlFor="phone">
                  휴대폰 번호
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="010-0000-0000"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-cta focus:outline-none transition-colors duration-200"
                />
              </div>
            </section>
          )}

          {paymentMethod === "bank" && (
            <section className="bg-bg-card border border-border rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-sm text-text-muted mb-1.5" htmlFor="bank">
                  은행 선택
                </label>
                <select
                  id="bank"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text focus:border-cta focus:outline-none transition-colors duration-200 cursor-pointer"
                >
                  <option value="">은행을 선택하세요</option>
                  <option value="kb">국민은행</option>
                  <option value="shinhan">신한은행</option>
                  <option value="woori">우리은행</option>
                  <option value="hana">하나은행</option>
                  <option value="nh">농협은행</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-1.5" htmlFor="accountHolder">
                  예금주
                </label>
                <input
                  id="accountHolder"
                  type="text"
                  placeholder="예금주명"
                  className="w-full bg-bg border border-border rounded-xl px-4 py-3 text-text placeholder:text-text-muted/50 focus:border-cta focus:outline-none transition-colors duration-200"
                />
              </div>
            </section>
          )}

          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className={`w-full flex items-center justify-center gap-2 font-semibold py-4 rounded-xl transition-all duration-200 ${
              isProcessing
                ? "bg-cta/50 text-bg/50 cursor-not-allowed"
                : "bg-cta hover:bg-cta-hover text-bg cursor-pointer"
            }`}
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-bg/30 border-t-bg rounded-full animate-spin" />
                결제 처리중...
              </>
            ) : (
              <>
                <CreditCard size={18} />
                {totalPrice.toLocaleString()}원 결제하기
              </>
            )}
          </button>
        </div>

        {/* Order summary sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 bg-bg-card border border-border rounded-2xl overflow-hidden">
            <div className="relative h-32">
              <Image
                src={poster}
                alt={movieTitle}
                fill
                sizes="400px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-card to-transparent" />
            </div>

            <div className="p-5 space-y-3">
              <h3 className="font-heading text-lg text-text">{movieTitle}</h3>

              <div className="space-y-2 text-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <Calendar size={14} />
                  {date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} />
                  {time}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} />
                  {theater}
                </div>
                <div className="flex items-center gap-2">
                  <Armchair size={14} />
                  <span className="text-cta">{seats.join(", ")}</span>
                </div>
              </div>

              <div className="border-t border-border pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-text-muted">
                  <span>티켓 {seats.length}매</span>
                  <span>{unitPrice.toLocaleString()}원 x {seats.length}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-border">
                  <span className="text-text font-medium">총 결제금액</span>
                  <span className="font-heading text-xl text-cta text-glow">
                    {totalPrice.toLocaleString()}원
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-cta/30 border-t-cta rounded-full animate-spin" />
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
