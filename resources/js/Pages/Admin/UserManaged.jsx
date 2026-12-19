
import { useState } from "react";

import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm, router } from "@inertiajs/react";

import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import { Checkbox } from "@/Components/ui/checkbox";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/Components/ui/table";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";

import {
    Users,
    UserPlus,
    Search,
    Ellipsis,
    Pencil,
    Trash2,
    Mail,
    Shield,
    Building2,
    CircleCheck,
    BriefcaseBusiness,
    ShieldCheck,
} from "lucide-react";

export default function IndexUser({ users = [], dept = [] }) {
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const role = ["admin", "staf", "crew"];

    const {
        data,
        setData,
        post,
        put,
        processing,
        errors,
        reset,
        clearErrors,
    } = useForm({
        name: "",
        email: "",
        role: "",
        position: "",
        departement: "",
        password: "",
        active: true,
    });

    // Filter Users
    const filteredUsers = users.filter((user) =>
        `${user.name} ${user.email} ${user.role ?? ""} ${user.position ?? ""} ${user.departement ?? ""}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );

    // Statistics
    const totalUsers = users.length;

    const totalDepartments = new Set(
        users.map((user) => user.departement).filter(Boolean),
    ).size;

    const roleCounts = users.reduce((result, user) => {
        const role = user.role || "Unknown";
        result[role] = (result[role] || 0) + 1;
        return result;
    }, {});

    const mostUsedRole = Object.entries(roleCounts).sort(
        (a, b) => b[1] - a[1],
    )[0];

    // Initials
    const getInitials = (name = "") => {
        return name
            .trim()
            .split(/\s+/)
            .map((word) => word[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();
    };

    // Role Style
    const getRoleStyle = (role) => {
        const styles = {
            admin: "bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400",
            owner: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
            manager:
                "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400",
        };

        return (
            styles[role?.toLowerCase()] ??
            "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
        );
    };

    // Open Add Modal
    const openCreateModal = () => {
        setSelectedUser(null);
        reset();
        clearErrors();
        setOpen(true);
    };

    // Open Edit Modal
    const openEditModal = (user) => {
        setSelectedUser(user);
        clearErrors();

        setData({
            name: user.name ?? "",
            email: user.email ?? "",
            role: user.role ?? "",
            position: user.position ?? "",
            departement: user.departement ?? "",
            password: "",
            active: user.active ?? true,
        });

        setOpen(true);
    };

    // Close Modal
    const closeModal = (value) => {
        setOpen(value);

        if (!value) {
            reset();
            clearErrors();
            setSelectedUser(null);
        }
    };

    // Submit Form
    const submit = (e) => {
        e.preventDefault();

        if (selectedUser) {
            put(route("admin.users.update", selectedUser.id), {
                onSuccess: () => closeModal(false),
            });
        } else {
            post(route("admin.users.store"), {
                onSuccess: () => closeModal(false),
            });
        }
    };

    // Delete User
    const deleteUser = (user) => {
        if (
            !window.confirm(
                `Are you sure you want to delete user ${user.name}?`,
            )
        ) {
            return;
        }

        router.delete(route("admin.users.destroy", user.id));
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold text-foreground">
                        Manage Users
                    </h2>

                    <p className="text-sm text-muted-foreground">
                        Manage and organize your system users.
                    </p>
                </div>
            }
        >
            <Head title="Manage Users" />

            <div className="space-y-6">
                {/* Page Heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Users
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage user accounts and access to your SCM
                            platform.
                        </p>
                    </div>

                    <Button
                        onClick={openCreateModal}
                        className="bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                        <UserPlus className="mr-2 h-4 w-4" strokeWidth={1.8} />
                        Add User
                    </Button>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {/* Total Users */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Users
                                </p>

                                <h3 className="mt-2 text-2xl font-bold tracking-tight">
                                    {totalUsers}
                                </h3>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Total registered accounts
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                                <Users size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>

                    {/* Departments */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Departments
                                </p>

                                <h3 className="mt-2 text-2xl font-bold tracking-tight">
                                    {totalDepartments}
                                </h3>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Departments with registered users
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                                <Building2 size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>

                    {/* Most Used Role */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Most Used Role
                                </p>

                                <h3 className="mt-2 text-2xl font-bold tracking-tight capitalize">
                                    {mostUsedRole?.[0] ?? "-"}
                                </h3>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    {mostUsedRole
                                        ? `${mostUsedRole[1]} registered users`
                                        : "No users registered yet"}
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400">
                                <ShieldCheck size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* User Table */}
                <div className="overflow-hidden rounded-xl border bg-card">
                    {/* Table Header */}
                    <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-semibold">All Users</h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                                A list of all registered users.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                                strokeWidth={1.8}
                            />

                            <Input
                                placeholder="Search users..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-10 pl-9"
                            />
                        </div>
                    </div>

                    {/* Table */}
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/40 hover:bg-muted/40">
                                <TableHead className="w-16 pl-5">
                                    No.
                                </TableHead>

                                <TableHead>User</TableHead>
                                <TableHead>Email Address</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Position</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Account</TableHead>

                                <TableHead className="pr-5 text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user, index) => (
                                    <TableRow key={user.id}>
                                        <TableCell className="pl-5 text-muted-foreground">
                                            {index + 1}
                                        </TableCell>

                                        {/* User */}
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-sm font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                                                    {getInitials(user.name)}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="truncate font-medium text-foreground">
                                                        {user.name}
                                                    </p>

                                                    <p className="text-xs text-muted-foreground">
                                                        ID: #{user.id}
                                                    </p>
                                                </div>
                                            </div>
                                        </TableCell>

                                        {/* Email */}
                                        <TableCell>
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Mail
                                                    size={16}
                                                    strokeWidth={1.8}
                                                />
                                                {user.email}
                                            </div>
                                        </TableCell>

                                        {/* Role */}
                                        <TableCell>
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium capitalize ${getRoleStyle(user.role)}`}
                                            >
                                                <Shield size={13} />
                                                {user.role || "No Role"}
                                            </span>
                                        </TableCell>

                                        {/* Position */}
                                        <TableCell>
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <BriefcaseBusiness size={15} />
                                                {user.position || "-"}
                                            </div>
                                        </TableCell>

                                        {/* Department */}
                                        <TableCell>
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Building2 size={15} />
                                                {user.departement || "-"}
                                            </div>
                                        </TableCell>

                                        {/* Account */}
                                        <TableCell>
                                            {user.active ? (
                                                <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                                                    <CircleCheck size={13} />
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                                                    Inactive
                                                </span>
                                            )}
                                        </TableCell>

                                        {/* Actions */}
                                        <TableCell className="pr-5 text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-muted-foreground hover:bg-muted hover:text-foreground"
                                                    >
                                                        <Ellipsis
                                                            size={18}
                                                            strokeWidth={2}
                                                        />
                                                    </Button>
                                                </DropdownMenuTrigger>

                                                <DropdownMenuContent
                                                    align="end"
                                                    className="w-44"
                                                >
                                                    <DropdownMenuItem
                                                        onClick={() =>
                                                            openEditModal(user)
                                                        }
                                                    >
                                                        <Pencil className="mr-2 h-4 w-4" />
                                                        Edit User
                                                    </DropdownMenuItem>

                                                    <DropdownMenuSeparator />

                                                    <DropdownMenuItem
                                                        onClick={() =>
                                                            deleteUser(user)
                                                        }
                                                        className="text-red-600 focus:bg-red-50 focus:text-red-600 dark:focus:bg-red-950/40"
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete User
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={8}
                                        className="h-48 text-center"
                                    >
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                                                <Users
                                                    size={22}
                                                    className="text-muted-foreground"
                                                />
                                            </div>

                                            <p className="font-medium">
                                                No users found
                                            </p>

                                            <p className="mt-1 text-sm text-muted-foreground">
                                                Try adjusting your search
                                                keywords.
                                            </p>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>

                    {/* Footer */}
                    <div className="flex flex-col items-center justify-between gap-3 border-t px-5 py-4 sm:flex-row">
                        <p className="text-sm text-muted-foreground">
                            Showing{" "}
                            <span className="font-medium text-foreground">
                                {filteredUsers.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-medium text-foreground">
                                {users.length}
                            </span>{" "}
                            users
                        </p>

                        <p className="text-xs text-muted-foreground">
                            SCM System User Management
                        </p>
                    </div>
                </div>
            </div>

            {/* Add / Edit User Modal */}
            <Dialog open={open} onOpenChange={closeModal}>
                <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {selectedUser ? "Edit User" : "Add New User"}
                        </DialogTitle>

                        <DialogDescription>
                            {selectedUser
                                ? "Update user account information."
                                : "Create a new user account for your SCM platform."}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submit} className="space-y-4">
                        {/* Full Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>

                            <Input
                                id="name"
                                placeholder="Enter full name"
                                value={data.name}
                                onChange={(e) =>
                                    setData("name", e.target.value)
                                }
                            />

                            {errors.name && (
                                <p className="text-sm text-red-500">
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>

                            <Input
                                id="email"
                                type="email"
                                placeholder="name@company.com"
                                value={data.email}
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                            />

                            {errors.email && (
                                <p className="text-sm text-red-500">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Position */}
                        <div className="space-y-2">
                            <Label htmlFor="position">Job Position</Label>

                            <Input
                                id="position"
                                placeholder="e.g. IT Support, Supervisor"
                                value={data.position}
                                onChange={(e) =>
                                    setData("position", e.target.value)
                                }
                            />

                            {errors.position && (
                                <p className="text-sm text-red-500">
                                    {errors.position}
                                </p>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {/* Role */}
                            <div className="min-w-0 space-y-2">
                                <Label htmlFor="role">User Role</Label>

                                <Select
                                    value={data.role || ""}
                                    onValueChange={(value) =>
                                        setData("role", value)
                                    }
                                >
                                    <SelectTrigger
                                        id="role"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Select role..." />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {role.map((item) => (
                                            <SelectItem
                                                key={item}
                                                value={item}
                                            >
                                                <span className="capitalize">
                                                    {item}
                                                </span>
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                {errors.role && (
                                    <p className="text-sm text-red-500">
                                        {errors.role}
                                    </p>
                                )}
                            </div>

                            {/* Department */}
                            <div className="min-w-0 space-y-2">
                                <Label htmlFor="department">
                                    Department
                                </Label>

                                <Select
                                    value={data.departement || ""}
                                    onValueChange={(value) =>
                                        setData("departement", value)
                                    }
                                >
                                    <SelectTrigger
                                        id="department"
                                        className="w-full"
                                    >
                                        <SelectValue placeholder="Select department..." />
                                    </SelectTrigger>

                                    <SelectContent>
                                        {dept.map((item) => (
                                            <SelectItem
                                                key={item.nama}
                                                value={item.nama}
                                            >
                                                {item.nama}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                {errors.departement && (
                                    <p className="text-sm text-red-500">
                                        {errors.departement}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password">
                                {selectedUser
                                    ? "New Password (Optional)"
                                    : "Password"}
                            </Label>

                            <Input
                                id="password"
                                type="password"
                                placeholder={
                                    selectedUser
                                        ? "Leave blank to keep current password"
                                        : "Enter account password"
                                }
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                            />

                            {errors.password && (
                                <p className="text-sm text-red-500">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Account Status */}
                        <div className="rounded-lg border bg-muted/20 p-4">
                            <div className="flex items-start gap-3">
                                <Checkbox
                                    id="active"
                                    checked={data.active}
                                    onCheckedChange={(checked) =>
                                        setData("active", checked === true)
                                    }
                                    className="mt-0.5"
                                />

                                <div className="space-y-1">
                                    <Label
                                        htmlFor="active"
                                        className="cursor-pointer font-medium"
                                    >
                                        Active User
                                    </Label>

                                    <p className="text-xs text-muted-foreground">
                                        Allow this user to access the SCM
                                        platform.
                                    </p>
                                </div>
                            </div>

                            {errors.active && (
                                <p className="mt-2 text-sm text-red-500">
                                    {errors.active}
                                </p>
                            )}
                        </div>

                        {/* Footer */}
                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => closeModal(false)}
                            >
                                Cancel
                            </Button>

                            <Button
                                type="submit"
                                disabled={processing}
                                className="bg-emerald-600 text-white hover:bg-emerald-700"
                            >
                                {processing
                                    ? "Saving..."
                                    : selectedUser
                                      ? "Save Changes"
                                      : "Create User"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </AdminLayout>
    );
}
