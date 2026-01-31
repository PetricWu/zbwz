import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import config from '@/config';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center py-12">
        <div className="text-center">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
            <p className="text-2xl text-foreground mb-2">
              页面不存在
            </p>
            <p className="text-muted-foreground">
              抱歉，您访问的页面不存在或已被删除
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="btn-primary px-8 py-3 text-white font-medium inline-flex items-center justify-center"
            >
              返回首页
            </Link>
            <Link
              href="/articles"
              className="px-8 py-3 border border-border text-foreground font-medium inline-flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            >
              浏览文章
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
