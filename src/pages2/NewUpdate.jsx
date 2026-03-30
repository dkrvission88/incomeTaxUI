import { useEffect, useMemo, useState } from "react";
import "./newwishes.css";

const employees = [
  {
    id: 1,
    name: "dheeraj Singh",
    role: "Senior Software Engineer",
    doj: "30/03",
    dob: "30/03",
    avatar: "https://i.pravatar.cc/300?img=10",
  },
  {
    id: 7,
    name: "Abhishek Kandaal",
    role: "Senior Software Engineer",
    doj: "30/03",
    dob: "30/03",
    avatar: "https://i.pravatar.cc/300?img=118",
  },
  {
    id: 2,
    name: "Neha Sharma",
    role: "HR Manager",
    dob: "30/03",
    doj: "10/05",
    avatar: "https://i.pravatar.cc/300?img=11",
  },
];
const formattedTitle = {
  "Happy Anniversary": "💖 Happy Anniversary 💖",
  "Happy Birthday": "🎂 Happy Birthday 🎂",
};

const birthdayWishes = [
  "🌸 May your life bloom with happiness! 🌸",
  "🌹 Wishing you endless success and joy! 🌹",
  "⭐ Shine bright always! ⭐",
  "✨ May all your dreams come true! ✨",
];

const anniversaryWishes = [
  "💐 Happy Anniversary! 💐",
  "🏆 Your dedication inspires us!",
  "🎉 Cheers to your success!",
  "💪 Many more years together!",
];


export default function BirthdayCard() {
  const [cardIndex, setCardIndex] = useState(0);
  const [openCard, setOpenCard] = useState(false);


  const today = useMemo(() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2, "0")}/${String(
      d.getMonth() + 1
    ).padStart(2, "0")}`;
  }, []);

  const todaysCelebrations = useMemo(() => {
    const list = [];
    employees.forEach((emp) => {
      if (emp.dob === today)
        list.push({ type: "BIRTHDAY", title: "Happy Birthday", emp });

      if (emp.doj === today)
        list.push({ type: "ANNIVERSARY", title: "Happy Anniversary", emp });
    });
    return list;
  }, [today]);

  useEffect(() => {
    if (!todaysCelebrations.length) return;

    const timer = setInterval(() => {
      setCardIndex((i) => (i + 1) % todaysCelebrations.length);
      setOpenCard(false);
      // setTimeout(() => setOpenCard(true), 800);
      setTimeout(() => {
  setCardIndex((i) => (i + 1) % todaysCelebrations.length);
  setOpenCard(true);
}, 1200);
    }, 15000); // 15 seconds

    return () => clearInterval(timer);
  }, [todaysCelebrations.length]);

  useEffect(() => {
    setTimeout(() => setOpenCard(true), 800);
  }, []);

  if (!todaysCelebrations.length) {
    return (
      <div className="birthday-container">
        <h2>No Celebrations Today</h2>
      </div>
    );
  }

  const item = todaysCelebrations[cardIndex];

  return (
    <div className="birthday-container">
 
      {/* BUBBLES */}
      <div className="bubble-layer">
        {Array.from({ length: 140 }).map((_, i) => (
          <span
            key={i}
            className="bubble"
            style={{
              "--size": `${12 + Math.random() * 50}px`,
              "--left": `${Math.random() * 100}%`,
              "--duration": `${10 + Math.random() * 15}s`,
              "--delay": `${Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Confetti */}
      <div className="confetti-container">
        {Array.from({ length: 200 }).map((_, i) => (
          <span
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDuration: `${4 + Math.random() * 6}s`,
              backgroundColor: `hsl(${Math.random() * 360},90%,60%)`,
            }}
          />
        ))}
      </div>

      {/* Toran */}
      <div className="toran">
        {Array.from({ length: 20 }).map((_, i) => (
          <span key={i}>🌿🌸🌿</span>
        ))}
      </div>

      <div className="screen">
        <h1 className="screen-title">🎉 <span>Today Celebrations</span> 🎉</h1>

        <div className="flower-house">

          {/* Flower ring */}
          <div className="flower-ring">
            {Array.from({ length: 15 }).map((_, i) => (
              <span key={i}>🌸🌺</span>
            ))}
          </div>

          {/* Card */}
          <div className="card-wrapper">



            {openCard && (
              <div className="blast-layer">
                {Array.from({ length: 500 }).map((_, i) => {
                  const x = (Math.random() - 0.5) * 1600;
                  const y = (Math.random() - 0.5) * 900;

                  const isAnniversary = item.type === "ANNIVERSARY";

                  return (
                    <span
                      key={i}
                      className={isAnniversary ? "heart" : "flower"}
                      style={{
                        "--x": `${x}px`,
                        "--y": `${y}px`,
                        fontSize: `${18 + Math.random() * 30}px`,
                        animationDuration: `${6 + Math.random() * 6}s`,
                        filter: `hue-rotate(${Math.random() * 360}deg)`
                      }}
                    >
                      {isAnniversary
                        ? ["💖", "💗", "💓", "💞", "💕", "❤️", "🩷"][Math.floor(Math.random() * 7)]
                        : ["🌸", "🌺", "🌼", "🌹", "🌷", "💮", "🏵️"][Math.floor(Math.random() * 7)]
                      }
                    </span>
                  );
                })}
              </div>
            )}

            <div className={`card ${openCard ? "card-open" : ""}`} >
              {/* <h1 className="title">{item.title}</h1> */}
              <h1 className="title">{formattedTitle[item.title] || item.title}</h1>

              <h2 className="name">
                🌼 {item.emp.name} 🌼
                <span className="name-particles">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <span key={i} className="spark"></span>
                  ))}
                </span>
              </h2>

              <p className="role">{item.emp.role}</p>

              <p className="message">
                {item.type === "BIRTHDAY"
                  ? birthdayWishes[cardIndex % birthdayWishes.length]
                  : anniversaryWishes[cardIndex % anniversaryWishes.length]}
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}











