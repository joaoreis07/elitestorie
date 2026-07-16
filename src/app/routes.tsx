import { createBrowserRouter, Navigate } from "react-router";
import { ProtectedRoute } from "@/app/components/admin/ProtectedRoute";
import { AdminLayout } from "@/app/components/admin/AdminLayout";
import { StoreLayout } from "@/app/components/storefront/StoreLayout";
import { HomePage } from "@/app/pages/HomePage";
import { ProductDetailPage } from "@/app/pages/ProductDetailPage";
import { ProductsPage } from "@/app/pages/ProductsPage";
import { CategoriesAdminPage } from "@/app/pages/admin/CategoriesAdminPage";
import { DashboardPage } from "@/app/pages/admin/DashboardPage";
import { LoginPage } from "@/app/pages/admin/LoginPage";
import { ProductFormPage } from "@/app/pages/admin/ProductFormPage";
import { ProductsAdminPage } from "@/app/pages/admin/ProductsAdminPage";
import { SettingsPage } from "@/app/pages/admin/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: StoreLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "produtos", Component: ProductsPage },
      { path: "produto/:id", Component: ProductDetailPage },
    ],
  },
  { path: "/admin/login", Component: LoginPage },
  {
    path: "/admin",
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, Component: DashboardPage },
      { path: "produtos", Component: ProductsAdminPage },
      { path: "produtos/novo", Component: ProductFormPage },
      { path: "produtos/:id", Component: ProductFormPage },
      { path: "categorias", Component: CategoriesAdminPage },
      { path: "configuracoes", Component: SettingsPage },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
