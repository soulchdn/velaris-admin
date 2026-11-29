import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { FormularioCliente } from "@/app/clientes/nuevo/formulario";

// La página /clientes/[id]/editar: el formulario lleno con los datos del cliente.

export default function PaginaEditarCliente({ params }: PageProps<"/clientes/[id]/editar">) {
    return (
        <main className="flex flex-1 flex-col items-center p-6">
            <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
                <Suspense fallback={<p>Cargando cliente...</p>}>
                    <EditarCliente params={params} />
                </Suspense>
            </div>
        </main>
    )
}

async function EditarCliente({ params }: { params: Promise<{ id: string }> }) {
    await connection();
    const { id } = await params;

    const supabase = await createClient();
    const { data: cliente } = await supabase
        .from("clientes")
        .select("*")
        .eq("id", id)
        .maybeSingle();

    // Si no hay un cliente con ese número, avisar dentro de la misma tarjeta.
    if (!cliente) {
        return (
            <>
                <Link href="/clientes" className="text-sm font-medium underline">
                    ← Volver a clientes
                </Link>
                <p className="mt-6">No encontramos este cliente.</p>
            </>
        );
    }

    return (
        <>
            <Link href={`/clientes/${cliente.id}`} className="text-sm font-medium underline">
                ← Volver a {cliente.nombre}
            </Link>
            <h1 className="mt-4 text-2xl font-semibold">Editar Cliente</h1>
            <FormularioCliente cliente={cliente} />
        </>
    );
}