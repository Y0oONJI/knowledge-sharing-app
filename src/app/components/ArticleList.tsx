import { Search, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const allArticles = [
  {
    id: 1,
    category: "IT/과학",
    title: "AI 기술의 새로운 돌파구, 차세대 언어모델 발표",
    source: "테크뉴스",
    date: "2026.06.08",
    readTime: "5분",
  },
  {
    id: 2,
    category: "경제",
    title: "글로벌 경제 동향: 2026년 상반기 전망",
    source: "경제일보",
    date: "2026.06.08",
    readTime: "7분",
  },
  {
    id: 3,
    category: "IT/과학",
    title: "양자컴퓨터 상용화 단계 진입",
    source: "사이언스데일리",
    date: "2026.06.08",
    readTime: "4분",
  },
  {
    id: 4,
    category: "생활/문화",
    title: "친환경 라이프스타일 트렌드 분석",
    source: "라이프매거진",
    date: "2026.06.07",
    readTime: "6분",
  },
  {
    id: 5,
    category: "세계",
    title: "국제 기후 협약 새로운 합의안 도출",
    source: "월드뉴스",
    date: "2026.06.07",
    readTime: "8분",
  },
  {
    id: 6,
    category: "IT/과학",
    title: "메타버스 플랫폼의 미래와 전망",
    source: "테크리뷰",
    date: "2026.06.07",
    readTime: "5분",
  },
  {
    id: 7,
    category: "경제",
    title: "스타트업 투자 트렌드 2026",
    source: "벤처타임즈",
    date: "2026.06.06",
    readTime: "6분",
  },
  {
    id: 8,
    category: "생활/문화",
    title: "Z세대가 주목하는 새로운 취미 활동",
    source: "문화일보",
    date: "2026.06.06",
    readTime: "4분",
  },
];

export function ArticleList() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 5, 1)); // June 2026

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();
  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const daysWithActivity = [3, 5, 6, 7, 8, 12, 15, 18, 20, 22];

  const monthNames = [
    "1월",
    "2월",
    "3월",
    "4월",
    "5월",
    "6월",
    "7월",
    "8월",
    "9월",
    "10월",
    "11월",
    "12월",
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold mb-4">리포트</h1>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() =>
                setCurrentDate(
                  new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
                )
              }
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <span className="font-semibold">
              {currentDate.getFullYear()}년 {monthNames[currentDate.getMonth()]}
            </span>
            <button
              onClick={() =>
                setCurrentDate(
                  new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
                )
              }
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {["일", "월", "화", "수", "목", "금", "토"].map((day) => (
              <div
                key={day}
                className="text-center text-xs text-gray-500 font-medium py-2"
              >
                {day}
              </div>
            ))}
            {emptyDays.map((_, index) => (
              <div key={`empty-${index}`} className="aspect-square"></div>
            ))}
            {days.map((day) => {
              const hasActivity = daysWithActivity.includes(day);
              const isToday = day === 8;
              return (
                <button
                  key={day}
                  className={`aspect-square flex items-center justify-center text-sm rounded-lg ${
                    isToday
                      ? "bg-orange-500 text-white font-semibold"
                      : hasActivity
                      ? "bg-orange-50 text-orange-600 font-medium"
                      : "text-gray-700"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="기사 검색..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg outline-none"
            />
          </div>
          <button className="p-2 bg-gray-100 rounded-lg">
            <SlidersHorizontal className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="px-6 py-4">
          <div className="space-y-2">
            {allArticles.map((article) => (
              <article
                key={article.id}
                className="flex gap-3 bg-white rounded-xl p-4"
              >
                <div className="flex flex-col items-center pt-1 w-4 flex-shrink-0">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-200 flex-shrink-0" />
                  <div className="w-px flex-1 bg-gray-100 mt-1" />
                </div>
                <div className="flex-1 min-w-0 pb-2">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-medium text-orange-500">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-300">·</span>
                    <span className="text-xs text-gray-400">{article.readTime}</span>
                  </div>
                  <h3 className="text-sm font-semibold leading-snug mb-1">
                    {article.title}
                  </h3>
                  <span className="text-xs text-gray-400">{article.source}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
