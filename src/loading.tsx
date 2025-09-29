import { useLottie } from "lottie-react";
import groovyWalkAnimation from "@/assets/groovyWalkAnimation.json";

/**
 * 客户端 Lottie Loading 组件
 */
export default function LottieLoading() {
  const options = {
    animationData: groovyWalkAnimation,
    loop: true,
    autoplay: true,
  };

  const { View } = useLottie(options, {
    width: 100,
    height: 100,
  });

  return (
    <div className="flex justify-center items-center h-screen flex-col">
      {View}
      <div className="text-1xl font-bold">Loading...</div>
    </div>
  );
}
