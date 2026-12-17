import { Outlet } from "@tanstack/react-router";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import LineFab from "@/components/site/LineFab";
import { CartProvider } from "@/components/site/CartContext";

export default function SiteLayout() {
  return (
    <CartProvider>
      <div className="relative isolate flex min-h-screen flex-col">
        <style>{`
          .gn-global-contours {
            position: fixed;
            inset: 0;
            z-index: 0;
            pointer-events: none;
            opacity: .22;
            overflow: hidden;
          }
          .gn-global-contours svg {
            width: 125%;
            height: 100%;
            min-height: 100vh;
            animation: gn-global-drift 28s ease-in-out infinite alternate;
          }
          .gn-global-contours path,
          .gn-global-contours ellipse,
          .gn-global-contours circle {
            fill: none;
            stroke: #7d8069;
            stroke-width: 1;
            vector-effect: non-scaling-stroke;
          }
          .gn-layout-content { position: relative; z-index: 1; }
          @keyframes gn-global-drift {
            from { transform: translate3d(-2.5%, -1%, 0) scale(1.015) rotate(-.35deg); }
            to { transform: translate3d(2.5%, 1.2%, 0) scale(1.04) rotate(.35deg); }
          }
          @media (prefers-reduced-motion: reduce) {
            .gn-global-contours svg { animation: none; }
          }
        `}</style>
        <div className="gn-global-contours" aria-hidden="true">
          <svg viewBox="0 0 1200 1800" preserveAspectRatio="xMidYMid slice">
            <g transform="translate(-40 0)">
              <path d="M-120 180 C120 70 310 120 430 260 C560 410 690 350 820 200 C980 10 1130 80 1320 260" />
              <path d="M-100 240 C120 130 280 170 390 300 C530 470 700 410 820 270 C980 80 1160 130 1320 310" />
              <path d="M-80 540 C130 390 320 460 430 610 C560 790 730 700 880 530 C1020 380 1130 430 1320 560" />
              <path d="M-100 610 C120 470 310 520 420 680 C550 860 760 790 900 620 C1040 460 1160 500 1320 620" />
              <path d="M-80 980 C100 820 290 900 430 1040 C590 1200 760 1120 900 940 C1040 780 1170 840 1320 980" />
              <path d="M-100 1060 C90 900 300 980 450 1120 C610 1270 790 1200 930 1020 C1070 860 1180 920 1320 1050" />
              <ellipse cx="970" cy="720" rx="170" ry="95" transform="rotate(-18 970 720)" />
              <ellipse cx="240" cy="1190" rx="145" ry="82" transform="rotate(24 240 1190)" />
              <circle cx="760" cy="145" r="78" />
              <circle cx="1090" cy="1280" r="62" />
            </g>
          </svg>
        </div>
        <div className="gn-layout-content flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
        <LineFab />
        </div>
      </div>
    </CartProvider>
  );
}