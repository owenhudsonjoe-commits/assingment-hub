import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Main gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 100, 0],
          y: [0, 50, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(270 80% 62% / 0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      
      <motion.div
        animate={{
          scale: [1, 1.4, 1],
          x: [0, -80, 0],
          y: [0, 100, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/3 -right-60 w-[800px] h-[800px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(285 85% 65% / 0.16) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 60, 0],
          y: [0, -40, 0],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle, hsl(260 80% 65% / 0.22) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Animated cyber grid */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(270 80% 62%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(270 80% 62%) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/40"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Glowing lines */}
      <motion.div
        className="absolute top-1/4 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent 0%, hsl(270 80% 62% / 0.3) 50%, transparent 100%)",
        }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scaleX: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent 0%, hsl(285 85% 65% / 0.22) 50%, transparent 100%)",
        }}
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scaleX: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32">
        <motion.div
          className="absolute top-4 left-4 w-20 h-px bg-gradient-to-r from-primary/50 to-transparent"
          animate={{ opacity: [0.5, 1, 0.5], width: ["60px", "80px", "60px"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-4 left-4 h-20 w-px bg-gradient-to-b from-primary/50 to-transparent"
          animate={{ opacity: [0.5, 1, 0.5], height: ["60px", "80px", "60px"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </div>
      
      <div className="absolute top-0 right-0 w-32 h-32">
        <motion.div
          className="absolute top-4 right-4 w-20 h-px bg-gradient-to-l from-primary/50 to-transparent"
          animate={{ opacity: [0.5, 1, 0.5], width: ["60px", "80px", "60px"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-4 right-4 h-20 w-px bg-gradient-to-b from-primary/50 to-transparent"
          animate={{ opacity: [0.5, 1, 0.5], height: ["60px", "80px", "60px"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        />
      </div>

      {/* Scanning line effect */}
      <motion.div
        className="absolute left-0 right-0 h-px"
        style={{
          background: "linear-gradient(90deg, transparent 0%, hsl(270 80% 62% / 0.5) 50%, transparent 100%)",
          boxShadow: "0 0 20px hsl(270 80% 62% / 0.5)",
        }}
        animate={{
          top: ["-10%", "110%"],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Hexagon pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23a855f7' fill-opacity='1'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9zM0 15l12.98-7.5V0h-2v6.35L0 12.69v2.3zm0 18.5L12.98 41v8h-2v-6.85L0 35.81v-2.3zM15 0v7.5L27.99 15H28v-2.31h-.01L17 6.35V0h-2zm0 49v-8l12.99-7.5H28v2.31h-.01L17 42.15V49h-2z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}

export function GlowingCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div 
      className={`relative group ${className}`}
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <motion.div 
        className="absolute -inset-1 bg-gradient-to-r from-primary/50 via-purple-400/30 to-primary/50 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ backgroundSize: "200% 200%" }}
      />
      <div className="relative bg-card/90 backdrop-blur-2xl border border-border/50 rounded-2xl overflow-hidden">
        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
        />
        {children}
      </div>
    </motion.div>
  );
}

export function CyberButton({ 
  children, 
  className = "",
  onClick 
}: { 
  children: React.ReactNode; 
  className?: string;
  onClick?: () => void;
}) {
  return (
    <motion.button
      className={`relative overflow-hidden px-8 py-4 font-bold tracking-wider uppercase rounded-xl text-primary-foreground ${className}`}
      style={{
        background: "linear-gradient(135deg, hsl(270 80% 62%) 0%, hsl(270 70% 48%) 100%)",
        boxShadow: "0 0 30px hsl(270 80% 62% / 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
      }}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 50px hsl(270 80% 62% / 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <motion.span
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

export function StatCard({ 
  title, 
  value, 
  icon: Icon,
  trend,
  className = "" 
}: { 
  title: string; 
  value: string; 
  icon?: React.ComponentType<{ className?: string }>;
  trend?: { value: string; positive: boolean };
  className?: string;
}) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl p-6 ${className}`}
      style={{
        background: "linear-gradient(145deg, hsl(var(--card)) 0%, hsl(var(--card) / 0.8) 100%)",
        border: "1px solid hsl(var(--border) / 0.5)",
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
      }}
      whileHover={{ 
        y: -5,
        boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3), 0 0 40px hsl(270 80% 62% / 0.14)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Background glow */}
      <motion.div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, hsl(270 80% 62%) 0%, transparent 70%)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{title}</span>
          {Icon && (
            <div className="p-2 rounded-xl bg-primary/10">
              <Icon className="w-5 h-5 text-primary" />
            </div>
          )}
        </div>
        <div className="stat-number text-3xl font-bold text-foreground mb-2">{value}</div>
        {trend && (
          <div className={`text-sm font-medium ${trend.positive ? 'text-primary' : 'text-destructive'}`}>
            {trend.positive ? '↑' : '↓'} {trend.value}
          </div>
        )}
      </div>
    </motion.div>
  );
}
