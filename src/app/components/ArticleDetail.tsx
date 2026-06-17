import { ArrowLeft, MessageCircle, ChevronRight } from "lucide-react";
import { useNavigate, useParams, useSearchParams } from "react-router";

const articleData: Record<string, {
  id: number;
  category: string;
  tags: string[];
  title: string;
  date: string;
  source: string;
  readTime: string;
  summaryPoints: string[];
  sourceCount: number;
  commentCount: number;
  quiz?: { question: string; answer: string };
}> = {
  "1": {
    id: 1,
    category: "IT/과학",
    tags: ["#AI", "#언어모델", "#오픈AI", "#구글"],
    title: "AI 기술의 새로운 돌파구, 차세대 언어모델 발표",
    date: "2026.06.12. 목요일 오전",
    source: "테크뉴스",
    readTime: "4분",
    summaryPoints: [
      "오픈AI와 구글이 동시에 차세대 언어모델을 공개하며 AI 경쟁이 새로운 국면에 진입했습니다.",
      "두 모델 모두 기존 대비 추론 능력이 30% 이상 향상되었으며, 멀티모달 처리도 지원합니다.",
      "업계 전문가들은 이번 발표가 AI 상용화 속도를 크게 앞당길 것으로 전망합니다.",
    ],
    sourceCount: 42,
    commentCount: 318,
  },
  "2": {
    id: 2,
    category: "경제",
    tags: ["#IMF", "#경제전망", "#2026", "#글로벌"],
    title: "글로벌 경제 동향: 2026년 상반기 전망",
    date: "2026.06.12. 목요일 오전",
    source: "경제일보",
    readTime: "7분",
    summaryPoints: [
      "IMF는 2026년 상반기 글로벌 성장률을 3.1%로 예측하며 전년 대비 소폭 하락을 전망했습니다.",
      "미국과 유럽의 금리 인하 기조가 신흥국 경제에 긍정적 영향을 미칠 것으로 분석됩니다.",
      "AI 산업 투자 확대가 기술 분야 성장을 이끌며 전체 경제를 견인할 전망입니다.",
    ],
    sourceCount: 58,
    commentCount: 214,
    quiz: {
      question: "2026년 상반기 IMF 글로벌 성장률 전망치는?",
      answer: "3.1%입니다. 전년 대비 소폭 하락한 수치로, 금리 인하 기조와 AI 투자 확대가 주요 변수로 꼽힙니다.",
    },
  },
  "3": {
    id: 3,
    category: "IT/과학",
    tags: ["#양자컴퓨터", "#IBM", "#상용화", "#테크"],
    title: "양자컴퓨터 상용화 단계 진입",
    date: "2026.06.12. 목요일 오전",
    source: "사이언스데일리",
    readTime: "5분",
    summaryPoints: [
      "IBM이 1,000큐비트 이상의 양자 프로세서를 공개하며 상용화 가능성을 높였습니다.",
      "오류 수정 기술의 발전으로 실제 연산 정확도가 기존 대비 2배 향상되었습니다.",
      "금융, 제약, 물류 분야에서 초기 상용 서비스가 2027년 출시 예정입니다.",
    ],
    sourceCount: 31,
    commentCount: 156,
    quiz: {
      question: "양자컴퓨터는 기존 컴퓨터보다 항상 빠를까요?",
      answer: "아닙니다. 양자컴퓨터는 특정 연산(암호화, 시뮬레이션 등)에서만 압도적으로 빠르며, 일반 연산에서는 기존 컴퓨터가 더 효율적입니다.",
    },
  },
  "4": {
    id: 4,
    category: "생활/문화",
    tags: ["#제로웨이스트", "#MZ세대", "#친환경", "#라이프스타일"],
    title: "친환경 라이프스타일 트렌드 분석",
    date: "2026.06.11. 수요일 오후",
    source: "라이프매거진",
    readTime: "6분",
    summaryPoints: [
      "제로웨이스트 운동이 MZ세대를 중심으로 빠르게 확산되며 관련 시장이 연 40% 성장하고 있습니다.",
      "텀블러, 밀키트 등 친환경 제품 구매 비율이 전년 대비 2배 이상 증가했습니다.",
      "기업들도 ESG 경영 강화 차원에서 친환경 패키지 전환을 적극 추진 중입니다.",
    ],
    sourceCount: 27,
    commentCount: 89,
  },
  "5": {
    id: 5,
    category: "세계",
    tags: ["#COP31", "#기후협약", "#탄소중립", "#국제"],
    title: "국제 기후 협약 새로운 합의안 도출",
    date: "2026.06.11. 수요일 오전",
    source: "월드뉴스",
    readTime: "8분",
    summaryPoints: [
      "COP31에서 주요 20개국이 2035년까지 탄소 배출 50% 감축 목표에 서명했습니다.",
      "개발도상국 지원을 위한 1,000억 달러 기후 펀드 조성에도 합의가 이루어졌습니다.",
      "한국도 2030년 NDC 목표를 상향 조정하기로 발표하며 국제 사회의 주목을 받았습니다.",
    ],
    sourceCount: 66,
    commentCount: 423,
    quiz: {
      question: "COP31 2035년 탄소 감축 목표치는?",
      answer: "50%입니다. 주요 20개국이 2035년까지 탄소 배출을 50% 감축하는 목표에 서명했으며, 1,000억 달러 기후 펀드도 조성됩니다.",
    },
  },
};

