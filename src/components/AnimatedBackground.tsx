import { motion } from "framer-motion";

const orbs = [
  { size: 500, x: "5%", y: "10%", color: "hsl(225 84% 54% / 0.25)", duration: 10, delay: 0 },
  { size: 450, x: "70%", y: "5%", color: "hsl(165 70% 42% / 0.22)", duration: 12, delay: 1 },
  { size: 400, x: "55%", y: "55%", color: "hsl(265 70% 58% / 0.20)", duration: 14, delay: 0.5 },
  { size: 350, x: "15%", y: "65%", color: "hsl(225 84% 54% / 0.18)", duration: 11, delay: 2 },
  { size: 300, x: "80%", y: "70%", color: "hsl(165 70% 42% / 0.15)", duration: 13, delay: 1.5 },
  { size: 250, x: "40%", y: "30%", color: "hsl(265 70% 58% / 0.12)", duration: 9, delay: 3 },
];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 4 + 2,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 3,
}));

const AnimatedBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient mesh */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(ellipse at 20% 30%, hsl(225 84% 54% / 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, hsl(165 70% 42% / 0.08) 0%, transparent 50%)",
            "radial-gradient(ellipse at 50% 60%, hsl(265 70% 58% / 0.08) 0%, transparent 50%), radial-gradient(ellipse at 30% 20%, hsl(225 84% 54% / 0.08) 0%, transparent 50%)",
            "radial-gradient(ellipse at 70% 40%, hsl(165 70% 42% / 0.08) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, hsl(265 70% 58% / 0.08) 0%, transparent 50%)",
            "radial-gradient(ellipse at 20% 30%, hsl(225 84% 54% / 0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, hsl(165 70% 42% / 0.08) 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs — bigger, brighter, faster */}
      {orbs.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.x,
            top: orb.y,
            background: orb.color,
            filter: "blur(80px)",
          }}
          animate={{
            x: [0, 80, -60, 40, -30, 0],
            y: [0, -60, 40, -30, 50, 0],
            scale: [1, 1.3, 0.85, 1.2, 0.9, 1],
            opacity: [0.6, 1, 0.7, 1, 0.8, 0.6],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary/30"
          style={{
            width: p.size,
            height: p.size,
            left: p.x,
            top: p.y,
          }}
          animate={{
            y: [0, -40, 20, -30, 0],
            x: [0, 15, -10, 20, 0],
            opacity: [0, 1, 0.5, 1, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Animated scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"
        animate={{ top: ["-5%", "105%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Soft vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 0%, hsl(var(--background) / 0.4) 60%, hsl(var(--background)) 85%)",
        }}
      />
    </div>
  );
};

export default AnimatedBackground;
