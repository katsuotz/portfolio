(function () {
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");
  const palette = document.querySelector(".palette");
  let pointerId = null;
  let lastX;
  let lastY;

  ctx.lineCap = "round";

  function draw(event, start = false) {
    const { left, top, width, height } = canvas.getBoundingClientRect();
    const scaleX = canvas.width / width;
    const x = (event.clientX - left) * scaleX;
    const y = ((event.clientY - top) * canvas.height) / height;

    if (!start && x === lastX && y === lastY) return;

    ctx.beginPath();
    if (start) {
      ctx.lineWidth = 2 * scaleX;
      ctx.arc(x, y, ctx.lineWidth / 2, 0, 2 * Math.PI);
      ctx.fill();
    } else {
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    lastX = x;
    lastY = y;
  }

  function stopDrawing(event) {
    if (event.pointerId === pointerId) pointerId = null;
  }

  canvas.addEventListener("pointerdown", function (event) {
    if (pointerId !== null || event.button !== 0) return;

    canvas.setPointerCapture(event.pointerId);
    pointerId = event.pointerId;
    ctx.fillStyle = ctx.strokeStyle = palette.querySelector("input:checked").value;
    draw(event, true);
  });

  canvas.addEventListener("pointermove", function (event) {
    if (event.pointerId === pointerId) draw(event);
  });

  canvas.addEventListener("pointerup", function (event) {
    if (event.pointerId !== pointerId) return;

    draw(event);
    stopDrawing(event);
  });

  canvas.addEventListener("pointercancel", stopDrawing);
  canvas.addEventListener("lostpointercapture", stopDrawing);
})();
