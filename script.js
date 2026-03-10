let isDrawing = false;
let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");
ctx.fillStyle="black";
ctx.font="11px Arial";
ctx.fillText("hello", 40, 50);
ctx.lineWidth=2;
ctx.strokeStyle="gray";
ctx.fillStyle="black";
ctx.fillRect(110, 120, 300, 120);
ctx.strokeRect(110, 120, 450, 250);
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
function doMouseMove(evt) {

    if(!isDrawing) return;   

    let rect = canvas.getBoundingClientRect();
    let x = evt.clientX - rect.left;
    let y = evt.clientY - rect.top;

    let color = document.getElementById("colorSelect").value;
    let tool = document.getElementById("toolSelect").value;

    ctx.fillStyle = color;

    if(tool === "square") {
        ctx.fillRect(x, y, 20, 20);
    }
    else if(tool === "polygon") {
        drawPolygon(x, y, 6, 15);
    }
}
function drawPolygon(x, y, sides, radius) {

    ctx.beginPath();

    for(let i = 0; i < sides; i++) {
        let angle = (2 * Math.PI / sides) * i;
        let px = x + radius * Math.cos(angle);
        let py = y + radius * Math.sin(angle);

        if(i == 0)
            ctx.moveTo(px, py);
        else
            ctx.lineTo(px, py);
    }

    ctx.closePath();
    ctx.fill();
}
canvas.addEventListener("mousemove", doMouseMove);
canvas.addEventListener("mousedown", function() {
    isDrawing = true;
});

canvas.addEventListener("mouseup", function() {
    isDrawing = false;
});

canvas.addEventListener("mouseleave", function() {
    isDrawing = false;
});