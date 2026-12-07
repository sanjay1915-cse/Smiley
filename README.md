# Ex07 Smiley Drawing using HTML5 Canvas
## Date:07-12-2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM
### index.html
```<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>Drawing Application</h1>

        <div class="toolbar">

            <label>Shape:</label>
            <select id="shape">
                <option value="freehand">Freehand</option>
                <option value="line">Line</option>
                <option value="rectangle">Rectangle</option>
                <option value="circle">Circle</option>
            </select>

            <label>Color:</label>
            <input type="color" id="color" value="#000000">

            <label>Brush Size:</label>
            <input type="range" id="size" min="1" max="30" value="5">

            <button id="eraser">Eraser</button>
            <button id="clear">Clear Canvas</button>

        </div>

        <canvas id="canvas" width="900" height="500"></canvas>

        <p>Choose a shape and start drawing!</p>
    </div>

    <script src="script.js"></script>
</body>
</html>
```
### style.css
```
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: #151515;
    font-family: Arial, sans-serif;
    color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

.container {
    width: 95%;
    max-width: 1000px;
    text-align: center;
}

h1 {
    margin-bottom: 25px;
    color: #ffffff;
}

.toolbar {
    background: #252525;
    padding: 15px;
    border-radius: 10px 10px 0 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    flex-wrap: wrap;
}

.toolbar label {
    font-size: 14px;
}

select, button {
    padding: 9px 12px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

input[type="color"] {
    width: 40px;
    height: 35px;
    cursor: pointer;
}

input[type="range"] {
    cursor: pointer;
}

button {
    background: #555;
    color: white;
    transition: 0.3s;
}

button:hover {
    background: #777;
}

#clear {
    background: #e63946;
}

#clear:hover {
    background: #c1121f;
}

#eraser {
    background: #457b9d;
}

#eraser:hover {
    background: #1d5c7a;
}

canvas {
    background: white;
    display: block;
    width: 100%;
    height: auto;
    border: 3px solid #252525;
    cursor: crosshair;
}

p {
    margin-top: 15px;
    color: #aaa;
}
```
### script.js
```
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
```


## OUTPUT
<img width="1838" height="896" alt="Screenshot 2026-12-07 102536" src="https://github.com/user-attachments/assets/59b9dff2-e780-4712-9529-13bd0a9eb0bf" />



## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
