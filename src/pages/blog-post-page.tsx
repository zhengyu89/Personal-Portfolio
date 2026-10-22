import { ArrowLeft } from "@untitledui/icons";
import Markdown from "react-markdown";
import { useParams } from "react-router";
import remarkGfm from "remark-gfm";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { Simple01Vertical } from "@/components/marketing/blog/base-components/blog-cards";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { site } from "@/content/site";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { formatDate, getPost, posts, toArticle } from "@/lib/blog";
import { NotFoundPage } from "@/pages/not-found-page";

export const BlogPostPage = () => {
    const { slug = "" } = useParams();
    const post = getPost(slug);
    useDocumentTitle(post?.title ?? "Post not found");

    if (!post) return <NotFoundPage />;

    const morePosts = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

    return (
        <article className="bg-primary pt-8 pb-16 md:pt-12 md:pb-24">
            <div className="mx-auto max-w-container px-4 md:px-8">
                <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />

                <header className="mx-auto mt-10 flex max-w-3xl flex-col items-center text-center md:mt-16">
                    <span className="font-mono text-sm font-semibold text-brand-secondary">
                        {post.category} · {post.readingTime}
                    </span>
                    <h1 className="mt-3 text-display-md font-semibold tracking-tight text-primary md:text-display-lg">{post.title}</h1>
                    <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">{post.summary}</p>
                    <div className="mt-8 flex items-center gap-3 text-left">
                        <Avatar src={site.avatarUrl} initials={site.initials} alt={site.name} size="md" />
                        <div>
                            <p className="text-md font-semibold text-primary">{site.name}</p>
                            <time dateTime={post.date} className="text-md text-tertiary">
                                {formatDate(post.date)}
                            </time>
                        </div>
                    </div>
                </header>

                <img src={post.cover} alt="" className="mx-auto mt-12 aspect-[1.5] w-full max-w-5xl rounded-2xl object-cover md:mt-16 md:aspect-[2]" />

                <div className="prose mx-auto mt-12 max-w-3xl md:mt-16">
                    <Markdown remarkPlugins={[remarkGfm]}>{post.body}</Markdown>
                </div>

                <footer className="mx-auto mt-12 flex max-w-3xl flex-col gap-6 border-t border-secondary pt-8 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <Badge key={tag} type="pill-color" color="brand" size="md">
                                {tag}
                            </Badge>
                        ))}
                    </div>
                    <Button color="secondary" size="md" iconLeading={ArrowLeft} href="/blog">
                        All posts
                    </Button>
                </footer>

                {morePosts.length > 0 && (
                    <section className="mt-20 border-t border-secondary pt-16 md:mt-24">
                        <h2 className="text-display-xs font-semibold text-primary">More from the blog</h2>
                        <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                            {morePosts.map((p) => (
                                <Simple01Vertical key={p.slug} article={toArticle(p)} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </article>
    );
};
