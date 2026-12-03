import { Model } from 'objection';

export class CatSuperheroe extends Model {
  id!: number;
  nombre!: string;
  poder!: string;
  fortaleza!: string;
  resistencia!: string;
  debilidad!: string;
  imagen_url!: string;
  created_at!: Date;

  static get tableName() {
    return 'catsuperheroe';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['nombre', 'poder', 'imagen_url'],
      properties: {
        id: { type: 'integer' },
        nombre: { type: 'string', minLength: 1, maxLength: 100 },
        poder: { type: 'string', maxLength: 255 },
        fortaleza: { type: 'string', maxLength: 255 },
        resistencia: { type: 'string', maxLength: 255 },
        debilidad: { type: 'string', maxLength: 255 },
        imagen_url: { type: 'string', maxLength: 255 },
        created_at: { type: 'string', format: 'date-time' }
      }
    };
  }
}