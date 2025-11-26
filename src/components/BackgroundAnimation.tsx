// export default function BackgroundAnimation() {
//   return (
//     <>
//       <style>{`
//         @keyframes flow {
//           0%, 100% { stroke-dashoffset: 0; }
//           50% { stroke-dashoffset: 100; }
//         }

//         @keyframes flow-delayed {
//           0%, 100% { stroke-dashoffset: 0; }
//           50% { stroke-dashoffset: -100; }
//         }

//         @keyframes flow-slow {
//           0%, 100% { stroke-dashoffset: 0; }
//           50% { stroke-dashoffset: 50; }
//         }

//         @keyframes ping-slow {
//           0%, 100% { 
//             transform: scale(1);
//             opacity: 0.6;
//           }
//           50% { 
//             transform: scale(2);
//             opacity: 0;
//           }
//         }

//         .animate-flow {
//           stroke-dasharray: 100;
//           animation: flow 8s ease-in-out infinite;
//         }

//         .animate-flow-delayed {
//           stroke-dasharray: 100;
//           animation: flow-delayed 10s ease-in-out infinite;
//           animation-delay: 1s;
//         }

//         .animate-flow-slow {
//           stroke-dasharray: 100;
//           animation: flow-slow 12s ease-in-out infinite;
//           animation-delay: 0.5s;
//         }

//         .animate-ping-slow {
//           animation: ping-slow 4s cubic-bezier(0, 0, 0.2, 1) infinite;
//         }

//         .animation-delay-1500 {
//           animation-delay: 1.5s;
//         }

//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }

//         .animation-delay-3500 {
//           animation-delay: 3.5s;
//         }

//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }

//         .animation-delay-5500 {
//           animation-delay: 5.5s;
//         }
//       `}</style>

//       <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
//         {/* Soft gradient background */}
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/50"></div>

//         {/* LEFT SIDE SVG WAVES */}
        
//         {/* Left – Top */}
//         <svg
//           className="absolute left-8 top-0 h-96 w-56 opacity-40"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <linearGradient id="gradLeftTop" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
//               <stop offset="50%" style={{ stopColor: "#3b82f6", stopOpacity: 0.5 }} />
//               <stop offset="100%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
//             </linearGradient>
//           </defs>
//           <path
//             d="M 20 0 Q 40 100 20 200 T 20 400"
//             stroke="url(#gradLeftTop)"
//             strokeWidth="2"
//             fill="none"
//             className="animate-flow"
//           />
//           <path
//             d="M 35 0 Q 55 120 35 240 T 35 480"
//             stroke="url(#gradLeftTop)"
//             strokeWidth="1.5"
//             fill="none"
//             className="animate-flow-delayed"
//           />
//         </svg>

//         {/* Left – Middle */}
//         <svg
//           className="absolute left-8 top-1/3 h-80 w-52 opacity-40"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <linearGradient id="gradLeftMid" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
//               <stop offset="50%" style={{ stopColor: "#6366f1", stopOpacity: 0.5 }} />
//               <stop offset="100%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
//             </linearGradient>
//           </defs>
//           <path
//             d="M 15 0 Q 30 90 15 180 T 15 360"
//             stroke="url(#gradLeftMid)"
//             strokeWidth="2"
//             fill="none"
//             className="animate-flow-slow"
//           />
//           <path
//             d="M 28 0 Q 43 110 28 220 T 28 440"
//             stroke="url(#gradLeftMid)"
//             strokeWidth="1.5"
//             fill="none"
//             className="animate-flow"
//           />
//         </svg>

//         {/* Left – Bottom */}
//         <svg
//           className="absolute left-8 bottom-0 h-72 w-56 opacity-40"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <linearGradient id="gradLeftBot" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
//               <stop offset="50%" style={{ stopColor: "#8b5cf6", stopOpacity: 0.5 }} />
//               <stop offset="100%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
//             </linearGradient>
//           </defs>
//           <path
//             d="M 18 0 Q 36 85 18 170 T 18 340"
//             stroke="url(#gradLeftBot)"
//             strokeWidth="2"
//             fill="none"
//             className="animate-flow-delayed"
//           />
//         </svg>

//         {/* RIGHT SIDE SVG WAVES */}
        
//         {/* Right – Top */}
//         <svg
//           className="absolute right-8 top-0 h-96 w-56 opacity-40"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <linearGradient id="gradRightTop" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
//               <stop offset="50%" style={{ stopColor: "#3b82f6", stopOpacity: 0.5 }} />
//               <stop offset="100%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
//             </linearGradient>
//           </defs>
//           <path
//             d="M 180 0 Q 160 100 180 200 T 180 400"
//             stroke="url(#gradRightTop)"
//             strokeWidth="2"
//             fill="none"
//             className="animate-flow-slow"
//           />
//           <path
//             d="M 165 0 Q 145 120 165 240 T 165 480"
//             stroke="url(#gradRightTop)"
//             strokeWidth="1.5"
//             fill="none"
//             className="animate-flow"
//           />
//         </svg>

