const stages = ['brief', 'build', 'verify', 'ship'];
const tau = Math.PI * 2;

// A shared surface becomes a loose weave, a knot, a torus and an infinity loop.
export function sculpturePoint(stage, u, v) {
  const tube = 24;
  if (stage === 'brief') {
    const radius = 116 + 38 * Math.sin(3 * u + v);
    return [radius * Math.cos(u) + 44 * Math.cos(v), radius * Math.sin(u), 72 * Math.sin(2 * u + v)];
  }
  if (stage === 'verify') {
    const radius = 125 + 43 * Math.cos(v);
    return [radius * Math.cos(u), radius * Math.sin(u), 43 * Math.sin(v)];
  }
  if (stage === 'ship') {
    return [150 * Math.sin(u) + tube * Math.cos(v), 76 * Math.sin(2 * u) + tube * Math.sin(v), 58 * Math.cos(u)];
  }
  const radius = 103 + 36 * Math.cos(3 * u) + tube * Math.cos(v);
  return [radius * Math.cos(2 * u), radius * Math.sin(2 * u), 62 * Math.sin(3 * u) + tube * Math.sin(v)];
}

export function createSculpture(canvas, root, reducedMotion) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { setStage() {} };
  const map = canvas.parentElement;
  const curves = 36;
  const samples = 128;
  const surfaces = stages.map(stage => Array.from({ length: curves }, (_, ring) =>
    Array.from({ length: samples + 1 }, (_, step) => sculpturePoint(stage, step / samples * tau, ring / curves * tau))));
  const weights = [1, 0, 0, 0];
  let target = 0;
  let angle = 0;
  let pointer = [0, 0];
  let colours;
  let frame;
  let last = 0;
  let visible = false;

  const canAnimate = () => visible && !document.hidden && !reducedMotion.matches && root.dataset.motion !== 'paused';
  function draw() {
    const width = map.clientWidth;
    const height = map.clientHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    if (!width || !height) return;
    if (canvas.width !== Math.round(width * pixelRatio) || canvas.height !== Math.round(height * pixelRatio)) {
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
    }
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const scale = width / 620;
    const ax = -.55 + pointer[1] * .16;
    const ay = angle + .35 + pointer[0] * .22;
    const sx = Math.sin(ax), cx = Math.cos(ax), sy = Math.sin(ay), cy = Math.cos(ay);
    const ribbons = Array.from({ length: curves }, (_, ring) => {
      let depth = 0;
      const points = Array.from({ length: samples + 1 }, (_, step) => {
        let x = 0, y = 0, z = 0;
        for (let stage = 0; stage < stages.length; stage++) {
          const point = surfaces[stage][ring][step];
          x += point[0] * weights[stage]; y += point[1] * weights[stage]; z += point[2] * weights[stage];
        }
        const rx = x * cy + z * sy;
        const rz = -x * sy + z * cy;
        const ry = y * cx - rz * sx;
        const dz = y * sx + rz * cx;
        const perspective = 650 / (650 - dz);
        depth += dz;
        return [width / 2 + rx * scale * perspective, height / 2 + ry * scale * perspective];
      });
      return { points, depth: depth / (samples + 1), ring };
    }).sort((a, b) => a.depth - b.depth);
    for (const ribbon of ribbons) {
      ctx.beginPath();
      ribbon.points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.strokeStyle = ribbon.ring % 9 === 0 ? colours.highlight : colours.accent;
      ctx.globalAlpha = Math.max(.18, Math.min(.9, .5 + ribbon.depth / 220));
      ctx.lineWidth = (ribbon.ring % 9 === 0 ? 1.3 : .7) * Math.min(width / 500, 1.25);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function tick(now) {
    frame = undefined;
    if (!canAnimate()) return;
    if (now - last >= 32) {
      angle += Math.min(now - last, 50) * .00017;
      last = now;
      weights.forEach((value, index) => { weights[index] += ((index === target ? 1 : 0) - value) * .09; });
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    const style = getComputedStyle(root);
    colours = { accent: style.getPropertyValue('--accent-soft').trim(), highlight: style.getPropertyValue('--highlight').trim() };
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    if (canAnimate()) { last = performance.now(); frame = requestAnimationFrame(tick); }
    else { pointer = [0, 0]; weights.fill(0); weights[target] = 1; }
    draw();
  }

  map.addEventListener('pointermove', event => {
    if (!canAnimate() || event.pointerType === 'touch') return;
    const box = map.getBoundingClientRect();
    pointer = [(event.clientX - box.left) / box.width - .5, (event.clientY - box.top) / box.height - .5];
  });
  map.addEventListener('pointerleave', () => { pointer = [0, 0]; });
  new ResizeObserver(draw).observe(map);
  new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['data-theme', 'data-motion'] });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(map);
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  sync();
  canvas.hidden = false;
  map.querySelector('.sculpture-fallback').setAttribute('hidden', '');
  return {
    setStage(stage) {
      const index = stages.indexOf(stage);
      if (index < 0) return;
      target = index;
      if (!canAnimate()) { weights.fill(0); weights[target] = 1; draw(); }
    },
  };
}
