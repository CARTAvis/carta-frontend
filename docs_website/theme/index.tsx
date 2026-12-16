import {useEffect, useState} from "react";
import {useI18n, useLocation, useNavigate, usePageData} from "@rspress/core/runtime";
import {Layout as BasicLayout, Link, NotFoundLayout as OriginalNotFoundLayout} from "@rspress/core/theme-original";
import {HomepageMain} from "../components/HomepageMain";
import {getApiNotFoundHref, getLegacyApiHref} from "./notFoundHref.js";

export function NotFoundLayout() {
    const {siteData, page} = usePageData();
    const {pathname, hash} = useLocation();
    const navigate = useNavigate();
    const t = useI18n();
    const opts = {
        pathname,
        hash,
        version: page.version,
        defaultVersion: siteData.multiVersion?.default,
        versions: siteData.multiVersion?.versions ?? [],
        lang: page.lang,
        defaultLang: siteData.lang,
        base: siteData.base
    };
    const apiHref = getApiNotFoundHref(opts);
    const legacyHref = getLegacyApiHref(opts);

    // 404.html is pre-rendered for one path and served for every missing one, so render for the actual path only
    // after hydration: React does not correct attributes such as the link's href when the markup differs.
    const [hydrated, setHydrated] = useState(false);
    useEffect(() => setHydrated(true), []);

    // Old Docusaurus API addresses: send them to the page that replaced them.
    useEffect(() => {
        if (legacyHref) {
            navigate(legacyHref, {replace: true});
        }
    }, [legacyHref, navigate]);

    if (!hydrated || !apiHref) {
        return <OriginalNotFoundLayout />;
    }

    return (
        <div className="rp-not-found">
            <p className="rp-not-found__error-code">404</p>
            <h1 className="rp-not-found__title">{t("notFoundText")}</h1>
            <div className="rp-not-found__divider" />
            <div className="rp-not-found__action">
                <Link className="rp-not-found__home-link" href={apiHref} aria-label="go to API overview">
                    {t("takeMeHomeText")}
                </Link>
            </div>
        </div>
    );
}

/**
 * API pages are not pre-rendered (see `ssg.experimentalExcludeRoutePaths`), so when one is opened with an anchor the
 * browser looks for the anchor before the page has content. Scroll to it once the content appears.
 */
function useScrollToInitialHash() {
    useEffect(() => {
        const id = decodeHashId(window.location.hash);
        if (!id) {
            return;
        }
        const scroll = () => {
            const target = document.getElementById(id);
            target?.scrollIntoView();
            return Boolean(target);
        };
        if (scroll()) {
            return;
        }
        const observer = new MutationObserver(() => scroll() && observer.disconnect());
        observer.observe(document.body, {childList: true, subtree: true});
        // Stop waiting for an anchor that never appears, or once the reader starts scrolling.
        const stop = () => observer.disconnect();
        const timer = window.setTimeout(stop, 10000);
        window.addEventListener("wheel", stop, {once: true, passive: true});
        window.addEventListener("touchmove", stop, {once: true, passive: true});
        return () => {
            stop();
            window.clearTimeout(timer);
            window.removeEventListener("wheel", stop);
            window.removeEventListener("touchmove", stop);
        };
    }, []);
}

function decodeHashId(hash: string) {
    const raw = hash.replace(/^#/, "");
    try {
        return decodeURIComponent(raw);
    } catch {
        return raw;
    }
}

export function Layout() {
    useScrollToInitialHash();
    return <BasicLayout afterHero={<HomepageMain />} NotFoundLayout={NotFoundLayout} />;
}

export * from "@rspress/core/theme-original";
