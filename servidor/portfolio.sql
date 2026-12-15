-- Execute uma vez em um projeto PostgreSQL do Supabase exclusivo do portfólio.
begin;
create table public.portfolio_demos (
  chave text primary key,
  estado jsonb not null check (octet_length(estado::text) <= 280000),
  versao integer not null,
  expira timestamptz not null
);
create index on public.portfolio_demos(expira);
create table public.portfolio_limites (
  chave text primary key,
  quantidade integer not null,
  expira timestamptz not null
);
alter table public.portfolio_demos enable row level security;
alter table public.portfolio_limites enable row level security;
revoke all on public.portfolio_demos,
  public.portfolio_limites from public, anon, authenticated;
grant select, insert, update, delete on public.portfolio_demos,
  public.portfolio_limites to service_role;

create function public.portfolio_limitar(p_chave text, p_segundos integer)
returns integer language sql security invoker set search_path = '' as $$
  insert into public.portfolio_limites as l (chave, quantidade, expira)
    values (p_chave, 1, now() + make_interval(secs => p_segundos))
  on conflict (chave) do update set
    quantidade = case when l.expira <= now() then 1 else l.quantidade + 1 end,
    expira = case when l.expira <= now() then excluded.expira else l.expira end
  returning quantidade;
$$;
revoke execute on function public.portfolio_limitar(text, integer) from public, anon, authenticated;
grant execute on function public.portfolio_limitar(text, integer) to service_role;

create extension if not exists pg_cron;
select cron.schedule('portfolio-limpeza', '*/15 * * * *', $$
  delete from public.portfolio_demos where expira <= now();
  delete from public.portfolio_limites where expira <= now();
$$);
commit;
