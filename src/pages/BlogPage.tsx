import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Share2 } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { Reveal } from '../components/Reveal';
import { useStore } from '../context/StoreContext';
import { BLOG_ARTICLES } from '../data/content';

export const BlogPage: React.FC = () => {
  const { navigate } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Editorial', 'Style Guide', 'Craftsmanship', 'Materials', 'Design'];
  const featuredArticle = BLOG_ARTICLES[0];

  const listArticles = useMemo(() => {
    const rest = BLOG_ARTICLES.slice(1);
    if (selectedCategory === 'All') return rest;
    return BLOG_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-medium text-[#D9541E]">CHICX Journal</p>
          <h1 className="mt-2 text-4xl sm:text-5xl font-medium text-white">
            Editorial & Craft Notes
          </h1>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-[#9A9A9F]">
            Essays on architectural tailoring, material provenance, and dressing with tonal clarity.
          </p>
        </Reveal>

        {/* Featured Article Hero Card */}
        <Reveal delay={80}>
          <article
            onClick={() => navigate(`/blog/${featuredArticle.slug}`)}
            className="group mt-10 grid grid-cols-1 overflow-hidden rounded-[32px] border border-white/[0.1] bg-[#121215] lg:grid-cols-12 cursor-pointer transition-colors hover:border-white/22"
          >
            <div className="lg:col-span-6 h-[340px] sm:h-[440px] lg:h-full overflow-hidden">
              <EditorialImage
                src={featuredArticle.image}
                alt={featuredArticle.title}
                priority
                containerClassName="h-full w-full"
                className={`transition-transform duration-700 group-hover:scale-105 ${
                  featuredArticle.imageClass || 'object-top'
                }`}
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-between p-7 sm:p-10 lg:p-12">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9A9A9F]">
                  <span className="font-medium text-[#D9541E]">{featuredArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredArticle.readTime}</span>
                </div>

                <h2 className="mt-4 text-2xl sm:text-4xl font-medium leading-tight text-white group-hover:text-[#F5F5F7]">
                  {featuredArticle.title}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9A9A9F]">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-6">
                <div>
                  <p className="text-sm font-medium text-white">{featuredArticle.author}</p>
                  <p className="text-xs text-[#9A9A9F]">{featuredArticle.authorRole}</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0B0B0C] group-hover:bg-[#D9541E] group-hover:text-white transition-colors">
                  <span>Read Story</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Category Filter Pills */}
        <div className="mt-12 flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-[#0B0B0C]'
                  : 'border border-white/12 bg-[#141417] text-[#B4B4BA] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {listArticles.map((article, idx) => (
            <Reveal key={article.id} delay={(idx % 3) * 70}>
              <article
                onClick={() => navigate(`/blog/${article.slug}`)}
                className="group flex h-full flex-col cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#161619]">
                  <EditorialImage
                    src={article.image}
                    alt={article.title}
                    containerClassName="h-full w-full"
                    className={`transition-transform duration-700 group-hover:scale-105 ${
                      article.imageClass || 'object-top'
                    }`}
                  />
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-[#9A9A9F]">
                  <span className="font-medium text-[#D9541E]">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2.5 text-xl font-medium leading-snug text-white group-hover:text-[#D9541E] transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9A9A9F] line-clamp-2">
                  {article.excerpt}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ArticleDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { navigate, showToast } = useStore();
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-36 pb-24 text-center px-5">
        <h1 className="text-3xl font-medium text-white">Article not found</h1>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B0B0C] cursor-pointer"
        >
          Back to Journal
        </button>
      </div>
    );
  }

  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    showToast('Link copied', article.title);
  };

  return (
    <article className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#9A9A9F] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>All Journal Stories</span>
        </button>

        <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#9A9A9F]">
          <span className="font-medium text-[#D9541E]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.date}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="mt-4 text-3xl sm:text-5xl font-medium leading-[1.1] text-white">
          {article.title}
        </h1>

        <div className="mt-6 flex items-center justify-between border-y border-white/[0.08] py-4">
          <div>
            <p className="text-sm font-medium text-white">{article.author}</p>
            <p className="text-xs text-[#9A9A9F]">{article.authorRole}</p>
          </div>
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full border border-white/14 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share</span>
          </button>
        </div>

        {/* Hero Editorial Image */}
        <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-[32px] border border-white/[0.09]">
          <EditorialImage
            src={article.image}
            alt={article.title}
            priority
            containerClassName="h-full w-full"
            className={article.imageClass || 'object-top'}
          />
        </div>

        {/* Body Prose */}
        <div className="mx-auto mt-10 max-w-2xl space-y-6 text-[16px] leading-[1.8] text-[#C8C8CE]">
          <p className="text-lg text-white font-normal leading-relaxed">{article.excerpt}</p>

          {article.paragraphs.map((para, idx) => (
            <React.Fragment key={idx}>
              <p>{para}</p>
              {idx === 0 && (
                <blockquote className="my-8 rounded-3xl border border-white/[0.1] bg-[#131316] p-7 text-xl font-medium leading-snug text-white">
                  “{article.pullQuote}”
                </blockquote>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Related Stories */}
        <section className="mt-20 border-t border-white/[0.08] pt-12">
          <h2 className="text-2xl font-medium text-white">Continue reading</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => navigate(`/blog/${rel.slug}`)}
                className="group text-left cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/[0.08]">
                  <EditorialImage
                    src={rel.image}
                    alt={rel.title}
                    containerClassName="h-full w-full"
                    className={`transition-transform duration-500 group-hover:scale-105 ${
                      rel.imageClass || 'object-top'
                    }`}
                  />
                </div>
                <p className="mt-3 text-[11px] text-[#9A9A9F]">
                  {rel.category} · {rel.readTime}
                </p>
                <p className="mt-1 text-sm font-medium text-white group-hover:text-[#D9541E] transition-colors line-clamp-2">
                  {rel.title}
                </p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
};
