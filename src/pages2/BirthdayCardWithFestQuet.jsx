import { useEffect, useMemo, useState } from "react";
import "./BirthdayCard.css";

/* ================= EMPLOYEES ================= */
const employees = [
  { id: 1, name: "Suryansh Singh", role: "Senior Software Engineer", dob: "08/02", doj: "08/02" },
  { id: 2, name: "Neha Sharma", role: "HR Manager", dob: "08/02", doj: "10/05" },
  { id: 3, name: "Pushpendra Sir", role: "DB Manager", dob: "08/02", doj: "10/05" },
  { id: 4, name: "Ajaypal Singh", role: "UI Developer", dob: "08/02", doj: "08/02" },
  { id: 5, name: "Rahul Verma", role: "Frontend Engineer", dob: "08/02", doj: "18/01" },
];

/* ================= WISHES ================= */
const birthdayWishes = [
  "🌸 May your life bloom with happiness! 🌸",
  "🌹 Wishing you endless success and joy! 🌹",
  "⭐ Shine bright always! ⭐",
  "✨ May all your dreams come true! ✨",
];

const anniversaryWishes = [
  "💐 Happy  Anniversary! 💐",
  "🏆 Your dedication inspires us!",
  "🎉 Cheers to your success! 🎉",
  "💪 Many more years together!",
];

/* ================= FESTIVALS ================= */
const festivals = [
  { title: "🪔 Happy Diwali 🪔", subtitle: "Festival of Lights" },
  { title: "🌸 Janmashtami 🌸", subtitle: "Birth of Lord Krishna" },
  { title: "🕉️ Mahashivratri 🕉️", subtitle: "Night of Lord Shiva" },
];

/* ================= QUOTES ================= */
const quotes = [
  { text: "Arise, awake and stop not till the goal is reached.", author: "Swami Vivekananda" },
  { text: "You have the right to perform your duty, but not the fruits of action.", author: "Bhagavad Gita" },
  { text: "The greatest religion is to be true to your own nature.", author: "Swami Vivekananda" },
  { text: "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.", author: "A. P. J. Abdul Kalam" },
];

const ITEMS_PER_PAGE = 4;
const MODES = ["EMPLOYEE", "FESTIVAL", "QUOTE"];

export default function BirthdayCard() {
  const [modeIndex, setModeIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [wishIndex, setWishIndex] = useState(0);
  const [festivalIndex, setFestivalIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [animateKey, setAnimateKey] = useState(0);
  const [confetti, setConfetti] = useState(false);
  const [flowerBlast, setFlowerBlast] = useState(false);

  const mode = MODES[modeIndex];

  /* ================= DATE ================= */
  const today = useMemo(() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`;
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

  const pages = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < todaysCelebrations.length; i += ITEMS_PER_PAGE) {
      chunks.push(todaysCelebrations.slice(i, i + ITEMS_PER_PAGE));
    }
    return chunks;
  }, [todaysCelebrations]);

  /* ================= MODE ROTATION ================= */
  useEffect(() => {
    const timer = setInterval(() => {
      setModeIndex((i) => (i + 1) % MODES.length);
      setAnimateKey((k) => k + 1);
      triggerCelebrate();
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  /* ================= INDEX ROTATION ================= */
  useEffect(() => {
    const timer = setInterval(() => {
      setWishIndex((i) => i + 1);
      setFestivalIndex((i) => i + 1);
      setQuoteIndex((i) => i + 1);
      setPageIndex((i) => (pages.length ? (i + 1) % pages.length : 0));
    }, 10000);

    return () => clearInterval(timer);
  }, [pages.length]);

  // const triggerCelebrate = () => {
  //   setConfetti(true);
  //   setFlowerBlast(true);
  //   setTimeout(() => {
  //     setConfetti(true);
  //     setFlowerBlast(true);
  //   }, 2500);
  // };
  const triggerCelebrate = () => {
    setConfetti(true);
    setFlowerBlast(true);

    setTimeout(() => {
      setConfetti(false);
      setFlowerBlast(false);
    }, 2500);
  };


  if (!todaysCelebrations.length) {
    return <div className="birthday-container"><h2 className="no-birthday">😔 No Celebrations Today</h2></div>;
  }

  return (
    <div className="birthday-container full-screen">
      {/* 🌸🌈 Infinite Flower + Balloon Rain */}
      <div className="rain-layer">
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className="rain-item flower-rain">
            {["🌸", "🌼", "🌺", "🌹"][i % 4]}
          </span>
        ))}

        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className="rain-item balloon-rain">
            {["🎈", "🎉", "🎊"][i % 3]}
          </span>
        ))}
      </div>


      {confetti && (
        <div className="confetti-wrapper">
          {Array.from({ length: 80 }).map((_, i) => <span key={i} className="confetti" />)}
        </div>
      )}

      {flowerBlast && (
        <div className="flower-blast">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="flower">{["🌸", "🌼", "🌺","🌈", "🌹", "🌸", "🌼", "🌺", "🌹"][i % 8]}</span>
          ))}
        </div>
      )}

      {/* ================= EMPLOYEE SCREEN ================= */}
      {mode === "EMPLOYEE" && (
        <div className="screen" key={animateKey}>
          <h1 className="screen-title">🎉 Today Celebrations 🎉</h1>
          <div className="cards-3d-grid">
            {pages[pageIndex].map((item, idx) => (
              <div className="card card-3d" key={idx}>
                <div className="card-glow" />
                <span className="corner-flower top-left">🌸</span>
                <span className="corner-flower top-right">🌼</span>
                <span className="corner-flower bottom-left">🌺</span>
                <span className="corner-flower bottom-right">🌹</span>
                <h1 className="title typing">{item.title}</h1>
                <h2 className="name">🌸 {item.emp.name} 🌸</h2>
                <p className="role">🌼 {item.emp.role} 🌼</p>
                <p className="message">
                  {item.type === "BIRTHDAY"
                    ? birthdayWishes[wishIndex % birthdayWishes.length]
                    : anniversaryWishes[wishIndex % anniversaryWishes.length]}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= FESTIVAL SCREEN ================= */}
      {mode === "FESTIVAL" && (
        <div className="screen festival-screen" style={{ width: "90%" }} key={animateKey}>
          <div className="big-card card-3d">
            <span className="corner-flower top-left">🌸</span>
            <span className="corner-flower top-right">🌼</span>
            <span className="corner-flower bottom-left">🌺</span>
            <span className="corner-flower bottom-right">🌹</span>
            <h1 className="festival-title">
              {festivals[festivalIndex % festivals.length].title}
            </h1>
            <p className="festival-subtitle">
              {festivals[festivalIndex % festivals.length].subtitle}
            </p>
          </div>
        </div>
      )}

      {/* ================= QUOTE SCREEN ================= */}
      {mode === "QUOTE" && (
        <div className="screen quote-screen" key={animateKey}>
          <div className="big-card card-3d">
            <span className="corner-flower top-left">🌸</span>
            <span className="corner-flower top-right">🌼</span>
            <span className="corner-flower bottom-left">🌺</span>
            <span className="corner-flower bottom-right">🌹</span>

            <p className="quote-text">
              “{quotes[quoteIndex % quotes.length].text}”
            </p>
            <p className="quote-author">
              — {quotes[quoteIndex % quotes.length].author}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}





