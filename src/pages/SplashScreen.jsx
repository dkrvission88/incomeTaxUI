// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Background3D from "../pages/Background3D";
// import "./splash.css";

// export default function SplashScreen() {
//   const navigate = useNavigate();

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       navigate("/home"); // go to main screen
//     }, 15000); // 15 seconds

//     return () => clearTimeout(timer);
//   }, []);

// //   useEffect(() => {
// //   const seen = localStorage.getItem("seenSplash");

// //   if (seen) {
// //     navigate("/home");
// //   } else {
// //     localStorage.setItem("seenSplash", true);

// //     setTimeout(() => {
// //       navigate("/home");
// //     }, 15000);
// //   }
// // }, []);

//   return (
//     <div className="splash-container">
//       <Background3D />

//       <div className="splash-text">
//         🎉 Welcome to Celebration System 🎉
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Background3D from "../pages/Background3D";
import "./splash.css";

export default function SplashScreen() {
  const navigate = useNavigate();
  const [blast, setBlast] = useState(false);

  const text = "Welcome to Celebration System 🇮🇳".split("");

  useEffect(() => {
    setTimeout(() => setBlast(true), 1000);

    const timer = setTimeout(() => {
      navigate("/home");
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="splash-container">

      <Background3D />

      {/* 🎯 LOGO */}
      <div className="logo">
        <img src="/images/incomtax.png" alt="gov" />
      </div>

      {/* ✨ DANCING TEXT */}
      <div className="text-container">
        {text.map((char, i) => (
          <span
            key={i}
            className="letter"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* 🌸 FLOWER BLAST */}
      {blast && (
        <div className="flower-container">
          {Array.from({ length: 40 }).map((_, i) => (
            <span
              key={i}
              className="flower"
              style={{
                left: Math.random() * 100 + "%",
                top: Math.random() * 100 + "%"
              }}
            >
              🌸
            </span>
          ))}
        </div>
      )}

      {/* 🎊 CONFETTI */}
      {blast && (
        <div className="confetti-container">
          {Array.from({ length: 80 }).map((_, i) => (
            <span
              key={i}
              className="confetti"
              style={{
                left: Math.random() * 100 + "%"
              }}
            />
          ))}
        </div>
      )}

    </div>
  );
}