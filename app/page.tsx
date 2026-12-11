"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Wallet,
  Search,
  CheckCircle2,
  Zap,
  ShoppingCart,
  X,
  CreditCard,
  Home,
  LayoutGrid,
  ReceiptText,
  ShieldCheck,
  Sun,
  Moon,
  MessageCircle,
  LogIn,
  Menu,
  RotateCcw,
  Check,
  Ghost,
  Users,
  Package,
  Archive,
  BadgeCheck,
  Shield,
  Flame,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  History,
  Megaphone,
  ArrowUpDown,
} from "lucide-react";

const RUBY_ICON = "https://m1r.ai/uQ7Se.png";
const TICKET_ICON = "https://m1r.ai/GcWS.png";

const ITEMS_PER_PAGE = 5;

const RANGER_CHARACTERS = [
  {
    id: "priest-ksm",
    name: "Priest KSM",
    shortName: "Priest KSM",
    image: "https://m1r.ai/RoMD.png",
    aura: "from-amber-500/25 to-transparent",
  },
  {
    id: "all-might",
    name: "No.1 Hero All Might",
    shortName: "All Might",
    image: "https://m1r.ai/5v2wv.png",
    aura: "from-yellow-500/25 to-transparent",
  },
  {
    id: "shoto",
    name: "Shoto",
    shortName: "Shoto",
    image: "https://m1r.ai/0oBTu.png",
    aura: "from-sky-500/25 to-transparent",
  },
  {
    id: "katsuki",
    name: "UA High 1-A Katsuki",
    shortName: "Katsuki",
    image: "https://m1r.ai/f3Ywh.png",
    aura: "from-orange-500/25 to-transparent",
  },
  {
    id: "izuku",
    name: "UA High 1-A Izuku",
    shortName: "Izuku",
    image: "https://m1r.ai/64cyF.png",
    aura: "from-emerald-500/25 to-transparent",
  },
];

const ANNOUNCEMENTS = [
  {
    highlight: "RANGER STORE ยินดีต้อนรับครับ",
    text: "ยินดีต้อนรับสู่ร้านค้าซื้อขายไอดี LINE RANGERS อัตโนมัติ 24 ชม.",
  },
  {
    highlight: "โปรโมชั่นเติมเงินโบนัส +10%",
    text: "เติมเครดิตผ่าน TrueMoney Wallet และ PromptPay ยอดเข้าทันทีไม่ต้องรอแอดมิน",
  },
  {
    highlight: "รับประกันไอดีปลอดภัย 100%",
    text: "ทุกไอดีเปลี่ยนรหัสและผูกเมลใหม่ได้ทั้งหมด หากมีปัญหาติดต่อซัพพอร์ตได้ตลอดเวลา",
  },
];

const RECENT_PURCHASES = [
  {
    id: 101,
    productTitle: "ไอดีฟูลทีมโคลาโบ My Hero + Priest KSM",
    buyer: "Pas***",
    timeAgo: "1 นาที",
    price: 2590,
    image: "https://m1r.ai/RoMD.png",
  },
  {
    id: 102,
    productTitle: "ไอดีดองรูบี้ 4,500+ เม็ด + All Might",
    buyer: "Ken***",
    timeAgo: "4 นาที",
    price: 490,
    image: "https://m1r.ai/5v2wv.png",
  },
  {
    id: 103,
    productTitle: "ไอดีเริ่มต้น Shoto + Katsuki แร่ไว",
    buyer: "Nat***",
    timeAgo: "9 นาที",
    price: 54,
    image: "https://m1r.ai/0oBTu.png",
  },
  {
    id: 104,
    productTitle: "ไอดีงบน้อย UA High 1-A Izuku + ตั๋ว 40 ใบ",
    buyer: "Arm***",
    timeAgo: "14 นาที",
    price: 25,
    image: "https://m1r.ai/64cyF.png",
  },
  {
    id: 105,
    productTitle: "ไอดีดองรูบี้ 2,800 เม็ด + Priest KSM",
    buyer: "Top***",
    timeAgo: "18 นาที",
    price: 350,
    image: "https://m1r.ai/RoMD.png",
  },
  {
    id: 106,
    productTitle: "ไอดีเริ่มต้น Shoto + Katsuki แร่ไว",
    buyer: "Min***",
    timeAgo: "23 นาที",
    price: 54,
    image: "https://m1r.ai/f3Ywh.png",
  },
  {
    id: 107,
    productTitle: "ไอดีดองรูบี้ 4,500+ เม็ด + Izuku",
    buyer: "Win***",
    timeAgo: "31 นาที",
    price: 490,
    image: "https://m1r.ai/64cyF.png",
  },
  {
    id: 108,
    productTitle: "ไอดีงบน้อย UA High 1-A Izuku + ตั๋ว 40 ใบ",
    buyer: "Jay***",
    timeAgo: "37 นาที",
    price: 25,
    image: "https://m1r.ai/64cyF.png",
  },
  {
    id: 109,
    productTitle: "ไอดีแชมป์ลีก 3 ประสาน UA High 1-A",
    buyer: "Bos***",
    timeAgo: "45 นาที",
    price: 4200,
    image: "https://m1r.ai/5v2wv.png",
  },
  {
    id: 110,
    productTitle: "ไอดีเริ่มต้น Shoto + Katsuki แร่ไว",
    buyer: "Gun***",
    timeAgo: "52 นาที",
    price: 54,
    image: "https://m1r.ai/0oBTu.png",
  },
];

const MOCK_PRODUCTS = [
  {
    id: 1,
    code: "LR-999",
    badge: "HOT",
    title: "ไอดีฟูลทีมโคลาโบ My Hero + Priest KSM เมต้าลีกตำนาน",
    category: "ไอดีเทพ / ฟูลทีม",
    level: 87,
    expPercent: 78,
    rubies: "1,250",
    tickets: "120",
    gears: "เกียร์ 7 ดาว 12 ชิ้น",
    characters: [
      "Priest KSM",
      "No.1 Hero All Might",
      "Shoto",
      "UA High 1-A Katsuki",
      "UA High 1-A Izuku",
    ],
    stock: 1,
    sold: 4,
    price: 2590,
    highlights: ["ตัวโคลาโบแสง/มืด ครบ", "เกียร์ต้านทานสกิล 100%", "เปลี่ยนรหัสได้ 100%"],
  },
  {
    id: 2,
    code: "LR-989",
    badge: "ขายดี",
    title: "ไอดีดองรูบี้ 4,500+ เม็ด + No.1 Hero All Might & Izuku",
    category: "ไอดีดองรูบี้",
    level: 50,
    expPercent: 62,
    rubies: "4,520",
    tickets: "85",
    gears: "เกียร์ 6 ดาว 20 ชิ้น",
    characters: ["No.1 Hero All Might", "UA High 1-A Izuku"],
    stock: 8,
    sold: 42,
    price: 490,
    highlights: ["รูบี้แท้จากกิจกรรม", "ยังไม่ผูกเบอร์/อีเมลสำรอง", "ส่งรหัสอัตโนมัติทันที"],
  },
  {
    id: 3,
    code: "LR-152",
    badge: "แนะนำ",
    title: "ไอดีเริ่มต้น Shoto + UA High 1-A Katsuki แร่ไว ปั้นง่าย",
    category: "ไอดีเริ่มต้น",
    level: 3,
    expPercent: 45,
    rubies: "320",
    tickets: "35",
    gears: "เกียร์พื้นฐานครบ",
    characters: ["Shoto", "UA High 1-A Katsuki"],
    stock: 9,
    sold: 15,
    price: 54,
    highlights: ["ผ่านด่านหลักครบ", "พร้อมลง PVP ทันที", "รับประกันไอดีปลอดภัย"],
  },
  {
    id: 4,
    code: "LR-141",
    badge: "ใหม่",
    title: "ไอดีดองรูบี้ 2,800 เม็ด + Priest KSM & Shoto สายซัพ+ดาเมจ",
    category: "ไอดีดองรูบี้",
    level: 12,
    expPercent: 85,
    rubies: "2,800",
    tickets: "60",
    gears: "เกียร์ 6 ดาว 10 ชิ้น",
    characters: ["Priest KSM", "Shoto"],
    stock: 10,
    sold: 11,
    price: 350,
    highlights: ["พร้อมปั้นตัวใหม่ 240", "ส่งเมลพร้อมรหัสผ่าน", "ซัพพอร์ตสอนเปลี่ยนรหัส"],
  },
  {
    id: 5,
    code: "LR-131",
    badge: "คุ้มค่า",
    title: "ไอดีงบน้อย UA High 1-A Izuku + ตั๋วกาชา 40 ใบ",
    category: "ไอดีเริ่มต้น",
    level: 3,
    expPercent: 30,
    rubies: "500",
    tickets: "40",
    gears: "เกียร์ 6 ดาว 6 ชิ้น",
    characters: ["UA High 1-A Izuku"],
    stock: 10,
    sold: 27,
    price: 25,
    highlights: ["เหมาะสำหรับคนเริ่มเล่นใหม่", "ฟาร์มสเตจพิเศษสบาย", "รับไอดีใน 1 วินาที"],
  },
  {
    id: 6,
    code: "LR-120",
    badge: "แรร์",
    title: "ไอดีแชมป์ลีก 3 ประสาน UA High 1-A Full Max + เกียร์ลิมิเต็ด",
    category: "ไอดีเทพ / ฟูลทีม",
    level: 99,
    expPercent: 95,
    rubies: "890",
    tickets: "150",
    gears: "เกียร์ 7 ดาว 18 ชิ้น",
    characters: ["Shoto", "UA High 1-A Katsuki", "UA High 1-A Izuku"],
    stock: 2,
    sold: 3,
    price: 4200,
    highlights: ["ทีมป้องกันแกร่ง", "ทรัพยากรอัปเกรดเหลือล้น", "ประวัติขาวสะอาด"],
  },
  {
    id: 7,
    code: "LR-115",
    badge: "ดองหนัก",
    title: "ไอดีดองรูบี้ 6,200 เม็ด + ตั๋วกาชา 210 ใบ พร้อมเปิดตู้ใหม่",
    category: "ไอดีดองรูบี้",
    level: 28,
    expPercent: 52,
    rubies: "6,200",
    tickets: "210",
    gears: "เกียร์ 6 ดาว 15 ชิ้น",
    characters: ["Priest KSM", "No.1 Hero All Might"],
    stock: 5,
    sold: 19,
    price: 690,
    highlights: ["ดองรูบี้+ตั๋วแน่นๆ", "การันตีตัวหน้าตู้สบาย", "เปลี่ยนรหัสได้ทันที"],
  },
  {
    id: 8,
    code: "LR-108",
    badge: "ราคาเบา",
    title: "ไอดีเริ่มต้น No.1 Hero All Might + ตั๋ว 50 ใบ ลุยด่านไว",
    category: "ไอดีเริ่มต้น",
    level: 5,
    expPercent: 68,
    rubies: "450",
    tickets: "50",
    gears: "เกียร์ 6 ดาว 8 ชิ้น",
    characters: ["No.1 Hero All Might"],
    stock: 14,
    sold: 33,
    price: 39,
    highlights: ["ตัวแบกผ่านด่านสบาย", "มีรูบี้และตั๋วพร้อมสุ่มเพิ่ม", "ส่งอัตโนมัติ 24 ชม."],
  },
];

