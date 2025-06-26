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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import {
    Users,
    Search,
    Plus,
    Edit,
    Trash2,
    Key,
    Shield,
    Mail,
} from "lucide-react";
import { useState } from "react";

interface User {
    id: string;
    email: string;
    name: string;
    role: "admin" | "teacher";
    status: "active" | "inactive";
    createdDate: string;
    lastLogin?: string;
}

export default function UsersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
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
    const [users, setUsers] = useState<User[]>([
        {
            id: "1",
            email: "admin@school.edu.vn",
            name: "Quản trị viên",
            role: "admin",
            status: "active",
            createdDate: "2024-01-01",
            lastLogin: "2024-01-26",
        },
        {
            id: "2",
            email: "hoa.nguyen@school.edu.vn",
            name: "Nguyễn Thị Hoa",
            role: "teacher",
            status: "active",
            createdDate: "2024-01-05",
            lastLogin: "2024-01-25",
        },
        {
            id: "3",
            email: "nam.tran@school.edu.vn",
            name: "Trần Văn Nam",
            role: "teacher",
            status: "active",
            createdDate: "2024-01-10",
            lastLogin: "2024-01-24",
        },
        {
            id: "4",
            email: "lan.le@school.edu.vn",
            name: "Lê Thị Lan",
            role: "teacher",
            status: "inactive",
            createdDate: "2024-01-15",
        },
    ]);

    const [formData, setFormData] = useState({
        email: "",
        name: "",
        role: "teacher" as "admin" | "teacher",
        status: "active" as "active" | "inactive",
    });

    const filteredUsers = users.filter(
        (user) =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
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

    const handleOpenDialog = (user?: User) => {
        if (user) {
            setEditingUser(user);
            setFormData({
                email: user.email,
                name: user.name,
                role: user.role,
                status: user.status,
            });
        } else {
            setEditingUser(null);
            setFormData({
                email: "",
                name: "",
                role: "teacher",
                status: "active",
            });
        }
        setIsDialogOpen(true);
    };

    const handleSaveUser = () => {
        if (!formData.email || !formData.name) {
            showAlert("Thông báo", "Vui lòng điền đầy đủ thông tin");
            return;
        }

        if (editingUser) {
            // Cập nhật user
            setUsers((prev) =>
                prev.map((user) =>
                    user.id === editingUser.id ? { ...user, ...formData } : user
                )
            );
        } else {
            // Tạo user mới
            const newUser: User = {
                id: Date.now().toString(),
                ...formData,
                createdDate: new Date().toISOString().split("T")[0],
            };
            setUsers((prev) => [...prev, newUser]);
        }

        setIsDialogOpen(false);
        setEditingUser(null);
    };

    const handleDeleteUser = (userId: string) => {
        showConfirm(
            "Xóa người dùng",
            "Bạn có chắc chắn muốn xóa người dùng này?",
            () => {
                setUsers((prev) => prev.filter((user) => user.id !== userId));
            }
        );
    };

    const handleResetPassword = (userId: string) => {
        showConfirm(
            "Reset mật khẩu",
            "Bạn có chắc chắn muốn reset mật khẩu cho người dùng này?",
            () => {
                // Logic reset password
                console.log("Reset password for user:", userId);
                showAlert("Thành công", "Đã gửi email reset mật khẩu!");
            }
        );
    };

    const adminUsers = users.filter((u) => u.role === "admin");
    const teacherUsers = users.filter((u) => u.role === "teacher");
    const activeUsers = users.filter((u) => u.status === "active");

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
                                    Quản lý người dùng
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </header>

                <div className="flex flex-1 flex-col gap-4 p-4">
                    {/* Thống kê người dùng */}
                    <div className="grid auto-rows-min gap-4 md:grid-cols-4">
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-2xl font-bold">
                                    {users.length}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Tổng người dùng
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-2xl font-bold text-blue-600">
                                    {adminUsers.length}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Quản trị viên
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-2xl font-bold text-green-600">
                                    {teacherUsers.length}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Giáo viên
                                </p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="pt-6">
                                <div className="text-2xl font-bold text-emerald-600">
                                    {activeUsers.length}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Đang hoạt động
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users className="h-5 w-5" />
                                Danh sách người dùng
                            </CardTitle>
                            <CardDescription>
                                Quản lý tài khoản và phân quyền người dùng hệ
                                thống
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {/* Thanh công cụ */}
                            <div className="flex items-center justify-between gap-4 mb-6">
                                <div className="relative flex-1 max-w-sm">
                                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        placeholder="Tìm kiếm theo tên, email..."
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                        className="pl-8"
                                    />
                                </div>

                                <Dialog
                                    open={isDialogOpen}
                                    onOpenChange={setIsDialogOpen}
                                >
                                    <DialogTrigger asChild>
                                        <Button
                                            onClick={() => handleOpenDialog()}
                                        >
                                            <Plus className="h-4 w-4 mr-2" />
                                            Thêm người dùng
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="sm:max-w-[425px]">
                                        <DialogHeader>
                                            <DialogTitle>
                                                {editingUser
                                                    ? "Sửa người dùng"
                                                    : "Thêm người dùng mới"}
                                            </DialogTitle>
                                            <DialogDescription>
                                                {editingUser
                                                    ? "Cập nhật thông tin người dùng"
                                                    : "Tạo tài khoản mới cho hệ thống"}
                                            </DialogDescription>
                                        </DialogHeader>
                                        <div className="grid gap-4 py-4">
                                            <div className="grid gap-2">
                                                <Label htmlFor="email">
                                                    Email
                                                </Label>
                                                <Input
                                                    id="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={(e) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            email: e.target
                                                                .value,
                                                        }))
                                                    }
                                                    placeholder="email@school.edu.vn"
                                                />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="name">
                                                    Họ tên
                                                </Label>
                                                <Input
                                                    id="name"
                                                    value={formData.name}
                                                    onChange={(e) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            name: e.target
                                                                .value,
                                                        }))
                                                    }
                                                    placeholder="Nhập họ tên"
                                                />
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="role">
                                                    Vai trò
                                                </Label>
                                                <Select
                                                    value={formData.role}
                                                    onValueChange={(
                                                        value:
                                                            | "admin"
                                                            | "teacher"
                                                    ) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            role: value,
                                                        }))
                                                    }
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="admin">
                                                            Quản trị viên
                                                        </SelectItem>
                                                        <SelectItem value="teacher">
                                                            Giáo viên
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="grid gap-2">
                                                <Label htmlFor="status">
                                                    Trạng thái
                                                </Label>
                                                <Select
                                                    value={formData.status}
                                                    onValueChange={(
                                                        value:
                                                            | "active"
                                                            | "inactive"
                                                    ) =>
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            status: value,
                                                        }))
                                                    }
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="active">
                                                            Hoạt động
                                                        </SelectItem>
                                                        <SelectItem value="inactive">
                                                            Không hoạt động
                                                        </SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                        </div>
                                        <DialogFooter>
                                            <Button
                                                variant="outline"
                                                onClick={() =>
                                                    setIsDialogOpen(false)
                                                }
                                            >
                                                Hủy
                                            </Button>
                                            <Button onClick={handleSaveUser}>
                                                {editingUser
                                                    ? "Cập nhật"
                                                    : "Tạo mới"}
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                            </div>

                            {/* Bảng danh sách người dùng */}
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Họ tên</TableHead>
                                            <TableHead>Vai trò</TableHead>
                                            <TableHead>Trạng thái</TableHead>
                                            <TableHead>Ngày tạo</TableHead>
                                            <TableHead>
                                                Đăng nhập cuối
                                            </TableHead>
                                            <TableHead className="text-right">
                                                Thao tác
                                            </TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredUsers.map((user) => (
                                            <TableRow key={user.id}>
                                                <TableCell className="font-medium">
                                                    <div className="flex items-center gap-2">
                                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                                        {user.email}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    {user.name}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            user.role ===
                                                            "admin"
                                                                ? "default"
                                                                : "secondary"
                                                        }
                                                        className={
                                                            user.role ===
                                                            "admin"
                                                                ? "bg-blue-100 text-blue-800"
                                                                : ""
                                                        }
                                                    >
                                                        <Shield className="h-3 w-3 mr-1" />
                                                        {user.role === "admin"
                                                            ? "Quản trị viên"
                                                            : "Giáo viên"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            user.status ===
                                                            "active"
                                                                ? "default"
                                                                : "destructive"
                                                        }
                                                        className={
                                                            user.status ===
                                                            "active"
                                                                ? "bg-green-100 text-green-800"
                                                                : ""
                                                        }
                                                    >
                                                        {user.status ===
                                                        "active"
                                                            ? "Hoạt động"
                                                            : "Không hoạt động"}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    {user.createdDate}
                                                </TableCell>
                                                <TableCell>
                                                    {user.lastLogin || "-"}
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                handleOpenDialog(
                                                                    user
                                                                )
                                                            }
                                                        >
                                                            <Edit className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                handleResetPassword(
                                                                    user.id
                                                                )
                                                            }
                                                        >
                                                            <Key className="h-4 w-4" />
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() =>
                                                                handleDeleteUser(
                                                                    user.id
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
                        </CardContent>
                    </Card>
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
