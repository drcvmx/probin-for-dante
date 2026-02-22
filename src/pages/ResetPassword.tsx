import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";


function getHashParam(name: string) {
  const hash = window.location.hash?.startsWith("#")
    ? window.location.hash.slice(1)
    : "";
  const params = new URLSearchParams(hash);
  return params.get(name);
}

const ResetPassword = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const [isReady, setIsReady] = useState(false);
  const [isExchanging, setIsExchanging] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const minLen = 12;

  const canSubmit = useMemo(() => {
    if (!isReady) return false;
    if (saving) return false;
    if (newPassword.length < minLen) return false;
    if (newPassword !== confirmPassword) return false;
    return true;
  }, [isReady, saving, newPassword, confirmPassword]);

  useEffect(() => {
    const run = async () => {
      setIsExchanging(true);
      try {
        // Just simulate checking session
        await new Promise(r => setTimeout(r, 500));
        setIsReady(true);
      } finally {
        setIsExchanging(false);
      }
    };

    run();

    return () => {
    };
  }, [toast]);

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword.length < minLen) {
      toast({
        variant: "destructive",
        title: "Contraseña muy corta",
        description: `Usa al menos ${minLen} caracteres.`,
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Las contraseñas no coinciden",
        description: "Verifica la confirmación.",
      });
      return;
    }

    setSaving(true);
    try {
      await new Promise(r => setTimeout(r, 500));

      toast({
        title: "Contraseña actualizada (Demo)",
        description: "En esta demo no se guarda la contraseña. Redirigiendo al login.",
      });

      navigate("/login");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <section className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-sm">
        <header className="space-y-2 mb-6">
          <h1 className="text-2xl font-bold text-foreground">
            Restablecer contraseña
          </h1>
          <p className="text-sm text-muted-foreground">
            Define una nueva contraseña para tu cuenta.
          </p>
        </header>

        <form onSubmit={onSave} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Nueva contraseña
            </label>
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder={`Mínimo ${minLen} caracteres`}
              autoComplete="new-password"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Confirmar contraseña
            </label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repite la contraseña"
              autoComplete="new-password"
              required
            />
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Button type="submit" disabled={!canSubmit}>
              {saving
                ? "Guardando..."
                : isExchanging
                  ? "Validando enlace..."
                  : "Actualizar contraseña"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/login")}
            >
              Volver al login
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default ResetPassword;
