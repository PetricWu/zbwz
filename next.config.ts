import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // 静态导出配置 - 用于部署到 Netlify 等静态托管平台
  output: 'export',
  
  // 移除 trailingSlash 以确保 URL 规范
  trailingSlash: false,
  
  // 配置图片优化（静态导出时需要注意）
  images: {
    unoptimized: true, // 静态导出需要禁用图片优化
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lf-coze-web-cdn.coze.cn',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'coze-coding-dev.tos.coze.site',
        pathname: '/**',
      },
    ],
  },
  
  // 允许开发域名
  allowedDevOrigins: ['*.dev.coze.site'],
};

export default nextConfig;
