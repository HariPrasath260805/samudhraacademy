import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, X, Send, Sparkles, RefreshCw } from "lucide-react";

type Msg = { role: "user" | "bot"; text: string; buttons?: string[]; type?: "quick" | "info" | "course" | "summary" };

const COURSES = [
  "MERN Stack Mastery",
  "Frontend Pro",
  "Backend Engineering",
  "Full Stack + AI",
  "AI Tools for Developers",
];

const KB: { match: RegExp; reply: string }[] = [
  { match: /fee|price|cost|charge/i, reply: "Our tracks start at ₹19,999. The flagship Full Stack + AI track is ₹74,999 with EMI plans and scholarships available. Want me to share the detailed fee structure?" },
  { match: /duration|how long|weeks|months/i, reply: "Tracks range from 6 weeks (focused) to 24 weeks (Full Stack + AI). I can match a duration to your goal — what are you aiming for?" },
  { match: /placement|job|hire|career/i, reply: "We provide end-to-end placement support: resume reviews, mock interviews, GitHub & LinkedIn audits, and referrals to 200+ hiring partners. 95% of our students get placement support." },
  { match: /batch|timing|schedule|class/i, reply: "Live online cohorts start every month. Weekday (7–9 PM IST) and weekend (10 AM–1 PM IST) batches are available. Offline labs in Chennai & Bengaluru." },
  { match: /syllabus|curriculum|course content/i, reply: "Every track is project-driven. You ship 4–8 production-grade products with mentor reviews. Want the detailed syllabus for a specific track?" },
  { match: /ai|gpt|copilot|cursor/i, reply: "AI is built into every module — OpenAI APIs, Cursor, Copilot, Claude, RAG, agents, and prompt engineering. We treat AI as a daily tool, not a side workshop." },
  { match: /hi|hello|hey/i, reply: "Hey! I'm STS AI ASSISTANT 👋 Ask me anything about courses, fees, placements, or AI tools. How can I help?" },
  { match: /freshers?|beginners?/i, reply: "Our curriculum is designed for all levels, including freshers. We start with fundamentals and provide plenty of support to get you job-ready. Are you new to coding?" },
];

const INITIAL: Msg[] = [];

