import { Outlet, useLocation, Link } from "react-router";
import { Home, BarChart3, FileText, User } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "홈", icon: Home },
    { path: "/dashboard", label: "대시보드", icon: BarChart3 },
    { path: "/articles", label: "리포트", icon: FileText },
    { path: "/mypage", label: "마이페이지", icon: User },
  ];

  return (
    <div className="h-full flex items-center justify-center bg-gray-900">
      <div className="w-full h-full max-w-md mx-auto bg-white flex flex-col shadow-2xl">
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>

        <nav className="border-t border-gray-200 bg-white">
          <div className="flex items-center justify-around h-16">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex flex-col items-center justify-center gap-1 flex-1 h-full"
                >
                  <Icon
                    className={`w-6 h-6 ${
                      isActive ? "text-orange-500" : "text-gray-400"
                    }`}
                  />
                  <span
                    className={`text-xs ${
                      isActive ? "text-orange-500" : "text-gray-400"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
