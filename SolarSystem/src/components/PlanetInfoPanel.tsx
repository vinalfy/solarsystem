import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Planet } from '@/data/planets';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// Import planet images
import mercuryImage from '@/assets/planets/mercury.jpg';
import venusImage from '@/assets/planets/venus.jpg';
import earthImage from '@/assets/planets/earth.jpg';
import marsImage from '@/assets/planets/mars.jpg';
import jupiterImage from '@/assets/planets/jupiter.jpg';
import saturnImage from '@/assets/planets/saturn.jpg';
import uranusImage from '@/assets/planets/uranus.jpg';
import neptuneImage from '@/assets/planets/neptune.jpg';

const planetImages = {
  mercury: mercuryImage,
  venus: venusImage,
  earth: earthImage,
  mars: marsImage,
  jupiter: jupiterImage,
  saturn: saturnImage,
  uranus: uranusImage,
  neptune: neptuneImage,
};

interface PlanetInfoPanelProps {
  planet: Planet | null;
  onClose: () => void;
}

export const PlanetInfoPanel = ({ planet, onClose }: PlanetInfoPanelProps) => {
  if (!planet) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: '100%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '100%' }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      className="fixed right-0 top-0 h-full w-full max-w-md z-50 p-6 flex flex-col"
    >
      <Card className="bg-card/95 backdrop-blur-lg border-border/50 flex-1 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-border/30">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-1">
                  {planet.name}
                </h2>
                <p className="text-lg text-primary font-medium">
                  {planet.subtitle}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground hover:bg-accent/20"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Planet Visual */}
            <div className="flex justify-center py-4">
              <div className="relative">
                <img
                  src={planetImages[planet.id as keyof typeof planetImages]}
                  alt={planet.name}
                  className="w-32 h-32 rounded-full object-cover shadow-2xl"
                  style={{
                    boxShadow: `0 0 40px ${planet.color}66`
                  }}
                />
                <div
                  className="absolute inset-0 w-32 h-32 rounded-full"
                  style={{
                    background: `radial-gradient(circle at 30% 30%, transparent 50%, ${planet.color}20 80%)`,
                  }}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                About {planet.name.toLowerCase().charAt(0).toUpperCase() + planet.name.toLowerCase().slice(1)}
              </h3>
              <p className="text-card-foreground/90 leading-relaxed">
                {planet.description}
              </p>
            </div>

            {/* Facts Grid */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Key Facts
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <FactItem label="Diameter" value={planet.diameter} />
                <FactItem label="Distance from Sun" value={planet.distanceFromSun} />
                <FactItem label="Length of Year" value={planet.yearLength} />
                <FactItem label="Temperature" value={planet.temperature} />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

interface FactItemProps {
  label: string;
  value: string;
}

const FactItem = ({ label, value }: FactItemProps) => (
  <div className="flex justify-between items-center py-2 border-b border-border/20 last:border-b-0">
    <span className="text-muted-foreground font-medium">{label}</span>
    <span className="text-foreground font-semibold text-right">{value}</span>
  </div>
);