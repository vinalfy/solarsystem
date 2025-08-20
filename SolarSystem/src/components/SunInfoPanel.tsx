import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { SunData } from '@/data/planets';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import sunImage from '@/assets/planets/sun.jpg';

interface SunInfoPanelProps {
  sunData: SunData | null;
  onClose: () => void;
}

export const SunInfoPanel = ({ sunData, onClose }: SunInfoPanelProps) => {
  if (!sunData) return null;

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
                  {sunData.name}
                </h2>
                <p className="text-lg text-primary font-medium">
                  {sunData.subtitle}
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
            {/* Sun Visual */}
            <div className="flex justify-center py-4">
              <div className="relative">
                <img
                  src={sunImage}
                  alt="The Sun"
                  className="w-40 h-40 rounded-full object-cover shadow-2xl"
                  style={{
                    boxShadow: '0 0 60px #FFA500AA, 0 0 100px #FF6B0066'
                  }}
                />
                <div
                  className="absolute inset-0 w-40 h-40 rounded-full animate-pulse"
                  style={{
                    background: 'radial-gradient(circle, transparent 60%, #FFA50020 80%)',
                    boxShadow: '0 0 80px #FFA500'
                  }}
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                About Our Star
              </h3>
              <p className="text-card-foreground/90 leading-relaxed">
                {sunData.description}
              </p>
            </div>

            {/* Facts Grid */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Solar Facts
              </h3>
              <div className="grid grid-cols-1 gap-4">
                <SunFactItem label="Diameter" value={sunData.diameter} />
                <SunFactItem label="Mass" value={sunData.mass} />
                <SunFactItem label="Temperature" value={sunData.temperature} />
                <SunFactItem label="Age" value={sunData.age} />
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-accent/10 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-primary mb-2">
                Did You Know?
              </h4>
              <p className="text-xs text-card-foreground/80">
                The Sun converts about 4 million tons of matter into energy every second through nuclear fusion. 
                It would take over 1 million Earths to fill the volume of the Sun!
              </p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

interface SunFactItemProps {
  label: string;
  value: string;
}

const SunFactItem = ({ label, value }: SunFactItemProps) => (
  <div className="flex justify-between items-center py-2 border-b border-border/20 last:border-b-0">
    <span className="text-muted-foreground font-medium">{label}</span>
    <span className="text-foreground font-semibold text-right text-sm">{value}</span>
  </div>
);