/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  devIndicators: {
    buildActivity: false, // 禁用构建活动指示器
    buildActivityPosition: 'bottom-right', // 也可以调整位置（如果不想完全隐藏）
  },
}

export default nextConfig
