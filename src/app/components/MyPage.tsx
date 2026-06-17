import { ChevronRight, Bell, Settings, HelpCircle, LogOut, Heart } from "lucide-react";
import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";

const categories = [
  { id: "it", name: "IT/과학", icon: "💻" },
  { id: "economy", name: "경제", icon: "💰" },
  { id: "life", name: "생활/문화", icon: "🎨" },
  { id: "world", name: "세계", icon: "🌍" },
  { id: "politics", name: "정치", icon: "🏛️" },
  { id: "sports", name: "스포츠", icon: "⚽" },
];

export function MyPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(["it", "economy"]);

  const menuItems = [
    { icon: Bell, label: "알림 설정", hasChevron: true },
    { icon: Settings, label: "환경 설정", hasChevron: true },
    { icon: HelpCircle, label: "도움말", hasChevron: true },
  ];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="text-xl font-bold">마이페이지</h1>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="bg-white px-6 py-8 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              U
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-1">○○○님</h2>
              <p className="text-sm text-gray-500">user@example.com</p>
            </div>
          </div>
        </div>

        <div className="bg-white mb-4">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700">활동 통계</h3>
          </div>
          <div className="grid grid-cols-3 divide-x divide-gray-100">
            <div className="px-6 py-4 text-center">
              <div className="text-2xl font-bold text-orange-500 mb-1">24</div>
              <div className="text-xs text-gray-500">읽은 기사</div>
            </div>
            <div className="px-6 py-4 text-center">
              <div className="text-2xl font-bold text-orange-500 mb-1">5</div>
              <div className="text-xs text-gray-500">북마크</div>
            </div>
            <div className="px-6 py-4 text-center">
              <div className="text-2xl font-bold text-orange-500 mb-1">7일</div>
              <div className="text-xs text-gray-500">연속 방문</div>
            </div>
          </div>
        </div>

        <div className="bg-white mb-4">
          <div className="px-6 py-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full flex items-center justify-between p-4 bg-orange-50 rounded-xl border-2 border-orange-200 hover:border-orange-300 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-orange-500" />
                <div className="text-left">
                  <div className="font-semibold text-gray-900">관심 카테고리 설정</div>
                  <div className="text-xs text-gray-600 mt-0.5">
                    {selectedCategories.length > 0
                      ? `${categories
                          .filter((c) => selectedCategories.includes(c.id))
                          .map((c) => c.name)
                          .join(", ")}`
                      : "카테고리를 선택해주세요"}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-orange-500" />
            </button>
          </div>
        </div>

        <div className="bg-white mb-4">
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700">설정</h3>
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className="w-full flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-b-0"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-gray-600" />
                  <span>{item.label}</span>
                </div>
                {item.hasChevron && (
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                )}
              </button>
            );
          })}
        </div>

        <div className="bg-white">
          <button className="w-full flex items-center gap-3 px-6 py-4 text-red-500">
            <LogOut className="w-5 h-5" />
            <span>로그아웃</span>
          </button>
        </div>
      </div>

      <Dialog.Root open={isModalOpen} onOpenChange={setIsModalOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 z-40" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 w-[90%] max-w-sm z-50">
            <Dialog.Title className="text-xl font-bold mb-2">
              관심 카테고리 설정
            </Dialog.Title>
            <Dialog.Description className="text-sm text-gray-600 mb-6">
              관심있는 카테고리를 선택하면 맞춤 기사를 추천해드려요
            </Dialog.Description>

            <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto">
              {categories.map((category) => {
                const isSelected = selectedCategories.includes(category.id);
                return (
                  <button
                    key={category.id}
                    onClick={() => {
                      if (isSelected) {
                        setSelectedCategories(
                          selectedCategories.filter((id) => id !== category.id)
                        );
                      } else {
                        setSelectedCategories([
                          ...selectedCategories,
                          category.id,
                        ]);
                      }
                    }}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                      isSelected
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    <span className="text-2xl">{category.icon}</span>
                    <span
                      className={`font-medium ${
                        isSelected ? "text-orange-600" : "text-gray-700"
                      }`}
                    >
                      {category.name}
                    </span>
                    {isSelected && (
                      <span className="ml-auto text-orange-500">✓</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-3">
              <Dialog.Close asChild>
                <button className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-medium">
                  취소
                </button>
              </Dialog.Close>
              <Dialog.Close asChild>
                <button className="flex-1 py-3 px-4 bg-orange-500 text-white rounded-xl font-medium">
                  완료
                </button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
