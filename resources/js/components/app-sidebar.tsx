import { Link } from '@inertiajs/react';
import { ExternalLink, Image as ImageIcon, LayoutGrid } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { siteContent } from '@/data/site-content';
import { dashboard, home } from '@/routes';
import { edit as editHero } from '@/routes/hero';
import { useLocale } from '@/stores/use-locale-store';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { locale } = useLocale();

    const mainNavItems: NavItem[] = [
        {
            title: siteContent.admin.dashboardTitle[locale],
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: siteContent.admin.manageHeroNav[locale],
            href: editHero(),
            icon: ImageIcon,
        },
    ];

    const footerNavItems: NavItem[] = [
        {
            title: siteContent.admin.viewPublicSite[locale],
            href: home(),
            icon: ExternalLink,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
