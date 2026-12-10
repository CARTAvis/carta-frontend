import {useLocation} from "@rspress/core/runtime";
import {Layout as BasicLayout} from "@rspress/core/theme-original";
import {useEffect} from "react";
import {HomepageMain} from "../components/HomepageMain";

function ApiAnchor() {
    const {pathname, hash} = useLocation();
    useEffect(() => {
        if (!hash || !/^\/(?:[^/]+\/)?api(?:\/|$)/.test(pathname)) {
            return;
        }

        let id: string;
        try {
            id = decodeURIComponent(hash.slice(1));
        } catch {
            return;
        }
        const target = document.getElementById(id);
        if (target) {
            target.scrollIntoView();
            return;
        }

        // Client-rendered API headings may arrive after the initial fragment navigation.
        const content = document.querySelector(".rspress-doc");
        if (!content) {
            return;
        }
        const observer = new MutationObserver(() => {
            const heading = document.getElementById(id);
            if (heading) {
                observer.disconnect();
                heading.scrollIntoView();
            }
        });
        observer.observe(content, {childList: true, subtree: true});
        return () => observer.disconnect();
    }, [pathname, hash]);
    return null;
}

export function Layout() {
    return <BasicLayout afterHero={<HomepageMain />} afterDocContent={<ApiAnchor />} />;
}

export * from "@rspress/core/theme-original";
