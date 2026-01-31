import { Metadata } from 'next';
import Link from 'next/link';
import { getAllArticles } from '@/lib/markdown';
import config from '@/config';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import Carousel from '@/components/Carousel';
import { TenderIllustration, GovernmentIllustration, ConstructionIllustration, SupportIllustration } from '@/components/Illustrations';

export const metadata: Metadata = {
  title: `${config.site.name} - ${config.site.description}`,
  description: config.site.description,
  keywords: config.site.keywords,
};

export default function Home() {
  const articles = getAllArticles().slice(0, 5); // 获取最新5篇文章

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* 轮播图 Hero Section */}
        <Carousel />

        {/* 数据统计区 */}
        <section className="py-12 bg-white shadow-sm">
          <div className="container-main">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-sm text-muted-foreground">服务年限</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">完成项目</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-sm text-muted-foreground">客户满意度</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">24h</div>
                <div className="text-sm text-muted-foreground">快速响应</div>
              </div>
            </div>
          </div>
        </section>

        {/* 分类快捷入口 - 优化设计 */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="container-main">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                行业服务
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                提供全方位的招标代理服务，覆盖各个行业领域
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {config.categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/articles?category=${category.slug}`}
                  className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 hover:border-primary/30"
                >
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {category.icon}
                  </div>
                  <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                    {category.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 最新文章 - 优化卡片样式 */}
        <section className="py-16 bg-white">
          <div className="container-main">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-2">
                  最新文章
                </h2>
                <p className="text-muted-foreground">
                  了解最新的招标政策、行业动态和服务指南
                </p>
              </div>
              <Link
                href="/articles"
                className="hidden md:inline-flex items-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-[#004a85] transition-all shadow-md hover:shadow-lg"
              >
                查看全部
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => (
                  <Link
                    key={article.slug}
                    href={`/article/${article.slug}`}
                    className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary/30 overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                          {article.category || '公告'}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {new Date(article.date).toLocaleDateString('zh-CN')}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">阅读更多</span>
                      <svg className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-xl">
                <svg className="w-16 h-16 mx-auto text-muted-foreground mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-muted-foreground mb-4">
                  暂无文章，请在 /markdown 文件夹中添加 Markdown 文件
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-[#004a85] transition-all"
                >
                  联系我们
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* 服务优势 - 添加插图 */}
        <section className="py-16 bg-gradient-to-br from-[#E8F4F8] to-white">
          <div className="container-main">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary mb-4">
                服务优势
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                专业、高效、诚信，为您提供优质的招标代理服务
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="w-32 h-32 mx-auto mb-4">
                  <TenderIllustration />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 text-center group-hover:text-primary transition-colors">
                  专业团队
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  拥有多年从业经验的专业团队，熟悉各类招标流程和法规
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="w-32 h-32 mx-auto mb-4">
                  <ConstructionIllustration />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 text-center group-hover:text-primary transition-colors">
                  高效服务
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  严格把控项目进度，确保招标工作按时完成
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="w-32 h-32 mx-auto mb-4">
                  <GovernmentIllustration />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 text-center group-hover:text-primary transition-colors">
                  诚信经营
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  遵守相关法律法规，坚持公开、公平、公正原则
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                <div className="w-32 h-32 mx-auto mb-4">
                  <SupportIllustration />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2 text-center group-hover:text-primary transition-colors">
                  优质服务
                </h3>
                <p className="text-sm text-muted-foreground text-center">
                  为客户提供全程跟踪服务，确保项目顺利实施
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 联系我们 CTA */}
        <section className="py-16 bg-primary">
          <div className="container-main">
            <div className="text-center text-white">
              <h2 className="text-3xl font-bold mb-4">
                需要招标代理服务？
              </h2>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                我们随时为您提供专业的咨询服务
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
              >
                立即联系我们
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
