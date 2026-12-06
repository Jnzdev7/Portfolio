(function () {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const config = {
    cellWidth: 15,
    cellHeight: 18,
    minLength: 8,
    maxLength: 26,
    minSpeed: 5,
    maxSpeed: 15,
    density: 0.62,
    orbCount: 9,
    frameInterval: 1000 / 30
  };

  let width = 0;
  let height = 0;
  let streams = [];
  let orbs = [];
  let lastFrame = 0;
  let running = false;

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }

  function randomBit() {
    return Math.random() < 0.5 ? "0" : "1";
  }

  function createStream(x, startAnywhere) {
    const length = Math.floor(random(config.minLength, config.maxLength));
    const depth = random(0.45, 1);

    return {
      x,
      y: startAnywhere ? random(-height, height) : random(-length * config.cellHeight, 0),
      speed: random(config.minSpeed, config.maxSpeed) * depth,
      length,
      depth,
      bits: Array.from({ length }, randomBit)
    };
  }

  function createOrb() {
    return {
      x: random(0, width),
      y: random(0, height),
      radius: random(14, 46),
      driftX: random(-0.12, 0.12),
      driftY: random(-0.1, 0.1),
      phase: random(0, Math.PI * 2),
      pulse: random(0.0006, 0.0016)
    };
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const columns = Math.ceil(width / config.cellWidth);
    streams = [];

    for (let column = 0; column < columns; column++) {
      if (Math.random() < config.density) {
        streams.push(createStream(column * config.cellWidth, true));
      }
    }

    orbs = Array.from({ length: config.orbCount }, createOrb);
  }

  function drawStream(stream) {
    const fontSize = 11 + stream.depth * 5;
    ctx.font = `${fontSize}px "JetBrains Mono", "Courier New", monospace`;

    for (let index = 0; index < stream.length; index++) {
      const y = stream.y - index * config.cellHeight;

      if (y < -config.cellHeight || y > height + config.cellHeight) {
        continue;
      }

      if (Math.random() < 0.015) {
        stream.bits[index] = randomBit();
      }

      const fade = 1 - index / stream.length;

      if (index === 0) {
        ctx.fillStyle = `rgba(190, 255, 215, ${0.95 * stream.depth})`;
        ctx.shadowColor = "rgba(105, 230, 154, .9)";
        ctx.shadowBlur = 10;
      } else {
        ctx.fillStyle = `rgba(105, 230, 154, ${fade * 0.75 * stream.depth})`;
        ctx.shadowBlur = 0;
      }

      ctx.fillText(stream.bits[index], stream.x, y);
    }

    ctx.shadowBlur = 0;
  }

  function updateStream(stream, delta) {
    stream.y += stream.speed * delta * 0.06 * config.cellHeight;

    if (stream.y - stream.length * config.cellHeight > height) {
      Object.assign(stream, createStream(stream.x, false));
    }
  }

  function drawOrb(orb, time) {
    const glow = 0.35 + 0.35 * Math.sin(time * orb.pulse + orb.phase);
    const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);

    gradient.addColorStop(0, `rgba(80, 255, 140, ${glow})`);
    gradient.addColorStop(0.4, `rgba(40, 200, 100, ${glow * 0.45})`);
    gradient.addColorStop(1, "rgba(20, 120, 60, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function updateOrb(orb) {
    orb.x += orb.driftX;
    orb.y += orb.driftY;

    if (orb.x < -orb.radius) orb.x = width + orb.radius;
    if (orb.x > width + orb.radius) orb.x = -orb.radius;
    if (orb.y < -orb.radius) orb.y = height + orb.radius;
    if (orb.y > height + orb.radius) orb.y = -orb.radius;
  }

  function render(time, delta) {
    ctx.clearRect(0, 0, width, height);
    ctx.textBaseline = "top";

    streams.forEach(stream => {
      drawStream(stream);
      updateStream(stream, delta);
    });

    ctx.globalCompositeOperation = "lighter";

    orbs.forEach(orb => {
      drawOrb(orb, time);
      updateOrb(orb);
    });

    ctx.globalCompositeOperation = "source-over";
  }

  function loop(time) {
    if (!running) {
      return;
    }

    const delta = time - lastFrame;

    if (delta >= config.frameInterval) {
      render(time, Math.min(delta, 100));
      lastFrame = time;
    }

    requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMotion.matches) {
      return;
    }

    running = true;
    lastFrame = performance.now();
    requestAnimationFrame(loop);
  }

  function stop() {
    running = false;
  }

  function init() {
    resize();

    if (reduceMotion.matches) {
      render(0, 16);
    } else {
      start();
    }
  }

  let resizeTimer;

  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(function () {
      resize();

      if (reduceMotion.matches) {
        render(0, 16);
      }
    }, 150);
  });

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(init);
  } else {
    init();
  }
})();