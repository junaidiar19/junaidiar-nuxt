/**
 * Maps technology stack names to Devicon / FontAwesome CSS icon classes.
 */
const STACK_ICON_MAP: Record<string, string> = {
  Laravel: 'devicon-laravel-plain',
  PHP: 'devicon-php-plain',
  Vue: 'devicon-vuejs-plain',
  Nuxt: 'devicon-nuxtjs-plain',
  React: 'devicon-react-original',
  TypeScript: 'devicon-typescript-plain',
  Tailwind: 'devicon-tailwindcss-original',
  Bootstrap: 'devicon-bootstrap-plain',
  Sass: 'devicon-sass-original',
  MySQL: 'devicon-mysql-plain',
  Supabase: 'devicon-supabase-plain',
  Livewire: 'devicon-livewire-plain',
  'Alpine.js': 'devicon-alpinejs-original',
  Inertia: 'fa-solid fa-bolt',
  Filament: 'fa-solid fa-layer-group',
  Pinia: 'fa-solid fa-database',
  Horizon: 'fa-solid fa-cubes',
  Leaflet: 'fa-solid fa-map-location-dot',
  'Three.js': 'devicon-threejs-original',
  ChartJS: 'fa-solid fa-chart-line',
}

export function getStackIcon(stackName: string): string {
  return STACK_ICON_MAP[stackName] ?? 'fa-solid fa-code'
}
