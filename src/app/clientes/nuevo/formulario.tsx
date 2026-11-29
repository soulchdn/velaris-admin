"use client";

// El formulario de un cliente. Sirve para agregar uno nuevo
// y también para editar uno que ya existe.
// Corre en el navegador, porque muestra los errores y cambia el botón mientras se guarda.

import { useActionState } from "react";
import { crearCliente, editarCliente } from "../actions";

const estiloCaja = "rounded-2xl border-2 border-rosa px-4 py-3 outline-none focus:border-rosa-viejo";

type Cliente = {
    id: number,
    nombre: string;
    telefono: string | null;
    cuenta_tipo: string | null;
    cuenta_numero: string | null;
    banco: string | null;
    titular: string | null;
    comision: number;
    notas: string | null;
};



// Si recibe un cliente, el formulario empieza lleno y guarda los cambios.
// Si no recibe nada, empieza vacío y crea un cliente nuevo.

export function FormularioCliente({ cliente }: { cliente?: Cliente }) {
    const accion = cliente ? editarCliente : crearCliente;
    const [mensajeError, enviar, enviando] = useActionState(accion, null);
    const textoBoton = cliente ? "Guardar cambios" : "Guardar cliente";

    return (
        <form action={enviar} className="mt-6 flex flex-col gap-4">
            {/* Al editar, el número del cliente viaja escondido con el resto */}
            {cliente && <input type="hidden" name="id" value={cliente.id} />}

            <label className="flex flex-col gap-1">
                <span className="font-medium">Nombre</span>
                <input
                    type="text"
                    name="nombre"
                    required
                    defaultValue={cliente?.nombre ?? ""}
                    className={estiloCaja} />
            </label>

            <label className="flex flex-col gap-1">
                <span className="font-medium">Teléfono</span>
                <input
                    type="tel"
                    name="telefono"
                    defaultValue={cliente?.telefono ?? ""}
                    className={estiloCaja}
                />
            </label>

            {/* Datos para pagarle al cliente su parte de cada venta */}
            <fieldset className="flex flex-col gap-4 rounded-2xl border-2 border-rosa p-4">
                <legend className="px-2 font-medium">Datos para la transferencia</legend>

                <label className="flex flex-col gap-1">
                    <span className="font-medium">Tipo</span>
                    <select name="cuenta_tipo" defaultValue={cliente?.cuenta_tipo ?? ""} className={estiloCaja}>
                        <option value="">Sin datos</option>
                        <option value="ci">Cédula (CI)</option>
                        <option value="celular">Número de celular</option>
                        <option value="cuenta">Número de cuenta</option>
                    </select>
                </label>

                <label className="flex flex-col gap-1">
                    <span className="font-medium">Número</span>
                    <input
                        type="text"
                        name="cuenta_numero"
                        defaultValue={cliente?.cuenta_numero ?? ""}
                        className={estiloCaja}
                    />
                </label>

                <label className="flex flex-col gap-1">
                    <span className="font-medium">Banco</span>
                    <input
                        type="text"
                        name="banco"
                        defaultValue={cliente?.banco ?? ""}
                        className={estiloCaja}
                    />
                </label>

                <label className="flex flex-col gap-1">
                    <span className="font-medium">Titular</span>
                    <input
                        type="text"
                        name="titular"
                        defaultValue={cliente?.titular ?? ""}
                        className={estiloCaja}
                    />
                </label>
            </fieldset>

            <label className="flex flex-col gap-1">
                <span className="font-medium">Comisión (%)</span>
                <input
                    type="number"
                    name="comision"
                    defaultValue={cliente?.comision ?? 25}
                    min={0}
                    max={100}
                    step={1}
                    className={estiloCaja}
                />
            </label>

            <label className="flex flex-col gap-1">
                <span className="font-medium">Notas</span>
                <textarea
                    name="notas"
                    rows={3}
                    defaultValue={cliente?.notas ?? ""}
                    className={estiloCaja}
                />
            </label>

            {mensajeError && (
                <p role="alert" className="rounded-2xl border-2 border-rosa-viejo bg-rosa-suave px-4 py-3 text-sm">
                    {mensajeError}
                </p>
            )}

            <button
                type="submit"
                disabled={enviando}
                className="rounded-2xl bg-rosa px-4 py-3 font-semibold text-carbon disabled:opacity-60"
            >
                {enviando ? "Guardando..." : textoBoton}
            </button>
        </form>
    );
}