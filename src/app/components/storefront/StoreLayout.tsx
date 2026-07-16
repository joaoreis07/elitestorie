import { Outlet } from "react-router";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function StoreLayout() {
  return (
    <div className="min-h-screen bg-background font-[Manrope] text-foreground">
      <Header />
      <Outlet />
      <Footer />
      <CartDrawer />
      <WhatsAppFloat />
    </div>
  );
}
