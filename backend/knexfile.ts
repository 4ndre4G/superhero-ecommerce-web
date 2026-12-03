// knexfile.ts
import dotenv from 'dotenv';
import type { Knex } from 'knex';

// Cargar las variables de entorno desde el archivo .env
dotenv.config();

const config: { [key: string]: Knex.Config } = {
  development: {
    client: 'pg',
    connection: {
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      user: process.env.DB_USER || 'superheroe1',  // Cambia 'postgres' por 'e106usera'
      password: process.env.DB_PASSWORD || '12345',
      database: process.env.DB_NAME || 'superheroedb',
    },
    migrations: {
      directory: './db/migrations',
      tableName: 'knex_migrations',
      extension: 'ts'
    },
    seeds: {
      directory: './db/seeds',
      extension: 'ts'
    },
    pool: { min: 2, max: 10 }
  },
  production: {
    client: 'pg',
    connection: process.env.DATABASE_URL as string,
    pool: { min: 2, max: 10 },
    migrations: { 
      directory: './db/migrations', 
      tableName: 'knex_migrations', 
      extension: 'ts' 
    },
    seeds: { 
      directory: './db/seeds', 
      extension: 'ts' 
    }
  }
};

export default config;