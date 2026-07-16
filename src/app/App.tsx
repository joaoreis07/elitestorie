import { RouterProvider } from "react-router";
import { Toaster } from "@/app/components/ui/sonner";
import { AuthProvider } from "@/app/context/AuthContext";
import { CartProvider } from "@/app/context/CartContext";
import { StoreProvider } from "@/app/context/StoreContext";
import { router } from "./routes";

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <CartProvider>
          <RouterProvider router={router} />
          <Toaster />
        </CartProvider>
      </StoreProvider>
    </AuthProvider>
  );
}
