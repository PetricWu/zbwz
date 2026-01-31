import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface Article {
  slug: string;
  title: string;
  description?: string;
  keywords?: string;
  date: string;
  content: string;
  excerpt: string;
  category?: string;
}

// 获取所有文章
export function getAllArticles(): Article[] {
  const markdownDir = path.join(process.cwd(), 'markdown');

  if (!fs.existsSync(markdownDir)) {
    return [];
  }

  const fileNames = fs.readdirSync(markdownDir);
  const articles = fileNames
    .filter((name) => name.endsWith('.md'))
    .map((fileName) => {
      const fullPath = path.join(markdownDir, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const { data, content } = matter(fileContents);
      const stats = fs.statSync(fullPath);

      // 提取前150字作为摘要
      const plainText = content
        .replace(/[#*`\[\]]/g, '')
        .replace(/\n/g, ' ')
        .trim();
      const excerpt = plainText.slice(0, 150) + (plainText.length > 150 ? '...' : '');

      return {
        slug: fileName.replace(/\.md$/, ''),
        title: data.title || fileName.replace(/\.md$/, ''),
        description: data.description || excerpt.slice(0, 200),
        keywords: data.keywords || '招标代理,招投标,政府采购',
        date: stats.mtime.toISOString(),
        content,
        excerpt,
        category: data.category || '',
      };
    });

  // 按更新时间倒序排列
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

// 根据 slug 获取单篇文章
export function getArticleBySlug(slug: string): Article | null {
  const markdownDir = path.join(process.cwd(), 'markdown');
  const fullPath = path.join(markdownDir, `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  const stats = fs.statSync(fullPath);

  const plainText = content
    .replace(/[#*`\[\]]/g, '')
    .replace(/\n/g, ' ')
    .trim();
  const excerpt = plainText.slice(0, 150) + (plainText.length > 150 ? '...' : '');

  return {
    slug,
    title: data.title || slug,
    description: data.description || excerpt.slice(0, 200),
    keywords: data.keywords || '招标代理,招投标,政府采购',
    date: stats.mtime.toISOString(),
    content,
    excerpt,
    category: data.category || '',
  };
}

// 从 Markdown 内容中提取标题生成目录
export function extractHeadings(markdown: string) {
  const headingRegex = /^(#{2,3})\s+(.+)$/gm;
  const headings: Array<{ level: number; text: string; id: string }> = [];
  let match;

  while ((match = headingRegex.exec(markdown)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-');

    headings.push({ level, text, id });
  }

  return headings;
}
