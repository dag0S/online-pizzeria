import type { FC } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import { Footer } from "@/widgets/Footer";
import { Header } from "@/widgets/Header";

export const MainLayout: FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Toaster position="top-center" reverseOrder={false} />
      <ScrollRestoration />
      <Header />
      <main className="flex-1 mb-14">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
