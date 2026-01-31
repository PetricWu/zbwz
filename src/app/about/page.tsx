import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import config from '@/config';

export const metadata: Metadata = {
  title: '关于我们',
  description: '关于招标代理机构',
};

export default function AboutPage() {
  const breadcrumbItems = [
    { name: '首页', href: '/' },
    { name: '关于我们', href: '/about' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container-main">
          {/* 面包屑 */}
          <Breadcrumb items={breadcrumbItems} />

          {/* 页面标题 */}
          <h1 className="text-3xl font-semibold text-primary mb-8 mt-8">
            关于我们
          </h1>

          {/* 内容区 */}
          <div className="bg-white p-8 border border-border">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                机构简介
              </h2>
              <p className="text-foreground leading-1.8 mb-4">
                {config.site.name}是一家专业的招标代理服务机构，致力于为各类企业和政府部门提供全方位的招投标解决方案。我们拥有经验丰富的专业团队，熟悉各类招标流程和法规，能够为客户提供高效、专业的服务。
              </p>
              <p className="text-foreground leading-1.8 mb-4">
                自成立以来，我们始终秉承"专业、诚信、高效"的服务理念，成功完成了众多大型项目的招标代理工作，赢得了客户的广泛好评。我们将继续努力，为客户提供更优质的服务。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                业务范围
              </h2>
              <ul className="space-y-2 text-foreground">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>政府采购招标代理</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>工程招标代理</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>服务招标代理</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>货物招标代理</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>招投标咨询服务</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                服务优势
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    专业团队
                  </h3>
                  <p className="text-foreground text-sm">
                    拥有多年从业经验的专业团队，熟悉各类招标流程和法规
                  </p>
                </div>
                <div className="p-4 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    高效服务
                  </h3>
                  <p className="text-foreground text-sm">
                    严格把控项目进度，确保招标工作按时完成
                  </p>
                </div>
                <div className="p-4 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    诚信经营
                  </h3>
                  <p className="text-foreground text-sm">
                    遵守相关法律法规，坚持公开、公平、公正原则
                  </p>
                </div>
                <div className="p-4 bg-secondary">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    优质服务
                  </h3>
                  <p className="text-foreground text-sm">
                    为客户提供全程跟踪服务，确保项目顺利实施
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
