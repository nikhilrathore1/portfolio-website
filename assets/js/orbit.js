// A 360-degree turntable. Load the Blender renders only when the visitor interacts.
(() => {
    const model = document.querySelector('#computer');
    const button = document.querySelector('.rotate');
    const caption = button.querySelector('span');
    const image = model.querySelector('img');
    const canvas = model.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx || !window.createImageBitmap || !window.PointerEvent) return;

    const n = 72;
    const cache = new Map();
    let frames, loading, pointer, originX, originFrame, startY;
    let frame = 0;
    let drawId = 0;
    let dragged = false;
    // orbit.bin starts with 72 little-endian byte lengths, followed by WebP frames.
    async function loadFrames() {
        const response = await fetch('assets/3d/orbit.bin');
        if (!response.ok) throw new Error('Turntable unavailable');
        const buffer = await response.arrayBuffer();
        const header = new DataView(buffer);
        let offset = n * 4;
        const views = Array.from({ length: n }, (_, i) => {
            const size = header.getUint32(i * 4, true);
            const blob = new Blob([new Uint8Array(buffer, offset, size)], { type: 'image/webp' });
            offset += size;
            return blob;
        });
        if (offset !== buffer.byteLength) throw new Error('Invalid turntable');
        return views;
    }
    async function draw(next) {
        frame = ((next % n) + n) % n;
        const id = ++drawId;
        const target = frame;
        model.setAttribute('aria-valuenow', String(target * 5));
        if (!target) {
            canvas.hidden = true;
            image.style.visibility = 'visible';
            caption.textContent = 'Drag to rotate';
            return;
        }
        try {
            if (!frames) {
                caption.textContent = 'Loading 3D views…';
                loading ||= loadFrames();
                frames = await loading;
            }
            if (id !== drawId) return;
            let bitmap = cache.get(target);
            if (!bitmap) {
                bitmap = await createImageBitmap(frames[target]);
                if (id !== drawId) { bitmap.close(); return; }
                if (cache.size >= 8) {
                    const oldest = cache.keys().next().value;
                    cache.get(oldest).close();
                    cache.delete(oldest);
                }
                cache.set(target, bitmap);
            }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(bitmap, 0, 0);
            canvas.hidden = false;
            image.style.visibility = 'hidden';
            caption.textContent = 'Reset view';
        } catch {
            if (id !== drawId) return;
            loading = null;
            frames = null;
            draw(0);
            caption.textContent = 'Retry rotation';
        }
    }
    model.setAttribute('role', 'slider');
    model.tabIndex = 0;
    model.setAttribute('aria-label', 'Rotate the retro computer in five-degree steps');
    model.setAttribute('aria-valuemin', '0');
    model.setAttribute('aria-valuemax', '355');
    model.setAttribute('aria-valuenow', '0');
    button.hidden = false;
    button.title = 'Rotate the computer or reset its view';
    button.addEventListener('click', () => draw(frame ? 0 : 6));
    model.addEventListener('keydown', e => {
        const keys = { ArrowRight: frame + 1, ArrowLeft: frame - 1, ArrowUp: frame + 1,
            ArrowDown: frame - 1, Home: 0, End: n - 1, Escape: 0 };
        if (!Object.hasOwn(keys, e.key)) return;
        e.preventDefault();
        draw(keys[e.key]);
    });
    model.addEventListener('pointerdown', e => {
        if (!e.isPrimary || e.button !== 0) return;
        pointer = e.pointerId;
        originX = e.clientX;
        startY = e.clientY;
        originFrame = frame;
        dragged = false;
        model.setPointerCapture(pointer);
        model.classList.add('dragging');
    });
    model.addEventListener('pointermove', e => {
        if (e.pointerId !== pointer) return;
        const delta = e.clientX - originX;
        if (Math.abs(delta) > 5 || Math.abs(e.clientY - startY) > 5) dragged = true;
        const next = originFrame + Math.round(delta / model.clientWidth * n);
        if (dragged && (next - frame) % n !== 0) draw(next);
    });
    model.addEventListener('pointerup', e => {
        if (pointer === e.pointerId && !dragged) draw(frame + 5);
    });
    model.addEventListener('lostpointercapture', e => {
        if (pointer === e.pointerId) {
            pointer = null;
            model.classList.remove('dragging');
        }
    });
})();
