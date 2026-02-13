export interface Movie {
  id: string;
  title: string;
  titleEn: string;
  poster: string;
  backdrop: string;
  genre: string[];
  rating: number;
  duration: number; // minutes
  releaseDate: string;
  director: string;
  cast: string[];
  synopsis: string;
  ageRating: string;
  isNowShowing: boolean;
}

export interface Schedule {
  id: string;
  movieId: string;
  date: string;
  time: string;
  theater: string;
  availableSeats: number;
  totalSeats: number;
  price: number;
}

export interface Seat {
  id: string;
  row: string;
  number: number;
  status: "available" | "selected" | "taken";
}

export interface Booking {
  id: string;
  movieTitle: string;
  poster: string;
  date: string;
  time: string;
  theater: string;
  seats: string[];
  totalPrice: number;
  status: "upcoming" | "completed" | "cancelled";
  bookedAt: string;
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "듄: 파트 3",
    titleEn: "Dune: Part Three",
    poster: "https://picsum.photos/seed/dune3/400/600",
    backdrop: "https://picsum.photos/seed/dune3bg/1920/800",
    genre: ["SF", "액션", "어드벤처"],
    rating: 9.1,
    duration: 166,
    releaseDate: "2026-02-14",
    director: "드니 빌뇌브",
    cast: ["티모시 샬라메", "젠데이아", "오스틴 버틀러"],
    synopsis: "아라키스의 운명을 건 최후의 전쟁. 폴 아트레이디스는 프레멘 전사들을 이끌고 우주 제국의 패권을 향한 마지막 결전에 나선다.",
    ageRating: "12세 이상",
    isNowShowing: true,
  },
  {
    id: "2",
    title: "어벤져스: 둠스데이",
    titleEn: "Avengers: Doomsday",
    poster: "https://picsum.photos/seed/avengers6/400/600",
    backdrop: "https://picsum.photos/seed/avengers6bg/1920/800",
    genre: ["액션", "SF", "판타지"],
    rating: 8.7,
    duration: 152,
    releaseDate: "2026-05-01",
    director: "루소 형제",
    cast: ["로버트 다우니 주니어", "크리스 에반스", "스칼렛 요한슨"],
    synopsis: "멀티버스의 균열로 인해 역대 최강의 적이 나타난다. 어벤져스는 다시 한번 모여 세계를 구해야 한다.",
    ageRating: "12세 이상",
    isNowShowing: false,
  },
  {
    id: "3",
    title: "인터스텔라 2",
    titleEn: "Interstellar 2",
    poster: "https://picsum.photos/seed/inter2/400/600",
    backdrop: "https://picsum.photos/seed/inter2bg/1920/800",
    genre: ["SF", "드라마", "모험"],
    rating: 9.3,
    duration: 178,
    releaseDate: "2026-01-20",
    director: "크리스토퍼 놀란",
    cast: ["매튜 매커너히", "앤 해서웨이", "제시카 차스테인"],
    synopsis: "시간의 경계를 넘어선 새로운 여정. 인류의 미래를 위해 다시 한번 우주로 향한다.",
    ageRating: "전체 관람가",
    isNowShowing: true,
  },
  {
    id: "4",
    title: "범죄도시 5",
    titleEn: "The Roundup 5",
    poster: "https://picsum.photos/seed/roundup5/400/600",
    backdrop: "https://picsum.photos/seed/roundup5bg/1920/800",
    genre: ["액션", "범죄", "코미디"],
    rating: 8.2,
    duration: 118,
    releaseDate: "2026-02-01",
    director: "이상용",
    cast: ["마동석", "손석구", "이준혁"],
    synopsis: "마석도 형사가 국제 범죄 조직의 거대한 음모를 파헤친다. 역대 최강의 빌런과의 대결이 시작된다.",
    ageRating: "15세 이상",
    isNowShowing: true,
  },
  {
    id: "5",
    title: "스파이더맨: 비욘드",
    titleEn: "Spider-Man: Beyond",
    poster: "https://picsum.photos/seed/spiderman4/400/600",
    backdrop: "https://picsum.photos/seed/spiderman4bg/1920/800",
    genre: ["액션", "SF", "모험"],
    rating: 8.9,
    duration: 142,
    releaseDate: "2026-07-15",
    director: "존 와츠",
    cast: ["톰 홀랜드", "젠데이아", "제이크 질렌할"],
    synopsis: "멀티버스의 문이 다시 열리고, 피터 파커는 자신의 정체성과 책임 사이에서 선택해야 한다.",
    ageRating: "12세 이상",
    isNowShowing: false,
  },
  {
    id: "6",
    title: "파묘 2",
    titleEn: "Exhuma 2",
    poster: "https://picsum.photos/seed/exhuma2/400/600",
    backdrop: "https://picsum.photos/seed/exhuma2bg/1920/800",
    genre: ["공포", "미스터리", "스릴러"],
    rating: 8.5,
    duration: 134,
    releaseDate: "2026-03-10",
    director: "장재현",
    cast: ["최민식", "김고은", "유해진"],
    synopsis: "봉인되었던 고대의 악이 깨어난다. 풍수사와 무당은 더 강력한 어둠에 맞서야 한다.",
    ageRating: "15세 이상",
    isNowShowing: true,
  },
];

