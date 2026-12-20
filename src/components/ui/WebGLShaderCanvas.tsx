"use client";

import React, { useEffect, useRef } from "react";

interface WebGLShaderCanvasProps {
  variant?: "plasma" | "streaks";
  className?: string;
}

export function WebGLShaderCanvas({
  variant = "plasma",
  className = "",
}: WebGLShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl");

    if (!gl) {
      return;
    }

    const vsSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform float u_time;
      uniform vec2 u_resolution;
      uniform float u_variant;

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 p = uv * 2.0 - 1.0;
        p.x *= u_resolution.x / max(u_resolution.y, 1.0);

        float t = u_time * 0.35;
        float wave1 = sin(p.x * 2.1 + t + cos(p.y * 1.7 - t * 0.8));
        float wave2 = cos(p.y * 2.4 - t * 1.1 + sin(p.x * 1.5 + t));
        float glow = smoothstep(-0.4, 1.15, (wave1 + wave2) * 0.5);

        vec3 base = vec3(0.01, 0.015, 0.04);
        vec3 navy = vec3(0.04, 0.08, 0.28);
        vec3 blue = vec3(0.08, 0.43, 0.96);
        vec3 violet = vec3(0.42, 0.0, 1.0);

        vec3 col = mix(base, navy, glow * 0.85);
        if (u_variant < 0.5) {
          col += violet * pow(max(0.0, sin(p.x * 1.4 - t) * cos(p.y * 1.6 + t)), 3.0) * 0.55;
          col += blue * pow(max(0.0, cos(p.x * 1.8 + t * 0.7) * sin(p.y * 1.2 - t)), 3.0) * 0.5;
        } else {
          float streak = pow(max(0.0, 1.0 - abs(p.y - 0.25 * sin(p.x * 2.2 + t * 1.5)) * 2.4), 3.0);
          col += blue * streak * 0.65;
          col += violet * pow(max(0.0, glow), 2.5) * 0.45;
        }

        // Soft vignette towards edges
        float vig = smoothstep(1.6, 0.25, length(p * vec2(0.75, 0.9)));
        gl_FragColor = vec4(col * (0.45 + 0.55 * vig), 1.0);
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const varLoc = gl.getUniformLocation(program, "u_variant");

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    let frameId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = prefersReduced ? 1.2 : (now - start) / 1000;
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(varLoc, variant === "streaks" ? 1.0 : 0.0);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!prefersReduced) {
        frameId = requestAnimationFrame(render);
      }
    };

    frameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, [variant]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 22% 30%, rgba(108, 0, 255, 0.34), transparent 50%), radial-gradient(circle at 78% 28%, rgba(20, 110, 245, 0.32), transparent 52%), #000000",
        }}
      />
      <canvas ref={canvasRef} className="relative h-full w-full opacity-95" />
    </div>
  );
}
