import React, { lazy } from "react";

/**
 * 懒加载组件的路径映射
 * 因为动态导入需要在编译时确定路径，所以使用映射表
 */
const componentMap: Record<
  string,
  () => Promise<{ default: React.ComponentType }>
> = {
  "@/pages/App": () => import("../pages/App"),
  "@/pages/About": () => import("../pages/About"),
};

/**
 * 根据路径懒加载组件
 * @param path - 组件路径
 * @returns 懒加载的组件
 */
const lazyLoad = (path: string) => {
  const importFn = componentMap[path];
  if (!importFn) {
    throw new Error(`Unknown component path: ${path}`);
  }
  return lazy(importFn);
};

export default lazyLoad;
