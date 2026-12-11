import { motion, AnimatePresence } from "framer-motion";
import { Wallet, TrendingUp, UserPlus, CheckCircle2, Sparkles, DollarSign } from "lucide-react";
import { useLiveNotifications, Notification } from "@/contexts/LiveNotificationsContext";

const NotificationIcon = ({ type }: { type: Notification["type"] }) => {
  switch (type) {
    case "withdraw":
      return <Wallet className="h-4 w-4" />;
    case "deposit":
      return <TrendingUp className="h-4 w-4" />;
    case "bonus":
      return <CheckCircle2 className="h-4 w-4" />;
    case "join":
      return <UserPlus className="h-4 w-4" />;
    case "earning":
      return <DollarSign className="h-4 w-4" />;
  }
};

const getNotificationMessage = (notification: Notification) => {
  switch (notification.type) {
    case "withdraw":
      return (
        <>
          got withdraw of <span className="font-bold text-primary">Rs {notification.amount?.toLocaleString()}</span> in {notification.paymentMethod} <span className="text-muted-foreground">(03***{notification.phoneEnd})</span>
        </>
      );
    case "deposit":
      return (
        <>
          deposited <span className="font-bold text-blue-500">Rs {notification.amount?.toLocaleString()}</span> and started earning
        </>
      );
    case "bonus":
      return (
        <>
          got <span className="font-bold text-amber-500">Rs {notification.amount?.toLocaleString()}</span> referral bonus from {notification.referrerName}
        </>
      );
    case "join":
      return "just joined the platform";
    case "earning":
      return (
        <>
          earned <span className="font-bold text-green-500">Rs {notification.amount?.toLocaleString()}</span> from assignment
        </>
      );
  }
};

const getNotificationColor = (type: Notification["type"]) => {
  switch (type) {
    case "withdraw":
      return "from-emerald-500 to-green-600";
    case "deposit":
      return "from-blue-500 to-indigo-600";
    case "bonus":
      return "from-amber-500 to-orange-600";
    case "join":
      return "from-purple-500 to-pink-600";
    case "earning":
      return "from-green-500 to-emerald-600";
  }
};

export function LiveNotifications() {
  const { notifications } = useLiveNotifications();

  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col gap-2 max-w-sm">
      <AnimatePresence mode="popLayout">
        {notifications.map((notification) => (
          <motion.div
            key={notification.id}
            initial={{ opacity: 0, x: -100, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              x: 0, 
              scale: notification.isBigAmount ? [1, 1.05, 1] : 1,
            }}
            exit={{ opacity: 0, x: -100, scale: 0.8 }}
            transition={{ 
              type: "spring", 
              stiffness: 600, 
              damping: 25, 
              duration: 0.3,
              scale: notification.isBigAmount ? { repeat: 2, duration: 0.3 } : undefined
            }}
            className="relative overflow-hidden"
          >
            {/* Celebratory glow effect for big amounts */}
            {notification.isBigAmount && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-400/30 via-amber-500/30 to-yellow-400/30 rounded-xl blur-sm"
                animate={{ 
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.02, 1]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 1.5,
                  ease: "easeInOut"
                }}
              />
            )}
            
            <div className={`relative bg-card/95 backdrop-blur-xl border rounded-xl p-3 pr-4 shadow-2xl flex items-center gap-3 ${
              notification.isBigAmount 
                ? "border-yellow-500/50 ring-2 ring-yellow-500/30" 
                : "border-border/50"
            }`}>
              <div className={`bg-gradient-to-br ${
                notification.isBigAmount 
                  ? "from-yellow-400 to-amber-600" 
                  : getNotificationColor(notification.type)
              } p-2.5 rounded-xl text-white shadow-lg ${notification.isBigAmount ? "animate-pulse" : ""}`}>
                {notification.isBigAmount ? (
                  <Sparkles className="h-4 w-4" />
                ) : (
                  <NotificationIcon type={notification.type} />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <p className="font-semibold text-sm text-foreground truncate">
                    {notification.name} <span className="text-muted-foreground font-normal">from</span> {notification.city}
                  </p>
                  {notification.isBigAmount && (
                    <motion.span
                      animate={{ rotate: [0, 15, -15, 0] }}
                      transition={{ repeat: Infinity, duration: 0.5 }}
                      className="text-yellow-500"
                    >
                      🎉
                    </motion.span>
                  )}
                </div>
                <p className={`text-xs font-medium ${notification.isBigAmount ? "text-yellow-600 dark:text-yellow-400" : "text-primary"}`}>
                  {getNotificationMessage(notification)}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    notification.isBigAmount ? "bg-yellow-500" : "bg-primary"
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${
                    notification.isBigAmount ? "bg-yellow-500" : "bg-primary"
                  }`}></span>
                </span>
                <span className="text-[10px] text-muted-foreground">now</span>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
