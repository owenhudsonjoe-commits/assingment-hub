import { motion } from "framer-motion";
import { CheckCircle, Shield, Calendar, Banknote, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

// Import real payment proof images
import payment1 from "@/assets/payment-proofs/payment-1.jpg";
import payment2 from "@/assets/payment-proofs/payment-2.jpg";
import payment3 from "@/assets/payment-proofs/payment-3.jpg";
import payment4 from "@/assets/payment-proofs/payment-4.jpg";
import payment5 from "@/assets/payment-proofs/payment-5.jpg";

const realPaymentProofs = [
  { id: 1, image: payment1, name: "Humaira Bibi", amount: 2500, date: "01-Jan-2026", method: "EasyPaisa" },
  { id: 2, image: payment2, name: "Faizan Ali", amount: 600, date: "05-Jan-2026", method: "EasyPaisa" },
  { id: 3, image: payment3, name: "Ikram Baig", amount: 48000, date: "07-Jan-2026", method: "EasyPaisa" },
  { id: 4, image: payment4, name: "Muhammad Hanif", amount: 11500, date: "31-Jan-2026", method: "EasyPaisa" },
  { id: 5, image: payment5, name: "Qasim Ali", amount: 9000, date: "02-Feb-2026", method: "EasyPaisa" },
];

export const PaymentProofGallery = () => {
  const navigate = useNavigate();
  const [selectedProof, setSelectedProof] = useState<number | null>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-8"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 mb-4"
        >
          <CheckCircle className="h-4 w-4 text-green-500" />
          <span className="text-green-500 text-sm font-medium">100% Real Payment Screenshots</span>
        </motion.div>
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Payment Proof Gallery
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Real withdrawals from real users - hum sab ko pay karte hain! 💰
        </p>
      </div>

      {/* Stats Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass rounded-2xl p-4 mb-8 flex flex-wrap justify-center gap-6 md:gap-12"
      >
        <div className="text-center">
          <p className="text-2xl md:text-3xl font-bold text-primary">Rs 52M+</p>
          <p className="text-xs text-muted-foreground">Total Paid Out</p>
        </div>
        <div className="text-center">
          <p className="text-2xl md:text-3xl font-bold text-green-500">15,000+</p>
          <p className="text-xs text-muted-foreground">Successful Withdrawals</p>
        </div>
        <div className="text-center">
          <p className="text-2xl md:text-3xl font-bold text-yellow-500">24hrs</p>
          <p className="text-xs text-muted-foreground">Avg. Processing Time</p>
        </div>
      </motion.div>

      {/* Real Screenshot Proofs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        {realPaymentProofs.map((proof, index) => (
          <motion.div
            key={proof.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -5 }}
            onClick={() => setSelectedProof(selectedProof === proof.id ? null : proof.id)}
            className="glass rounded-xl overflow-hidden border border-border/50 hover:border-green-500/50 transition-all cursor-pointer group"
          >
            {/* Screenshot Image */}
            <div className="relative aspect-[9/16] overflow-hidden bg-background/50">
              <img 
                src={proof.image} 
                alt={`Payment to ${proof.name}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
              {/* Verified Badge */}
              <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-green-500 text-white text-[10px] font-medium">
                <CheckCircle className="h-3 w-3" />
                VERIFIED
              </div>
            </div>
            
            {/* Details */}
            <div className="p-2 bg-background/80">
              <p className="font-semibold text-foreground text-xs truncate">{proof.name}</p>
              <p className="text-lg font-bold text-green-500">Rs {proof.amount.toLocaleString()}</p>
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>{proof.date}</span>
                <span className="text-green-500">{proof.method}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <Button 
          size="lg"
          onClick={() => navigate("/payment-proofs")}
          className="btn-glow"
        >
          View All Payment Proofs
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>

      {/* Trust Message */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="text-center mt-6"
      >
        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
          <Shield className="h-4 w-4 text-primary" />
          Har payment verified hai - koi dhoka nahi! 🔒
        </p>
      </motion.div>
    </motion.div>
  );
};