//         {/* Right – Middle */}
//         <svg
//           className="absolute right-8 top-1/3 h-80 w-52 opacity-40"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <linearGradient id="gradRightMid" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
//               <stop offset="50%" style={{ stopColor: "#6366f1", stopOpacity: 0.5 }} />
//               <stop offset="100%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
//             </linearGradient>
//           </defs>
//           <path
//             d="M 155 0 Q 140 90 155 180 T 155 360"
//             stroke="url(#gradRightMid)"
//             strokeWidth="2"
//             fill="none"
//             className="animate-flow-delayed"
//           />
//           <path
//             d="M 142 0 Q 127 110 142 220 T 142 440"
//             stroke="url(#gradRightMid)"
//             strokeWidth="1.5"
//             fill="none"
//             className="animate-flow-slow"
//           />
//         </svg>

//         {/* Right – Bottom */}
//         <svg
//           className="absolute right-8 bottom-0 h-72 w-56 opacity-40"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <linearGradient id="gradRightBot" x1="0%" y1="0%" x2="0%" y2="100%">
//               <stop offset="0%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
//               <stop offset="50%" style={{ stopColor: "#8b5cf6", stopOpacity: 0.5 }} />
//               <stop offset="100%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
//             </linearGradient>
//           </defs>
//           <path
//             d="M 162 0 Q 144 85 162 170 T 162 340"
//             stroke="url(#gradRightBot)"
//             strokeWidth="2"
//             fill="none"
//             className="animate-flow"
//           />
//         </svg>

//         {/* PULSING CIRCLES — LEFT */}
//         <div className="absolute left-20 top-20">
//           <div className="w-3 h-3 rounded-full bg-blue-400 opacity-60 animate-ping-slow"></div>
//         </div>
//         <div className="absolute left-24 top-64">
//           <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 opacity-60 animate-ping-slow animation-delay-2000"></div>
//         </div>
//         <div className="absolute left-16 top-96">
//           <div className="w-3 h-3 rounded-full bg-blue-500 opacity-60 animate-ping-slow animation-delay-4000"></div>
//         </div>

//         {/* PULSING CIRCLES — RIGHT */}
//         <div className="absolute right-20 top-24">
//           <div className="w-3 h-3 rounded-full bg-indigo-400 opacity-60 animate-ping-slow animation-delay-1500"></div>
//         </div>
//         <div className="absolute right-24 top-56">
//           <div className="w-2.5 h-2.5 rounded-full bg-purple-400 opacity-60 animate-ping-slow animation-delay-3500"></div>
//         </div>
//         <div className="absolute right-16 top-80">
//           <div className="w-3 h-3 rounded-full bg-blue-400 opacity-60 animate-ping-slow animation-delay-5500"></div>
//         </div>

//         {/* GEOMETRIC SHAPES — LEFT */}
//         <div className="absolute left-16 top-40 w-20 h-20 border border-blue-200/40 rounded-lg rotate-12"></div>
//         <div className="absolute left-20 top-1/2 w-16 h-16 border border-indigo-200/40 rounded-full"></div>
//         <div className="absolute left-18 bottom-64 w-18 h-18 border border-purple-200/40 rounded-lg -rotate-12"></div>

//         {/* GEOMETRIC SHAPES — RIGHT */}
//         <div className="absolute right-16 top-36 w-20 h-20 border border-blue-200/40 rounded-full"></div>
//         <div className="absolute right-20 top-2/3 w-18 h-18 border border-indigo-200/40 rounded-lg rotate-12"></div>
//         <div className="absolute right-18 bottom-56 w-16 h-16 border border-purple-200/40 rounded-lg -rotate-12"></div>
//       </div>
//     </>
//   );
// }



