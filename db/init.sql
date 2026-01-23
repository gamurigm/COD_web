-- Crear la tabla de participantes simplificada
CREATE TABLE IF NOT EXISTS participantes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  
  -- Información del Jugador
  nombre_completo TEXT NOT NULL,
  nickname_cod TEXT NOT NULL,          
  id_personaje_cod TEXT NOT NULL,      
  
  -- Contacto
  email TEXT NOT NULL UNIQUE,
  discord_user TEXT,                   
  whatsapp TEXT,
  
  -- Estado de la Inscripción
  estado_pago BOOLEAN DEFAULT FALSE,   
  confirmado BOOLEAN DEFAULT FALSE
);
