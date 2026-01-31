import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Breadcrumb from '@/components/Breadcrumb';
import config from '@/config';

export const metadata: Metadata = {
  title: '联系方式',
  description: '联系我们',
};

export default function ContactPage() {
  const breadcrumbItems = [
    { name: '首页', href: '/' },
    { name: '联系方式', href: '/contact' },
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
            联系我们
          </h1>

          {/* 内容区 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 联系信息 */}
            <div className="bg-white p-8 border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-6">
                联系信息
              </h2>

              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      地址
                    </h3>
                    <p className="text-muted-foreground">
                      {config.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      电话
                    </h3>
                    <p className="text-muted-foreground">
                      {config.contact.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      邮箱
                    </h3>
                    <p className="text-muted-foreground">
                      {config.contact.email}
                    </p>
                  </div>
                </div>

                {config.contact.wechat && (
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">
                        微信公众号
                      </h3>
                      <p className="text-muted-foreground">
                        {config.contact.wechat}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 工作时间 */}
            <div className="bg-white p-8 border border-border">
              <h2 className="text-2xl font-semibold text-foreground mb-6">
                工作时间
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-border">
                  <span className="text-foreground">周一至周五</span>
                  <span className="text-muted-foreground">09:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-border">
                  <span className="text-foreground">周六</span>
                  <span className="text-muted-foreground">09:00 - 12:00</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-foreground">周日</span>
                  <span className="text-muted-foreground">休息</span>
                </div>
              </div>

              <div className="mt-8 p-4 bg-secondary">
                <p className="text-sm text-muted-foreground">
                  <strong>温馨提示：</strong>
                  <br />
                  如有紧急事宜，请直接拨打我们的服务热线，我们将竭诚为您服务。
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
