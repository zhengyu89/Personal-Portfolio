import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router";
import { SiteLayout } from "@/layouts/site-layout";
import { OverviewPage } from "@/pages/overview-page";
import { RouterProvider } from "@/providers/router-provider";

// Secondary routes are code-split so the overview page loads fast.
const ProfilePage = lazy(() => import("@/pages/profile-page").then((m) => ({ default: m.ProfilePage })));
const NotFoundPage = lazy(() => import("@/pages/not-found-page").then((m) => ({ default: m.NotFoundPage })));

/** The routes, shared by the browser entry (`main.tsx`) and the build-time pre-renderer (`entry-server.tsx`). */
export const App = () => (
    <RouterProvider>
        <Suspense fallback={<div className="min-h-dvh bg-primary" />}>
            <Routes>
                <Route element={<SiteLayout />}>
                    <Route index element={<OverviewPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Route>
                <Route path="profile" element={<ProfilePage />} />
            </Routes>
        </Suspense>
    </RouterProvider>
);
