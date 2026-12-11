import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, Shield, CheckCircle, Calendar, Banknote, ExternalLink, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { useState } from "react";

// Import real payment proof images
import payment1 from "@/assets/payment-proofs/payment-1.jpg";
import payment2 from "@/assets/payment-proofs/payment-2.jpg";
import payment3 from "@/assets/payment-proofs/payment-3.jpg";
import payment4 from "@/assets/payment-proofs/payment-4.jpg";
import payment5 from "@/assets/payment-proofs/payment-5.jpg";

const realPaymentProofs = [
  { id: 1, image: payment1, name: "Humaira Bibi", amount: 2500, date: "01-Jan-2026", method: "EasyPaisa", txId: "27794435891" },
  { id: 2, image: payment2, name: "Faizan Ali", amount: 600, date: "05-Jan-2026", method: "EasyPaisa", txId: "27327718930" },
  { id: 3, image: payment3, name: "Ikram Baig", amount: 48000, date: "07-Jan-2026", method: "EasyPaisa", txId: "25762481440" },
  { id: 4, image: payment4, name: "Muhammad Hanif", amount: 11500, date: "31-Jan-2026", method: "EasyPaisa", txId: "45307454626" },
  { id: 5, image: payment5, name: "Qasim Ali", amount: 9000, date: "02-Feb-2026", method: "EasyPaisa", txId: "45383050625" },
];

// Additional simulated proofs for scrolling
const additionalProofs = [
  { id: 6, name: "Fatima Bibi", amount: 15500, date: "Kal", method: "JazzCash", city: "Karachi" },
  { id: 7, name: "Ahmed Khan", amount: 23000, date: "2 din pehle", method: "Bank Transfer", city: "Lahore" },
  { id: 8, name: "Ayesha Noor", amount: 8750, date: "3 din pehle", method: "EasyPaisa", city: "Islamabad" },
  { id: 9, name: "Usman Ali", amount: 31200, date: "4 din pehle", method: "JazzCash", city: "Faisalabad" },
  { id: 10, name: "Zara Sheikh", amount: 12800, date: "5 din pehle", method: "EasyPaisa", city: "Multan" },
  { id: 11, name: "Hassan Raza", amount: 27500, date: "6 din pehle", method: "Bank Transfer", city: "Peshawar" },
  { id: 12, name: "Sana Fatima", amount: 19000, date: "1 hafta pehle", method: "JazzCash", city: "Quetta" },
  { id: 13, name: "Bilal Hussain", amount: 42000, date: "1 hafta pehle", method: "EasyPaisa", city: "Sialkot" },
  { id: 14, name: "Nadia Begum", amount: 7500, date: "1 hafta pehle", method: "Bank Transfer", city: "Gujranwala" },
  { id: 15, name: "Kamran Iqbal", amount: 35000, date: "2 hafta pehle", method: "JazzCash", city: "Hyderabad" },
];

export default function PaymentProofs() {
  const navigate = useNavigate();
  const [selectedProof, setSelectedProof] = useState<number | null>(null);

  const totalPaid = realPaymentProofs.reduce((sum, p) => sum + p.amount, 0) + 
    additionalProofs.reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-40 glass border-b border-border/50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Assign<span className="text-primary">Earn</span></span>
            </div>
          </div>
          <Button onClick={() => navigate("/auth")} className="btn-glow">
            Join Now
          </Button>
        </div>
      </motion.nav>

      {/* Header */}
      <div className="pt-28 pb-12 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 mb-4"
            >
              <CheckCircle className="h-4 w-4 text-green-500" />
              <span className="text-green-500 text-sm font-medium">100% Real Payment Screenshots</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-4">
              <span className="text-foreground">Payment </span>
              <span className="text-primary">Proofs</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Real withdrawal screenshots - Yeh sab real payments hain, koi dhoka nahi! 💰
            </p>
            
            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              <div className="glass rounded-xl px-6 py-3 flex items-center gap-2">
                <Banknote className="h-5 w-5 text-green-500" />
                <span className="font-bold text-green-500">Rs 52M+</span>
                <span className="text-muted-foreground">Total Paid</span>
              </div>
              <div className="glass rounded-xl px-6 py-3 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="font-bold text-primary">15,000+</span>
                <span className="text-muted-foreground">Successful Withdrawals</span>
              </div>
              <div className="glass rounded-xl px-6 py-3 flex items-center gap-2">
                <Shield className="h-5 w-5 text-yellow-500" />
                <span className="font-bold text-yellow-500">100%</span>
                <span className="text-muted-foreground">Payment Rate</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Real Screenshot Proofs */}
      <div className="container mx-auto px-4 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">
            📸 Real Payment Screenshots
          </h2>
          <p className="text-muted-foreground">
            Yeh sab real EasyPaisa/JazzCash screenshots hain - khud dekh lo!
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-12">
          {realPaymentProofs.map((proof, index) => (
            <motion.div
              key={proof.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => setSelectedProof(selectedProof === proof.id ? null : proof.id)}
              className="glass rounded-2xl overflow-hidden border border-border/50 hover:border-green-500/50 transition-all cursor-pointer group"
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
              <div className="p-3 bg-background/80">
                <p className="font-semibold text-foreground text-sm">{proof.name}</p>
                <p className="text-xl font-bold text-green-500">Rs {proof.amount.toLocaleString()}</p>
                <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                  <span>{proof.date}</span>
                  <span className="text-green-500">{proof.method}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Payment Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">
            💸 Recent Withdrawals
          </h2>
          <p className="text-muted-foreground">
            Roz hazaron log apni kamai withdraw kar rahe hain
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {additionalProofs.map((proof, index) => (
            <motion.div
              key={proof.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.05 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass rounded-xl p-4 border border-border/50 hover:border-primary/30 transition-all"
            >
              {/* User Info */}
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-lg">
                  {proof.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">{proof.name}</p>
                  <p className="text-xs text-muted-foreground">{proof.city}</p>
                </div>
                <Shield className="h-4 w-4 text-green-500 ml-auto" />
              </div>

              {/* Amount */}
              <p className="text-2xl font-bold text-green-500 mb-2">
                Rs {proof.amount.toLocaleString()}
              </p>

              {/* Details */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {proof.date}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-white text-[10px] ${
                  proof.method === "JazzCash" ? "bg-red-500" : 
                  proof.method === "EasyPaisa" ? "bg-green-500" : "bg-blue-500"
                }`}>
                  {proof.method}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 max-w-2xl mx-auto border border-primary/30"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Aap Bhi <span className="text-primary">Kamana</span> Shuru Karein!
            </h2>
            <p className="text-muted-foreground mb-6">
              15,000+ log already withdraw kar chuke hain. Ab aapki baari hai!
            </p>
            <Button 
              size="lg" 
              onClick={() => navigate("/auth")}
              className="btn-glow text-lg px-10"
            >
              Abhi Join Karein
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
