import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, extend, useLoader } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { planetsData, Planet, sunData, SunData } from '@/data/planets';
import { PlanetInfoPanel } from './PlanetInfoPanel';
import { SunInfoPanel } from './SunInfoPanel';

// Import texture images
import mercuryTexture from '@/assets/textures/mercury-texture.jpg';
import venusTexture from '@/assets/textures/venus-texture.jpg';
import earthTexture from '@/assets/textures/earth-texture.jpg';
import marsTexture from '@/assets/textures/mars-texture.jpg';
import jupiterTexture from '@/assets/textures/jupiter-texture.jpg';
import saturnTexture from '@/assets/textures/saturn-texture.jpg';
import uranusTexture from '@/assets/textures/uranus-texture.jpg';
import neptuneTexture from '@/assets/textures/neptune-texture.jpg';
import sunTexture from '@/assets/textures/sun-texture.jpg';

const planetTextures = {
  mercury: mercuryTexture,
  venus: venusTexture,
  earth: earthTexture,
  mars: marsTexture,
  jupiter: jupiterTexture,
  saturn: saturnTexture,
  uranus: uranusTexture,
  neptune: neptuneTexture,
};

extend({ OrbitControls });

interface PlanetMeshProps {
  planet: Planet;
  onClick: (planet: Planet) => void;
  onHover: (planet: Planet | null) => void;
}

const PlanetMesh = ({ planet, onClick, onHover }: PlanetMeshProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const orbitRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  
  // Load texture for this planet
  const texture = useLoader(THREE.TextureLoader, planetTextures[planet.id as keyof typeof planetTextures]);

  useFrame((state) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += planet.orbitSpeed * 0.01;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      if (hovered) {
        meshRef.current.scale.setScalar(1.2);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  const handlePointerOver = () => {
    setHovered(true);
    onHover(planet);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = () => {
    onClick(planet);
  };

  return (
    <group ref={orbitRef}>
      <group position={[planet.orbitRadius, 0, 0]}>
        <mesh
          ref={meshRef}
          onClick={handleClick}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
        >
          <sphereGeometry args={[planet.size, 64, 64]} />
          <meshPhongMaterial
            map={texture}
            emissive={planet.color}
            emissiveIntensity={0.1}
            shininess={100}
          />
        </mesh>
        {hovered && (
          <Text
            position={[0, planet.size + 15, 0]}
            fontSize={8}
            color="white"
            anchorX="center"
            anchorY="middle"
            font="/fonts/Inter-Bold.woff"
          >
            {planet.name}
          </Text>
        )}
      </group>
    </group>
  );
};

interface SunMeshProps {
  onClick: (sunData: SunData) => void;
  onHover: (sunData: SunData | null) => void;
}

const SunMesh = ({ onClick, onHover }: SunMeshProps) => {
  const sunRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  // Load sun texture
  const texture = useLoader(THREE.TextureLoader, sunTexture);

  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.005;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.02;
      sunRef.current.scale.setScalar(scale);
    }
  });

  const handlePointerOver = () => {
    setHovered(true);
    onHover(sunData);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = () => {
    onClick(sunData);
  };

  return (
    <>
      <mesh 
        ref={sunRef} 
        position={[0, 0, 0]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[20, 64, 64]} />
        <meshStandardMaterial
          map={texture}
          emissive="#FF6B00"
          emissiveIntensity={0.8}
        />
        <pointLight
          color="#FFA500"
          intensity={2}
          distance={1000}
          decay={0.1}
        />
      </mesh>
      {hovered && (
        <Text
          position={[0, 35, 0]}
          fontSize={12}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="/fonts/Inter-Bold.woff"
        >
          THE SUN
        </Text>
      )}
    </>
  );
};

const Sun = ({ onClick, onHover }: SunMeshProps) => {
  return <SunMesh onClick={onClick} onHover={onHover} />;
};

const OrbitLines = () => {
  return (
    <>
      {planetsData.map((planet) => (
        <group key={`orbit-${planet.id}`}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.orbitRadius - 0.5, planet.orbitRadius + 0.5, 64]} />
            <meshBasicMaterial
              color="white"
              opacity={0.1}
              transparent
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </>
  );
};

const Scene3D = ({
  onPlanetClick,
  onPlanetHover,
  onSunClick,
  onSunHover
}: {
  onPlanetClick: (planet: Planet) => void;
  onPlanetHover: (planet: Planet | null) => void;
  onSunClick: (sunData: SunData) => void;
  onSunHover: (sunData: SunData | null) => void;
}) => {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 0, 0]} intensity={1.5} color="#FFA500" />
      
      <Sun onClick={onSunClick} onHover={onSunHover} />
      <OrbitLines />
      
      {planetsData.map((planet) => (
        <PlanetMesh
          key={planet.id}
          planet={planet}
          onClick={onPlanetClick}
          onHover={onPlanetHover}
        />
      ))}
      
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        zoomSpeed={0.6}
        panSpeed={0.8}
        rotateSpeed={0.4}
        minDistance={50}
        maxDistance={600}
        maxPolarAngle={Math.PI}
      />
    </>
  );
};

