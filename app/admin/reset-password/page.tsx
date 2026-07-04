import type { Metadata } from "next";
import { ResetPasswordPanel } from "@/components/reset-password-panel";

export const metadata: Metadata = {
  title: "Crear nueva contraseña | Bulbos C. Donaire",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return <ResetPasswordPanel />;
}
