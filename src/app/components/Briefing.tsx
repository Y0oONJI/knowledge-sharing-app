import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronRight } from "lucide-react";

const today = new Date();
const DAY = ["일", "월", "화", "수", "목", "금", "토"];
const dateStr = `${today.getMonth() + 1}월 ${today.getDate()}일 ${DAY[today.getDay()]}요일`;

// 이번 주 클릭 상위 → 랜덤 5개 (mock: 클릭순 정렬 후 고정)
const briefingArticles = [
  {
    id: 7,
    title: "오픈소스 AI 모델, 상용 모델 성능 추월",
    summaryPoints: [
      "메타의 오픈소스 모델이 GPT-5, Gemini Ultra를 주요 벤치마크에서 앞서며 업계를 놀라게 했습니다.",
      "코딩·수학 추론 분야에서 특히 압도적인 성능 차이를 보이며 실용성이 입증됐습니다.",
      "AI 민주화 논의가 다시 불붙으며 오픈소스 생태계 투자가 급증하고 있습니다.",
    ],
  },
  {
    id: 3,
    title: "양자컴퓨터 상용화 단계 진입",
    summaryPoints: [
      "IBM이 1,000큐비트 이상의 양자 프로세서를 공개하며 상용화 가능성을 높였습니다.",
      "오류 수정 기술의 발전으로 실제 연산 정확도가 기존 대비 2배 향상되었습니다.",
      "금융, 제약, 물류 분야에서 초기 상용 서비스가 2027년 출시 예정입니다.",
    ],
  },
  {
    id: 5,
    title: "국제 기후 협약 새로운 합의안 도출",
    summaryPoints: [
      "COP31에서 주요 20개국이 2035년까지 탄소 배출 50% 감축 목표에 서명했습니다.",
      "개발도상국 지원을 위한 1,000억 달러 기후 펀드 조성에도 합의가 이루어졌습니다.",
      "한국도 2030년 NDC 목표를 상향 조정하기로 발표하며 국제 사회의 주목을 받았습니다.",
    ],
  },
  {
    id: 1,
    title: "AI 기술의 새로운 돌파구, 차세대 언어모델 발표",
    summaryPoints: [
      "오픈AI와 구글이 동시에 차세대 언어모델을 공개하며 AI 경쟁이 새로운 국면에 진입했습니다.",
      "두 모델 모두 기존 대비 추론 능력이 30% 이상 향상되었으며, 멀티모달 처리도 지원합니다.",
      "업계 전문가들은 이번 발표가 AI 상용화 속도를 크게 앞당길 것으로 전망합니다.",
    ],
  },
  {
    id: 2,
    title: "글로벌 경제 동향: 2026년 상반기 전망",
    summaryPoints: [
      "IMF는 2026년 상반기 글로벌 성장률을 3.1%로 예측하며 전년 대비 소폭 하락을 전망했습니다.",
      "미국과 유럽의 금리 인하 기조가 신흥국 경제에 긍정적 영향을 미칠 것으로 분석됩니다.",
      "AI 산업 투자 확대가 기술 분야 성장을 이끌며 전체 경제를 견인할 전망입니다.",
    ],
  },
];

export function Briefing() {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  const article = briefingArticles[current];
  const isLast = current === briefingArticles.length - 1;

  return (
    <div className="h-full flex items-center justify-center bg-gray-900">
      <div className="w-full h-full max-w-md mx-auto bg-white flex flex-col">
        {/* 헤더 */}
        <div className="px-6 pt-14 pb-4">
          <div className="flex items-start justify-between mb-5">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">{dateStr}</p>
              <p className="text-sm font-bold text-gray-900">오늘의 브리핑</p>
            </div>
            <button
              onClick={() => navigate("/")}
              className="text-sm text-gray-400 mt-1"
            >
              나가기
            </button>
          </div>

          {/* 프로그레스 바 */}
          <div className="flex gap-1.5">
            {briefingArticles.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                  i <= current ? "bg-gray-900" : "bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 콘텐츠 */}
        <div className="flex-1 overflow-auto px-6 py-5">
          <h1
            onClick={() => navigate(`/article/${article.id}`)}
            className="text-2xl font-bold leading-snug mb-5 cursor-pointer underline decoration-blue-400 text-blue-700"
          >
            {article.title}
          </h1>

          <div className="w-full h-44 bg-gray-100 rounded-2xl mb-6 flex items-center justify-center">
            <span className="text-gray-400 text-sm">이미지</span>
          </div>

          <div className="space-y-2.5">
            {article.summaryPoints.map((point, i) => (
              <div key={i} className="flex gap-3 px-4 py-3.5 bg-gray-50 rounded-xl">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                <p className="text-sm text-gray-700 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="px-6 pb-10 pt-3">
          <button
            onClick={() => navigate(`/article/${article.id}`)}
            className="w-full flex items-center justify-center gap-1 text-sm text-gray-400 mb-4"
          >
            자세한 뉴스 보러가기
            <ChevronRight className="w-4 h-4" />
          </button>

          {isLast ? (
            <button
              onClick={() => navigate("/")}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-sm"
            >
              브리핑 완료
            </button>
          ) : (
            <button
              onClick={() => setCurrent((c) => c + 1)}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold text-sm"
            >
              다음
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
