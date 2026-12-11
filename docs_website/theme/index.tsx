import {useI18n, useLocation, usePageData} from "@rspress/core/runtime";
import {Layout as BasicLayout, Link, NotFoundLayout as OriginalNotFoundLayout} from "@rspress/core/theme-original";
import {HomepageMain} from "../components/HomepageMain";
import {getApiNotFoundHref} from "../components/notFoundHref.js";

export function NotFoundLayout() {
    const {siteData, page} = usePageData();
    const {pathname} = useLocation();
    const t = useI18n();
    const apiHref = getApiNotFoundHref({
        pathname,
        version: page.version,
        defaultVersion: siteData.multiVersion?.default,
        versions: siteData.multiVersion?.versions ?? [],
        lang: page.lang,
        defaultLang: siteData.lang
    });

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
