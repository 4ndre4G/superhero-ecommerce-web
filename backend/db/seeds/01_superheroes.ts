import { Knex } from 'knex';

const superHeroesData = [
  {
    nombre: 'Superman',
    poder: 'Vuelo, Súper Fuerza, Visión de calor',
    fortaleza: 'Sol Amarillo',
    resistencia: 'Extremadamente alta',
    debilidad: 'Kryptonita',
    imagen_url: 'Superman.png'
  },
  {
    nombre: 'Wonder Woman',
    poder: 'Fuerza sobrehumana, Vuelo, Lazo de la Verdad',
    fortaleza: 'Su voluntad y entrenamiento',
    resistencia: 'Muy alta',
    debilidad: 'Armas punzantes',
    imagen_url: 'Wonder-Woman.png'
  },
  {
    nombre: 'Batman',
    poder: 'Intelecto de genio, Maestría en combate',
    fortaleza: 'Su preparación y gadgets',
    resistencia: 'Humana máxima',
    debilidad: 'Mortalidad y traumas',
    imagen_url: 'Batman.png'
  },
  {
    nombre: 'Flash (Barry Allen)',
    poder: 'Súper Velocidad',
    fortaleza: 'La Speed Force',
    resistencia: 'Acelerada',
    debilidad: 'Frío extremo',
    imagen_url: 'Flash.png'
  },
  {
    nombre: 'Spider-Man (Peter Parker)',
    poder: 'Fuerza y agilidad de araña, Sentido arácnido',
    fortaleza: 'Sentido arácnido y lanzaredes',
    resistencia: 'Alta',
    debilidad: 'Sonidos de alta frecuencia',
    imagen_url: 'Spider-Man.png'
  },
  {
    nombre: 'Iron Man (Tony Stark)',
    poder: 'Genio multimillonario, Armadura avanzada',
    fortaleza: 'Su inteligencia y recursos',
    resistencia: 'La de su armadura',
    debilidad: 'Ego y dependencia de la armadura',
    imagen_url: 'Ironman.png'
  },
];

export async function seed(knex: Knex): Promise<void> {
  await knex('catsuperheroe').del();
  await knex('catsuperheroe').insert(superHeroesData);
  console.log(`${superHeroesData.length} superhéroes insertados.`);
}