export const SolarSystem = () => {
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [selectedSun, setSelectedSun] = useState<SunData | null>(null);
  const [hoveredPlanet, setHoveredPlanet] = useState<Planet | null>(null);
  const [hoveredSun, setHoveredSun] = useState<SunData | null>(null);

  const handlePlanetClick = (planet: Planet) => {
    setSelectedPlanet(planet);
    setSelectedSun(null); // Close sun panel if open
  };

  const handleSunClick = (sun: SunData) => {
    setSelectedSun(sun);
    setSelectedPlanet(null); // Close planet panel if open
  };

  const handleClosePlanetPanel = () => {
    setSelectedPlanet(null);
  };

  const handleCloseSunPanel = () => {
    setSelectedSun(null);
  };

  const handlePlanetHover = (planet: Planet | null) => {
    setHoveredPlanet(planet);
  };

  const handleSunHover = (sun: SunData | null) => {
    setHoveredSun(sun);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="absolute top-6 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-lg px-4 py-2">
          <p className="text-sm text-muted-foreground text-center">
            Click and drag to explore • Scroll to zoom • Click planets and sun for details
          </p>
        </div>
      </motion.div>

      {/* Solar System Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute top-6 left-6 z-10"
      >
        <h1 className="text-4xl font-bold text-foreground mb-2">
          SOLAR SYSTEM
        </h1>
        <p className="text-primary text-lg font-medium">
          Interactive Exploration
        </p>
      </motion.div>

      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 100, 300], fov: 60 }}
        style={{ background: 'transparent' }}
      >
        <Scene3D
          onPlanetClick={handlePlanetClick}
          onPlanetHover={handlePlanetHover}
          onSunClick={handleSunClick}
          onSunHover={handleSunHover}
        />
      </Canvas>

      {/* Planet Info Panel */}
      <AnimatePresence>
        {selectedPlanet && (
          <PlanetInfoPanel
            planet={selectedPlanet}
            onClose={handleClosePlanetPanel}
          />
        )}
      </AnimatePresence>

      {/* Sun Info Panel */}
      <AnimatePresence>
        {selectedSun && (
          <SunInfoPanel
            sunData={selectedSun}
            onClose={handleCloseSunPanel}
          />
        )}
      </AnimatePresence>

      {/* Hover Tooltip */}
      {(hoveredPlanet || hoveredSun) && !selectedPlanet && !selectedSun && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="bg-card/90 backdrop-blur-sm border border-border/50 rounded-lg px-4 py-2">
            <p className="text-foreground font-medium">
              {hoveredPlanet ? 
                `${hoveredPlanet.name} - ${hoveredPlanet.subtitle}` :
                `${hoveredSun?.name} - ${hoveredSun?.subtitle}`
              }
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
};