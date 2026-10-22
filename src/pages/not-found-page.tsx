import { ArrowLeft } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { useDocumentTitle } from "@/hooks/use-document-title";

export const NotFoundPage = () => {
    useDocumentTitle("Page not found");

    return (
        <section className="flex min-h-[60vh] items-center bg-primary py-24">
            <div className="mx-auto flex max-w-container flex-col items-center px-4 text-center md:px-8">
                <p className="font-mono text-sm font-semibold text-brand-secondary">404 · NotFound</p>
                <h1 className="mt-3 text-display-md font-semibold text-primary md:text-display-lg">This route has no backend</h1>
                <p className="mt-4 text-lg text-tertiary md:text-xl">The page you're looking for doesn't exist or has moved.</p>
                <Button className="mt-8" size="lg" iconLeading={ArrowLeft} href="/">
                    Back to overview
                </Button>
            </div>
        </section>
    );
};
