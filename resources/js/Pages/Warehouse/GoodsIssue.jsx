
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Head, useForm } from "@inertiajs/react";

import WarehouseLayout from "@/Layouts/WarehouseLayout";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
    ArrowLeft,
    ArrowUpFromLine,
    CalendarDays,
    Check,
    ChevronDown,
    ClipboardList,
    Package,
    Plus,
    Save,
    Search,
    Trash2,
    UserRound,
    Warehouse,
    X,
    FileText,
    AlertTriangle,
} from "lucide-react";

// ======================================================
// SEARCHABLE SELECT
// ======================================================

function SearchableSelect({
    items = [],
    value,
    onChange,
    placeholder = "Select option...",
    searchPlaceholder = "Search...",
    emptyMessage = "No results found.",
}) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [position, setPosition] = useState(null);

    const inputRef = useRef(null);

    const selected = items.find(
        (item) => String(item.value) === String(value)
    );

    useEffect(() => {
        if (selected) {
            setQuery(selected.label);
        } else if (!value) {
            setQuery("");
        }
    }, [selected?.value, selected?.label, value]);

    const updatePosition = () => {
        if (!inputRef.current) return;

        const rect = inputRef.current.getBoundingClientRect();

        const spaceBelow = window.innerHeight - rect.bottom;
        const spaceAbove = rect.top;

        const openAbove = spaceBelow < 220 && spaceAbove > spaceBelow;

        const availableSpace = openAbove
            ? spaceAbove - 12
            : spaceBelow - 12;

        const maxHeight = Math.max(100, Math.min(240, availableSpace));

        setPosition({
            left: rect.left,
            width: rect.width,
            top: openAbove
                ? rect.top - maxHeight - 4
                : rect.bottom + 4,
            maxHeight,
        });
    };

    useEffect(() => {
        if (!open) return;

        updatePosition();

        const handlePosition = () => updatePosition();

        window.addEventListener("resize", handlePosition);
        window.addEventListener("scroll", handlePosition, true);

        return () => {
            window.removeEventListener("resize", handlePosition);
            window.removeEventListener("scroll", handlePosition, true);
        };
    }, [open]);

    const filteredItems = items.filter((item) => {
        const searchText =
            `${item.label} ${item.keywords || ""} ${item.description || ""}`
                .toLowerCase();

        return searchText.includes(query.toLowerCase());
    });

    const handleSelect = (item) => {
        onChange(String(item.value));
        setQuery(item.label);
        setOpen(false);
    };

    const handleClear = () => {
        onChange("");
        setQuery("");
        setOpen(true);
    };

    return (
        <div className="relative w-full min-w-0">
            <div className="relative">
                <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />

                <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    placeholder={placeholder}
                    autoComplete="off"
                    onFocus={() => {
                        setOpen(true);
                        requestAnimationFrame(updatePosition);
                    }}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setOpen(true);

                        if (value) onChange("");
                    }}
                    onBlur={() => {
                        setTimeout(() => setOpen(false), 150);
                    }}
                    className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-9 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />

                {query && (
                    <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={handleClear}
                        className="absolute right-8 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                        <X size={14} />
                    </button>
                )}

                <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
            </div>

            {open &&
                position &&
                createPortal(
                    <div
                        style={{
                            position: "fixed",
                            top: position.top,
                            left: position.left,
                            width: position.width,
                            maxHeight: position.maxHeight,
                            zIndex: 99999,
                        }}
                        className="overflow-hidden rounded-lg border border-border bg-popover shadow-xl"
                        onMouseDown={(e) => e.preventDefault()}
                    >
                        <div className="max-h-full overflow-y-auto p-1">
                            {filteredItems.length > 0 ? (
                                filteredItems.map((item) => (
                                    <button
                                        key={item.value}
                                        type="button"
                                        onClick={() => handleSelect(item)}
                                        className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-medium">
                                                {item.label}
                                            </p>

                                            {item.description && (
                                                <p className="truncate text-xs text-muted-foreground">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>

                                        {String(value) === String(item.value) && (
                                            <Check
                                                size={16}
                                                className="shrink-0 text-emerald-600"
                                            />
                                        )}
                                    </button>
                                ))
                            ) : (
                                <div className="px-3 py-6 text-center text-sm text-muted-foreground">
                                    {emptyMessage}
                                </div>
                            )}
                        </div>
                    </div>,
                    document.body
                )}
        </div>
    );
}

