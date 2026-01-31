import { getAllArticles } from '@/lib/markdown';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import ArticleSearch from '@/components/ArticleSearch';

interface Article {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category?: string;
}

export default function ArticlesPage() {
  // 服务器端直接获取所有文章
  const allArticles = getAllArticles();

  const breadcrumbItems = [
    { name: '首页', href: '/' },
    { name: '文章列表', href: '/articles' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* 页面头部 */}
        <section className="bg-gradient-to-br from-[#005EA5] to-[#004a85] py-12">
          <div className="container-main">
            <div className="text-center text-white">
              <h1 className="text-4xl font-bold mb-4">
                文章列表
              </h1>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                浏览我们的最新文章，了解招标政策和行业动态
              </p>
            </div>
          </div>
        </section>

        <div className="container-main py-8">
          {/* 面包屑 */}
          <Breadcrumb items={breadcrumbItems} />

          {/* 客户端搜索组件 */}
          <ArticleSearch articles={allArticles} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
