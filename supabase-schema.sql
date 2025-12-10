-- Supabase SQL Schema for StayinUBUD Villa Booking
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard)

-- Bookings table (guest checkout - no user_id required)
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  reference_number TEXT UNIQUE NOT NULL,
  villa_id TEXT NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INTEGER DEFAULT 1,
  total_price INTEGER NOT NULL,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  payment_method TEXT,
  special_requests TEXT,
  guest_name TEXT NOT NULL,
  guest_email TEXT NOT NULL,
  guest_phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert bookings (guest checkout)
CREATE POLICY "Anyone can create bookings" ON public.bookings 
  FOR INSERT WITH CHECK (true);

-- Allow anyone to view bookings (needed for search by email/reference)
CREATE POLICY "Anyone can view bookings" ON public.bookings 
  FOR SELECT USING (true);

-- Allow anyone to update bookings (for cancellation)
CREATE POLICY "Anyone can update bookings" ON public.bookings 
  FOR UPDATE USING (true);

-- Create index for faster email lookups
CREATE INDEX IF NOT EXISTS idx_bookings_guest_email ON public.bookings(guest_email);

-- Create index for faster reference number lookups
CREATE INDEX IF NOT EXISTS idx_bookings_reference_number ON public.bookings(reference_number);