const CATEGORIES = ["ทั้งหมด", "ไอดีเทพ / ฟูลทีม", "ไอดีดองรูบี้", "ไอดีเริ่มต้น"];

type SortOption = "default" | "price-asc" | "price-desc";

// กองหิมะเกาะบนกล่อง/ปุ่ม (ละลายเฉพาะจุดที่เมาส์ผ่าน และค่อยๆ ฟูกลับมาใหม่)
function MeltableSnowCap({
  isDarkMode,
  height = 14,
  insetClass = "left-3 right-3 -top-[9px]",
  meltRadius = 46,
}: {
  isDarkMode: boolean;
  height?: number;
  insetClass?: string;
  meltRadius?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = 0;
    const canvasH = height + 10;
    let cols = 0;
    let currentHeights: Float32Array = new Float32Array(0);
    let targetHeights: Float32Array = new Float32Array(0);
    let cooldowns: Float32Array = new Float32Array(0);
    let mouseX = -9999;
    let mouseY = -9999;

    const init = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = canvas.offsetWidth || parent.offsetWidth;
      if (width <= 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = canvasH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.max(16, Math.ceil(width / 5));
      currentHeights = new Float32Array(cols);
      targetHeights = new Float32Array(cols);
      cooldowns = new Float32Array(cols);

      const phase1 = Math.random() * Math.PI * 2;
      const phase2 = Math.random() * Math.PI * 2;

      for (let i = 0; i < cols; i++) {
        const t = i / (cols - 1);
        const edgeFade = Math.sin(t * Math.PI);
        const wave =
          0.65 +
          0.22 * Math.sin(t * Math.PI * 5 + phase1) +
          0.13 * Math.cos(t * Math.PI * 11 + phase2);
        const h = Math.max(1.5, height * Math.pow(edgeFade, 0.45) * wave);
        targetHeights[i] = h;
        currentHeights[i] = h;
      }
    };

    init();
    const resizeObserver = new ResizeObserver(() => init());
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const render = () => {
      if (width > 0 && cols > 1) {
        ctx.clearRect(0, 0, width, canvasH);
        const step = width / (cols - 1);
        const isMouseNearY = mouseY >= -28 && mouseY <= canvasH + 28;

        for (let i = 0; i < cols; i++) {
          const x = i * step;
          if (isMouseNearY) {
            const dist = Math.abs(x - mouseX);
            if (dist < meltRadius) {
              const factor = 1 - dist / meltRadius;
              currentHeights[i] = Math.max(0, currentHeights[i] - 1.35 * factor);
              cooldowns[i] = 150; // รอ ~2.5 วินาทีก่อนเริ่มเกาะตัวกลับมาใหม่
            }
          }

          if (cooldowns[i] > 0) {
            cooldowns[i] -= 1;
          } else if (currentHeights[i] < targetHeights[i]) {
            currentHeights[i] = Math.min(
              targetHeights[i],
              currentHeights[i] + 0.045
            );
          }
        }

        const baseY = height + 2;
        ctx.beginPath();
        ctx.moveTo(0, baseY);

        for (let i = 0; i < cols; i++) {
          const x = i * step;
          const y = baseY - currentHeights[i];
          if (i === 0) {
            ctx.lineTo(x, y);
          } else {
            const prevX = (i - 1) * step;
            const prevY = baseY - currentHeights[i - 1];
            const midX = (prevX + x) / 2;
            const midY = (prevY + y) / 2;
            ctx.quadraticCurveTo(prevX, prevY, midX, midY);
          }
        }

        ctx.lineTo(width, baseY - currentHeights[cols - 1]);
        ctx.lineTo(width, baseY + 3);
        ctx.lineTo(0, baseY + 3);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, 0, 0, baseY + 3);
        if (isDarkMode) {
          grad.addColorStop(0, "#FFFFFF");
          grad.addColorStop(0.65, "#EEF2FF");
          grad.addColorStop(1, "#C7D2FE");
        } else {
          grad.addColorStop(0, "#FFFFFF");
          grad.addColorStop(0.7, "#F5F3FF");
          grad.addColorStop(1, "#DDD6FE");
        }

        ctx.fillStyle = grad;
        ctx.shadowColor = isDarkMode
          ? "rgba(255, 255, 255, 0.45)"
          : "rgba(139, 92, 246, 0.25)";
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDarkMode, height, meltRadius]);

  return (
    <canvas
      ref={canvasRef}
      style={{ height: `${height + 10}px` }}
      className={`pointer-events-none absolute z-30 w-[calc(100%-1.5rem)] ${insetClass}`}
    />
  );
}

