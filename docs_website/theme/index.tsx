import {useEffect} from "react";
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
        version: page.version,
        defaultVersion: siteData.multiVersion?.default,
        versions: siteData.multiVersion?.versions ?? [],
        lang: page.lang,
        defaultLang: siteData.lang,
        base: siteData.base
    };
    const apiHref = getApiNotFoundHref(opts);
    const legacyHref = getLegacyApiHref(opts);

    // Old Docusaurus API deep links: send them to the page that replaced them.
    useEffect(() => {
        if (legacyHref) {
            navigate(legacyHref.includes("#") || !hash ? legacyHref : `${legacyHref}${hash}`, {replace: true});
        }
    }, [legacyHref, hash, navigate]);

    if (!apiHref) {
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

export function Layout() {
    return <BasicLayout afterHero={<HomepageMain />} NotFoundLayout={NotFoundLayout} />;
}

export * from "@rspress/core/theme-original";
