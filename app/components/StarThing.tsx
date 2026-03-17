"use client";
import React, { useRef, useEffect } from "react";

const RotatingStars = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let p5Instance: any;

    import("p5").then((mod) => {
      const p5 = mod.default;

      const sketch = (p: any) => {
        p.setup = () => {
          p.createCanvas(300, 300);
          p.stroke("#64ffda");
          p.strokeWeight(1.5);
          p.noFill();
        };

        p.draw = () => {
          p.clear();
          p.translate(p.width / 2, p.height / 2);

          const numStars = 3;
          const maxRadius = p.width * 0.4;

          for (let i = 0; i < numStars; i++) {
            const radius = p.map(i, 0, numStars - 1, maxRadius * 0.3, maxRadius);
            const rotation = p.frameCount * 0.008 * (i % 2 === 0 ? 1 : -1);

            p.push();
            p.rotate(rotation);
            drawStar(p, 0, 0, radius * 0.4, radius, 5);
            p.pop();
          }
        };

        function drawStar(p: any, x: number, y: number, r1: number, r2: number, n: number) {
          const angle = p.TWO_PI / n;
          const halfAngle = angle / 2.0;
          p.beginShape();
          for (let a = -p.PI / 2; a < p.TWO_PI - p.PI / 2; a += angle) {
            let sx = x + p.cos(a) * r2;
            let sy = y + p.sin(a) * r2;
            p.vertex(sx, sy);
            sx = x + p.cos(a + halfAngle) * r1;
            sy = y + p.sin(a + halfAngle) * r1;
            p.vertex(sx, sy);
          }
          p.endShape(p.CLOSE);
        }
      };

      if (containerRef.current) {
        p5Instance = new p5(sketch, containerRef.current);
      }
    });

    return () => {
      if (p5Instance) {
        p5Instance.remove();
      }
    };
  }, []);

  return <div ref={containerRef} className="flex justify-center items-center" />;
};

export default RotatingStars;