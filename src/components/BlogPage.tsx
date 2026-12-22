import { MouseEvent, useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BLOG_ARTICLES, BLOG_TABS, BlogArticle, BlogTopic } from '../data/blog';
import { BLOG_FAQS } from '../data/faqs';
import { getArticlePath } from '../utils/router';
import { FaqSection } from './FaqSection';
import { SmartImage } from './SmartImage';

interface BlogPageProps {
  activeArticleId: BlogArticle['id'] | null;
  onSelectArticle: (articleId: BlogArticle['id'] | null) => void;
  onOpenProductById: (productId: string) => void;
  onAskBlogQuery: (subject: string, message: string) => void;
  onNavigatePath: (path: string) => void;
}

function toIsoDate(displayDate: string): string {
  const parsed = new Date(displayDate);
  if (Number.isNaN(parsed.getTime())) return '2026-12-01';
  return parsed.toISOString().slice(0, 10);
}

export function BlogPage({
  activeArticleId,
  onSelectArticle,
  onOpenProductById,
  onAskBlogQuery,
  onNavigatePath,
}: BlogPageProps) {
  const [activeTopic, setActiveTopic] = useState<BlogTopic>('all');

  const readingArticle = activeArticleId
    ? BLOG_ARTICLES.find((a) => a.id === activeArticleId) || null
    : null;

  useEffect(() => {
    if (!readingArticle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectArticle(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [readingArticle, onSelectArticle]);

  const visibleArticles =
    activeTopic === 'all'
      ? BLOG_ARTICLES
      : BLOG_ARTICLES.filter((article) => article.id === activeTopic);

  const handleArticleClick = (
    e: MouseEvent<HTMLAnchorElement>,
    articleId: BlogArticle['id']
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectArticle(articleId);
  };

  const handleInternalClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onSelectArticle(null);
    onNavigatePath(path);
  };

  return (
    <main className="flex-1">
      {/* Simple Editorial Header Band */}
      <section className="bg-[#D5C4B2] py-8 md:py-10 border-b border-[#DFBFBD]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
              The Cherry Journal
            </span>
            <h1 className="font-display font-semibold text-[32px] md:text-[48px] lg:text-[52px] leading-[1.1] tracking-[-1px] text-[#231A0F] text-balance">
              What should you know about skincare, makeup &amp; perfume?
            </h1>
            <p className="font-body text-[16px] leading-[24px] text-[#231A0F] max-w-prose">
              Four short guides answering everyday beauty questions—from pairing{' '}
              <a
                href="/blog/skincare"
                onClick={(e) => handleArticleClick(e, 'skincare')}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                vitamin C &amp; hyaluronic acid
              </a>{' '}
              to matching{' '}
              <a
                href="/blog/makeup"
                onClick={(e) => handleArticleClick(e, 'makeup')}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                makeup to skin tone
              </a>
              , layering{' '}
              <a
                href="/blog/perfume"
                onClick={(e) => handleArticleClick(e, 'perfume')}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                cherry perfume
              </a>
              , and keeping your{' '}
              <a
                href="/blog/rituals"
                onClick={(e) => handleArticleClick(e, 'rituals')}
                className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
              >
                brushes &amp; shelf clean
              </a>
              .
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Blog topics"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white w-fit"
          >
            {BLOG_TABS.map((tab) => {
              const isSelected = activeTopic === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTopic(tab.id)}
                  className={`px-4 py-2 rounded-full font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] ${
                    isSelected
                      ? 'bg-[#7D111B] text-white'
                      : 'text-[#231A0F] hover:text-[#7D111B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Article Editorial Grid */}
      <section
        aria-label="Blog articles"
        className="max-w-[1200px] mx-auto px-4 md:px-6 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {visibleArticles.map((article) => (
            <article
              key={article.id}
              className="group h-full rounded-[28px] bg-white p-6 flex flex-col justify-between gap-5 transition-transform duration-150 ease-out hover:-translate-y-0.5 animate-fade-slide-up"
            >
              <div className="flex flex-col gap-4">
                <a
                  href={getArticlePath(article.id)}
                  onClick={(e) => handleArticleClick(e, article.id)}
                  aria-label={`Read article: ${article.title}`}
                  className="block w-full rounded-[20px] overflow-hidden bg-[#F4F0E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
                >
                  <SmartImage
                    src={article.image}
                    alt={article.imageAlt}
                    fallbackLabel={article.topicLabel}
                    className="w-full h-72 object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </a>

                <div className="flex items-center justify-between gap-2 text-[12px] leading-[16px]">
                  <span className="font-label uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                    {article.topicLabel}
                  </span>
                  <span className="font-label text-[#584140] tabular-nums whitespace-nowrap">
                    {article.readTime}
                  </span>
                </div>

                <a
                  href={getArticlePath(article.id)}
                  onClick={(e) => handleArticleClick(e, article.id)}
                  className="text-left font-display font-medium text-[26px] lg:text-[28px] leading-[34px] text-[#231A0F] hover:text-[#7D111B] transition-colors text-balance focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] rounded-sm"
                >
                  {article.title}
                </a>

                <p className="font-body text-[14px] leading-[22px] text-[#584140]">
                  {article.excerpt}
                </p>

                <div className="text-[12px] leading-[18px] text-[#8B716F]">
                  {article.keywords.join(' · ')}
                </div>
              </div>

              <footer className="pt-4 border-t border-[#DFBFBD] flex flex-wrap items-center justify-between gap-3">
                <div className="text-[13px] text-[#231A0F]">
                  <span>By {article.author}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#8B716F]">
                    ·
                  </span>
                  <time
                    dateTime={toIsoDate(article.publishedDate)}
                    className="text-[#584140]"
                  >
                    {article.publishedDate}
                  </time>
                </div>

                <a
                  href={getArticlePath(article.id)}
                  onClick={(e) => handleArticleClick(e, article.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-[17px] h-[17px]" aria-hidden="true" />
                </a>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Article Reader Modal */}
      {readingArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            onClick={() => onSelectArticle(null)}
            className="absolute inset-0 bg-[#231A0F]/45 backdrop-blur-[2px] animate-backdrop-in"
          />

          <article className="relative z-10 w-full max-w-[680px] max-h-[88vh] overflow-y-auto rounded-[28px] bg-[#FAF6EE] border border-[#D5C4B2] animate-fade-slide-up">
            <button
              type="button"
              onClick={() => onSelectArticle(null)}
              aria-label="Close article"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 text-[#231A0F] flex items-center justify-center hover:bg-[#7D111B] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="h-64 w-full overflow-hidden bg-[#F4F0E8]">
              <SmartImage
                src={readingArticle.image}
                alt={readingArticle.imageAlt}
                fallbackLabel={readingArticle.topicLabel}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#584140]">
                <span className="uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                  {readingArticle.topicLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{readingArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>By {readingArticle.author}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={toIsoDate(readingArticle.publishedDate)}>
                  {readingArticle.publishedDate}
                </time>
              </div>

              <h2
                id="article-modal-title"
                className="font-display font-medium text-[28px] md:text-[34px] leading-[1.18] text-[#231A0F] text-balance"
              >
                {readingArticle.title}
              </h2>

              <div className="flex flex-col gap-5 pt-2 border-t border-[#DFBFBD]">
                {readingArticle.sections.map((section, idx) => (
                  <div key={idx} className="flex flex-col items-start gap-1.5">
                    {section.heading && (
                      <h3 className="font-title text-[17px] font-semibold text-[#231A0F]">
                        {section.heading}
                      </h3>
                    )}
                    <p className="font-body text-[15px] leading-[25px] text-[#584140]">
                      {section.body}
                    </p>
                    {section.linkLabel && section.linkPath && (
                      <a
                        href={section.linkPath}
                        onClick={(e) => handleInternalClick(e, section.linkPath!)}
                        className="inline-flex items-center gap-1 font-label text-[13px] font-semibold text-[#7D111B] hover:text-[#59000C] underline underline-offset-4 decoration-[#DFBFBD] hover:decoration-[#7D111B] transition-colors mt-0.5"
                      >
                        <span>{section.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#DFBFBD] flex flex-col gap-2">
                <span className="font-label text-[12px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                  Read next
                </span>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {BLOG_ARTICLES.filter((a) => a.id !== readingArticle.id).map((other) => (
                    <a
                      key={other.id}
                      href={getArticlePath(other.id)}
                      onClick={(e) => handleArticleClick(e, other.id)}
                      className="text-[13px] font-semibold text-[#231A0F] hover:text-[#7D111B] underline underline-offset-4 decoration-[#DFBFBD] hover:decoration-[#7D111B] transition-colors"
                    >
                      {other.topicLabel}
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#DFBFBD] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] text-[#8B716F]">
                  Topics: {readingArticle.keywords.join(' · ')}
                </span>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const subject = `Question about: ${readingArticle.title}`;
                      const msg = `Hi Cherry team, I just read "${readingArticle.title}" and would love a recommendation for my routine.`;
                      onSelectArticle(null);
                      onAskBlogQuery(subject, msg);
                    }}
                    className="px-4 py-2 rounded-full bg-[#D5C4B2] text-[#231A0F] font-label text-[13px] font-semibold hover:bg-[#F2E0CD] transition-colors whitespace-nowrap"
                  >
                    Ask a query
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const productId = readingArticle.relatedProductId;
                      onSelectArticle(null);
                      onOpenProductById(productId);
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#7D111B] text-white font-label text-[13px] font-semibold hover:bg-[#59000C] transition-colors whitespace-nowrap"
                  >
                    <span>Shop {readingArticle.relatedProductName}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}

      <FaqSection
        id="blog-faqs"
        kicker="Skincare, Makeup & Scent FAQs"
        heading="Quick answers from the journal"
        intro="Clear guidance on vitamin C, hyaluronic acid, makeup brushes, undertones, perfume, and odour care."
        items={BLOG_FAQS}
        surface="linen"
        onNavigatePath={onNavigatePath}
      />
    </main>
  );
}
