import { useEffect, useMemo, useState } from "react";
import "./newwishes.css";

/* ================= ADMIN SETTINGS ================= */
const adminSettings = {
  showBirthdays: true,
  showAnniversaries: true,
  showFestivals: false,
  showQuotes: false
};

/* ================= EMPLOYEES ================= */
const employees = [
  {
    id: 1,
    name: "Suryansh Singh",
    role: "Senior Software Engineer",
    dob: "10/03",
    doj: "10/03",
    avatar: "https://i.pravatar.cc/300?img=10"
  },
  {
    id: 7,
    name: "Abhishek Kandaal",
    role: "Senior Software Engineer",
    dob: "10/03",
    doj: "10/03",
    avatar: "https://i.pravatar.cc/300?img=118"
  },
  {
    id: 2,
    name: "Neha Sharma",
    role: "HR Manager",
    dob: "10/03",
    doj: "10/05",
    avatar: "https://i.pravatar.cc/300?img=11"
  }
];

/* ================= FESTIVALS ================= */
const festivals = [
  {
    date: "10/03",
    title: "🇮🇳 Happy Independence Day 🇮🇳",
    subtitle: "Freedom is our pride"
  },
  {
    date: "07/09",
    title: "🌸 Happy Janmashtami 🌸",
    subtitle: "Blessings of Lord Krishna"
  },
  {
    date: "01/11",
    title: "🪔 Happy Diwali 🪔",
    subtitle: "Festival of Lights"
  }
];

/* ================= QUOTES (50+) ================= */
const quotes = [
  { text: "Arise, awake and stop not till the goal is reached.", author: "Swami Vivekananda" },
  { text: "Dream, dream, dream. Dreams transform into thoughts.", author: "A.P.J Abdul Kalam" },
  { text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Do what you can, with what you have.", author: "Theodore Roosevelt" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "Act as if what you do makes a difference.", author: "William James" },
  { text: "If opportunity doesn't knock, build a door.", author: "Milton Berle" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" },
  { text: "The best way out is always through.", author: "Robert Frost" },
  { text: "Well done is better than well said.", author: "Benjamin Franklin" },
  { text: "Keep going. Everything you need will come.", author: "Unknown" },
  { text: "Be so good they can’t ignore you.", author: "Steve Martin" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "Wherever you go, go with all your heart.", author: "Confucius" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Great things never come from comfort zones.", author: "Unknown" }
];

/* ================= WISHES ================= */

const birthdayWishes = [
  "🌸 May your life bloom with happiness! 🌸",
  "🌹 Wishing you endless success and joy! 🌹",
  "⭐ Shine bright always! ⭐",
  "✨ May all your dreams come true! ✨"
];

const anniversaryWishes = [
  "💐 Happy Anniversary! 💐",
  "🏆 Your dedication inspires us!",
  "🎉 Cheers to your success!",
  "💪 Many more years together!"
];

/* ================= COMPONENT ================= */

export default function BirthdayCard() {

  const [index, setIndex] = useState(0);
  const [openCard, setOpenCard] = useState(false);

  /* TODAY DATE */
  const today = useMemo(() => {
    const d = new Date();
    return `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}`;
  }, []);

  /* CREATE EVENTS LIST */
  const events = useMemo(() => {

    const list = [];

    if(adminSettings.showBirthdays || adminSettings.showAnniversaries){

      employees.forEach(emp => {

        if(emp.dob === today && adminSettings.showBirthdays){
          list.push({
            type:"BIRTHDAY",
            emp
          });
        }

        if(emp.doj === today && adminSettings.showAnniversaries){
          list.push({
            type:"ANNIVERSARY",
            emp
          });
        }

      });

    }

    if(adminSettings.showFestivals){

      festivals.forEach(f=>{
        if(f.date === today){
          list.push({
            type:"FESTIVAL",
            festival:f
          });
        }
      });

    }

    if(adminSettings.showQuotes){

      quotes.forEach(q=>{
        list.push({
          type:"QUOTE",
          quote:q
        });
      });

    }

    return list;

  },[today]);

  /* ROTATION */

  useEffect(()=>{

    if(!events.length) return;

    const timer = setInterval(()=>{

      setIndex(i => (i+1) % events.length);
      setOpenCard(false);

      setTimeout(()=>setOpenCard(true),800);

    },15000);

    return ()=>clearInterval(timer);

  },[events.length]);

  useEffect(()=>{
    setTimeout(()=>setOpenCard(true),800);
  },[]);

  if(!events.length){
    return(
      <div className="birthday-container">
        <h2>No Celebrations Today</h2>
      </div>
    );
  }

  const item = events[index];

  return(

<div className="birthday-container">

{/* BUBBLES */}
<div className="bubble-layer">
{Array.from({length:120}).map((_,i)=>(
<span key={i} className="bubble"/>
))}
</div>

{/* CONFETTI */}
<div className="confetti-container">
{Array.from({length:200}).map((_,i)=>(
<span key={i} className="confetti"/>
))}
</div>

<div className="screen">

<h1 className="screen-title">🎉 Today Celebrations 🎉</h1>

<div className="flower-house">

<div className="card-wrapper">

<div className={`card ${openCard?"card-open":""}`}>

{/* ================= BIRTHDAY ================= */}
{item.type==="BIRTHDAY" && (

<>
<h1 className="title">🎂 Happy Birthday 🎂</h1>

<h2 className="name">🌼 {item.emp.name} 🌼</h2>

<p className="role">{item.emp.role}</p>

<p className="message">
{birthdayWishes[index % birthdayWishes.length]}
</p>
</>

)}

{/* ================= ANNIVERSARY ================= */}
{item.type==="ANNIVERSARY" && (

<>
<h1 className="title">💖 Happy Anniversary 💖</h1>

<h2 className="name">🌼 {item.emp.name} 🌼</h2>

<p className="role">{item.emp.role}</p>

<p className="message">
{anniversaryWishes[index % anniversaryWishes.length]}
</p>
</>

)}

{/* ================= FESTIVAL ================= */}

{item.type==="FESTIVAL" && (

<>
<h1 className="title">{item.festival.title}</h1>

<p className="message">{item.festival.subtitle}</p>

<div className="festival-emojis">
{Array.from({length:40}).map((_,i)=>(
<span key={i}>🪔</span>
))}
</div>

</>

)}

{/* ================= QUOTE ================= */}

{item.type==="QUOTE" && (

<>
<p className="quote-text">“{item.quote.text}”</p>

<p className="quote-author">— {item.quote.author}</p>
</>

)}

</div>

</div>

</div>

</div>

</div>

  );

}