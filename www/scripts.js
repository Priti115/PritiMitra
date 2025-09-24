window.onload = function () {
  const canvas = document.getElementById("canvasOne");
  if (!canvas.getContext) return;
  const ctx = canvas.getContext("2d");

  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;

  // particles array
  const particles = [];
  const particleCount = 1550;
  const radius = 110;

  for (let i = 0; i < particleCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * radius;
    particles.push({
      angle: angle,
      r: r,
      speed: (Math.random() * 0.003) + 0.002, // slower orbit
      size: Math.random() * 1.7 + 0.7,
    });

  }

  function drawGlow() {
    const gradient = ctx.createRadialGradient(cx, cy, 40, cx, cy, radius * 2.2);

    const primary = getComputedStyle(document.documentElement).getPropertyValue("--dark").trim();
    const secondary = getComputedStyle(document.documentElement).getPropertyValue("--dark").trim();

    gradient.addColorStop(0, primary);
    gradient.addColorStop(0.8, secondary);
    gradient.addColorStop(0.5, "rgba(39, 55, 105, 0.4)");  // softer dark edge
    gradient.addColorStop(1, "transparent");

    ctx.beginPath();
    ctx.arc(cx, cy, radius * 2.2, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  }


  function drawParticles() {
    const palette = [
      getComputedStyle(document.documentElement).getPropertyValue("--secondary").trim(),
      getComputedStyle(document.documentElement).getPropertyValue("--primary").trim(),
      getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(),
    ];

    particles.forEach((p) => {
      const x = cx + Math.cos(p.angle) * p.r;
      const y = cy + Math.sin(p.angle) * p.r;

      ctx.beginPath();
      ctx.fillStyle = palette[Math.floor(Math.random() * palette.length)];
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fill();

      // rotate particle
      p.angle += p.speed;
    });
  }


  function animate() {
    ctx.clearRect(0, 0, w, h);

    drawGlow();
    drawParticles();

    requestAnimationFrame(animate);
  }

  animate();
};
