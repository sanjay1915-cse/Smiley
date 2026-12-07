const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const shape = document.getElementById("shape");
const color = document.getElementById("color");
const size = document.getElementById("size");
const clear = document.getElementById("clear");
const eraser = document.getElementById("eraser");

let drawing = false;
let startX, startY;
let snapshot;

function getPosition(e) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (e.clientX - rect.left) * canvas.width / rect.width,
        y: (e.clientY - rect.top) * canvas.height / rect.height
    };
}

canvas.addEventListener("mousedown", (e) => {
    drawing = true;

    const pos = getPosition(e);
    startX = pos.x;
    startY = pos.y;

    ctx.beginPath();
    ctx.moveTo(startX, startY);

    snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
});

canvas.addEventListener("mousemove", (e) => {
    if (!drawing) return;

    const pos = getPosition(e);

    ctx.putImageData(snapshot, 0, 0);

    ctx.lineWidth = size.value;
    ctx.lineCap = "round";
    ctx.strokeStyle = color.value;

    if (shape.value === "freehand") {
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
        snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    }

    else if (shape.value === "line") {
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
    }

    else if (shape.value === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            pos.x - startX,
            pos.y - startY
        );
    }

    else if (shape.value === "circle") {
        let radius = Math.sqrt(
            Math.pow(pos.x - startX, 2) +
            Math.pow(pos.y - startY, 2)
        );

        ctx.beginPath();
        ctx.arc(startX, startY, radius, 0, Math.PI * 2);
        ctx.stroke();
    }
});

canvas.addEventListener("mouseup", () => {
    drawing = false;
});

canvas.addEventListener("mouseleave", () => {
    drawing = false;
});

clear.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

eraser.addEventListener("click", () => {
    shape.value = "freehand";
    color.value = "#ffffff";
});