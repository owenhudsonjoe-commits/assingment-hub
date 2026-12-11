import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Clock, RefreshCw, Star, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const PRIZES = [
  { label: "Rs 25",   amount: 25,   color: "#334155", textColor: "#94a3b8" },
  { label: "Rs 100",  amount: 100,  color: "#166534", textColor: "#4ade80" },
  { label: "Rs 50",   amount: 50,   color: "#14532d", textColor: "#86efac" },
  { label: "Rs 500",  amount: 500,  color: "#7c3aed", textColor: "#c4b5fd" },
  { label: "Rs 75",   amount: 75,   color: "#065f46", textColor: "#6ee7b7" },
  { label: "Rs 200",  amount: 200,  color: "#92400e", textColor: "#fcd34d" },
  { label: "Rs 150",  amount: 150,  color: "#1e3a5f", textColor: "#60a5fa" },
  { label: "Rs 1000", amount: 1000, color: "#7f1d1d", textColor: "#fca5a5", special: true },
];

const SEGMENT_COUNT = PRIZES.length;
const SEGMENT_ANGLE = 360 / SEGMENT_COUNT; // 45°
const LS_LAST_SPIN  = "assignearn_last_spin";
const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

function getWheelPath(index: number, cx: number, cy: number, r: number) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const start = toRad(index * SEGMENT_ANGLE - 90);
  const end   = toRad((index + 1) * SEGMENT_ANGLE - 90);
  const x1 = cx + r * Math.cos(start);
  const y1 = cy + r * Math.sin(start);
  const x2 = cx + r * Math.cos(end);
  const y2 = cy + r * Math.sin(end);
  return `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

function getLabelPos(index: number, cx: number, cy: number, r: number) {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const mid = toRad((index + 0.5) * SEGMENT_ANGLE - 90);
  return {
    x:      cx + r * Math.cos(mid),
    y:      cy + r * Math.sin(mid),
    rotate: (index + 0.5) * SEGMENT_ANGLE,
  };
}

export const SpinWheel = () => {
  const { user, profile, refreshProfile } = useAuth();

  const [rotation, setRotation]   = useState(0);
  const [spinning, setSpinning]   = useState(false);
  const [saving, setSaving]       = useState(false);
  const [result, setResult]       = useState<(typeof PRIZES)[0] | null>(null);
  const [lastSpin, setLastSpin]   = useState<Date | null>(null);
  const [timeLeft, setTimeLeft]   = useState("");
  const [showResult, setShowResult] = useState(false);
  const rotationRef = useRef(0);

  useEffect(() => {
    const saved = localStorage.getItem(LS_LAST_SPIN);
    if (saved) setLastSpin(new Date(saved));
  }, []);

  // Live countdown
  useEffect(() => {
    if (!lastSpin) return;
    const tick = () => {
      const diff = lastSpin.getTime() + THREE_DAYS_MS - Date.now();
      if (diff <= 0) { setTimeLeft(""); return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${h}h ${m}m ${s}s`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [lastSpin]);

  const canSpin = !spinning && !saving &&
    (!lastSpin || Date.now() - lastSpin.getTime() >= THREE_DAYS_MS);

  const handleSpin = () => {
    if (!canSpin) return;

    // Weighted random selection
    const weights = [20, 20, 20, 5, 20, 10, 10, 1];
    const total   = weights.reduce((a, b) => a + b, 0);
    let rand      = Math.random() * total;
    let winIndex  = 0;
    for (let i = 0; i < weights.length; i++) {
      rand -= weights[i];
      if (rand <= 0) { winIndex = i; break; }
    }

    const winner     = PRIZES[winIndex];
    const segCenter  = winIndex * SEGMENT_ANGLE + SEGMENT_ANGLE / 2;
    const spinAmount = 1800 + (360 - ((rotationRef.current % 360) + segCenter) % 360);

    rotationRef.current += spinAmount;
    setRotation(rotationRef.current);
    setSpinning(true);
    setShowResult(false);
    setResult(null);

    // After spin animation ends, save to Supabase
    setTimeout(async () => {
      setSpinning(false);
      setResult(winner);
      setShowResult(true);

      const now = new Date();
      localStorage.setItem(LS_LAST_SPIN, now.toISOString());
      setLastSpin(now);

      // Update balance in Supabase
      if (user && profile) {
        setSaving(true);
        try {
          const newBalance = Number(profile.balance || 0) + winner.amount;
          const { error } = await supabase
            .from("profiles")
            .update({ balance: newBalance })
            .eq("user_id", user.id);

          if (error) throw error;

          await refreshProfile();

          toast.success(`🎰 Rs ${winner.amount} added to your balance!`, {
            description: winner.amount >= 500
              ? `Amazing win! New balance: Rs ${newBalance.toLocaleString()} 🎉`
              : `New balance: Rs ${newBalance.toLocaleString()}`,
          });
        } catch {
          toast.error("Spin recorded but balance update failed. Contact support.");
        } finally {
          setSaving(false);
        }
      } else {
        toast.success(`🎰 You won Rs ${winner.amount}!`, {
          description: "Log in to have rewards added to your balance.",
        });
      }
    }, 4200);
  };

  const cx = 150, cy = 150, r = 130;

  return (
    <div className="glass rounded-2xl p-6 border border-purple-500/20 overflow-hidden relative">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ rotate: spinning ? 360 : 0 }}
            transition={{ duration: spinning ? 1 : 0, repeat: spinning ? Infinity : 0, ease: "linear" }}
            className="p-2 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl"
          >
            <RefreshCw className="h-6 w-6 text-white" />
          </motion.div>
          <div>
            <h3 className="text-lg font-bold">3-Day Lucky Spin</h3>
            <p className="text-xs text-muted-foreground">Spin every 3 days — win goes straight to your balance!</p>
          </div>
        </div>
        {timeLeft && (
          <div className="flex items-center gap-1.5 bg-purple-500/10 border border-purple-500/30 px-3 py-1.5 rounded-full">
            <Clock className="h-3.5 w-3.5 text-purple-400" />
            <span className="text-xs font-mono text-purple-400">{timeLeft}</span>
          </div>
        )}
      </div>

      <div className="flex flex-col items-center gap-4">
        {/* Wheel */}
        <div className="relative">
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-20 flex flex-col items-center">
            <div
              className="w-0 h-0 drop-shadow-lg"
              style={{
                borderLeft:  "10px solid transparent",
                borderRight: "10px solid transparent",
                borderTop:   "22px solid #c084fc",
              }}
            />
          </div>

          {/* Outer ring */}
          <div
            className="absolute inset-0 rounded-full border-4 border-purple-500/40 z-10 pointer-events-none"
            style={{ margin: -4 }}
          />

          <motion.svg
            width={300}
            height={300}
            viewBox="0 0 300 300"
            animate={{ rotate: rotation }}
            transition={spinning ? { duration: 4, ease: [0.17, 0.67, 0.12, 0.99] } : { duration: 0 }}
            style={{ display: "block" }}
          >
            {PRIZES.map((prize, i) => (
              <g key={i}>
                <path
                  d={getWheelPath(i, cx, cy, r)}
                  fill={prize.color}
                  stroke="#0f172a"
                  strokeWidth={2}
                />
                {(() => {
                  const pos = getLabelPos(i, cx, cy, r * 0.65);
                  return (
                    <text
                      x={pos.x}
                      y={pos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill={prize.textColor}
                      fontSize={prize.special ? 11 : 10}
                      fontWeight="bold"
                      transform={`rotate(${pos.rotate}, ${pos.x}, ${pos.y})`}
                    >
                      {prize.label}
                    </text>
                  );
                })()}
                {prize.special && (() => {
                  const pos = getLabelPos(i, cx, cy, r * 0.85);
                  return (
                    <text
                      x={pos.x} y={pos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize={12}
                      transform={`rotate(${pos.rotate}, ${pos.x}, ${pos.y})`}
                    >
                      ⭐
                    </text>
                  );
                })()}
              </g>
            ))}
            {/* Hub */}
            <circle cx={cx} cy={cy} r={22} fill="#1e1b4b" stroke="#7c3aed" strokeWidth={3} />
            <circle cx={cx} cy={cy} r={10} fill="#7c3aed" />
          </motion.svg>
        </div>

        {/* Win result */}
        <AnimatePresence>
          {showResult && result && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full text-center bg-gradient-to-r from-purple-500/20 to-primary/20 border border-purple-400/40 rounded-xl p-4"
            >
              <p className="text-xs text-muted-foreground mb-1">
                {saving ? "⏳ Adding to balance..." : "🎉 Added to your balance!"}
              </p>
              <p className="text-3xl font-black text-primary flex items-center justify-center gap-2">
                {saving && <Loader2 className="h-5 w-5 animate-spin" />}
                Rs {result.amount}
              </p>
              {result.special && (
                <p className="text-xs text-yellow-400 mt-1 flex items-center justify-center gap-1">
                  <Star className="h-3 w-3" /> Jackpot Winner!
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spin button */}
        <Button
          onClick={handleSpin}
          disabled={!canSpin}
          size="lg"
          className={`w-full gap-2 text-base font-bold ${
            canSpin
              ? "bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white shadow-lg shadow-purple-500/30"
              : "opacity-50 cursor-not-allowed"
          }`}
        >
          <Zap className="h-5 w-5" />
          {spinning
            ? "Spinning..."
            : canSpin
            ? "SPIN NOW!"
            : `Next spin in ${timeLeft}`}
        </Button>

        {/* Prize grid */}
        <div className="w-full grid grid-cols-4 gap-1.5 mt-1">
          {PRIZES.map((p, i) => (
            <div
              key={i}
              className="text-center rounded-lg py-1.5 px-1 border"
              style={{ background: p.color + "33", borderColor: p.color + "66" }}
            >
              <p className="text-xs font-bold" style={{ color: p.textColor }}>{p.label}</p>
              {p.special && <p className="text-[9px] text-yellow-400">RARE</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
