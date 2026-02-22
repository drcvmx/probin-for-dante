import { useEffect, useState } from "react";
const mockDelay = () => new Promise(r => setTimeout(r, 200));
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

type ChecklistItem = {
  id: string;
  closing_id: string;
  title: string;
  is_done: boolean;
  done_at: string | null;
  note: string | null;
  sort_order: number;
  created_at: string;
};

export default function ClosingChecklist({ closingId }: { closingId: string }) {
  const { toast } = useToast();
  const [items, setItems] = useState<ChecklistItem[]>([
    { id: "chk-1", closing_id: closingId, title: "INE comprador", is_done: true, done_at: new Date().toISOString(), note: null, sort_order: 1, created_at: new Date().toISOString() },
    { id: "chk-2", closing_id: closingId, title: "Firma de contrato", is_done: false, done_at: null, note: null, sort_order: 2, created_at: new Date().toISOString() },
  ]);
  const [newTitle, setNewTitle] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const fetchItems = async () => {
    await mockDelay();
  };

  useEffect(() => {
    fetchItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [closingId]);

  const addItem = async () => {
    const title = newTitle.trim();
    if (!title) return;
    setIsBusy(true);
    try {
      await mockDelay();
      const nextSort = (items[items.length - 1]?.sort_order ?? 0) + 1;
      const newItem: ChecklistItem = {
        id: `chk-${Date.now()}`,
        closing_id: closingId,
        title,
        sort_order: nextSort,
        is_done: false,
        done_at: null,
        note: null,
        created_at: new Date().toISOString(),
      };
      setItems([...items, newItem]);
      setNewTitle("");
      await fetchItems();
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo agregar el item." });
    } finally {
      setIsBusy(false);
    }
  };

  const toggle = async (it: ChecklistItem, next: boolean) => {
    setIsBusy(true);
    try {
      await mockDelay();
      setItems((prev) => prev.map((x) => (x.id === it.id ? { ...x, is_done: next, done_at: next ? new Date().toISOString() : null } : x)));
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo actualizar." });
    } finally {
      setIsBusy(false);
    }
  };

  const remove = async (id: string) => {
    setIsBusy(true);
    try {
      await mockDelay();
      setItems((prev) => prev.filter((x) => x.id !== id));
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo eliminar." });
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Agregar item (ej. INE comprador, contrato, etc.)"
          disabled={isBusy}
        />
        <Button onClick={addItem} disabled={isBusy || !newTitle.trim()}>
          Agregar
        </Button>
      </div>

      <div className="space-y-2">
        {items.length === 0 ? <p className="text-sm text-muted-foreground">Sin checklist aún.</p> : null}
        {items.map((it) => (
          <div key={it.id} className="flex items-center justify-between gap-3 rounded-lg border bg-card p-3">
            <div className="flex items-center gap-3 min-w-0">
              <Checkbox checked={it.is_done} onCheckedChange={(v) => toggle(it, Boolean(v))} disabled={isBusy} />
              <p className={`text-sm ${it.is_done ? "line-through text-muted-foreground" : "text-foreground"} truncate`}>
                {it.title}
              </p>
            </div>
            <Button variant="outline" onClick={() => remove(it.id)} disabled={isBusy}>
              Quitar
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
