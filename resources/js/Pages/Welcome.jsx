
import { Head, Link } from "@inertiajs/react";

import {
    Boxes,
    Warehouse,
    Truck,
    PackageCheck,
    BarChart3,
    Network,
    ClipboardList,
    ShieldCheck,
    ArrowRight,
    ArrowUpRight,
    Database,
} from "lucide-react";

export default function Welcome() {
    const modules = [
        {
            icon: Warehouse,
            title: "Warehouse",
            description: "Inventory Management",
        },
        {
            icon: PackageCheck,
            title: "Procurement",
            description: "Purchasing Management",
        },
        {
            icon: Truck,
            title: "Logistics",
            description: "Distribution Management",
        },
    ];

    const workflows = [
        {
            icon: ClipboardList,
            label: "Procurement",
        },
        {
            icon: Boxes,
            label: "Warehouse",
        },
        {
            icon: Truck,
            label: "Logistics",
        },
    ];

    return (
        <>
            <Head title="Welcome" />

            <div className="relative flex h-screen w-full flex-col overflow-hidden bg-slate-50 text-slate-900">

                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-40 -top-48 h-162.5 w-162.5 rounded-full bg-blue-100/60 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-60 -left-40 h-150 w-150 rounded-full bg-indigo-100/50 blur-3xl" />

                {/* Main Content */}
                <main className="relative z-10 mx-auto grid h-full w-full max-w-[1600px] flex-1 grid-cols-2 items-center gap-16 px-16 py-12">

                    {/* LEFT CONTENT */}
                    <section className="flex flex-col justify-center">

                        {/* Application Identity */}
                        <div className="mb-10 flex items-center gap-4">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 shadow-xl shadow-blue-600/20">
                                <Boxes className="h-9 w-9 text-white" />
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold tracking-tight">
                                    SCM SYSTEM
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Supply Chain Management
                                </p>
                            </div>
                        </div>

                        {/* Hero Heading */}
                        <div className="max-w-2xl">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                                Integrated Business Platform
                            </div>

                            <h1 className="text-6xl font-bold leading-[1.15] tracking-tight">
                                Simplify your
                                <span className="block text-blue-600">
                                    supply chain
                                </span>
                                operations.
                            </h1>

                            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-500">
                                A centralized platform designed to connect
                                warehouse, procurement, and logistics
                                operations into one integrated ecosystem.
                            </p>
                        </div>

                        {/* Sign In Button */}
                        <div className="mt-8 flex items-center gap-4">
                            <Link
                                href={route("login")}
                                className="group inline-flex h-12 items-center gap-3 rounded-xl bg-blue-600 px-7 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700"
                            >
                                Sign In to Your Account

                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Link>

                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                                Secure Access
                            </div>
                        </div>

                        {/* Modules */}
                        <div className="mt-12 grid grid-cols-3 gap-4">
                            {modules.map((module, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                                >
                                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                        <module.icon className="h-5 w-5" />
                                    </div>

                                    <h3 className="text-sm font-bold">
                                        {module.title}
                                    </h3>

                                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                                        {module.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Bottom Information */}
                        <div className="mt-10 flex items-center gap-3">
                            <ShieldCheck className="h-5 w-5 text-emerald-600" />

                            <p className="text-sm text-slate-500">
                                Secure and centralized business management
                            </p>
                        </div>
                    </section>

                    {/* RIGHT CONTENT - DASHBOARD PREVIEW */}
                    <section className="relative">

                        <div className="absolute -inset-8 rounded-full bg-blue-500/5 blur-3xl" />

                        <div className="relative rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl shadow-slate-300/50">

                            {/* Preview Header */}
                            <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600">
                                        <Boxes className="h-6 w-6 text-white" />
                                    </div>

                                    <div>
                                        <h3 className="font-bold">
                                            Operations Overview
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-400">
                                            Supply Chain Management System
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
                                    <ShieldCheck className="h-3.5 w-3.5" />
                                    Enterprise
                                </div>
                            </div>

                            {/* Dashboard Stats */}
                            <div className="mt-7 grid grid-cols-2 gap-4">

                                {/* Warehouse */}
                                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                            <Warehouse className="h-5 w-5" />
                                        </div>

                                        <span className="text-xs text-slate-400">
                                            MODULE 01
                                        </span>
                                    </div>

                                    <p className="text-sm text-slate-500">
                                        Warehouse
                                    </p>

                                    <h4 className="mt-1 text-xl font-bold">
                                        Inventory
                                    </h4>

                                    <p className="mt-2 text-xs text-slate-400">
                                        Stock & Storage Management
                                    </p>
                                </div>

                                {/* Logistics */}
                                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                                    <div className="mb-5 flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                                            <Truck className="h-5 w-5" />
                                        </div>

                                        <span className="text-xs text-slate-400">
                                            MODULE 02
                                        </span>
                                    </div>

                                    <p className="text-sm text-slate-500">
                                        Logistics
                                    </p>

                                    <h4 className="mt-1 text-xl font-bold">
                                        Distribution
                                    </h4>

                                    <p className="mt-2 text-xs text-slate-400">
                                        Delivery Management
                                    </p>
                                </div>
                            </div>

                            {/* Workflow */}
                            <div className="mt-5 rounded-2xl border border-slate-100 p-6">
                                <div className="mb-7 flex items-center justify-between">
                                    <div>
                                        <h4 className="text-sm font-bold">
                                            Operational Workflow
                                        </h4>

                                        <p className="mt-1 text-xs text-slate-400">
                                            Connected business processes
                                        </p>
                                    </div>

                                    <Network className="h-5 w-5 text-blue-600" />
                                </div>

                                <div className="flex items-center justify-between">
                                    {workflows.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-1 flex-col items-center gap-3"
                                        >
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                                                <item.icon className="h-6 w-6" />
                                            </div>

                                            <span className="text-xs font-medium text-slate-500">
                                                {item.label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* System Information */}
                            <div className="mt-5 flex items-center justify-between rounded-2xl bg-blue-600 p-5 text-white">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                                        <BarChart3 className="h-6 w-6" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold">
                                            Unified Operations
                                        </p>

                                        <p className="mt-1 text-xs text-blue-100">
                                            Everything connected in one place.
                                        </p>
                                    </div>
                                </div>

                                <ArrowRight className="h-5 w-5 text-blue-100" />
                            </div>
                        </div>

                        {/* Floating Card */}
                        <div className="absolute -bottom-7 -left-8 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                <Database className="h-5 w-5" />
                            </div>

                            <div>
                                <p className="text-sm font-bold">
                                    Centralized System
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                    Integrated data management
                                </p>
                            </div>
                        </div>
                    </section>
                </main>

                {/* FOOTER */}
                <footer className="relative z-10 flex h-16 shrink-0 items-center justify-between border-t border-slate-200/70 bg-white/70 px-16 backdrop-blur-xl">

                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-emerald-600" />

                        <span className="text-xs font-medium text-slate-500">
                            Secure Supply Chain Management Platform
                        </span>
                    </div>

                    <p className="text-xs text-slate-400">
                        © {new Date().getFullYear()} SCM System. All rights reserved.
                    </p>
                </footer>
            </div>
        </>
    );
}
