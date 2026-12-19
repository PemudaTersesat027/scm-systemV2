import ApplicationLogo from "@/Components/ApplicationLogo";
import { Head } from "@inertiajs/react";
import {
    ArrowUpRight,
    Boxes,
    Truck,
    Warehouse,
    PackageCheck,
    Activity,
} from "lucide-react";

export default function GuestLayout({ children }) {
    return (
        <div className="w-full h-screen grid grid-cols-2 bg-white overflow-hidden">
            <div className="relative hidden lg:flex min-h-screen overflow-hidden rounded-r-3xl bg-linear-to-br from-blue-700 via-blue-600 to-blue-400 p-12 flex-col justify-between text-white">
                <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full border border-white/10" />
                <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full border border-white/10" />
                <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

                <div className="relative z-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md border border-white/20">
                        <Boxes className="h-6 w-6 text-white" />
                    </div>

                    <div>
                        <h2 className="text-lg font-bold tracking-wide">
                            SCM SYSTEM
                        </h2>
                        <p className="text-xs text-blue-100">
                            Supply Chain Management
                        </p>
                    </div>
                </div>

                <div className="relative z-10 max-w-xl space-y-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">
                        <span className="h-2 w-2 rounded-full bg-emerald-300" />
                        Integrated Business Platform
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl">
                            Manage your
                            <span className="block text-blue-100">
                                supply chain
                            </span>
                            with confidence.
                        </h1>

                        <p className="max-w-md text-base leading-relaxed text-blue-100/90">
                            A smarter way to manage your warehouse, procurement,
                            and logistics operations in one integrated platform.
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4">
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                            <Warehouse className="mb-4 h-6 w-6" />
                            <p className="text-sm font-semibold">Warehouse</p>
                            <p className="mt-1 text-xs text-blue-100">
                                Inventory control
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                            <Truck className="mb-4 h-6 w-6" />
                            <p className="text-sm font-semibold">Logistics</p>
                            <p className="mt-1 text-xs text-blue-100">
                                Delivery tracking
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                            <PackageCheck className="mb-4 h-6 w-6" />
                            <p className="text-sm font-semibold">Procurement</p>
                            <p className="mt-1 text-xs text-blue-100">
                                Smart purchasing
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full min-h-screen p-8 flex items-center justify-center">
                {children}
            </div>
        </div>
    );
}
