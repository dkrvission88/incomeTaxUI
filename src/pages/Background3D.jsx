// import { Canvas } from "@react-three/fiber";
// import { Float, Sphere } from "@react-three/drei";

// export default function Background3D(){

// return(

// <Canvas>

// <Float speed={2}>
// <Sphere args={[1,32,32]}>
// <meshStandardMaterial color="hotpink"/>
// </Sphere>
// </Float>

// </Canvas>

// )

// }

// import { Canvas } from "@react-three/fiber";
// import { Float, Sphere } from "@react-three/drei";

// function FloatingParticles() {
//   return (
//     <>
//       {[...Array(25)].map((_, i) => (
//         <Float key={i} speed={2} rotationIntensity={2}>
//           <Sphere args={[0.2, 16, 16]} position={[
//             (Math.random() - 0.5) * 10,
//             (Math.random() - 0.5) * 10,
//             (Math.random() - 0.5) * 10
//           ]}>
//             <meshStandardMaterial color={i % 2 ? "#ff9933" : "#138808"} />
//           </Sphere>
//         </Float>
//       ))}
//     </>
//   );
// }

// export default function Background3D() {
//   return (
//     <Canvas camera={{ position: [0, 0, 8] }}>
//       <ambientLight intensity={1} />
//       <directionalLight position={[5, 5, 5]} />

//       <FloatingParticles />
//     </Canvas>
//   );
// }



import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";
import { useRef } from "react";

/* 🌙 MOON */
function Moon() {
  const ref = useRef();

  useFrame(({ clock }) => {
    ref.current.position.x = Math.sin(clock.elapsedTime * 0.2) * 5;
    ref.current.position.y = 2 + Math.cos(clock.elapsedTime * 0.2) * 1;
  });

  return (
    <mesh ref={ref} position={[0, 2, -5]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#f5f3ce" emissive="#fff8dc" />
    </mesh>
  );
}

/* 🕊️ BIRDS (flying) */
function Bird({ position, speed }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    ref.current.position.x += speed;

    // reset when out of screen
    if (ref.current.position.x > 10) {
      ref.current.position.x = -10;
    }

    ref.current.position.y += Math.sin(clock.elapsedTime * 2) * 0.01;
  });

  return (
    <mesh ref={ref} position={position}>
      <coneGeometry args={[0.2, 0.5, 8]} />
      <meshStandardMaterial color="white" />
    </mesh>
  );
}

/* 🦌 ANIMAL (moving ground illusion) */
function Animal() {
  const ref = useRef();

  useFrame(({ clock }) => {
    ref.current.position.x = Math.sin(clock.elapsedTime * 0.5) * 3;
  });

  return (
    <mesh ref={ref} position={[0, -2, 0]}>
      <boxGeometry args={[0.8, 0.5, 0.3]} />
      <meshStandardMaterial color="#8B4513" />
    </mesh>
  );
}

/* ✨ FLOATING PARTICLES */
function FloatingParticles() {
  return (
    <>
      {[...Array(25)].map((_, i) => (
        <Float key={i} speed={2} rotationIntensity={2}>
          <Sphere
            args={[0.2, 16, 16]}
            position={[
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.5) * 10
            ]}
          >
            <meshStandardMaterial
              color={i % 2 ? "#ff9933" : "#138808"}
            />
          </Sphere>
        </Float>
      ))}
    </>
  );
}

/* 🌌 MAIN SCENE */
export default function Background3D() {
  return (
    <Canvas camera={{ position: [0, 0, 8] }}>
      
      {/* LIGHT */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} />

      {/* ELEMENTS */}
      <Moon />

      {/* Birds */}
      <Bird position={[-5, 2, 0]} speed={0.03} />
      <Bird position={[-2, 3, 0]} speed={0.02} />
      <Bird position={[-7, 1, 0]} speed={0.025} />

      {/* Animal */}
      <Animal />

      {/* Particles */}
      <FloatingParticles />

    </Canvas>
  );
}