"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const VERT = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRAG = `
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
varying vec2 vUv;

// --- simplex noise ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0/289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v -   i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x  = a0.x  * x0.x   + h.x  * x0.y;
  g.yz = a0.yz * x12.xz  + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
// --- end noise ---

void main() {
  vec2 uv = vUv;
  vec2 aspect = vec2(uResolution.x / uResolution.y, 1.0);
  vec2 uv_a = uv * aspect;
  vec2 mouse_a = uMouse * aspect;

  float dist = distance(uv_a, mouse_a);
  float mouseInfluence = smoothstep(0.5, 0.0, dist) * 0.3;

  float n1 = snoise(uv * 2.5 + uTime * 0.08 + mouseInfluence * vec2(1.2, 0.8));
  float n2 = snoise(uv * 4.0 - uTime * 0.05 + vec2(n1 * 0.4));
  float n3 = snoise(uv * 1.5 + uTime * 0.04 + vec2(n2 * 0.3));
  float combined = (n1 * 0.5 + n2 * 0.3 + n3 * 0.2) * 0.5 + 0.5;

  // void #0A0A0A → bone #F5F0E8 → acid #9CFF4A
  vec3 void_col  = vec3(0.039, 0.039, 0.039);
  vec3 bone_col  = vec3(0.961, 0.941, 0.910);
  vec3 acid_col  = vec3(0.612, 1.000, 0.290);

  vec3 col = mix(void_col, bone_col, smoothstep(0.35, 0.65, combined));
  col = mix(col, acid_col, smoothstep(0.72, 0.90, combined) * 0.6);

  // vignette
  float vign = 1.0 - smoothstep(0.45, 1.4, length((uv - 0.5) * 1.6));
  col *= vign * 0.85 + 0.15;

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function ShaderHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    let cancelled = false;
    let THREE: typeof import("three");
    let renderer: import("three").WebGLRenderer;
    let animId: number;

    async function init() {
      THREE = await import("three");
      if (cancelled || !canvasRef.current) return;

      renderer = new THREE.WebGLRenderer({ canvas: canvasRef.current, antialias: false, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const geo = new THREE.PlaneGeometry(2, 2);
      const uniforms = {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms });
      scene.add(new THREE.Mesh(geo, mat));

      const mouse = { x: 0.5, y: 0.5 };
      const lerpedMouse = { x: 0.5, y: 0.5 };

      function onMouseMove(e: MouseEvent) {
        mouse.x = e.clientX / window.innerWidth;
        mouse.y = 1.0 - e.clientY / window.innerHeight;
      }

      function onResize() {
        renderer.setSize(window.innerWidth, window.innerHeight);
        uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
      }

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("resize", onResize);

      const clock = new THREE.Clock();

      function animate() {
        animId = requestAnimationFrame(animate);
        lerpedMouse.x += (mouse.x - lerpedMouse.x) * 0.06;
        lerpedMouse.y += (mouse.y - lerpedMouse.y) * 0.06;
        uniforms.uTime.value = clock.getElapsedTime();
        uniforms.uMouse.value.set(lerpedMouse.x, lerpedMouse.y);
        renderer.render(scene, camera);
      }
      animate();

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("resize", onResize);
      };
    }

    const cleanup = init();
    return () => {
      cancelled = true;
      cancelAnimationFrame(animId);
      cleanup.then((fn) => fn?.());
      renderer?.dispose();
    };
  }, [prefersReduced]);

  if (prefersReduced) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-void via-[#1a1a1a] to-void" />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  );
}