import  "./BackgroundAnimation.css"
export default function BackgroundAnimation() {
  return (
    <>
   
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Soft gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/50"></div>

        {/* LEFT SIDE SVG WAVES */}
        
        {/* Left – Top */}
        <svg
          className="absolute left-8 top-0 h-96 w-56 opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gradLeftTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: "#3b82f6", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path
            d="M 20 0 Q 40 100 20 200 T 20 400"
            stroke="url(#gradLeftTop)"
            strokeWidth="2"
            fill="none"
            className="animate-flow"
          />
          <path
            d="M 35 0 Q 55 120 35 240 T 35 480"
            stroke="url(#gradLeftTop)"
            strokeWidth="1.5"
            fill="none"
            className="animate-flow-delayed"
          />
        </svg>

        {/* Left – Middle */}
        <svg
          className="absolute left-8 top-1/3 h-80 w-52 opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gradLeftMid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: "#6366f1", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path
            d="M 15 0 Q 30 90 15 180 T 15 360"
            stroke="url(#gradLeftMid)"
            strokeWidth="2"
            fill="none"
            className="animate-flow-slow"
          />
          <path
            d="M 28 0 Q 43 110 28 220 T 28 440"
            stroke="url(#gradLeftMid)"
            strokeWidth="1.5"
            fill="none"
            className="animate-flow"
          />
        </svg>

        {/* Left – Bottom */}
        <svg
          className="absolute left-8 bottom-0 h-72 w-56 opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gradLeftBot" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: "#8b5cf6", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path
            d="M 18 0 Q 36 85 18 170 T 18 340"
            stroke="url(#gradLeftBot)"
            strokeWidth="2"
            fill="none"
            className="animate-flow-delayed"
          />
        </svg>

        {/* RIGHT SIDE SVG WAVES */}
        
        {/* Right – Top */}
        <svg
          className="absolute right-8 top-0 h-96 w-56 opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gradRightTop" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: "#3b82f6", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#3b82f6", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path
            d="M 180 0 Q 160 100 180 200 T 180 400"
            stroke="url(#gradRightTop)"
            strokeWidth="2"
            fill="none"
            className="animate-flow-slow"
          />
          <path
            d="M 165 0 Q 145 120 165 240 T 165 480"
            stroke="url(#gradRightTop)"
            strokeWidth="1.5"
            fill="none"
            className="animate-flow"
          />
        </svg>

        {/* Right – Middle */}
        <svg
          className="absolute right-8 top-1/3 h-80 w-52 opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gradRightMid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: "#6366f1", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#6366f1", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path
            d="M 155 0 Q 140 90 155 180 T 155 360"
            stroke="url(#gradRightMid)"
            strokeWidth="2"
            fill="none"
            className="animate-flow-delayed"
          />
          <path
            d="M 142 0 Q 127 110 142 220 T 142 440"
            stroke="url(#gradRightMid)"
            strokeWidth="1.5"
            fill="none"
            className="animate-flow-slow"
          />
        </svg>

        {/* Right – Bottom */}
        <svg
          className="absolute right-8 bottom-0 h-72 w-56 opacity-40"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="gradRightBot" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: "#8b5cf6", stopOpacity: 0.5 }} />
              <stop offset="100%" style={{ stopColor: "#8b5cf6", stopOpacity: 0 }} />
            </linearGradient>
          </defs>
          <path
            d="M 162 0 Q 144 85 162 170 T 162 340"
            stroke="url(#gradRightBot)"
            strokeWidth="2"
            fill="none"
            className="animate-flow"
          />
        </svg>

        {/* PULSING CIRCLES — LEFT */}
        <div className="absolute left-20 top-20">
          <div className="w-3 h-3 rounded-full bg-blue-400 opacity-60 animate-ping-slow"></div>
        </div>
        <div className="absolute left-24 top-64">
          <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 opacity-60 animate-ping-slow animation-delay-2000"></div>
        </div>
        <div className="absolute left-16 top-96">
          <div className="w-3 h-3 rounded-full bg-blue-500 opacity-60 animate-ping-slow animation-delay-4000"></div>
        </div>

        {/* PULSING CIRCLES — RIGHT */}
        <div className="absolute right-20 top-24">
          <div className="w-3 h-3 rounded-full bg-indigo-400 opacity-60 animate-ping-slow animation-delay-1500"></div>
        </div>
        <div className="absolute right-24 top-56">
          <div className="w-2.5 h-2.5 rounded-full bg-purple-400 opacity-60 animate-ping-slow animation-delay-3500"></div>
        </div>
        <div className="absolute right-16 top-80">
          <div className="w-3 h-3 rounded-full bg-blue-400 opacity-60 animate-ping-slow animation-delay-5500"></div>
        </div>

        {/* GEOMETRIC SHAPES — LEFT */}
        <div className="absolute left-16 top-40 w-20 h-20 border border-blue-200/40 rounded-lg rotate-12"></div>
        <div className="absolute left-20 top-1/2 w-16 h-16 border border-indigo-200/40 rounded-full"></div>
        <div className="absolute left-18 bottom-64 w-18 h-18 border border-purple-200/40 rounded-lg -rotate-12"></div>

        {/* GEOMETRIC SHAPES — RIGHT */}
        <div className="absolute right-16 top-36 w-20 h-20 border border-blue-200/40 rounded-full"></div>
        <div className="absolute right-20 top-2/3 w-18 h-18 border border-indigo-200/40 rounded-lg rotate-12"></div>
        <div className="absolute right-18 bottom-56 w-16 h-16 border border-purple-200/40 rounded-lg -rotate-12"></div>
      </div>
    </>
  );
}