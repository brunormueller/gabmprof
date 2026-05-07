// GerарClientesText.jsx
import { useEffect, useRef } from "react";
import gsap from "gsap";

class Sparkle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 6 + 3;
    this.alpha = 1;
    this.vx = (Math.random() - 0.5) * 3;
    this.vy = (Math.random() - 0.5) * 3 - 1.5;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotSpeed = (Math.random() - 0.5) * 0.2;
    // color: mix between lavender, violet, pink, gold
    const palette = [
      "rgba(196,181,253,A)",
      "rgba(232,121,249,A)",
      "rgba(167,139,250,A)",
      "rgba(251,211,141,A)",
      "rgba(255,255,255,A)",
    ];
    this.colorTemplate = palette[Math.floor(Math.random() * palette.length)];
    this.life = 1; // 0..1
    this.decay = Math.random() * 0.025 + 0.015;
    this.type = Math.random() > 0.4 ? "star" : "dot";
  }

  drawStar(ctx, x, y, spikes, outer, inner) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(x, y - outer);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(x + Math.cos(rot) * outer, y + Math.sin(rot) * outer);
      rot += step;
      ctx.lineTo(x + Math.cos(rot) * inner, y + Math.sin(rot) * inner);
      rot += step;
    }
    ctx.lineTo(x, y - outer);
    ctx.closePath();
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.06; // gravity
    this.life -= this.decay;
    this.rotation += this.rotSpeed;
    this.alpha = Math.max(0, this.life);
  }

  draw(ctx) {
    const color = this.colorTemplate.replace("A", this.alpha.toFixed(2));
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rotation);
    ctx.fillStyle = color;
    ctx.shadowColor = color.replace("A", "0.8").replace("rgba", "rgba");
    ctx.shadowBlur = 8;
    if (this.type === "star") {
      this.drawStar(ctx, 0, 0, 4, this.size, this.size * 0.4);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export default function GerarClientesText() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const textRef = useRef(null);
  const sparklesRef = useRef([]);
  const animIdRef = useRef(null);
  const intervalRef = useRef(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const container = containerRef.current;

    const resize = () => {
      const r = container.getBoundingClientRect();
      canvas.width = r.width;
      canvas.height = r.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const emit = (count = 5) => {
      for (let i = 0; i < count; i++) {
        const x = canvas.width * 0.1 + Math.random() * canvas.width * 0.8;
        const y = canvas.height * 0.15 + Math.random() * canvas.height * 0.7;
        sparklesRef.current.push(new Sparkle(x, y));
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparklesRef.current = sparklesRef.current.filter((s) => s.life > 0);
      sparklesRef.current.forEach((s) => {
        s.update();
        s.draw(ctx);
      });
      if (sparklesRef.current.length > 0 || hoveredRef.current) {
        animIdRef.current = requestAnimationFrame(loop);
      } else {
        animIdRef.current = null;
      }
    };

    const onEnter = () => {
      hoveredRef.current = true;
      if (!animIdRef.current) animIdRef.current = requestAnimationFrame(loop);
      emit(10);
      intervalRef.current = setInterval(() => emit(4), 180);
      gsap.to(textRef.current, {
        scale: 1.04,
        duration: 0.4,
        ease: "back.out(2)",
      });

      gsap.to(textRef.current, {
        backgroundPosition: "100% 0%",
        duration: 1.2,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      });
    };

    const onLeave = () => {
      hoveredRef.current = false;
      clearInterval(intervalRef.current);
      gsap.killTweensOf(textRef.current);
      gsap.to(textRef.current, { scale: 1, duration: 0.3, ease: "power2.out" });
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      if (Math.random() > 0.5)
        sparklesRef.current.push(
          new Sparkle(e.clientX - r.left, e.clientY - r.top),
        );
    };

    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);
    container.addEventListener("mousemove", onMove);

    return () => {
      window.removeEventListener("resize", resize);
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
      container.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(animIdRef.current);
      clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative inline-block cursor-default px-4 py-2"
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-10"
      />
      <span
        ref={textRef}
        className="font-playfair text-5xl md:text-7xl font-bold bg-gradient-to-r 
                   from-purple-300 via-violet-400 to-purple-300 bg-clip-text 
                   text-transparent block"
        style={{ display: "inline-block", backgroundSize: "200% 200%" }}
      >
        GERAR CLIENTES
      </span>
    </div>
  );
}
