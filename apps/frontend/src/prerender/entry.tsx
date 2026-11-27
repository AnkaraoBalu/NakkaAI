export { PAGES, ALL_PUBLIC_PAGES, ogImageFor, SITE_URL, SITE_NAME } from "../seo/pages";

// Build-time only: renders the public marketing pages to HTML so search
// engines and AI crawlers see real content. Not part of the browser bundle.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { Route, Routes } from "react-router-dom";
import { StaticRouter } from "react-router";
import { AuthContext, type AuthContextValue } from "../context/authContext";
import SiteLayout from "../components/SiteLayout";
import Home from "../pages/home/Home";
import Privacy from "../pages/legal/Privacy";
import Terms from "../pages/legal/Terms";
import NotFound from "../components/NotFound";
import LandingPage from "../pages/landing/LandingPage";
import BlogIndex from "../pages/blog/BlogIndex";
import BlogCategory from "../pages/blog/BlogCategory";
import BlogPost from "../pages/blog/BlogPost";
import { LANDING_PAGES } from "../content/landing";

// Crawlers are always signed out.
const notAvailable = () => Promise.reject(new Error("Not available while prerendering"));
const anonymous: AuthContextValue = {
  user: null,
  status: "anonymous",
  login: notAvailable,
  signup: notAvailable,
  loginWithClerk: notAvailable,
  logout: () => Promise.resolve(),
};

export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <AuthContext.Provider value={anonymous}>
        <StaticRouter location={url}>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route path="product" element={<Home />} />
              <Route path="pricing" element={<Home />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              {LANDING_PAGES.map((page) => (
                <Route key={page.path} path={page.path.slice(1)} element={<LandingPage />} />
              ))}
              <Route path="blog" element={<BlogIndex />} />
              <Route path="blog/category/:slug" element={<BlogCategory />} />
              <Route path="blog/:slug" element={<BlogPost />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </StaticRouter>
      </AuthContext.Provider>
    </StrictMode>,
  );
}
