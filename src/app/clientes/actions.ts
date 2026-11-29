"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Lee un campo del formulario y lo limpia:
// quita los espacios de los bordes, y si quedó vacío devuelve null.
function texto(formData: FormData, campo: string) {
    const valor = String(formData.get(campo) ?? "").trim();
    return valor === "" ? null : valor;
}

// Lee todo el formulario de un cliente y revisa que esté bien.
// Devuelve un error para mostrar, o los datos listos para guardar.
// La usan tanto crearCliente como editarCliente.
function leerFormulario(formData: FormData) {
    const nombre = texto(formData, "nombre");
    if (!nombre) {
        return { error: "El nombre es obligatorio.", datos:null };
    }

    // La comisión: si quedó vacía, 25. Tiene que ser un número entero entre 0 y 100.
    const comisionTexto = texto(formData, "comision");
    const comision = comisionTexto === null ? 25 : Number(comisionTexto);
    if (!Number.isInteger(comision) || comision < 0 || comision > 100) {
        return { error: "La comisión tiene que ser un número entero entre 0 y 100.", datos: null };
    }

    return {
        error: null,
        datos: {
            nombre,
            telefono: texto(formData, "telefono"),
            cuenta_tipo: texto(formData, "cuenta_tipo"),
            cuenta_numero: texto(formData, "cuenta_numero"),
            banco: texto(formData, "banco"),
            titular: texto(formData, "titular"),
            comision,
            notas: texto(formData, "notas"),
        },
    };
}

// Crear un cliente con lo que se escribió en el formulario.
export async function crearCliente(
    estadoAnterior: string | null,
    formData: FormData,
) {
    const resultado = leerFormulario(formData);
    if (resultado.error !== null) {
        return resultado.error;
    }

    // Guardar en Supabase.
    const supabase = await createClient();
    const { error } = await supabase.from("clientes").insert(resultado.datos);

    if (error) {
        return "No se pudo guardar el cliente. Prueba de nuevo.";
    }

    // Todo bien: volver a la lista, que ya muestra al cliente nuevo.
    redirect("/clientes");
}

// Guardar los cambios de un cliente que ya existe.
export async function editarCliente(
    estadoAnterior: string | null,
    formData: FormData,
) {
    // El número del cliente viaja escondido en el formulario.
    const id = texto(formData, "id");
    if (!id) {
        return "No se sabe qué cliente editar.";
    }

    const resultado = leerFormulario(formData);
    if (resultado.error !== null) {
        return resultado.error;
    }

    // Cambiar en Supabase solo la fila de este cliente.
    const supabase = await createClient();
    const { error } = await supabase
        .from("clientes")
        .update(resultado.datos)
        .eq("id", id);

    if (error) {
        return "No se pudieron guardar los cambios. Prueba de nuevo.";
    }

    // Todo bien: volver a la página del cliente, que ya muestra los cambios.
    redirect(`/clientes/${id}`);
}