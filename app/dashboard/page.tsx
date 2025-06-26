import { AppSidebar } from "@/components/app-sidebar";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import {
    Users,
    CreditCard,
    BookOpen,
    Package,
    TrendingUp,
    TrendingDown,
} from "lucide-react";

export default function DashboardPage() {
    const stats = {
        totalStudents: 450,
        paidStudents: 380,
        unpaidStudents: 70,
        totalBookOrders: 45,
        deliveredBooks: 38,
        pendingBooks: 7,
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
                                <BreadcrumbPage>Dashboard</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </header>

                <div className="flex flex-1 flex-col gap-4 p-4">
                    <div className="grid auto-rows-min gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {/* Thống kê thanh toán */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Học sinh đã đóng tiền
                                </CardTitle>
                                <CreditCard className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stats.paidStudents}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {(
                                        (stats.paidStudents /
                                            stats.totalStudents) *
                                        100
                                    ).toFixed(1)}
                                    % tổng số học sinh
                                </p>
                                <div className="flex items-center pt-1">
                                    <Badge
                                        variant="secondary"
                                        className="text-xs"
                                    >
                                        <TrendingUp className="h-3 w-3 mr-1" />
                                        Đã đóng
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Học sinh chưa đóng tiền
                                </CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-red-600">
                                    {stats.unpaidStudents}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {(
                                        (stats.unpaidStudents /
                                            stats.totalStudents) *
                                        100
                                    ).toFixed(1)}
                                    % tổng số học sinh
                                </p>
                                <div className="flex items-center pt-1">
                                    <Badge
                                        variant="destructive"
                                        className="text-xs"
                                    >
                                        <TrendingDown className="h-3 w-3 mr-1" />
                                        Chưa đóng
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Tổng số học sinh
                                </CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stats.totalStudents}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Tổng số học sinh đang học
                                </p>
                            </CardContent>
                        </Card>

                        {/* Thống kê đặt sách */}
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Đơn đặt sách
                                </CardTitle>
                                <BookOpen className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {stats.totalBookOrders}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    Tổng số đơn đặt sách theo lớp
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Sách đã giao
                                </CardTitle>
                                <Package className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-green-600">
                                    {stats.deliveredBooks}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {(
                                        (stats.deliveredBooks /
                                            stats.totalBookOrders) *
                                        100
                                    ).toFixed(1)}
                                    % đơn đã giao
                                </p>
                                <div className="flex items-center pt-1">
                                    <Badge
                                        variant="default"
                                        className="text-xs bg-green-100 text-green-800"
                                    >
                                        Đã giao
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                    Sách chưa giao
                                </CardTitle>
                                <Package className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-orange-600">
                                    {stats.pendingBooks}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {(
                                        (stats.pendingBooks /
                                            stats.totalBookOrders) *
                                        100
                                    ).toFixed(1)}
                                    % đơn chưa giao
                                </p>
                                <div className="flex items-center pt-1">
                                    <Badge
                                        variant="secondary"
                                        className="text-xs bg-orange-100 text-orange-800"
                                    >
                                        Chưa giao
                                    </Badge>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Biểu đồ và thông tin chi tiết */}
                    <div className="grid auto-rows-min gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    Thống kê thanh toán theo tháng
                                </CardTitle>
                                <CardDescription>
                                    Tỷ lệ học sinh đóng tiền 200.000đ
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[200px] flex items-center justify-center text-muted-foreground">
                                    Biểu đồ sẽ được hiển thị ở đây
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Hoạt động gần đây</CardTitle>
                                <CardDescription>
                                    Các hoạt động mới nhất trong hệ thống
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <div className="flex-1">
                                            <p className="text-sm">
                                                Học sinh Nguyễn Văn A đã đóng
                                                tiền
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                2 phút trước
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <div className="flex-1">
                                            <p className="text-sm">
                                                Đơn đặt sách lớp 12A1 đã được
                                                tạo
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                15 phút trước
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                        <div className="flex-1">
                                            <p className="text-sm">
                                                Giao sách cho lớp 11B2 hoàn tất
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                1 giờ trước
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
