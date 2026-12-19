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
    Ellipsis,
    Pencil,
    Trash2,
    FileText,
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

export default function WarehouseItems({ items = [] }) {
    const [search, setSearch] = useState("");

    const filteredItems = items.filter((items) =>
        `${items.nama} ${items.part_number}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );

    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        part_number: "",
        sub_part_number: "",
        brand: "",
        unit: "",
        stock: "",
        location_id: "",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("admin.warehouse.items.store"), {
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
                        Manage Warehouse Items
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Manage and organize your company departments.
                    </p>
                </div>
            }
        >
            <Head title="Manage Warehouse Items" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Warehouse Items
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage Warehouse Items across your SCM platform.
                        </p>
                    </div>

                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
                                <Plus className="mr-2 h-4 w-4" />
                                Add New Items
                            </Button>
                        </DialogTrigger>

                        <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                                <DialogTitle>Add Items</DialogTitle>
                                <DialogDescription>
                                    Create a new items for your warehouse.
                                </DialogDescription>
                            </DialogHeader>

                            <form onSubmit={submit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Part Name</Label>

                                    <Input
                                        id="name"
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

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="part_number">
                                            Part number
                                        </Label>

                                        <Input
                                            id="part_number"
                                            value={data.part_number}
                                            onChange={(e) =>
                                                setData(
                                                    "part_number",
                                                    e.target.value,
                                                )
                                            }
                                        />

                                        {errors.code && (
                                            <p className="text-sm text-red-500">
                                                {errors.part_number}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="sub_part_number">
                                            Sub Part Number
                                        </Label>

                                        <Input
                                            id="sub_part_number"
                                            value={data.sub_part_number}
                                            onChange={(e) =>
                                                setData(
                                                    "sub_part_number",
                                                    e.target.value,
                                                )
                                            }
                                        />

                                        {errors.code && (
                                            <p className="text-sm text-red-500">
                                                {errors.sub_part_number}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="brand">Brand</Label>

                                        <Input
                                            id="brand"
                                            value={data.brand}
                                            onChange={(e) =>
                                                setData("brand", e.target.value)
                                            }
                                        />

                                        {errors.code && (
                                            <p className="text-sm text-red-500">
                                                {errors.brand}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="unit">Unit</Label>

                                        <Input
                                            id="unit"
                                            value={data.unit}
                                            onChange={(e) =>
                                                setData("unit", e.target.value)
                                            }
                                        />

                                        {errors.code && (
                                            <p className="text-sm text-red-500">
                                                {errors.unit}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="stock">stock</Label>

                                    <Input
                                        id="stock"
                                        value={data.stock}
                                        onChange={(e) =>
                                            setData("stock", e.target.value)
                                        }
                                    />

                                    {errors.code && (
                                        <p className="text-sm text-red-500">
                                            {errors.stock}
                                        </p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="location_id">
                                        Location
                                    </Label>

                                    <Input
                                        id="location_id"
                                        value={data.location_id}
                                        onChange={(e) =>
                                            setData(
                                                "location_id",
                                                e.target.value,
                                            )
                                        }
                                    />

                                    {errors.code && (
                                        <p className="text-sm text-red-500">
                                            {errors.location_id}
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
                                            : "Create Items"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid w-full">
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Items
                                </p>
                                <h3 className="mt-2 text-2xl font-bold">
                                    {items.length}
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Registered items
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                                <Building2 size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>
                </div>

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
                                placeholder="Search items..."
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
                                <TableHead>Item Name</TableHead>
                                <TableHead>Part Number</TableHead>
                                <TableHead>Brand</TableHead>
                                <TableHead>Stock</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead className="pr-5 text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {filteredItems.length > 0 ? (
                                filteredItems.map((item, index) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="pl-5 text-muted-foreground">
                                            {index + 1}
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <div>
                                                    <p className="font-medium">
                                                        {item.name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        ID: #{item.id}
                                                    </p>
                                                </div>
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium">
                                                {item.part_number}
                                            </span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium">
                                                {item.brand}
                                            </span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium">
                                                {item.stock}
                                            </span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-xs font-medium">
                                                {item.location_id}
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
                                                        <FileText className="mr-2 h-4 w-4" />
                                                        Detail
                                                    </DropdownMenuItem>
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
                                                No item found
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
                                {filteredItems.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-medium text-foreground">
                                {items.length}
                            </span>{" "}
                            items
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
