
import { useState } from "react";
import { Head, Link, usePage } from "@inertiajs/react";

import Dropdown from "@/Components/Dropdown";
import { Button } from "@/components/ui/button";

import {
    ArrowDownToLine,
    ArrowUpFromLine,
    BoxDashed,
    Boxes,
    Building2,
    ChartNoAxesCombined,
    ChevronDown,
    ClipboardCheck,
    ClipboardList,
    FileChartColumn,
    History,
    LayoutDashboard,
    LogOut,
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    Truck,
    UserRound,
    X,
} from "lucide-react";

export default function WarehouseLayout({ header, children }) {
    const user = usePage().props.auth.user;

    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const navigation = [
        {
            title: "MAIN MENU",
            items: [
                {
                    name: "Dashboard",
                    route: "warehouse.dashboard",
                    icon: LayoutDashboard,
                },
            ],
        },
        {
            title: "INVENTORY",
            items: [
                {
                    name: "Stock Overview",
                    route: null,
                    icon: Boxes,
                },
                {
                    name: "Warehouse Items",
                    route: "warehouse.item.index",
                    icon: BoxDashed,
                },
                {
                    name: "Stock Movement",
                    route: null,
                    icon: Truck,
                },
                {
                    name: "Warehouse Locations",
                    route: null,
                    icon: Building2,
                },
            ],
        },
        {
            title: "INBOUND",
            items: [
                {
                    name: "Goods Receipt",
                    route: "Warehouse.goods-receipt.index",
                    icon: ArrowDownToLine,
                },
                {
                    name: "Incoming History",
                    route: null,
                    icon: History,
                },
            ],
        },
        {
            title: "OUTBOUND",
            items: [
                {
                    name: "Goods Issue",
                    route: "Warehouse.goods-issue.index",
                    icon: ArrowUpFromLine,
                },
                {
                    name: "Outgoing History",
                    route: null,
                    icon: ClipboardList,
                },
            ],
        },
        {
            title: "MATERIAL REQUEST",
            items: [
                {
                    name: "Incoming Requests",
                    route: null,
                    icon: ClipboardCheck,
                },
                {
                    name: "Request History",
                    route: null,
                    icon: History,
                },
            ],
        },
        {
            title: "REPORTS",
            items: [
                {
                    name: "Stock Report",
                    route: null,
                    icon: FileChartColumn,
                },
                {
                    name: "Goods Movement Report",
                    route: null,
                    icon: ChartNoAxesCombined,
                },
            ],
        },
    ];

    const SidebarContent = ({ mobile = false }) => (
        <div className="flex h-full flex-col bg-card">
            {/* Logo */}
            <div className="flex h-16 shrink-0 items-center gap-3 border-b border-border px-4">
                <Link
                    href={route("warehouse.dashboard")}
                    className="flex min-w-0 items-center gap-3"
                    onClick={() => mobile && setMobileSidebarOpen(false)}
                >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                        <Boxes size={19} />
                    </div>

                    {(!sidebarCollapsed || mobile) && (
                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold tracking-tight text-foreground">
                                SCM System
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                Management Platform
                            </p>
                        </div>
                    )}
                </Link>

                {mobile && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setMobileSidebarOpen(false)}
                        className="ml-auto h-8 w-8 shrink-0"
                    >
                        <X size={18} />
                    </Button>
                )}
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-3 py-5">
                {navigation.map((group) => (
                    <div key={group.title} className="mb-6">
                        {(!sidebarCollapsed || mobile) && (
                            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground">
                                {group.title}
                            </p>
                        )}

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                const active = item.route
                                    ? route().current(item.route)
                                    : false;

                                const className = `
                                    group flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors
                                    ${
                                        active
                                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                    }
                                    ${
                                        sidebarCollapsed && !mobile
                                            ? "justify-center px-0"
                                            : ""
                                    }
                                    ${
                                        !item.route
                                            ? "cursor-not-allowed opacity-50"
                                            : ""
                                    }
                                `;

                                const content = (
                                    <>
                                        <Icon
                                            size={18}
                                            className="shrink-0"
                                        />

                                        {(!sidebarCollapsed || mobile) && (
                                            <span>{item.name}</span>
                                        )}

                                        {(!sidebarCollapsed || mobile) &&
                                            !item.route && (
                                                <span className="ml-auto text-[10px] text-muted-foreground">
                                                    Soon
                                                </span>
                                            )}

                                        {active &&
                                            (!sidebarCollapsed || mobile) && (
                                                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-600" />
                                            )}
                                    </>
                                );

                                return item.route ? (
                                    <Link
                                        key={item.name}
                                        href={route(item.route)}
                                        onClick={() =>
                                            mobile &&
                                            setMobileSidebarOpen(false)
                                        }
                                        title={
                                            sidebarCollapsed && !mobile
                                                ? item.name
                                                : undefined
                                        }
                                        className={className}
                                    >
                                        {content}
                                    </Link>
                                ) : (
                                    <div
                                        key={item.name}
                                        title={
                                            sidebarCollapsed && !mobile
                                                ? `${item.name} - Coming soon`
                                                : "Coming soon"
                                        }
                                        className={className}
                                        aria-disabled="true"
                                    >
                                        {content}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Sidebar Footer */}
            <div className="shrink-0 border-t border-border p-3">
                {!sidebarCollapsed || mobile ? (
                    <div className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-foreground">
                                {user.name}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                Administrator
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-center" title={user.name}>
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <>
            <Head title="Warehouse Dashboard" />

            <div className="min-h-screen bg-muted/30 text-foreground">
                <div className="flex min-h-screen">
                    {/* Desktop Sidebar */}
                    <aside
                        className={`
                            sticky top-0 hidden h-screen shrink-0 border-r border-border lg:block
                            transition-[width] duration-300 ease-in-out
                            ${sidebarCollapsed ? "w-19" : "w-64"}
                        `}
                    >
                        <SidebarContent />
                    </aside>

                    {/* Mobile Sidebar */}
                    {mobileSidebarOpen && (
                        <div className="fixed inset-0 z-50 lg:hidden">
                            <div
                                className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
                                onClick={() => setMobileSidebarOpen(false)}
                            />

                            <aside className="absolute inset-y-0 left-0 w-72 border-r border-border bg-card shadow-xl">
                                <SidebarContent mobile />
                            </aside>
                        </div>
                    )}

                    {/* Main Area */}
                    <div className="flex min-w-0 flex-1 flex-col">
                        {/* Topbar */}
                        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6">
                            {/* Left */}
                            <div className="flex min-w-0 items-center gap-3">
                                {/* Mobile Menu */}
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() =>
                                        setMobileSidebarOpen(true)
                                    }
                                    className="h-9 w-9 shrink-0 lg:hidden"
                                >
                                    <Menu size={19} />
                                </Button>

                                {/* Desktop Sidebar Toggle */}
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={() =>
                                        setSidebarCollapsed(!sidebarCollapsed)
                                    }
                                    className="hidden h-9 w-9 shrink-0 text-muted-foreground hover:bg-muted hover:text-foreground lg:inline-flex"
                                    title={
                                        sidebarCollapsed
                                            ? "Expand sidebar"
                                            : "Collapse sidebar"
                                    }
                                >
                                    {sidebarCollapsed ? (
                                        <PanelLeftOpen size={19} />
                                    ) : (
                                        <PanelLeftClose size={19} />
                                    )}
                                </Button>

                                {/* Page Header */}
                                <div className="min-w-0">
                                    {header || (
                                        <div>
                                            <p className="text-sm font-semibold text-foreground">
                                                Dashboard
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                Overview of your workspace
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right: User Dropdown */}
                            <div className="flex shrink-0 items-center gap-3">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <button
                                            type="button"
                                            className="flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted"
                                        >
                                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                                                {user.name
                                                    ?.charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <span className="hidden max-w-32 truncate text-sm font-medium sm:block">
                                                {user.name}
                                            </span>

                                            <ChevronDown
                                                size={15}
                                                className="text-muted-foreground"
                                            />
                                        </button>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content>
                                        <Dropdown.Link
                                            href={route("profile.edit")}
                                        >
                                            <span className="flex items-center gap-2">
                                                <UserRound size={15} />
                                                Profile
                                            </span>
                                        </Dropdown.Link>

                                        <Dropdown.Link
                                            href={route("logout")}
                                            method="post"
                                            as="button"
                                        >
                                            <span className="flex items-center gap-2">
                                                <LogOut size={15} />
                                                Log Out
                                            </span>
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </header>

                        {/* Page Content */}
                        <main className="flex-1 p-4 sm:p-6 lg:p-8">
                            <div className="mx-auto w-full max-w-[1600px]">
                                {children}
                            </div>
                        </main>

                        {/* Footer */}
                        <footer className="border-t border-border px-6 py-4">
                            <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
                                <p>
                                    © {new Date().getFullYear()} SCM System.
                                    All rights reserved.
                                </p>

                                <p>
                                    Supply Chain Management Platform
                                </p>
                            </div>
                        </footer>
                    </div>
                </div>
            </div>
        </>
    );
}