// ระบบหิมะตกทั่วจอ + ผลึกเกล็ดหิมะ + กองหิมะขอบล่างหน้าจอ (ละลายเมื่อเมาส์ชี้แล้วค่อยๆ กลับมา)
function InteractiveSnowSystem({ isDarkMode }: { isDarkMode: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    interface Flake {
      x: number;
      y: number;
      radius: number;
      speedY: number;
      drift: number;
      phase: number;
      isCrystal: boolean;
      rotation: number;
      rotSpeed: number;
      opacity: number;
      meltScale: number;
    }

    interface MeltDrop {
      x: number;
      y: number;
      vy: number;
      alpha: number;
    }

    let flakes: Flake[] = [];
    let meltDrops: MeltDrop[] = [];
    let bottomCols = 0;
    let bottomCurrent: Float32Array = new Float32Array(0);
    let bottomTarget: Float32Array = new Float32Array(0);
    let bottomCooldown: Float32Array = new Float32Array(0);

    let mouseX = -9999;
    let mouseY = -9999;

    const createFlake = (randomY = true): Flake => {
      // เน้นหิมะตกหนาแน่นขึ้นบริเวณขอบซ้ายและขวาเหมือนในรูปตัวอย่าง
      const edgeBias = Math.random();
      let x: number;
      if (edgeBias < 0.28) {
        x = Math.random() * (width * 0.22);
      } else if (edgeBias < 0.56) {
        x = width - Math.random() * (width * 0.22);
      } else {
        x = Math.random() * width;
      }

      const isCrystal = Math.random() < 0.22;
      return {
        x,
        y: randomY ? Math.random() * height : -15,
        radius: isCrystal ? 4.5 + Math.random() * 5.5 : 1.4 + Math.random() * 2.8,
        speedY: 0.45 + Math.random() * 1.15,
        drift: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        isCrystal,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        opacity: isCrystal ? 0.55 + Math.random() * 0.4 : 0.4 + Math.random() * 0.55,
        meltScale: 1,
      };
    };

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const flakeCount = Math.min(130, Math.max(60, Math.floor(width / 12)));
      flakes = Array.from({ length: flakeCount }, () => createFlake(true));

      // กองหิมะสะสมขอบล่างสุดของหน้าจอ
      bottomCols = Math.max(40, Math.ceil(width / 8));
      bottomCurrent = new Float32Array(bottomCols);
      bottomTarget = new Float32Array(bottomCols);
      bottomCooldown = new Float32Array(bottomCols);

      for (let i = 0; i < bottomCols; i++) {
        const t = i / (bottomCols - 1);
        const cornerBoost =
          Math.pow(1 - Math.min(1, t * 4.5), 2) * 14 +
          Math.pow(1 - Math.min(1, (1 - t) * 4.5), 2) * 14;
        const wave =
          12 +
          4.5 * Math.sin(t * Math.PI * 7) +
          2.5 * Math.cos(t * Math.PI * 15) +
          cornerBoost;
        bottomTarget[i] = wave;
        bottomCurrent[i] = wave;
      }
    };

    setup();
    window.addEventListener("resize", setup);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);

    const drawCrystal = (
      x: number,
      y: number,
      r: number,
      rot: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = isDarkMode
        ? `rgba(255, 255, 255, ${alpha})`
        : `rgba(139, 92, 246, ${alpha * 0.7})`;
      ctx.lineWidth = 1.15;
      ctx.lineCap = "round";

      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r);
        // กิ่งผลึกเล็กๆ ตรงปลาย
        ctx.moveTo(0, -r * 0.62);
        ctx.lineTo(-r * 0.26, -r * 0.82);
        ctx.moveTo(0, -r * 0.62);
        ctx.lineTo(r * 0.26, -r * 0.82);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. อัปเดตและวาดหิมะที่กำลังตกลงมา (เอาเมาส์ชี้แล้วละลายหายไป)
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += 0.015;
        f.y += f.speedY;
        f.x += Math.sin(f.phase) * f.drift;
        f.rotation += f.rotSpeed;

        const dx = f.x - mouseX;
        const dy = f.y - mouseY;
        const dist = Math.hypot(dx, dy);

        if (dist < 68) {
          // ละลายเมื่อเข้าใกล้เมาส์
          f.meltScale -= 0.08;
          if (Math.random() < 0.15 && f.meltScale > 0.3) {
            meltDrops.push({
              x: f.x,
              y: f.y,
              vy: 1.5 + Math.random() * 1.5,
              alpha: 0.7,
            });
          }
        } else if (f.meltScale < 1 && f.meltScale > 0.15) {
          // ค่อยๆ จับตัวกลับมาเมื่อพ้นรัศมีเมาส์
          f.meltScale = Math.min(1, f.meltScale + 0.025);
        }

        if (f.meltScale <= 0.05 || f.y > height + 16) {
          flakes[i] = createFlake(false);
          continue;
        }

        const effectiveR = f.radius * f.meltScale;
        const effectiveAlpha = f.opacity * f.meltScale;

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, effectiveR, f.rotation, effectiveAlpha);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, effectiveR, 0, Math.PI * 2);
          ctx.fillStyle = isDarkMode
            ? `rgba(255, 255, 255, ${effectiveAlpha})`
            : `rgba(168, 85, 247, ${effectiveAlpha * 0.55})`;
          ctx.fill();
        }
      }

      // หยดน้ำเล็กๆ ตอนหิมะละลาย
      for (let i = meltDrops.length - 1; i >= 0; i--) {
        const drop = meltDrops[i];
        drop.y += drop.vy;
        drop.alpha -= 0.035;
        if (drop.alpha <= 0) {
          meltDrops.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(drop.x, drop.y, 1.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 230, 253, ${drop.alpha})`;
        ctx.fill();
      }

      // 2. กองหิมะสะสมตลอดแนวขอบล่างของหน้าจอ (ละลายเมื่อเมาส์ชี้แล้วค่อยๆ เกาะตัวกลับมาใหม่)
      if (bottomCols > 1) {
        const step = width / (bottomCols - 1);
        const nearBottom = mouseY > height - 75;

        for (let i = 0; i < bottomCols; i++) {
          const x = i * step;
          if (nearBottom) {
            const dist = Math.abs(x - mouseX);
            if (dist < 75) {
              const factor = 1 - dist / 75;
              bottomCurrent[i] = Math.max(0, bottomCurrent[i] - 1.45 * factor);
              bottomCooldown[i] = 170; // รอ ~2.8 วินาทีแล้วค่อยๆ ฟูกลับมา
            }
          }

          if (bottomCooldown[i] > 0) {
            bottomCooldown[i] -= 1;
          } else if (bottomCurrent[i] < bottomTarget[i]) {
            bottomCurrent[i] = Math.min(
              bottomTarget[i],
              bottomCurrent[i] + 0.045
            );
          }
        }

        ctx.beginPath();
        ctx.moveTo(0, height);

        for (let i = 0; i < bottomCols; i++) {
          const x = i * step;
          const y = height - bottomCurrent[i];
          if (i === 0) {
            ctx.lineTo(x, y);
          } else {
            const prevX = (i - 1) * step;
            const prevY = height - bottomCurrent[i - 1];
            const midX = (prevX + x) / 2;
            const midY = (prevY + y) / 2;
            ctx.quadraticCurveTo(prevX, prevY, midX, midY);
          }
        }

        ctx.lineTo(width, height - bottomCurrent[bottomCols - 1]);
        ctx.lineTo(width, height);
        ctx.closePath();

        const groundGrad = ctx.createLinearGradient(0, height - 28, 0, height);
        if (isDarkMode) {
          groundGrad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
          groundGrad.addColorStop(0.55, "rgba(226, 232, 240, 0.95)");
          groundGrad.addColorStop(1, "rgba(148, 163, 184, 0.95)");
        } else {
          groundGrad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
          groundGrad.addColorStop(0.6, "rgba(243, 232, 255, 0.96)");
          groundGrad.addColorStop(1, "rgba(216, 180, 254, 0.95)");
        }

        ctx.fillStyle = groundGrad;
        ctx.shadowColor = isDarkMode
          ? "rgba(255, 255, 255, 0.35)"
          : "rgba(139, 92, 246, 0.25)";
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", setup);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [isDarkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}

// แถบประกาศเลื่อนแบบ Marquee + หิมะเกาะด้านบน
function AnnouncementMarquee({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <div className="relative z-20 mx-auto mt-4 max-w-7xl px-4 sm:px-6">
      <div className="relative">
        <MeltableSnowCap
          isDarkMode={isDarkMode}
          height={12}
          insetClass="left-4 right-4 -top-[9px]"
          meltRadius={52}
        />
        <div
          className={`group flex items-center overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-500 ${
            isDarkMode
              ? "border-white/10 bg-[#100F16]/90 shadow-lg shadow-black/40"
              : "border-slate-200/90 bg-white/90 shadow-md shadow-purple-900/5"
          }`}
        >
          <div
            className={`relative flex shrink-0 items-center gap-2.5 border-r px-4 py-2.5 sm:px-5 ${
              isDarkMode
                ? "border-white/10 bg-[#181622] text-white"
                : "border-purple-100 bg-purple-50/90 text-purple-950"
            }`}
          >
            <span className="absolute top-2 bottom-2 left-1.5 w-[3px] rounded-full bg-gradient-to-b from-purple-400 via-white to-fuchsia-400" />
            <Megaphone
              className={`ml-1 h-4 w-4 ${
                isDarkMode ? "text-purple-400" : "text-purple-600"
              }`}
            />
            <span className="text-xs font-bold tracking-wide sm:text-sm">ประกาศ</span>
          </div>

          <div className="relative flex-1 overflow-hidden py-2.5">
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r ${
                isDarkMode ? "from-[#100F16] to-transparent" : "from-white to-transparent"
              }`}
            />
            <div
              className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l ${
                isDarkMode ? "from-[#100F16] to-transparent" : "from-white to-transparent"
              }`}
            />

            <div className="animate-marquee flex w-max items-center whitespace-nowrap group-hover:[animation-play-state:paused]">
              {[...ANNOUNCEMENTS, ...ANNOUNCEMENTS].map((item, idx) => (
                <div key={idx} className="flex items-center text-xs sm:text-[13px]">
                  <span className="mx-5 inline-block text-purple-400">✦</span>
                  <span
                    className={`font-bold ${
                      isDarkMode ? "text-white" : "text-slate-900"
                    }`}
                  >
                    {item.highlight}
                  </span>
                  <span
                    className={`ml-2.5 font-normal ${
                      isDarkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ป้ายโล่เลเวลสีเหลืองพร้อมหลอด EXP สีเขียว + แสงปาดเป็นช่วงๆ
function RangerLevelBadge({
  level,
  expPercent = 70,
  delayIndex = 0,
}: {
  level: number | string;
  expPercent?: number;
  delayIndex?: number;
}) {
  const barWidth = Math.max(12, Math.min(92, expPercent));

  return (
    <div
      title={`เลเวล ${level}`}
      className="relative inline-flex select-none items-center justify-center transition-transform duration-300 group-hover:scale-105"
    >
      <div
        className="pointer-events-none absolute inset-1 z-20 overflow-hidden"
        style={{
          clipPath: "polygon(14% 6%, 86% 6%, 94% 14%, 94% 58%, 50% 94%, 6% 58%, 6% 14%)",
        }}
      >
        <span
          style={{ animationDelay: `${(delayIndex * 0.7) % 3.5}s` }}
          className="animate-sheen-badge absolute inset-y-0 -left-full w-3/4 bg-gradient-to-r from-transparent via-white/75 to-transparent"
        />
      </div>

      <svg
        viewBox="0 0 88 94"
        className="h-[66px] w-[62px] drop-shadow-[0_4px_8px_rgba(0,0,0,0.55)]"
      >
        <defs>
          <linearGradient id="rangerGoldShield" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF69B" />
            <stop offset="22%" stopColor="#FFE135" />
            <stop offset="75%" stopColor="#F5B800" />
            <stop offset="100%" stopColor="#D48800" />
          </linearGradient>
          <linearGradient id="rangerGreenExp" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ADE80" />
            <stop offset="45%" stopColor="#16A34A" />
            <stop offset="100%" stopColor="#14532D" />
          </linearGradient>
        </defs>

        <path
          d="M12 6 H76 A6 6 0 0 1 82 12 V54 C82 70 44 88 44 88 C44 88 6 70 6 54 V12 A6 6 0 0 1 12 6 Z"
          fill="url(#rangerGoldShield)"
          stroke="#4A2500"
          strokeWidth="5.5"
          strokeLinejoin="round"
        />
        <path
          d="M14 10 H74"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        <rect
          x="15"
          y="16"
          width="58"
          height="12"
          rx="6"
          fill="#8C5319"
          stroke="#4A2500"
          strokeWidth="3"
        />
        <rect
          x="17.5"
          y="18.5"
          width={(53 * barWidth) / 100}
          height="7"
          rx="3.5"
          fill="url(#rangerGreenExp)"
        />
        <text
          x="44"
          y="45"
          textAnchor="middle"
          fill="#783F04"
          fontSize="14.5"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          เลเวล
        </text>
        <text
          x="44"
          y="71"
          textAnchor="middle"
          fill="#4A2500"
          fontSize={String(level).length >= 3 ? "22" : "27"}
          fontWeight="900"
          fontFamily="sans-serif"
        >
          {level}
        </text>
      </svg>
    </div>
  );
}

// พื้นหลังเคลื่อนไหวออโรร่า
function AnimatedBackground({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          isDarkMode ? "opacity-25" : "opacity-35"
        }`}
        style={{
          backgroundImage: isDarkMode
            ? "radial-gradient(rgba(168, 85, 247, 0.28) 1px, transparent 1px)"
            : "radial-gradient(rgba(139, 44, 245, 0.2) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <motion.div
        animate={{
          x: [0, 80, -40, 0],
          y: [0, 60, 100, 0],
          scale: [1, 1.2, 0.92, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full blur-[130px] transition-colors duration-700 ${
          isDarkMode ? "bg-purple-600/25" : "bg-purple-400/35"
        }`}
      />

      <motion.div
        animate={{
          x: [0, -90, 45, 0],
          y: [0, 85, -35, 0],
          scale: [1, 0.88, 1.18, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute top-1/4 -right-28 h-[500px] w-[500px] rounded-full blur-[140px] transition-colors duration-700 ${
          isDarkMode ? "bg-fuchsia-600/20" : "bg-fuchsia-300/35"
        }`}
      />

      <motion.div
        animate={{
          x: [0, 70, -70, 0],
          y: [0, -65, 35, 0],
          scale: [1, 1.15, 0.94, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className={`absolute -bottom-32 left-1/3 h-[440px] w-[440px] rounded-full blur-[130px] transition-colors duration-700 ${
          isDarkMode ? "bg-violet-600/20" : "bg-indigo-300/35"
        }`}
      />
    </div>
  );
}

// กล่องประวัติการซื้อเรียลไทม์มุมซ้ายล่าง
function LiveRecentPurchasesWidget({ isDarkMode }: { isDarkMode: boolean }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (isHovered || isCollapsed || isDismissed) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % RECENT_PURCHASES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isHovered, isCollapsed, isDismissed]);

  if (isDismissed) {
    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsDismissed(false)}
        className={`fixed bottom-6 left-4 z-40 flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition ${
          isDarkMode
            ? "border-purple-500/30 bg-[#111018]/90 text-purple-300 shadow-black/60 hover:border-purple-400 hover:bg-[#1A1726]"
            : "border-purple-300 bg-white/95 text-purple-700 shadow-purple-900/10 hover:border-purple-500 hover:bg-purple-50"
        }`}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <History className="h-3.5 w-3.5" />
        <span>สั่งซื้อล่าสุด (10)</span>
      </motion.button>
    );
  }

  const currentOrder = RECENT_PURCHASES[currentIndex];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-6 left-4 z-40 w-[310px] sm:w-[340px]"
    >
      <div className="relative">
        <MeltableSnowCap
          isDarkMode={isDarkMode}
          height={10}
          insetClass="left-3 right-3 -top-[8px]"
          meltRadius={40}
        />
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className={`relative overflow-hidden rounded-2xl border backdrop-blur-xl transition-colors duration-500 ${
            isDarkMode
              ? isHovered
                ? "border-purple-500/60 bg-[#0E0D14]/95 shadow-[0_0_30px_rgba(139,44,245,0.28)]"
                : "border-white/10 bg-[#0E0D14]/95 shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
              : isHovered
              ? "border-purple-400 bg-white/95 shadow-[0_10px_30px_rgba(139,44,245,0.18)]"
              : "border-slate-200/90 bg-white/95 shadow-[0_10px_30px_rgba(15,23,42,0.12)]"
          }`}
        >
          <div
            className={`pointer-events-none absolute -top-10 left-1/2 h-20 w-48 -translate-x-1/2 rounded-full bg-purple-600/20 blur-2xl transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />

          <div
            className={`relative z-10 flex items-center justify-between border-b px-3.5 py-2.5 ${
              isDarkMode ? "border-white/10" : "border-slate-100"
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className={`text-xs font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                สั่งซื้อล่าสุด
              </span>
              <span
                className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                  isDarkMode ? "bg-white/5 text-slate-400" : "bg-purple-50 text-purple-700"
                }`}
              >
                {isHovered ? `10 รายการ` : `${currentIndex + 1}/${RECENT_PURCHASES.length}`}
              </span>
            </div>

            <div className={`flex items-center gap-1 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
              <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                title={isCollapsed ? "ขยาย" : "ย่อ"}
                className={`rounded-md p-1 transition ${
                  isDarkMode ? "hover:bg-white/10 hover:text-white" : "hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {isCollapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
              <button
                onClick={() => setIsDismissed(true)}
                title="ปิดหน้าต่าง"
                className={`rounded-md p-1 transition ${
                  isDarkMode ? "hover:bg-white/10 hover:text-rose-400" : "hover:bg-rose-50 hover:text-rose-600"
                }`}
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {!isCollapsed && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: "easeInOut" }}
              >
                {isHovered ? (
                  <div
                    className={`themed-scrollbar max-h-[320px] divide-y overflow-y-auto px-2 py-1.5 ${
                      isDarkMode ? "divide-white/5" : "divide-slate-100"
                    }`}
                  >
                    {RECENT_PURCHASES.map((order, idx) => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.025 }}
                        className={`group/item flex items-center justify-between gap-2.5 rounded-xl px-2 py-2 transition ${
                          isDarkMode ? "hover:bg-purple-500/10" : "hover:bg-purple-50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div
                            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border p-1 ${
                              isDarkMode
                                ? "border-white/10 bg-[#181624] group-hover/item:border-purple-400/50"
                                : "border-slate-200 bg-slate-50 group-hover/item:border-purple-400"
                            }`}
                          >
                            <img src={order.image} alt="" className="h-full w-full object-contain drop-shadow" />
                            <span
                              className={`absolute -top-1.5 -left-1.5 flex h-4 w-4 items-center justify-center rounded-full border font-mono text-[9px] font-bold ${
                                isDarkMode
                                  ? "border-purple-500/30 bg-[#1F1B2E] text-purple-300"
                                  : "border-purple-200 bg-purple-100 text-purple-700"
                              }`}
                            >
                              {idx + 1}
                            </span>
                          </div>

                          <div className="min-w-0">
                            <p
                              className={`truncate text-xs font-bold ${
                                isDarkMode
                                  ? "text-white group-hover/item:text-purple-300"
                                  : "text-slate-800 group-hover/item:text-purple-700"
                              }`}
                            >
                              {order.productTitle}
                            </p>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-400">
                              <span className={`font-mono ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                                {order.buyer}
                              </span>
                              <span>•</span>
                              <span className={`font-semibold ${isDarkMode ? "text-purple-400" : "text-purple-600"}`}>
                                ฿{order.price.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>

                        <span className="shrink-0 text-[11px] font-medium text-slate-400">{order.timeAgo}</span>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="relative px-3.5 py-3">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentOrder.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border p-1.5 shadow-inner ${
                              isDarkMode
                                ? "border-purple-400/25 bg-gradient-to-b from-[#1F1A30] to-[#13101E]"
                                : "border-purple-200 bg-gradient-to-b from-purple-50 to-white"
                            }`}
                          >
                            <img
                              src={currentOrder.image}
                              alt=""
                              className="h-full w-full object-contain drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]"
                            />
                          </div>

                          <div className="min-w-0">
                            <p className={`truncate text-xs font-bold sm:text-[13px] ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                              {currentOrder.productTitle}
                            </p>
                            <p className={`mt-0.5 font-mono text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                              {currentOrder.buyer}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <span className="text-xs font-medium text-slate-400">{currentOrder.timeAgo}</span>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <div className={`absolute right-0 bottom-0 left-0 h-[2.5px] ${isDarkMode ? "bg-white/5" : "bg-slate-100"}`}>
                      <motion.div
                        key={currentIndex}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4, ease: "linear" }}
                        className="h-full bg-gradient-to-r from-violet-500 via-purple-400 to-fuchsia-400 shadow-[0_0_8px_rgba(168,85,247,0.8)]"
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [themePulseKey, setThemePulseKey] = useState(0);
  const [pulseOrigin, setPulseOrigin] = useState({ x: "85%", y: "40px" });
  const [activeNav, setActiveNav] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด");
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOption>("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<(typeof MOCK_PRODUCTS)[0] | null>(null);

  const productsTopRef = useRef<HTMLDivElement>(null);

  const handleThemeToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    setPulseOrigin({ x: `${x}px`, y: `${y}px` });
    setThemePulseKey((prev) => prev + 1);

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (!doc.startViewTransition) {
      setIsDarkMode((prev) => !prev);
      return;
    }

    const transition = doc.startViewTransition(() => {
      setIsDarkMode((prev) => !prev);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 580,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const toggleCharacter = (charName: string) => {
    setSelectedCharacters((prev) =>
      prev.includes(charName) ? prev.filter((c) => c !== charName) : [...prev, charName]
    );
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value: SortOption) => {
    setSortOrder(value);
    setCurrentPage(1);
  };

  const filteredProducts = MOCK_PRODUCTS.filter((item) => {
    const matchCategory = selectedCategory === "ทั้งหมด" || item.category === selectedCategory;
    const matchCharacters =
      selectedCharacters.length === 0 ||
      selectedCharacters.every((char) => item.characters.includes(char));
    const matchSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.characters.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchCharacters && matchSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "price-asc") return a.price - b.price;
    if (sortOrder === "price-desc") return b.price - a.price;
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    const targetPage = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(targetPage);
    if (productsTopRef.current) {
      const topPos = productsTopRef.current.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: topPos, behavior: "smooth" });
    }
  };

  const totalProducts = MOCK_PRODUCTS.length;
  const totalStock = MOCK_PRODUCTS.reduce((sum, item) => sum + item.stock, 0);
  const totalSold = MOCK_PRODUCTS.reduce((sum, item) => sum + item.sold, 0);

  const stats = [
    { label: "ผู้ใช้งาน", value: "2,480", icon: Users, accent: "text-purple-500" },
    { label: "สินค้า", value: totalProducts.toLocaleString(), icon: Package, accent: "text-violet-500" },
    { label: "คลังสินค้า", value: totalStock.toLocaleString(), icon: Archive, accent: "text-fuchsia-500" },
    { label: "ขายแล้ว", value: totalSold.toLocaleString(), icon: BadgeCheck, accent: "text-emerald-500" },
  ];

  const navItems = [
    { id: "home", label: "หน้าแรก", href: "#", icon: Home },
    { id: "products", label: "สินค้าทั้งหมด", href: "#products", icon: LayoutGrid },
    { id: "topup", label: "เติมเงิน", href: "#topup", icon: Wallet },
    { id: "history", label: "ประวัติสั่งซื้อ", href: "#history", icon: ReceiptText },
    { id: "warranty", label: "ประกันไอดี", href: "#warranty", icon: ShieldCheck },
  ];

  return (
    <div
      className={`relative min-h-screen transition-colors duration-500 selection:bg-purple-500 selection:text-white ${
        isDarkMode ? "bg-[#08070C] text-slate-100" : "bg-[#F6F5FA] text-slate-900"
      }`}
    >
      {/* สไตล์ View Transition + Marquee + Light Sheen Sweep + Scrollbar */}
      <style jsx global>{`
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none;
          mix-blend-mode: normal;
        }
        ::view-transition-new(root) {
          z-index: 9999;
        }
        ::view-transition-old(root) {
          z-index: 1;
        }

        @keyframes marquee-scroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee-scroll 26s linear infinite;
        }

        @keyframes sheen-sweep {
          0%,
          64% {
            transform: translateX(-160%) skewX(-24deg);
            opacity: 0;
          }
          72% {
            opacity: 1;
          }
          92% {
            transform: translateX(340%) skewX(-24deg);
            opacity: 1;
          }
          100% {
            transform: translateX(340%) skewX(-24deg);
            opacity: 0;
          }
        }

        @keyframes sheen-sweep-card {
          0%,
          70% {
            transform: translateX(-120%) skewX(-24deg);
            opacity: 0;
          }
          78% {
            opacity: 1;
          }
          95% {
            transform: translateX(260%) skewX(-24deg);
            opacity: 1;
          }
          100% {
            transform: translateX(260%) skewX(-24deg);
            opacity: 0;
          }
        }

        .animate-sheen-badge {
          animation: sheen-sweep 4.2s ease-in-out infinite;
        }

        .animate-sheen-char {
          animation: sheen-sweep 5s ease-in-out infinite;
        }

        .animate-sheen-button {
          animation: sheen-sweep 3.8s ease-in-out infinite;
        }

        .animate-sheen-card {
          animation: sheen-sweep-card 6.5s ease-in-out infinite;
        }

        html {
          scrollbar-width: thin;
          scrollbar-color: ${isDarkMode ? "#7e22ce #0b0912" : "#a855f7 #ede9fe"};
        }
        ::-webkit-scrollbar {
          width: 9px;
          height: 9px;
        }
        ::-webkit-scrollbar-track {
          background: ${isDarkMode ? "#0b0912" : "#f3e8ff"};
          border-left: 1px solid ${isDarkMode ? "rgba(168, 85, 247, 0.14)" : "rgba(168, 85, 247, 0.2)"};
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #8b2cf5 0%, #c026d3 100%);
          border-radius: 9999px;
          border: 2px solid ${isDarkMode ? "#0b0912" : "#f3e8ff"};
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #a855f7 0%, #e879f9 100%);
        }
        .themed-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .themed-scrollbar::-webkit-scrollbar-track {
          background: transparent;
          border: none;
        }
      `}</style>

      {/* ระบบหิมะตกทั่วจอ + กองหิมะขอบล่างหน้าจอ (ละลายเมื่อเมาส์ชี้แล้วค่อยๆ เกาะตัวกลับมาใหม่) */}
      <InteractiveSnowSystem isDarkMode={isDarkMode} />

      {/* วงแหวนแสงกระเพื่อมตอนสลับธีม */}
      {themePulseKey > 0 && (
        <motion.div
          key={themePulseKey}
          initial={{ opacity: 0.55, scale: 0 }}
          animate={{ opacity: 0, scale: 3.5 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          style={{
            left: pulseOrigin.x,
            top: pulseOrigin.y,
            transform: "translate(-50%, -50%)",
          }}
          className={`pointer-events-none fixed z-50 h-40 w-40 rounded-full blur-2xl ${
            isDarkMode ? "bg-purple-500/40" : "bg-amber-300/60"
          }`}
        />
      )}

      {/* พื้นหลังเคลื่อนไหว */}
      <AnimatedBackground isDarkMode={isDarkMode} />

      {/* เส้นแถบสีม่วงด้านบนสุด */}
      <div className="relative z-10 h-1 w-full bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-600" />

      {/* Floating Pill Navbar */}
      <header className="sticky top-3 z-40 px-4 sm:px-6">
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-md transition-colors duration-500 ${
            isDarkMode
              ? "border-white/10 bg-[#111015]/85 shadow-2xl shadow-black/60"
              : "border-slate-200/80 bg-white/85 shadow-xl shadow-purple-900/5"
          }`}
        >
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2.5 pl-1">
              <motion.div
                whileHover={{ rotate: 12, scale: 1.08 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  isDarkMode ? "bg-purple-600/20 text-purple-400" : "bg-purple-100 text-purple-600"
                }`}
              >
                <Zap className="h-5 w-5 fill-purple-500 text-purple-500" />
              </motion.div>
              <span className={`text-lg font-extrabold tracking-wider ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                RANGER<span className="text-purple-500">STORE</span>
              </span>
            </a>

            <nav className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setActiveNav(item.id)}
                    className={`relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? isDarkMode
                          ? "text-white"
                          : "text-purple-800 font-semibold"
                        : isDarkMode
                        ? "text-slate-400 hover:text-slate-200"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className={`absolute inset-0 -z-10 rounded-xl ${
                          isDarkMode
                            ? "bg-[#222129] shadow-inner"
                            : "bg-purple-100/90"
                        }`}
                      />
                    )}
                    <Icon
                      className={`h-4 w-4 ${
                        isActive ? "text-purple-500" : isDarkMode ? "text-slate-400" : "text-slate-500"
                      }`}
                    />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.92 }}
              onClick={handleThemeToggle}
              title={isDarkMode ? "เปลี่ยนเป็นโหมดสว่าง" : "เปลี่ยนเป็นโหมดมืด"}
              className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border transition-colors duration-300 ${
                isDarkMode
                  ? "border-white/10 bg-[#18171E] text-amber-300 hover:border-amber-400/50 hover:bg-[#22202B]"
                  : "border-purple-200 bg-purple-50 text-purple-600 hover:border-purple-400 hover:bg-purple-100"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDarkMode ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -120, scale: 0.4, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 120, scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 120, scale: 0.4, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -120, scale: 0.4, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="ติดต่อสอบถาม"
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                isDarkMode
                  ? "border-white/10 bg-[#18171E] text-slate-300 hover:border-purple-500/40 hover:text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-purple-400 hover:text-purple-700"
              }`}
            >
              <MessageCircle className="h-4 w-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                isDarkMode
                  ? "border-white/10 bg-[#1A1921] text-white hover:border-purple-500/40 hover:bg-[#23222C]"
                  : "border-slate-200 bg-white text-slate-800 hover:border-purple-400 hover:bg-purple-50"
              }`}
            >
              สมัครสมาชิก
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 rounded-xl bg-[#8B2CF5] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 transition hover:bg-[#7A1FE2]"
            >
              <LogIn className="h-4 w-4" />
              <span>เข้าสู่ระบบ</span>
            </motion.button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={handleThemeToggle}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border sm:hidden ${
                isDarkMode
                  ? "border-white/10 bg-[#18171E] text-amber-300"
                  : "border-purple-200 bg-purple-50 text-purple-600"
              }`}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                isDarkMode
                  ? "border-white/10 bg-[#18171E] text-slate-200"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`mx-auto mt-2 max-w-7xl rounded-2xl border p-4 lg:hidden ${
                isDarkMode ? "border-white/10 bg-[#131218]" : "border-slate-200 bg-white shadow-xl"
              }`}
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium ${
                        isActive
                          ? isDarkMode
                            ? "bg-[#222129] text-white"
                            : "bg-purple-100 text-purple-800"
                          : isDarkMode
                          ? "text-slate-400"
                          : "text-slate-600"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${isActive ? "text-purple-500" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </a>
                  );
                })}
              </div>
              <div className={`mt-4 grid grid-cols-2 gap-2 border-t pt-4 ${isDarkMode ? "border-white/10" : "border-slate-100"}`}>
                <button
                  className={`rounded-xl border py-2.5 text-sm font-semibold ${
                    isDarkMode ? "border-white/10 bg-[#1A1921] text-white" : "border-slate-200 bg-slate-50 text-slate-800"
                  }`}
                >
                  สมัครสมาชิก
                </button>
                <button className="flex items-center justify-center gap-2 rounded-xl bg-[#8B2CF5] py-2.5 text-sm font-semibold text-white">
                  <LogIn className="h-4 w-4" />
                  <span>เข้าสู่ระบบ</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* แถบประกาศเลื่อนแบบ Marquee + หิมะเกาะด้านบน */}
      <AnnouncementMarquee isDarkMode={isDarkMode} />

      {/* Compact Hero Section + แถบสถิติ 4 ช่อง */}
      <section
        className={`relative z-10 overflow-hidden border-b pt-8 pb-10 transition-colors duration-500 ${
          isDarkMode ? "border-white/5" : "border-slate-200/70"
        }`}
      >
        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium ${
                isDarkMode
                  ? "border-purple-500/30 bg-purple-500/10 text-purple-300"
                  : "border-purple-300 bg-purple-100/80 text-purple-700"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-fuchsia-500" />
              ระบบซื้อขายไอดี LINE RANGERS อัตโนมัติ 24 ชม.
            </span>

            <h1
              className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl ${
                isDarkMode ? "text-white" : "text-slate-900"
              }`}
            >
              ยกระดับทีมของคุณด้วย{" "}
              <span className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
                ไอดีเรนเจอร์ระดับท็อป
              </span>
            </h1>

            <p className={`mx-auto mt-3 max-w-xl text-sm font-normal sm:text-base ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
              คัดสรรไอดีตัวโคลาโบแสงมืด เกียร์ 7 ดาว และไอดีดองรูบี้
              ส่งรหัสอัตโนมัติทันทีหลังชำระเงิน ปลอดภัย 100%
            </p>

            {/* กลุ่มปุ่ม CTA พร้อมหิมะเกาะด้านบนแบบในรูป */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <div className="relative">
                <MeltableSnowCap
                  isDarkMode={isDarkMode}
                  height={11}
                  insetClass="left-2.5 right-2.5 -top-[8px]"
                  meltRadius={36}
                />
                <motion.a
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  href="#products"
                  className="flex items-center gap-2 rounded-xl bg-[#8B2CF5] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/30 transition hover:bg-[#7A1FE2]"
                >
                  <ShoppingCart className="h-4 w-4" />
                  เลือกซื้อไอดีเลย
                </motion.a>
              </div>

              <div className="relative">
                <MeltableSnowCap
                  isDarkMode={isDarkMode}
                  height={10}
                  insetClass="left-2.5 right-2.5 -top-[7px]"
                  meltRadius={36}
                />
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-2 rounded-xl border px-6 py-2.5 text-sm font-medium transition ${
                    isDarkMode
                      ? "border-white/10 bg-[#14131A] text-white hover:border-purple-500/40 hover:bg-[#1B1924]"
                      : "border-slate-200 bg-white text-slate-800 shadow-sm hover:border-purple-400 hover:bg-purple-50"
                  }`}
                >
                  <CreditCard className="h-4 w-4 text-purple-500" />
                  เติมเงินเข้าระบบ
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* แถบสถิติ 4 ช่อง */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="relative mx-auto mt-9 max-w-4xl"
          >
            <MeltableSnowCap
              isDarkMode={isDarkMode}
              height={12}
              insetClass="left-5 right-5 -top-[9px]"
              meltRadius={50}
            />
            <div
              className={`rounded-2xl border px-2 py-5 backdrop-blur-md transition-colors duration-500 ${
                isDarkMode
                  ? "border-white/10 bg-[#100F16]/85 shadow-xl"
                  : "border-slate-200/90 bg-white/90 shadow-lg shadow-purple-900/5"
              }`}
            >
              <div
                className={`grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-x sm:divide-y-0 ${
                  isDarkMode ? "divide-white/10" : "divide-slate-200"
                }`}
              >
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -2 }}
                      transition={{ type: "spring", stiffness: 350, damping: 20 }}
                      className="flex flex-col items-center justify-center px-4 py-2 sm:py-1"
                    >
                      <span className={`text-2xl font-extrabold tracking-tight sm:text-3xl ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                        {stat.value}
                      </span>
                      <div className={`mt-1 flex items-center gap-1.5 text-xs font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                        <Icon className={`h-3.5 w-3.5 ${stat.accent}`} />
                        <span>{stat.label}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main id="products" className="relative z-10 mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6">
        {/* กล่องเลือกตัวละคร + หิมะเกาะด้านบน */}
        <div className="relative">
          <MeltableSnowCap
            isDarkMode={isDarkMode}
            height={14}
            insetClass="left-5 right-5 -top-[10px]"
            meltRadius={58}
          />
          <section
            className={`relative overflow-hidden rounded-2xl border px-4 pt-4 pb-8 backdrop-blur-md transition-colors duration-500 sm:px-6 ${
              isDarkMode
                ? "border-purple-500/20 bg-gradient-to-b from-[#13111C]/95 to-[#0C0A12]/95 shadow-xl"
                : "border-purple-200/80 bg-white/90 shadow-lg shadow-purple-900/5"
            }`}
          >
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-xl border ${
                    isDarkMode ? "border-purple-400/30 bg-[#1B1729]" : "border-purple-200 bg-purple-100"
                  }`}
                >
                  <Ghost className={`h-4 w-4 ${isDarkMode ? "text-purple-300" : "text-purple-600"}`} />
                </div>
                <h2 className={`text-base font-bold sm:text-lg ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                  เลือกตัวละครที่ต้องการ
                </h2>
              </div>

              {selectedCharacters.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`text-xs font-medium ${isDarkMode ? "text-purple-300" : "text-purple-700"}`}>
                    เลือกอยู่ {selectedCharacters.length} ตัว
                  </span>
                  <button
                    onClick={() => {
                      setSelectedCharacters([]);
                      setCurrentPage(1);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/15 px-2.5 py-1 text-xs font-medium text-rose-500 transition hover:bg-rose-500/25"
                  >
                    <RotateCcw className="h-3 w-3" />
                    ล้างตัวเลือก
                  </button>
                </div>
              ) : (
                <span className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  คลิกตัวละครเพื่อกรองไอดี (เลือกได้หลายตัว)
                </span>
              )}
            </div>

            <div className={`relative z-10 my-3.5 h-px w-full ${isDarkMode ? "bg-white/5" : "bg-slate-200/70"}`} />

            <div className="relative z-10 mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-5">
              {RANGER_CHARACTERS.map((char, charIdx) => {
                const isSelected = selectedCharacters.includes(char.name);
                return (
                  <motion.button
                    key={char.id}
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 380, damping: 24 }}
                    onClick={() => toggleCharacter(char.name)}
                    className={`group relative flex flex-col items-center justify-between overflow-hidden rounded-xl border p-3 transition-colors duration-200 ${
                      isSelected
                        ? isDarkMode
                          ? "border-purple-400 bg-[#231938] shadow-[0_0_20px_rgba(139,44,245,0.4)]"
                          : "border-purple-500 bg-purple-100/80 shadow-[0_6px_18px_rgba(139,44,245,0.2)]"
                        : isDarkMode
                        ? "border-white/10 bg-[#161420]/90 hover:border-purple-500/50 hover:bg-[#1C1929]"
                        : "border-slate-200 bg-slate-50/80 hover:border-purple-400 hover:bg-white"
                    }`}
                  >
                    <span
                      style={{ animationDelay: `${charIdx * 0.65}s` }}
                      className={`animate-sheen-char pointer-events-none absolute inset-y-0 -left-full z-10 w-1/2 bg-gradient-to-r from-transparent ${
                        isDarkMode ? "via-purple-300/20" : "via-white/80"
                      } to-transparent`}
                    />

                    <div
                      className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${char.aura} opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                        isSelected ? "opacity-100" : ""
                      }`}
                    />

                    <div
                      className={`absolute top-2 right-2 z-10 flex h-4 w-4 items-center justify-center rounded border transition ${
                        isSelected
                          ? "border-purple-300 bg-[#8B2CF5] text-white"
                          : isDarkMode
                          ? "border-white/15 bg-black/40 text-transparent"
                          : "border-slate-300 bg-white text-transparent"
                      }`}
                    >
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </div>

                    <div className="relative z-10 flex flex-col items-center pt-1">
                      <img
                        src={char.image}
                        alt={char.name}
                        className="h-16 w-16 object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className={`-mt-1 h-2 w-12 rounded-full blur-[1px] ${isDarkMode ? "bg-black/75" : "bg-slate-400/40"}`} />
                    </div>

                    <span
                      className={`relative z-10 mt-2 w-full truncate text-center text-xs font-semibold ${
                        isSelected
                          ? isDarkMode
                            ? "text-white"
                            : "text-purple-900"
                          : isDarkMode
                          ? "text-slate-300 group-hover:text-purple-200"
                          : "text-slate-700 group-hover:text-purple-700"
                      }`}
                    >
                      {char.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <svg
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className={`pointer-events-none absolute right-0 bottom-0 left-0 h-6 w-full transition-colors duration-500 ${
                isDarkMode ? "text-[#181426]" : "text-purple-100"
              }`}
            >
              <path
                fill="currentColor"
                d="M0,100 L0,60 Q80,20 160,55 Q240,15 340,50 Q440,20 540,55 Q650,10 770,50 Q880,20 990,55 Q1100,25 1200,60 L1200,100 Z"
              />
            </svg>
          </section>
        </div>

        {/* แถบหมวดหมู่ + ตัวเรียงราคา (ต่ำไปสูง / สูงไปต่ำ) + ช่องค้นหา */}
        <div
          ref={productsTopRef}
          className="mt-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-center"
        >
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? "text-white"
                      : isDarkMode
                      ? "border border-white/10 bg-[#121117]/90 text-slate-300 hover:border-purple-500/40 hover:text-white"
                      : "border border-slate-200 bg-white/90 text-slate-700 hover:border-purple-400 hover:text-purple-700"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#8B2CF5] shadow-lg shadow-purple-600/30"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative">
              <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-purple-400" />
              <select
                value={sortOrder}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                aria-label="เรียงลำดับราคา"
                className={`w-full cursor-pointer appearance-none rounded-xl border py-2 pr-9 pl-9 text-xs font-semibold transition-colors focus:border-purple-500 focus:outline-none sm:w-auto sm:text-sm ${
                  isDarkMode
                    ? "border-white/10 bg-[#121117]/90 text-slate-200 hover:border-purple-500/40"
                    : "border-slate-200 bg-white/90 text-slate-700 shadow-sm hover:border-purple-400"
                }`}
              >
                <option value="default" className={isDarkMode ? "bg-[#14131B] text-white" : "bg-white text-slate-900"}>
                  เรียงตาม: แนะนำ
                </option>
                <option value="price-asc" className={isDarkMode ? "bg-[#14131B] text-white" : "bg-white text-slate-900"}>
                  ราคา: ต่ำ → สูง
                </option>
                <option value="price-desc" className={isDarkMode ? "bg-[#14131B] text-white" : "bg-white text-slate-900"}>
                  ราคา: สูง → ต่ำ
                </option>
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="ค้นหารหัส #LR-999 หรือชื่อตัว..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className={`w-full rounded-xl border py-2 pr-4 pl-10 text-sm transition-colors focus:border-purple-500 focus:outline-none ${
                  isDarkMode
                    ? "border-white/10 bg-[#121117]/90 text-white placeholder-slate-500"
                    : "border-slate-200 bg-white/90 text-slate-900 placeholder-slate-400 shadow-sm"
                }`}
              />
            </div>
          </div>
        </div>

        {/* รายการสินค้าแบบแถวแนวนอน */}
        {sortedProducts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`mt-6 rounded-2xl border py-12 text-center ${
              isDarkMode ? "border-white/10 bg-[#111015]/90" : "border-slate-200 bg-white/90"
            }`}
          >
            <p className={`text-sm font-semibold ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
              ไม่พบไอดีที่มีตัวละครครบตามที่เลือกในตอนนี้
            </p>
            <button
              onClick={() => {
                setSelectedCharacters([]);
                setSelectedCategory("ทั้งหมด");
                setSearchQuery("");
                setSortOrder("default");
                setCurrentPage(1);
              }}
              className="mt-3 rounded-xl bg-[#8B2CF5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7A1FE2]"
            >
              แสดงไอดีทั้งหมด
            </button>
          </motion.div>
        ) : (
          <>
            <div className="mt-7 flex flex-col gap-5">
              <AnimatePresence mode="popLayout">
                {paginatedProducts.map((product, index) => {
                  const isSold = product.stock === 0;
                  return (
                    <motion.div
                      layout
                      key={product.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 26,
                        delay: index * 0.03,
                      }}
                      className={`group relative flex flex-col justify-between gap-4 rounded-2xl border p-4 backdrop-blur-md transition-all duration-300 lg:flex-row lg:items-center lg:px-6 lg:py-4 ${
                        isSold
                          ? isDarkMode
                            ? "border-white/5 bg-[#111017]/60 opacity-60"
                            : "border-slate-200/70 bg-white/60 opacity-60"
                          : isDarkMode
                          ? "border-white/10 bg-gradient-to-r from-[#13111C]/95 via-[#111017]/95 to-[#14121E]/95 hover:z-20 hover:translate-x-1 hover:border-purple-500/60 hover:shadow-[0_0_32px_rgba(139,44,245,0.24)]"
                          : "border-slate-200/90 bg-white/95 shadow-sm hover:z-20 hover:translate-x-1 hover:border-purple-400 hover:shadow-[0_12px_32px_rgba(139,44,245,0.14)]"
                      }`}
                    >
                      {/* หิมะเกาะด้านบนการ์ดสินค้า (ละลายเมื่อเมาส์ชี้แล้วค่อยๆ เกาะตัวกลับมาใหม่) */}
                      <MeltableSnowCap
                        isDarkMode={isDarkMode}
                        height={11}
                        insetClass="left-4 right-4 -top-[8px]"
                        meltRadius={52}
                      />

                      {/* แสงปาดทั้งการ์ดสินค้าเป็นช่วงๆ + แสงเรืองด้านซ้าย */}
                      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                        {!isSold && (
                          <>
                            <span
                              style={{ animationDelay: `${index * 1.1}s` }}
                              className={`animate-sheen-card absolute inset-y-0 -left-full w-1/3 bg-gradient-to-r from-transparent ${
                                isDarkMode ? "via-purple-400/12" : "via-purple-500/10"
                              } to-transparent`}
                            />
                            <span className="absolute top-1/2 left-0 h-0 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-violet-400 via-purple-500 to-fuchsia-500 transition-all duration-300 group-hover:h-3/4" />
                          </>
                        )}
                        <div className="absolute -left-10 h-32 w-40 rounded-full bg-purple-600/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
                      </div>

                      <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                        {/* รหัสไอดี + ป้ายโล่เลเวลสีเหลืองพร้อมแสงปาด */}
                        <div
                          className={`flex items-center gap-3 sm:w-28 sm:flex-col sm:items-center sm:justify-center sm:gap-1.5 sm:border-r sm:pr-4 ${
                            isDarkMode ? "sm:border-white/10" : "sm:border-slate-200"
                          }`}
                        >
                          <span
                            className={`rounded-lg border px-2.5 py-0.5 font-mono text-xs font-extrabold tracking-wider shadow-inner ${
                              isDarkMode
                                ? "border-purple-400/30 bg-[#1E192E] text-purple-300"
                                : "border-purple-200 bg-purple-50 text-purple-700"
                            }`}
                          >
                            {product.code}
                          </span>

                          <RangerLevelBadge
                            level={product.level}
                            expPercent={product.expPercent}
                            delayIndex={index}
                          />
                        </div>

                        {/* กรอบตัวละครพร้อมแสงปาดเป็นช่วงๆ */}
                        <div className="flex flex-wrap items-center gap-2.5">
                          {product.characters.map((charName, idx) => {
                            const charData = RANGER_CHARACTERS.find((c) => c.name === charName);
                            const isHighlighted = selectedCharacters.includes(charName);
                            if (!charData) return null;

                            return (
                              <div
                                key={idx}
                                className={`group/char relative flex h-[94px] w-[86px] flex-col items-center justify-between rounded-xl border px-1.5 py-2 transition-all duration-200 ${
                                  isHighlighted
                                    ? isDarkMode
                                      ? "border-purple-400 bg-[#261B3E] shadow-[0_0_15px_rgba(168,85,247,0.45)]"
                                      : "border-purple-500 bg-purple-100 shadow-[0_4px_12px_rgba(139,44,245,0.2)]"
                                    : isDarkMode
                                    ? "border-white/10 bg-[#181624] hover:z-30 hover:-translate-y-1 hover:border-purple-400 hover:bg-[#221D34]"
                                    : "border-slate-200 bg-slate-50 hover:z-30 hover:-translate-y-1 hover:border-purple-400 hover:bg-purple-50/50"
                                }`}
                              >
                                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                                  <span
                                    style={{ animationDelay: `${(index * 0.9 + idx * 0.45) % 4.5}s` }}
                                    className={`animate-sheen-char absolute inset-y-0 -left-full w-2/3 bg-gradient-to-r from-transparent ${
                                      isDarkMode ? "via-white/20" : "via-white/85"
                                    } to-transparent`}
                                  />
                                </div>

                                <div
                                  className={`pointer-events-none absolute -top-10 left-1/2 z-50 -translate-x-1/2 scale-90 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-bold opacity-0 shadow-xl transition-all duration-150 group-hover/char:scale-100 group-hover/char:opacity-100 ${
                                    isDarkMode
                                      ? "border-purple-400/50 bg-[#1B152B] text-white"
                                      : "border-purple-300 bg-slate-900 text-white"
                                  }`}
                                >
                                  {charData.name}
                                  <span
                                    className={`absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b ${
                                      isDarkMode ? "border-purple-400/50 bg-[#1B152B]" : "border-purple-300 bg-slate-900"
                                    }`}
                                  />
                                </div>

                                <div className="relative z-10 flex flex-col items-center">
                                  <img
                                    src={charData.image}
                                    alt={charData.name}
                                    className="h-14 w-14 object-contain drop-shadow-[0_5px_7px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover/char:scale-110"
                                  />
                                  <div className={`-mt-1 h-1.5 w-10 rounded-full blur-[0.5px] ${isDarkMode ? "bg-black/80" : "bg-slate-400/40"}`} />
                                </div>

                                <span
                                  className={`relative z-10 w-full truncate text-center text-[10px] font-medium ${
                                    isDarkMode
                                      ? "text-slate-300 group-hover/char:text-purple-200"
                                      : "text-slate-700 group-hover/char:text-purple-700"
                                  }`}
                                >
                                  {charData.shortName}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        {/* รายละเอียดสินค้า + ไอคอน Ruby และ ตั๋วกาชา */}
                        <div className="min-w-0 flex-1 lg:pl-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${
                                isSold
                                  ? isDarkMode
                                    ? "bg-zinc-800 text-zinc-400"
                                    : "bg-slate-200 text-slate-500"
                                  : isDarkMode
                                  ? "border border-purple-500/30 bg-purple-500/20 text-purple-300"
                                  : "border border-purple-200 bg-purple-100 text-purple-700"
                              }`}
                            >
                              {!isSold && <Flame className="h-3 w-3 text-fuchsia-500" />}
                              {product.badge}
                            </span>
                            <span className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                              {product.category}
                            </span>
                          </div>

                          <h3
                            className={`mt-1 truncate text-sm font-bold transition-colors sm:text-base ${
                              isDarkMode
                                ? "text-white group-hover:text-purple-300"
                                : "text-slate-900 group-hover:text-purple-700"
                            }`}
                          >
                            {product.title}
                          </h3>

                          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 font-semibold ${
                                isDarkMode
                                  ? "border-rose-500/25 bg-rose-500/10 text-rose-200"
                                  : "border-rose-200 bg-rose-50 text-rose-700"
                              }`}
                            >
                              <img
                                src={RUBY_ICON}
                                alt="Ruby"
                                className="h-4 w-4 object-contain drop-shadow"
                              />
                              <span>{product.rubies}</span>
                            </span>

                            <span
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 font-semibold ${
                                isDarkMode
                                  ? "border-amber-500/25 bg-amber-500/10 text-amber-200"
                                  : "border-amber-200 bg-amber-50 text-amber-800"
                              }`}
                            >
                              <img
                                src={TICKET_ICON}
                                alt="Ticket"
                                className="h-4 w-4 object-contain drop-shadow"
                              />
                              <span>{product.tickets} ใบ</span>
                            </span>

                            <span
                              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 font-medium ${
                                isDarkMode
                                  ? "border-purple-500/20 bg-purple-500/10 text-violet-300"
                                  : "border-purple-200 bg-purple-50 text-purple-700"
                              }`}
                            >
                              <Shield className="h-3.5 w-3.5" />
                              <span>{product.gears}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* ราคาและปุ่มสั่งซื้อพร้อมแสงปาด */}
                      <div
                        className={`relative z-10 flex items-center justify-between gap-5 border-t pt-3 lg:justify-end lg:border-t-0 lg:pt-0 ${
                          isDarkMode ? "border-white/10" : "border-slate-100"
                        }`}
                      >
                        <div className="text-left lg:text-right">
                          <div className="flex items-baseline gap-1.5 lg:justify-end">
                            <span className={`text-2xl font-extrabold tracking-tight ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                              {product.price.toLocaleString()}
                            </span>
                            <span className={`text-xs font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                              บาท
                            </span>
                          </div>

                          <div className="mt-0.5 flex items-center gap-1.5 text-xs lg:justify-end">
                            {isSold ? (
                              <span className="font-medium text-rose-500">สินค้าหมดแล้ว</span>
                            ) : (
                              <>
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                                <span className={isDarkMode ? "text-slate-400" : "text-slate-500"}>
                                  มีสินค้า <strong className="font-semibold text-emerald-500">({product.stock} ชิ้น)</strong>
                                </span>
                              </>
                            )}
                          </div>
                        </div>

                        <motion.button
                          whileHover={isSold ? undefined : { scale: 1.04 }}
                          whileTap={isSold ? undefined : { scale: 0.95 }}
                          disabled={isSold}
                          onClick={() => setSelectedProduct(product)}
                          className={`group/btn relative overflow-hidden rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-200 ${
                            isSold
                              ? isDarkMode
                                ? "cursor-not-allowed bg-zinc-800/80 text-zinc-500"
                                : "cursor-not-allowed bg-slate-200 text-slate-400"
                              : "bg-gradient-to-r from-[#8B2CF5] to-[#A855F7] text-white shadow-lg shadow-purple-600/30 hover:brightness-110"
                          }`}
                        >
                          {!isSold && (
                            <>
                              <span
                                style={{ animationDelay: `${index * 0.75}s` }}
                                className="animate-sheen-button pointer-events-none absolute inset-y-0 -left-full w-2/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                              />
                              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
                            </>
                          )}
                          <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                            <ShoppingCart className="h-4 w-4" />
                            <span>{isSold ? "สินค้าหมด" : "ซื้อสินค้านี้"}</span>
                          </span>
                        </motion.button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* แถบเปลี่ยนหน้า */}
            {totalPages > 1 && (
              <div
                className={`mt-7 flex flex-col items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 backdrop-blur-md sm:flex-row ${
                  isDarkMode
                    ? "border-white/10 bg-[#111018]/85"
                    : "border-slate-200/90 bg-white/90 shadow-sm"
                }`}
              >
                <p className={`text-xs font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  แสดงรายการที่{" "}
                  <span className={`font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                    {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, sortedProducts.length)}
                  </span>{" "}
                  จากทั้งหมด{" "}
                  <span className={`font-bold ${isDarkMode ? "text-purple-400" : "text-purple-600"}`}>
                    {sortedProducts.length}
                  </span>{" "}
                  ไอดี
                </p>

                <div className="flex items-center gap-1.5">
                  <motion.button
                    whileHover={safeCurrentPage > 1 ? { scale: 1.03 } : undefined}
                    whileTap={safeCurrentPage > 1 ? { scale: 0.96 } : undefined}
                    disabled={safeCurrentPage === 1}
                    onClick={() => handlePageChange(safeCurrentPage - 1)}
                    className={`flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      safeCurrentPage === 1
                        ? isDarkMode
                          ? "cursor-not-allowed border-white/5 bg-white/5 text-slate-600"
                          : "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                        : isDarkMode
                        ? "border-white/10 bg-[#181622] text-slate-200 hover:border-purple-500/50 hover:text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-purple-400 hover:text-purple-700"
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>ก่อนหน้า</span>
                  </motion.button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                      const isCurrent = pageNum === safeCurrentPage;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`relative flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold transition-colors ${
                            isCurrent
                              ? "text-white"
                              : isDarkMode
                              ? "border border-white/10 bg-[#181622] text-slate-400 hover:border-purple-500/40 hover:text-white"
                              : "border border-slate-200 bg-white text-slate-600 hover:border-purple-400 hover:text-purple-700"
                          }`}
                        >
                          {isCurrent && (
                            <motion.span
                              layoutId="activePagePill"
                              transition={{ type: "spring", stiffness: 380, damping: 28 }}
                              className="absolute inset-0 -z-10 rounded-xl bg-[#8B2CF5] shadow-md shadow-purple-600/35"
                            />
                          )}
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <motion.button
                    whileHover={safeCurrentPage < totalPages ? { scale: 1.03 } : undefined}
                    whileTap={safeCurrentPage < totalPages ? { scale: 0.96 } : undefined}
                    disabled={safeCurrentPage === totalPages}
                    onClick={() => handlePageChange(safeCurrentPage + 1)}
                    className={`flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                      safeCurrentPage === totalPages
                        ? isDarkMode
                          ? "cursor-not-allowed border-white/5 bg-white/5 text-slate-600"
                          : "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
                        : isDarkMode
                        ? "border-white/10 bg-[#181622] text-slate-200 hover:border-purple-500/50 hover:text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:border-purple-400 hover:text-purple-700"
                    }`}
                  >
                    <span>ถัดไป</span>
                    <ChevronRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* กล่องแจ้งเตือนสั่งซื้อล่าสุดเรียลไทม์มุมซ้ายล่าง */}
      <LiveRecentPurchasesWidget isDarkMode={isDarkMode} />

      {/* Footer */}
      <footer
        className={`relative z-10 border-t py-8 text-center text-xs transition-colors duration-500 ${
          isDarkMode ? "border-white/5 bg-[#060509] text-slate-500" : "border-slate-200 bg-white text-slate-500"
        }`}
      >
        <p>© 2026 RANGER STORE — ระบบร้านค้าขายไอดีเกมอัตโนมัติ</p>
      </footer>

      {/* Modal ยืนยันการสั่งซื้อ */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
                isDarkMode
                  ? "border-purple-500/30 bg-[#13121A] shadow-purple-900/40"
                  : "border-purple-200 bg-white shadow-purple-900/15"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-lg border px-3 py-1 font-mono text-xs font-bold ${
                      isDarkMode
                        ? "border-purple-500/30 bg-purple-500/15 text-purple-300"
                        : "border-purple-200 bg-purple-50 text-purple-700"
                    }`}
                  >
                    รหัสสินค้า #{selectedProduct.code}
                  </span>
                  <span className="rounded-lg bg-amber-400/20 px-2.5 py-1 text-xs font-bold text-amber-400">
                    เลเวล {selectedProduct.level}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className={`rounded-lg p-1 ${
                    isDarkMode ? "text-slate-400 hover:bg-white/10 hover:text-white" : "text-slate-400 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h3 className={`mt-4 text-base font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                {selectedProduct.title}
              </h3>

              <div className="mt-3 flex items-center gap-2.5 text-xs">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-semibold ${
                    isDarkMode
                      ? "border-rose-500/25 bg-rose-500/10 text-rose-200"
                      : "border-rose-200 bg-rose-50 text-rose-700"
                  }`}
                >
                  <img src={RUBY_ICON} alt="Ruby" className="h-4 w-4 object-contain" />
                  <span>รูบี้ {selectedProduct.rubies}</span>
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-semibold ${
                    isDarkMode
                      ? "border-amber-500/25 bg-amber-500/10 text-amber-200"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                >
                  <img src={TICKET_ICON} alt="Ticket" className="h-4 w-4 object-contain" />
                  <span>ตั๋ว {selectedProduct.tickets} ใบ</span>
                </span>
              </div>

              <div className="mt-3">
                <p className={`text-xs font-medium ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>
                  ตัวละครเด่นในไอดี:
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedProduct.characters.map((charName, idx) => {
                    const charData = RANGER_CHARACTERS.find((c) => c.name === charName);
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs font-medium ${
                          isDarkMode
                            ? "border-purple-500/30 bg-purple-500/10 text-purple-200"
                            : "border-purple-200 bg-purple-50 text-purple-800"
                        }`}
                      >
                        {charData && <img src={charData.image} alt={charName} className="h-7 w-7 object-contain" />}
                        <span>{charName}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <ul
                className={`mt-3 space-y-1.5 rounded-xl border p-3 text-xs ${
                  isDarkMode ? "border-white/5 bg-black/30 text-slate-300" : "border-slate-100 bg-slate-50 text-slate-700"
                }`}
              >
                {selectedProduct.highlights.map((hl, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-purple-500" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div
                className={`mt-4 flex items-center justify-between rounded-xl border p-4 ${
                  isDarkMode ? "border-purple-500/20 bg-[#0B0A10]" : "border-purple-200 bg-purple-50/60"
                }`}
              >
                <span className={`text-sm ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>ยอดที่ต้องชำระ</span>
                <span className="text-2xl font-bold text-purple-500">
                  {selectedProduct.price.toLocaleString()} บาท
                </span>
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  onClick={() => setSelectedProduct(null)}
                  className={`w-1/2 rounded-xl border py-2.5 text-sm font-medium ${
                    isDarkMode
                      ? "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
                      : "border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  ยกเลิก
                </button>
                <button
                  onClick={() => {
                    alert("กรุณาเข้าสู่ระบบและเติมเครดิตก่อนสั่งซื้อ (ขั้นตอนต่อไปเราจะเชื่อม MySQL ครับ)");
                    setSelectedProduct(null);
                  }}
                  className="w-1/2 rounded-xl bg-[#8B2CF5] py-2.5 text-sm font-semibold text-white hover:bg-[#7A1FE2]"
                >
                  ยืนยันการซื้อ
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}