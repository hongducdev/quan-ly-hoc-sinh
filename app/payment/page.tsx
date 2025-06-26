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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Search, Filter, Plus, Edit, Trash2, Check, X } from "lucide-react";
import { useState } from "react";

interface Student {
    id: string;
    code: string;
    name: string;
    class: string;
    teacher: string;
    paymentStatus: "paid" | "unpaid";
    paymentDate?: string;
}

export default function PaymentPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [students, setStudents] = useState<Student[]>([
        {
            id: "1",
            code: "HS001",
            name: "Nguyễn Văn An",
            class: "12A1",
            teacher: "Cô Hoa",
            paymentStatus: "paid",
            paymentDate: "2024-01-15",
        },
        {
            id: "2",
            code: "HS002",
            name: "Trần Thị Bình",
            class: "12A1",
            teacher: "Cô Hoa",
            paymentStatus: "unpaid",
        },
        {
            id: "3",
            code: "HS003",
            name: "Lê Văn Cường",
            class: "12B2",
            teacher: "Thầy Nam",
            paymentStatus: "paid",
            paymentDate: "2024-01-20",
        },
        {
            id: "4",
            code: "HS004",
            name: "Phạm Thị Dung",
            class: "12B2",
            teacher: "Thầy Nam",
            paymentStatus: "unpaid",
        },
        {
            id: "5",
            code: "HS005",
            name: "Hoàng Văn Minh",
            class: "11A3",
            teacher: "Cô Lan",
            paymentStatus: "paid",
            paymentDate: "2024-01-18",
        },
    ]);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingStudent, setEditingStudent] = useState<Student | null>(null);
    const [alertDialog, setAlertDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
    });
    const [confirmDialog, setConfirmDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        onConfirm: () => {},
    });
    const [formData, setFormData] = useState({
        code: "",
        name: "",
        class: "",
        teacher: "",
        paymentStatus: "unpaid" as "paid" | "unpaid",
        paymentDate: "",
    });

    const filteredStudents = students.filter(
        (student) =>
            student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            student.class.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const showAlert = (title: string, message: string) => {
        setAlertDialog({ isOpen: true, title, message });
    };

    const showConfirm = (
        title: string,
        message: string,
        onConfirm: () => void
    ) => {
        setConfirmDialog({ isOpen: true, title, message, onConfirm });
    };

    const handleOpenDialog = (student?: Student) => {
        if (student) {
            setEditingStudent(student);
            setFormData({
                code: student.code,
                name: student.name,
                class: student.class,
                teacher: student.teacher,
                paymentStatus: student.paymentStatus,
                paymentDate: student.paymentDate || "",
            });
        } else {
            setEditingStudent(null);
            setFormData({
                code: "",
                name: "",
                class: "",
                teacher: "",
                paymentStatus: "unpaid",
                paymentDate: "",
            });
        }
        setIsDialogOpen(true);
    };

    const handleSaveStudent = () => {
        if (
            !formData.code ||
            !formData.name ||
            !formData.class ||
            !formData.teacher
        ) {
            showAlert("Thông báo", "Vui lòng điền đầy đủ thông tin");
            return;
        }

        if (editingStudent) {
            // Cập nhật học sinh
            setStudents((prev) =>
                prev.map((student) =>
                    student.id === editingStudent.id
                        ? {
                              ...student,
                              ...formData,
                              paymentDate:
                                  formData.paymentStatus === "paid"
                                      ? formData.paymentDate ||
                                        new Date().toISOString().split("T")[0]
                                      : undefined,
                          }
                        : student
                )
            );
            showAlert("Thành công", "Đã cập nhật thông tin học sinh");
        } else {
            // Thêm học sinh mới
            const newStudent: Student = {
                id: Date.now().toString(),
                ...formData,
                paymentDate:
                    formData.paymentStatus === "paid"
                        ? formData.paymentDate ||
                          new Date().toISOString().split("T")[0]
                        : undefined,
            };
            setStudents((prev) => [...prev, newStudent]);
            showAlert("Thành công", "Đã thêm học sinh mới");
        }

        setIsDialogOpen(false);
        setEditingStudent(null);
    };

    const handleDeleteStudent = (studentId: string) => {
        showConfirm(
            "Xóa học sinh",
            "Bạn có chắc chắn muốn xóa học sinh này?",
            () => {
                setStudents((prev) =>
                    prev.filter((student) => student.id !== studentId)
                );
                showAlert("Thành công", "Đã xóa học sinh");
            }
        );
    };

    const togglePaymentStatus = (studentId: string) => {
        setStudents((prev) =>
            prev.map((student) => {
                if (student.id === studentId) {
                    return {
                        ...student,
                        paymentStatus:
                            student.paymentStatus === "paid"
                                ? "unpaid"
                                : "paid",
                        paymentDate:
                            student.paymentStatus === "paid"
                                ? undefined
                                : new Date().toISOString().split("T")[0],
                    };
                }
                return student;
            })
        );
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
                                <BreadcrumbPage>
                                    Quản lý thanh toán
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </header>

                <div className="flex flex-1 flex-col gap-4 p-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Quản lý thanh toán học phí</CardTitle>
                            <CardDescription>
                                Theo dõi và quản lý việc đóng tiền 200.000đ của
                                học sinh
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {/* Thanh tìm kiếm và lọc */}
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
                                <Button onClick={() => handleOpenDialog()}>
                                    <Plus className="h-4 w-4 mr-2" />
                                    Thêm học sinh
                                </Button>
                            </div>

                            {/* Bảng danh sách học sinh */}
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Mã học sinh</TableHead>
                                            <TableHead>Tên học sinh</TableHead>
                                            <TableHead>Lớp</TableHead>
                                            <TableHead>Giáo viên</TableHead>
                                            <TableHead>Trạng thái</TableHead>
                                            <TableHead>Ngày nộp</TableHead>
                                            <TableHead className="text-right">
                                                Thao tác
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredStudents.map((student) => (
                                            <TableRow key={student.id}>
                                                <TableCell className="font-medium">
                                                    {student.code}
                                                </TableCell>
                                                <TableCell>
                                                    {student.name}
                                                </TableCell>
                                                <TableCell>
                                                    {student.class}
                                                </TableCell>
                                                <TableCell>
                                                    {student.teacher}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            student.paymentStatus ===
                                                            "paid"
                                                                ? "default"
                                                                : "destructive"
                                                        }
                                                        className={
                                                            student.paymentStatus ===
                                                            "paid"
                                                                ? "bg-green-100 text-green-800"
                                                                : ""
                                                        }
                                                    >
                                                        {student.paymentStatus ===
                                                        "paid"
                                                            ? "Đã đóng"
                                                            : "Chưa đóng"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {student.paymentDate || "-"}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button
                                                            size="sm"
                                                            variant={
                                                                student.paymentStatus ===
                                                                "paid"
                                                                    ? "destructive"
                                                                    : "default"
                                                            }
                                                            onClick={() =>
                                                                togglePaymentStatus(
                                                                    student.id
                                                                )
                                                            }
                                                        >
                                                            {student.paymentStatus ===
                                                            "paid" ? (
                                                                <>
                                                                    <X className="h-4 w-4 mr-1" />
                                                                    Hủy
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Check className="h-4 w-4 mr-1" />
                                                                    Đã đóng
                                                                </>
                                                            )}
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                handleOpenDialog(
                                                                    student
                                                                )
                                                            }
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                handleDeleteStudent(
                                                                    student.id
                                                                )
                                                            }
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Thống kê */}
                            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <Card>
                                    <CardContent className="pt-6">
                                        <div className="text-2xl font-bold text-green-600">
                                            {
                                                students.filter(
                                                    (s) =>
                                                        s.paymentStatus ===
                                                        "paid"
                                                ).length
                                            }
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Đã đóng tiền
                                        </p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardContent className="pt-6">
                                        <div className="text-2xl font-bold text-red-600">
                                            {
                                                students.filter(
                                                    (s) =>
                                                        s.paymentStatus ===
                                                        "unpaid"
                                                ).length
                                            }
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Chưa đóng tiền
                                        </p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardContent className="pt-6">
                                        <div className="text-2xl font-bold">
                                            {students.length}
                                        </div>
                                        <p className="text-xs text-muted-foreground">
                                            Tổng số học sinh
                                        </p>
                                    </CardContent>
                                </Card>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </SidebarInset>

            {/* Student Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>
                            {editingStudent
                                ? "Sửa thông tin học sinh"
                                : "Thêm học sinh mới"}
                        </DialogTitle>
                        <DialogDescription>
                            {editingStudent
                                ? "Cập nhật thông tin học sinh"
                                : "Thêm học sinh mới vào hệ thống"}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="code">Mã học sinh</Label>
                            <Input
                                id="code"
                                value={formData.code}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        code: e.target.value,
                                    }))
                                }
                                placeholder="HS001"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="name">Tên học sinh</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        name: e.target.value,
                                    }))
                                }
                                placeholder="Nguyễn Văn A"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="class">Lớp</Label>
                            <Input
                                id="class"
                                value={formData.class}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        class: e.target.value,
                                    }))
                                }
                                placeholder="12A1"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="teacher">Giáo viên</Label>
                            <Input
                                id="teacher"
                                value={formData.teacher}
                                onChange={(e) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        teacher: e.target.value,
                                    }))
                                }
                                placeholder="Cô Hoa"
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="paymentStatus">
                                Trạng thái thanh toán
                            </Label>
                            <Select
                                value={formData.paymentStatus}
                                onValueChange={(value: "paid" | "unpaid") =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        paymentStatus: value,
                                    }))
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="unpaid">
                                        Chưa đóng
                                    </SelectItem>
                                    <SelectItem value="paid">
                                        Đã đóng
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        {formData.paymentStatus === "paid" && (
                            <div className="grid gap-2">
                                <Label htmlFor="paymentDate">
                                    Ngày đóng tiền
                                </Label>
                                <Input
                                    id="paymentDate"
                                    type="date"
                                    value={formData.paymentDate}
                                    onChange={(e) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            paymentDate: e.target.value,
                                        }))
                                    }
                                />
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setIsDialogOpen(false)}
                        >
                            Hủy
                        </Button>
                        <Button onClick={handleSaveStudent}>
                            {editingStudent ? "Cập nhật" : "Thêm mới"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Alert Dialog */}
            <AlertDialog
                isOpen={alertDialog.isOpen}
                title={alertDialog.title}
                message={alertDialog.message}
                onClose={() =>
                    setAlertDialog((prev) => ({ ...prev, isOpen: false }))
                }
            />

            {/* Confirm Dialog */}
            <ConfirmDialog
                isOpen={confirmDialog.isOpen}
                title={confirmDialog.title}
                message={confirmDialog.message}
                onConfirm={confirmDialog.onConfirm}
                onCancel={() =>
                    setConfirmDialog((prev) => ({ ...prev, isOpen: false }))
                }
                variant="destructive"
            />
        </SidebarProvider>
    );
}
