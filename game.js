
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const gameArea = document.getElementById('game-area');
const animalPopup = document.getElementById('animal-popup');
const animalImg = document.getElementById('animal-img');
const animalNameDiv = document.getElementById('animal-name');


// Data for each category
const animalData = {
    A: { name: 'Alligator', img: 'images/alligator.png' },
    B: { name: 'Bear', img: 'images/bear.png' },
    C: { name: 'Cat', img: 'images/cat.png' },
    D: { name: 'Dog', img: 'images/dog.png' },
    E: { name: 'Elephant', img: 'images/elephant.png' },
    F: { name: 'Fox', img: 'images/fox.png' },
    G: { name: 'Giraffe', img: 'images/giraffe.png' },
    H: { name: 'Horse', img: 'images/horse.png' },
    I: { name: 'Iguana', img: 'images/iguana.png' },
    J: { name: 'Jaguar', img: 'images/jaguar.png' },
    K: { name: 'Kangaroo', img: 'images/kangaroo.png' },
    L: { name: 'Lion', img: 'images/lion.png' },
    M: { name: 'Monkey', img: 'images/monkey.png' },
    N: { name: 'Newt', img: 'images/newt.png' },
    O: { name: 'Owl', img: 'images/owl.png' },
    P: { name: 'Penguin', img: 'images/penguin.png' },
    Q: { name: 'Quail', img: 'images/quail.png' },
    R: { name: 'Rabbit', img: 'images/rabbit.png' },
    S: { name: 'Snake', img: 'images/snake.png' },
    T: { name: 'Tiger', img: 'images/tiger.png' },
    U: { name: 'Umbrellabird', img: 'images/umbrellabird.png' },
    V: { name: 'Vulture', img: 'images/vulture.png' },
    W: { name: 'Wolf', img: 'images/wolf.png' },
    X: { name: 'Xerus', img: 'images/xerus.png' },
    Y: { name: 'Yak', img: 'images/yak.png' },
    Z: { name: 'Zebra', img: 'images/zebra.png' }
};

const fishData = {
    A: { name: 'Angelfish', img: 'images/angelfish.png' },
    B: { name: 'Betta', img: 'images/betta.png' },
    C: { name: 'Clownfish', img: 'images/clownfish.png' },
    D: { name: 'Discus', img: 'images/discus.png' },
    E: { name: 'Eel', img: 'images/eel.png' },
    F: { name: 'Flounder', img: 'images/flounder.png' },
    G: { name: 'Goby', img: 'images/goby.png' },
    H: { name: 'Herring', img: 'images/herring.png' },
    I: { name: 'Icefish', img: 'images/icefish.png' },
    J: { name: 'Jackfish', img: 'images/jackfish.png' },
    K: { name: 'Koi', img: 'images/koi.png' },
    L: { name: 'Lamprey', img: 'images/lamprey.png' },
    M: { name: 'Mackerel', img: 'images/mackerel.png' },
    N: { name: 'Needlefish', img: 'images/needlefish.png' },
    O: { name: 'Oscar', img: 'images/oscar.png' },
    P: { name: 'Pufferfish', img: 'images/pufferfish.png' },
    Q: { name: 'Queen Angelfish', img: 'images/queenangelfish.png' },
    R: { name: 'Rainbowfish', img: 'images/rainbowfish.png' },
    S: { name: 'Salmon', img: 'images/salmon.png' },
    T: { name: 'Trout', img: 'images/trout.png' },
    U: { name: 'Unicornfish', img: 'images/unicornfish.png' },
    V: { name: 'Viperfish', img: 'images/viperfish.png' },
    W: { name: 'Wrasse', img: 'images/wrasse.png' },
    X: { name: 'X-ray Tetra', img: 'images/xraytetra.png' },
    Y: { name: 'Yellow Tang', img: 'images/yellowtang.png' },
    Z: { name: 'Zebrafish', img: 'images/zebrafish.png' }
};

