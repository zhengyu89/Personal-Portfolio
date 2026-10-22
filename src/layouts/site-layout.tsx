import { Outlet } from "react-router";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/** Layout for the overview and blog pages. The full profile page has its own numbered header. */
export const SiteLayout = () => (
    <div className="flex min-h-dvh flex-col bg-primary">
        <a className="skip-link" href="#main-content">
            Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1">
            <Outlet />
        </main>
        <SiteFooter />
    </div>
);
