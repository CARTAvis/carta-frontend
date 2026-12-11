import {Layout as BasicLayout} from "@rspress/core/theme-original";
import {HomepageMain} from "../components/HomepageMain";

export function Layout() {
    return <BasicLayout afterHero={<HomepageMain />} />;
}

export * from "@rspress/core/theme-original";
