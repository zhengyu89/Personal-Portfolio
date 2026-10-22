import { Simple01Horizontal, Simple01Vertical } from "@/components/marketing/blog/base-components/blog-cards";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { RetroBackdrop } from "@/components/site/retro-backdrop";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { posts, toArticle } from "@/lib/blog";

export const BlogIndexPage = () => {
    useDocumentTitle("Blog");
    const [featured, ...rest] = posts;

    return (
        <>
            <section className="blog-hero relative isolate overflow-hidden bg-primary pt-8 pb-16 md:pt-12 md:pb-24">
                <RetroBackdrop />
                <div className="mx-auto max-w-container px-4 md:px-8">
                    <Breadcrumbs items={[{ label: "Blog" }]} />
                    <div className="mt-10 flex max-w-3xl flex-col md:mt-16">
                        <span className="font-mono text-sm font-semibold tracking-wide text-brand-secondary uppercase">Field notes / The blog</span>
                        <h1 className="mt-3 text-display-md font-semibold tracking-tight text-primary md:text-display-lg">
                            Notes from building and fixing things
                        </h1>
                        <p className="mt-4 text-lg text-tertiary md:mt-6 md:text-xl">
                            Practical lessons from software and infrastructure work — what failed, how I investigated it, and what changed afterward.
                        </p>
                    </div>
                </div>
            </section>

            <section className="bg-primary pb-16 md:pb-24">
                <div className="mx-auto max-w-container px-4 md:px-8">
                    {posts.length === 0 ? (
                        <p className="text-lg text-tertiary">No posts yet — check back soon.</p>
                    ) : (
                        <>
                            {featured && (
                                <div className="border-b border-secondary pb-12 md:pb-16">
                                    <p className="mb-6 font-mono text-xs font-semibold tracking-wide text-quaternary uppercase">Latest post</p>
                                    <Simple01Horizontal article={toArticle(featured)} imageClassName="xl:w-[480px]" />
                                </div>
                            )}
                            {rest.length > 0 && (
                                <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
                                    {rest.map((post) => (
                                        <Simple01Vertical key={post.slug} article={toArticle(post)} />
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </>
    );
};