export function ArticleDetail() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const isQuiz = searchParams.get("quiz") === "true";
  const article = id ? articleData[id] : null;

  if (!article) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        기사를 찾을 수 없어요
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      <header className="flex items-center px-4 py-3 border-b border-gray-100">
        <button onClick={() => navigate(-1)} className="p-1 mr-2">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </button>
        <span className="text-sm text-gray-500 font-medium">{article.source}</span>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="px-6 pt-5 pb-10">
          {isQuiz && article.quiz && (
            <div className="bg-gray-900 rounded-2xl p-4 mb-5">
              <p className="text-[10px] text-orange-400 font-semibold mb-2">Q. {article.quiz.question}</p>
              <div className="flex gap-2">
                <span className="text-orange-400 font-bold text-sm mt-0.5">A.</span>
                <p className="text-white text-sm leading-relaxed">{article.quiz.answer}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 mb-4">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs text-orange-500 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-xl font-bold leading-snug mb-2">
            {article.title}
          </h1>
          <p className="text-xs text-gray-400 mb-5">
            {article.date} · {article.readTime} 읽기
          </p>

          <div className="w-full h-44 bg-gray-100 rounded-xl mb-6 flex items-center justify-center">
            <span className="text-gray-300 text-sm">이미지</span>
          </div>

          <div className="rounded-xl border border-gray-100 bg-gray-50 p-4 mb-4">
            <p className="text-xs font-semibold text-gray-500 mb-3">간단 요약</p>
            <div className="space-y-2.5">
              {article.summaryPoints.map((point, i) => (
                <div key={i} className="flex gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-1.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700 leading-relaxed">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 px-3 py-2.5 bg-blue-50 rounded-lg">
            <div className="w-5 h-5 rounded-full bg-blue-400 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-[10px] font-bold">✓</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              <span className="font-semibold text-gray-700">{article.sourceCount}개 언론사</span>의 보도를 교차 검증하여 중립적인 내용으로 작성되었습니다.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100 px-6 py-3 flex items-center gap-4">
        <button className="flex items-center gap-1.5 text-gray-500">
          <MessageCircle className="w-5 h-5" />
          <span className="text-sm">{article.commentCount}</span>
        </button>
        <button className="flex-1 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 font-medium">
          퀴즈
        </button>
        <button className="flex items-center gap-1 py-2 px-4 bg-orange-500 rounded-lg text-sm text-white font-medium">
          다음
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
