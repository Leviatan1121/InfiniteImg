// SCREEN ORIENTATION
const screenType = {
    horizontal: false,
    vertical: false,
    check() {
        if (screen.availWidth > screen.availHeight && innerWidth > innerHeight) {
            document.body.classList.add('horizontal');
            document.body.classList.remove('vertical');
            screenType.horizontal = true;
            screenType.vertical = false;
        } else {
            document.body.classList.add('vertical');
            document.body.classList.remove('horizontal');
            screenType.vertical = true;
            screenType.horizontal = false;
        }
    }
};
window.addEventListener('resize', screenType.check);

var canvasSize = 0;
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext("2d");
var imgData;

function generate() {
    for (let i = 0; i < imgData.data.length; i += 4) {
        imgData.data[i + 0] = Math.floor(Math.random() * 256);
        imgData.data[i + 1] = Math.floor(Math.random() * 256);
        imgData.data[i + 2] = Math.floor(Math.random() * 256);
        imgData.data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
}

const size = document.getElementById('size');
function setSize(value) {
    if (canvasSize < 11 && value < 0) return;
    size.innerText = canvasSize + value;
    canvasSize += value;
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    imgData = ctx.createImageData(canvasSize, canvasSize);
    generate();
}

//* MAIN
window.onload = async () => {
    screenType.check();
    setSize(100);
};
