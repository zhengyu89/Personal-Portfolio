import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import { SiteLayout } from "@/layouts/site-layout";
import { OverviewPage } from "@/pages/overview-page";
import { RouterProvider } from "@/providers/router-provider";

// Secondary routes are code-split so the overview page loads fast.
const ProfilePage = lazy(() => import("@/pages/profile-page").then((m) => ({ default: m.ProfilePage })));
const BlogIndexPage = lazy(() => import("@/pages/blog-index-page").then((m) => ({ default: m.BlogIndexPage })));
const BlogPostPage = lazy(() => import("@/pages/blog-post-page").then((m) => ({ default: m.BlogPostPage })));
const NotFoundPage = lazy(() => import("@/pages/not-found-page").then((m) => ({ default: m.NotFoundPage })));

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <RouterProvider>
                <Suspense fallback={<div className="min-h-dvh bg-primary" />}>
                    <Routes>
                        <Route element={<SiteLayout />}>
                            <Route index element={<OverviewPage />} />
                            <Route path="blog" element={<BlogIndexPage />} />
                            <Route path="blog/:slug" element={<BlogPostPage />} />
                            <Route path="*" element={<NotFoundPage />} />
                        </Route>
                        <Route path="profile" element={<ProfilePage />} />
                    </Routes>
                </Suspense>
            </RouterProvider>
        </BrowserRouter>
    </StrictMode>,
);
