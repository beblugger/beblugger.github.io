// Self-contained 2D Simplex Noise (zero external CDN dependency)
function createNoise2D() {
  const F2 = 0.5 * (Math.sqrt(3) - 1);
  const G2 = (3 - Math.sqrt(3)) / 6;
  const grad3 = [
    [1, 1], [-1, 1], [1, -1], [-1, -1],
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ];
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = p[i];
    p[i] = p[j];
    p[j] = tmp;
  }
  const perm = new Uint8Array(512);
  const permMod8 = new Uint8Array(512);
  for (let i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
    permMod8[i] = perm[i] & 7;
  }

  return function noise2D(xin, yin) {
    let n0 = 0, n1 = 0, n2 = 0;
    const s = (xin + yin) * F2;
    const i = Math.floor(xin + s);
    const j = Math.floor(yin + s);
    const t = (i + j) * G2;
    const X0 = i - t;
    const Y0 = j - t;
    const x0 = xin - X0;
    const y0 = yin - Y0;

    const i1 = x0 > y0 ? 1 : 0;
    const j1 = x0 > y0 ? 0 : 1;

    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;

    const ii = i & 255;
    const jj = j & 255;

    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 >= 0) {
      const gi0 = permMod8[ii + perm[jj]];
      t0 *= t0;
      n0 = t0 * t0 * (grad3[gi0][0] * x0 + grad3[gi0][1] * y0);
    }

    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 >= 0) {
      const gi1 = permMod8[ii + i1 + perm[jj + j1]];
      t1 *= t1;
      n1 = t1 * t1 * (grad3[gi1][0] * x1 + grad3[gi1][1] * y1);
    }

    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 >= 0) {
      const gi2 = permMod8[ii + 1 + perm[jj + 1]];
      t2 *= t2;
      n2 = t2 * t2 * (grad3[gi2][0] * x2 + grad3[gi2][1] * y2);
    }

    return 70 * (n0 + n1 + n2);
  };
}

