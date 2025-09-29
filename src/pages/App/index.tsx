import { useState } from "react";
import { Button, addToast } from "@heroui/react";
import { Link } from "react-router";
import reactLogo from "@/assets/react.svg";
import viteLogo from "/vite.svg";
import "./index.less";

/**
 * App 主页面组件
 * 使用 Tailwind CSS 和 HeroUI 构建现代化界面
 * 包含计数器功能和导航到 About 页面的按钮
 */
function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* 头部导航栏 */}
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <img src={reactLogo} className="h-8 w-8" alt="React logo" />
              <span className="text-xl font-bold text-gray-800">我的应用</span>
            </div>
            <Button
              color="primary"
              variant="shadow"
              onClick={() => {
                addToast({
                  title: "xixi",
                  description: "xixi",
                  color: "primary",
                  variant: "solid",
                });
              }}
            >
              xixi
            </Button>
            <Button as={Link} to="/about" color="primary" variant="shadow">
              前往 About 页面
            </Button>
          </div>
        </div>
      </nav>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          {/* 欢迎标题 */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            🚀 欢迎来到
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Vite + React
            </span>
          </h1>

          {/* Logo 区域 */}
          <div className="flex justify-center items-center space-x-8 mb-12">
            <a
              href="https://vite.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="transform hover:scale-110 transition-all duration-300"
            >
              <img
                src={viteLogo}
                className="h-16 w-16 hover:opacity-80 transition-opacity"
                alt="Vite logo"
              />
            </a>
            <a
              href="https://react.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="transform hover:scale-110 transition-all duration-300"
            >
              <img
                src={reactLogo}
                className="h-16 w-16 hover:opacity-80 transition-opacity animate-spin-slow"
                alt="React logo"
              />
            </a>
          </div>

          {/* 计数器卡片 */}
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              互动计数器
            </h2>

            <div className="text-6xl font-bold text-blue-600 mb-6">{count}</div>

            <div className="space-y-4">
              <Button
                onClick={() => setCount((count) => count + 1)}
                color="primary"
                size="lg"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600"
              >
                ➕ 增加计数
              </Button>

              <Button
                onClick={() => setCount((count) => count - 1)}
                color="secondary"
                variant="bordered"
                size="lg"
                className="w-full"
                isDisabled={count <= 0}
              >
                ➖ 减少计数
              </Button>

              <Button
                onClick={() => setCount(0)}
                color="danger"
                variant="light"
                size="sm"
                className="w-full"
                isDisabled={count === 0}
              >
                🔄 重置
              </Button>
            </div>
          </div>

          {/* 功能卡片区域 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">超快构建</h3>
              <p className="text-gray-600">基于 Vite 的极速开发体验</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">现代设计</h3>
              <p className="text-gray-600">HeroUI + Tailwind CSS 最佳组合</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-2">React 19</h3>
              <p className="text-gray-600">最新版 React 享受强大功能</p>
            </div>
          </div>

          {/* 底部链接 */}
          <div className="space-y-4">
            <p className="text-gray-600">
              点击上方的 logo 了解更多信息，或者探索 About 页面
            </p>

            <Button
              as={Link}
              to="/about"
              variant="bordered"
              size="lg"
              className="border-2 border-purple-500 text-purple-600 hover:bg-purple-50"
            >
              🔍 探索 About 页面
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
