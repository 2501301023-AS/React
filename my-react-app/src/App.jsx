// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// export default App
import React from "react";
export default function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "30px",
        minHeight: "150vh",
        background: "#f0f0f0",
        flexWrap: "wrap",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "480px",
          height: "320px",
          background: "#000",
          color: "#fff",
          borderRadius: "12px",
          position: "relative",
          overflow: "hidden",
          boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
        }}
      >
        <img
          src="/my-react-app/src/assets/react.svg"
          alt="Profile"
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "3px solid #fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        />

        <div
          style={{
            position: "relative",
            padding: "25px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            height: "100%",
          }}
        >
          <h1 style={{ margin: 0 }}>ASHISH KUMAR</h1>

          <h3
            style={{
              margin: "5px 0 20px",
              color: "#ff3333",
            }}
          >
            WEB DEVELOPER
          </h3>

          <p style={{ marginTop: 20 }}>📞 +91 7496002241</p>
          <p style={{ marginTop: 20 }}>✉️ Ashishkumar21@gmail.com</p>
          <p style={{ marginTop: 20 }}>📍 Panipat, India</p>

          <a
            href="https://www.linkedin.com/in/ashishkumar2008/"
            target="_blank"
            rel="noreferrer"
            style={{
              position: "absolute",
              // bottom: "25px",
              right: "25px",
              color: "#fff",
              textDecoration: "none",
              fontWeight: "900",
              background: "rgba(255,255,255,0.1)",
              padding: "8px 12px",
              borderRadius: "999px",
            }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}