"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "motion/react";
import {
  CERTIFICATES,
  CategoryId,
  CommentItem,
  HERO_PHRASES,
  PILLARS,
  PIPELINE_STAGES,
  PROJECTS,
  QUICK_COMMANDS,
  ShowcasePane,
  TECH_STACK,
  WORKFLOW_STEPS,
} from "@/data/portfolio";
import { TMA_POSTS } from "@/data/tmaPosts";
import NetworkMesh3D from "./NetworkMesh3D";

gsap.registerPlugin(ScrollTrigger);

const COMMENTS_KEY = "varel-comments-v2";
const BEST_KEY = "varel-packet-best-v1";

const DEFAULT_COMMENTS: CommentItem[] = [
  {
    id: "pinned-1",
    name: "Varel",
    pinned: true,
    date: "2026",
    msg: "Thank you for visiting! Feel free to explore my Linux, network, and IoT labs.",
  },
];

interface DropItem {
  x: number;
  y: number;
  r: number;
  vy: number;
  bad: boolean;
  label: string;
  trail: { x: number; y: number }[];
}

interface RippleItem {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  bad: boolean;
}

interface PopupItem {
  x: number;
  y: number;
  vy: number;
  alpha: number;
  text: string;
  bad: boolean;
}

export default function PortfolioApp() {
  const [showAllTma, setShowAllTma] = useState<boolean>(false);
  const [navHidden, setNavHidden] = useState<boolean>(false);
  const pageRef = useRef<HTMLDivElement | null>(null);

  // Toast state
  const [toastMsg, setToastMsg] = useState<string>("");
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastVisible(false), 2500);
  };

  // Typewriter role state
  const [typedRole, setTypedRole] = useState<string>("");
  useEffect(() => {
    let pIdx = 0;
    let cIdx = 0;
    let deleting = false;
    let timerId: number;

    const tick = () => {
      const current = HERO_PHRASES[pIdx];
      if (!deleting) {
        cIdx++;
        setTypedRole(current.slice(0, cIdx));
        if (cIdx === current.length) {
          deleting = true;
          timerId = window.setTimeout(tick, 2500);
          return;
        }
        timerId = window.setTimeout(tick, 90);
      } else {
        cIdx--;
        setTypedRole(current.slice(0, cIdx));
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % HERO_PHRASES.length;
          timerId = window.setTimeout(tick, 480);
          return;
        }
        timerId = window.setTimeout(tick, 48);
      }
    };

    tick();
    return () => window.clearTimeout(timerId);
  }, []);

  // GSAP complex hero stagger, workflow bar & scroll depth
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth <= 1024) {
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".gsap-hero-item",
        { y: 24, opacity: 0.25, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          stagger: 0.09,
          clearProps: "transform",
        }
      ).fromTo(
        ".gsap-hero-panel",
        { y: 28, opacity: 0.35, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.0,
          clearProps: "transform",
        },
        "-=0.65"
      );

      gsap.to(".gsap-hero-float", {
        y: -9,
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".gsap-hero-panel", {
        y: -26,
        ease: "none",
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".gsap-stat-card", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".stats-row",
          start: "top 86%",
          once: true,
        },
      });

      gsap.fromTo(
        ".workflow-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".workflow-box",
            start: "top 82%",
            end: "bottom 55%",
            scrub: true,
          },
        }
      );

      gsap.to(".orb-left", {
        x: 32,
        y: 26,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".orb-right", {
        x: -28,
        y: -24,
        duration: 8.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.utils.toArray<HTMLElement>(".extra-block").forEach((block) => {
        gsap.from(block, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: block,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.from(".contact-grid .card", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 86%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  // Scroll progress, active nav, back-to-top
  const [scrollRatio, setScrollRatio] = useState<number>(0);
  const [activeNav, setActiveNav] = useState<string>("home");
  const [showBackTop, setShowBackTop] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const sectionIds = ["home", "about", "portfolio", "arcade", "contact"];
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      setScrollRatio(ratio);
      setShowBackTop(window.scrollY > 420);

      const pos = window.scrollY + 180;
      let currentId = "home";
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= pos) currentId = id;
      });
      setActiveNav(currentId);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active pipeline stage
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(0);

  // Showcase state
  const [activePane, setActivePane] = useState<ShowcasePane>("projects");
  const [activeCat, setActiveCat] = useState<CategoryId>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAllCerts, setShowAllCerts] = useState<boolean>(false);
  const [previewCert, setPreviewCert] = useState<{ title: string; image: string; desc: string } | null>(null);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string, next?: boolean) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: typeof next === "boolean" ? next : !prev[id],
    }));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setFlippedIds({}); setPreviewCert(null); }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchesFilter = (cat: Exclude<CategoryId, "all">, meta: string, title: string, desc: string) => {
    const catOk = activeCat === "all" || cat === activeCat;
    const qOk =
      !normalizedQuery ||
      `${meta} ${title} ${desc}`.toLowerCase().includes(normalizedQuery);
    return catOk && qOk;
  };

  // Packet Catcher Arcade state & canvas loop
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [score, setScore] = useState<number>(0);
  const [bestScore, setBestScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [gameStatus, setGameStatus] = useState<string>('Klik "Start Game" untuk bermain');
  const [gameStartedOnce, setGameStartedOnce] = useState<boolean>(false);

  const runningRef = useRef<boolean>(false);
  const scoreRef = useRef<number>(0);
  const bestRef = useRef<number>(0);
  const livesRef = useRef<number>(3);
  const rafRef = useRef<number>(0);
  const spawnTimerRef = useRef<number>(0);
  const lastFrameRef = useRef<number>(0);
  const inViewRef = useRef<boolean>(true);
  const isMobileArcadeRef = useRef<boolean>(false);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const pointerTargetXRef = useRef<number | null>(null);
  const catcherRef = useRef<{ x: number; y: number; w: number; h: number; speed: number }>({
    x: 450,
    y: 235,
    w: 112,
    h: 20,
    speed: 7.5,
  });

  const syncArcadeMetrics = () => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const mobile = window.innerWidth <= 1024;
    isMobileArcadeRef.current = mobile;

    if (!mobile) {
      if (canvas.width !== 900 || canvas.height !== 270) {
        canvas.width = 900;
        canvas.height = 270;
      }
      catcherRef.current.w = 112;
      catcherRef.current.h = 20;
      catcherRef.current.y = 235;
      catcherRef.current.speed = 7.5;
      if (!runningRef.current) {
        catcherRef.current.x = canvas.width / 2;
      }
      return;
    }

    const dpr = 1;
    const rectW = Math.max(280, Math.min(640, canvas.clientWidth || window.innerWidth - 48));
    const rectH = 230;
    const targetW = Math.round(rectW * dpr);
    const targetH = Math.round(rectH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    catcherRef.current.w = Math.round(92 * dpr);
    catcherRef.current.h = Math.round(18 * dpr);
    catcherRef.current.y = canvas.height - Math.round(32 * dpr);
    catcherRef.current.speed = 6.2 * dpr;
    if (!runningRef.current) {
      catcherRef.current.x = canvas.width / 2;
    }
  };
  const dropsRef = useRef<DropItem[]>([]);
  const ripplesRef = useRef<RippleItem[]>([]);
  const popupsRef = useRef<PopupItem[]>([]);

  useEffect(() => {
    const saved = Number(localStorage.getItem(BEST_KEY) || "0");
    bestRef.current = saved;
    setBestScore(saved);
  }, []);

  const paintBackdrop = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    ctx.fillStyle = "#eaf0fb";
    ctx.fillRect(0, 0, w, h);
    if (isMobileArcadeRef.current) return;
    ctx.strokeStyle = "rgba(79, 70, 229, 0.09)";
    ctx.lineWidth = 1;
    const step = 36;
    for (let x = 0; x <= w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  };

  const drawCatcher = (ctx: CanvasRenderingContext2D) => {
    const c = catcherRef.current;
    if (isMobileArcadeRef.current) {
      ctx.fillStyle = "#4f46e5";
      ctx.fillRect(c.x - c.w / 2, c.y, c.w, c.h);
      ctx.fillStyle = "#ffffff";
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText("GATEWAY NODE", c.x, c.y + 13);
      return;
    }
    ctx.save();
    ctx.fillStyle = "#4f46e5";
    ctx.beginPath();
    ctx.roundRect(c.x - c.w / 2, c.y, c.w, c.h, 8);
    ctx.fill();
    ctx.strokeStyle = "#0284c7";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillText("GATEWAY NODE", c.x, c.y + 14);
    ctx.restore();
  };

  const drawIdle = () => {
    syncArcadeMetrics();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    paintBackdrop(ctx, canvas.width, canvas.height);
    ctx.fillStyle = "#1e293b";
    const mobile = isMobileArcadeRef.current;
    ctx.font = mobile ? '600 12px "JetBrains Mono", monospace' : '600 15px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    if (mobile) {
      ctx.fillText("NODE: Nginx + RouterOS Ready", canvas.width / 2, canvas.height / 2 - 22);
      ctx.fillText("Catch [200] & [TLS] • Avoid [ERR]", canvas.width / 2, canvas.height / 2 - 4);
    } else {
      ctx.fillText(
        "NODE: Nginx + RouterOS Ready • Catch [200] & [TLS], Avoid [ERR]",
        canvas.width / 2,
        canvas.height / 2 - 12
      );
    }
    drawCatcher(ctx);
  };

  useEffect(() => {
    drawIdle();

    const onResize = () => {
      if (!runningRef.current) drawIdle();
      else syncArcadeMetrics();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") keysRef.current.left = true;
      if (e.key === "ArrowRight") keysRef.current.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") keysRef.current.left = false;
      if (e.key === "ArrowRight") keysRef.current.right = false;
    };

    let observer: IntersectionObserver | null = null;
    if (canvasRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          inViewRef.current = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(canvasRef.current);
    }

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startGame = () => {
    syncArcadeMetrics();
    const canvas = canvasRef.current;
    if (!canvas) return;
    window.cancelAnimationFrame(rafRef.current);
    lastFrameRef.current = 0;
    scoreRef.current = 0;
    livesRef.current = 3;
    dropsRef.current = [];
    ripplesRef.current = [];
    popupsRef.current = [];
    spawnTimerRef.current = 0;
    catcherRef.current.x = canvas.width / 2;
    runningRef.current = true;

    setScore(0);
    setLives(3);
    setGameStartedOnce(true);
    setGameStatus("Menangkap paket...");

    const goodLabels = ["200 OK", "TLS 1.3", "PING 4ms", "RTDB"];
    const badLabels = ["502 ERR", "DROP", "TIMEOUT"];

    const spawnDrop = () => {
      const isBad = Math.random() < 0.28;
      dropsRef.current.push({
        x: 45 + Math.random() * (canvas.width - 90),
        y: -18,
        r: 18,
        vy: 2.3 + Math.min(3.5, scoreRef.current * 0.06) + Math.random() * 1.1,
        bad: isBad,
        trail: [],
        label: isBad
          ? badLabels[Math.floor(Math.random() * badLabels.length)]
          : goodLabels[Math.floor(Math.random() * goodLabels.length)],
      });
    };

    const step = (now: number = performance.now()) => {
      if (!runningRef.current) return;
      if (document.hidden || !inViewRef.current) {
        rafRef.current = window.requestAnimationFrame(step);
        return;
      }
      const mobile = isMobileArcadeRef.current;
      const minDelta = mobile ? 1000 / 30 : 0;
      const rawElapsed = lastFrameRef.current ? now - lastFrameRef.current : 1000 / 60;
      if (minDelta > 0 && lastFrameRef.current && rawElapsed < minDelta) {
        rafRef.current = window.requestAnimationFrame(step);
        return;
      }
      lastFrameRef.current = now;
      const dt = mobile ? Math.min(2.2, Math.max(0.8, rawElapsed / (1000 / 60))) : 1;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      paintBackdrop(ctx, canvas.width, canvas.height);
      const c = catcherRef.current;

      if (keysRef.current.left) {
        pointerTargetXRef.current = null;
        c.x -= c.speed * dt;
      }
      if (keysRef.current.right) {
        pointerTargetXRef.current = null;
        c.x += c.speed * dt;
      }
      if (pointerTargetXRef.current !== null) {
        const diff = pointerTargetXRef.current - c.x;
        const factor = mobile ? Math.min(1, 0.55 * dt) : 1;
        c.x += diff * factor;
        if (Math.abs(diff) < 0.5) {
          c.x = pointerTargetXRef.current;
          pointerTargetXRef.current = null;
        }
      }
      c.x = Math.max(c.w / 2 + 8, Math.min(canvas.width - c.w / 2 - 8, c.x));

      spawnTimerRef.current += dt;
      const interval = Math.max(24, 52 - Math.floor(scoreRef.current / 4));
      if (spawnTimerRef.current >= interval) {
        spawnDrop();
        spawnTimerRef.current = 0;
      }

      for (let i = dropsRef.current.length - 1; i >= 0; i--) {
        const d = dropsRef.current[i];
        if (!mobile) {
          d.trail.push({ x: d.x, y: d.y });
          while (d.trail.length > 6) d.trail.shift();
        }
        d.y += d.vy * dt;

        const hitX = Math.abs(d.x - c.x) < c.w / 2 + d.r * 0.65;
        const hitY = d.y + d.r >= c.y && d.y - d.r <= c.y + c.h;

        if (hitX && hitY) {
          if (d.bad) {
            ripplesRef.current.push({ x: d.x, y: d.y, r: 10, maxR: 46, alpha: 0.9, bad: true });
            popupsRef.current.push({ x: d.x, y: d.y - 8, vy: -1.3, alpha: 1, text: "-1 LIFE", bad: true });
            if (!mobile) {
              canvas.classList.remove("is-shaking");
              void canvas.offsetWidth;
              canvas.classList.add("is-shaking");
              window.setTimeout(() => canvas.classList.remove("is-shaking"), 300);
            }

            livesRef.current -= 1;
            setLives(livesRef.current);
            setGameStatus(`Kena ${d.label}! Nyawa berkurang.`);

            if (livesRef.current <= 0) {
              runningRef.current = false;
              window.cancelAnimationFrame(rafRef.current);
              setGameStatus(`Game Over! Skor akhir: ${scoreRef.current}. Klik Play Again untuk main lagi.`);
              drawIdle();
              return;
            }
          } else {
            ripplesRef.current.push({ x: d.x, y: d.y, r: 10, maxR: 40, alpha: 0.85, bad: false });
            popupsRef.current.push({ x: d.x, y: d.y - 8, vy: -1.5, alpha: 1, text: "+1", bad: false });
            scoreRef.current += 1;
            setScore(scoreRef.current);
            if (scoreRef.current > bestRef.current) {
              bestRef.current = scoreRef.current;
              localStorage.setItem(BEST_KEY, String(bestRef.current));
              setBestScore(bestRef.current);
            }
          }
          dropsRef.current.splice(i, 1);
          continue;
        }

        if (d.y - d.r > canvas.height) {
          dropsRef.current.splice(i, 1);
          continue;
        }

        if (!mobile) {
          d.trail.forEach((pt, idx) => {
            const ratio = (idx + 1) / (d.trail.length + 1);
            ctx.save();
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, d.r * (0.45 + ratio * 0.35), 0, Math.PI * 2);
            ctx.fillStyle = d.bad
              ? `rgba(220, 38, 38, ${(ratio * 0.14).toFixed(3)})`
              : `rgba(5, 150, 105, ${(ratio * 0.14).toFixed(3)})`;
            ctx.fill();
            ctx.restore();
          });
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = d.bad ? "rgba(220, 38, 38, 0.15)" : "rgba(5, 150, 105, 0.16)";
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = d.bad ? "#dc2626" : "#059669";
        ctx.stroke();
        ctx.fillStyle = d.bad ? "#991b1b" : "#065f46";
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(d.label, d.x, d.y + 3);
      }

      for (let j = ripplesRef.current.length - 1; j >= 0; j--) {
        const rp = ripplesRef.current[j];
        rp.r += 2.2 * dt;
        rp.alpha -= 0.045 * dt;
        if (rp.alpha <= 0 || rp.r >= rp.maxR) {
          ripplesRef.current.splice(j, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.bad
          ? `rgba(220, 38, 38, ${rp.alpha.toFixed(2)})`
          : `rgba(5, 150, 105, ${rp.alpha.toFixed(2)})`;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      for (let k = popupsRef.current.length - 1; k >= 0; k--) {
        const p = popupsRef.current[k];
        p.y += p.vy * dt;
        p.alpha -= 0.028 * dt;
        if (p.alpha <= 0) {
          popupsRef.current.splice(k, 1);
          continue;
        }
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.bad ? "#dc2626" : "#059669";
        ctx.fillText(p.text, p.x, p.y);
      }
      ctx.globalAlpha = 1;

      drawCatcher(ctx);
      rafRef.current = window.requestAnimationFrame(step);
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  const handleCanvasPointer = (clientX: number) => {
    if (!runningRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / Math.max(rect.width, 1);
    const nextX = (clientX - rect.left) * scaleX;
    if (isMobileArcadeRef.current) {
      pointerTargetXRef.current = nextX;
    } else {
      catcherRef.current.x = nextX;
    }
  };

  // Comments state
  const [comments, setComments] = useState<CommentItem[]>(DEFAULT_COMMENTS);
  const [nameInput, setNameInput] = useState<string>("");
  const [msgInput, setMsgInput] = useState<string>("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COMMENTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setComments(parsed);
      }
    } catch {
      // fallback ke DEFAULT_COMMENTS
    }
  }, []);

  const persistComments = (next: CommentItem[]) => {
    setComments(next);
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(next));
    } catch {
      // abaikan error kuota storage
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !msgInput.trim()) return;
    const next: CommentItem[] = [
      {
        id: String(Date.now()),
        name: nameInput.trim(),
        date: new Date().toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        msg: msgInput.trim(),
      },
      ...comments,
    ];
    persistComments(next);
    setNameInput("");
    setMsgInput("");
    showToast("Pesan berhasil dikirim!");
  };

  const handleDeleteComment = (idx: number) => {
    const next = comments.filter((_, i) => i !== idx);
    persistComments(next.length > 0 ? next : DEFAULT_COMMENTS);
    showToast("Komentar dihapus.");
  };

  const copyTextValue = async (value: string, label = "Teks berhasil disalin!") => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(label);
    } catch {
      showToast(value);
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "portfolio", label: "Portfolio" },
    { id: "arcade", label: "Arcade" },
    { id: "contact", label: "Contact" },
  ];

  const visibleCerts = CERTIFICATES.filter((c) => showAllCerts || c.featured);
  const activeStage = PIPELINE_STAGES[selectedStageIdx] || PIPELINE_STAGES[0];


  useEffect(() => {
    let lastScrollY = window.scrollY || 0;

    const handleNavScroll = () => {
      const currentY = window.scrollY || 0;
      if (currentY <= 90) {
        setNavHidden(false);
      } else if (currentY > lastScrollY + 8) {
        setNavHidden(true);
      } else if (currentY < lastScrollY - 6) {
        setNavHidden(false);
      }
      lastScrollY = currentY;
    };

    const handleTopHover = (e: PointerEvent) => {
      if (e.clientY <= 84) {
        setNavHidden(false);
      }
    };

    window.addEventListener("scroll", handleNavScroll, { passive: true });
    window.addEventListener("pointermove", handleTopHover, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleNavScroll);
      window.removeEventListener("pointermove", handleTopHover);
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="min-h-screen relative"
      onPointerMove={(e) => {
        if (!pageRef.current) return;
        pageRef.current.style.setProperty("--mx", `${e.clientX}px`);
        pageRef.current.style.setProperty("--my", `${e.clientY}px`);
      }}
    >
      <div className="cursor-spotlight" aria-hidden="true" />
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollRatio.toFixed(4)})` }}
        aria-hidden="true"
      />

      <div className="ambient-bg" aria-hidden="true">
        <div className="glow-orb orb-left" />
        <div className="glow-orb orb-right" />
      </div>

      <header className={`site-header ${navHidden ? "nav-is-hidden" : ""}`}>
        <div className="nav-inner">
          <a href="#home" className="brand">
            <span className="brand-icon">
              <img src="assets/img/favicon-tab.png" alt="VM Logo" />
            </span>
            <span>VarelMirzandi</span>
          </a>

          <div className="nav-right">
            <nav className="nav-menu" aria-label="Navigasi bagian">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${activeNav === item.id ? "is-active" : ""}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="mobile-toggle"
              aria-expanded={mobileOpen}
              aria-label="Buka menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              ☰
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? "is-open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`m-nav-item ${activeNav === item.id ? "is-active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main className="container">
        {/* HOME */}
        <section id="home" className="hero">
          <div>
            <div className="gsap-hero-item status-chip">
              <span className="status-dot" />
              Ready to Innovate
            </div>

            <h1 className="gsap-hero-item">
              Network &amp; Linux
              <span className="grad-line">Engineer</span>
            </h1>

            <div className="gsap-hero-item role-line">
              <span>{typedRole}</span>
              <span>|</span>
            </div>

            <p className="gsap-hero-item hero-desc">
              Membangun infrastruktur jaringan yang inovatif, fungsional, dan andal—mencakup administrasi server Linux, Nginx reverse proxy &amp; TLS, serta telemetri IoT.
            </p>

            <div className="gsap-hero-item skill-tags">
              <span className="s-tag">MikroTik MTCNA</span>
              <span className="s-tag">Ubuntu &amp; Nginx</span>
              <span className="s-tag">Systemd &amp; Bash</span>
              <span className="s-tag">ESP32 + LM35</span>
            </div>

            <div className="gsap-hero-item btn-row">
              <motion.a
                href="#portfolio"
                className="btn btn-primary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
              >
                Projects ↗
              </motion.a>
              <motion.a
                href="#arcade"
                className="btn btn-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
              >
                Play Packet Game ▶
              </motion.a>
              <motion.a
                href="#contact"
                className="btn btn-secondary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
              >
                Contact ✉
              </motion.a>
            </div>

            <div className="gsap-hero-item quick-links">
              <a
                href="https://github.com/varelmirzandi"
                target="_blank"
                rel="noopener noreferrer"
                className="q-link"
              >
                GitHub @varelmirzandi ↗
              </a>
              <a
                href="https://varelmirzandi.github.io"
                target="_blank"
                rel="noopener noreferrer"
                className="q-link"
              >
                GitHub Pages ↗
              </a>
            </div>
          </div>

          <div className="gsap-hero-panel gsap-hero-float hero-panel">
            <div className="panel-top">
              <span>lab-telemetry.local • 3D View</span>
              <span className="live-pill">● ONLINE</span>
            </div>

            <NetworkMesh3D />

            <div className="mini-metrics">
              <div className="m-box">
                <span className="m-icon-wrap">
                  <img src="assets/img/nginx_logo_icon_145035.png" alt="Nginx" />
                </span>
                <div className="m-text">
                  <div className="m-label">PROXY</div>
                  <div className="m-val">Nginx</div>
                </div>
              </div>
              <div className="m-box">
                <span className="m-icon-wrap">
                  <img src="assets/img/ubuntu-logo-svgrepo-com.png" alt="Ubuntu" />
                </span>
                <div className="m-text">
                  <div className="m-label">SYSTEM</div>
                  <div className="m-val">Ubuntu</div>
                </div>
              </div>
              <div className="m-box">
                <span className="m-icon-wrap">
                  <img src="assets/img/mikrotik-removebg-preview.png" alt="MikroTik" />
                </span>
                <div className="m-text">
                  <div className="m-label">ROUTER</div>
                  <div className="m-val">RouterOS</div>
                </div>
              </div>
            </div>

            <div className="term-box">
              <div>
                <span style={{ color: "#34d399" }}>$</span> ./scripts/lab-healthcheck.sh
              </div>
              <div>
                <span style={{ color: "#c084fc" }}>[OK]</span> nginx.service &amp; iot-telemetry.service
              </div>
              <div>
                <span style={{ color: "#38bdf8" }}>[200]</span> https://portfolio.local &amp; https://iot.local
              </div>
              <div>
                <span style={{ color: "#34d399" }}>[TLS]</span> Local Root CA Verified • Active
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE RIBBON */}
        <div className="marquee-wrap" aria-label="Highlight teknologi">
          <div className="marquee-track">
            <span className="marquee-item">
              <strong>&lt;Grow/&gt;</strong> Network &amp; Systems Lab
            </span>
            <span className="marquee-item">
              <strong>&lt;Build/&gt;</strong> Nginx Reverse Proxy &amp; TLS
            </span>
            <span className="marquee-item">
              <strong>&lt;Route/&gt;</strong> MikroTik RouterOS &amp; Cisco
            </span>
            <span className="marquee-item">
              <strong>&lt;Sense/&gt;</strong> ESP32 + LM35 Telemetry
            </span>
            <span className="marquee-item">
              <strong>&lt;Automate/&gt;</strong> Bash &amp; Systemd Ops
            </span>
            <span className="marquee-item">
              <strong>&lt;Grow/&gt;</strong> Network &amp; Systems Lab
            </span>
            <span className="marquee-item">
              <strong>&lt;Build/&gt;</strong> Nginx Reverse Proxy &amp; TLS
            </span>
            <span className="marquee-item">
              <strong>&lt;Route/&gt;</strong> MikroTik RouterOS &amp; Cisco
            </span>
            <span className="marquee-item">
              <strong>&lt;Sense/&gt;</strong> ESP32 + LM35 Telemetry
            </span>
            <span className="marquee-item">
              <strong>&lt;Automate/&gt;</strong> Bash &amp; Systemd Ops
            </span>
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="sec">
          <div className="sec-head">
            <h2>About Me</h2>
            <p>✦ Transforming ideas into reliable network &amp; Linux infrastructure ✦</p>
          </div>

          <div className="about-grid">
            <div>
              <h3 style={{ fontSize: "1.65rem", fontWeight: 800, marginBottom: "0.65rem" }}>
                Hello, I&apos;m <span style={{ color: "var(--accent-2)" }}>Varel Bambang Mirzandi</span>
              </h3>
              <p style={{ color: "var(--muted)" }}>
                Saya mahasiswa D4 Teknik Komputer di Politeknik Elektronika Negeri Surabaya (PENS) yang berfokus pada jaringan komputer, administrasi server Linux, serta sistem telemetri IoT. Terbiasa mengelola node jaringan ISP dan mengamankan layanan web berbasis Nginx reverse proxy.
              </p>
              <div className="quote-box">
                &ldquo;Leveraging automation and AI as a professional engineering tool, not a replacement.&rdquo;
              </div>
              <div className="btn-row">
                <a
                  href="https://github.com/varelmirzandi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  GitHub Profile ↗
                </a>
                <a href="#portfolio" className="btn btn-secondary">
                  View Projects
                </a>
              </div>
            </div>

            <div className="avatar-wrap">
              <motion.div
                className="avatar-card"
                whileHover={{ y: -5, scale: 1.015 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
              >
                <div className="id-badge-top">
                  <span className="id-badge-mark">
                    <img src="assets/img/favicon-tab.png" alt="VM Monogram" />
                  </span>
                  <div>
                    <div className="id-badge-name">Varel</div>
                    <div className="id-badge-role">Network &amp; Linux Lab</div>
                  </div>
                </div>
                <div className="id-badge-meta">
                  <span>D4 Teknik Komputer</span>
                  <span>PENS • MTCNA</span>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="pillars-grid">
            {PILLARS.map((p, idx) => (
              <motion.div
                key={p.tag}
                className="card pillar-card"
                style={{ "--p-color": p.color } as React.CSSProperties}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="pillar-tag">{p.tag}</div>
                <h3>{p.title}</h3>
                <p className="card-desc">{p.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="stats-row gsap-stats" style={{ marginTop: "1.4rem" }}>
            <div className="card gsap-stat-card">
              <div className="stat-head">
                <span>TOTAL PROJECTS</span>
                <span>↗</span>
              </div>
              <div className="stat-num">03</div>
              <p className="card-desc" style={{ marginTop: "0.3rem" }}>
                Published network, Linux &amp; IoT labs
              </p>
            </div>
            <div className="card gsap-stat-card">
              <div className="stat-head">
                <span>CERTIFICATION</span>
                <span>↗</span>
              </div>
              <div className="stat-num">MTCNA</div>
              <p className="card-desc" style={{ marginTop: "0.3rem" }}>
                MikroTik Certified Network Associate
              </p>
            </div>
            <div className="card gsap-stat-card">
              <div className="stat-head">
                <span>ACADEMIC TRACK</span>
                <span>↗</span>
              </div>
              <div className="stat-num">D4</div>
              <p className="card-desc" style={{ marginTop: "0.3rem" }}>
                Computer Engineering • PENS
              </p>
            </div>
          </div>

          {/* 1. Traffic & Architecture Pipeline */}
          <div className="extra-block">
            <div className="extra-head">
              <span className="extra-kicker">SYSTEM FLOW • INTERACTIVE PIPELINE</span>
              <h3>Alur Infrastruktur &amp; Trafik Lab</h3>
              <p>Klik tiap tahap di bawah untuk melihat peran komponen dari sisi akses hingga node jaringan &amp; sensor.</p>
            </div>

            <div className="pipeline-strip">
              {PIPELINE_STAGES.map((st, i) => {
                const active = selectedStageIdx === i;
                return (
                  <button
                    key={st.step}
                    type="button"
                    className={`pipeline-node ${active ? "is-selected" : ""}`}
                    onClick={() => setSelectedStageIdx(i)}
                  >
                    <div className="pipeline-step">{st.step}</div>
                    <div className="pipeline-title">{st.title}</div>
                    <div className="pipeline-badge">{st.badge}</div>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={activeStage.step}
              className="pipeline-detail-box"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <div className="pipeline-detail-top">
                <strong>{activeStage.step} — {activeStage.title}</strong>
                <span>{activeStage.badge}</span>
              </div>
              <p className="pipeline-summary">{activeStage.summary}</p>
              <p className="pipeline-note">{activeStage.detail}</p>
            </motion.div>
          </div>

          {/* 2. Lab Workflow */}
          <div className="extra-block workflow-box">
            <div className="extra-head">
              <span className="extra-kicker">ENGINEERING PROCESS • SCROLL PROGRESS</span>
              <h3>Alur Kerja Praktikum &amp; Implementasi</h3>
              <p>Pendekatan terstruktur mulai dari perancangan topologi/sinyal, otomatisasi, hingga verifikasi akhir.</p>
            </div>

            <div className="workflow-track-wrap" aria-hidden="true">
              <div className="workflow-fill" />
            </div>

            <div className="workflow-grid">
              {WORKFLOW_STEPS.map((wf, idx) => (
                <motion.div
                  key={wf.phase}
                  className="card workflow-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: idx * 0.08 }}
                >
                  <div className="pillar-tag">{wf.phase}</div>
                  <h3>{wf.title}</h3>
                  <p className="card-desc">{wf.desc}</p>
                  <div className="workflow-output">Output: {wf.output}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="sec">
          <div className="sec-head">
            <h2>Portfolio Showcase</h2>
            <p>Explore my journey through projects, certifications, and technical expertise.</p>
          </div>

          <div className="subtabs">
            {(
              [
                { id: "projects", label: "Projects" },
                { id: "certs", label: "Certificates" },
                { id: "stack", label: "Tech Stack" },
              ] as { id: ShowcasePane; label: string }[]
            ).map((tab) => (
              <motion.button
                key={tab.id}
                type="button"
                className={`subtab ${activePane === tab.id ? "is-active" : ""}`}
                onClick={() => setActivePane(tab.id)}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          {activePane !== "stack" && (
            <div className="toolbar-row">
              <div className="filter-pills">
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "linux", label: "Linux & SysAdmin" },
                    { id: "iot", label: "IoT & Embedded" },
                    { id: "network", label: "Networking" },
                  ] as { id: CategoryId; label: string }[]
                ).map((pill) => (
                  <button
                    key={pill.id}
                    type="button"
                    className={`f-pill ${activeCat === pill.id ? "is-active" : ""}`}
                    onClick={() => setActiveCat(pill.id)}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="search-input"
                placeholder="Cari proyek atau sertifikat..."
                aria-label="Cari proyek atau sertifikat"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}

          {/* Pane 1: Projects with Slow 3D Flip Cards */}
          {activePane === "projects" && (
            <motion.div
              key={`projects-${activeCat}-${normalizedQuery}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid-3">
                {PROJECTS.filter((p) => matchesFilter(p.category, p.searchMeta, p.title, p.description)).map(
                  (proj) => {
                    const isFlipped = Boolean(flippedIds[proj.id]);
                    return (
                      <div
                        key={proj.id}
                        className={`flip-card ${isFlipped ? "is-flipped" : ""}`}
                      >
                        <div className="flip-inner">
                          <div className="flip-face flip-front">
                            <div className="banner-box">
                              <img src={proj.image} alt={proj.imageAlt} />
                            </div>
                            <h3>{proj.title}</h3>
                            <p className="card-desc">{proj.description}</p>
                            <div className="tags">
                              {proj.tags.map((t) => (
                                <span key={t} className="tag">
                                  {t}
                                </span>
                              ))}
                            </div>
                            <div className="card-foot">
                              <a
                                href={proj.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: "var(--accent-3)" }}
                              >
                                GitHub ↗
                              </a>
                              <button
                                type="button"
                                className="btn btn-secondary"
                                style={{ padding: "0.35rem 0.75rem", fontSize: "0.78rem" }}
                                onClick={() => toggleFlip(proj.id, true)}
                              >
                                Flip Details ↻
                              </button>
                            </div>
                          </div>

                          <div className="flip-face flip-back">
                            <div>
                              <div className="flip-kicker">{proj.kicker}</div>
                              <h3>{proj.title}</h3>
                              <ul className="flip-bullets">
                                {proj.bullets.map((b) => (
                                  <li key={b}>{b}</li>
                                ))}
                              </ul>
                            </div>
                            <div className="flip-actions">
                              <a
                                href={proj.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-primary"
                                style={{ padding: "0.38rem 0.75rem", fontSize: "0.78rem" }}
                              >
                                Repo ↗
                              </a>
                              <button
                                type="button"
                                className="btn btn-secondary"
                                style={{ padding: "0.38rem 0.75rem", fontSize: "0.78rem" }}
                                onClick={() => copyTextValue(proj.repoUrl, "URL repositori berhasil disalin!")}
                              >
                                Copy URL
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary"
                                style={{ padding: "0.38rem 0.75rem", fontSize: "0.78rem" }}
                                onClick={() => toggleFlip(proj.id, false)}
                              >
                                Back ↺
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>

            {TMA_POSTS.length > 0 && (
              <div
                className="tma-showcase-box"
                style={{
                  marginTop: "4.5rem",
                  marginBottom: "2.5rem",
                  padding: "1.35rem",
                  borderRadius: "20px",
                  background: "var(--card-bg, rgba(255, 255, 255, 0.9))",
                  border: "1px solid var(--border, rgba(148, 163, 184, 0.25))",
                  boxShadow: "0 12px 30px -18px rgba(15, 23, 42, 0.2)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "1rem",
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: "inline-block",
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: "var(--accent, #4f46e5)",
                        marginBottom: "0.2rem",
                      }}
                    >
                      APJII Internship Technical Write-ups
                    </span>
                    <h3 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 800 }}>
                      Tugas Magang APJII (TMA) — {TMA_POSTS.length} Dokumentasi Praktikum
                    </h3>
                    <p style={{ margin: "0.25rem 0 0", fontSize: "0.88rem", opacity: 0.8 }}>
                      Catatan langkah demi langkah konfigurasi jaringan, MikroTik RouterOS, GNS3, routing, serta administrasi server Linux selama PKL di APJII.
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: "0.45rem 0.85rem", fontSize: "0.82rem" }}
                      onClick={() => setShowAllTma((prev) => !prev)}
                    >
                      {showAllTma ? "Ringkas Daftar ↑" : `Lihat Semua (${TMA_POSTS.length}) ↓`}
                    </button>
                    <a
                      href="https://varelmirzandi.blogspot.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ padding: "0.45rem 0.85rem", fontSize: "0.82rem" }}
                    >
                      Buka Blog APJII ↗
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                    gap: "0.75rem",
                  }}
                >
                  {(showAllTma ? TMA_POSTS : TMA_POSTS.slice(0, 6)).map((post) => (
                    <a
                      key={post.url}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: "0.35rem",
                        padding: "0.85rem 1rem",
                        borderRadius: "14px",
                        background: "rgba(248, 250, 252, 0.94)",
                        border: "1px solid rgba(148, 163, 184, 0.25)",
                        textDecoration: "none",
                        color: "inherit",
                        transition: "transform 0.2s ease, box-shadow 0.2s ease",
                      }}
                    >
                      <span style={{ fontSize: "0.75rem", opacity: 0.65, fontFamily: "monospace" }}>
                        {post.date}
                      </span>
                      <span style={{ fontSize: "0.9rem", fontWeight: 700, lineHeight: 1.35 }}>
                        {post.title}
                      </span>
                      <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--accent, #4f46e5)" }}>
                        Baca langkah praktikum ↗
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}


              {/* 3. Engineering Case Highlights */}
              <div className="extra-block">
                <div className="extra-head">
                  <span className="extra-kicker">CASE NOTES • PROBLEM &amp; APPROACH</span>
                  <h3>Ringkasan Tantangan &amp; Solusi Teknis</h3>
                  <p>Catatan singkat mengenai kendala utama di tiap proyek dan pendekatan teknis yang diterapkan.</p>
                </div>

                <div className="grid-3">
                  {PROJECTS.filter((p) => matchesFilter(p.category, p.searchMeta, p.title, p.description)).map(
                    (proj) => (
                      <div key={`case-${proj.id}`} className="card case-card">
                        <div className="pillar-tag">{proj.category.toUpperCase()}</div>
                        <h3>{proj.title}</h3>
                        <p className="case-line">
                          <strong>Tantangan:</strong> {proj.challenge}
                        </p>
                        <p className="case-line" style={{ marginBottom: 0 }}>
                          <strong>Solusi:</strong> {proj.solution}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* Pane 2: Certificates */}
          {activePane === "certs" && (() => {
            const filteredCerts = CERTIFICATES.filter((c) =>
              matchesFilter(c.category, c.searchMeta, c.title, c.description)
            );
            const issuerGroups = [
              "Sertifikasi Utama & Industri",
              "ID-Networkers",
              "Btech Academy",
              "Uji Kompetensi Keahlian (UKK)",
            ];
            return (
              <motion.div
                key={`certs-${activeCat}-${normalizedQuery}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {issuerGroups.map((groupName) => {
                  const items = filteredCerts.filter((c) => c.issuer === groupName);
                  if (items.length === 0) return null;
                  const colsClass =
                    items.length >= 3
                      ? "grid-3"
                      : items.length === 2
                      ? "grid-2-even"
                      : "grid-balanced";
                  return (
                    <div key={groupName} className="cert-group-block">
                      <div className="cert-group-head">
                        <span className="cert-group-badge">{items.length} SERTIFIKAT</span>
                        <h3>{groupName}</h3>
                      </div>
                      <div className={colsClass}>
                        {items.map((cert) => (
                          <div
                            key={cert.id}
                            className="card cursor-pointer"
                            onClick={() =>
                              setPreviewCert({
                                title: cert.title,
                                image: cert.image,
                                desc: cert.description,
                              })
                            }
                          >
                            <div className="banner-box" style={{ height: "190px", padding: "0.45rem" }}>
                              <img src={cert.image} alt={cert.imageAlt} />
                            </div>
                            <h3>{cert.title}</h3>
                            <p className="card-desc">{cert.description}</p>
                            <div className="card-foot" style={{ marginTop: "0.85rem" }}>
                              <span style={{ color: "var(--muted)", fontSize: "0.76rem" }}>
                                {cert.category.toUpperCase()}
                              </span>
                              <span style={{ color: "var(--accent-1)", fontSize: "0.78rem" }}>
                                Lihat Sertifikat ↗
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            );
          })()}

          {/* Pane 3: Tech Stack */}
          {activePane === "stack" && (
            <motion.div
              key="stack-pane"
              className="stack-grid"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {TECH_STACK.map((item, idx) => (
                <motion.div
                  key={item.name}
                  className="card stack-card"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="stack-img">
                    <img src={item.image} alt={item.name}  className={item.image.includes("esp32") ? "esp32-icon" : ""}/>
                  </div>
                  <div className="stack-title">{item.name}</div>
                  <div className="stack-role">{item.role}</div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>

        {/* MINI ARCADE: PACKET CATCHER */}
        

        {/* CONTACT */}
        <section id="contact" className="sec">
          <div className="sec-head">
            <h2>Hubungi Saya</h2>
            <p>Punya pertanyaan? Kirimi saya pesan atau terhubung melalui tautan berikut.</p>
          </div>

          <div className="contact-grid">
            <div className="card">
              <h3 style={{ marginBottom: "0.45rem" }}>Hubungi</h3>
              <p className="card-desc" style={{ marginBottom: "1rem" }}>
                Ada yang ingin didiskusikan? Kirim catatan di sini.
              </p>
              <form onSubmit={handleAddComment}>
                <div className="field">
                  <label htmlFor="cName">Name *</label>
                  <input
                    id="cName"
                    type="text"
                    placeholder="Nama Anda"
                    maxLength={40}
                    required
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="cMsg">
                    <span>Message *</span>
                    <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: "0.72rem" }}>
                      {msgInput.length} / 280
                    </span>
                  </label>
                  <textarea
                    id="cMsg"
                    placeholder="Tulis pesan Anda..."
                    maxLength={280}
                    required
                    value={msgInput}
                    onChange={(e) => setMsgInput(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Kirim Pesan
                </button>
              </form>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: "0.9rem" }}>Comments ({comments.length})</h3>
              <div>
                {comments.map((c, idx) => (
                  <motion.div
                    key={c.id}
                    className="comment-card"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "0.5rem",
                        marginBottom: "0.35rem",
                        fontSize: "0.85rem",
                      }}
                    >
                      <div>
                        <strong>{c.name}</strong>
                        {c.pinned && (
                          <span style={{ color: "#a855f7", fontSize: "0.72rem", marginLeft: "6px" }}>
                            Pinned
                          </span>
                        )}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span
                          style={{
                            color: "var(--muted)",
                            fontFamily: '"JetBrains Mono", monospace',
                            fontSize: "0.75rem",
                          }}
                        >
                          {c.date}
                        </span>
                        {!c.pinned && (
                          <button
                            type="button"
                            className="del-btn"
                            onClick={() => handleDeleteComment(idx)}
                            title="Hapus komentar"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </div>
                    <p style={{ color: "var(--muted)", fontSize: "0.88rem", margin: 0 }}>{c.msg}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="arcade" className="sec">
          <div className="sec-head">
            <h2>Packet Catcher Arcade</h2>
            <p>Tangkap paket valid (200 / TLS) dan hindari paket error (502 / DROP)!</p>
          </div>

          <div className="card arcade-card">
            <div className="arcade-hud">
              <div className="arcade-stats">
                <span>
                  SCORE: <strong style={{ color: "var(--accent-3)" }}>{score}</strong>
                </span>
                <span>
                  BEST: <strong style={{ color: "var(--accent-2)" }}>{bestScore}</strong>
                </span>
                <span>
                  LIVES: <strong style={{ color: "#10b981" }}>{lives}</strong>
                </span>
              </div>
              <div className="arcade-controls">
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: "0.35rem 0.7rem", fontSize: "0.8rem" }}
                  onPointerDown={() => {
                    keysRef.current.left = true;
                  }}
                  onPointerUp={() => {
                    keysRef.current.left = false;
                  }}
                  onPointerLeave={() => {
                    keysRef.current.left = false;
                  }}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: "0.35rem 0.7rem", fontSize: "0.8rem" }}
                  onPointerDown={() => {
                    keysRef.current.right = true;
                  }}
                  onPointerUp={() => {
                    keysRef.current.right = false;
                  }}
                  onPointerLeave={() => {
                    keysRef.current.right = false;
                  }}
                >
                  →
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: "0.4rem 0.9rem", fontSize: "0.8rem" }}
                  onClick={startGame}
                >
                  {runningRef.current ? "Restart" : gameStartedOnce ? "Play Again" : "Start Game"}
                </button>
              </div>
            </div>

            <canvas
              ref={canvasRef}
              id="packetCanvas"
              width={900}
              height={270}
              style={{ touchAction: isMobileArcadeRef.current ? "none" : "auto" }}
              onPointerMove={(e) => handleCanvasPointer(e.clientX)}
              onPointerDown={(e) => handleCanvasPointer(e.clientX)}
              onPointerUp={() => {
                if (isMobileArcadeRef.current) pointerTargetXRef.current = null;
              }}
              onPointerCancel={() => {
                pointerTargetXRef.current = null;
              }}
            />

            <div className="arcade-hint">
              <span>Geser kursor / sentuh layar / tekan tombol ← → untuk menggerakkan node.</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>{gameStatus}</span>
            </div>
          </div>

          {/* 4. Lab Quick Ops Commands */}
          <div className="extra-block">
            <div className="extra-head">
              <span className="extra-kicker">LAB REFERENCE • DAILY OPS</span>
              <h3>Perintah Operasional &amp; Diagnostik Cepat</h3>
              <p>Cuplikan perintah harian untuk mengecek layanan, konfigurasi Nginx, dan log sistem.</p>
            </div>

            <div className="grid-3">
              {QUICK_COMMANDS.map((item) => (
                <div key={item.id} className="card cmd-card">
                  <div className="cmd-title">{item.title}</div>
                  <code className="cmd-code">{item.command}</code>
                  <p className="card-desc" style={{ marginTop: "0.65rem" }}>
                    {item.note}
                  </p>
                  <div style={{ marginTop: "0.85rem" }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ padding: "0.35rem 0.75rem", fontSize: "0.78rem" }}
                      onClick={() => copyTextValue(item.command, "Perintah berhasil disalin!")}
                    >
                      Copy Command
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <button
        type="button"
        className={`back-to-top ${showBackTop ? "is-visible" : ""}`}
        aria-label="Kembali ke atas"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>

      <div className={`ui-toast ${toastVisible ? "is-visible" : ""}`} role="status" aria-live="polite">
        {toastMsg}
      </div>

      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setPreviewCert(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 400,
              background: "rgba(15, 23, 42, 0.72)",
              backdropFilter: "blur(6px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.25rem",
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                background: "#ffffff",
                borderRadius: "18px",
                maxWidth: "820px",
                width: "100%",
                padding: "1.2rem",
                boxShadow: "0 25px 60px -15px rgba(15, 23, 42, 0.45)",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--text)", margin: 0 }}>{previewCert.title}</h3>
                <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
                  <a
                    href={previewCert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: "0.35rem 0.75rem", fontSize: "0.78rem" }}
                  >
                    Tab Baru ↗
                  </a>
                  <a
                    href={previewCert.image}
                    download
                    className="btn btn-secondary"
                    style={{ padding: "0.35rem 0.75rem", fontSize: "0.78rem" }}
                  >
                    Unduh ↓
                  </a>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ padding: "0.35rem 0.75rem", fontSize: "0.78rem" }}
                    onClick={() => setPreviewCert(null)}
                  >
                    Tutup ✕
                  </button>
                </div>
              </div>
              <div style={{ background: "#f1f5f9", borderRadius: "12px", padding: "0.6rem", display: "flex", justifyContent: "center" }}>
                <img
                  src={previewCert.image}
                  alt={previewCert.title}
                  style={{ maxHeight: "70vh", width: "auto", maxWidth: "100%", objectFit: "contain", borderRadius: "8px" }}
                />
              </div>
              <p style={{ color: "var(--muted)", fontSize: "0.86rem", marginTop: "0.75rem", marginBottom: 0 }}>{previewCert.desc}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer>&copy; {new Date().getFullYear()} Varel Bambang Mirzandi. All Rights Reserved.</footer>
    </div>
  );
}
