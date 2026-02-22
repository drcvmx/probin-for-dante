import { useEffect, useState } from "react";
const mockDelay = () => new Promise(r => setTimeout(r, 200));
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type ClosingDoc = {
  id: string;
  closing_id: string;
  kind: string;
  storage_bucket: string;
  storage_path: string;
  original_filename: string | null;
  mime_type: string | null;
  created_at: string;
};

export default function ClosingDocuments({ closingId }: { closingId: string }) {
  const { toast } = useToast();
  const [docs, setDocs] = useState<ClosingDoc[]>([
    { id: "doc-1", closing_id: closingId, kind: "contrato", storage_bucket: "closing-docs", storage_path: "demo/contrato.pdf", original_filename: "Contrato_Version_Final.pdf", mime_type: "application/pdf", created_at: new Date().toISOString() }
  ]);
  const [kind, setKind] = useState("documento");
  const [files, setFiles] = useState<File[]>([]);
  const [isBusy, setIsBusy] = useState(false);

  const fetchDocs = async () => {
    await mockDelay();
  };

  useEffect(() => {
    fetchDocs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closingId]);

  const upload = async () => {
    if (files.length === 0) return;
    setIsBusy(true);
    try {
      await mockDelay();
      const newDocs: ClosingDoc[] = files.map(file => ({
        id: `doc-${Date.now()}-${file.name}`,
        closing_id: closingId,
        kind,
        storage_bucket: "closing-docs",
        storage_path: "demo/" + file.name,
        original_filename: file.name,
        mime_type: file.type || null,
        created_at: new Date().toISOString()
      }));
      setDocs([...newDocs, ...docs]);

      toast({ title: "Documentos subidos" });
      setFiles([]);
      await fetchDocs();
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo subir." });
    } finally {
      setIsBusy(false);
    }
  };

  const remove = async (d: ClosingDoc) => {
    setIsBusy(true);
    try {
      await mockDelay();
      setDocs((prev) => prev.filter((x) => x.id !== d.id));
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo eliminar." });
    } finally {
      setIsBusy(false);
    }
  };

  const openSigned = async (d: ClosingDoc) => {
    toast({ title: "Abriendo documento (Demo)", description: "Simulando apertura de documento." });
  };

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <Input value={kind} onChange={(e) => setKind(e.target.value)} placeholder="Tipo (ej. anticipo, contrato)" disabled={isBusy} />
        <Input type="file" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? []))} disabled={isBusy} />
        <Button onClick={upload} disabled={isBusy || files.length === 0}>
          Subir
        </Button>
      </div>

      <div className="space-y-2">
        {docs.length === 0 ? <p className="text-sm text-muted-foreground">Sin documentos aún.</p> : null}
        {docs.map((d) => (
          <div key={d.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border bg-card p-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{d.kind}</Badge>
                <p className="text-sm text-foreground truncate">{d.original_filename ?? d.storage_path}</p>
              </div>
              <p className="text-xs text-muted-foreground">{new Date(d.created_at).toLocaleString("es-MX")}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => openSigned(d)} disabled={isBusy}>
                Abrir
              </Button>
              <Button variant="outline" onClick={() => remove(d)} disabled={isBusy}>
                Eliminar
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
