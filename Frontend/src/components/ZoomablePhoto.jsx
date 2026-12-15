import React, { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";

const fitted = { scale: 1, x: 0, y: 0 };
const maxScale = 4;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function gesturePosition(points) {
  const [a, b = a] = points.values();
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(b.x - a.x, b.y - a.y) };
}

export default function ZoomablePhoto({ src, alt, loading = "lazy", viewer = false }) {
  const frame = useRef(null);
  const image = useRef(null);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const dragged = useRef(false);
  const current = useRef(fitted);
  const [view, setView] = useState(fitted);

  const changeView = useCallback((start, scale, from, to = from) => {
    const photo = image.current;
    if (!photo?.naturalWidth) return;
    const { left, top, width, height } = frame.current.getBoundingClientRect();
    const cx = left + width / 2;
    const cy = top + height / 2;
    const fit = Math.min(width / photo.naturalWidth, height / photo.naturalHeight);
    scale = clamp(scale, 1, maxScale);
    const ratio = scale / start.scale;
    const maxX = Math.max(0, (fit * photo.naturalWidth * scale - width) / 2);
    const maxY = Math.max(0, (fit * photo.naturalHeight * scale - height) / 2);
    const next = {
      scale,
      x: clamp((to?.x ?? cx) - cx + (cx + start.x - (from?.x ?? cx)) * ratio, -maxX, maxX),
      y: clamp((to?.y ?? cy) - cy + (cy + start.y - (from?.y ?? cy)) * ratio, -maxY, maxY),
    };
    current.current = next;
    setView(next);
  }, []);

  useEffect(() => {
    const surface = frame.current;
    const dialog = viewer ? surface.closest('[role="dialog"]') : null;
    const wheelTarget = dialog || surface;
    const keyTarget = dialog || surface.closest("a");
    function wheel(event) {
      if (!event.ctrlKey && !event.metaKey && !(viewer && surface.contains(event.target))) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? surface.clientHeight : 1;
      const factor = Math.exp(-clamp(event.deltaY * unit, -300, 300) * 0.005);
      changeView(current.current, current.current.scale * factor, { x: event.clientX, y: event.clientY });
    }
    function keyDown(event) {
      const scale = current.current.scale;
      let next;
      if (event.key === "+" || event.key === "=") next = scale * 1.5;
      else if (event.key === "-") next = scale / 1.5;
      else if (event.key === "0") next = 1;
      else return;
      event.preventDefault();
      changeView(current.current, next);
    }
    function resize() {
      if (current.current.scale !== 1) changeView(current.current, 1);
    }
    wheelTarget.addEventListener("wheel", wheel, { passive: false });
    keyTarget?.addEventListener("keydown", keyDown);
    window.addEventListener("resize", resize);
    return () => {
      wheelTarget.removeEventListener("wheel", wheel);
      keyTarget?.removeEventListener("keydown", keyDown);
      window.removeEventListener("resize", resize);
    };
  }, [viewer, changeView]);

  function startGesture(event) {
    if (event.button !== 0 || pointers.current.size >= 2) return;
    if (!pointers.current.size) dragged.current = false;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = { start: current.current, origin: gesturePosition(pointers.current) };
    if (pointers.current.size === 2) dragged.current = true;
  }

  function moveGesture(event) {
    if (!pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const { start, origin } = gesture.current;
    const position = gesturePosition(pointers.current);
    if (!dragged.current && Math.hypot(position.x - origin.x, position.y - origin.y) < 4) return;
    dragged.current = true;
    if (!origin.distance && start.scale === 1) return;
    const scale = origin.distance ? start.scale * position.distance / origin.distance : start.scale;
    changeView(start, scale, origin, position);
  }

  function endGesture(event) {
    if (!pointers.current.delete(event.pointerId)) return;
    gesture.current = pointers.current.size
      ? { start: current.current, origin: gesturePosition(pointers.current) }
      : null;
  }

  function click(event) {
    if (dragged.current && event.detail !== 0) {
      event.preventDefault();
      event.stopPropagation();
    } else if (viewer) {
      changeView(current.current, current.current.scale > 1 ? 1 : 2,
        event.detail ? { x: event.clientX, y: event.clientY } : undefined);
    }
  }

  const Surface = viewer ? "button" : "span";
  return (
    <>
      <Surface ref={frame} className={`photo-zoom-surface${view.scale > 1 ? " is-zoomed" : ""}`}
        {...(viewer && { type: "button", "aria-label": view.scale > 1 ? "Fit photo" : "Enlarge photo" })}
        onPointerDown={startGesture} onPointerMove={moveGesture} onPointerUp={endGesture}
        onPointerCancel={endGesture} onLostPointerCapture={endGesture} onClick={click}>
        <img ref={image} src={src} alt={alt} loading={loading} decoding="async" draggable={false}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }} />
      </Surface>
      {viewer && (
        <div className="photo-zoom-controls" role="group" aria-label="Photo zoom">
          <button type="button" aria-label="Zoom out" disabled={view.scale <= 1} onClick={() => changeView(current.current, view.scale / 1.5)}><Minus size={18} /></button>
          <output aria-label="Photo magnification">{Math.round(view.scale * 100)}%</output>
          <button type="button" aria-label="Zoom in" disabled={view.scale >= maxScale} onClick={() => changeView(current.current, view.scale * 1.5)}><Plus size={18} /></button>
          <button type="button" aria-label="Reset photo zoom" disabled={view.scale <= 1} onClick={() => changeView(current.current, 1)}><RotateCcw size={17} /></button>
        </div>
      )}
    </>
  );
}
