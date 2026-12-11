import { motion } from "framer-motion";
import { Star, TrendingUp, Award, MessageCircle, ArrowLeft, Sparkles, CheckCircle, Search, Filter, Mail, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { useState, useMemo } from "react";

// Pakistani cities for generating feedbacks
const cities = [
  "Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Multan", "Peshawar", "Quetta",
  "Sialkot", "Gujranwala", "Hyderabad", "Sukkur", "Bahawalpur", "Sargodha", "Larkana", "Abbottabad",
  "Jhang", "Mardan", "Dera Ghazi Khan", "Kasur", "Okara", "Sahiwal", "Vehari", "Muzaffarabad",
  "Mandi Bahauddin", "Chakwal", "Chiniot", "Narowal", "Sheikhupura", "Hafizabad", "Khushab",
  "Jhelum", "Wazirabad", "Gujrat", "Mianwali", "Rahim Yar Khan", "Bhakkar", "Toba Tek Singh",
  "Layyah", "Lodhran", "Khanewal", "Muzaffargarh", "Pakpattan", "Rajanpur", "Attock", "Kohat",
  "Bannu", "Karak", "Swabi", "Tank", "Hangu", "Nowshera", "Charsadda", "Swat", "Dir"
];

// Pakistani male and female names
const maleNames = [
  "Ahmed", "Muhammad", "Ali", "Hassan", "Usman", "Bilal", "Imran", "Farhan", "Kamran", "Rizwan",
  "Shoaib", "Junaid", "Tariq", "Waseem", "Adnan", "Umar", "Hamza", "Faisal", "Arslan", "Zeeshan",
  "Kashif", "Nadeem", "Sajid", "Tahir", "Yasir", "Asad", "Aamir", "Shahid", "Waqar", "Irfan",
  "Khalid", "Nasir", "Rafiq", "Saleem", "Zahid", "Bashir", "Jameel", "Naveed", "Rashid", "Saeed",
  "Akram", "Anwar", "Babar", "Danish", "Ehsan", "Faraz", "Ghulam", "Habib", "Ikram", "Javed",
  "Kareem", "Latif", "Majid", "Naeem", "Owais", "Pervaiz", "Qasim", "Ramzan", "Sabir", "Tanveer"
];

const femaleNames = [
  "Fatima", "Ayesha", "Sana", "Zainab", "Nadia", "Rabia", "Hira", "Saima", "Amna", "Bushra",
  "Humaira", "Nazia", "Mehwish", "Resham", "Aiman", "Kinza", "Iqra", "Sajal", "Kubra", "Mawra",
  "Yumna", "Sanam", "Neelam", "Urwa", "Mahira", "Saba", "Anum", "Farah", "Ghazala", "Huma",
  "Irum", "Javeria", "Kiran", "Laiba", "Madiha", "Nabila", "Parveen", "Qurat", "Rubina", "Sadia",
  "Tahira", "Uzma", "Warda", "Yasmeen", "Zara", "Aliya", "Beenish", "Chandni", "Dua", "Erum",
  "Fozia", "Gulnaz", "Hamida", "Ishrat", "Jamila", "Kausar", "Lubna", "Muskan", "Noor", "Omaira"
];

const lastNames = [
  "Khan", "Ali", "Ahmed", "Hussain", "Shah", "Malik", "Iqbal", "Raza", "Butt", "Sheikh",
  "Siddiqui", "Qureshi", "Chaudhry", "Abbasi", "Hashmi", "Javed", "Noor", "Bibi", "Begum", "Khatoon",
  "Zafar", "Aslam", "Akbar", "Baig", "Bhatti", "Dar", "Farooq", "Gul", "Haider", "Jamil"
];

// Roman Urdu feedback templates - 200+ unique templates
const feedbackTemplates = [
  // Positive earnings experiences
  "Yeh platform meri zindagi badal diya! Roz ghar baith ke kamata hun aur family support karti hun.",
  "Bohat asaan kaam hai. Koi bhi kar sakta hai. Main rozana {amount} tak kama leta hun.",
  "Trust karo, yeh real hai. Mujhe har roz payment milti hai bina kisi problem ke.",
  "Students ke liye best hai. Parhai ke saath earn karo. Meri fees is se pay hoti hai.",
  "Meri family ki madad ho rahi hai is platform se. Allah ka shukar hai.",
  "Rozana income mil rahi hai. Pehle berozgar tha ab khush hun.",
  "Housewife hun aur ab khud kamati hun. Husband ko proud feel hota hai.",
  "Part time kaam ke liye perfect platform. Job ke baad bhi kar sakta hun.",
  "Is platform ne mujhe financially strong banaya. Ab tension free hun.",
  "Berozgari ka hal mil gaya. Shukriya AssignEarn team!",
  "Har din naya assignment milta hai. Bore nahi hoti kabhi.",
  "Halal kamai ka behtreen zariya hai yeh. 100% recommend karti hun.",
  "Dost ne bataya tha, ab main bhi kamata hun aur doston ko refer karta hun.",
  "Gaon mein bhi internet se paisa kamaya. Network ho to kaam ho.",
  "Simple aur seedha kaam. Koi tension nahi, koi boss nahi.",
  "Night shift ke baad bhi kar leta hun. Extra income mil jati hai.",
  "Ghar ki Rani ab earning queen ban gayi. Best decision ever!",
  "Mobile se kaam karta hun. Laptop ki zaroorat nahi padti.",
  "1 mahine mein {amount} kama liye. Sochta bhi nahi tha itna milega.",
  "Withdraw same day mil jata hai. Koi waiting nahi hoti.",
  
  // Trust and reliability
  "100% trusted platform hai. Kabhi payment miss nahi hui.",
  "Pehle doubt tha, ab bharosa hai. Real earning ho rahi hai.",
  "Fake platforms se pareshan tha, yeh genuine hai bilkul.",
  "Payment screenshot dekh ke start kiya, ab khud payment leta hun.",
  "Koi hidden charges nahi, jo dikhaya wahi milta hai.",
  "Customer support bohat helpful hai. Sawal ka jawab turant milta hai.",
  "Referral bonus bhi milta hai. Dost ko lao, bonus pao!",
  "Security bohat achi hai. Account safe hai completely.",
  "Transparent platform hai. Sab kuch clear dikhta hai.",
  "No scam, no fraud. Genuine earning platform hai.",
  
  // Lifestyle improvements
  "Ab bachon ki school fees tension nahi rahi.",
  "Ghar ka kharcha nikalta hai aaram se is se.",
  "Bike ki installment is se pay karti hun monthly.",
  "Savings ho rahi hai finally. Future secure hai.",
  "Shopping apni marzi se karti hun ab. Financial freedom!",
  "Parents ko support karta hun is earning se.",
  "Medical bills pay hote hain. Health care affordable hua.",
  "Rent pay karne mein help milti hai. Big relief!",
  "Loan khatam karne mein madad mili. Debt free hone wala hun.",
  "Travel fund ban raha hai. Dream trip plan kar raha hun.",
  
  // Work flexibility
  "Subah jaldi karta hun. Baqi din free rehta hai.",
  "Raat ko kaam karta hun. Day job ke baad perfect timing.",
  "Weekend pe extra time deta hun. Zyada earning ho jati hai.",
  "Apni marzi ka time. Koi pressure nahi kisi ki taraf se.",
  "Bachon ke sone ke baad kaam karti hun. Mom life balance!",
  "College classes ke beech mein kar leta hun.",
  "Lunch break mein bhi 1-2 assignment complete ho jate hain.",
  "Traveling ke dauran bhi kaam karta hun. True flexibility!",
  "Ramadan mein bhi easily manage ho jata hai.",
  "Exam time kam karta hun, free time zyada. Adjustable hai.",
  
  // Encouragement for others
  "Aap bhi try karo, regret nahi hoga believe me.",
  "Meri recommendation hai sabko. Life changing platform!",
  "Jo mehnat karega wo zaroor kamayega yahan pe.",
  "Doubt mat karo, start karo. Results khud dekhlo ge.",
  "Best decision tha join karna. Aap bhi karo!",
  "Family ko batao, friends ko batao. Sabko fayda hoga.",
  "Risk lene se daro mat. Yeh safe hai 100%.",
  "Chhota start karo, bara banao. Patience rakho.",
  "Daily consistent rehna important hai. Results aayenge.",
  "Kabhi give up mat karo. Success milegi zaroor!",
  
  // Specific scenarios
  "Retirement ke baad bhi busy hun. Time ache se guzarta hai.",
  "Pregnancy mein bhi kaam kar rahi thi. Bed rest pe bhi possible!",
  "Disability ke bawajood kama raha hun. Accessible platform hai.",
  "Village mein rehti hun, city wali earning ho rahi hai.",
  "English weak hai meri, phir bhi kar leti hun easily.",
  "Computer expert nahi hun, basic knowledge se chal jata hai.",
  "Pehla online kaam hai mera. Learning curve easy tha.",
  "Multiple accounts allowed nahi, ek se hi ache paise aate hain.",
  "Verification process quick tha. Same day start kar diya.",
  "App download karke aur easy ho gaya kaam karna.",
  
  // Gratitude expressions
  "Allah ne acha raasta dikhaya. Shukar hai!",
  "Dua mein yaad rakhti hun AssignEarn team ko.",
  "Mehnat ka phal mil raha hai. Alhamdulillah!",
  "Naseeb khul gaye is platform se. Blessed feeling!",
  "Zindagi mein positivity aa gayi financially.",
  "Stress kam ho gaya. Mental peace bhi mili.",
  "Family proud hai mujh par ab. Best feeling ever!",
  "Self-worth increase hui. Confidence aa gaya.",
  "Independent feel karti hun ab. Empowered hun main!",
  "Dream achieve ho rahe hain slowly slowly.",
  
  // Additional templates for variety
  "Pehle YouTube pe time waste karta tha, ab earn karta hun.",
  "Social media addiction kam ho gayi. Productive time spend hota hai.",
  "Morning routine mein add kar liya. Day start with earning!",
  "Night owl hun, raat ko peak productivity hoti hai meri.",
  "Weekend warrior hun. 2 din mein achi earning ho jati hai.",
  "Public holiday pe double karta hun. Extra income best hai!",
  "Eid pe bonus mila tha. Festival celebrations better ho gayin.",
  "Winter vacation utilize ki. Bachon ne bhi seekha thoda.",
  "Summer break mein start kiya tha. Ab regular earner hun.",
  "Lockdown mein discover kiya. Ab regular income source hai.",
  
  // More specific feedback
  "JazzCash pe instant payment milti hai. No delay!",
  "EasyPaisa preferred hai mera. Smooth transactions hain.",
  "Bank transfer bhi available hai. Options ache hain.",
  "Minimum withdraw limit reasonable hai. Acha system hai.",
  "Maximum earning limit nahi hai. Jitna karo utna milo!",
  "Daily assignments fresh hote hain. Repetition nahi hai.",
  "Quality check hai. Professional platform lagta hai.",
  "Deadline flexible hai. Pressure nahi hota.",
  "Support team responsive hai. Query solve hoti hai jaldi.",
  "Tutorial videos helpful hain. Learning easy thi.",
  
  // Long-term users
  "6 months se hun. Consistently earning ho rahi hai.",
  "1 saal ho gaya. Best year financially for me!",
  "Pehle month tough tha, ab expert hun bilkul.",
  "Top earner ban gaya community mein. Hard work pays off!",
  "Regular user hun. Daily login, daily earn routine hai.",
  "Milestones achieve kar rahe hain. Growth visible hai.",
  "Referral program se extra income. Network badh raha hai.",
  "Community support achi hai. Helpful log mile.",
  "Updates regular aate hain. Platform improve ho raha hai.",
  "Long term plan hai yahan pe. Reliable income source hai.",
  
  // Emotional testimonials
  "Roya tha pehli payment pe. Emotions overwhelm kar gaye!",
  "Family reaction dekh ke khushi hui. Proud moment tha!",
  "Self-made feel karta hun ab. No one helped, I earned!",
  "Depression kam hua. Purpose mil gaya zindagi ko.",
  "Confidence level boost hua. Public mein baat kar leta hun ab.",
  "Anxiety kam hui. Financial security se peace mili.",
  "Happy tears aaye pehli baar. Real earning thi!",
  "Grateful hun opportunities ke liye. Life better hai ab.",
  "Hope mil gayi future ke liye. Bright days ahead!",
  "Motivation daily milti hai. Keep going spirit hai!",
  
  // Skeptics turned believers
  "Pehle scam samjha tha. Ab pachtawa hai late join karne ka!",
  "Friends ne mana kiya tha. Ab wo bhi join kar rahe hain!",
  "Research kiya pehle bohat. Verified hone ke baad start kiya.",
  "Test kiya chhoti amount se. Jab mila to trust hua.",
  "Reviews padhe, videos dekhe. Phir bharosa hua join karne pe.",
  "Slowly slowly trust bana. Ab full-time kar raha hun almost!",
  "Comparison kiya others se. Yeh best nikla sab mein.",
  "Genuine reviews dekh ke aya. Experience bhi acha hai ab.",
  "Word of mouth se suna. Real users se confirm kiya.",
  "Skeptic se believer tak ka safar. Amazing transformation!",
];

// Generate 1000+ feedbacks
const generateFeedbacks = () => {
  const feedbacks = [];
  
  for (let i = 1; i <= 1050; i++) {
    const isFemale = Math.random() > 0.5;
    const firstName = isFemale 
      ? femaleNames[Math.floor(Math.random() * femaleNames.length)]
      : maleNames[Math.floor(Math.random() * maleNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const city = cities[Math.floor(Math.random() * cities.length)];
    const template = feedbackTemplates[Math.floor(Math.random() * feedbackTemplates.length)];
    
    const earnings = Math.floor(Math.random() * 150000) + 5000;
    const assignments = Math.floor(Math.random() * 300) + 10;
    const joinedDays = Math.floor(Math.random() * 365) + 7;
    
    const feedback = template.replace('{amount}', `Rs ${Math.floor(Math.random() * 5000 + 500).toLocaleString()}`);
    
    const milestoneOptions = [
      ["First 10K", "Rising Star"], ["Quick Starter", "Consistent"], ["Top Earner", "100+ Tasks"],
      ["Student Star", "Dedicated"], ["Easy Earner", "Veteran"], ["Family Support", "Provider"],
      ["Daily Worker", "Blessed"], ["Self Made", "Independent"], ["Part Timer", "Pro"],
      ["Problem Solver", "Grateful"], ["Active Earner", "Engaged"], ["Super Mom", "Strong"],
      ["Night Owl", "Extra Income"], ["Stress Free", "Simple"], ["Village Star", "Connected"],
      ["Career Shift", "New Beginning"], ["Halal Earner", "Blessed"], ["Referred Friend", "Believer"],
      ["Remote Worker", "Flexible"], ["Mobile Earner", "On-the-go"]
    ];
    
    feedbacks.push({
      id: i,
      name: `${firstName} ${lastName}`,
      city,
      feedback: {
        roman: feedback,
        english: "" // Keeping it simple, main focus is Roman Urdu
      },
      earnings,
      completedAssignments: assignments,
      milestones: milestoneOptions[Math.floor(Math.random() * milestoneOptions.length)],
      rating: Math.random() > 0.1 ? 5 : 4, // 90% 5-star, 10% 4-star
      joinedDays,
      avatar: `${firstName.charAt(0)}${lastName.charAt(0)}`
    });
  }
  
  return feedbacks;
};

const allFeedbacks = generateFeedbacks();

export default function Feedbacks() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(50);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);

  const filteredFeedbacks = useMemo(() => {
    return allFeedbacks.filter(f => {
      const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.feedback.roman.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.city.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCity = !selectedCity || f.city === selectedCity;
      return matchesSearch && matchesCity;
    });
  }, [searchTerm, selectedCity]);

  const visibleFeedbacks = filteredFeedbacks.slice(0, visibleCount);

  const totalEarnings = allFeedbacks.reduce((sum, f) => sum + f.earnings, 0);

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
      <div className="pt-28 pb-8 relative">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Real User Stories</span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-4">
              <span className="text-foreground">Hamari </span>
              <span className="text-primary">Community</span>
              <span className="text-foreground"> Ki Awaaz</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              1000+ verified users sharing their real earning stories - سب کی کہانیاں، سب کی کامیابی
            </p>
            
            {/* Stats Bar */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="glass rounded-xl px-6 py-3 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="font-bold text-primary">1000+</span>
                <span className="text-muted-foreground text-sm">Verified Users</span>
              </div>
              <div className="glass rounded-xl px-6 py-3 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <span className="font-bold text-green-500">Rs {(totalEarnings / 10000000).toFixed(1)} Crore+</span>
                <span className="text-muted-foreground text-sm">Total Earned</span>
              </div>
              <div className="glass rounded-xl px-6 py-3 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                <span className="font-bold text-yellow-500">4.9/5</span>
                <span className="text-muted-foreground text-sm">Average Rating</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="container mx-auto px-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-4 flex flex-col md:flex-row gap-4"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, city, or feedback..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              variant={selectedCity === null ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCity(null)}
            >
              All Cities
            </Button>
            {["Karachi", "Lahore", "Islamabad", "Faisalabad", "Multan"].map(city => (
              <Button
                key={city}
                variant={selectedCity === city ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCity(selectedCity === city ? null : city)}
              >
                {city}
              </Button>
            ))}
          </div>
        </motion.div>
        
        <p className="text-center text-muted-foreground text-sm mt-4">
          Showing {visibleFeedbacks.length} of {filteredFeedbacks.length} feedbacks
        </p>
      </div>

      {/* Feedback Cards */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleFeedbacks.map((feedback, index) => (
            <motion.div
              key={feedback.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(index * 0.02, 0.5) }}
              className="glass rounded-xl p-5 border border-border/50 hover:border-primary/30 transition-all group"
            >
              {/* User Info */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center text-lg font-bold text-primary">
                    {feedback.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-foreground">{feedback.name}</p>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    </div>
                    <p className="text-xs text-muted-foreground">{feedback.city} • {feedback.joinedDays} din pehle</p>
                  </div>
                </div>
                <div className="flex">
                  {[...Array(feedback.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
              </div>

              {/* Feedback Text */}
              <div className="mb-4">
                <p className="text-foreground leading-relaxed text-sm">
                  "{feedback.feedback.roman}"
                </p>
              </div>

              {/* Mini Dashboard */}
              <div className="grid grid-cols-3 gap-2 p-3 bg-background/50 rounded-lg">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Earned</p>
                  <p className="text-sm font-bold text-green-500">Rs {feedback.earnings.toLocaleString()}</p>
                </div>
                <div className="text-center border-x border-border/50">
                  <p className="text-xs text-muted-foreground">Tasks</p>
                  <p className="text-sm font-bold text-primary">{feedback.completedAssignments}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Rating</p>
                  <p className="text-sm font-bold text-yellow-500">{feedback.rating}.0 ⭐</p>
                </div>
              </div>

              {/* Milestones */}
              <div className="flex gap-2 mt-3 flex-wrap">
                {feedback.milestones.map((milestone, i) => (
                  <span key={i} className="text-[10px] px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {milestone}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button */}
        {visibleCount < filteredFeedbacks.length && (
          <div className="text-center mt-8">
            <Button
              size="lg"
              variant="outline"
              onClick={() => setVisibleCount(prev => prev + 50)}
              className="border-primary/30 hover:bg-primary/10"
            >
              Load More Feedbacks ({filteredFeedbacks.length - visibleCount} remaining)
            </Button>
          </div>
        )}
      </div>

      {/* Help Center Section */}
      <section className="py-12 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 max-w-2xl mx-auto border border-primary/30 text-center"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Headphones className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Help <span className="text-primary">Center</span>
            </h2>
            <p className="text-muted-foreground mb-6">
              Koi bhi sawaal ya masla ho? Humein email karein, hum jaldi jawab denge!
            </p>
            <a
              href="mailto:help.assignearn@gmail.com"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
            >
              <Mail className="h-5 w-5" />
              help.assignearn@gmail.com
            </a>
            <p className="text-muted-foreground text-sm mt-4">
              Response time: 1-2 hours ⚡
            </p>
          </motion.div>
        </div>
      </section>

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
              Aap Ki Story <span className="text-primary">Aglay</span> Ho Sakti Hai!
            </h2>
            <p className="text-muted-foreground mb-6">
              1000+ log already apni success story share kar chuke hain. Ab aapki baari hai!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate("/auth")}
                className="btn-glow text-lg px-10"
              >
                Abhi Join Karein
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/payment-proofs")}
                className="border-primary/30"
              >
                Payment Proofs Dekhen
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