if (!window.__websiteLogoInitialized) {
  window.__websiteLogoInitialized = true;

  const noiseGenerators = Array.from({ length: 6 }, () => createNoise2D());
  const canvases = Array.from(
    document.querySelectorAll("canvas[data-website-logo], #websiteLogoCanvas")
  );

  if (canvases.length > 0) {
    let time = 0;
    let points = loadPointsFromSessionStorage();

    function getDefaultPoints() {
      return [
        { vec: [0.790569, -0.456435, -0.322749, -0.25], color: "" },
        { vec: [-0.790569, -0.456435, -0.322749, -0.25], color: "" },
        { vec: [0, 0.912871, -0.322749, -0.25], color: "" },
        { vec: [0, 0, 0.968246, -0.25], color: "" },
        { vec: [0, 0, 0, 1], color: "" }
      ];
    }

    function loadPointsFromSessionStorage() {
      const storedPoints = sessionStorage.getItem("websiteLogoPoints");
      const errorThreshold = 1e-3;
      if (!storedPoints) return getDefaultPoints();

      try {
        const parsed = JSON.parse(storedPoints);
        if (!Array.isArray(parsed) || parsed.length < 5) {
          throw new Error("Invalid points array length");
        }
        parsed.forEach((point) => {
          if (!point.vec || point.vec.length < 4) {
            throw new Error("Invalid vector data");
          }
          point.vec = point.vec.slice(0, 4).map(Number);
          const vecNorm = Math.sqrt(point.vec.reduce((acc, v) => acc + v * v, 0));
          if (!Number.isFinite(vecNorm) || Math.abs(1 - vecNorm) > errorThreshold) {
            throw new Error("Vector normalization error");
          }
        });
        return parsed;
      } catch {
        return getDefaultPoints();
      }
    }

    function transformVecToHSV(transformedVec) {
      const h = (Math.atan2(transformedVec[2], transformedVec[3]) / Math.PI / 2) * 360;
      const s = 0.75;
      const v = Math.sqrt(transformedVec[2] ** 2 + transformedVec[3] ** 2) * 0.5 + 0.4;
      return { h, s, v };
    }

    function generateTransformMatrix(t) {
      const transformMatrix = [];
      const maxDelta = 0.01;
      for (let i = 0; i < 4; i++) {
        transformMatrix[i] = new Array(4).fill(0);
        for (let j = 0; j < 4; j++) {
          if (i < j) {
            transformMatrix[i][j] =
              noiseGenerators[-0.5 * i ** 2 + 2.5 * i + j - 1](1, t) * maxDelta;
          } else if (i > j) {
            transformMatrix[i][j] = -transformMatrix[j][i];
          }
        }
      }
      for (let i = 0; i < 4; i++) {
        let sumSq = 0;
        for (let j = 0; j < 4; j++) {
          if (i !== j) sumSq += transformMatrix[i][j] ** 2;
        }
        transformMatrix[i][i] = Math.sqrt(Math.max(0, 1 - sumSq));
      }
      return transformMatrix;
    }

    function multiplyMatrixVector(matrix, vector) {
      const result = new Array(4).fill(0);
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          result[i] += matrix[i][j] * vector[j];
        }
      }
      return result;
    }

    function project(v, u) {
      const dotUU = u.reduce((acc, u_i) => acc + u_i * u_i, 0);
      if (dotUU < 1e-12) return new Array(v.length).fill(0);
      const dotUV = v.reduce((acc, v_i, i) => acc + v_i * u[i], 0);
      return u.map((u_i) => (dotUV / dotUU) * u_i);
    }

    function gramSchmidt(A) {
      const rows = A.length;
      const cols = A[0].length;
      const B = Array.from({ length: rows }, () => new Array(cols).fill(0));
      for (let j = 0; j < cols; j++) {
        let v = A.map((row) => row[j]);
        for (let k = 0; k < j; k++) {
          const u = B.map((row) => row[k]);
          const proj = project(v, u);
          v = v.map((v_i, idx) => v_i - proj[idx]);
        }
        const norm = Math.sqrt(v.reduce((acc, v_i) => acc + v_i * v_i, 0));
        if (norm < 1e-12) return A;
        v = v.map((v_i) => v_i / norm);
        for (let i = 0; i < rows; i++) {
          B[i][j] = v[i];
        }
      }
      return B;
    }

    function updatePoints() {
      time += 0.005;
      const maintainedTransformMatrix = gramSchmidt(generateTransformMatrix(time));
      points.forEach((point) => {
        const transformedVec = multiplyMatrixVector(maintainedTransformMatrix, point.vec);
        if (transformedVec.every(Number.isFinite)) {
          point.vec = transformedVec;
        } else {
          points = getDefaultPoints();
        }
        const { h, s, v } = transformVecToHSV(point.vec);
        point.color = `hsl(${h}, ${s * 100}%, ${v * 100}%)`;
      });
      points.sort((a, b) => {
        const valueA = a.vec[2] ** 2 + a.vec[3] ** 2;
        const valueB = b.vec[2] ** 2 + b.vec[3] ** 2;
        return valueA - valueB;
      });
      sessionStorage.setItem("websiteLogoPoints", JSON.stringify(points));
    }

    function renderCanvas(canvas) {
      const ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;
      const pointRadius = Number(canvas.getAttribute("pointRadius") || 3);
      const lineWidth = Number(canvas.getAttribute("lineWidth") || 1);
      const plotScaling = Math.min(canvas.width, canvas.height) * 0.4;
      const interpolationPointsNum = 5;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const projected = points.map((point) => ({
        x: point.vec[0] * plotScaling + canvas.width / 2,
        y: point.vec[1] * plotScaling + canvas.height / 2,
        vec: point.vec,
        color: point.color
      }));

      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const gradient = ctx.createLinearGradient(
            projected[i].x,
            projected[i].y,
            projected[j].x,
            projected[j].y
          );
          for (let k = 0; k < interpolationPointsNum; k++) {
            const t = k / (interpolationPointsNum - 1);
            const vec = projected[i].vec.map((v, idx) => v * (1 - t) + projected[j].vec[idx] * t);
            const { h, s, v } = transformVecToHSV(vec);
            gradient.addColorStop(t, `hsl(${h}, ${s * 100}%, ${v * 100}%)`);
          }
          ctx.strokeStyle = gradient;
          ctx.lineWidth = lineWidth;
          ctx.beginPath();
          ctx.moveTo(projected[i].x, projected[i].y);
          ctx.lineTo(projected[j].x, projected[j].y);
          ctx.stroke();
        }
      }

      projected.forEach((point) => {
        ctx.fillStyle = point.color;
        ctx.beginPath();
        ctx.arc(point.x, point.y, pointRadius, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function drawFrame() {
      updatePoints();
      canvases.forEach(renderCanvas);
      requestAnimationFrame(drawFrame);
    }

    drawFrame();
  }
}