export const schedules: Schedule[] = [
  { id: "s1", movieId: "1", date: "2026-02-14", time: "10:30", theater: "1관 IMAX", availableSeats: 45, totalSeats: 120, price: 18000 },
  { id: "s2", movieId: "1", date: "2026-02-14", time: "13:30", theater: "1관 IMAX", availableSeats: 22, totalSeats: 120, price: 18000 },
  { id: "s3", movieId: "1", date: "2026-02-14", time: "16:30", theater: "3관", availableSeats: 68, totalSeats: 80, price: 14000 },
  { id: "s4", movieId: "1", date: "2026-02-14", time: "19:30", theater: "1관 IMAX", availableSeats: 8, totalSeats: 120, price: 18000 },
  { id: "s5", movieId: "1", date: "2026-02-15", time: "10:30", theater: "2관", availableSeats: 55, totalSeats: 80, price: 14000 },
  { id: "s6", movieId: "1", date: "2026-02-15", time: "14:00", theater: "1관 IMAX", availableSeats: 90, totalSeats: 120, price: 18000 },
  { id: "s7", movieId: "3", date: "2026-02-14", time: "11:00", theater: "2관", availableSeats: 30, totalSeats: 80, price: 14000 },
  { id: "s8", movieId: "3", date: "2026-02-14", time: "15:00", theater: "1관 IMAX", availableSeats: 50, totalSeats: 120, price: 18000 },
  { id: "s9", movieId: "4", date: "2026-02-14", time: "12:00", theater: "3관", availableSeats: 40, totalSeats: 80, price: 14000 },
  { id: "s10", movieId: "4", date: "2026-02-14", time: "17:00", theater: "2관", availableSeats: 15, totalSeats: 80, price: 14000 },
  { id: "s11", movieId: "6", date: "2026-02-14", time: "20:00", theater: "4관", availableSeats: 60, totalSeats: 80, price: 14000 },
  { id: "s12", movieId: "6", date: "2026-02-15", time: "22:00", theater: "4관", availableSeats: 70, totalSeats: 80, price: 14000 },
];

export function generateSeats(rows: number = 8, seatsPerRow: number = 10): Seat[] {
  const rowLabels = "ABCDEFGHIJKLMNOP".split("");
  const seats: Seat[] = [];

  for (let r = 0; r < rows; r++) {
    for (let s = 1; s <= seatsPerRow; s++) {
      const isTaken = Math.random() < 0.3;
      seats.push({
        id: `${rowLabels[r]}${s}`,
        row: rowLabels[r],
        number: s,
        status: isTaken ? "taken" : "available",
      });
    }
  }

  return seats;
}

export const bookings: Booking[] = [
  {
    id: "BK-20260213-001",
    movieTitle: "듄: 파트 3",
    poster: "https://picsum.photos/seed/dune3/400/600",
    date: "2026-02-14",
    time: "13:30",
    theater: "1관 IMAX",
    seats: ["E5", "E6"],
    totalPrice: 36000,
    status: "upcoming",
    bookedAt: "2026-02-13T09:30:00",
  },
  {
    id: "BK-20260210-002",
    movieTitle: "인터스텔라 2",
    poster: "https://picsum.photos/seed/inter2/400/600",
    date: "2026-02-10",
    time: "15:00",
    theater: "1관 IMAX",
    seats: ["D7", "D8", "D9"],
    totalPrice: 54000,
    status: "completed",
    bookedAt: "2026-02-09T14:20:00",
  },
  {
    id: "BK-20260208-003",
    movieTitle: "범죄도시 5",
    poster: "https://picsum.photos/seed/roundup5/400/600",
    date: "2026-02-08",
    time: "19:00",
    theater: "3관",
    seats: ["F3"],
    totalPrice: 14000,
    status: "completed",
    bookedAt: "2026-02-07T11:00:00",
  },
  {
    id: "BK-20260205-004",
    movieTitle: "파묘 2",
    poster: "https://picsum.photos/seed/exhuma2/400/600",
    date: "2026-02-15",
    time: "20:00",
    theater: "4관",
    seats: ["C4", "C5"],
    totalPrice: 28000,
    status: "upcoming",
    bookedAt: "2026-02-12T16:45:00",
  },
  {
    id: "BK-20260201-005",
    movieTitle: "듄: 파트 3",
    poster: "https://picsum.photos/seed/dune3/400/600",
    date: "2026-02-05",
    time: "10:30",
    theater: "1관 IMAX",
    seats: ["G2", "G3"],
    totalPrice: 36000,
    status: "cancelled",
    bookedAt: "2026-02-03T08:15:00",
  },
];

export const adminStats = {
  totalRevenue: 12450000,
  todayBookings: 47,
  nowShowingMovies: 4,
  occupancyRate: 72,
};

export const recentAdminBookings = [
  { id: "BK-20260213-047", user: "김**", movie: "듄: 파트 3", seats: 2, amount: 36000, time: "5분 전" },
  { id: "BK-20260213-046", user: "이**", movie: "범죄도시 5", seats: 3, amount: 42000, time: "12분 전" },
  { id: "BK-20260213-045", user: "박**", movie: "인터스텔라 2", seats: 1, amount: 18000, time: "18분 전" },
  { id: "BK-20260213-044", user: "최**", movie: "파묘 2", seats: 2, amount: 28000, time: "25분 전" },
  { id: "BK-20260213-043", user: "정**", movie: "듄: 파트 3", seats: 4, amount: 72000, time: "31분 전" },
  { id: "BK-20260213-042", user: "강**", movie: "인터스텔라 2", seats: 2, amount: 28000, time: "45분 전" },
];
