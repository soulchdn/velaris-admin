-- Tabla de libros: una fila por cada copia física que un cliente deja para vender.
create table public.libros (
    id bigint generated always as identity primary key,
    titulo_id bigint not null references public.titulos (id),
    cliente_id bigint not null references public.clientes (id),
    precio integer not null check (precio > 0),
    estado text not null default 'disponible' check (estado in ('disponible', 'reservado', 'vendido', 'devuelto')
    ),
    publicado boolean not null default false,
    en_catalogo boolean not null default false, 
    fecha_ingreso date,
    notas text,
    creado_en timestamptz not null default now()
);

-- Bloquear la tabla: nadie ve ninguna fila sin una regla que lo permita.
alter table public.libros enable row level security;
-- Dejar que las personas con sesión iniciada usen la tabla.
grant select,
    insert,
    update on public.libros to authenticated;
-- Reglas: cualquier persona del equipo con sesión iniciada puede ver, agregar y editar.
create policy "El equipo puede ver libros" on public.libros for
select to authenticated using (true);

create policy "El equipo puede agregar libros" on public.libros for
insert to authenticated with check (true);

create policy "El equipo puede editar libros" on public.libros for
update to authenticated using (true) with check (true);