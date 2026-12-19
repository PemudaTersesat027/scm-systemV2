
import { useState } from "react";

import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm, router } from "@inertiajs/react";

import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";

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
    CarFront,
    Plus,
    Search,
    Ellipsis,
    Pencil,
    Trash2,
    Truck,
    Bike,
    Bus,
    Building2,
    Tags,
    Hash,
} from "lucide-react";

export default function VehicleManaged({ vehicles = [] }) {
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);
    const [selectedVehicle, setSelectedVehicle] = useState(null);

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
        company_id: "",
        police_id: "",
        brand: "",
        type: "",
        categories: "",
    });

    // Filter Vehicles
    const filteredVehicles = vehicles.filter((vehicle) =>
        `${vehicle.company_id} ${vehicle.police_id} ${vehicle.brand} ${vehicle.type} ${vehicle.categories}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // Statistics
    const totalVehicles = vehicles.length;

    const totalCategories = new Set(
        vehicles.map((vehicle) => vehicle.categories).filter(Boolean)
    ).size;

    const brandCounts = vehicles.reduce((result, vehicle) => {
        const brand = vehicle.brand || "Unknown";
        result[brand] = (result[brand] || 0) + 1;
        return result;
    }, {});

    const mostUsedBrand = Object.entries(brandCounts)
        .sort((a, b) => b[1] - a[1])[0];

    // Category Icon
    const getCategoryIcon = (category) => {
        const value = category?.toLowerCase();

        if (value?.includes("truck")) return Truck;
        if (value?.includes("motorcycle")) return Bike;
        if (value?.includes("bus")) return Bus;

        return CarFront;
    };

    // Category Style
    const getCategoryStyle = (category) => {
        const styles = {
            truck: "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400",
            van: "bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400",
            car: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
            motorcycle: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
            bus: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-400",
        };

        return styles[category?.toLowerCase()] ??
            "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
    };

    // Open Add Modal
    const openCreateModal = () => {
        setSelectedVehicle(null);
        reset();
        clearErrors();
        setOpen(true);
    };

    // Open Edit Modal
    const openEditModal = (vehicle) => {
        setSelectedVehicle(vehicle);

        clearErrors();

        setData({
            company_id: vehicle.company_id ?? "",
            police_id: vehicle.police_id ?? "",
            brand: vehicle.brand ?? "",
            type: vehicle.type ?? "",
            categories: vehicle.categories ?? "",
        });

        setOpen(true);
    };

    // Close Modal
    const closeModal = (value) => {
        setOpen(value);

        if (!value) {
            reset();
            clearErrors();
            setSelectedVehicle(null);
        }
    };

    // Submit Form
    const submit = (e) => {
        e.preventDefault();

        if (selectedVehicle) {
            put(route("admin.vehicles.update", selectedVehicle.id), {
                onSuccess: () => {
                    closeModal(false);
                },
            });
        } else {
            post(route("admin.vehicles.store"), {
                onSuccess: () => {
                    closeModal(false);
                },
            });
        }
    };

    // Delete Vehicle
    const deleteVehicle = (vehicle) => {
        if (!window.confirm(
            `Are you sure you want to delete vehicle ${vehicle.police_id}?`
        )) {
            return;
        }

        router.delete(route("admin.vehicles.destroy", vehicle.id));
    };

    return (
        <AdminLayout
            header={
                <div>
                    <h2 className="text-xl font-semibold text-foreground">
                        Manage Vehicles
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Manage and organize your company fleet.
                    </p>
                </div>
            }
        >
            <Head title="Manage Vehicles" />

            <div className="space-y-6">

                {/* Page Heading */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Vehicles
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage vehicles across your SCM platform.
                        </p>
                    </div>

                    <Button
                        onClick={openCreateModal}
                        className="bg-emerald-600 text-white hover:bg-emerald-700"
                    >
                        <Plus className="mr-2 h-4 w-4" strokeWidth={1.8} />
                        Add Vehicle
                    </Button>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    {/* Total Vehicles */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Total Vehicles
                                </p>

                                <h3 className="mt-2 text-2xl font-bold tracking-tight">
                                    {totalVehicles}
                                </h3>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Registered company vehicles
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                                <CarFront size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>

                    {/* Categories */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Vehicle Categories
                                </p>

                                <h3 className="mt-2 text-2xl font-bold tracking-tight">
                                    {totalCategories}
                                </h3>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    Different vehicle categories
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                                <Tags size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>

                    {/* Most Used Brand */}
                    <div className="rounded-xl border bg-card p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">
                                    Most Used Brand
                                </p>

                                <h3 className="mt-2 text-2xl font-bold tracking-tight">
                                    {mostUsedBrand?.[0] ?? "-"}
                                </h3>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    {mostUsedBrand
                                        ? `${mostUsedBrand[1]} registered vehicles`
                                        : "No vehicles registered yet"}
                                </p>
                            </div>

                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/50 dark:text-violet-400">
                                <Building2 size={21} strokeWidth={1.8} />
                            </div>
                        </div>
                    </div>

                </div>

                {/* Vehicle Table */}
                <div className="overflow-hidden rounded-xl border bg-card">

                    {/* Table Header */}
                    <div className="flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center">
                        <div>
                            <h3 className="font-semibold">
                                All Vehicles
                            </h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                                A list of all registered company vehicles.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">
                            <Search
                                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                                strokeWidth={1.8}
                            />

                            <Input
                                placeholder="Search vehicles..."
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

                                <TableHead>Vehicle</TableHead>
                                <TableHead>Company ID</TableHead>
                                <TableHead>Police Number</TableHead>
                                <TableHead>Brand</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Category</TableHead>

                                <TableHead className="pr-5 text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {filteredVehicles.length > 0 ? (
                                filteredVehicles.map((vehicle, index) => {
                                    const CategoryIcon = getCategoryIcon(
                                        vehicle.categories
                                    );

                                    return (
                                        <TableRow key={vehicle.id}>

                                            <TableCell className="pl-5 text-muted-foreground">
                                                {index + 1}
                                            </TableCell>

                                            {/* Vehicle */}
                                            <TableCell>
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400">
                                                        <CategoryIcon
                                                            size={19}
                                                            strokeWidth={1.8}
                                                        />
                                                    </div>

                                                    <div>
                                                        <p className="font-medium text-foreground">
                                                            {vehicle.brand} {vehicle.type}
                                                        </p>

                                                        <p className="text-xs text-muted-foreground">
                                                            ID: #{vehicle.id}
                                                        </p>
                                                    </div>
                                                </div>
                                            </TableCell>

                                            {/* Company ID */}
                                            <TableCell>
                                                <div className="inline-flex items-center gap-2 rounded-md border bg-muted/40 px-2.5 py-1.5 font-mono text-xs font-semibold tracking-wide">
                                                    <Building2
                                                        size={13}
                                                        className="text-muted-foreground"
                                                    />
                                                    {vehicle.company_id || "-"}
                                                </div>
                                            </TableCell>

                                            {/* Police Number */}
                                            <TableCell>
                                                <div className="inline-flex items-center gap-2 rounded-md border bg-muted/40 px-2.5 py-1.5 font-mono text-xs font-semibold tracking-wide">
                                                    <Hash
                                                        size={13}
                                                        className="text-muted-foreground"
                                                    />
                                                    {vehicle.police_id}
                                                </div>
                                            </TableCell>

                                            {/* Brand */}
                                            <TableCell>
                                                <span className="text-sm font-medium">
                                                    {vehicle.brand}
                                                </span>
                                            </TableCell>

                                            {/* Type */}
                                            <TableCell>
                                                <span className="text-sm text-muted-foreground">
                                                    {vehicle.type}
                                                </span>
                                            </TableCell>

                                            {/* Category */}
                                            <TableCell>
                                                <span className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium capitalize ${getCategoryStyle(vehicle.categories)}`}>
                                                    <CategoryIcon size={13} />
                                                    {vehicle.categories}
                                                </span>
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
                                                        className="w-40"
                                                    >
                                                        <DropdownMenuItem
                                                            onClick={() => openEditModal(vehicle)}
                                                        >
                                                            <Pencil
                                                                className="mr-2 h-4 w-4"
                                                                strokeWidth={1.8}
                                                            />
                                                            Edit Vehicle
                                                        </DropdownMenuItem>

                                                        <DropdownMenuSeparator />

                                                        <DropdownMenuItem
                                                            onClick={() => deleteVehicle(vehicle)}
                                                            className="text-red-600 focus:bg-red-50 focus:text-red-600 dark:focus:bg-red-950/40"
                                                        >
                                                            <Trash2
                                                                className="mr-2 h-4 w-4"
                                                                strokeWidth={1.8}
                                                            />
                                                            Delete Vehicle
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>

                                        </TableRow>
                                    );
                                })
                            ) : (
                                <TableRow>
                                    <TableCell
                                        colSpan={8}
                                        className="h-48 text-center"
                                    >
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                                                <CarFront
                                                    size={22}
                                                    className="text-muted-foreground"
                                                    strokeWidth={1.8}
                                                />
                                            </div>

                                            <p className="font-medium">
                                                No vehicles found
                                            </p>

                                            <p className="mt-1 text-sm text-muted-foreground">
                                                Try adjusting your search keywords.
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
                                {filteredVehicles.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-medium text-foreground">
                                {vehicles.length}
                            </span>{" "}
                            vehicles
                        </p>

                        <p className="text-xs text-muted-foreground">
                            SCM System Vehicle Management
                        </p>
                    </div>

                </div>

            </div>

            {/* Add / Edit Vehicle Modal */}
            <Dialog open={open} onOpenChange={closeModal}>
                <DialogContent className="sm:max-w-md">

                    <DialogHeader>
                        <DialogTitle>
                            {selectedVehicle ? "Edit Vehicle" : "Add Vehicle"}
                        </DialogTitle>

                        <DialogDescription>
                            {selectedVehicle
                                ? "Update vehicle information."
                                : "Register a new vehicle to your fleet."}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={submit} className="space-y-4">

                        {/* Company ID */}
                        <div className="space-y-2">
                            <Label htmlFor="company_id">
                                Company ID / Nomor Lambung
                            </Label>

                            <Input
                                id="company_id"
                                placeholder="e.g. FLT-001"
                                value={data.company_id}
                                onChange={(e) =>
                                    setData("company_id", e.target.value.toUpperCase())
                                }
                            />

                            {errors.company_id && (
                                <p className="text-sm text-red-500">
                                    {errors.company_id}
                                </p>
                            )}
                        </div>

                        {/* Police Number */}
                        <div className="space-y-2">
                            <Label htmlFor="police_id">
                                Police Number
                            </Label>

                            <Input
                                id="police_id"
                                placeholder="e.g. KH 1234 AB"
                                value={data.police_id}
                                onChange={(e) =>
                                    setData("police_id", e.target.value.toUpperCase())
                                }
                            />

                            {errors.police_id && (
                                <p className="text-sm text-red-500">
                                    {errors.police_id}
                                </p>
                            )}
                        </div>

                        {/* Brand */}
                        <div className="space-y-2">
                            <Label htmlFor="brand">
                                Brand
                            </Label>

                            <Input
                                id="brand"
                                placeholder="e.g. Mitsubishi"
                                value={data.brand}
                                onChange={(e) =>
                                    setData("brand", e.target.value)
                                }
                            />

                            {errors.brand && (
                                <p className="text-sm text-red-500">
                                    {errors.brand}
                                </p>
                            )}
                        </div>

                        {/* Type */}
                        <div className="space-y-2">
                            <Label htmlFor="type">
                                Vehicle Type
                            </Label>

                            <Input
                                id="type"
                                placeholder="e.g. Colt Diesel"
                                value={data.type}
                                onChange={(e) =>
                                    setData("type", e.target.value)
                                }
                            />

                            {errors.type && (
                                <p className="text-sm text-red-500">
                                    {errors.type}
                                </p>
                            )}
                        </div>

                        {/* Category */}
                        <div className="space-y-2">
                            <Label htmlFor="categories">
                                Vehicle Category
                            </Label>

                            <Input
                                id="categories"
                                placeholder="e.g. Truck, Van, Car"
                                value={data.categories}
                                onChange={(e) =>
                                    setData("categories", e.target.value)
                                }
                            />

                            {errors.categories && (
                                <p className="text-sm text-red-500">
                                    {errors.categories}
                                </p>
                            )}

                            <p className="text-xs text-muted-foreground">
                                Example: Truck, Van, Motorcycle, Bus.
                            </p>
                        </div>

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
                                    : selectedVehicle
                                        ? "Save Changes"
                                        : "Create Vehicle"}
                            </Button>
                        </DialogFooter>

                    </form>
                </DialogContent>
            </Dialog>

        </AdminLayout>
    );
}
