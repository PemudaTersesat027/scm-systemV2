
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Head, useForm } from "@inertiajs/react";

import WarehouseLayout from "@/Layouts/WarehouseLayout";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
    ArrowLeft,
    CalendarDays,
    Check,
    ChevronDown,
    ClipboardList,
    PackageCheck,
    Plus,
    Save,
    Search,
    Trash2,
    Truck,
    X,
    Warehouse,
    FileText,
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
    allowCustom = false,
    customLabel = "Use this value",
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
        } else if (allowCustom) {
            setQuery(String(value));
        }
    }, [selected?.value, selected?.label, value, allowCustom]);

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

    const handleCustom = () => {
        const customValue = query.trim();

        if (!customValue) return;

        onChange(customValue);
        setOpen(false);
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
                        const text = e.target.value;

                        setQuery(text);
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

                            {allowCustom && query.trim() && (
                                <button
                                    type="button"
                                    onClick={handleCustom}
                                    className="mt-1 flex w-full items-center gap-2 rounded-md border-t border-border px-3 py-3 text-left text-sm font-medium text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                                >
                                    <Plus size={15} />
                                    {customLabel}: "{query.trim()}"
                                </button>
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
// GOODS RECEIPT PAGE
// ======================================================

export default function GoodsReceipt({
    suppliers = [],
    items = [],
    purchaseOrders = [],
    transfers = [],
    deliveryNotes = [],
}) {
    const { data, setData, post, processing, errors } = useForm({
        receipt_number: "",
        receipt_date: new Date().toISOString().slice(0, 10),

        reference_type: "purchase_order",

        purchase_order_id: "",
        transfer_id: "",

        reference_number: "",
        supplier_id: "",
        source_warehouse_id: "",
        delivery_note_number: "",

        received_by: "",
        notes: "",

        items: [
            {
                item_id: "",
                quantity: 1,
                condition: "good",
                notes: "",
            },
        ],
    });

    // ==================================================
    // OPTIONS
    // ==================================================

    const supplierOptions = useMemo(
        () =>
            suppliers.map((supplier) => ({
                value: supplier.id,
                label: supplier.name,
                keywords: supplier.code || "",
            })),
        [suppliers]
    );

    const purchaseOrderOptions = useMemo(
        () =>
            purchaseOrders
                .map((po) => {
                    const number =
                        po.po_number ||
                        po.reference_number ||
                        po.number;

                    return {
                        value: po.id,
                        label: number || "",
                        keywords: po.supplier?.name || "",
                        description: po.supplier?.name
                            ? `Supplier: ${po.supplier.name}`
                            : "",
                        supplier_id: po.supplier_id || "",
                    };
                })
                .filter((po) => po.label),
        [purchaseOrders]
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
                    keywords: transfer.source_warehouse?.name || "",
                    description: transfer.source_warehouse?.name
                        ? `From: ${transfer.source_warehouse.name}`
                        : "",
                    source_warehouse_id:
                        transfer.source_warehouse_id ||
                        transfer.source_warehouse?.id ||
                        "",
                }))
                .filter((transfer) => transfer.label),
        [transfers]
    );

    const deliveryNoteOptions = useMemo(
        () =>
            deliveryNotes
                .map((note) => {
                    const number =
                        typeof note === "string"
                            ? note
                            : note.delivery_note_number ||
                              note.note_number ||
                              note.number;

                    return {
                        value: number || "",
                        label: number || "",
                        keywords: note.supplier?.name || "",
                    };
                })
                .filter((note) => note.value),
        [deliveryNotes]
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

    const sourceWarehouse = useMemo(() => {
        if (!data.source_warehouse_id) return null;

        const transfer = transfers.find(
            (item) =>
                String(item.id) === String(data.transfer_id)
        );

        if (transfer?.source_warehouse) {
            return transfer.source_warehouse;
        }

        return null;
    }, [transfers, data.transfer_id, data.source_warehouse_id]);

    // ==================================================
    // REFERENCE TYPE HANDLER
    // ==================================================

    const handleReferenceTypeChange = (type) => {
        setData("reference_type", type);

        // Clear all reference-specific fields
        setData("purchase_order_id", "");
        setData("transfer_id", "");
        setData("reference_number", "");
        setData("supplier_id", "");
        setData("source_warehouse_id", "");
        setData("delivery_note_number", "");
    };

    // ==================================================
    // PURCHASE ORDER HANDLER
    // ==================================================

    const handlePurchaseOrderChange = (value) => {
        const selectedPO = purchaseOrders.find(
            (po) => String(po.id) === String(value)
        );

        setData("purchase_order_id", selectedPO?.id || "");
        setData(
            "reference_number",
            selectedPO
                ? selectedPO.po_number ||
                  selectedPO.reference_number ||
                  selectedPO.number ||
                  ""
                : value
        );

        if (selectedPO?.supplier_id) {
            setData("supplier_id", String(selectedPO.supplier_id));
        }
    };

    // ==================================================
    // TRANSFER HANDLER
    // ==================================================

    const handleTransferChange = (value) => {
        const selectedTransfer = transfers.find(
            (transfer) => String(transfer.id) === String(value)
        );

        if (!selectedTransfer) {
            setData("transfer_id", "");
            setData("reference_number", value);
            setData("source_warehouse_id", "");
            return;
        }

        setData("transfer_id", selectedTransfer.id);

        setData(
            "reference_number",
            selectedTransfer.transfer_number ||
                selectedTransfer.reference_number ||
                selectedTransfer.number ||
                ""
        );

        setData(
            "source_warehouse_id",
            selectedTransfer.source_warehouse_id ||
                selectedTransfer.source_warehouse?.id ||
                ""
        );
    };

    // ==================================================
    // ITEM HANDLERS
    // ==================================================

    const totalQuantity = useMemo(
        () =>
            data.items.reduce(
                (total, item) => total + Number(item.quantity || 0),
                0
            ),
        [data.items]
    );

    const addItem = () => {
        setData("items", [
            ...data.items,
            {
                item_id: "",
                quantity: 1,
                condition: "good",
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

        post(route("warehouse.goods-receipts.store"));
    };

    // ==================================================
    // RENDER
    // ==================================================

    return (
        <>
            <Head title="Goods Receipt" />

            <div className="space-y-6">

                {/* PAGE HEADING */}

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-muted-foreground">
                            <span>Warehouse</span>
                            <span>/</span>
                            <span className="text-foreground">
                                Goods Receipt
                            </span>
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Goods Receipt
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Record and manage incoming goods into your warehouse.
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
                    {/* RECEIPT INFORMATION */}
                    {/* ================================== */}

                    <section className="overflow-visible rounded-xl border border-border bg-card">
                        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40">
                                <ClipboardList size={20} />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Receipt Information
                                </h2>

                                <p className="text-xs text-muted-foreground">
                                    General information about this receipt.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">

                            {/* RECEIPT NUMBER */}

                            <div className="space-y-2">
                                <FieldLabel>Receipt Number</FieldLabel>

                                <Input
                                    value={data.receipt_number}
                                    onChange={(e) =>
                                        setData("receipt_number", e.target.value)
                                    }
                                    placeholder="GRN-2026-0001"
                                    readOnly
                                />

                                <FieldError>
                                    {errors.receipt_number}
                                </FieldError>
                            </div>

                            {/* RECEIPT DATE */}

                            <div className="space-y-2">
                                <FieldLabel>Receipt Date</FieldLabel>

                                <div className="relative">
                                    <CalendarDays
                                        size={16}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                    />

                                    <Input
                                        type="date"
                                        value={data.receipt_date}
                                        onChange={(e) =>
                                            setData("receipt_date", e.target.value)
                                        }
                                        className="pl-9"
                                        readOnly
                                    />
                                </div>

                                <FieldError>
                                    {errors.receipt_date}
                                </FieldError>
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
                                    <option value="purchase_order">
                                        Purchase Order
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
                            {/* PURCHASE ORDER FIELDS */}
                            {/* ================================== */}

                            {data.reference_type === "purchase_order" && (
                                <>
                                    <div className="space-y-2">
                                        <FieldLabel required>
                                            Purchase Order Number
                                        </FieldLabel>

                                        <SearchableSelect
                                            items={purchaseOrderOptions}
                                            value={
                                                data.purchase_order_id ||
                                                data.reference_number
                                            }
                                            onChange={handlePurchaseOrderChange}
                                            placeholder="Search or enter PO number..."
                                            searchPlaceholder="Search PO number..."
                                            emptyMessage="PO not found."
                                            allowCustom
                                            customLabel="Use new PO number"
                                        />

                                        <p className="text-xs text-muted-foreground">
                                            Select an existing PO or enter a new PO number manually.
                                        </p>

                                        <FieldError>
                                            {errors.reference_number}
                                        </FieldError>
                                    </div>

                                    <div className="space-y-2">
                                        <FieldLabel required>
                                            Supplier
                                        </FieldLabel>

                                        <SearchableSelect
                                            items={supplierOptions}
                                            value={data.supplier_id}
                                            onChange={(value) =>
                                                setData("supplier_id", value)
                                            }
                                            placeholder="Search supplier..."
                                            searchPlaceholder="Type supplier name..."
                                            emptyMessage="Supplier not found."
                                        />

                                        <FieldError>
                                            {errors.supplier_id}
                                        </FieldError>
                                    </div>
                                </>
                            )}

                            {/* ================================== */}
                            {/* WAREHOUSE TRANSFER FIELDS */}
                            {/* ================================== */}

                            {data.reference_type === "transfer" && (
                                <>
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
                                            emptyMessage="No available transfer found."
                                        />

                                        <p className="text-xs text-muted-foreground">
                                            Select an approved transfer to receive.
                                        </p>

                                        <FieldError>
                                            {errors.transfer_id}
                                        </FieldError>
                                    </div>

                                    <div className="space-y-2">
                                        <FieldLabel>
                                            Source Warehouse
                                        </FieldLabel>

                                        <div className="relative">
                                            <Warehouse
                                                size={16}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                                            />

                                            <Input
                                                className="pl-9"
                                                value={
                                                    sourceWarehouse?.name ||
                                                    (data.source_warehouse_id
                                                        ? "Source warehouse selected"
                                                        : "")
                                                }
                                                placeholder="Automatically filled from transfer"
                                                readOnly
                                            />
                                        </div>

                                        <FieldError>
                                            {errors.source_warehouse_id}
                                        </FieldError>
                                    </div>
                                </>
                            )}

                            {/* ================================== */}
                            {/* OTHER REFERENCE */}
                            {/* ================================== */}

                            {data.reference_type === "other" && (
                                <>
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

                                    <div className="space-y-2">
                                        <FieldLabel>
                                            Supplier (Optional)
                                        </FieldLabel>

                                        <SearchableSelect
                                            items={supplierOptions}
                                            value={data.supplier_id}
                                            onChange={(value) =>
                                                setData("supplier_id", value)
                                            }
                                            placeholder="Search supplier..."
                                            searchPlaceholder="Type supplier name..."
                                            emptyMessage="Supplier not found."
                                        />

                                        <FieldError>
                                            {errors.supplier_id}
                                        </FieldError>
                                    </div>
                                </>
                            )}

                            {/* ================================== */}
                            {/* DELIVERY NOTE */}
                            {/* ================================== */}

                            <div className="space-y-2">
                                <FieldLabel>
                                    Delivery Note Number
                                </FieldLabel>

                                <SearchableSelect
                                    items={deliveryNoteOptions}
                                    value={data.delivery_note_number}
                                    onChange={(value) =>
                                        setData("delivery_note_number", value)
                                    }
                                    placeholder="Search or enter delivery note..."
                                    searchPlaceholder="Search delivery note..."
                                    emptyMessage="Delivery note not found."
                                    allowCustom
                                    customLabel="Use new delivery note"
                                />

                                <p className="text-xs text-muted-foreground">
                                    Optional. Select an existing number or enter it manually.
                                </p>

                                <FieldError>
                                    {errors.delivery_note_number}
                                </FieldError>
                            </div>

                        </div>

                        {/* REFERENCE INFORMATION */}

                        <div className="border-t border-border bg-muted/20 px-5 py-4">
                            <div className="flex items-start gap-3">
                                <div className="mt-0.5 text-emerald-600">
                                    <FileText size={18} />
                                </div>

                                <div>
                                    <p className="text-sm font-medium">
                                        {data.reference_type === "purchase_order"
                                            ? "Purchase Order Receipt"
                                            : data.reference_type === "transfer"
                                                ? "Warehouse Transfer Receipt"
                                                : "Other Goods Receipt"}
                                    </p>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        {data.reference_type === "purchase_order"
                                            ? "Goods received from a supplier based on a purchase order."
                                            : data.reference_type === "transfer"
                                                ? "Goods received from another warehouse. The destination warehouse is determined automatically from your account."
                                                : "Goods received using another reference document."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ================================== */}
                    {/* RECEIVED ITEMS */}
                    {/* ================================== */}

                    <section className="overflow-visible rounded-xl border border-border bg-card">
                        <div className="flex flex-col justify-between gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/40">
                                    <PackageCheck size={20} />
                                </div>

                                <div>
                                    <h2 className="font-semibold">
                                        Received Items
                                    </h2>

                                    <p className="text-xs text-muted-foreground">
                                        Add the items and quantities received.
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

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-212.5 text-sm">
                                <thead className="bg-muted/40">
                                    <tr className="text-left text-xs text-muted-foreground">
                                        <th className="px-5 py-3 font-medium">No.</th>
                                        <th className="px-5 py-3 font-medium">Item</th>
                                        <th className="px-5 py-3 font-medium">Part Number</th>
                                        <th className="px-5 py-3 font-medium">Quantity Received</th>
                                        <th className="px-5 py-3 font-medium">Condition</th>
                                        <th className="px-5 py-3 font-medium">Notes</th>
                                        <th className="px-5 py-3 text-center font-medium">Action</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-border">
                                    {data.items.map((item, index) => {
                                        const selectedItem = items.find(
                                            (product) =>
                                                String(product.id) ===
                                                String(item.item_id)
                                        );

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
                                                    <div className="text-sm font-medium">
                                                        {selectedItem?.part_number || "-"}
                                                    </div>

                                                    <div className="text-xs text-muted-foreground">
                                                        {selectedItem?.unit || ""}
                                                    </div>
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
                                                        className="w-28"
                                                    />

                                                    <FieldError>
                                                        {errors[`items.${index}.quantity`]}
                                                    </FieldError>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <select
                                                        value={item.condition}
                                                        onChange={(e) =>
                                                            updateItem(
                                                                index,
                                                                "condition",
                                                                e.target.value
                                                            )
                                                        }
                                                        className="h-10 w-32 rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-emerald-500"
                                                    >
                                                        <option value="good">Good</option>
                                                        <option value="damaged">Damaged</option>
                                                        <option value="partial">Partial</option>
                                                    </select>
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
                                                        onClick={() => removeItem(index)}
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
                                    Total Quantity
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

                    <section className="rounded-xl border border-border bg-card">
                        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-950/40">
                                <Truck size={20} />
                            </div>

                            <div>
                                <h2 className="font-semibold">
                                    Additional Information
                                </h2>

                                <p className="text-xs text-muted-foreground">
                                    Receiving personnel and additional notes.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 p-5 sm:grid-cols-2">
                            <div className="space-y-2">
                                <FieldLabel>Received By</FieldLabel>

                                <Input
                                    value={data.received_by}
                                    onChange={(e) =>
                                        setData("received_by", e.target.value)
                                    }
                                    placeholder="Enter receiver name..."
                                />

                                <FieldError>
                                    {errors.received_by}
                                </FieldError>
                            </div>

                            <div className="space-y-2 sm:col-span-2">
                                <FieldLabel>Notes</FieldLabel>

                                <textarea
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData("notes", e.target.value)
                                    }
                                    rows={3}
                                    placeholder="Additional notes..."
                                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                                />

                                <FieldError>
                                    {errors.notes}
                                </FieldError>
                            </div>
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
                            disabled={processing}
                            className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                        >
                            <Save size={16} />

                            {processing
                                ? "Saving..."
                                : "Save Goods Receipt"}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}

GoodsReceipt.layout = (page) => (
    <WarehouseLayout header="Goods Receipt">
        {page}
    </WarehouseLayout>
);
