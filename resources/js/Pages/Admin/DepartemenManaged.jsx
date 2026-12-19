import { useState } from "react";

import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";

import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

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
    Plus,
    Search,
    Building2,
    Building,
    Ellipsis,
    Pencil,
    Trash2,
} from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/Components/ui/dialog";

import { Label } from "@/Components/ui/label";

export default function DepartmentManaged({ departments = [], users = [] }) {
    const [search, setSearch] = useState("");

    const filteredDepartments = departments.filter((department) =>
        `${department.nama} ${department.code}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );

    const getUserCount = (departmentNama) => {
        return users.filter((user) => user.departement === departmentNama)
            .length;
    };

    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        code: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("admin.departments.store"), {
            onSuccess: () => {
                setOpen(false);
                reset();
            },
        });
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold text-foreground">
                        Manage Departments
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Manage and organize your company departments.
                    </p>
                </div>
            }
        >
            <Head title="Manage Departments" />

            <div className="space-y-6">
                {/* Page Heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Departments
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage departments across your SCM platform.
                        </p>
                    </div>

                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
                                <Plus className="mr-2 h-4 w-4" />
                                Add Department
                            </Button>
                        </DialogTrigger>

                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>Add Department</DialogTitle>
                                <DialogDescription>
                                    Create a new department for your company.
                                </DialogDescription>
                            </DialogHeader>

                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">
                                        Department Name
                                    </Label>

                                    <Input
                                        id="name"
                                        placeholder="e.g. Human Resources"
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

                                <div className="space-y-2">
                                    <Label htmlFor="code">
                                        Department Code
                                    </Label>

                                    <Input
                                        id="code"
                                        placeholder="e.g. HR"
                                        value={data.code}
                                        onChange={(e) =>
                                            setData("code", e.target.value)
                                        }
                                    />

                                    {errors.code && (
                                        <p className="text-sm text-red-500">
                                            {errors.code}
                                        </p>
                                    )}
                                </div>

                                <DialogFooter>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setOpen(false)}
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
                                            : "Create Department"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Statistics */}
                <div className="grid w-full">
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Departments
                                </p>
                                <h3 className="mt-2 text-2xl font-bold">
                                    {departments.length}
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Registered departments
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                                <Building2 size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Department Table */}
                <div className="overflow-hidden rounded-xl border bg-card">
                    {/* Table Header */}
                    <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-semibold">All Departments</h3>
                            <p className="mt-1 text-sm text-muted-foreground">
                                A list of all registered departments.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                                strokeWidth={1.8}
                            />

                            <Input
                                placeholder="Search departments..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="h-10 pl-9"
                            />
                        </div>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/40 hover:bg-muted/40">
                                <TableHead className="w-16 pl-5">No.</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Code</TableHead>
                                <TableHead>Users</TableHead>
                                <TableHead className="pr-5 text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {filteredDepartments.length > 0 ? (
                                filteredDepartments.map((department, index) => (
                                    <TableRow key={department.id}>
                                        <TableCell className="pl-5 text-muted-foreground">
                                            {index + 1}
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                                                    <Building
                                                        size={19}
                                                        strokeWidth={1.8}
                                                    />
                                                </div>

                                                <div>
                                                    <p className="font-medium">
                                                        {department.nama}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        ID: #{department.id}
                                                    </p>
                                                </div>
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium">
                                                {department.code}
                                            </span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium">
                                                {getUserCount(department.nama)}
                                            </span>
                                        </TableCell>

                                        <TableCell className="pr-5 text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-muted-foreground"
                                                    >
                                                        <Ellipsis size={18} />
                                                    </Button>
                                                </DropdownMenuTrigger>

                                                <DropdownMenuContent
                                                    align="end"
                                                    className="w-40"
                                                >
                                                    <DropdownMenuItem>
                                                        <Pencil className="mr-2 h-4 w-4" />
                                                        Edit
                                                    </DropdownMenuItem>

                                                    <DropdownMenuSeparator />

                                                    <DropdownMenuItem className="text-red-600 focus:text-red-600">
                                                        <Trash2 className="mr-2 h-4 w-4" />
                                                        Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={6}
                                        className="h-48 text-center"
                                    >
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                                                <Building2
                                                    size={22}
                                                    className="text-muted-foreground"
                                                />
                                            </div>

                                            <p className="font-medium">
                                                No departments found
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
                                {filteredDepartments.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-medium text-foreground">
                                {departments.length}
                            </span>{" "}
                            departments
                        </p>

                        <p className="text-xs text-muted-foreground">
                            SCM System Department Management
                        </p>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
