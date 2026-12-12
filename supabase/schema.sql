-- Meridian Motors — Supabase schema
-- Run this in the Supabase SQL editor (or `supabase db push`).

create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  make text not null check (char_length(make) between 1 and 40),
  model text not null check (char_length(model) between 1 and 60),
  year integer not null check (year between 1950 and 2100),
  price integer not null check (price >= 0),
  mileage integer not null check (mileage >= 0),
  condition text not null check (condition in ('new', 'certified', 'used')),
  transmission text not null check (
    transmission in ('Automatic', 'Manual', 'Dual-Clutch', 'CVT')
  ),
  fuel_type text not null check (
    fuel_type in ('Gasoline', 'Diesel', 'Hybrid', 'Plug-in Hybrid', 'Electric')
  ),
  body_type text not null check (
    body_type in ('Sedan', 'SUV', 'Coupe', 'Convertible', 'Hatchback', 'Truck', 'Wagon')
  ),
  drivetrain text not null,
  exterior_color text not null,
  quantity integer not null default 0 check (quantity >= 0),
  description text not null,
  features text[] not null default '{}',
  images text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep existing databases in sync with the latest body type list.
alter table public.cars drop constraint if exists cars_body_type_check;
alter table public.cars add constraint cars_body_type_check check (
  body_type in ('Sedan', 'SUV', 'Coupe', 'Convertible', 'Hatchback', 'Truck', 'Wagon')
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars (id) on delete restrict,
  customer_name text not null check (char_length(customer_name) between 2 and 80),
  email text not null,
  phone text not null,
  quantity integer not null check (quantity between 1 and 5),
  notes text,
  status text not null default 'pending' check (
    status in ('pending', 'confirmed', 'fulfilled', 'cancelled')
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_car_id_idx on public.orders (car_id);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

drop trigger if exists cars_set_updated_at on public.cars;
create trigger cars_set_updated_at
before update on public.cars
for each row execute function public.set_updated_at();

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
before update on public.orders
for each row execute function public.set_updated_at();

alter table public.cars enable row level security;
alter table public.orders enable row level security;

-- Customers can read the public inventory.
drop policy if exists "Public can view cars" on public.cars;
create policy "Public can view cars"
on public.cars for select
to anon, authenticated
using (true);

-- Anyone visiting the site can submit an order request.
drop policy if exists "Public can create orders" on public.orders;
create policy "Public can create orders"
on public.orders for insert
to anon, authenticated
with check (true);

-- Staff (authenticated users) can manage inventory and orders.
drop policy if exists "Staff can manage cars" on public.cars;
create policy "Staff can manage cars"
on public.cars for all
to authenticated
using (true)
with check (true);

drop policy if exists "Staff can view orders" on public.orders;
create policy "Staff can view orders"
on public.orders for select
to authenticated
using (true);

drop policy if exists "Staff can update orders" on public.orders;
create policy "Staff can update orders"
on public.orders for update
to authenticated
using (true)
with check (true);

-- ---------------------------------------------------------------------------
-- Seed inventory (ids match src/features/cars/seed.ts)
-- ---------------------------------------------------------------------------

insert into public.cars (
  id, make, model, year, price, mileage, condition, transmission, fuel_type,
  body_type, drivetrain, exterior_color, quantity, description, features, images
)
values
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c01',
    'Porsche', '911 Carrera S', 2024, 138500, 2400, 'certified', 'Dual-Clutch',
    'Gasoline', 'Coupe', 'RWD', 'GT Silver Metallic', 2,
    'A benchmark sports car with everyday usability. This Carrera S pairs a 3.0L twin-turbo flat-six with a razor-sharp PDK gearbox, adaptive suspension, and a spotless certified history.',
    array['Sport Chrono Package', 'Adaptive sport seats', 'Bose surround sound', '20/21-inch wheels', 'Lane keep assist'],
    array['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c02',
    'Tesla', 'Model Y Long Range', 2025, 47990, 0, 'new', 'Automatic',
    'Electric', 'SUV', 'AWD', 'Pearl White', 5,
    'The do-everything electric SUV. Dual motors deliver instant traction, while the glass roof and minimalist cabin keep the whole family comfortable on long hauls.',
    array['Autopilot', '330 mi estimated range', 'Heated seats & steering wheel', 'Glass panoramic roof', 'Supercharger access'],
    array['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c03',
    'BMW', 'X5 xDrive40i', 2023, 61200, 14200, 'certified', 'Automatic',
    'Gasoline', 'SUV', 'AWD', 'Carbon Black', 3,
    'A refined luxury SUV with a silky 3.0L inline-six and standard all-wheel drive. Certified with a full inspection and remaining factory warranty.',
    array['Panoramic sky lounge roof', 'Harman Kardon audio', 'Driving Assistance Pro', 'Heated & ventilated seats', 'Wireless charging'],
    array['https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c04',
    'Audi', 'RS 6 Avant', 2022, 89900, 18800, 'used', 'Automatic',
    'Gasoline', 'Wagon', 'AWD', 'Nardo Grey', 1,
    'The super-wagon. A 591 hp twin-turbo V8, quattro grip, and genuine cargo space make the RS 6 the ultimate one-car solution.',
    array['Dynamic Ride Control', 'Bang & Olufsen 3D audio', 'Sport exhaust', 'Carbon inlays', 'Head-up display'],
    array['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c05',
    'Ford', 'F-150 Lightning Lariat', 2024, 69400, 3100, 'certified', 'Automatic',
    'Electric', 'Truck', '4WD', 'Antimatter Blue', 2,
    'An electric workhorse that can power your house. The Lightning Lariat blends a 320-mile range with a lockable frunk and a cabin that doubles as a mobile office.',
    array['Pro Power Onboard 9.6kW', 'BlueCruise hands-free driving', '360-degree camera', 'Heated leather seats', 'Mega Power Frunk'],
    array['https://images.unsplash.com/photo-1570733577524-3a047079e80d?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c06',
    'Mercedes-Benz', 'C 300', 2023, 44950, 9600, 'used', 'Automatic',
    'Gasoline', 'Sedan', 'RWD', 'Obsidian Black', 4,
    'A compact luxury sedan with a turbocharged four-cylinder, mild-hybrid assist, and an interior that punches far above its price class.',
    array['MBUX with 11.9-inch display', 'Burmester sound', 'Wireless Apple CarPlay', 'Ambient lighting', 'Distronic adaptive cruise'],
    array['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c07',
    'Rivian', 'R1S Adventure', 2025, 79900, 1200, 'new', 'Automatic',
    'Electric', 'SUV', 'AWD', 'Launch Green', 2,
    'Three rows, four motors of capability, and a genuinely adventurous spirit. The R1S is as happy on a trail as it is on the school run.',
    array['Quad-motor AWD', 'Air suspension', 'Meridian audio', 'Three-zone climate', '150kW DC fast charging'],
    array['https://images.unsplash.com/photo-1666919643134-d97687c1826c?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c08',
    'Mazda', 'MX-5 Miata Club', 2021, 26400, 21500, 'used', 'Manual',
    'Gasoline', 'Coupe', 'RWD', 'Soul Red Crystal', 1,
    'The purest driver''s car on sale. Lightweight, rear-drive, and blessed with one of the best manual gearboxes ever fitted to a roadster.',
    array['Limited-slip differential', 'Bilstein dampers', 'Bose headrest speakers', 'Heated seats', 'Convertible soft top'],
    array['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80', 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80']
  )
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Keep existing rows in sync (image + spec corrections)
-- ---------------------------------------------------------------------------

update public.cars set
  images = array['https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1600&q=80']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c01';

update public.cars set
  images = array['https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Tesla_Model_Y_Premium_%28Facelift%29_%E2%80%93_f_05052026.jpg/1280px-Tesla_Model_Y_Premium_%28Facelift%29_%E2%80%93_f_05052026.jpg']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c02';

update public.cars set
  exterior_color = 'Phytonic Blue',
  images = array['https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/2019_BMW_X5_M50d_Automatic_3.0.jpg/1280px-2019_BMW_X5_M50d_Automatic_3.0.jpg']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c03';

update public.cars set
  exterior_color = 'Mythos Black',
  images = array['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1600&q=80']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c04';

update public.cars set
  images = array['https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/2022_Ford_F-150_Lightning_Lariat_in_Atlas_Blue_Metallic%2C_Front_Right%2C_08-06-2022.jpg/1280px-2022_Ford_F-150_Lightning_Lariat_in_Atlas_Blue_Metallic%2C_Front_Right%2C_08-06-2022.jpg']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c05';

update public.cars set
  exterior_color = 'High-Tech Silver',
  images = array['https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Mercedes-Benz_W206_IMG_6380.jpg/1280px-Mercedes-Benz_W206_IMG_6380.jpg']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c06';

update public.cars set
  images = array['https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/2023_Rivian_R1S_Adventure%2C_front_1.29.23.jpg/1280px-2023_Rivian_R1S_Adventure%2C_front_1.29.23.jpg']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c07';

update public.cars set
  body_type = 'Convertible',
  images = array['https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Mazda_Roadster_%28MX-5%29_by_Negawa_Bridge_%28cropped%29.jpg/1280px-Mazda_Roadster_%28MX-5%29_by_Negawa_Bridge_%28cropped%29.jpg']
where id = 'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c08';

-- ---------------------------------------------------------------------------
-- Additional inventory
-- ---------------------------------------------------------------------------

insert into public.cars (
  id, make, model, year, price, mileage, condition, transmission, fuel_type,
  body_type, drivetrain, exterior_color, quantity, description, features, images
)
values
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c09',
    'Porsche', 'Panamera 4S', 2021, 104900, 22400, 'certified', 'Dual-Clutch',
    'Gasoline', 'Sedan', 'AWD', 'Jet Black Metallic', 1,
    'A luxury sedan with sports-car DNA. The Panamera 4S blends a 440 hp twin-turbo V6 with all-wheel drive and a cabin built for long-distance comfort.',
    array['Adaptive air suspension', 'Sport Chrono Package', '14-way comfort seats', 'Bose surround sound', 'Panoramic glass roof'],
    array['https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c0a',
    'BMW', 'M5 Competition', 2022, 84900, 18700, 'certified', 'Automatic',
    'Gasoline', 'Sedan', 'AWD', 'Alpine White', 2,
    'A super-sedan in a tailored suit. The M5 Competition delivers 617 hp through M xDrive while still behaving like a luxury cruiser around town.',
    array['617 hp twin-turbo V8', 'M xDrive', 'Carbon-fiber roof', 'Bowers & Wilkins audio', 'Head-up display'],
    array['https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c0b',
    'BMW', 'M4 Competition', 2023, 76900, 8900, 'used', 'Automatic',
    'Gasoline', 'Coupe', 'RWD', 'Toronto Red', 1,
    'A focused performance coupe with a 503 hp twin-turbo straight-six and the sharpest chassis in its class. Carbon bucket seats keep you planted when the road opens up.',
    array['503 hp twin-turbo inline-six', 'Carbon bucket seats', 'M Drive Professional', 'Adaptive M suspension', 'Harman Kardon audio'],
    array['https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c0c',
    'Chevrolet', 'Camaro SS', 2022, 42900, 15600, 'used', 'Manual',
    'Gasoline', 'Coupe', 'RWD', 'Riverside Blue', 2,
    'Old-school American muscle with a modern chassis. The 6.2L V8 and six-speed manual make the Camaro SS one of the most engaging cars at any price.',
    array['6.2L V8 (455 hp)', '6-speed manual', 'Brembo performance brakes', 'Dual-mode exhaust', 'Bose premium audio'],
    array['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c0d',
    'Land Rover', 'Range Rover HSE', 2021, 71900, 26800, 'certified', 'Automatic',
    'Gasoline', 'SUV', 'AWD', 'Santorini Black', 1,
    'Effortless presence and genuine off-road ability. This Range Rover HSE pairs a supercharged inline-six with a cabin trimmed in fine leather and real wood.',
    array['Adaptive air suspension', 'Meridian surround audio', 'Panoramic roof', 'Heated & cooled seats', 'Terrain Response 2'],
    array['https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c0e',
    'Genesis', 'GV60 Performance', 2024, 63900, 4200, 'certified', 'Automatic',
    'Electric', 'SUV', 'AWD', 'Savile Silver', 3,
    'A compact luxury EV with surprising pace. Boost mode unleashes 483 hp, while the quiet cabin and 800V charging make daily life effortless.',
    array['Dual-motor AWD', 'Boost mode (483 hp)', '77.4 kWh battery', 'Bang & Olufsen audio', 'Vehicle-to-load (V2L)'],
    array['https://images.unsplash.com/photo-1666919643134-d97687c1826c?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c0f',
    'Mercedes-AMG', 'GT', 2021, 97900, 12900, 'used', 'Automatic',
    'Gasoline', 'Coupe', 'RWD', 'Selenite Grey', 1,
    'A long-hood grand tourer with a hand-built 4.0L biturbo V8. The AMG GT is dramatic to look at and even better to drive.',
    array['4.0L biturbo V8', 'AMG Ride Control', 'Sport exhaust', 'Burmester audio', 'Nappa leather interior'],
    array['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c10',
    'Mercedes-AMG', 'A 35 4MATIC', 2022, 46900, 11400, 'certified', 'Automatic',
    'Gasoline', 'Hatchback', 'AWD', 'Mountain Grey', 2,
    'Compact, quick, and practical. The A 35 packs 302 hp and AMG-tuned all-wheel drive into a hatchback you can genuinely use every day.',
    array['302 hp turbo four', 'AMG Performance 4MATIC', 'MBUX infotainment', 'Burmester audio', 'Sport seats'],
    array['https://images.unsplash.com/photo-1570733577524-3a047079e80d?auto=format&fit=crop&w=1600&q=80']
  ),
  (
    'a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c11',
    'Ford', 'Expedition Platinum', 2023, 66900, 9800, 'certified', 'Automatic',
    'Gasoline', 'SUV', '4WD', 'Star White', 2,
    'Full-size family capability without the penalty box. Three rows, a twin-turbo V6, and a quiet Platinum cabin make long trips genuinely comfortable.',
    array['3.5L EcoBoost V6', '8-passenger seating', 'Panoramic roof', 'B&O premium audio', 'Adaptive cruise control'],
    array['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1600&q=80']
  )
on conflict (id) do nothing;
