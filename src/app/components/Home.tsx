import { Bell } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

const categories = ["전체", "IT/과학", "경제", "생활/문화", "세계"];

const mockNews = [
  { id: 1, category: "IT/과학", title: "AI 기술의 새로운 돌파구, 차세대 언어모델 발표", source: "테크뉴스", time: "2시간 전", readTime: "4분" },
  { id: 2, category: "경제", title: "글로벌 경제 동향: 2026년 상반기 전망", source: "경제일보", time: "3시간 전", readTime: "7분" },
  { id: 3, category: "IT/과학", title: "양자컴퓨터 상용화 단계 진입", source: "사이언스데일리", time: "5시간 전", readTime: "5분" },
  { id: 4, category: "생활/문화", title: "친환경 라이프스타일 트렌드 분석", source: "라이프매거진", time: "6시간 전", readTime: "6분" },
  { id: 5, category: "세계", title: "국제 기후 협약 새로운 합의안 도출", source: "월드뉴스", time: "8시간 전", readTime: "8분" },
  { id: 6, category: "생활/문화", title: "Z세대가 주목하는 새로운 취미 활동", source: "문화일보", time: "11시간 전", readTime: "4분" },
  { id: 7, category: "IT/과학", title: "오픈소스 AI 모델, 상용 모델 성능 추월", source: "테크크런치", time: "9시간 전", readTime: "3분" },
  { id: 8, category: "경제", title: "스타트업 투자 트렌드 2026", source: "벤처타임즈", time: "10시간 전", readTime: "6분" },
];

const quizData = [
  { id: "q1", tag: "#양자컴퓨터", question: "양자컴퓨터는 기존 컴퓨터보다 항상 빠를까요?", participants: 8421, articleId: 3 },
  { id: "q2", tag: "#글로벌경제", question: "2026년 상반기 IMF 글로벌 성장률 전망치는?", participants: 5203, articleId: 2 },
  { id: "q3", tag: "#AI", question: "오픈소스 AI 모델이 상용 모델을 앞선 분야는?", participants: 12847, articleId: 1 },
  { id: "q4", tag: "#기후협약", question: "COP31 2035년 탄소 감축 목표치는?", participants: 3918, articleId: 5 },
];

const categoryMeta: Record<string, { emoji: string; desc: string }> = {
  "IT/과학": { emoji: "💻", desc: "기술·과학 최신 동향" },
  "경제": { emoji: "💰", desc: "시장·금융·산업 뉴스" },
  "생활/문화": { emoji: "🎨", desc: "라이프스타일·문화 트렌드" },
  "세계": { emoji: "🌍", desc: "국제 정세·글로벌 이슈" },
};

function ArticleCard({
  item,
  typeChip,
  onClick,
}: {
  item: typeof mockNews[number];
  typeChip: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex-shrink-0 w-40 text-left bg-white rounded-2xl overflow-hidden border border-gray-100 active:opacity-80"
    >
      <div className="w-full h-24 bg-gray-100 flex items-center justify-center">
        <span className="text-gray-300 text-xs">이미지</span>
      </div>
      <div className="p-3">
        <span className="inline-block text-[10px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full mb-2">
          {typeChip}
        </span>
        <p className="text-xs font-semibold leading-snug line-clamp-2 mb-1.5">{item.title}</p>
        <p className="text-[10px] text-gray-400">{item.source} · {item.readTime}</p>
      </div>
    </button>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-base font-bold">{title}</h2>
      <button className="text-xs text-gray-400">더 보기</button>
    </div>
  );
}

