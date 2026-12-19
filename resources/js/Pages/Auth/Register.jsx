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

import { Head, Link, useForm } from "@inertiajs/react";

import { UserRound, Mail, LockKeyhole, ArrowRight } from "lucide-react";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <GuestLayout title="Register">
            <Head title="Register" />

            <Card className="w-xl border-b border-slate-200 shadow-xl shadow-slate-200 border-2">
                <CardHeader className="space-y-2 border-b-2 border-slate-100 px-6 py-6">
                    <CardTitle className="text-2xl font-bold tracking-tight text-slate-900">
                        Create Account
                    </CardTitle>

                    <CardDescription className="text-sm text-slate-500">
                        Create your administrator account to get started.
                    </CardDescription>
                </CardHeader>
                <form onSubmit={submit}>
                    <CardContent className="px-6 py-6 space-y-5 border-b border-slate-200">
                        {/* Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>

                            <div className="relative">
                                <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    autoComplete="name"
                                    autoFocus
                                    className="h-11 pl-10"
                                    required
                                />
                            </div>

                            {errors.name && (
                                <p className="text-sm text-red-500">
                                    {errors.name}
                                </p>
                            )}
                        </div>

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
                                    type="password"
                                    placeholder="Enter your password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    autoComplete="new-password"
                                    className="h-11 pl-10"
                                    required
                                />
                            </div>

                            {errors.password && (
                                <p className="text-sm text-red-500">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password_confirmation">
                                Confirm Password
                            </Label>

                            <div className="relative">
                                <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    placeholder="Confirm your password"
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            "password_confirmation",
                                            e.target.value,
                                        )
                                    }
                                    autoComplete="new-password"
                                    className="h-11 pl-10"
                                    required
                                />
                            </div>

                            {errors.password_confirmation && (
                                <p className="text-sm text-red-500">
                                    {errors.password_confirmation}
                                </p>
                            )}
                        </div>
                    </CardContent>
                    <CardFooter className="mt-4">
                            <PrimaryButton
                                className="h-11 w-full justify-center gap-2 bg-slate-900 hover:bg-slate-800"
                                disabled={processing}
                            >
                                {processing
                                    ? "Creating account..."
                                    : "Create Account"}

                                {!processing && (
                                    <ArrowRight className="h-4 w-4" />
                                )}
                            </PrimaryButton>
                    </CardFooter>
                </form>
            </Card>
        </GuestLayout>
    );
}
