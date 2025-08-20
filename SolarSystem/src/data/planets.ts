export interface Planet {
  id: string;
  name: string;
  subtitle: string;
  diameter: string;
  distanceFromSun: string;
  yearLength: string;
  temperature: string;
  description: string;
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  tilt: number;
  texture: string;
  image: string;
}

export interface SunData {
  id: string;
  name: string;
  subtitle: string;
  diameter: string;
  mass: string;
  temperature: string;
  age: string;
  description: string;
  texture: string;
  image: string;
}

export const sunData: SunData = {
  id: 'sun',
  name: 'THE SUN',
  subtitle: 'Our Solar System\'s Star',
  diameter: '1,392,700 km',
  mass: '1.989 × 10³⁰ kg',
  temperature: '5,778 K surface / 15 million K core',
  age: '4.6 billion years',
  description: 'The Sun is a G-type main-sequence star that contains 99.86% of the mass in our solar system. It generates energy through nuclear fusion in its core, converting hydrogen into helium.',
  texture: '/src/assets/textures/sun-texture.jpg',
  image: '/src/assets/planets/sun.jpg'
};

export const planetsData: Planet[] = [
  {
    id: 'mercury',
    name: 'MERKURIUS',
    subtitle: 'The Swift Planet',
    diameter: '4,879 km',
    distanceFromSun: '57.9 million km',
    yearLength: '88 Earth days',
    temperature: '-173°C to 427°C',
    description: 'The closest planet to the Sun, Mercury has extreme temperature variations and the shortest orbital period in our solar system.',
    color: 'hsl(30, 20%, 60%)',
    orbitRadius: 80,
    orbitSpeed: 4.15,
    size: 6,
    tilt: 2,
    texture: '/src/assets/textures/mercury-texture.jpg',
    image: '/src/assets/planets/mercury.jpg'
  },
  {
    id: 'venus',
    name: 'VENUS',
    subtitle: 'The Morning Star',
    diameter: '12,104 km',
    distanceFromSun: '108.2 million km',
    yearLength: '243 Earth days',
    temperature: '462°C surface',
    description: 'The hottest planet in our solar system due to its thick atmosphere, Venus rotates backwards and has the longest day.',
    color: 'hsl(50, 60%, 75%)',
    orbitRadius: 110,
    orbitSpeed: 1.62,
    size: 8,
    tilt: 3,
    texture: '/src/assets/textures/venus-texture.jpg',
    image: '/src/assets/planets/venus.jpg'
  },
  {
    id: 'earth',
    name: 'BUMI',
    subtitle: 'The Blue Planet',
    diameter: '12,756 km',
    distanceFromSun: '149.6 million km',
    yearLength: '365.25 days',
    temperature: '-89°C to 58°C',
    description: 'Our home planet, the only known world to harbor life, with 71% of its surface covered by water and a protective atmosphere.',
    color: 'hsl(210, 80%, 45%)',
    orbitRadius: 140,
    orbitSpeed: 1.0,
    size: 8,
    tilt: 23.5,
    texture: '/src/assets/textures/earth-texture.jpg',
    image: '/src/assets/planets/earth.jpg'
  },
  {
    id: 'mars',
    name: 'MARS',
    subtitle: 'The Red Planet',
    diameter: '6,792 km',
    distanceFromSun: '227.9 million km',
    yearLength: '687 Earth days',
    temperature: '-87°C to -5°C',
    description: 'Known for its rusty red appearance due to iron oxide, Mars has the largest volcano and canyon in the solar system.',
    color: 'hsl(15, 70%, 45%)',
    orbitRadius: 170,
    orbitSpeed: 0.53,
    size: 7,
    tilt: 25,
    texture: '/src/assets/textures/mars-texture.jpg',
    image: '/src/assets/planets/mars.jpg'
  },
  {
    id: 'jupiter',
    name: 'JUPITER',
    subtitle: 'The Gas Giant',
    diameter: '142,984 km',
    distanceFromSun: '778.5 million km',
    yearLength: '11.9 Earth years',
    temperature: '-108°C at cloud tops',
    description: 'The largest planet in our solar system, Jupiter is a massive gas giant with over 80 moons and a Great Red Spot storm.',
    color: 'hsl(30, 40%, 55%)',
    orbitRadius: 220,
    orbitSpeed: 0.084,
    size: 16,
    tilt: 3,
    texture: '/src/assets/textures/jupiter-texture.jpg',
    image: '/src/assets/planets/jupiter.jpg'
  },
  {
    id: 'saturn',
    name: 'SATURNUS',
    subtitle: 'The Ringed Planet',
    diameter: '120,536 km',
    distanceFromSun: '1.43 billion km',
    yearLength: '29.4 Earth years',
    temperature: '-139°C at cloud tops',
    description: 'Famous for its spectacular ring system, Saturn is less dense than water and has over 80 moons including Titan.',
    color: 'hsl(45, 30%, 70%)',
    orbitRadius: 270,
    orbitSpeed: 0.034,
    size: 14,
    tilt: 27,
    texture: '/src/assets/textures/saturn-texture.jpg',
    image: '/src/assets/planets/saturn.jpg'
  },
  {
    id: 'uranus',
    name: 'URANUS',
    subtitle: 'The Ice Giant',
    diameter: '51,118 km',
    distanceFromSun: '2.87 billion km',
    yearLength: '83.7 Earth years',
    temperature: '-197°C at cloud tops',
    description: 'Unique for rotating on its side, Uranus is an ice giant with a faint ring system and 27 known moons.',
    color: 'hsl(195, 60%, 70%)',
    orbitRadius: 320,
    orbitSpeed: 0.012,
    size: 10,
    tilt: 98,
    texture: '/src/assets/textures/uranus-texture.jpg',
    image: '/src/assets/planets/uranus.jpg'
  },
  {
    id: 'neptune',
    name: 'NEPTUNUS',
    subtitle: 'The Windy Planet',
    diameter: '49,528 km',
    distanceFromSun: '4.50 billion km',
    yearLength: '163.7 Earth years',
    temperature: '-201°C at cloud tops',
    description: 'The windiest planet with speeds up to 2,100 km/h, Neptune is the farthest known planet with 14 moons including Triton.',
    color: 'hsl(220, 80%, 60%)',
    orbitRadius: 370,
    orbitSpeed: 0.006,
    size: 10,
    tilt: 28,
    texture: '/src/assets/textures/neptune-texture.jpg',
    image: '/src/assets/planets/neptune.jpg'
  }
];