const dinoData = {
    A: { name: 'Allosaurus', img: 'images/allosaurus.png' },
    B: { name: 'Brachiosaurus', img: 'images/brachiosaurus.png' },
    C: { name: 'Carnotaurus', img: 'images/carnotaurus.png' },
    D: { name: 'Dilophosaurus', img: 'images/dilophosaurus.png' },
    E: { name: 'Edmontosaurus', img: 'images/edmontosaurus.png' },
    F: { name: 'Fukuiraptor', img: 'images/fukuiraptor.png' },
    G: { name: 'Gallimimus', img: 'images/gallimimus.png' },
    H: { name: 'Hadrosaurus', img: 'images/hadrosaurus.png' },
    I: { name: 'Iguanodon', img: 'images/iguanodon.png' },
    J: { name: 'Juravenator', img: 'images/juravenator.png' },
    K: { name: 'Kentrosaurus', img: 'images/kentrosaurus.png' },
    L: { name: 'Leaellynasaura', img: 'images/leaellynasaura.png' },
    M: { name: 'Megalosaurus', img: 'images/megalosaurus.png' },
    N: { name: 'Nodosaurus', img: 'images/nodosaurus.png' },
    O: { name: 'Oviraptor', img: 'images/oviraptor.png' },
    P: { name: 'Pachycephalosaurus', img: 'images/pachycephalosaurus.png' },
    Q: { name: 'Quaesitosaurus', img: 'images/quaesitosaurus.png' },
    R: { name: 'Raptor', img: 'images/raptor.png' },
    S: { name: 'Stegosaurus', img: 'images/stegosaurus.png' },
    T: { name: 'Triceratops', img: 'images/triceratops.png' },
    U: { name: 'Utahraptor', img: 'images/utahraptor.png' },
    V: { name: 'Velociraptor', img: 'images/velociraptor.png' },
    W: { name: 'Wannanosaurus', img: 'images/wannanosaurus.png' },
    X: { name: 'Xenotarsosaurus', img: 'images/xenotarsosaurus.png' },
    Y: { name: 'Yutyrannus', img: 'images/yutyrannus.png' },
    Z: { name: 'Zuniceratops', img: 'images/zuniceratops.png' }
};

let currentCategory = 'animals';

function getDataForCategory(category) {
    if (category === 'fish') return fishData;
    if (category === 'dinosaurs') return dinoData;
    return animalData;
}

function getHumanVoice() {
    // Try to find a more human, energetic English voice
    const voices = window.speechSynthesis.getVoices();
    // Prefer English voices
    let englishVoices = voices.filter(v => v.lang && v.lang.startsWith('en'));
    // Prefer child, female, or energetic voices among English voices
    let preferred = englishVoices.find(v => /child|kids|girl|boy|female|natural/i.test(v.name));
    // Fallback to en-US if available
    let enUS = englishVoices.find(v => v.lang === 'en-US');
    return preferred || enUS || englishVoices[0] || voices[0];
}

function playSound(text) {
    let speakText = text;
    if (text === 'Z') speakText = 'Zee';
    if (/^zebra$/i.test(text)) speakText = 'Zeebra';
    const utter = new window.SpeechSynthesisUtterance(speakText);
    utter.lang = 'en-US'; // Force English language
    utter.rate = 0.95; // More natural speed
    utter.pitch = 1.3; // More energetic
    utter.volume = 1;
    const voice = getHumanVoice();
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
}

function showAnimalPopup(letter) {
    const data = getDataForCategory(currentCategory);
    const item = data[letter];
    if (!item) return;
    animalImg.src = item.img;
    animalImg.alt = item.name;
    animalNameDiv.textContent = item.name;
    animalPopup.classList.remove('hidden');
    playSound(letter);
    setTimeout(() => playSound(item.name), 900); // Say name after letter
    setTimeout(hideAnimalPopup, 2200); // Hide popup after 2.2s
}

function hideAnimalPopup() {
    animalPopup.classList.add('hidden');
}

function animateButton(btn) {
    btn.classList.add('letter-animate');
    setTimeout(() => btn.classList.remove('letter-animate'), 600);
}


function createLetterButtons() {
    gameArea.innerHTML = '';
    alphabet.forEach(letter => {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        btn.textContent = letter;
        btn.onclick = () => {
            animateButton(btn);
            showAnimalPopup(letter);
        };
        gameArea.appendChild(btn);
    });
}


window.onload = () => {
    window.speechSynthesis.onvoiceschanged = () => {};
    createLetterButtons();
    const categorySelect = document.getElementById('category-select');
    if (categorySelect) {
        categorySelect.addEventListener('change', (e) => {
            currentCategory = e.target.value;
            createLetterButtons();
        });
    }
};
