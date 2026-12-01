-- urmate. : schéma Supabase (région Europe, Frankfurt).
-- À coller une fois dans Supabase > SQL Editor > New query > Run.

-- 1. Données de l'app : une ligne par document, rangée par collection.
--    Reprend tel quel le stockage de la bêta céro⁺ (collections journal, suivi, jours, overrides…).
create table if not exists public.um_docs (
  user_id    uuid        not null references auth.users(id) on delete cascade,
  coll       text        not null,
  id         text        not null,
  data       jsonb       not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, coll, id)
);
create index if not exists um_docs_user_updated on public.um_docs (user_id, updated_at desc);

alter table public.um_docs enable row level security;
drop policy if exists "docs: chacun ses données" on public.um_docs;
create policy "docs: chacun ses données" on public.um_docs
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Fusion d'un document (équivalent de doc.update() dans la bêta), atomique côté base.
create or replace function public.um_docs_merge(p_coll text, p_id text, p_patch jsonb)
returns void language sql security invoker as $$
  insert into public.um_docs (user_id, coll, id, data, updated_at)
  values (auth.uid(), p_coll, p_id, p_patch, now())
  on conflict (user_id, coll, id)
  do update set data = public.um_docs.data || excluded.data, updated_at = now();
$$;

-- 2. Accès aux montres et capteurs (COROS, Strava, Ultrahuman, Stryd, Technogym…).
--    Jetons OAuth : lisibles uniquement par le serveur (clé service), jamais par le navigateur.
create table if not exists public.um_connections (
  user_id        uuid        not null references auth.users(id) on delete cascade,
  server         text        not null,
  url            text        not null,
  client_info    jsonb,
  tokens         jsonb,
  code_verifier  text,
  oauth_state    text,
  discovery      jsonb,
  connected_at   timestamptz,
  updated_at     timestamptz not null default now(),
  primary key (user_id, server)
);
create index if not exists um_connections_state on public.um_connections (oauth_state);
alter table public.um_connections enable row level security;
-- Aucune policy : seul le serveur (service role) lit et écrit cette table.

-- 3. Liens « urmate. dans Claude » : un jeton secret par utilisateur (stocké haché).
create table if not exists public.um_claude_links (
  token_hash text        primary key,
  user_id    uuid        not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  last_used  timestamptz
);
create index if not exists um_claude_links_user on public.um_claude_links (user_id);
alter table public.um_claude_links enable row level security;

-- 4. Journal technique (appels IA, connecteurs), invisible pour l'utilisateur, sans données de santé.
create table if not exists public.um_logs (
  id         bigserial   primary key,
  user_id    uuid        references auth.users(id) on delete cascade,
  kind       text        not null,
  ms         integer,
  ok         boolean,
  detail     jsonb,
  created_at timestamptz not null default now()
);
alter table public.um_logs enable row level security;

-- 5. Fichiers (photos de posture, captures, PDF) : bucket privé « assets », un dossier par utilisateur.
insert into storage.buckets (id, name, public)
values ('urmate-assets', 'urmate-assets', false)
on conflict (id) do nothing;
