"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { AlertCircle, ArrowLeft, Check, Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import { siteConfig } from "@/site.config";

export function ResetPasswordPanel() {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    void supabase.auth.getSession().then(({ data }) => setReady(Boolean(data.session)));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" || session) setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (password !== confirmation) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    setLoading(true);
    const { error: updateError } = await getSupabaseBrowserClient()!.auth.updateUser({ password });
    if (updateError) setError("El enlace venció o no es válido. Solicita uno nuevo desde el panel.");
    else setSuccess(true);
    setLoading(false);
  };

  return <main className="flex min-h-screen items-center justify-center bg-cream p-6"><div className="w-full max-w-md rounded-[32px] border border-ink/10 bg-white p-6 shadow-[0_24px_80px_rgba(37,45,28,.12)] sm:p-9"><Image src={siteConfig.logo} alt="" width={68} height={68} className="rounded-full border border-ink/10" />{success ? <div className="mt-7"><Check className="text-olive" size={38} /><h1 className="mt-4 font-display text-4xl font-semibold">Contraseña actualizada</h1><p className="mt-3 text-sm leading-6 text-ink/60">Ya puedes ingresar al panel con tu contraseña nueva.</p><Link href="/admin" className="mt-7 flex min-h-14 items-center justify-center rounded-full bg-wine px-6 text-sm font-bold text-white">Ir al panel</Link></div> : <form onSubmit={submit}><KeyRound className="mt-7 text-wine" size={34} /><h1 className="mt-4 font-display text-4xl font-semibold">Nueva contraseña</h1><p className="mt-3 text-sm leading-6 text-ink/60">Crea una clave de al menos 8 caracteres que puedas guardar con seguridad.</p>{!ready && <p className="mt-5 flex gap-2 rounded-2xl bg-[#fff5df] p-4 text-sm font-semibold text-[#6e4b17]"><AlertCircle className="shrink-0" size={19} />Abre esta página desde el enlace enviado a tu correo.</p>}<div className="mt-7 space-y-5"><label><span className="mb-2 block text-xs font-bold text-ink/65">Contraseña nueva</span><div className="relative"><input required minLength={8} type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} className="admin-input pr-12" autoComplete="new-password" /><button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-ink/50" aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>{showPassword ? <EyeOff size={19} /> : <Eye size={19} />}</button></div></label><label><span className="mb-2 block text-xs font-bold text-ink/65">Repetir contraseña</span><input required minLength={8} type={showPassword ? "text" : "password"} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} className="admin-input" autoComplete="new-password" /></label></div>{error && <p className="mt-4 rounded-2xl bg-wine/10 p-4 text-sm font-semibold text-wine">{error}</p>}<button disabled={!ready || loading} className="mt-7 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-wine px-6 text-sm font-bold text-white disabled:opacity-50">{loading ? <Loader2 className="animate-spin" /> : <KeyRound size={19} />}Guardar contraseña</button><Link href="/admin" className="mt-5 flex items-center justify-center gap-2 text-sm font-bold text-ink/55"><ArrowLeft size={17} />Volver al ingreso</Link></form>}</div></main>;
}
