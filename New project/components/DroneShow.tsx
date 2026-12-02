"use client";

import { ChangeEvent, useEffect, useRef, useState } from "react";

const DRONE_COUNT = 4500;
const SPHERE_SECONDS = 4.5;
const TRANSFORM_SECONDS = 6.5;

type Drone = { x: number; y: number; z: number; phase: number };

function makeDrones(): Drone[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: DRONE_COUNT }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / DRONE_COUNT;
    const radius = Math.sqrt(1 - y * y);
    const angle = goldenAngle * i;
    return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius, phase: i * 0.37 };
  });
}

const DRONES = makeDrones();

export default function DroneShow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>("/drone-photo.jpg");
  const [fileName, setFileName] = useState("drone-photo.jpg");
  const [replayKey, setReplayKey] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!photoUrl) return;
    return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let animationFrame = 0;
    let startedAt: number | null = null;
    let image: HTMLImageElement | null = null;
    let photoPixels: ImageData | null = null;
    let gridRows = 1;
    let gridWidth = 1;

    if (photoUrl) {
      image = new Image();
      image.onload = () => {
        startedAt = performance.now();
        const box = canvas.getBoundingClientRect();
        const ratio = image!.naturalWidth / image!.naturalHeight;
        const imageWidth = Math.min(box.width * 0.84, box.height * 0.67 * ratio);
        const imageHeight = imageWidth / ratio;
        gridRows = Math.max(1, Math.round(Math.sqrt(DRONE_COUNT / ratio)));
        gridWidth = Math.ceil(DRONE_COUNT / gridRows);
        const sampleCanvas = document.createElement("canvas");
        sampleCanvas.width = Math.max(gridWidth, Math.floor(imageWidth / 4));
        sampleCanvas.height = Math.max(gridRows, Math.floor(imageHeight / 4));
        const sampleContext = sampleCanvas.getContext("2d", { willReadFrequently: true });
        if (sampleContext) {
          sampleContext.drawImage(image!, 0, 0, sampleCanvas.width, sampleCanvas.height);
          photoPixels = sampleContext.getImageData(0, 0, sampleCanvas.width, sampleCanvas.height);
        }
      };
      image.onerror = () => {
        if (photoUrl.startsWith("/")) {
          setPhotoUrl(null);
          setFileName("");
        } else {
          setError("That image could not be opened. Try a JPG, PNG, or WebP photo.");
        }
      };
      image.src = photoUrl;
    }

    const draw = (now: number) => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(bounds.width * dpr));
      const height = Math.max(1, Math.round(bounds.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = "#050914";
      context.fillRect(0, 0, bounds.width, bounds.height);

      for (let i = 0; i < 36; i++) {
        const sx = ((i * 197 + 37) % 997) / 997 * bounds.width;
        const sy = ((i * 113 + 19) % 991) / 991 * bounds.height;
        context.fillStyle = "rgba(135, 164, 215, .32)";
        context.fillRect(sx, sy, 2, 2);
      }

      const elapsed = startedAt === null ? 0 : (now - startedAt) / 1000;
      const progress = image && photoPixels
        ? Math.max(0, Math.min(1, (elapsed - SPHERE_SECONDS) / TRANSFORM_SECONDS))
        : 0;
      const eased = progress * progress * (3 - 2 * progress);
      const angle = elapsed * 0.48;
      const imageRatio = image ? image.naturalWidth / image.naturalHeight : 1.5;
      const imageWidth = Math.min(bounds.width * 0.84, bounds.height * 0.67 * imageRatio);
      const imageHeight = imageWidth / imageRatio;
      const imageLeft = (bounds.width - imageWidth) / 2;
      const imageTop = (bounds.height - imageHeight) / 2 + 8;

      if (progress >= 1 && image && photoPixels) {
        const mosaic = document.createElement("canvas");
        mosaic.width = photoPixels.width;
        mosaic.height = photoPixels.height;
        mosaic.getContext("2d")?.putImageData(photoPixels, 0, 0);
        context.imageSmoothingEnabled = false;
        context.drawImage(mosaic, imageLeft, imageTop, imageWidth, imageHeight);
        context.imageSmoothingEnabled = true;
      }

      const cx = bounds.width / 2;
      const cy = bounds.height / 2;
      const sphereRadius = Math.min(bounds.width * 0.25, bounds.height * 0.34);
      for (let i = 0; i < DRONES.length; i++) {
        const drone = DRONES[i];
        const rx = drone.x * Math.cos(angle) - drone.z * Math.sin(angle);
        const rz = drone.x * Math.sin(angle) + drone.z * Math.cos(angle);
        const perspective = 1 / (1 + rz * 0.35);
        const sphereX = cx + rx * sphereRadius * perspective;
        const sphereY = cy + drone.y * sphereRadius * perspective;

        let x = sphereX;
        let y = sphereY;
        let color = "#b9d8ff";
        if (photoPixels && image && progress > 0) {
          const row = Math.min(gridRows - 1, Math.floor((i * gridRows) / DRONE_COUNT));
          const rowStart = Math.floor((row * DRONE_COUNT) / gridRows);
          const rowEnd = Math.floor(((row + 1) * DRONE_COUNT) / gridRows);
          const rowCount = rowEnd - rowStart;
          const col = i - rowStart;
          const tx = imageLeft + ((col + 0.5) * imageWidth) / rowCount;
          const ty = imageTop + ((row + 0.5) * imageHeight) / gridRows;
          const sampleX = Math.min(photoPixels.width - 1, Math.floor(((col + 0.5) / rowCount) * photoPixels.width));
          const sampleY = Math.min(photoPixels.height - 1, Math.floor(((row + 0.5) / gridRows) * photoPixels.height));
          const pixel = (sampleY * photoPixels.width + sampleX) * 4;
          color = `rgb(${photoPixels.data[pixel]}, ${photoPixels.data[pixel + 1]}, ${photoPixels.data[pixel + 2]})`;
          const drift = (1 - eased) * 6;
          x = sphereX + (tx - sphereX) * eased + Math.sin(drone.phase + elapsed * 3) * drift;
          y = sphereY + (ty - sphereY) * eased + Math.cos(drone.phase * 1.7 + elapsed * 2.7) * drift;
        }

        if (progress >= 0.98 && photoPixels) {
          const pixelSize = Math.max(2, Math.min(imageWidth / gridWidth, imageHeight / gridRows) * 0.88);
          context.fillStyle = color;
          context.fillRect(x - pixelSize / 2, y - pixelSize / 2, pixelSize, pixelSize);
        } else {
          const size = Math.max(1, 1.25 * perspective);
          context.fillStyle = "rgba(97, 157, 255, .18)";
          context.beginPath();
          context.arc(x, y, size * 2.6, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = progress > 0 ? color : "#b9d8ff";
          context.beginPath();
          context.arc(x, y, size, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = "rgba(255,255,255,.86)";
          context.fillRect(x - 0.5, y - 0.5, 1, 1);
        }
      }

      animationFrame = window.requestAnimationFrame(draw);
    };

    animationFrame = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(animationFrame);
      if (image) image.onload = null;
    };
  }, [photoUrl, replayKey]);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file to start the show.");
      return;
    }
    setError("");
    setFileName(file.name);
    setPhotoUrl(URL.createObjectURL(file));
  };

  return (
    <main className="drone-page">
      <canvas ref={canvasRef} className="drone-canvas" aria-label="Animated drone lights forming your photo" />
      <div className="drone-shade" />
      <header className="drone-header">
        <a className="drone-brand" href="/">✳ <span>LIGHT / FORM</span></a>
        <span className="drone-count">4,500 DRONE LIGHTS</span>
      </header>
      <section className="drone-content">
        <p className="drone-eyebrow">A PHOTO, WRITTEN IN LIGHT</p>
        <h1>Give your image<br /><span>a little lift.</span></h1>
        <p className="drone-description">
          Watch a constellation gather, then sweep into a luminous pixel portrait made from your photo.
        </p>
        <label className="upload-button">
          <input type="file" accept="image/*" onChange={handleFile} />
          <span>{photoUrl ? "Choose a different photo" : "Choose a photo"}</span>
          <span aria-hidden="true">↗</span>
        </label>
        <p className="upload-hint">Your photo stays in this browser and is never uploaded.</p>
        {fileName && <p className="photo-name">Now showing: {fileName}</p>}
        {error && <p className="upload-error" role="alert">{error}</p>}
        {photoUrl && <button className="replay-button" onClick={() => setReplayKey((key) => key + 1)}>↻ &nbsp; Replay the show</button>}
      </section>
      <footer className="drone-footer">
        <span>{photoUrl ? "Your photo is held in lights until you replay or change it." : "Choose any photo to begin the show."}</span>
        <span>MADE OF 4,500 POINTS OF LIGHT</span>
      </footer>
    </main>
  );
}
