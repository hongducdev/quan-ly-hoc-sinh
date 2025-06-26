"use client";

import { AppSidebar } from "@/components/app-sidebar";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Package,
    Search,
    Filter,
    Calendar,
    User,
    Check,
    X,
    Truck,
} from "lucide-react";
import { useState } from "react";

interface BookDelivery {
    id: string;
    studentCode: string;
    studentName: string;
    class: string;
    teacher: string;
    bookQuantity: number;
    deliveryStatus: "delivered" | "pending";
    deliveryDate?: string;
    deliveredBy?: string;
    notes?: string;
}

export default function BookDeliveryPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [deliveries, setDeliveries] = useState<BookDelivery[]>([
        {
            id: "1",
            studentCode: "HS001",
            studentName: "Nguyễn Văn An",
            class: "12A1",
            teacher: "Cô Hoa",
            bookQuantity: 2,
            deliveryStatus: "delivered",
            deliveryDate: "2024-01-25",
            deliveredBy: "Admin",
            notes: "Giao đủ sách",
        },
        {
            id: "2",
            studentCode: "HS002",
            studentName: "Trần Thị Bình",
            class: "12A1",
            teacher: "Cô Hoa",
            bookQuantity: 1,
            deliveryStatus: "pending",
        },
        {
            id: "3",
            studentCode: "HS003",
            studentName: "Lê Văn Cường",
            class: "12B2",
            teacher: "Thầy Nam",
            bookQuantity: 1,
            deliveryStatus: "pending",
        },
        {
            id: "4",
            studentCode: "HS004",
            studentName: "Phạm Thị Dung",
            class: "12B2",
            teacher: "Thầy Nam",
            bookQuantity: 2,
            deliveryStatus: "delivered",
            deliveryDate: "2024-01-24",
            deliveredBy: "Admin",
        },
        {
            id: "5",
            studentCode: "HS005",
            studentName: "Hoàng Văn Minh",
            class: "11A3",
            teacher: "Cô Lan",
            bookQuantity: 1,
            deliveryStatus: "pending",
        },
    ]);

    const [selectedDeliveries, setSelectedDeliveries] = useState<string[]>([]);

    const filteredDeliveries = deliveries.filter(
        (delivery) =>
            delivery.studentName
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            delivery.studentCode
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            delivery.class.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleSelectDelivery = (
        deliveryId: string,
        checked: boolean | string
    ) => {
        setSelectedDeliveries((prev) =>
            !!checked
                ? [...prev, deliveryId]
                : prev.filter((id) => id !== deliveryId)
        );
    };

    const handleSelectAll = (checked: boolean | string) => {
        setSelectedDeliveries(
            !!checked ? filteredDeliveries.map((d) => d.id) : []
        );
    };

    const markAsDelivered = (deliveryIds: string[]) => {
        const currentDate = new Date().toISOString().split("T")[0];
        setDeliveries((prev) =>
            prev.map((delivery) =>
                deliveryIds.includes(delivery.id)
                    ? {
                          ...delivery,
                          deliveryStatus: "delivered" as const,
                          deliveryDate: currentDate,
                          deliveredBy: "Admin",
                      }
                    : delivery
            )
        );
        setSelectedDeliveries([]);
    };

    const markAsPending = (deliveryIds: string[]) => {
        setDeliveries((prev) =>
            prev.map((delivery) =>
                deliveryIds.includes(delivery.id)
                    ? {
                          ...delivery,
                          deliveryStatus: "pending" as const,
                          deliveryDate: undefined,
                          deliveredBy: undefined,
                      }
                    : delivery
            )
        );
        setSelectedDeliveries([]);
    };

    const pendingDeliveries = deliveries.filter(
        (d) => d.deliveryStatus === "pending"
    );
    const completedDeliveries = deliveries.filter(
        (d) => d.deliveryStatus === "delivered"
    );

    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem>
                                <BreadcrumbPage>Giao sách</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </header>

                <div className="flex flex-1 flex-col gap-4 p-4">
                    {/* Thống kê tổng quan */}
                    <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-2xl font-bold text-green-600">
                                    {completedDeliveries.length}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Đã giao sách
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-2xl font-bold text-orange-600">
                                    {pendingDeliveries.length}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Chưa giao sách
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-2xl font-bold">
                                    {deliveries.reduce(
                                        (sum, d) => sum + d.bookQuantity,
                                        0
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Tổng số sách
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Truck className="h-5 w-5" />
                                Quản lý giao sách
                            </CardTitle>
                            <CardDescription>
                                Đánh dấu học sinh đã nhận sách và theo dõi trạng
                                thái giao hàng
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {/* Thanh công cụ */}
                            <div className="flex items-center justify-between gap-4 mb-6">
                                <div className="flex items-center gap-2 flex-1">
                                    <div className="relative flex-1 max-w-sm">
                                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Tìm kiếm theo tên, mã HS, lớp..."
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                            className="pl-8"
                                        />
                                    </div>
                                    <Button variant="outline" size="sm">
                                        <Filter className="h-4 w-4 mr-2" />
                                        Lọc
                                    </Button>
                                </div>

                                {selectedDeliveries.length > 0 && (
                                    <div className="flex gap-2">
                                        <Button
                                            size="sm"
                                            onClick={() =>
                                                markAsDelivered(
                                                    selectedDeliveries
                                                )
                                            }
                                        >
                                            <Check className="h-4 w-4 mr-2" />
                                            Đánh dấu đã giao (
                                            {selectedDeliveries.length})
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                markAsPending(
                                                    selectedDeliveries
                                                )
                                            }
                                        >
                                            <X className="h-4 w-4 mr-2" />
                                            Đánh dấu chưa giao
                                        </Button>
                                    </div>
                                )}
                            </div>

                            {/* Bảng danh sách giao sách */}
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-12">
                                                <Checkbox
                                                    checked={
                                                        selectedDeliveries.length ===
                                                            filteredDeliveries.length &&
                                                        filteredDeliveries.length >
                                                            0
                                                    }
                                                    onCheckedChange={
                                                        handleSelectAll
                                                    }
                                                />
                                            </TableHead>
                                            <TableHead>Mã HS</TableHead>
                                            <TableHead>Tên học sinh</TableHead>
                                            <TableHead>Lớp</TableHead>
                                            <TableHead>Giáo viên</TableHead>
                                            <TableHead>Số lượng sách</TableHead>
                                            <TableHead>Trạng thái</TableHead>
                                            <TableHead>Ngày giao</TableHead>
                                            <TableHead>Người giao</TableHead>
                                            <TableHead className="text-right">
                                                Thao tác
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredDeliveries.map((delivery) => (
                                            <TableRow key={delivery.id}>
                                                <TableCell>
                                                    <Checkbox
                                                        checked={selectedDeliveries.includes(
                                                            delivery.id
                                                        )}
                                                        onCheckedChange={(
                                                            checked
                                                        ) =>
                                                            handleSelectDelivery(
                                                                delivery.id,
                                                                checked
                                                            )
                                                        }
                                                    />
                                                </TableCell>
                                                <TableCell className="font-medium">
                                                    {delivery.studentCode}
                                                </TableCell>
                                                <TableCell>
                                                    {delivery.studentName}
                                                </TableCell>
                                                <TableCell>
                                                    {delivery.class}
                                                </TableCell>
                                                <TableCell>
                                                    {delivery.teacher}
                                                </TableCell>
                                                <TableCell className="text-center">
                                                    {delivery.bookQuantity}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            delivery.deliveryStatus ===
                                                            "delivered"
                                                                ? "default"
                                                                : "secondary"
                                                        }
                                                        className={
                                                            delivery.deliveryStatus ===
                                                            "delivered"
                                                                ? "bg-green-100 text-green-800"
                                                                : "bg-orange-100 text-orange-800"
                                                        }
                                                    >
                                                        {delivery.deliveryStatus ===
                                                        "delivered"
                                                            ? "Đã giao"
                                                            : "Chưa giao"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {delivery.deliveryDate ||
                                                        "-"}
                                                </TableCell>
                                                <TableCell>
                                                    {delivery.deliveredBy ||
                                                        "-"}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button
                                                            size="sm"
                                                            variant={
                                                                delivery.deliveryStatus ===
                                                                "delivered"
                                                                    ? "destructive"
                                                                    : "default"
                                                            }
                                                            onClick={() =>
                                                                delivery.deliveryStatus ===
                                                                "delivered"
                                                                    ? markAsPending(
                                                                          [
                                                                              delivery.id,
                                                                          ]
                                                                      )
                                                                    : markAsDelivered(
                                                                          [
                                                                              delivery.id,
                                                                          ]
                                                                      )
                                                            }
                                                        >
                                                            {delivery.deliveryStatus ===
                                                            "delivered" ? (
                                                                <>
                                                                    <X className="h-4 w-4 mr-1" />
                                                                    Hủy giao
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Check className="h-4 w-4 mr-1" />
                                                                    Đã giao
                                                                </>
                                                            )}
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
