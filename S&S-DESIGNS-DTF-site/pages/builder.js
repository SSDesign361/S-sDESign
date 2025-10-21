import { useEffect, useRef, useState } from 'react'
import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

function useCanvasInteractions({ canvasRef, items, setItems, dpi, mirror }) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    let draggingId = null;
    let resizing = false;
    let offsetX = 0, offsetY = 0;

    function render() {
      ctx.clearRect(0,0,canvas.width, canvas.height);
      // grid
      ctx.save();
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      for (let x=0; x<canvas.width; x+=dpi) {
        ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,canvas.height); ctx.stroke();
      }
      for (let y=0; y<canvas.height; y+=dpi) {
        ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(canvas.width,y); ctx.stroke();
      }
      ctx.restore();

      // draw items
      items.forEach(it => {
        ctx.save();
        if (mirror) {
          ctx.translate(it.x + it.w/2, it.y);
          ctx.scale(-1, 1);
          ctx.translate(- (it.x + it.w/2), -it.y);
        }
        if (it.image) {
          ctx.drawImage(it.image, it.x, it.y, it.w, it.h);
        } else {
          ctx.fillStyle = 'rgba(16,185,129,0.15)';
          ctx.fillRect(it.x, it.y, it.w, it.h);
        }
        if (it.selected) {
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.strokeRect(it.x, it.y, it.w, it.h);
          ctx.fillStyle = '#10b981';
          ctx.fillRect(it.x + it.w - 10, it.y + it.h - 10, 10, 10);
        }
        ctx.restore();
      });
      raf = requestAnimationFrame(render);
    }
    raf = requestAnimationFrame(render);

    function hitTest(mx, my) {
      for (let i=items.length-1; i>=0; i--) {
        const it = items[i];
        if (mx >= it.x && mx <= it.x + it.w && my >= it.y && my <= it.y + it.h) {
          return it.id;
        }
      }
      return null;
    }

    function onDown(e) {
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) * (canvas.width/rect.width);
      const my = (e.clientY - rect.top) * (canvas.height/rect.height);
      const id = hitTest(mx, my);
      let newItems = items.map(it => ({...it, selected: it.id === id}));
      setItems(newItems);
      if (id) {
        const it = newItems.find(i => i.id === id);
        if (mx >= it.x + it.w - 10 && mx <= it.x + it.w && my >= it.y + it.h - 10 && my <= it.y + it.h) {
          draggingId = id; resizing = true;
          offsetX = mx - (it.x + it.w);
          offsetY = my - (it.y + it.h);
        } else {
          draggingId = id; resizing = false;
          offsetX = mx - it.x; offsetY = my - it.y;
        }
      } else {
        draggingId = null;
      }
    }

    function onMove(e) {
      if (!draggingId) return;
      const rect = canvas.getBoundingClientRect();
      const mx = (e.clientX - rect.left) * (canvas.width/rect.width);
      const my = (e.clientY - rect.top) * (canvas.height/rect.height);
      setItems(prev => prev.map(it => {
        if (it.id !== draggingId) return it;
        if (resizing) {
          const newW = Math.max(20, mx - offsetX - it.x);
          const aspect = it.image ? (it.image.height/it.image.width) : (it.h/it.w);
          const newH = Math.max(20, newW * aspect);
          return {...it, w: newW, h: newH};
        } else {
          return {...it, x: mx - offsetX, y: my - offsetY};
        }
      }));
    }

    function onUp(){ draggingId = null; resizing = false; }

    canvas.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    }
  }, [canvasRef, items, setItems, dpi, mirror]);
}

