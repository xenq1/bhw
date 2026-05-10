-- Supabase schema for Barangay Health Worker Services E-System
-- Run this in Supabase SQL editor to recreate the tables used by the app.

create extension if not exists "pgcrypto";

-- Drop existing tables in dependency order if they exist
-- WARNING: this will delete all data in these tables.
drop table if exists checkup_records cascade;
drop table if exists health_services cascade;
drop table if exists health_records cascade;
drop table if exists programs cascade;
drop table if exists mothers cascade;
drop table if exists children cascade;
drop table if exists households cascade;
drop table if exists username_lookup cascade;

-- Username lookup for login-by-username support
create table username_lookup (
  id text primary key default gen_random_uuid()::text,
  username text not null unique,
  email text not null unique,
  user_id uuid not null,
  created_at timestamptz not null default now()
);

-- Household registry
create table households (
  id text primary key default gen_random_uuid()::text,
  household_id text,
  address text,
  family_head text,
  contact_info text,
  registration_date date,
  members jsonb default '[]'::jsonb,
  barangay text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Child records
create table children (
  id text primary key default gen_random_uuid()::text,
  household_id text,
  family_serial_number text,
  first_name text,
  last_name text,
  middle_initial text,
  date_of_birth date,
  gender text check (gender in ('male','female')),
  mother_first_name text,
  mother_last_name text,
  mother_middle_initial text,
  address text,
  registration_date date,
  se_status text check (se_status in ('NHTS','Non-NHTS')),
  cpab boolean default false,
  tt2_td2_given boolean default false,
  tt3_td3_to_tt5_td5_given boolean default false,
  birth_weight numeric,
  birth_place text,
  attended_by text,
  guardian_name text,
  guardian_phone text,
  length_at_birth numeric,
  weight_at_birth numeric,
  birth_weight_status text check (birth_weight_status in ('L','N','U')),
  breastfeeding_initiated_date date,
  bcg_immunization_date date,
  hepa_bbd_immunization_date date,
  nutritional_age_in_months int,
  nutritional_length numeric,
  nutritional_length_date date,
  nutritional_weight numeric,
  nutritional_weight_date date,
  nutritional_status text check (nutritional_status in ('S','W-MAM','W-SAM','O','N')),
  low_birth_weight_iron1_month date,
  low_birth_weight_iron2_months date,
  low_birth_weight_iron3_months date,
  dpt_hib_hep_b1st_dose date,
  dpt_hib_hep_b2nd_dose date,
  dpt_hib_hep_b3rd_dose date,
  opv1st_dose date,
  opv2nd_dose date,
  opv3rd_dose date,
  pcv1st_dose date,
  pcv2nd_dose date,
  pcv3rd_dose date,
  ipv3rd_dose date,
  ebf1_5_months_status text check (ebf1_5_months_status in ('Y','N')),
  ebf1_5_months_date date,
  ebf2_5_months_status text check (ebf2_5_months_status in ('Y','N')),
  ebf2_5_months_date date,
  ebf3_5_months_status text check (ebf3_5_months_status in ('Y','N')),
  ebf3_5_months_date date,
  ebf4_5_months_status text check (ebf4_5_months_status in ('Y','N')),
  ebf4_5_months_date date,
  nutritional6_11_age_in_months int,
  nutritional6_11_length numeric,
  nutritional6_11_length_date date,
  nutritional6_11_weight numeric,
  nutritional6_11_weight_date date,
  nutritional6_11_status text check (nutritional6_11_status in ('S','W-MAM','W-SAM','O','N')),
  ebf_up_to6_months text check (ebf_up_to6_months in ('Y','N')),
  ebf_up_to6_months_date date,
  complementary_feeding_introduced text check (complementary_feeding_introduced in ('Y','N')),
  complementary_feeding_type text check (complementary_feeding_type in ('1','2')),
  vitamin_a_date date,
  mnp_date date,
  mmr_dose1_date date,
  nutritional12_age_in_months int,
  nutritional12_length numeric,
  nutritional12_length_date date,
  nutritional12_weight numeric,
  nutritional12_weight_date date,
  nutritional12_status text check (nutritional12_status in ('S','W-MAM','W-SAM','O','N')),
  mmr_dose2_date date,
  fic_date date,
  cic_date date,
  nutritional12_23_status text check (nutritional12_23_status in ('S','W-MAM','W-SAM','O','N')),
  mnp180_sachets_date date,
  vitamin_a12_23_1st_dose date,
  vitamin_a12_23_2nd_dose date,
  deworming12_23_1st_dose date,
  deworming12_23_2nd_dose date,
  deworming12_23_complete boolean default false,
  cic24_35_date date,
  nutritional24_35_status text check (nutritional24_35_status in ('S','W-MAM','W-SAM','O','N')),
  mnp24_35_180_sachets_date date,
  vitamin_a24_35_1st_dose date,
  vitamin_a24_35_2nd_dose date,
  deworming24_35_1st_dose date,
  deworming24_35_2nd_dose date,
  deworming24_35_complete boolean default false,
  cic36_47_date date,
  nutritional36_47_status text check (nutritional36_47_status in ('S','W-MAM','W-SAM','O','N')),
  mnp36_47_180_sachets_date date,
  vitamin_a36_47_1st_dose date,
  vitamin_a36_47_2nd_dose date,
  deworming36_47_1st_dose date,
  deworming36_47_2nd_dose date,
  deworming36_47_complete boolean default false,
  cic48_59_date date,
  nutritional48_59_status text check (nutritional48_59_status in ('S','W-MAM','W-SAM','O','N')),
  mnp48_59_180_sachets_date date,
  vitamin_a48_59_1st_dose date,
  vitamin_a48_59_2nd_dose date,
  deworming48_59_1st_dose date,
  deworming48_59_2nd_dose date,
  deworming48_59_complete boolean default false,
  health_records jsonb default '[]'::jsonb,
  immunizations jsonb default '[]'::jsonb,
  nutrition_records jsonb default '[]'::jsonb,
  notes jsonb default '[]'::jsonb,
  user_id uuid,
  barangay text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Mothers
create table mothers (
  id text primary key default gen_random_uuid()::text,
  household_id text,
  first_name text,
  last_name text,
  date_of_birth date,
  address text,
  phone text,
  emergency_contact text,
  lmp date,
  edc date,
  pregnancy_number int,
  risk_factors jsonb default '[]'::jsonb,
  pregnancy_records jsonb default '[]'::jsonb,
  registration_date date,
  notes jsonb default '[]'::jsonb,
  user_id uuid,
  barangay text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Community programs
create table programs (
  id text primary key default gen_random_uuid()::text,
  name text,
  type text check (type in ('immunization','nutrition','health_education','disease_prevention')),
  date date,
  location text,
  participants int,
  description text,
  status text check (status in ('planned','ongoing','completed')),
  user_id uuid,
  barangay text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Children health records
create table health_records (
  id text primary key default gen_random_uuid()::text,
  child_id text,
  date date,
  type text check (type in ('checkup','vaccination','illness','growth')),
  title text,
  description text,
  measurements jsonb,
  notes text,
  provider text,
  user_id uuid,
  barangay text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Health services table
create table health_services (
  id text primary key default gen_random_uuid()::text,
  name text,
  type text,
  date date,
  location text,
  participants int,
  description text,
  status text,
  metadata jsonb,
  user_id uuid,
  barangay text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Checkup records table
create table checkup_records (
  id text primary key default gen_random_uuid()::text,
  child_id text,
  date date,
  type text,
  gestational_week int,
  blood_pressure text,
  weight numeric,
  notes text,
  provider text,
  metadata jsonb,
  user_id uuid,
  barangay text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable RLS for children and allow authenticated users to access data only for their barangay
alter table children enable row level security;

create policy "Children select by barangay"
  on children
  for select
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Children insert by barangay"
  on children
  for insert
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Children update by barangay"
  on children
  for update
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  )
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Children delete by barangay"
  on children
  for delete
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

-- Enable RLS for mothers and allow authenticated users to access data only for their barangay
alter table mothers enable row level security;

create policy "Mothers select by barangay"
  on mothers
  for select
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Mothers insert by barangay"
  on mothers
  for insert
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Mothers update by barangay"
  on mothers
  for update
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  )
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Mothers delete by barangay"
  on mothers
  for delete
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

-- Enable RLS for households and allow authenticated users to access data only for their barangay
alter table households enable row level security;

create policy "Households select by barangay"
  on households
  for select
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Households insert by barangay"
  on households
  for insert
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Households update by barangay"
  on households
  for update
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  )
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Households delete by barangay"
  on households
  for delete
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

-- Enable RLS for programs and allow authenticated users to access data only for their barangay
alter table programs enable row level security;

create policy "Programs select by barangay"
  on programs
  for select
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Programs insert by barangay"
  on programs
  for insert
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Programs update by barangay"
  on programs
  for update
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  )
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Programs delete by barangay"
  on programs
  for delete
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

-- Enable RLS for health_records and allow authenticated users to access data only for their barangay
alter table health_records enable row level security;

create policy "Health records select by barangay"
  on health_records
  for select
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Health records insert by barangay"
  on health_records
  for insert
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Health records update by barangay"
  on health_records
  for update
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  )
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Health records delete by barangay"
  on health_records
  for delete
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

-- Enable RLS for health_services and allow authenticated users to access data only for their barangay
alter table health_services enable row level security;

create policy "Health services select by barangay"
  on health_services
  for select
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Health services insert by barangay"
  on health_services
  for insert
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Health services update by barangay"
  on health_services
  for update
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  )
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Health services delete by barangay"
  on health_services
  for delete
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

-- Enable RLS for checkup_records and allow authenticated users to access data only for their barangay
alter table checkup_records enable row level security;

create policy "Checkup records select by barangay"
  on checkup_records
  for select
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Checkup records insert by barangay"
  on checkup_records
  for insert
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Checkup records update by barangay"
  on checkup_records
  for update
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  )
  with check (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

create policy "Checkup records delete by barangay"
  on checkup_records
  for delete
  using (
    auth.role() = 'authenticated' AND (
      barangay = auth.jwt() -> 'user_metadata' ->> 'barangay'
      OR barangay = auth.jwt() ->> 'barangay'
    )
  );

-- Note: these policies allow authenticated users to access these tables. If you want ownership-based rules, change the policies to use user_id = auth.uid().
