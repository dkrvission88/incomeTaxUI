import { useEffect, useMemo, useState } from "react";
import "./newwishes.css";

const employees = [
  {
    id: 1,
    name: "Suryansh Singh",
    role: "Senior Software Engineer",
    doj: "20/02",
    dob: "20/02",
    avatar: "https://i.pravatar.cc/300?img=10",
  },
  {
    id: 2,
    name: "Neha Sharma",
    role: "HR Manager",
    dob: "20/02",
    doj: "10/05",
    avatar: "https://i.pravatar.cc/300?img=11",
  },
  {
    id: 3,
    name: "Pushpendra Sir",
    role: "DB Manager",
    dob: "20/02",
    doj: "10/05",
    avatar: "https://i.pravatar.cc/300?img=12",
  },
  {
    id: 4,
    name: "Ajaypal Singh",
    role: "UI Developer",
    dob: "20/02",
    doj: "20/02",
    avatar: "https://i.pravatar.cc/300?img=13",
  },
  {
    id: 5,
    name: "Rahul Verma",
    role: "Frontend Engineer",
    dob: "20/02",
    doj: "18/01",
    avatar: "https://i.pravatar.cc/300?img=14",
  },
];


/* ================= WISHES ================= */
const birthdayWishes = [
  "🌸 May your life bloom with happiness! 🌸",
  "🌹 Wishing you endless success and joy! 🌹",
  "⭐ Shine bright always! ⭐",
  "✨ May all your dreams come true! ✨",
]

const anniversaryWishes = [
  "💐 Happy Anniversary! 💐",
  "🏆 Your dedication inspires us!",
  "🎉 Cheers to your success!",
  "💪 Many more years together!",
];


const festivals = [
  {
    title: "🪔 Happy Diwali 🪔",
    subtitle: "Festival of Lights",
    type: "NORMAL",
  },
  {
    title: "🌸 Janmashtami 🌸",
    subtitle: "Bal Gopal & Maa Yashoda",
    type: "JANMASHTAMI",
    image: "/images/krishna-yashoda.png",
  },
  {
    title: "🕉️ Mahashivratri 🕉️",
    subtitle: "Night of Lord Shiva",
    type: "NORMAL",
  },
  {
    title: "🇮🇳 Happy Independence Day 🇮🇳",
    subtitle: "15 August - Jai Hind",
    type: "INDEPENDENCE",
    image: "/images/indian-flag.png",
  },
];

const quotes = [
  { text: "Arise, awake and stop not till the goal is reached.", author: "Swami Vivekananda" },
  { text: "You have the right to perform your duty, but not the fruits of action.", author: "Bhagavad Gita" },
  { text: "The greatest religion is to be true to your own nature.", author: "Swami Vivekananda" },
  { text: "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.", author: "A. P. J. Abdul Kalam" },
];

// const ITEMS_PER_PAGE = 4;
const MODES = ["EMPLOYEE", "FESTIVAL", "QUOTE"];

