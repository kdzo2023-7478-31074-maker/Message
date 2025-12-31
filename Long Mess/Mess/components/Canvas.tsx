
import React, { useRef, useEffect, useCallback } from 'react';
import { FlowerStyle, AnimationParams, ExclusionZone } from '../types';

interface CanvasProps {
  style: FlowerStyle;
  params: AnimationParams;
  exclusionZone?: ExclusionZone;
  scrollOffset?: number;
}

class Shimmer {
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
  z: number;

  constructor(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.size = Math.random() * 200 + 100;
    this.opacity = Math.random() * 0.15;
    this.vx = (Math.random() - 0.5) * 0.2;
    this.vy = (Math.random() - 0.5) * 0.2;
    this.z = Math.random() * 0.5 + 0.1; // Slower parallax for background shimmers
  }

  update(width: number, height: number) {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < -this.size) this.x = width + this.size;
    if (this.x > width + this.size) this.x = -this.size;
    if (this.y < -this.size) this.y = height + this.size;
    if (this.y > height + this.size) this.y = -this.size;
  }

  draw(ctx: CanvasRenderingContext2D, scrollOffset: number) {
    ctx.save();
    const drawY = this.y - (scrollOffset * this.z);
    const g = ctx.createRadialGradient(this.x, drawY, 0, this.x, drawY, this.size);
    g.addColorStop(0, `rgba(59, 130, 246, ${this.opacity})`);
    g.addColorStop(1, 'rgba(59, 130, 246, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(this.x - this.size, drawY - this.size, this.size * 2, this.size * 2);
    ctx.restore();
  }
}

class Flower {
  x: number;
  y: number;
  z: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  color: string;
  petals: number;
  roundness: number;

  constructor(width: number, height: number, style: FlowerStyle) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.z = Math.random() * 2 + 1;
    this.rotation = Math.random() * Math.PI * 2;
    this.rotationSpeed = (Math.random() - 0.5) * 0.02;
    this.size = (Math.random() * 20 + 10) * this.z;
    this.color = style.colors[Math.floor(Math.random() * style.colors.length)];
    this.petals = style.petalCount;
    this.roundness = style.petalRoundness;
  }

  update(width: number, height: number, params: AnimationParams, exclusion?: ExclusionZone) {
    this.y += params.speed * this.z;
    this.x += params.wind * this.z;
    
    if (exclusion) {
      const dx = this.x - exclusion.x;
      const dy = this.y - exclusion.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const minDrawDist = exclusion.radius + this.size;
      
      if (dist < minDrawDist * 1.5) {
        const force = (minDrawDist * 1.5 - dist) / 50;
        this.x += (dx / dist) * force * this.z;
        this.y += (dy / dist) * force * this.z;
      }
    }

    this.rotation += this.rotationSpeed * (params.speed + 0.1);

    if (this.y > height + 150) {
      this.y = -150;
      this.x = Math.random() * width;
    }
    if (this.x > width + 150) this.x = -150;
    if (this.x < -150) this.x = width + 150;
  }

  draw(ctx: CanvasRenderingContext2D, scrollOffset: number, exclusion?: ExclusionZone) {
    // Apply parallax based on depth (z)
    const drawY = this.y - (scrollOffset * this.z * 0.15);
    
    if (exclusion) {
      const dx = this.x - exclusion.x;
      const dy = drawY - exclusion.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < exclusion.radius) return;
    }

    ctx.save();
    ctx.translate(this.x, drawY);
    ctx.rotate(this.rotation);
    
    for (let i = 0; i < this.petals; i++) {
      ctx.rotate((Math.PI * 2) / this.petals);
      
      const rx = this.size;
      const ry = this.size * this.roundness;
      const grad = ctx.createRadialGradient(0, 0, 0, rx / 2, 0, rx);
      grad.addColorStop(0, this.color);
      grad.addColorStop(0.7, this.color);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0.3)');

      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.85;
      ctx.ellipse(rx / 2, 0, rx / 2, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
    
    ctx.beginPath();
    ctx.arc(0, 0, this.size * 0.15, 0, Math.PI * 2);
    const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, this.size * 0.2);
    coreGrad.addColorStop(0, '#fff');
    coreGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = coreGrad;
    ctx.fill();
    
    ctx.restore();
  }
}

const Canvas: React.FC<CanvasProps> = ({ style, params, exclusionZone, scrollOffset = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const flowersRef = useRef<Flower[]>([]);
  const shimmerRef = useRef<Shimmer[]>([]);
  const requestRef = useRef<number>(0);

  const initFlowers = useCallback((width: number, height: number) => {
    const count = Math.floor(style.bloomDensity * (width * height) / 80000);
    flowersRef.current = Array.from({ length: count }, () => new Flower(width, height, style));
    shimmerRef.current = Array.from({ length: 15 }, () => new Shimmer(width, height));
  }, [style]);

  const animate = useCallback((_time: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bgGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    bgGrad.addColorStop(0, '#050a14');
    bgGrad.addColorStop(0.5, '#0a101f');
    bgGrad.addColorStop(1, '#050a14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    shimmerRef.current.forEach(s => {
      s.update(canvas.width, canvas.height);
      s.draw(ctx, scrollOffset);
    });

    flowersRef.current.forEach(flower => {
      flower.update(canvas.width, canvas.height, params, exclusionZone);
      flower.draw(ctx, scrollOffset, exclusionZone);
    });

    requestRef.current = requestAnimationFrame(animate);
  }, [params, exclusionZone, scrollOffset]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        initFlowers(window.innerWidth, window.innerHeight);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (requestRef.current !== 0) cancelAnimationFrame(requestRef.current);
    };
  }, [animate, initFlowers]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
};

export default Canvas;
