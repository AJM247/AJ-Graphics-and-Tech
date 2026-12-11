(() => {
  const canvas = document.querySelector(".hero-network");
  const context = canvas.getContext("2d");
  if (!context) return;

  const hero = canvas.parentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, active: false, strength: 0 };
  const spacing = 102;
  const nodeReach = 133;
  const cursorReach = 180;
  let width = 0;
  let height = 0;
  let nodes = [];
  let frame = 0;
  let visible = false;

  function drawLine(from, to, opacity, color) {
    context.strokeStyle = color;
    context.globalAlpha = opacity;
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
  }

  function drawNetwork(time) {
    context.clearRect(0, 0, width, height);
    pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * .2;

    for (const node of nodes) {
      const x = node.originX + Math.sin(time / 3100 + node.phase) * 17;
      const y = node.originY + Math.cos(time / 3900 + node.phase) * 15;
      const distance = Math.hypot(pointer.x - x, pointer.y - y);
      node.influence = Math.max(0, 1 - distance / cursorReach) * pointer.strength;
      node.x = x + (pointer.x - x) * node.influence * .24;
      node.y = y + (pointer.y - y) * node.influence * .24;
    }

    for (let index = 0; index < nodes.length; index++) {
      const node = nodes[index];
      for (let next = index + 1; next < nodes.length; next++) {
        const other = nodes[next];
        const dx = other.x - node.x;
        const dy = other.y - node.y;
        const distanceSquared = dx * dx + dy * dy;
        if (distanceSquared >= nodeReach * nodeReach) continue;

        const opacity = 1 - Math.sqrt(distanceSquared) / nodeReach;
        drawLine(node, other, opacity * (.43 + node.influence + other.influence), "#6598da");
      }

      if (node.influence > .02) {
        drawLine(node, pointer, node.influence * .7, "#397bcf");
      }
    }

    for (const node of nodes) {
      context.globalAlpha = .36 + node.influence * .55;
      context.fillStyle = "#397bcf";
      context.beginPath();
      context.arc(node.x, node.y, 1.65 + node.influence * 1.8, 0, 2 * Math.PI);
      context.fill();
    }
    context.globalAlpha = 1;
  }

  function animate(time) {
    drawNetwork(time);
    frame = requestAnimationFrame(animate);
  }

  function updateAnimation() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden && !reducedMotion.matches) {
      frame = requestAnimationFrame(animate);
      return;
    }
    pointer.active = false;
    pointer.strength = 0;
    drawNetwork(0);
  }

  function resize() {
    width = hero.clientWidth;
    height = hero.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.lineWidth = 1;

    const columns = Math.max(1, Math.ceil(width / spacing));
    const rows = Math.max(1, Math.ceil(height / spacing));
    nodes = [];
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        nodes.push({
          originX: (column + .2 + Math.random() * .6) * width / columns,
          originY: (row + .2 + Math.random() * .6) * height / rows,
          phase: Math.random() * 2 * Math.PI,
        });
      }
    }
    drawNetwork(reducedMotion.matches ? 0 : performance.now());
  }

  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches) return;
    const bounds = hero.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
    pointer.active = true;
  });
  hero.addEventListener("pointerleave", () => { pointer.active = false; });
  reducedMotion.addEventListener("change", updateAnimation);
  document.addEventListener("visibilitychange", updateAnimation);
  new ResizeObserver(resize).observe(hero);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateAnimation();
  }).observe(hero);
})();
