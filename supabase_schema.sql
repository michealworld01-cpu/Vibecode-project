-- =====================================================
-- FITTRACK DATABASE SCHEMA
-- =====================================================
--
-- Creates:
-- profiles
-- workouts
-- progress
--
-- Includes:
-- Row Level Security
-- User ownership protection
-- Automatic timestamps
--
-- =====================================================



-- =====================================================
-- PROFILES TABLE
-- =====================================================

create table public.profiles (

id uuid references auth.users(id)
on delete cascade
primary key,


username text,


avatar_url text,


height numeric,


age integer,


fitness_goal text,


created_at timestamp
with time zone
default now()


);



-- =====================================================
-- WORKOUTS TABLE
-- =====================================================

create table public.workouts (

id bigint generated always as identity
primary key,


user_id uuid
references auth.users(id)
on delete cascade
not null,


exercise text
not null,


category text,


sets integer,


reps integer,


weight numeric,


duration integer,


calories integer,


body_weight numeric,


difficulty text,


notes text,


workout_date date
default current_date,


created_at timestamp
with time zone
default now()


);



-- =====================================================
-- PROGRESS TABLE
-- =====================================================

create table public.progress (

id bigint generated always as identity
primary key,


user_id uuid
references auth.users(id)
on delete cascade
not null,


weight numeric,


body_fat numeric,


measurement_notes text,


recorded_date date
default current_date,


created_at timestamp
with time zone
default now()


);





-- =====================================================
-- ENABLE ROW LEVEL SECURITY
-- =====================================================


alter table public.profiles
enable row level security;


alter table public.workouts
enable row level security;


alter table public.progress
enable row level security;




-- =====================================================
-- PROFILE POLICIES
-- =====================================================


create policy
"Users can view their own profile"

on public.profiles

for select

using
(
auth.uid() = id
);



create policy
"Users can create their own profile"

on public.profiles

for insert

with check
(
auth.uid() = id
);



create policy
"Users can update their own profile"

on public.profiles

for update

using
(
auth.uid() = id
);





-- =====================================================
-- WORKOUT POLICIES
-- =====================================================


create policy
"Users can view their workouts"

on public.workouts

for select

using
(
auth.uid() = user_id
);



create policy
"Users can add workouts"

on public.workouts

for insert

with check
(
auth.uid() = user_id
);



create policy
"Users can update workouts"

on public.workouts

for update

using
(
auth.uid() = user_id
);



create policy
"Users can delete workouts"

on public.workouts

for delete

using
(
auth.uid() = user_id
);





-- =====================================================
-- PROGRESS POLICIES
-- =====================================================


create policy
"Users can view progress"

on public.progress

for select

using
(
auth.uid() = user_id
);



create policy
"Users can add progress"

on public.progress

for insert

with check
(
auth.uid() = user_id
);



create policy
"Users can update progress"

on public.progress

for update

using
(
auth.uid() = user_id
);



create policy
"Users can delete progress"

on public.progress

for delete

using
(
auth.uid() = user_id
);





-- =====================================================
-- AUTOMATIC PROFILE CREATION
-- =====================================================


create or replace function
public.handle_new_user()

returns trigger

language plpgsql

security definer

as $$

begin


insert into public.profiles
(
id,
username
)

values
(
new.id,
new.raw_user_meta_data->>'username'
);


return new;


end;

$$;



create trigger
on_auth_user_created


after insert on auth.users


for each row

execute procedure
public.handle_new_user();

