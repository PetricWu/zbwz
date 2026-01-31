'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Slide {
  title: string;
  description: string;
  image?: string;
  color?: string;
}

const slides: Slide[] = [
  {
    title: '专业的招标代理服务',
    description: '为您提供全方位的招投标解决方案，专业、高效、诚信',
    color: 'from-[#005EA5] to-[#007ACC]',
  },
  {
    title: '政府采购招标',
    description: '严格按照政府采购法规定，确保公开、公平、公正',
    color: 'from-[#2E7D32] to-[#4CAF50]',
  },
  {
    title: '工程招标代理',
    description: '丰富的工程招标经验，为您提供专业的代理服务',
    color: 'from-[#F57C00] to-[#FF9800]',
  },
  {
    title: '服务承诺',
    description: '全程跟踪服务，确保项目顺利实施',
    color: 'from-[#7B1FA2] to-[#9C27B0]',
  },
];

export default function Carousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative overflow-hidden">
      <div className="relative h-[500px] md:h-[600px]">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.color}`}>
              {/* 装饰性图案 */}
              <div className="absolute inset-0 opacity-10">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <pattern
                    id={`grid-${index}`}
                    width="10"
                    height="10"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 10 0 L 0 0 0 10"
                      fill="none"
                      stroke="white"
                      strokeWidth="0.5"
                    />
                  </pattern>
                  <rect width="100" height="100" fill={`url(#grid-${index})`} />
                </svg>
              </div>

              {/* 装饰圆圈 */}
              <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-20 left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

              {/* 内容 */}
              <div className="relative z-10 container-main h-full flex items-center">
                <div className="max-w-3xl text-white">
                  <h2 className="text-4xl md:text-6xl font-bold mb-6">
                    {slide.title}
                  </h2>
                  <p className="text-xl md:text-2xl opacity-90 mb-8">
                    {slide.description}
                  </p>
                  <div className="flex gap-4">
                    <button className="px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl">
                      了解更多
                    </button>
                    <button className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/30 transition-all border border-white/30">
                      联系我们
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* 导航按钮 */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all z-20"
          aria-label="上一张"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all z-20"
          aria-label="下一张"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* 指示器 */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'w-8 bg-white'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`幻灯片 ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
