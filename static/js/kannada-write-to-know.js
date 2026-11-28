(() => {
    const canvas = document.getElementById("kannadaWritingCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const pen = document.getElementById("knPenBtn");
    const eraser = document.getElementById("knEraseBtn");
    const undo = document.getElementById("knUndoBtn");
    const clear = document.getElementById("knClearBtn");

    let drawing = false;
    let eraseMode = false;
    let lastX = 0;
    let lastY = 0;
    let history = [];

    function resizeCanvas() {
        const oldCanvas = document.createElement("canvas");
        oldCanvas.width = canvas.width;
        oldCanvas.height = canvas.height;

        if (oldCanvas.width && oldCanvas.height) {
            oldCanvas.getContext("2d").drawImage(canvas, 0, 0);
        }

        const rect = canvas.getBoundingClientRect();
        const ratio = window.devicePixelRatio || 1;

        canvas.width = Math.max(1, Math.round(rect.width * ratio));
        canvas.height = Math.max(1, Math.round(rect.height * ratio));

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        if (oldCanvas.width && oldCanvas.height) {
            ctx.drawImage(
                oldCanvas,
                0, 0, oldCanvas.width, oldCanvas.height,
                0, 0, rect.width, rect.height
            );
        }

        history = [];
    }

    function saveState() {
        history.push(ctx.getImageData(
            0, 0, canvas.width, canvas.height
        ));

        if (history.length > 40) {
            history.shift();
        }
    }

    function getPoint(event) {
        const rect = canvas.getBoundingClientRect();

        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };
    }

    canvas.addEventListener("pointerdown", event => {
        event.preventDefault();

        drawing = true;
        canvas.setPointerCapture(event.pointerId);
        saveState();

        const point = getPoint(event);
        lastX = point.x;
        lastY = point.y;

        ctx.beginPath();
        ctx.arc(lastX, lastY, eraseMode ? 13 : 1.7, 0, Math.PI * 2);

        ctx.globalCompositeOperation = eraseMode
            ? "destination-out"
            : "source-over";

        ctx.fillStyle = "#ffffff";
        ctx.fill();

        ctx.globalCompositeOperation = "source-over";
    });

    canvas.addEventListener("pointermove", event => {
        if (!drawing) return;

        event.preventDefault();

        const point = getPoint(event);

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(point.x, point.y);

        ctx.lineWidth = eraseMode ? 28 : 3;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        ctx.globalCompositeOperation = eraseMode
            ? "destination-out"
            : "source-over";

        ctx.strokeStyle = "#ffffff";
        ctx.stroke();

        ctx.globalCompositeOperation = "source-over";

        lastX = point.x;
        lastY = point.y;
    });

    function stopDrawing() {
        drawing = false;
        ctx.closePath();
    }

    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);
    canvas.addEventListener("lostpointercapture", stopDrawing);

    undo.addEventListener("click", () => {
        if (history.length) {
            ctx.putImageData(history.pop(), 0, 0);
        }
    });

    clear.addEventListener("click", () => {
        saveState();
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    });

    pen.addEventListener("click", () => {
        eraseMode = false;
        pen.classList.add("active");
        eraser.classList.remove("active");
    });

    eraser.addEventListener("click", () => {
        eraseMode = true;
        eraser.classList.add("active");
        pen.classList.remove("active");
    });

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
})();
