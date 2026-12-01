import { connection } from "next/server";
import { Suspense } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

// La página /libros: la lista de todas las copias que los clientes dejaron para vender.

export default function PaginaLibros() {
    return (
        <main className="flex flex-1 flex-col items-center p-6">
            <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
                <Link href="/" className="text-sm font-medium underline">
                    ← Volver al inicio
                </Link>
                <h1 className="mt-4 text-2xl font-semibold">
                    Libros
                </h1>
                {/* La lista se carga aparte: mientras llega, se muestra el mensaje de espera. */}
                <Suspense fallback={<p className="mt-6">Cargando libros...</p>}>
                    <ListaLibros />
                </Suspense>
            </div>
        </main>
    );
}

// La forma de cada libro que llega de Supabase: un solo título y un solo cliente.
type LibroEnLista = {
    id: number;
    precio: number;
    estado: string;
    titulos: { titulo: string; autor: string | null } | null;
    clientes: { nombre: string } | null;
};

// Pide los libros a Supabase, junto con su título y su cliente, y los muestra.
async function ListaLibros() {
    // Esperar una visita real: esta lista siempre se arma en el momento. 
    await connection();
    const supabase = await createClient();
    const { data: libros, error } = await supabase
        .from("libros")
        .select("id, precio, estado, titulos (titulo, autor), clientes (nombre)")
        .order("creado_en", { ascending: false })
        .overrideTypes<LibroEnLista[], { merge: false }>();

    if (error) {
        return <p className="mt-6">No se pudieron cargar los libros.</p>
    }

    if (libros.length === 0) {
        return <p className="mt-6">Todavía no hay libros.</p>
    }

    return (
        <ul className="mt-6 flex flex-col gap-3">
            {libros.map((libro) => (
                <li
                    key={libro.id}
                    className="rounded-2xl border-2 border-rosa px-4 py-3"
                >
                    <p className="font-semibold">{libro.titulos?.titulo}</p>
                    <p className="text-sm">{libro.titulos?.autor ?? "Autor desconocido"}</p>
                    <p className="text-sm">
                        {libro.clientes?.nombre} · Gs. {libro.precio.toLocaleString("es-PY")} · {libro.estado}
                    </p>
                </li>
            ))}
        </ul>
    );
}