// ======================================================
// FIELD COMPONENTS
// ======================================================

function FieldError({ children }) {
    if (!children) return null;

    return (
        <p className="text-xs text-red-500">
            {children}
        </p>
    );
}

function FieldLabel({ children, required = false }) {
    return (
        <label className="block text-sm font-medium">
            {children}
            {required && <span className="ml-1 text-red-500">*</span>}
        </label>
    );
}

// ======================================================
// GOODS ISSUE
// ======================================================

export default function GoodsIssue({
    currentWarehouse = null,
    departments = [],
    items = [],
    materialRequests = [],
    departmentRequests = [],
    transfers = [],
}) {
    const { data, setData, post, processing, errors } = useForm({
        issue_number: "",
        issue_date: new Date().toISOString().slice(0, 10),

        reference_type: "material_request",
        reference_number: "",

        material_request_id: "",
        department_request_id: "",
        transfer_id: "",

        department_id: "",

        requested_by: "",
        issued_by: "",
        received_by: "",
        notes: "",

        items: [
            {
                item_id: "",
                quantity: 1,
                notes: "",
            },
        ],
    });

    // ==================================================
    // OPTIONS
    // ==================================================

    const departmentOptions = useMemo(
        () =>
            departments.map((department) => ({
                value: department.id,
                label: department.nama || department.name,
                keywords: department.code || "",
            })),
        [departments]
    );

    const itemOptions = useMemo(
        () =>
            items.map((item) => ({
                value: item.id,
                label: item.name,
                keywords: item.part_number || "",
                description: item.part_number
                    ? `Part Number: ${item.part_number}`
                    : "",
            })),
        [items]
    );

    const materialRequestOptions = useMemo(
        () =>
            materialRequests
                .map((request) => ({
                    value: request.id,
                    label:
                        request.request_number ||
                        request.material_request_number ||
                        request.reference_number ||
                        "",
                    keywords:
                        request.department?.nama ||
                        request.department?.name ||
                        "",
                    description: request.department
                        ? `Department: ${
                              request.department.nama ||
                              request.department.name
                          }`
                        : "",
                }))
                .filter((request) => request.label),
        [materialRequests]
    );

    const departmentRequestOptions = useMemo(
        () =>
            departmentRequests
                .map((request) => ({
                    value: request.id,
                    label:
                        request.request_number ||
                        request.reference_number ||
                        request.number ||
                        "",
                    keywords:
                        request.department?.nama ||
                        request.department?.name ||
                        "",
                    description: request.department
                        ? `Department: ${
                              request.department.nama ||
                              request.department.name
                          }`
                        : "",
                }))
                .filter((request) => request.label),
        [departmentRequests]
    );

    const transferOptions = useMemo(
        () =>
            transfers
                .map((transfer) => ({
                    value: transfer.id,
                    label:
                        transfer.transfer_number ||
                        transfer.reference_number ||
                        transfer.number ||
                        "",
                    keywords:
                        transfer.destination_warehouse?.name || "",
                    description: transfer.destination_warehouse?.name
                        ? `To: ${transfer.destination_warehouse.name}`
                        : "",
                }))
                .filter((transfer) => transfer.label),
        [transfers]
    );

    // ==================================================
    // SELECTED RECORDS
    // ==================================================

    const selectedMaterialRequest = useMemo(
        () =>
            materialRequests.find(
                (request) =>
                    String(request.id) ===
                    String(data.material_request_id)
            ),
        [materialRequests, data.material_request_id]
    );

    const selectedDepartmentRequest = useMemo(
        () =>
            departmentRequests.find(
                (request) =>
                    String(request.id) ===
                    String(data.department_request_id)
            ),
        [departmentRequests, data.department_request_id]
    );

    const selectedTransfer = useMemo(
        () =>
            transfers.find(
                (transfer) =>
                    String(transfer.id) === String(data.transfer_id)
            ),
        [transfers, data.transfer_id]
    );

    const selectedDepartment = useMemo(
        () =>
            departments.find(
                (department) =>
                    String(department.id) === String(data.department_id)
            ),
        [departments, data.department_id]
    );

    // ==================================================
    // STOCK HELPERS
    // ==================================================

    const getAvailableStock = (itemId) => {
        const selectedItem = items.find(
            (item) => String(item.id) === String(itemId)
        );

        return Number(
            selectedItem?.available_stock ??
            selectedItem?.stock ??
            0
        );
    };

    const getSelectedItem = (itemId) => {
        return items.find(
            (item) => String(item.id) === String(itemId)
        );
    };

    const getTotalIssuedForItem = (itemId, currentIndex = -1) => {
        return data.items.reduce((total, row, index) => {
            if (
                String(row.item_id) === String(itemId) &&
                index !== currentIndex
            ) {
                return total + Number(row.quantity || 0);
            }

            return total;
        }, 0);
    };

    const totalQuantity = useMemo(
        () =>
            data.items.reduce(
                (total, item) => total + Number(item.quantity || 0),
                0
            ),
        [data.items]
    );

    const hasInsufficientStock = data.items.some((item, index) => {
        if (!item.item_id) return false;

        const available = getAvailableStock(item.item_id);
        const otherRows = getTotalIssuedForItem(item.item_id, index);
        const currentQuantity = Number(item.quantity || 0);

        return otherRows + currentQuantity > available;
    });

    // ==================================================
    // REFERENCE TYPE
    // ==================================================

    const handleReferenceTypeChange = (type) => {
        setData("reference_type", type);

        setData("reference_number", "");
        setData("material_request_id", "");
        setData("department_request_id", "");
        setData("transfer_id", "");
        setData("department_id", "");

        setData("items", [
            {
                item_id: "",
                quantity: 1,
                notes: "",
            },
        ]);
    };

    // ==================================================
    // LOAD REQUEST ITEMS
    // ==================================================

    const mapRequestItems = (requestItems = []) => {
        if (!requestItems.length) {
            return [
                {
                    item_id: "",
                    quantity: 1,
                    notes: "",
                },
            ];
        }

        return requestItems.map((row) => ({
            item_id: row.item_id || row.item?.id || "",
            quantity:
                row.requested_quantity ??
                row.quantity ??
                row.qty ??
                1,
            notes: row.notes || "",
        }));
    };

    // ==================================================
    // MATERIAL REQUEST
    // ==================================================

    const handleMaterialRequestChange = (value) => {
        const request = materialRequests.find(
            (item) => String(item.id) === String(value)
        );

        setData("material_request_id", request?.id || "");
        setData(
            "reference_number",
            request
                ? request.request_number ||
                      request.material_request_number ||
                      request.reference_number ||
                      ""
                : ""
        );

        setData(
            "department_id",
            request?.department_id ||
                request?.department?.id ||
                ""
        );

        if (request?.items?.length) {
            setData("items", mapRequestItems(request.items));
        } else {
            setData("items", [
                {
                    item_id: "",
                    quantity: 1,
                    notes: "",
                },
            ]);
        }
    };

    // ==================================================
    // DEPARTMENT REQUEST
    // ==================================================

    const handleDepartmentRequestChange = (value) => {
        const request = departmentRequests.find(
            (item) => String(item.id) === String(value)
        );

        setData("department_request_id", request?.id || "");

        setData(
            "reference_number",
            request
                ? request.request_number ||
                      request.reference_number ||
                      request.number ||
                      ""
                : ""
        );

        setData(
            "department_id",
            request?.department_id ||
                request?.department?.id ||
                ""
        );

        if (request?.items?.length) {
            setData("items", mapRequestItems(request.items));
        } else {
            setData("items", [
                {
                    item_id: "",
                    quantity: 1,
                    notes: "",
                },
            ]);
        }
    };

    // ==================================================
    // TRANSFER
    // ==================================================

    const handleTransferChange = (value) => {
        const transfer = transfers.find(
            (item) => String(item.id) === String(value)
        );

        setData("transfer_id", transfer?.id || "");

        setData(
            "reference_number",
            transfer
                ? transfer.transfer_number ||
                      transfer.reference_number ||
                      transfer.number ||
                      ""
                : ""
        );

        setData("department_id", "");

        if (transfer?.items?.length) {
            setData("items", mapRequestItems(transfer.items));
        } else {
            setData("items", [
                {
                    item_id: "",
                    quantity: 1,
                    notes: "",
                },
            ]);
        }
    };

    // ==================================================
    // ITEM HANDLERS
    // ==================================================

    const addItem = () => {
        setData("items", [
            ...data.items,
            {
                item_id: "",
                quantity: 1,
                notes: "",
            },
        ]);
    };

    const removeItem = (index) => {
        if (data.items.length === 1) return;

        setData(
            "items",
            data.items.filter((_, i) => i !== index)
        );
    };

    const updateItem = (index, field, value) => {
        const updatedItems = [...data.items];

        updatedItems[index] = {
            ...updatedItems[index],
            [field]: value,
        };

        setData("items", updatedItems);
    };

    // ==================================================
    // SUBMIT
    // ==================================================

    const handleSubmit = (e) => {
        e.preventDefault();

        if (hasInsufficientStock) return;

        post(route("warehouse.goods-issues.store"));
    };

    // ==================================================
    // RENDER
    // ==================================================

    return (
        <>
            <Head title="Goods Issue" />

            <div className="space-y-6">

                {/* PAGE HEADING */}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                            <span>Warehouse</span>
                            <span>/</span>
                            <span className="text-foreground">
                                Goods Issue
                            </span>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Goods Issue
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Record and manage goods issued from your warehouse.
                        </p>
                    </div>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => window.history.back()}
                        className="gap-2"
                    >
                        <ArrowLeft size={16} />
                        Back
                    </Button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* ================================== */}
                    {/* ISSUE INFORMATION */}
                    {/* ================================== */}

                    <section className="overflow-visible rounded-xl border border-border bg-card">
                        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-950/40">
                                <ArrowUpFromLine size={20} />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Issue Information
                                </h2>

                                <p className="text-xs text-muted-foreground">
                                    General information about this goods issue.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">

                            {/* ISSUE NUMBER */}

                            <div className="space-y-2">
                                <FieldLabel>Issue Number</FieldLabel>

                                <Input
                                    value={data.issue_number}
                                    onChange={(e) =>
                                        setData("issue_number", e.target.value)
                                    }
                                    placeholder="GIN-2026-0001"
                                    readOnly
                                />

                                <FieldError>
                                    {errors.issue_number}
                                </FieldError>
                            </div>

                            {/* ISSUE DATE */}

                            <div className="space-y-2">
                                <FieldLabel required>Issue Date</FieldLabel>

                                <div className="relative">
                                    <CalendarDays
                                        size={16}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                    />

                                    <Input
                                        type="date"
                                        value={data.issue_date}
                                        onChange={(e) =>
                                            setData("issue_date", e.target.value)
                                        }
                                        className="pl-9"
                                    />
                                </div>

                                <FieldError>
                                    {errors.issue_date}
                                </FieldError>
                            </div>

                            {/* SOURCE WAREHOUSE */}

                            <div className="space-y-2">
                                <FieldLabel>Source Warehouse</FieldLabel>

                                <div className="relative">
                                    <Warehouse
                                        size={16}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                    />

                                    <Input
                                        value={currentWarehouse?.name || ""}
                                        placeholder="Your assigned warehouse"
                                        className="pl-9"
                                        readOnly
                                    />
                                </div>

                                <p className="text-xs text-muted-foreground">
                                    Automatically assigned from your account.
                                </p>
                            </div>

                            {/* REFERENCE TYPE */}

                            <div className="space-y-2">
                                <FieldLabel required>
                                    Reference Type
                                </FieldLabel>

                                <select
                                    value={data.reference_type}
                                    onChange={(e) =>
                                        handleReferenceTypeChange(e.target.value)
                                    }
                                    className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                >
                                    <option value="material_request">
                                        Material Request
                                    </option>

                                    <option value="department_request">
                                        Department Request
                                    </option>

                                    <option value="transfer">
                                        Warehouse Transfer
                                    </option>

                                    <option value="other">
                                        Other
                                    </option>
                                </select>

                                <FieldError>
                                    {errors.reference_type}
                                </FieldError>
                            </div>

                            {/* ================================== */}
                            {/* MATERIAL REQUEST */}
                            {/* ================================== */}

                            {data.reference_type === "material_request" && (
                                <div className="space-y-2">
                                    <FieldLabel required>
                                        Material Request Number
                                    </FieldLabel>

                                    <SearchableSelect
                                        items={materialRequestOptions}
                                        value={data.material_request_id}
                                        onChange={handleMaterialRequestChange}
                                        placeholder="Search material request..."
                                        searchPlaceholder="Type request number..."
                                        emptyMessage="No material request found."
                                    />

                                    <FieldError>
                                        {errors.material_request_id}
                                    </FieldError>
                                </div>
                            )}

                            {/* ================================== */}
                            {/* DEPARTMENT REQUEST */}
                            {/* ================================== */}

                            {data.reference_type === "department_request" && (
                                <div className="space-y-2">
                                    <FieldLabel required>
                                        Department Request Number
                                    </FieldLabel>

                                    <SearchableSelect
                                        items={departmentRequestOptions}
                                        value={data.department_request_id}
                                        onChange={handleDepartmentRequestChange}
                                        placeholder="Search department request..."
                                        searchPlaceholder="Type request number..."
                                        emptyMessage="No department request found."
                                    />

                                    <FieldError>
                                        {errors.department_request_id}
                                    </FieldError>
                                </div>
                            )}

                            {/* ================================== */}
                            {/* WAREHOUSE TRANSFER */}
                            {/* ================================== */}

                            {data.reference_type === "transfer" && (
                                <div className="space-y-2">
                                    <FieldLabel required>
                                        Transfer Number
                                    </FieldLabel>

                                    <SearchableSelect
                                        items={transferOptions}
                                        value={data.transfer_id}
                                        onChange={handleTransferChange}
                                        placeholder="Search transfer number..."
                                        searchPlaceholder="Type transfer number..."
                                        emptyMessage="No transfer found."
                                    />

                                    <FieldError>
                                        {errors.transfer_id}
                                    </FieldError>
                                </div>
                            )}

                            {/* ================================== */}
                            {/* OTHER */}
                            {/* ================================== */}

                            {data.reference_type === "other" && (
                                <div className="space-y-2">
                                    <FieldLabel required>
                                        Reference Number
                                    </FieldLabel>

                                    <Input
                                        value={data.reference_number}
                                        onChange={(e) =>
                                            setData(
                                                "reference_number",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter reference number..."
                                    />

                                    <FieldError>
                                        {errors.reference_number}
                                    </FieldError>
                                </div>
                            )}

                            {/* DEPARTMENT */}

                            {data.reference_type !== "transfer" && (
                                <div className="space-y-2">
                                    <FieldLabel required>
                                        Department / Destination
                                    </FieldLabel>

                                    <SearchableSelect
                                        items={departmentOptions}
                                        value={data.department_id}
                                        onChange={(value) =>
                                            setData("department_id", value)
                                        }
                                        placeholder="Search department..."
                                        searchPlaceholder="Type department name..."
                                        emptyMessage="Department not found."
                                    />

                                    <FieldError>
                                        {errors.department_id}
                                    </FieldError>
                                </div>
                            )}
                        </div>

                        {/* REFERENCE INFORMATION */}

                        <div className="border-t border-border bg-muted/20 px-5 py-4">
                            <div className="flex items-start gap-3">
                                <FileText
                                    size={18}
                                    className="mt-0.5 text-emerald-600"
                                />

                                <div>
                                    <p className="text-sm font-medium">
                                        {data.reference_type === "material_request"
                                            ? "Material Request Issue"
                                            : data.reference_type === "department_request"
                                                ? "Department Request Issue"
                                                : data.reference_type === "transfer"
                                                    ? "Warehouse Transfer Issue"
                                                    : "Other Goods Issue"}
                                    </p>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {data.reference_type === "material_request"
                                            ? "Issue goods based on an approved material request."
                                            : data.reference_type === "department_request"
                                                ? "Issue goods requested by a department."
                                                : data.reference_type === "transfer"
                                                    ? "Issue goods to another warehouse. The destination is determined by the selected transfer."
                                                    : "Issue goods using another reference document."}
                                    </p>
                                </div>
                            </div>

                            {data.reference_type === "transfer" &&
                                selectedTransfer?.destination_warehouse && (
                                    <div className="mt-4 rounded-lg border border-border bg-background p-3">
                                        <p className="text-xs text-muted-foreground">
                                            Destination Warehouse
                                        </p>

                                        <p className="mt-1 text-sm font-semibold">
                                            {selectedTransfer.destination_warehouse.name}
                                        </p>
                                    </div>
                                )}

                            {data.reference_type !== "transfer" &&
                                selectedDepartment && (
                                    <div className="mt-4 rounded-lg border border-border bg-background p-3">
                                        <p className="text-xs text-muted-foreground">
                                            Department
                                        </p>

                                        <p className="mt-1 text-sm font-semibold">
                                            {selectedDepartment.nama ||
                                                selectedDepartment.name}
                                        </p>
                                    </div>
                                )}
                        </div>
                    </section>

                    {/* ================================== */}
                    {/* PERSONNEL INFORMATION */}
                    {/* ================================== */}

                    <section className="overflow-visible rounded-xl border border-border bg-card">
                        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/40">
                                <UserRound size={20} />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Personnel Information
                                </h2>

                                <p className="text-xs text-muted-foreground">
                                    People involved in this goods issue.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-5 sm:grid-cols-3">
                            <div className="space-y-2">
                                <FieldLabel>Requested By</FieldLabel>

                                <Input
                                    value={data.requested_by}
                                    onChange={(e) =>
                                        setData("requested_by", e.target.value)
                                    }
                                    placeholder="Requester name"
                                />

                                <FieldError>
                                    {errors.requested_by}
                                </FieldError>
                            </div>

                            <div className="space-y-2">
                                <FieldLabel>Issued By</FieldLabel>

                                <Input
                                    value={data.issued_by}
                                    onChange={(e) =>
                                        setData("issued_by", e.target.value)
                                    }
                                    placeholder="Warehouse staff"
                                />

                                <FieldError>
                                    {errors.issued_by}
                                </FieldError>
                            </div>

                            <div className="space-y-2">
                                <FieldLabel>Received By</FieldLabel>

                                <Input
                                    value={data.received_by}
                                    onChange={(e) =>
                                        setData("received_by", e.target.value)
                                    }
                                    placeholder="Receiver name"
                                />

                                <FieldError>
                                    {errors.received_by}
                                </FieldError>
                            </div>
                        </div>
                    </section>

                    {/* ================================== */}
                    {/* ISSUED ITEMS */}
                    {/* ================================== */}

                    <section className="overflow-visible rounded-xl border border-border bg-card">
                        <div className="flex flex-col justify-between gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600 dark:bg-orange-950/40">
                                    <Package size={20} />
                                </div>

                                <div>
                                    <h2 className="font-semibold">
                                        Issued Items
                                    </h2>

                                    <p className="text-xs text-muted-foreground">
                                        Select items and specify issued quantities.
                                    </p>
                                </div>
                            </div>

                            <Button
                                type="button"
                                onClick={addItem}
                                variant="outline"
                                size="sm"
                                className="gap-2"
                            >
                                <Plus size={15} />
                                Add Item
                            </Button>
                        </div>

                        {hasInsufficientStock && (
                            <div className="flex items-start gap-3 border-b border-red-200 bg-red-50 px-5 py-3 text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
                                <AlertTriangle
                                    size={18}
                                    className="mt-0.5 shrink-0"
                                />

                                <p className="text-sm">
                                    One or more issue quantities exceed the available stock. Please review the item quantities.
                                </p>
                            </div>
                        )}

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-sm">
                                <thead className="bg-muted/40">
                                    <tr className="text-left text-xs text-muted-foreground">
                                        <th className="px-5 py-3 font-medium">No.</th>
                                        <th className="px-5 py-3 font-medium">Item</th>
                                        <th className="px-5 py-3 font-medium">Part Number</th>
                                        <th className="px-5 py-3 font-medium">Available Stock</th>
                                        <th className="px-5 py-3 font-medium">Issue Quantity</th>
                                        <th className="px-5 py-3 font-medium">Notes</th>
                                        <th className="px-5 py-3 text-center font-medium">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {data.items.map((item, index) => {
                                        const selectedItem = getSelectedItem(
                                            item.item_id
                                        );

                                        const availableStock =
                                            getAvailableStock(item.item_id);

                                        const otherRows =
                                            getTotalIssuedForItem(
                                                item.item_id,
                                                index
                                            );

                                        const requestedQuantity = Number(
                                            item.quantity || 0
                                        );

                                        const insufficient =
                                            item.item_id &&
                                            otherRows + requestedQuantity >
                                                availableStock;

                                        return (
                                            <tr key={index}>
                                                <td className="px-5 py-4 text-muted-foreground">
                                                    {String(index + 1).padStart(2, "0")}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="w-56">
                                                        <SearchableSelect
                                                            items={itemOptions}
                                                            value={item.item_id}
                                                            onChange={(value) =>
                                                                updateItem(
                                                                    index,
                                                                    "item_id",
                                                                    value
                                                                )
                                                            }
                                                            placeholder="Search item..."
                                                            searchPlaceholder="Search item or part number..."
                                                            emptyMessage="Item not found."
                                                        />
                                                    </div>

                                                    <FieldError>
                                                        {errors[`items.${index}.item_id`]}
                                                    </FieldError>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <p className="font-medium">
                                                        {selectedItem?.part_number || "-"}
                                                    </p>

                                                    <p className="text-xs text-muted-foreground">
                                                        {selectedItem?.unit || ""}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="font-semibold tabular-nums">
                                                        {selectedItem
                                                            ? availableStock.toLocaleString("id-ID")
                                                            : "-"}
                                                    </div>

                                                    <p className="text-xs text-muted-foreground">
                                                        {selectedItem?.unit || ""}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <Input
                                                        type="number"
                                                        min="0.01"
                                                        step="0.01"
                                                        value={item.quantity}
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "quantity",
                                                                e.target.value
                                                            )
                                                        }
                                                        className={`w-28 ${
                                                            insufficient
                                                                ? "border-red-500 focus-visible:ring-red-500"
                                                                : ""
                                                        }`}
                                                    />

                                                    {insufficient && (
                                                        <p className="mt-1 text-xs text-red-500">
                                                            Exceeds available stock
                                                        </p>
                                                    )}

                                                    <FieldError>
                                                        {errors[`items.${index}.quantity`]}
                                                    </FieldError>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <Input
                                                        value={item.notes}
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "notes",
                                                                e.target.value
                                                            )
                                                        }
                                                        placeholder="Optional"
                                                        className="w-36"
                                                    />
                                                </td>

                                                <td className="px-5 py-4 text-center">
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        disabled={data.items.length === 1}
                                                        onClick={() =>
                                                            removeItem(index)
                                                        }
                                                        className="text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/30"
                                                    >
                                                        <Trash2 size={16} />
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="flex flex-col justify-between gap-3 border-t border-border bg-muted/20 px-5 py-4 sm:flex-row sm:items-center">
                            <p className="text-xs text-muted-foreground">
                                {data.items.length} item line(s) added
                            </p>

                            <div className="flex items-center gap-3">
                                <span className="text-sm text-muted-foreground">
                                    Total Issue Quantity
                                </span>

                                <span className="text-lg font-bold tabular-nums">
                                    {totalQuantity.toLocaleString("id-ID")}
                                </span>
                            </div>
                        </div>
                    </section>

                    {/* ================================== */}
                    {/* ADDITIONAL INFORMATION */}
                    {/* ================================== */}

                    <section className="overflow-hidden rounded-xl border border-border bg-card">
                        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                                <ClipboardList size={20} />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Additional Information
                                </h2>

                                <p className="text-xs text-muted-foreground">
                                    Add notes for this goods issue.
                                </p>
                            </div>
                        </div>

                        <div className="p-5">
                            <FieldLabel>General Notes</FieldLabel>

                            <textarea
                                value={data.notes}
                                onChange={(e) =>
                                    setData("notes", e.target.value)
                                }
                                rows={3}
                                placeholder="Write additional information..."
                                className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                            />

                            <FieldError>
                                {errors.notes}
                            </FieldError>
                        </div>
                    </section>

                    {/* ================================== */}
                    {/* ACTIONS */}
                    {/* ================================== */}

                    <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => window.history.back()}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={processing || hasInsufficientStock}
                            className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                        >
                            <Save size={16} />

                            {processing
                                ? "Saving..."
                                : "Save Goods Issue"}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

GoodsIssue.layout = (page) => (
    <WarehouseLayout header="Goods Issue">
        {page}
    </WarehouseLayout>
);
