import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { createClient } from "@/lib/supabase/server";

// La página /clientes/[id]: los datos de un cliente.
// [id] cambia según el cliente: /clientes/1, /clientes/2…

export default function PaginaCliente({ params }: PageProps<"/clientes/[id]">) {
    return (
        <main className="flex flex-1 flex-col items-center p-6">
            <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
                <Link href="/clientes" className="text-sm font-medium underline">
                    ← Volver a clientes
                </Link>


                <Suspense fallback={<p className="mt-6">Cargando cliente...</p>}>
                    <DatosCliente params={params} />
                </Suspense>
            </div>
        </main>
    );
}

// Busca al cliente en Supabase y muestra sus datos.
async function DatosCliente({ params }: { params: Promise<{ id: string }> }) {
    // Esperar una visita real: estos datos siempre se buscan en el momento.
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
        return <p className="mt-6">No encontramos este cliente.</p>;
    }

    const datos = [
        ["Teléfono", cliente.telefono],
        ["Tipo de cuenta", cliente.cuenta_tipo],
        ["Número", cliente.cuenta_numero],
        ["Banco", cliente.banco],
        ["Titular", cliente.titular],
        ["Comisión", `${cliente.comision}%`],
        ["Notas", cliente.notas],
    ];

    return (
        <>
            <div className="mt-4 flex items-center justify-between gap-4">
                <h1 className="text-2xl font-semibold">{cliente.nombre}</h1>
                <Link
                    href={`/clientes/${cliente.id}/editar`}
                    className="rounded-2xl bg-rosa px-4 py-2 font-semibold text-carbon"
                >
                    Editar
                </Link>
            </div>
            <ul className="mt-6 flex flex-col gap-3">
                {datos.map(([titulo, valor]) => (
                    <li key={titulo}>
                        <p className="text-sm font-medium">{titulo}</p>
                        <p>{valor ?? "—"}</p>
                    </li>
                ))}
            </ul>
        </>
    );
}