export default function Builder(){
  const [widthIn, setWidthIn] = useState(22);
  const [heightIn, setHeightIn] = useState(24);
  const [items, setItems] = useState([]);
  const [quote, setQuote] = useState(null);
  const [mirror, setMirror] = useState(true);
  const canvasRef = useRef(null);
  const pxPerIn = 25;

  useCanvasInteractions({ canvasRef, items, setItems, dpi: pxPerIn, mirror });

  useEffect(()=>{
    fetch('/api/price',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({widthIn,heightIn})})
      .then(r=>r.json()).then(setQuote).catch(()=>{});
  },[widthIn,heightIn]);

  function onUpload(e){
    const file = e.target.files?.[0];
    if(!file) return;
    const img = new Image();
    img.onload = () => {
      const wIn = Math.min(6, widthIn/2);
      const w = wIn * pxPerIn;
      const h = w * (img.height/img.width);
      setItems(prev => [...prev, { id: Math.random().toString(36).slice(2), x:10, y:10, w, h, selected:false, image:img, name:file.name } ]);
    };
    img.src = URL.createObjectURL(file);
  }

  function exportPNG(){
    const printDPI = 300;
    const scale = printDPI;
    const w = Math.round(widthIn*scale);
    const h = Math.round(heightIn*scale);
    const off = document.createElement('canvas');
    off.width = w; off.height = h;
    const ctx = off.getContext('2d');
    ctx.clearRect(0,0,w,h);
    items.forEach(it=>{
      ctx.save();
      if(mirror){
        ctx.translate((it.x/pxPerIn)*scale + (it.w/pxPerIn)*scale/2, (it.y/pxPerIn)*scale);
        ctx.scale(-1,1);
        ctx.translate(- ((it.x/pxPerIn)*scale + (it.w/pxPerIn)*scale/2), - (it.y/pxPerIn)*scale);
      }
      if(it.image){
        const dw = (it.w/pxPerIn)*scale;
        const dh = (it.h/pxPerIn)*scale;
        ctx.drawImage(it.image, (it.x/pxPerIn)*scale, (it.y/pxPerIn)*scale, dw, dh);
      }
      ctx.restore();
    });
    const url = off.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `gangsheet_${widthIn}x${heightIn}_in_${mirror?'mirrored':'normal'}.png`;
    a.click();
  }

  useEffect(()=>{
    const c = canvasRef.current;
    if(!c) return;
    c.width = Math.round(widthIn*pxPerIn);
    c.height = Math.round(heightIn*pxPerIn);
  },[widthIn,heightIn]);

  return (<>
    <Head><title>Gang Sheet Builder — S&S DESIGNS</title></Head>
    <Header/>
    <main className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-bold">Gang Sheet Builder</h1>
      <p className="text-gray-600 mt-1">Upload designs, arrange them on the canvas, then export a print-ready PNG at 300 DPI.</p>
      <div className="mt-6 grid lg:grid-cols-[1fr,360px] gap-6 items-start">
        <div className="border rounded-lg p-3 bg-white">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <label>Width (in)
              <input type="number" min="4" step="1" value={widthIn} onChange={e=>setWidthIn(+e.target.value)} className="ml-2 w-24 border rounded px-2 py-1"/>
            </label>
            <label>Height (in)
              <input type="number" min="4" step="1" value={heightIn} onChange={e=>setHeightIn(+e.target.value)} className="ml-2 w-24 border rounded px-2 py-1"/>
            </label>
            <label className="ml-4 inline-flex items-center gap-2">
              <input type="checkbox" checked={mirror} onChange={e=>setMirror(e.target.checked)} />
              Mirror for transfer
            </label>
            <label className="ml-4 inline-flex items-center gap-2">
              <input type="file" accept="image/*" onChange={onUpload} />
            </label>
            <button onClick={exportPNG} className="ml-auto px-4 py-2 bg-black text-white rounded">Export 300 DPI PNG</button>
          </div>
          <div className="mt-3 border rounded-lg overflow-auto bg-gray-50">
            <canvas ref={canvasRef} className="block mx-auto" />
          </div>
        </div>

        <aside className="space-y-4">
          <div className="border rounded-lg p-4">
            <h2 className="font-semibold">Live Quote</h2>
            <p className="text-sm text-gray-600">Based on canvas size</p>
            {quote ? (
              <dl className="mt-3 text-sm">
                <div className="flex justify-between"><dt>Area</dt><dd>{quote.sqft} sq ft</dd></div>
                <div className="flex justify-between"><dt>Rate</dt><dd>${quote.rate.toFixed(2)}/sq ft</dd></div>
                <div className="flex justify-between"><dt>Subtotal</dt><dd>${quote.subtotal.toFixed(2)}</dd></div>
                <div className="flex justify-between font-semibold border-t pt-2"><dt>Total</dt><dd>${quote.total.toFixed(2)}</dd></div>
              </dl>
            ) : <p className="mt-2 text-sm">Calculating…</p>}
            <button className="mt-4 w-full border rounded py-2">Proceed to Checkout (stub)</button>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold">Layers</h3>
            <ul className="text-sm divide-y">
              {items.map(it => (
                <li key={it.id} className={"py-2 flex items-center justify-between " + (it.selected ? "text-emerald-700 font-medium": "")}>
                  <span className="truncate">{it.name || 'Item'}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={()=>setItems(prev => prev.map(p => p.id===it.id?{...p, selected:!p.selected}:p))} className="text-xs underline">Select</button>
                    <button onClick={()=>setItems(prev => prev.filter(p => p.id!==it.id))} className="text-xs text-red-600 underline">Remove</button>
                  </div>
                </li>
              ))}
              {items.length===0 && <li className="py-2 text-gray-500">No items yet</li>}
            </ul>
          </div>

          <div className="border rounded-lg p-4 text-sm text-gray-700">
            <h3 className="font-semibold">Tips</h3>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Use high-resolution PNG (300 DPI) with transparent background.</li>
              <li>Drag corners to resize.</li>
              <li>Mirror export is on by default for transfers.</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
    <Footer/>
  </>)
}