function HomeFeed({ onArticleClick }: { onArticleClick: (id: number) => void }) {
  const recommended = mockNews.slice(0, 4);
  const unfamiliar = mockNews.filter((n) => ["생활/문화", "세계"].includes(n.category));
  const frequent = mockNews.filter((n) => ["IT/과학", "경제"].includes(n.category));

  return (
    <div className="space-y-7 pb-8">
      {/* 추천 섹션 */}
      <div>
        <SectionHeader title="오늘의 기사" />
        <div className="flex gap-3 overflow-x-auto -mx-6 px-6 pb-1" style={{ scrollbarWidth: "none" }}>
          {recommended.map((item) => (
            <ArticleCard key={item.id} item={item} typeChip="추천" onClick={() => onArticleClick(item.id)} />
          ))}
        </div>
      </div>

      {/* 내 시야 기반 추천 — 낯선 주제 + 자주 보는 섞어서 */}
      <div>
        <SectionHeader title="내 시야 기반 추천" />
        <div className="flex gap-3 overflow-x-auto -mx-6 px-6 pb-1" style={{ scrollbarWidth: "none" }}>
          {unfamiliar.flatMap((u, i) =>
            [
              <ArticleCard key={u.id} item={u} typeChip="낯선 주제" onClick={() => onArticleClick(u.id)} />,
              ...(frequent[i]
                ? [<ArticleCard key={frequent[i].id} item={frequent[i]} typeChip="자주 보는" onClick={() => onArticleClick(frequent[i].id)} />]
                : []),
            ]
          )}
        </div>
      </div>

      {/* 퀴즈 — 중간에 */}
      <div>
        <SectionHeader title="🧠 퀴즈로 먼저 읽기" />
        <div className="flex gap-3 overflow-x-auto -mx-6 px-6 pb-1" style={{ scrollbarWidth: "none" }}>
          {quizData.map((quiz) => (
            <button
              key={quiz.id}
              onClick={() => onArticleClick(quiz.articleId)}
              className="flex-shrink-0 w-44 bg-gray-800 rounded-2xl p-4 text-left flex flex-col justify-between h-[130px] active:opacity-80"
            >
              <div>
                <span className="text-[10px] text-gray-400 block mb-1.5">{quiz.tag}</span>
                <p className="text-xs font-semibold text-white leading-snug">{quiz.question}</p>
              </div>
              <p className="text-[10px] text-gray-500">{quiz.participants.toLocaleString()}명 참여 중</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function CategoryFeed({ category, onArticleClick }: { category: string; onArticleClick: (id: number) => void }) {
  const meta = categoryMeta[category];
  const news = mockNews.filter((n) => n.category === category);
  return (
    <div className="pb-6">
      <div className="flex items-center gap-3 mb-5 pt-2">
        <span className="text-3xl">{meta.emoji}</span>
        <div>
          <h2 className="text-lg font-bold">{category}</h2>
          <p className="text-xs text-gray-400">{meta.desc}</p>
        </div>
      </div>
      {news.map((item, i, arr) => (
        <article
          key={item.id}
          onClick={() => onArticleClick(item.id)}
          className={`py-5 cursor-pointer active:opacity-70 ${i < arr.length - 1 ? "border-b border-gray-100" : ""}`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-gray-400">{item.time}</span>
            <span className="text-xs text-gray-300">·</span>
            <span className="text-xs text-orange-400">{item.readTime} 읽기</span>
          </div>
          <h3 className="font-bold text-base leading-snug mb-1">{item.title}</h3>
          <span className="text-xs text-gray-400">{item.source}</span>
        </article>
      ))}
    </div>
  );
}

export function Home() {
  const [activeCategory, setActiveCategory] = useState("전체");
  const navigate = useNavigate();
  const goToArticle = (id: number) => navigate(`/article/${id}`);

  return (
    <div className="h-full flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg" />
          <span className="font-bold">지식 공유</span>
        </div>
        <button className="p-2">
          <Bell className="w-6 h-6 text-gray-700" />
        </button>
      </header>

      <div className="flex gap-2 px-6 py-3 overflow-x-auto border-b border-gray-100" style={{ scrollbarWidth: "none" }}>
        {categories.map((cat) =>
          cat === "전체" ? (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm font-semibold rounded-full whitespace-nowrap transition-colors ${
                activeCategory === cat ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-500"
              }`}
            >
              {cat}
            </button>
          ) : (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-sm rounded-full whitespace-nowrap transition-colors border ${
                activeCategory === cat ? "border-orange-400 text-orange-500 bg-orange-50" : "border-gray-200 text-gray-500"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      <div className="flex-1 overflow-auto px-6 pt-5">
        {activeCategory === "전체"
          ? <HomeFeed onArticleClick={goToArticle} />
          : <CategoryFeed category={activeCategory} onArticleClick={goToArticle} />
        }
      </div>
    </div>
  );
}
