    const characters = [{
        element: document.querySelector("#red-character"),
        url: "https://cdn.jsdelivr.net/gh/ToxicBurstXZ/old-assets@main/js/red-movement.json"
    }, {
        element: document.querySelector("#blue-character"),
        url: "https://cdn.jsdelivr.net/gh/ToxicBurstXZ/old-assets@main/js/blue-movment.json"
    }];

function loadSprite(base64Image) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = base64Image;
    });
}
async function animateIdle(character) {
    try {
        const response = await fetch(character.url);
        if (!response.ok) {
            throw new Error(`Could not load JSON: HTTP ${response.status}`);
        }
        const data = await response.json();
        const sprites = data.layers[0].sprites;
        const frames = await Promise.all(sprites.map(sprite => loadSprite(sprite.base64)));
        let frameIndex = 0;
        character.element.src = frames[frameIndex].src;
        setInterval(() => {
            frameIndex = (frameIndex + 1) % frames.length;
            character.element.src = frames[frameIndex].src;
        }, 180);
    } catch (error) {
        console.error(`Could not animate ${character.element.alt}:`, error);
    }
}
characters.forEach(animateIdle);
