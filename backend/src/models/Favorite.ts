import { Model } from 'objection';

export class Favorite extends Model {
  user_id!: number;
  superheroe_id!: number;

  static get tableName() {
    return 'favorites';
  }

  static get idColumn() {
    return ['user_id', 'superheroe_id'];
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['user_id', 'superheroe_id'],
      properties: {
        user_id: { type: 'integer' },
        superheroe_id: { type: 'integer' }
      }
    };
  }
}