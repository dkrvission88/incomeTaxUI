import { useEffect, useMemo, useState } from "react";
import "./BirthdayCard.css";

const employees = [
  {
    id: 1,
    name: "Suryansh Singh",
    role: "Senior Software Engineer",
    dob: "06/02",
    doj: "06/02",
    avatar: "https://i.pravatar.cc/150?img=10",
  },
  {
    id: 2,
    name: "Neha Sharma",
    role: "HR Manager",
    dob: "06/02",
    doj: "10/05",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 3,
    name: "Pushpendra Sir",
    role: "DB Manager",
    dob: "06/02",
    doj: "10/05",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 4,
    name: "Ajaypal Singh",
    role: "UI Developer",
    dob: "06/02",
    doj: "06/02",
    avatar: "https://i.pravatar.cc/150?img=13",
  },
  {
    id: 5,
    name: "Rahul Verma",
    role: "Frontend Engineer",
    dob: "06/02",
    doj: "18/01",
    avatar: "https://i.pravatar.cc/150?img=14",
  },
];

const birthdayWishes = [
  "🌸 May your life bloom with happiness!",
  "🌹 Wishing you endless success and joy!",
  "⭐ Shine bright always!",
  "✨ May all your dreams come true!",
];

const anniversaryWishes = [
  "💐 Happy Work Anniversary!",
  "🏆 Your dedication inspires us!",
  "🎉 Cheers to your success!",
  "💪 Many more years together!",
];

const ITEMS_PER_PAGE = 4;

export default function BirthdayCard() {
  const [pageIndex, setPageIndex] = useState(0);
  const [confetti, setConfetti] = useState(false);
  const [flowerBlast, setFlowerBlast] = useState(false);
  const [animateKey, setAnimateKey] = useState(0);
  const [wishIndex, setWishIndex] = useState(0);

  const today = useMemo(() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}/${String(
      d.getMonth() + 1
    ).padStart(2, "0")}`;
  }, []);

  const todaysCelebrations = useMemo(() => {
    const list = [];
    employees.forEach((emp) => {
      if (emp.dob === today) {
        list.push({ type: "BIRTHDAY", title: "🎂 Happy Birthday 🎂", emp });
      }
      if (emp.doj === today) {
        list.push({
          type: "ANNIVERSARY",
          title: "💖 Happy Anniversary 💖",
          emp,
        });
      }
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

  useEffect(() => {
    if (pages.length <= 1) return;

    const timer = setInterval(() => {
      setPageIndex((p) => (p + 1) % pages.length);
      setAnimateKey((k) => k + 1);
      triggerCelebrate();
    }, 10000);

    return () => clearInterval(timer);
  }, [pages.length]);

  useEffect(() => {
    const wishTimer = setInterval(() => {
      setWishIndex((i) => i + 1);
    }, 2500);
    return () => clearInterval(wishTimer);
  }, []);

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
    <div className="birthday-container">
      <div className="firework firework-left" />
      <div className="firework firework-right" />

      {confetti && (
        <div className="confetti-wrapper">
          {Array.from({ length: 80 }).map((_, i) => (
            <span key={i} className="confetti" />
          ))}
        </div>
      )}

      {flowerBlast && (
        <div className="flower-blast">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i} className="flower">
              {["🌸", "🌼", "🌺", "🌹"][i % 4]}
            </span>
          ))}
        </div>
      )}

      <div className="top-header">
        <h1>🎉 Today Celebrations 🎉</h1>
        <p className="counter-text">
          Page {pageIndex + 1} / {pages.length}
        </p>
      </div>

      <div className="cards-3d-grid" key={animateKey}>
        {pages[pageIndex].map((item, idx) => (
          <div className="card card-3d" key={idx}>
            <div className="card-glow" />
            {/* <img src={item.emp.avatar} className="avatar" alt="" /> */}
            <h1 className="title typing">{item.title}</h1>
            <h2 className="name">🌸 {item.emp.name} 🌸</h2>
            <p className="role">🌼 {item.emp.role} 🌼</p>
            <p className="message">
              {item.type === "BIRTHDAY"
                ? birthdayWishes[wishIndex % birthdayWishes.length]
                : anniversaryWishes[wishIndex % anniversaryWishes.length]}
            </p>
            <button className="celebrate-btn" onClick={triggerCelebrate}>
              🎉 Celebrate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}



