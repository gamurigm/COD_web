# Diseño de Base de Datos - Torneo COD Mobile

## Tablas Principales

### 1. profiles (Perfiles de Jugador)
Extiende la tabla de usuarios de Supabase Auth.
- **id**: UUID (FK -> auth.users.id)
- **cedula**: Text (Cédula de identidad)
- **full_name**: Text
- **mail**: Text
- **created_at**: Timestamp

## Relaciones
- Un **Usuario** tiene un **Perfil** (1:1).