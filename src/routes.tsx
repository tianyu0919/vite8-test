import React, { Suspense } from "react";
import lazyLoad from "./utils/loadable";
import LottieLoading from "./loading";

/**
 * 包装懒加载组件，添加 Suspense 边界处理加载状态
 * @param LazyComponent - 懒加载的组件
 * @returns 包装了 Suspense 的组件
 */
const wrapLazyComponent = (LazyComponent: React.ComponentType) => (
  <Suspense fallback={<LottieLoading />}>
    <LazyComponent />
  </Suspense>
);

export const routes = [
  {
    path: "/",
    element: wrapLazyComponent(lazyLoad("@/pages/App")),
  },
  {
    path: "/about",
    element: wrapLazyComponent(lazyLoad("@/pages/About")),
  },
  {
    path: "*",
    element: (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
          <p className="text-xl text-gray-600 mb-8">页面未找到</p>
          <a 
            href="/" 
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            返回首页
          </a>
        </div>
      </div>
    ),
  },
];
