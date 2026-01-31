import { notFound } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import { getArticleBySlug, getAllArticles } from '@/lib/markdown';
import { marked } from 'marked';
import { extractHeadings } from '@/lib/markdown';
import config from '@/config';

interface PageProps {
  params: {
    slug: string;
  };
}

// 静态导出必需：生成所有文章的静态参数
export function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    return {
      title: '文章不存在',
    };
  }

  return {
    title: `${article.title} | ${config.site.name}`,
    description: article.description,
    keywords: article.keywords,
  };
}

export default function ArticlePage({ params }: PageProps) {
  const article = getArticleBySlug(params.slug);
  const headings = article ? extractHeadings(article.content) : [];

  if (!article) {
    notFound();
  }

  const breadcrumbItems = [
    { name: '首页', href: '/' },
    { name: '文章列表', href: '/articles' },
    { name: article.title, href: `/article/${params.slug}` },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container-main">
          {/* 面包屑 */}
          <Breadcrumb items={breadcrumbItems} />

          {/* 文章主体 */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
            {/* 左侧内容区 */}
            <div className="lg:col-span-3">
              <article className="bg-white p-6 md:p-8">
                <h1 className="text-3xl font-bold text-primary mb-4">
                  {article.title}
                </h1>
                <div className="flex items-center text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <time dateTime={article.date}>
                    {new Date(article.date).toLocaleDateString('zh-CN')}
                  </time>
                </div>

                <div
                  className="markdown-content"
                  dangerouslySetInnerHTML={{ __html: marked(article.content) }}
                />
              </article>
            </div>

            {/* 右侧目录导航 */}
            {headings.length > 0 && (
              <aside className="hidden lg:block lg:col-span-1">
                <div className="toc-nav">
                  <h3 className="text-lg font-semibold text-primary mb-4">目录</h3>
                  <ul>
                    {headings.map((heading) => (
                      <li key={heading.id} style={{ paddingLeft: `${(heading.level - 2) * 1}rem` }}>
                        <a
                          href={`#${heading.id}`}
                          className="toc-link"
                        >
                          {heading.text}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
