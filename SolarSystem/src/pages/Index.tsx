import { SolarSystem } from '@/components/SolarSystem';

const Index = () => {
  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* SEO Optimized Structure */}
      <header className="sr-only">
        <h1>Interactive Solar System - Educational Space Exploration</h1>
        <p>Explore the eight planets of our solar system with scientifically accurate 3D models and NASA-inspired visuals</p>
      </header>
      
      <SolarSystem />
    </main>
  );
};

export default Index;
