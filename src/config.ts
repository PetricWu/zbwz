/**
 * 网站配置文件
 * 仅需修改以下配置即可完成网站基础设置
 */

export interface SiteConfig {
  site: {
    name: string;
    description: string;
    keywords: string;
    url: string;
    logo: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    wechat: string;
  };
  markdown: {
    path: string;
  };
  seo: {
    defaultKeywords: string;
    baiduAnalyticsId: string;
    googleAnalyticsId: string;
    baiduSiteVerification: string;
    googleSiteVerification: string;
  };
  pagination: {
    articlesPerPage: number;
  };
  navigation: Array<{
    name: string;
    href: string;
  }>;
  categories: Array<{
    name: string;
    icon: string;
    slug: string;
  }>;
}

const config: SiteConfig = {
  // 网站基本信息
  site: {
    name: '招标代理机构',
    description: '专业的招标代理服务，为您提供全方位的招投标解决方案',
    keywords: '招标代理,招投标,政府采购,工程招标,政策解读',
    url: 'https://your-domain.netlify.app', // 修改为您的实际域名
    logo: '/images/logo.png',
  },

  // 机构联系方式
  contact: {
    phone: '400-888-8888',
    email: 'contact@example.com',
    address: '北京市朝阳区',
    wechat: 'your-wechat-id', // 微信公众号ID（可选）
  },

  // Markdown 文件配置
  markdown: {
    path: './markdown', // Markdown 文件存储路径
  },

  // SEO 配置
  seo: {
    // 默认关键词（文章没有指定关键词时使用）
    defaultKeywords: '招标代理,招投标,政府采购,工程招标,项目公告,政策解读',

    // 百度统计代码（可选）
    baiduAnalyticsId: '', // 替换为您的百度统计ID

    // 谷歌统计代码（可选）
    googleAnalyticsId: '', // 替换为您的谷歌统计ID

    // 百度站长平台验证代码（可选）
    baiduSiteVerification: '', // 替换为您的百度站长验证码

    // 谷歌站长平台验证代码（可选）
    googleSiteVerification: '', // 替换为您的谷歌站长验证码
  },

  // 分页配置
  pagination: {
    articlesPerPage: 10, // 每页显示的文章数量
  },

  // 导航菜单配置
  navigation: [
    { name: '首页', href: '/' },
    { name: '文章列表', href: '/articles' },
    { name: '关于我们', href: '/about' },
    { name: '联系方式', href: '/contact' },
  ],

  // 行业分类快捷入口
  categories: [
    { name: '招标公告', icon: '📋', slug: 'announcement' },
    { name: '政策解读', icon: '📖', slug: 'policy' },
    { name: '招标代理流程', icon: '⚙️', slug: 'process' },
    { name: '政府采购', icon: '🏛️', slug: 'government' },
    { name: '工程招标', icon: '🏗️', slug: 'engineering' },
    { name: '服务指南', icon: '📝', slug: 'guide' },
  ],
};

export default config;
