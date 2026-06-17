import { Bell, ChevronDown } from "lucide-react";

const bubbleData = [
  { name: "IT/과학", value: 32, color: "#FF8A65", size: 180, x: 55, y: 45 },
  { name: "경제", value: 28, color: "#FF9E80", size: 150, x: 25, y: 60 },
  { name: "생활/문화", value: 9, color: "#FFCCBC", size: 100, x: 75, y: 25 },
  { name: "세계", value: 0, color: "#BDBDBD", size: 90, x: 70, y: 55 },
];

export function Dashboard() {
  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg"></div>
        </div>
        <button className="p-2">
          <Bell className="w-6 h-6 text-gray-700" />
        </button>
      </header>

      <div className="flex-1 overflow-auto">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold">○○○님, 안녕하세요!</h1>
            <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-lg text-sm">
              <span>최근 2월</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 mb-4 relative">
            <svg
              viewBox="0 0 100 80"
              className="w-full h-64"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,138,101,0.05) 0%, rgba(255,255,255,0) 70%)",
              }}
            >
              <defs>
                <pattern
                  id="dots"
                  x="0"
                  y="0"
                  width="4"
                  height="4"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1" cy="1" r="0.5" fill="#E0E0E0" />
                </pattern>
              </defs>
              <rect width="100" height="80" fill="url(#dots)" />

              {bubbleData.map((bubble) => (
                <g key={bubble.name}>
                  <circle
                    cx={bubble.x}
                    cy={bubble.y}
                    r={bubble.size / 15}
                    fill={bubble.color}
                    opacity="0.9"
                  />
                  <text
                    x={bubble.x}
                    y={bubble.y - 1}
                    textAnchor="middle"
                    className="text-[3px] font-semibold"
                    fill="white"
                  >
                    {bubble.name}
                  </text>
                  <text
                    x={bubble.x}
                    y={bubble.y + 2}
                    textAnchor="middle"
                    className="text-[4px] font-bold"
                    fill="white"
                  >
                    {bubble.value}%
                  </text>
                  {bubble.name === "경제" && (
                    <g>
                      <circle
                        cx={bubble.x - 8}
                        cy={bubble.y - 6}
                        r="2.5"
                        fill="#D32F2F"
                      />
                      <text
                        x={bubble.x - 8}
                        y={bubble.y - 5}
                        textAnchor="middle"
                        className="text-[2.5px] font-bold"
                        fill="white"
                      >
                        8
                      </text>
                    </g>
                  )}
                </g>
              ))}
            </svg>

          </div>

        </div>
      </div>
    </div>
  );
}
