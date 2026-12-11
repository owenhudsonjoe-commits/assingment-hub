import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useRef } from "react";

// Celebratory sound for big withdrawals only
const playCelebratorySound = () => {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioContext = new AudioCtx();
    const frequencies = [523.25, 659.25, 783.99, 1046.50];
    
    frequencies.forEach((freq, index) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
      oscillator.type = "sine";
      
      const startTime = audioContext.currentTime + index * 0.08;
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.25, startTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.6);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.6);
    });
  } catch {
    console.log("Audio not available");
  }
};

export interface Notification {
  id: number;
  type: "withdraw" | "deposit" | "bonus" | "join" | "earning";
  name: string;
  amount?: number;
  city: string;
  paymentMethod?: "Easypaisa" | "JazzCash";
  phoneEnd?: string;
  isBigAmount?: boolean;
  referrerName?: string;
  timestamp: Date;
}

// 200+ Pakistani names
const PAKISTANI_NAMES = [
  "Ahmed", "Muhammad", "Ali", "Hassan", "Usman", "Bilal", "Imran", "Kamran",
  "Faisal", "Rizwan", "Shoaib", "Adeel", "Tariq", "Naveed", "Zubair", "Farhan",
  "Asad", "Waqar", "Kashif", "Junaid", "Danish", "Arslan", "Owais", "Hamza",
  "Saad", "Umar", "Talha", "Zain", "Abdullah", "Aamir", "Fahad", "Haris",
  "Fatima", "Ayesha", "Nadia", "Sana", "Zara", "Hira", "Mahnoor", "Nimra",
  "Amina", "Maryam", "Rabia", "Saba", "Kiran", "Bushra", "Anam", "Mehwish",
  "Rukhsar", "Sumera", "Noor", "Saima", "Lubna", "Alina", "Sidra", "Iqra",
];

const CITIES = [
  "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala",
  "Hyderabad", "Bahawalpur", "Sargodha", "Sukkur", "Abbottabad",
];

const REGULAR_WITHDRAW_AMOUNTS = [
  500, 700, 850, 1000, 1200, 1500, 1800, 2000, 2500, 3000, 3500, 4000, 5000
];

const BIG_WITHDRAW_AMOUNTS = [
  10000, 12000, 15000, 18000, 20000, 25000, 30000
];

const EARNING_AMOUNTS = [350, 450, 550, 700, 850, 1000, 1200, 1500, 2000, 2500, 3000];

const DEPOSIT_AMOUNTS = [1500, 3000, 5000, 10000, 20000, 30000];

const BONUS_AMOUNT = 500;

const PAYMENT_METHODS: ("Easypaisa" | "JazzCash")[] = ["Easypaisa", "JazzCash"];

const NOTIFICATION_TYPES: ("withdraw" | "deposit" | "bonus" | "join" | "earning")[] = [
  "withdraw", "withdraw", "withdraw",
  "earning", "earning", "earning", "earning",
  "deposit",
  "bonus",
  "join"
];

const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getRandomDigit = (): string => Math.floor(Math.random() * 10).toString();

const generateNotification = (id: number, isBig: boolean = false): Notification => {
  const timestamp = new Date();
  
  if (isBig) {
    return {
      id,
      type: "withdraw",
      name: getRandomItem(PAKISTANI_NAMES),
      amount: getRandomItem(BIG_WITHDRAW_AMOUNTS),
      city: getRandomItem(CITIES),
      paymentMethod: getRandomItem(PAYMENT_METHODS),
      phoneEnd: getRandomDigit(),
      isBigAmount: true,
      timestamp,
    };
  }

  const type = getRandomItem(NOTIFICATION_TYPES);
  const baseName = getRandomItem(PAKISTANI_NAMES);
  const city = getRandomItem(CITIES);

  switch (type) {
    case "withdraw":
      return {
        id,
        type: "withdraw",
        name: baseName,
        amount: getRandomItem(REGULAR_WITHDRAW_AMOUNTS),
        city,
        paymentMethod: getRandomItem(PAYMENT_METHODS),
        phoneEnd: getRandomDigit(),
        isBigAmount: false,
        timestamp,
      };
    case "earning":
      return {
        id,
        type: "earning",
        name: baseName,
        amount: getRandomItem(EARNING_AMOUNTS),
        city,
        isBigAmount: false,
        timestamp,
      };
    case "deposit":
      return {
        id,
        type: "deposit",
        name: baseName,
        amount: getRandomItem(DEPOSIT_AMOUNTS),
        city,
        isBigAmount: false,
        timestamp,
      };
    case "bonus":
      return {
        id,
        type: "bonus",
        name: baseName,
        amount: BONUS_AMOUNT,
        city,
        referrerName: getRandomItem(PAKISTANI_NAMES),
        isBigAmount: false,
        timestamp,
      };
    case "join":
      return {
        id,
        type: "join",
        name: baseName,
        city,
        isBigAmount: false,
        timestamp,
      };
  }
};

interface LiveNotificationsContextType {
  notifications: Notification[];
  allNotifications: Notification[];
}

const LiveNotificationsContext = createContext<LiveNotificationsContextType | undefined>(undefined);

export function LiveNotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [allNotifications, setAllNotifications] = useState<Notification[]>([]);
  const nextIdRef = useRef(0);
  const timeoutsRef = useRef<number[]>([]);

  const addNotification = useCallback((isBig: boolean = false) => {
    const newNotification = generateNotification(++nextIdRef.current, isBig);

    // Add to popup notifications (max 3)
    setNotifications((prevNotifs) => [newNotification, ...prevNotifs.slice(0, 2)]);

    // Add to all notifications history (max 50)
    setAllNotifications((prevAll) => [newNotification, ...prevAll.slice(0, 49)]);

    if (newNotification.isBigAmount) {
      playCelebratorySound();
    }

    // Remove popup after timeout
    const timeoutId = window.setTimeout(() => {
      setNotifications((prevNotifs) => prevNotifs.filter((n) => n.id !== newNotification.id));
    }, newNotification.isBigAmount ? 12000 : 8000);
    timeoutsRef.current.push(timeoutId);
  }, []);

  useEffect(() => {
    // Generate initial history with unique monotonic IDs
    const initialHistory = Array.from({ length: 10 }, () => generateNotification(++nextIdRef.current));
    setAllNotifications(initialHistory);

    // Show first notification
    addNotification(false);

    // Schedule regular notifications (10-20 seconds)
    const regularInterval = setInterval(() => {
      addNotification(false);
    }, 12000);

    // Schedule big notifications (2-3 minutes)
    const bigInterval = setInterval(() => {
      addNotification(true);
    }, 150000);

    return () => {
      clearInterval(regularInterval);
      clearInterval(bigInterval);
      timeoutsRef.current.forEach((id) => clearTimeout(id));
      timeoutsRef.current = [];
    };
  }, [addNotification]);

  return (
    <LiveNotificationsContext.Provider value={{ notifications, allNotifications }}>
      {children}
    </LiveNotificationsContext.Provider>
  );
}

export function useLiveNotifications() {
  const context = useContext(LiveNotificationsContext);
  if (context === undefined) {
    throw new Error("useLiveNotifications must be used within a LiveNotificationsProvider");
  }
  return context;
}