export default function BirthdayCard() {
  const [cornerBlast, setCornerBlast] = useState(false);

  const [modeIndex, setModeIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [wishIndex, setWishIndex] = useState(0);
  const [festivalIndex, setFestivalIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [animateKey, setAnimateKey] = useState(0);
  const [confetti, setConfetti] = useState(false);
  const [flowerBlast, setFlowerBlast] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);


  const mode = MODES[modeIndex];
  useEffect(() => {
    if (mode !== "EMPLOYEE") return;

    const interval = setInterval(() => {
      setCornerBlast(true);

      setTimeout(() => {
        setCornerBlast(false);
      }, 1200); // blast duration
    }, 15000);

    return () => clearInterval(interval);
  }, [mode, cardIndex]);


  /* ================= DATE ================= */
  const today = useMemo(() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}/${String(
      d.getMonth() + 1
    ).padStart(2, "0")}`;
  }, []);

  /* ================= TODAY CELEBRATIONS ================= */
  const todaysCelebrations = useMemo(() => {
    const list = [];
    employees.forEach((emp) => {
      if (emp.dob === today) list.push({ type: "BIRTHDAY", title: "🎂 Happy Birthday 🎂", emp });
      if (emp.doj === today) list.push({ type: "ANNIVERSARY", title: "💖 Happy Anniversary 💖", emp });
    });
    return list;
  }, [today]);


  useEffect(() => {
    const timer = setInterval(() => {
      setModeIndex((i) => (i + 1) % MODES.length);
      setAnimateKey((k) => k + 1);
      triggerCelebrate();
    }, 10000);
    return () => clearInterval(timer);
  }, []);



  useEffect(() => {
    if (!todaysCelebrations.length) return;

    const timer = setInterval(() => {
      setCardIndex((i) => (i + 1) % todaysCelebrations.length);
      setAnimateKey((k) => k + 1);
      triggerCelebrate();
    }, 10000);

    return () => clearInterval(timer);
  }, [todaysCelebrations.length]);


  const triggerCelebrate = () => {
    setConfetti(true);
    setFlowerBlast(true);
    setTimeout(() => {
      setConfetti(false);
      setFlowerBlast(false);
    }, 2500);
  };

  if (!todaysCelebrations.length) {
    return (
      <div className="birthday-container">
        <h2 className="no-birthday">😔 No Celebrations Today</h2>
      </div>
    );
  }
return (
  <div className="birthday-container full-screen">
    {/* 🌸🎈 SIDE DECORATIONS */}
<div className="celebration-layer">

  {/* Left Side Flowers */}
  {Array.from({ length: 25 }).map((_, i) => (
    <span key={"lf" + i} className="side-flower left">🌼🌼🌸🌼🌼</span>
  ))}

  {/* Right Side Flowers */}
  {Array.from({ length: 25 }).map((_, i) => (
    <span key={"rf" + i} className="side-flower right">🎈🎈🌺🎈🎈</span>
  ))}

  {/* Top Balloons */}
  {Array.from({ length: 20 }).map((_, i) => (
    <span key={"tb" + i} className="side-balloon top">🌺🌺🎈🌺🌺</span>
  ))}

  {/* Bottom Balloons */}
  {Array.from({ length: 20 }).map((_, i) => (
    <span key={"bb" + i} className="side-balloon bottom">🎉</span>
  ))}

</div>


    {/* ================= EMPLOYEE MODE ================= */}
    {mode === "EMPLOYEE" && todaysCelebrations.length > 0 && (
      <div className="screen" key={animateKey}>
        <h1 className="screen-title">🎉 Today Celebrations 🎉</h1>

        {(() => {
          const item = todaysCelebrations[cardIndex];

          return (
            <div className="flower-house">

              {/*  Flower Circle House */}
              <div className="flower-ring">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span key={i} className="house-flower">🌸🌸🌸🌸🌸🌸🌸🌺🌺🌺🌺🌺🌺🌺</span>
                ))}
              </div>

              {/* 🎁 Card Rising From Flowers */}
              <div className="house-card">
                <div
                  className={`card card-3d ${
                    item.type === "ANNIVERSARY"
                      ? "anniversary-card"
                      : "birthday-card"
                  }`}
                >
                  <div className="avatar-wrapper">
                    <img
                      src={item.emp.avatar}
                      alt={item.emp.name}
                      className="avatar-image"
                    />
                  </div>

                  <h1 className="title typing">{item.title}</h1>   
                  <h2 className="name">🌼{item.emp.name}🌼</h2>
                  <p className="role">{item.emp.role}</p>

                  <p className="message">
                    {item.type === "BIRTHDAY"
                      ? birthdayWishes[cardIndex % birthdayWishes.length]
                      : anniversaryWishes[cardIndex % anniversaryWishes.length]}
                  </p>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    )}

    
    {mode === "FESTIVAL" && (
      <div className="screen" key={animateKey}>
        <div className="flower-house">

          <div className="flower-ring">
            {Array.from({ length: 32 }).map((_, i) => (
              <span key={i} className="house-flower">🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺🌺</span>
            ))}
          </div>

          <div className="house-card">
            <div className="big-card card-3d">

              {festivals[festivalIndex % festivals.length].type === "INDEPENDENCE" && (
                <div className="independence-wrapper">
                  <img
                    src={festivals[festivalIndex % festivals.length].image}
                    alt="Indian Flag"
                    className="flag-image"
                  />
                  <h1 className="festival-title">
                    {festivals[festivalIndex % festivals.length].title}
                  </h1>
                  <p className="festival-subtitle">
                    {festivals[festivalIndex % festivals.length].subtitle}    
                  </p>
                </div>
              )}

              {festivals[festivalIndex % festivals.length].type === "NORMAL" && (
                <>
                  <h1 className="festival-title">
                    {festivals[festivalIndex % festivals.length].title}
                  </h1>
                  <p className="festival-subtitle">
                    {festivals[festivalIndex % festivals.length].subtitle}
                  </p>
                </>
              )}

            </div>
          </div>
        </div>
      </div>
    )}



    {mode === "QUOTE" && (
  <div className="screen" key={animateKey}>
    <div className="big-card card-3d quote-card">

      {/* 🌸 Corner Animated Flowers */}
      <div className="quote-corner top-left">🌸🌼</div>
      <div className="quote-corner top-right">🌺🌸</div>
      <div className="quote-corner bottom-left">🌼🌺</div>
      <div className="quote-corner bottom-right">🌸🌸</div>

      <p className="quote-text">
        “{quotes[quoteIndex % quotes.length].text}”
      </p>
      <p className="quote-author">
        — {quotes[quoteIndex % quotes.length].author}
      </p>
    </div>
  </div>
)}

  
{/* 🎊 INFINITE CONFETTI BLAST */}
{(mode === "EMPLOYEE" || mode === "FESTIVAL") && (
  <div className="infinite-confetti">
    {Array.from({ length: 150 }).map((_, i) => (
      <span
        key={i}
        className="confetti-piece"
        style={{
          "--left": `${Math.random() * 100}%`,
          "--delay": `${Math.random() * 5}s`,
          "--duration": `${4 + Math.random() * 4}s`,
          "--size": `${6 + Math.random() * 10}px`,
          "--color": `hsl(${Math.random() * 360}, 90%, 60%)`,
        }}
      />
    ))}
  </div>
)}
  </div>
)
}

 







