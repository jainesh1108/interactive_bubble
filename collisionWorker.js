let circles = [];
let canvasWidth, canvasHeight;

self.onmessage = (e) => {
  const {
    mode,
    circles: circleList,
    canvasWidth: cw,
    canvasHeight: ch,
  } = e.data;
  if (!circleList || circleList.length === 0) return;

  circles = circleList;
  canvasWidth = cw;
  canvasHeight = ch;
  init();
};
function distance(pointA, pointB) {
  const distanceX = pointA.x - pointB.x;
  const distanceY = pointA.y - pointB.y;
  return Math.sqrt(distanceX * distanceX + distanceY * distanceY);
}
function circleOverlap(circleA, circleB) {
  return distance(circleA, circleB) <= circleA.radius + circleB.radius;
}

function init() {
  let collidingIndices = new Set();
  for (let i = 0; i < circles.length; i++) {
    for (let j = i + 1; j < circles.length; j++) {
      if (circleOverlap(circles[i], circles[j])) {
        if (circles[i].radius < circles[j].radius) {
          collidingIndices.add(i);
        } else {
          collidingIndices.add(j);
        }
      }
    }
  }

  self.postMessage(Array.from(collidingIndices));
}
