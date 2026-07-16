-- Tabla principal de clientes
CREATE TABLE clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT,
  city TEXT,
  business_status TEXT,
  potential TEXT CHECK (potential IN ('bajo', 'medio', 'alto', 'muy alto')),
  probability INTEGER CHECK (probability IN (0, 25, 50, 75, 100)),
  last_contact DATE,
  next_contact DATE,
  next_action TEXT,
  referred_by TEXT,
  observations TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de archivos adjuntos
CREATE TABLE client_files (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  file_name TEXT NOT NULL,
  file_size INTEGER,
  file_type TEXT,
  file_url TEXT NOT NULL,
  uploaded_at TIMESTAMPTZ DEFAULT NOW()
);

-- Políticas de seguridad (RLS) desactivadas para un solo usuario
-- Si quieres seguridad, actívalas después
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE client_files ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow all on clients" ON clients FOR ALL USING (true);
CREATE POLICY "Allow all on client_files" ON client_files FOR ALL USING (true);

-- Bucket de storage para archivos (crear desde el dashboard de Supabase)
-- CREATE POLICY "Allow all on storage" ON storage.objects FOR ALL USING (true);
