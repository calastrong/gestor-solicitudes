import { Solicitud } from "@/models/Solicitud";

declare global {
  // Necesario para TypeScript
  var solicitudesStore: Solicitud[] | undefined;
}

if (!globalThis.solicitudesStore || globalThis.solicitudesStore.length === 0) {
  globalThis.solicitudesStore = [
    {
      id: "seed-1",
      userId: "seed-user",
      userEmail: "usuario@demo.com",
      titulo: "Acceso a un nuevo módulo",
      descripcion: "Necesito permisos para usar el módulo de reportes.",
      tipo: "permiso",
      estado: "abierta",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
}

export const solicitudes = globalThis.solicitudesStore;