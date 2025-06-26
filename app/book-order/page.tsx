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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { BookOpen, Plus, Save, Users, Calculator } from "lucide-react";
import { useState } from "react";

interface Student {
    id: string;
    code: string;
    name: string;
    class: string;
    selected: boolean;
    bookQuantity: number;
}

interface BookOrder {
    id: string;
    class: string;
    teacher: string;
    totalBooks: number;
    students: Student[];
    createdDate: string;
    status: "draft" | "submitted";
}

export default function BookOrderPage() {
    const [selectedClass, setSelectedClass] = useState("");
    const [alertDialog, setAlertDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
    });
    const [students, setStudents] = useState<Student[]>([
        {
            id: "1",
            code: "HS001",
            name: "Nguyễn Văn An",
            class: "12A1",
            selected: false,
            bookQuantity: 1,
        },
        {
            id: "2",
            code: "HS002",
            name: "Trần Thị Bình",
            class: "12A1",
            selected: false,
            bookQuantity: 1,
        },
        {
            id: "3",
            code: "HS003",
            name: "Lê Văn Cường",
            class: "12A1",
            selected: false,
            bookQuantity: 1,
        },
    ]);

    const [bookOrders] = useState<BookOrder[]>([
        {
            id: "1",
            class: "12B2",
            teacher: "Thầy Nam",
            totalBooks: 25,
            students: [],
            createdDate: "2024-01-20",
            status: "submitted",
        },
        {
            id: "2",
            class: "11A3",
            teacher: "Cô Lan",
            totalBooks: 30,
            students: [],
            createdDate: "2024-01-18",
            status: "draft",
        },
    ]);

    const classes = [
        "12A1",
        "12A2",
        "12B1",
        "12B2",
        "11A1",
        "11A2",
        "11A3",
        "11B1",
    ];

    const showAlert = (title: string, message: string) => {
        setAlertDialog({ isOpen: true, title, message });
    };

    const handleSelectAll = (checked: boolean | string) => {
        setStudents((prev) =>
            prev.map((student) => ({ ...student, selected: !!checked }))
        );
    };

    const handleSelectStudent = (
        studentId: string,
        checked: boolean | string
    ) => {
        setStudents((prev) =>
            prev.map((student) =>
                student.id === studentId
                    ? { ...student, selected: !!checked }
                    : student
            )
        );
    };

    const handleQuantityChange = (studentId: string, quantity: number) => {
        setStudents((prev) =>
            prev.map((student) =>
                student.id === studentId
                    ? { ...student, bookQuantity: Math.max(1, quantity) }
                    : student
            )
        );
    };

    const selectedStudents = students.filter((s) => s.selected);
    const totalBooks = selectedStudents.reduce(
        (sum, student) => sum + student.bookQuantity,
        0
    );

    const handleSaveOrder = () => {
        if (selectedStudents.length === 0) {
            showAlert("Thông báo", "Vui lòng chọn ít nhất một học sinh");
            return;
        }

        // Logic lưu đơn đặt sách
        console.log(
            "Saving order for:",
            selectedStudents,
            "Total books:",
            totalBooks
        );
        showAlert("Thành công", "Đã lưu đơn đặt sách thành công!");
    };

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
                                <BreadcrumbPage>Đặt sách</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </header>

                <div className="flex flex-1 flex-col gap-4 p-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        {/* Form đặt sách mới */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BookOpen className="h-5 w-5" />
                                    Tạo đơn đặt sách mới
                                </CardTitle>
                                <CardDescription>
                                    Chọn lớp và danh sách học sinh cần đặt sách
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="class-select">
                                        Chọn lớp
                                    </Label>
                                    <Select
                                        value={selectedClass}
                                        onValueChange={setSelectedClass}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn lớp..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {classes.map((cls) => (
                                                <SelectItem
                                                    key={cls}
                                                    value={cls}
                                                >
                                                    {cls}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {selectedClass && (
                                    <>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <Label>
                                                    Danh sách học sinh
                                                </Label>
                                                <div className="flex items-center space-x-2">
                                                    <Checkbox
                                                        id="select-all"
                                                        checked={students.every(
                                                            (s) => s.selected
                                                        )}
                                                        onCheckedChange={
                                                            handleSelectAll
                                                        }
                                                    />
                                                    <Label
                                                        htmlFor="select-all"
                                                        className="text-sm"
                                                    >
                                                        Chọn tất cả
                                                    </Label>
                                                </div>
                                            </div>

                                            <div className="rounded-md border max-h-64 overflow-y-auto">
                                                <Table>
                                                    <TableHeader>
                                                        <TableRow>
                                                            <TableHead className="w-12"></TableHead>
                                                            <TableHead>
                                                                Mã HS
                                                            </TableHead>
                                                            <TableHead>
                                                                Tên học sinh
                                                            </TableHead>
                                                            <TableHead className="w-24">
                                                                Số lượng
                                                            </TableHead>
                                                        </TableRow>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {students.map(
                                                            (student) => (
                                                                <TableRow
                                                                    key={
                                                                        student.id
                                                                    }
                                                                >
                                                                    <TableCell>
                                                                        <Checkbox
                                                                            checked={
                                                                                student.selected
                                                                            }
                                                                            onCheckedChange={(
                                                                                checked
                                                                            ) =>
                                                                                handleSelectStudent(
                                                                                    student.id,
                                                                                    checked as boolean
                                                                                )
                                                                            }
                                                                        />
                                                                    </TableCell>
                                                                    <TableCell className="font-medium">
                                                                        {
                                                                            student.code
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        {
                                                                            student.name
                                                                        }
                                                                    </TableCell>
                                                                    <TableCell>
                                                                        <Input
                                                                            type="number"
                                                                            min="1"
                                                                            value={
                                                                                student.bookQuantity
                                                                            }
                                                                            onChange={(
                                                                                e
                                                                            ) =>
                                                                                handleQuantityChange(
                                                                                    student.id,
                                                                                    parseInt(
                                                                                        e
                                                                                            .target
                                                                                            .value
                                                                                    ) ||
                                                                                        1
                                                                                )
                                                                            }
                                                                            disabled={
                                                                                !student.selected
                                                                            }
                                                                            className="w-16"
                                                                        />
                                                                    </TableCell>
                                                                </TableRow>
                                                            )
                                                        )}
                                                    </TableBody>
                                                </Table>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between pt-4 border-t">
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2">
                                                    <Users className="h-4 w-4" />
                                                    <span className="text-sm">
                                                        Học sinh đã chọn:{" "}
                                                        {
                                                            selectedStudents.length
                                                        }
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calculator className="h-4 w-4" />
                                                    <span className="text-sm">
                                                        Tổng sách: {totalBooks}
                                                    </span>
                                                </div>
                                            </div>
                                            <Button
                                                onClick={handleSaveOrder}
                                                disabled={
                                                    selectedStudents.length ===
                                                    0
                                                }
                                            >
                                                <Save className="h-4 w-4 mr-2" />
                                                Lưu đơn
                                            </Button>
                                        </div>
                                    </>
                                )}
                            </CardContent>
                        </Card>

                        {/* Danh sách đơn đã tạo */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Danh sách đơn đặt sách</CardTitle>
                                <CardDescription>
                                    Các đơn đặt sách đã tạo gần đây
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {bookOrders.map((order) => (
                                        <div
                                            key={order.id}
                                            className="border rounded-lg p-4"
                                        >
                                            <div className="flex items-center justify-between mb-2">
                                                <div>
                                                    <h4 className="font-medium">
                                                        Lớp {order.class}
                                                    </h4>
                                                    <p className="text-sm text-muted-foreground">
                                                        {order.teacher}
                                                    </p>
                                                </div>
                                                <Badge
                                                    variant={
                                                        order.status ===
                                                        "submitted"
                                                            ? "default"
                                                            : "secondary"
                                                    }
                                                >
                                                    {order.status ===
                                                    "submitted"
                                                        ? "Đã gửi"
                                                        : "Nháp"}
                                                </Badge>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span>
                                                    Tổng sách:{" "}
                                                    {order.totalBooks}
                                                </span>
                                                <span className="text-muted-foreground">
                                                    {order.createdDate}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </SidebarInset>

            {/* Alert Dialog */}
            <AlertDialog
                isOpen={alertDialog.isOpen}
                title={alertDialog.title}
                message={alertDialog.message}
                onClose={() =>
                    setAlertDialog((prev) => ({ ...prev, isOpen: false }))
                }
            />
        </SidebarProvider>
    );
}
