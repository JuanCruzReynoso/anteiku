"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { formatPrice } from "@/lib/utils";
import { deleteShipmentMethod } from "@/features/admin/lib/shipment-actions";
import { ShipmentForm } from "@/features/admin/ui/shipment-form";
import { Pencil, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { ShipmentMethod } from "./shipping-list";

interface ShipmentActionsProps {
  method: ShipmentMethod;
}

export function ShipmentActions({ method }: ShipmentActionsProps) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <div className="fixed inset-0 z-[70] bg-black/50 flex items-center justify-center p-4">
        <div className="bg-background rounded-lg p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <h2 className="text-lg font-bold mb-4">Editar método de envío</h2>
          <ShipmentForm
            initialData={method}
            onSuccess={() => {
              setIsEditing(false);
              router.refresh();
            }}
          />
          <button
            onClick={() => setIsEditing(false)}
            className="mt-4 text-sm text-muted-foreground hover:text-foreground"
          >
            Cancelar
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
    try {
      await deleteShipmentMethod(method.id);
      toast.success("Método de envío eliminado");
      router.refresh();
    } catch {
      toast.error("Error al eliminar el método de envío");
    }
  };

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        onClick={() => setIsEditing(true)}
        className="p-1.5 rounded hover:bg-muted transition-colors"
        title="Editar"
      >
        <Pencil className="size-4" />
      </button>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <button
              className="p-1.5 rounded hover:bg-destructive/10 text-destructive transition-colors"
              title="Eliminar"
            />
          }
        >
          <Trash2 className="size-4" />
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar método de envío</AlertDialogTitle>
            <AlertDialogDescription>
              ¿Estás seguro de que querés eliminar este método de envío? Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
