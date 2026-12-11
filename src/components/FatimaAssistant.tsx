import { useState, useCallback, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Sparkles, Minimize2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { isSupabaseConfigured } from "@/integrations/supabase/client";

type Message = { role: "user" | "assistant"; content: string };

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL ?? ""}/functions/v1/fatima-assistant`;

function getLocalFatimaReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes("join") || q.includes("account") || q.includes("signup")) {
    return "Join karna bohat asaan hai! 😊\n1. Auth page par ja kar apna account banayein\n2. Plans page se apna pasandeeda plan select karein\n3. Deposit complete karke screenshot upload karein\n4. Assignments milna shuru ho jayengi!";
  }
  if (q.includes("plan") || q.includes("best") || q.includes("deposit")) {
    return "Hamare paas Rs 500 se Rs 10,000 tak ke plans hain, aur Super Duper Plan (Rs 1,500) sab se zyada popular hai jis mein daily Rs 1,700–2,100 tak earn hota hai! 🌟";
  }
  if (q.includes("withdraw") || q.includes("nikal") || q.includes("minimum") || q.includes("payment")) {
    return "Minimum withdrawal Rs 100 hai aur aap EasyPaisa, JazzCash ya kisi bhi Bank account mein withdraw kar sakte hain! 💸";
  }
  if (q.includes("referral") || q.includes("code") || q.includes("share") || q.includes("dost")) {
    return "Referrals page se apna referral code copy karke doston ko share karein — har signup aur deposit par Rs 500 bonus milta hai! 🎁";
  }
  if (q.includes("earn") || q.includes("kamay") || q.includes("assignment") || q.includes("submit")) {
    return "Daily assignments complete karke upload karein — approval ke foran baad earning aapke balance mein add ho jati hai! 📈";
  }
  return "Assalam-o-Alaikum! Aap Dashboard se Plans, Assignments, Rewards aur Withdraw sab kuch manage kar sakte hain. Kisi specific page ke baare mein poochna ho to zaroor batayein! 😊";
}

// Page-specific guidance messages
const pageGuidance: Record<string, { greeting: string; questions: string[] }> = {
  "/": {
    greeting: "Assalam-o-Alaikum! Main Fatima hun. Yeh AssignEarn ka home page hai - yahan se aap plans dekh sakte hain aur join kar sakte hain! 🏠",
    questions: ["Kaise join karun?", "Plans kya hain?", "Kitna earn hoga?"],
  },
  "/dashboard": {
    greeting: "Assalam-o-Alaikum! Yeh aapka Dashboard hai - yahan aap apni earnings, assignments aur referrals dekh sakte hain! 📊",
    questions: ["Assignment kaise submit karun?", "Withdraw kaise karun?", "Referral bonus kaise milega?"],
  },
  "/plans": {
    greeting: "Assalam-o-Alaikum! Yeh Plans page hai - yahan se apna earning plan select karein! 💰",
    questions: ["Konsa plan best hai?", "Deposit kaise karun?", "Daily kitna earn hoga?"],
  },
  "/assignments": {
    greeting: "Assalam-o-Alaikum! Yeh Assignments page hai - yahan aapke assignments hain jo complete karne hain! 📝",
    questions: ["Assignment kaise complete karun?", "Deadline kab tak hai?", "Earning kab milegi?"],
  },
  "/withdraw": {
    greeting: "Assalam-o-Alaikum! Yeh Withdraw page hai - yahan se apni earnings withdraw karein! 💸",
    questions: ["Minimum withdraw kitna hai?", "Kitne din lagte hain?", "Account details kaise dun?"],
  },
  "/referrals": {
    greeting: "Assalam-o-Alaikum! Yeh Referrals page hai - dost ko invite karein aur bonus kamayein! 👥",
    questions: ["Referral bonus kitna hai?", "Code kaise share karun?", "Bonus kab milega?"],
  },
  "/earnings": {
    greeting: "Assalam-o-Alaikum! Yeh Earnings page hai - yahan apni total earnings dekh sakte hain! 📈",
    questions: ["Total kitna kamaya?", "Aaj kitna mila?", "History kahan hai?"],
  },
  "/faq": {
    greeting: "Assalam-o-Alaikum! Yeh FAQ page hai - yahan common sawalat ke jawab hain! ❓",
    questions: ["Support kaise contact karun?", "Account issue hai", "Payment nahi mili"],
  },
};

const defaultGuidance = {
  greeting: "Assalam-o-Alaikum! Main Fatima hun, AssignEarn ki assistant. Kaise madad kar sakti hun aaj? 😊",
  questions: ["Kaise join karun?", "Plans kya hain?", "Kitna earn kar sakta hun?", "Withdraw kaise karun?"],
};

export function FatimaAssistant() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [currentPath, setCurrentPath] = useState(location.pathname);
  
  const getGuidance = (path: string) => pageGuidance[path] || defaultGuidance;
  
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: getGuidance(location.pathname).greeting,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Update greeting when page changes
  useEffect(() => {
    if (location.pathname !== currentPath) {
      setCurrentPath(location.pathname);
      const guidance = getGuidance(location.pathname);
      setMessages([{ role: "assistant", content: guidance.greeting }]);
    }
  }, [location.pathname, currentPath]);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Hide tooltip after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const streamChat = useCallback(
    async (userMessages: Message[]) => {
      if (!isSupabaseConfigured) {
        const lastUserMsg = [...userMessages].reverse().find((m) => m.role === "user")?.content || "";
        await new Promise((r) => setTimeout(r, 450));
        const reply = getLocalFatimaReply(lastUserMsg);
        setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
        return;
      }

      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: userMessages }),
      });

      if (!resp.ok || !resp.body) {
        throw new Error("Failed to start stream");
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = "";
      let assistantContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });

        let newlineIndex: number;
        while ((newlineIndex = textBuffer.indexOf("\n")) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);

          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (line.startsWith(":") || line.trim() === "") continue;
          if (!line.startsWith("data: ")) continue;

          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;

          try {
            const parsed = JSON.parse(jsonStr);
            const content = parsed.choices?.[0]?.delta?.content as string | undefined;
            if (content) {
              assistantContent += content;
              setMessages((prev) => {
                const last = prev[prev.length - 1];
                if (last?.role === "assistant" && prev.length > 1) {
                  return prev.map((m, i) =>
                    i === prev.length - 1 ? { ...m, content: assistantContent } : m
                  );
                }
                return [...prev, { role: "assistant", content: assistantContent }];
              });
            }
          } catch {
            textBuffer = line + "\n" + textBuffer;
            break;
          }
        }
      }
    },
    []
  );

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isLoading) return;

    const userMsg: Message = { role: "user", content: messageText };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      await streamChat([...messages, userMsg]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Maaf karna, kuch masla ho gaya. Phir se try karo." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Avatar Button - Vertically Centered on Right Side */}
      <motion.div
        className="fixed right-4 top-1/2 -translate-y-1/2 z-50"
        initial={{ scale: 0, x: 100 }}
        animate={{ 
          scale: isMinimized ? 0.6 : 1, 
          x: 0,
          opacity: isMinimized ? 0.7 : 1
        }}
        whileHover={{ scale: isMinimized ? 0.7 : 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 200, damping: 15 }}
      >
        {/* Tooltip */}
        <AnimatePresence>
          {showTooltip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.8 }}
              className="absolute right-20 top-1/2 -translate-y-1/2 bg-card border border-border rounded-xl px-4 py-2 shadow-xl whitespace-nowrap"
            >
              <p className="text-sm font-medium">Salam! Koi sawal hai? 👋</p>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45 w-3 h-3 bg-card border-r border-t border-border"></div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Avatar Button */}
        <motion.button
          onClick={() => {
            if (isMinimized) {
              setIsMinimized(false);
            } else {
              setIsOpen(!isOpen);
            }
            setShowTooltip(false);
          }}
          className="relative h-20 w-20 rounded-full overflow-hidden shadow-2xl border-3 border-pink-400/60 hover:border-pink-400 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={{ 
            y: [0, -8, 0],
          }}
          transition={{
            y: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          {/* Avatar Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
            {/* Islamic Muslimah Avatar */}
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Background Circle */}
              <circle cx="50" cy="50" r="50" fill="url(#bgGradient)" />
              
              {/* Gradients */}
              <defs>
                <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d1fae5" />
                  <stop offset="100%" stopColor="#a7f3d0" />
                </linearGradient>
                <linearGradient id="hijabGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#059669" />
                  <stop offset="50%" stopColor="#047857" />
                  <stop offset="100%" stopColor="#065f46" />
                </linearGradient>
                <linearGradient id="hijabInner" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="abayaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1f2937" />
                  <stop offset="50%" stopColor="#111827" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="skinGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fde7d9" />
                  <stop offset="100%" stopColor="#fcd5c5" />
                </linearGradient>
                <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              
              {/* Hijab - Outer layer covering head and draping */}
              <ellipse cx="50" cy="38" rx="32" ry="28" fill="url(#hijabGradient)" />
              
              {/* Hijab - Draping down covering shoulders and chest */}
              <path d="M 18 38 Q 10 55 15 85 L 25 100 L 10 100 L 5 85 Q 0 55 18 38" fill="url(#hijabGradient)" />
              <path d="M 82 38 Q 90 55 85 85 L 75 100 L 90 100 L 95 85 Q 100 55 82 38" fill="url(#hijabGradient)" />
              
              {/* Hijab - Front drape covering chest modestly */}
              <path d="M 25 50 Q 20 65 22 90 L 35 100 L 20 100 L 15 90 Q 12 65 22 50" fill="url(#hijabInner)" />
              <path d="M 75 50 Q 80 65 78 90 L 65 100 L 80 100 L 85 90 Q 88 65 78 50" fill="url(#hijabInner)" />
              
              {/* Abaya/Modest dress */}
              <path d="M 35 75 Q 42 68 50 66 Q 58 68 65 75 L 70 100 L 30 100 Z" fill="url(#abayaGradient)" />
              
              {/* Hijab inner frame - tighter around face */}
              <ellipse cx="50" cy="40" rx="18" ry="17" fill="url(#hijabInner)" />
              
              {/* Face - oval shape */}
              <ellipse cx="50" cy="43" rx="14" ry="15" fill="url(#skinGradient)" />
              
              {/* Hijab fold details */}
              <path d="M 32 35 Q 38 32 44 36" stroke="#047857" strokeWidth="0.6" fill="none" opacity="0.4" />
              <path d="M 56 36 Q 62 32 68 35" stroke="#047857" strokeWidth="0.6" fill="none" opacity="0.4" />
              
              {/* Subtle rosy cheeks */}
              <ellipse cx="40" cy="47" rx="3" ry="2" fill="#fca5a5" opacity="0.25" />
              <ellipse cx="60" cy="47" rx="3" ry="2" fill="#fca5a5" opacity="0.25" />
              
              {/* Eyes - gentle and kind */}
              <ellipse cx="44" cy="41" rx="3" ry="2.2" fill="white" />
              <ellipse cx="56" cy="41" rx="3" ry="2.2" fill="white" />
              <circle cx="44" cy="41" r="1.6" fill="#3d2314" />
              <circle cx="56" cy="41" r="1.6" fill="#3d2314" />
              <circle cx="43.5" cy="40.5" r="0.5" fill="white" />
              <circle cx="55.5" cy="40.5" r="0.5" fill="white" />
              
              {/* Eyebrows - natural */}
              <path d="M 41 37 Q 44 35.5 47 37" stroke="#4a3728" strokeWidth="0.9" fill="none" />
              <path d="M 53 37 Q 56 35.5 59 37" stroke="#4a3728" strokeWidth="0.9" fill="none" />
              
              {/* Nose - subtle */}
              <path d="M 50 43 L 49 47 Q 50 48 51 47" stroke="#e8c4b8" strokeWidth="0.7" fill="none" />
              
              {/* Lips - gentle smile */}
              <path d="M 46 52 Q 50 55 54 52" stroke="#c9626a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              <path d="M 47 51.5 Q 50 53 53 51.5" fill="#e88b8b" />
              
              {/* Hijab pin - gold crescent and star */}
              <circle cx="32" cy="45" r="3" fill="url(#goldAccent)" />
              <path d="M 31 44 Q 29 45 31 46 Q 32 45 31 44" fill="#fef3c7" />
              <circle cx="33" cy="44" r="0.8" fill="#fef3c7" />
              
              {/* Subtle pattern on hijab */}
              <circle cx="22" cy="60" r="1" fill="#047857" opacity="0.3" />
              <circle cx="78" cy="60" r="1" fill="#047857" opacity="0.3" />
              <circle cx="20" cy="75" r="1" fill="#047857" opacity="0.3" />
              <circle cx="80" cy="75" r="1" fill="#047857" opacity="0.3" />
            </svg>
          </div>
          
          {/* Sparkle Effect */}
          <motion.div
            className="absolute -top-1 -right-1"
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="h-5 w-5 text-yellow-400 drop-shadow-lg" />
          </motion.div>

          {/* Second Sparkle */}
          <motion.div
            className="absolute bottom-0 -left-1"
            animate={{ rotate: -360, scale: [1, 1.3, 1] }}
            transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          >
            <Sparkles className="h-4 w-4 text-pink-400 drop-shadow-lg" />
          </motion.div>

          {/* Close Icon Overlay when open */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-background/90 flex items-center justify-center backdrop-blur-sm"
              >
                <X className="h-7 w-7 text-foreground" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
        
        {/* Pulse Ring */}
        {!isOpen && (
          <>
            <span className="absolute inset-0 rounded-full animate-ping bg-primary/30"></span>
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-background"></span>
          </>
        )}
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed right-24 top-1/2 -translate-y-1/2 z-50 w-[350px] sm:w-[400px] h-[500px] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-accent p-4 text-primary-foreground">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold">Fatima</h3>
                    <p className="text-xs opacity-90">AssignEarn Assistant</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-primary-foreground hover:bg-white/20"
                    onClick={() => {
                      setIsMinimized(true);
                      setIsOpen(false);
                    }}
                  >
                    <Minimize2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-primary-foreground hover:bg-white/20"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.role === "assistant" && (
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Bot className="h-4 w-4 text-primary" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-muted text-foreground rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                    {msg.role === "user" && (
                      <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <User className="h-4 w-4 text-accent" />
                      </div>
                    )}
                  </motion.div>
                ))}
                {isLoading && messages[messages.length - 1]?.role === "user" && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-2 items-center"
                  >
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Bot className="h-4 w-4 text-primary" />
                    </div>
                    <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3">
                      <div className="flex items-center gap-1">
                        <motion.span
                          className="w-2 h-2 bg-primary/60 rounded-full"
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                        />
                        <motion.span
                          className="w-2 h-2 bg-primary/60 rounded-full"
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                        />
                        <motion.span
                          className="w-2 h-2 bg-primary/60 rounded-full"
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-muted-foreground mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {getGuidance(currentPath).questions.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="text-xs bg-muted hover:bg-muted/80 px-3 py-1.5 rounded-full transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-border">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-2"
              >
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Apna sawal likhein..."
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
