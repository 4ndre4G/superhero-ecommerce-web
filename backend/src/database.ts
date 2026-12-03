import knex from 'knex';
import { Knex } from 'knex';

const knexConfig = require('../knexfile').default;

const environment = process.env.NODE_ENV || 'development';
const config: Knex.Config | undefined = knexConfig[environment];

if (!config) {
  throw new Error(`Configuración de Knex para '${environment}' no encontrada.`);
}

export default knex(config);