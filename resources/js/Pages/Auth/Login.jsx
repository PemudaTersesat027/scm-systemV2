
import PrimaryButton from "@/Components/PrimaryButton";
import GuestLayout from "@/Layouts/GuestLayout";

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/Components/ui/card";

import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Checkbox } from "@/Components/ui/checkbox";

import { Head, Link, useForm } from "@inertiajs/react";

import {
    Mail,
    LockKeyhole,
    ArrowRight,
    Eye,
    EyeOff,
    ShieldCheck,
} from "lucide-react";

import { useState } from "react";

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <GuestLayout title="Login">
            <Head title="Login" />

            <Card className="w-xl border-2 border-slate-200 shadow-xl shadow-slate-200">
                <CardHeader className="space-y-2 border-b-2 border-slate-100 px-6 py-6">
                    <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
                        Welcome Back
                    </CardTitle>

                    <CardDescription className="text-sm text-slate-500">
                        Sign in to access your administrator account.
                    </CardDescription>
                </CardHeader>

                <form onSubmit={submit}>
                    <CardContent className="space-y-5 border-b border-slate-200 px-6 py-6">

                        {/* Status */}
                        {status && (
                            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                                {status}
                            </div>
                        )}

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>

                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@company.com"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    autoComplete="username"
                                    autoFocus
                                    className="h-11 pl-10"
                                    required
                                />
                            </div>

                            {errors.email && (
                                <p className="text-sm text-red-500">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>

                            <div className="relative">
                                <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    autoComplete="current-password"
                                    className="h-11 pl-10 pr-11"
                                    required
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                    aria-label={
                                        showPassword
                                            ? "Hide password"
                                            : "Show password"
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff className="h-4 w-4" />
                                    ) : (
                                        <Eye className="h-4 w-4" />
                                    )}
                                </button>
                            </div>

                            {errors.password && (
                                <p className="text-sm text-red-500">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Remember & Forgot Password */}
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="remember"
                                    checked={data.remember}
                                    onCheckedChange={(checked) =>
                                        setData("remember", checked === true)
                                    }
                                />

                                <Label
                                    htmlFor="remember"
                                    className="cursor-pointer text-sm font-normal text-slate-600"
                                >
                                    Remember me
                                </Label>
                            </div>

                            {canResetPassword && (
                                <Link
                                    href={route("password.request")}
                                    className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            )}
                        </div>

                    </CardContent>

                    <CardFooter className="mt-4 flex flex-col gap-4">
                        <PrimaryButton
                            className="h-11 w-full justify-center gap-2 bg-slate-900 hover:bg-slate-800"
                            disabled={processing}
                        >
                            {processing ? "Signing in..." : "Sign In"}

                            {!processing && (
                                <ArrowRight className="h-4 w-4" />
                            )}
                        </PrimaryButton>

                        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
                            <ShieldCheck className="h-4 w-4" />
                            <span>Secure administrator access</span>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </GuestLayout>
    );
}
