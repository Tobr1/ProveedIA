create extension if not exists pgcrypto;

do $$ begin
  create type supplier_status as enum ('active', 'observed', 'suspended');
exception when duplicate_object then null; end $$;

do $$ begin
  create type user_role as enum ('admin', 'buyer', 'supervisor');
exception when duplicate_object then null; end $$;

do $$ begin
  create type request_status as enum ('draft', 'triage', 'recommended', 'approved', 'contracted');
exception when duplicate_object then null; end $$;

do $$ begin
  create type request_priority as enum ('low', 'medium', 'high', 'urgent');
exception when duplicate_object then null; end $$;

create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists user_profiles (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid unique references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text not null,
  role user_role not null default 'buyer',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists suppliers (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  business_name text not null,
  tax_id text not null unique,
  contact_name text,
  email text,
  phone text,
  city text,
  province text,
  status supplier_status not null default 'active',
  category_id uuid not null references categories(id),
  score int not null default 0 check (score between 0 and 100),
  rating numeric(2,1) not null default 0 check (rating between 0 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists purchase_requests (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  category_name text not null,
  budget numeric(12,2),
  priority request_priority not null default 'medium',
  status request_status not null default 'draft',
  due_date date,
  requester_id uuid references user_profiles(id) on delete set null,
  criteria jsonb,
  required_documents jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists supplier_recommendations (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references purchase_requests(id) on delete cascade,
  supplier_id uuid not null references suppliers(id) on delete cascade,
  rank int not null check (rank > 0),
  score int not null check (score between 0 and 100),
  price_estimate numeric(12,2),
  rationale text not null,
  criteria jsonb,
  created_at timestamptz not null default now(),
  unique (request_id, supplier_id)
);

create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references suppliers(id) on delete cascade,
  name text not null,
  status text not null default 'pending',
  expires_at date,
  file_url text,
  created_at timestamptz not null default now()
);

create table if not exists ratings (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references suppliers(id) on delete cascade,
  price int not null check (price between 1 and 5),
  compliance int not null check (compliance between 1 and 5),
  quality int not null check (quality between 1 and 5),
  delivery_time int not null check (delivery_time between 1 and 5),
  service int not null check (service between 1 and 5),
  documentation int not null check (documentation between 1 and 5),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists contracts (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references suppliers(id) on delete cascade,
  title text not null,
  amount numeric(12,2),
  contracted_at date not null,
  created_at timestamptz not null default now()
);

create table if not exists antecedents (
  id uuid primary key default gen_random_uuid(),
  supplier_id uuid not null references suppliers(id) on delete cascade,
  title text not null,
  description text not null,
  severity text not null default 'info',
  created_at timestamptz not null default now()
);

create index if not exists suppliers_category_id_idx on suppliers(category_id);
create index if not exists suppliers_status_idx on suppliers(status);
create index if not exists purchase_requests_status_idx on purchase_requests(status);
create index if not exists purchase_requests_due_date_idx on purchase_requests(due_date);
create index if not exists supplier_recommendations_request_id_idx on supplier_recommendations(request_id);

alter table categories enable row level security;
alter table user_profiles enable row level security;
alter table suppliers enable row level security;
alter table purchase_requests enable row level security;
alter table supplier_recommendations enable row level security;
alter table documents enable row level security;
alter table ratings enable row level security;
alter table contracts enable row level security;
alter table antecedents enable row level security;

drop policy if exists "public read categories" on categories;
drop policy if exists "public read suppliers" on suppliers;
drop policy if exists "public read purchase requests" on purchase_requests;
drop policy if exists "public read recommendations" on supplier_recommendations;
drop policy if exists "public read documents" on documents;
drop policy if exists "public read ratings" on ratings;
drop policy if exists "public read contracts" on contracts;
drop policy if exists "public read antecedents" on antecedents;
create policy "public read categories" on categories for select to anon, authenticated using (true);
create policy "public read suppliers" on suppliers for select to anon, authenticated using (true);
create policy "public read purchase requests" on purchase_requests for select to anon, authenticated using (true);
create policy "public read recommendations" on supplier_recommendations for select to anon, authenticated using (true);
create policy "public read documents" on documents for select to anon, authenticated using (true);
create policy "public read ratings" on ratings for select to anon, authenticated using (true);
create policy "public read contracts" on contracts for select to anon, authenticated using (true);
create policy "public read antecedents" on antecedents for select to anon, authenticated using (true);

drop policy if exists "authenticated write categories" on categories;
drop policy if exists "authenticated write suppliers" on suppliers;
drop policy if exists "authenticated write purchase requests" on purchase_requests;
drop policy if exists "authenticated write recommendations" on supplier_recommendations;
drop policy if exists "authenticated write documents" on documents;
drop policy if exists "authenticated write ratings" on ratings;
drop policy if exists "authenticated write contracts" on contracts;
drop policy if exists "authenticated write antecedents" on antecedents;

create policy "authenticated write categories" on categories for all to authenticated using (true) with check (true);
create policy "authenticated write suppliers" on suppliers for all to authenticated using (true) with check (true);
create policy "authenticated write purchase requests" on purchase_requests for all to authenticated using (true) with check (true);
create policy "authenticated write recommendations" on supplier_recommendations for all to authenticated using (true) with check (true);
create policy "authenticated write documents" on documents for all to authenticated using (true) with check (true);
create policy "authenticated write ratings" on ratings for all to authenticated using (true) with check (true);
create policy "authenticated write contracts" on contracts for all to authenticated using (true) with check (true);
create policy "authenticated write antecedents" on antecedents for all to authenticated using (true) with check (true);