type EnrollmentStep = "idle" | "asking_enroll" | "info_buttons" | "name" | "phone" | "email" | "course" | "summary";

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);
  const [messages, setMessages] = useState<Msg[]>(INITIAL);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Enrollment form state
  const [enrollmentStep, setEnrollmentStep] = useState<EnrollmentStep>("idle");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
      setShowWelcome(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const validatePhone = (phone: string): boolean => {
    return /^\d{10}$/.test(phone.replace(/\D/g, ""));
  };

  const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const reply = (q: string) => {
    const hit = KB.find((k) => k.match.test(q));
    return hit?.reply ?? "Great question! I'll connect you with a counsellor. Please share your name, email, and phone in the contact form below and we'll reach out within 24 hours.";
  };

  const startEnrollment = () => {
    setEnrollmentStep("asking_enroll");
    setMessages((m) => [...m, {
      role: "bot",
      text: "🚀 Ready to transform your career? Let's find the perfect course for you!",
      buttons: ["Yes, let's go!", "Maybe later"],
      type: "quick",
    }]);
  };

  const handleEnrollmentYes = () => {
    setEnrollmentStep("info_buttons");
    setMessages((m) => [...m, { role: "user", text: "Yes, let's go!" }]);
    setTimeout(() => {
      setMessages((m) => [...m, {
        role: "bot",
        text: "Great! 🎉 Let me help you explore. What would you like to know?",
        buttons: ["Course Details", "Fees & Duration", "Placement Support", "Career Path"],
        type: "info",
      }]);
    }, 600);
  };

  const handleEnrollmentNo = () => {
    setEnrollmentStep("idle");
    setMessages((m) => [...m, { role: "user", text: "Maybe later" }]);
    setTimeout(() => {
      setMessages((m) => [...m, {
        role: "bot",
        text: "Thank you for visiting! 😊 Feel free to come back anytime. See you soon! 👋",
      }]);
      setTimeout(() => {
        // Smooth close - first fade out then reset
        setOpen(false);
        setTimeout(() => {
          setMessages([]);
          setInput("");
          setTyping(false);
          setEnrollmentStep("idle");
          setFormData({ name: "", phone: "", email: "", course: "" });
          setShowWelcome(true);
        }, 300); // AnimatePresence exit duration match (0.2s + buffer)
      }, 5000);
    }, 600);
  };

  const showInfoContent = (info: string) => {
    let content = "";

    if (info === "Course Details") {
      content = `📚 OUR COURSES

We offer 8 specialized tracks in:

Each course includes:
🎓 Live mentoring sessions
📦 4-8 real-world projects
💼 Industry-standard practices
🚀 Job placement support`;
    } else if (info === "Fees & Duration") {
      content = `💰 FEES & DURATION

🎓 STARTER TRACKS (6-8 weeks)
   ₹19,999 - React, Node, AI Tools

🎓 INTERMEDIATE TRACKS (10-12 weeks)
   ₹29,999 - ₹34,999 - Frontend, Backend, Next.js

🎓 FLAGSHIP TRACK (20 weeks)
   ₹74,999 - Full Stack + AI

💳 FLEXIBLE PAYMENT OPTIONS
   ✅ Full payment
   ✅ EMI (Interest-free)
   ✅ Scholarships available
   
📚 All courses include lifetime access!`;
    } else if (info === "Placement Support") {
      content = `💼 PLACEMENT SUPPORT

✅ Resume Building & Optimization
   Professional CV crafting, ATS-friendly

✅ Interview Preparation
   Mock interviews, technical & HR guidance

✅ Job Referrals
   200+ hiring partner network

✅ Career Guidance
   1-on-1 mentoring, salary negotiation support

📊 95% of our students get placement support!
🎯 Average CTC: ₹6-12 LPA
🏢 Companies: Google, Amazon, Microsoft, Flipkart...`;
    } else if (info === "Career Path") {
      content = `🚀 YOUR CAREER PROGRESSION

📈 PHASE 1: FOUNDATION (Weeks 1-4)
   Core concepts & portfolio projects

📈 PHASE 2: INTERMEDIATE (Weeks 5-12)
   Advanced skills & real-world projects

📈 PHASE 3: PROFESSIONAL (Weeks 13+)
   Interview prep & job placement


🎯 95%+ students get placed!`;
    }

    setMessages((m) => [...m, { role: "user", text: info }]);
    setTimeout(() => {
      setMessages((m) => [...m, {
        role: "bot",
        text: content,
      }]);
      setTimeout(() => {
        setMessages((m) => [...m, {
          role: "bot",
          text: "Ready to enroll? Let's get started! 🎯",
          buttons: ["Enroll Now", "Back to info"],
          type: "quick",
        }]);
      }, 800);
    }, 600);
  };

  const handleInfoButtonClick = (button: string) => {
    if (button === "Enroll Now") {
      setEnrollmentStep("name");
      setMessages((m) => [...m, { role: "user", text: button }]);
      setTimeout(() => {
        setMessages((m) => [...m, {
          role: "bot",
          text: "Perfect! 🎉 Let's start with your details. What's your full name?",
        }]);
      }, 600);
    } else if (button === "Back to info") {
      setMessages((m) => [...m, { role: "user", text: button }]);
      setTimeout(() => {
        setMessages((m) => [...m, {
          role: "bot",
          text: "What would you like to know?",
          buttons: ["Course Details", "Fees & Duration", "Placement Support", "Career Path"],
          type: "info",
        }]);
      }, 600);
    } else {
      showInfoContent(button);
    }
  };

  const processEnrollmentInput = (text: string) => {
    const t = text.trim();
    if (!t) return;

    if (enrollmentStep === "name") {
      setFormData((fd) => ({ ...fd, name: t }));
      setMessages((m) => [...m, { role: "user", text: t }]);
      setInput("");
      setTimeout(() => {
        setEnrollmentStep("phone");
        setMessages((m) => [...m, {
          role: "bot",
          text: `Thanks, ${t}! 👋 Now, please share your phone number (10 digits).`,
        }]);
      }, 600);
    } else if (enrollmentStep === "phone") {
      if (!validatePhone(t)) {
        setMessages((m) => [...m, { role: "user", text: t }]);
        setInput("");
        setTimeout(() => {
          setMessages((m) => [...m, {
            role: "bot",
            text: "❌ Please enter a valid 10-digit phone number.",
          }]);
        }, 600);
        return;
      }
      setFormData((fd) => ({ ...fd, phone: t }));
      setMessages((m) => [...m, { role: "user", text: t }]);
      setInput("");
      setTimeout(() => {
        setEnrollmentStep("email");
        setMessages((m) => [...m, {
          role: "bot",
          text: "Perfect! Now, could you share your email address?",
        }]);
      }, 600);
    } else if (enrollmentStep === "email") {
      if (!validateEmail(t)) {
        setMessages((m) => [...m, { role: "user", text: t }]);
        setInput("");
        setTimeout(() => {
          setMessages((m) => [...m, {
            role: "bot",
            text: "❌ Please enter a valid email address (e.g., name@example.com).",
          }]);
        }, 600);
        return;
      }
      setFormData((fd) => ({ ...fd, email: t }));
      setMessages((m) => [...m, { role: "user", text: t }]);
      setInput("");
      setTimeout(() => {
        setEnrollmentStep("course");
        setMessages((m) => [...m, {
          role: "bot",
          text: "Excellent! Which course interests you the most?",
          buttons: COURSES,
          type: "course",
        }]);
      }, 600);
    }
  };

  const handleCourseSelect = (course: string) => {
    setFormData((fd) => ({ ...fd, course }));
    setMessages((m) => [...m, { role: "user", text: course }]);
    setTimeout(() => {
      setEnrollmentStep("summary");
      const summary = `📋 ENROLLMENT SUMMARY

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📧 Email: ${formData.email}
📚 Course: ${course}

Please review the details above. Click "Send to WhatsApp" to proceed!`;

      setMessages((m) => [...m, {
        role: "bot",
        text: summary,
        type: "summary",
        buttons: ["Send to WhatsApp"],
      }]);
    }, 600);
  };

  const sendToWhatsApp = () => {
    const whatsappNumber = "919876543210"; // Replace with your company WhatsApp number
    const message = `📋 ENROLLMENT DETAILS

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Course: ${formData.course}

Thank you for enrolling! Our team will contact you soon.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${7339470191}?text=${encodedMessage}`;

    window.open(whatsappLink, "_blank");

    setMessages((m) => [...m, { role: "user", text: "Send to WhatsApp" }]);
    setTimeout(() => {
      setMessages((m) => [...m, {
        role: "bot",
        text: "✅ Your enrollment details have been sent to WhatsApp! Our team will contact you within 24 hours. Thank you! 🎉",
      }]);
      setEnrollmentStep("idle");
      setFormData({ name: "", phone: "", email: "", course: "" });
    }, 800);
  };

  const handleButtonClick = (button: string) => {
    if (enrollmentStep === "asking_enroll") {
      if (button === "Yes, let's go!") handleEnrollmentYes();
      else if (button === "Maybe later") handleEnrollmentNo();
    } else if (enrollmentStep === "info_buttons") {
      handleInfoButtonClick(button);
    } else if (enrollmentStep === "course") {
      handleCourseSelect(button);
    } else if (enrollmentStep === "summary" && button === "Send to WhatsApp") {
      sendToWhatsApp();
    }
  };

  const send = (text: string) => {
    if (enrollmentStep !== "idle") {
      processEnrollmentInput(text);
      return;
    }

    const t = text.trim();
    if (!t) return;

    setMessages((m) => [...m, { role: "user", text: t }]);
    setInput("");
    setTyping(true);

    if (/enroll|join|register|admission/i.test(t)) {
      setTyping(false);
      startEnrollment();
      return;
    }

    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: reply(t) }]);
      setTyping(false);
    }, 700 + Math.random() * 400);
  };

  const handleWelcomeClose = () => {
    setShowWelcome(false);
    // Auto-trigger enrollment flow
    setTimeout(() => {
      startEnrollment();
    }, 0);
  };

  const handleRestart = () => {
    setMessages([]);
    setInput("");
    setTyping(false);
    setEnrollmentStep("idle");
    setFormData({ name: "", phone: "", email: "", course: "" });
    setTimeout(() => {
      startEnrollment();
    }, 0);
  };

  const handleBackdropClose = () => {
    setShowWelcome(false);
    setOpen(false);
  };


  return (
    <>
      <div className="relative group">
        <button
          onClick={() => {
            if (!open) {
              setShowWelcome(true);
              setMessages([]);
              setInput("");
              setTyping(false);
              setEnrollmentStep("idle");
              setFormData({ name: "", phone: "", email: "", course: "" });
            }
            setOpen((s) => !s);
          }}
          aria-label="Open AI chatbot"
          className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-gradient-primary grid place-items-center shadow-glow hover:scale-110 transition-transform animate-pulse-glow"
        >
          <motion.div
            animate={{
              rotate: [0, 15, 0, -15, 0],
              filter: [
                "drop-shadow(0 0 4px rgba(255,255,255,0.4))",
                "drop-shadow(0 0 12px rgba(255,255,255,0.9))",
                "drop-shadow(0 0 4px rgba(255,255,255,0.4))",
                "drop-shadow(0 0 12px rgba(255,255,255,0.9))",
                "drop-shadow(0 0 4px rgba(255,255,255,0.4))",
              ]
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >


            <Bot className="h-6 w-6 text-white" />
          </motion.div>

        </button>

        <div className="fixed bottom-11 right-22 z-40 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none">
          <div className=" text-black  text-xs px-5 py-1.5 rounded-lg whitespace-nowrap shadow-2xl flex flex-col overflow-hidden backdrop-blur-md bg-white/30 border border-white/30 dark:bg-gray-700/30 dark:border-gray-600/30 dark:text-white">
            Chat with Samudhra AI
            <div className="absolute bottom-0 right-4  w-2 h-2" />
          </div>
        </div>
      </div>




      <AnimatePresence>
        {open && showWelcome && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-39"

            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: [0, -15, 0, -7, 0],
              }}
              exit={{ opacity: 0, y: 10 }}
              transition={{
                opacity: { duration: 0.3 },
                y: {
                  duration: 1.2,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeOut",
                  times: [0, 0.25, 0.5, 0.75, 1],
                }
              }}
              className="fixed bottom-24 right-6  z-40 w-[calc(100vw-3rem)] sm:w-[290px] h-[400px] max-w-[40vh] max-h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-md bg-white/30 border border-gray-400 dark:bg-gray-700/30 dark:border-gray-600/30 dark:text-white dark:border-white"
            >

              <button
                onClick={handleBackdropClose}
                className="absolute top-1.5 right-1.5 w-7 h-7 rounded-full opacity-70 shadow-md flex items-center justify-center  text-gray-600 hover:text-gray-700 hover:bg-gray-100 transition-all z-50 dark:bg-gray-500 dark:text-black dark:hover:bg-gray-600 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-6 relative"></div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "bounce",
                }}
              >
                <div className="p-6 relative">



                  <div className="text-left space-y-4">
                    <h2 className="text-lg font-bold text-gray-800 leading-snug pr-4 dark:text-white">
                      Welcome to Samudhra Academy !
                    </h2>
                    <p className="text-gray-700 text-sm font-medium dark:text-white">
                      Hi there ! 👋 I'm your Samudhra AI assistant.
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed dark:text-white">
                      I'm here to help you explore our services, answer your questions
                      and guide you instantly.
                    </p>
                    <p className="text-sm font-bold text-gray-700 pb-2 dark:text-white/70">
                      ✨ How can I assist you today?
                    </p>
                    <div className="flex justify-end pt-6">
                      <button
                        onClick={handleWelcomeClose}
                        className="bg-white border-2 border-blue-400 text-blue-500 hover:bg-blue-50 px-5 py-2 rounded-full font-semibold text-sm transition-all shadow-sm"
                      >
                        Sure, let's chat!
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}

        {open && !showWelcome && (

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-40 w-[calc(100vw-3rem)] sm:w-[380px] h-[540px] max-h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-md bg-white/30 border border-white/30"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-white/30 flex items-center gap-3 bg-white/30 backdrop-blur-sm dark:text-gray-700">
              <div className="h-9 w-9 rounded-xl bg-gradient-primary grid place-items-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="font-display font-semibold text-sm">Samudhra AI Assistant</div>
                <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 dark:text-gray-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse " />
                  Online
                </div>
              </div>
              {/* Close button */}
              <button
                onClick={() => setOpen(false)}
                className="ml-auto w-7 h-7 rounded-full bg-white/50 hover:bg-white/80 flex items-center justify-center text-gray-500 hover:text-gray-700 transition-all dark:bg-gray-400 dark:text-gray-700 dark:hover:bg-gray-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
              {messages.map((m, i) => (
                <div key={i}>
                  <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${m.role === "user"
                        ? "bg-gradient-primary text-white rounded-br-md"
                        : "glass text-foreground rounded-bl-md"
                        }`}
                    >
                      {m.text}
                    </div>
                  </div>

                  {m.buttons && m.role === "bot" && i === messages.length - 1 && (
                    <div className="flex flex-wrap gap-2 mt-2 justify-start">
                      {m.buttons.map((btn) => (
                        <button
                          key={btn}
                          onClick={() => handleButtonClick(btn)}
                          disabled={i !== messages.length - 1} // Only enable buttons for the latest message
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${m.type === "quick"
                            ? "bg-gradient-primary text-white hover:shadow-glow"
                            : m.type === "info"
                              ? "bg-purple-500/20 text-purple-600 border border-purple-400/50 hover:bg-purple-500/30"
                              : m.type === "course"
                                ? "bg-blue-500/20 text-blue-600 border border-blue-400/50 hover:bg-blue-500/30"
                                : "bg-green-500/20 text-green-600 border border-green-400/50 hover:bg-green-500/30"
                            }`}
                        >
                          {btn}
                        </button>


                      ))}
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="glass px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" />
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.15s" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.3s" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {enrollmentStep === "idle" && messages.length <= 1 && (
              <div className="px-3 pb-2 flex flex-wrap gap-1.5">
                {["Course details", "Fees & duration", "Placement support", "Enroll Now"].map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="px-2.5 py-1 text-[11px] rounded-full glass hover:bg-foreground/10 transition "
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {enrollmentStep === "idle" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="p-3 border-t border-border flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about courses, fees, AI…"
                  className="flex-1 px-3.5 py-2.5 rounded-xl glass bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary "
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-primary text-white disabled:opacity-50 shadow-glow"
                >
                  <Send className="h-4 w-4" />
                </button>


                <button
                  type="button"
                  onClick={handleRestart}
                  className="h-10 w-10 grid place-items-center rounded-xl glass text-muted-foreground hover:text-foreground transition-all"
                  title="Restart"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </form>
            )}

            {enrollmentStep !== "idle" && enrollmentStep !== "asking_enroll" && enrollmentStep !== "info_buttons" && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
                className="p-3 border-t border-border flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    enrollmentStep === "name"
                      ? "Enter your name…"
                      : enrollmentStep === "phone"
                        ? "Enter phone number…"
                        : enrollmentStep === "email"
                          ? "Enter email…"
                          : ""
                  }
                  className="flex-1 px-3.5 py-2.5 rounded-xl glass bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  disabled={enrollmentStep === "course" || enrollmentStep === "summary"}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || enrollmentStep === "course" || enrollmentStep === "summary"}
                  className="h-10 w-10 grid place-items-center rounded-xl bg-gradient-primary text-white disabled:opacity-50 shadow-glow"
                >
                  <Send className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="h-10 w-10 grid place-items-center rounded-xl glass text-muted-foreground hover:text-foreground transition-all"
                  title="Restart"
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence >
    </>
  );
}
