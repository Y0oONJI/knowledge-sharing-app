import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Dashboard } from "./components/Dashboard";
import { ArticleList } from "./components/ArticleList";
import { MyPage } from "./components/MyPage";
import { ArticleDetail } from "./components/ArticleDetail";
import { Briefing } from "./components/Briefing";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "dashboard", Component: Dashboard },
      { path: "articles", Component: ArticleList },
      { path: "mypage", Component: MyPage },
      { path: "article/:id", Component: ArticleDetail },
    ],
  },
  {
    path: "/briefing",
    Component: Briefing,
  },
]);
