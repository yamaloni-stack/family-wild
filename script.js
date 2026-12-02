
// ==========================================
// INTO THE WILD - Interactive Jungle Website
// ==========================================

// Array of objects containing animal information.
// Each animal has an image, sound and keyboard shortcut.
const animals = [
    {
        name: "Lion",
        key: "l",
        image: "lion.jpg",
        sound: "lion.mp3",
        description: "The king of the jungle. Lions are powerful, social animals known for their mighty roar."
    },
    {
        name: "Elephant",
        key: "e",
        image: "elephant.jpg",
        sound: "elephant.mp3",
        description: "The largest land animal on Earth. Elephants are intelligent, emotional and known for their powerful trumpet calls."
    },
    {
        name: "Tiger",
        key: "t",
        image: "tiger.jpg",
        sound: "tiger.mp3",
        description: "A magnificent solitary predator. Tigers are famous for their distinctive stripes and powerful roar."
    },
    {
        name: "Gorilla",
        key: "g",
        image: "gorilla.jpg",
        sound: "gorilla.mp3",
        description: "A gentle giant of the forest. Gorillas live in social groups and communicate through a variety of sounds."
    },
    {
        name: "Parrot",
        key: "p",
        image: "parrot.jpg",
        sound: "macaw.mp3",
        description: "A colorful and intelligent bird. Parrots are remarkable for their loud calls and ability to imitate sounds."
    },
    {
        name: "Snake",
        key: "s",
        image: "snake.jpg",
        sound: "cobra.mp3",
        description: "A mysterious reptile with remarkable hunting abilities. Snakes often hiss as a warning when they feel threatened."
    },
    {
        name: "Wolf",
        key: "w",
        image: "wolf.jpg",
        sound: "wolf.mp3",
        description: "A social and intelligent predator. Wolves communicate across long distances through their distinctive howls."
    },
    {
        name: "Leopard",
        key: "o",
        image: "leopard.jpg",
        sound: "leopard.mp3",
        description: "A stealthy and adaptable hunter. Leopards are known for their spotted coats, agility and distinctive calls."
    }
];

// ==========================================
// DOM ELEMENTS
// ==========================================

// Access HTML elements to update the page dynamically.
const gallery = document.getElementById("animalGallery");
const background = document.getElementById("background");
const animalName = document.getElementById("animalName");
const animalDescription = document.getElementById("animalDescription");
const animalKey = document.getElementById("animalKey");
const animalCounter = document.getElementById("animalCounter");

const animalAudio = document.getElementById("animalAudio");
const backgroundMusic = document.getElementById("backgroundMusic");
const soundWave = document.getElementById("soundWave");

const musicButton = document.getElementById("musicButton");
const soundButton = document.getElementById("soundButton");
const playButton = document.getElementById("playButton");
const aboutDialog = document.getElementById("aboutDialog");

// ==========================================
// APPLICATION STATE
// ==========================================

let currentIndex = 0;
let soundEnabled = true;
let musicEnabled = true;

const normalMusicVolume = 0.2;
const reducedMusicVolume = 0.05;

backgroundMusic.volume = normalMusicVolume;
animalAudio.volume = 0.9;

// ==========================================
// DYNAMIC ANIMAL GALLERY
// ==========================================

// Generate all animal cards using a loop.
// This avoids repeating the same HTML for every animal.
function createGallery() {
    for (let i = 0; i < animals.length; i++) {
        const animal = animals[i];

        const card = document.createElement("button");
        card.classList.add("animal-card");

        card.setAttribute(
            "aria-label",
            "Hear " + animal.name
        );

        card.innerHTML = `
            <img src="images/${animal.image}" alt="${animal.name}">
            <div class="card-content">
                <h3>${animal.name}</h3>
                <kbd>${animal.key.toUpperCase()}</kbd>
            </div>
        `;

        // Clicking an animal selects it and plays its sound.
        card.addEventListener("click", function () {
            selectAnimal(i, true);
        });

        gallery.appendChild(card);
    }
}

// ==========================================
// ANIMAL SELECTION
// ==========================================

// Update the background, description, keyboard shortcut
// and active gallery card according to the selected animal.
function selectAnimal(index, shouldPlay) {
    currentIndex = index;
    const animal = animals[index];

    animalAudio.pause();

    background.style.backgroundImage =
        `url("images/${animal.image}")`;

    animalName.textContent = animal.name;
    animalDescription.textContent = animal.description;
    animalKey.textContent = animal.key.toUpperCase();

    // padStart adds a leading zero to single-digit numbers.
    animalCounter.textContent =
        String(index + 1).padStart(2, "0") +
        " / " +
        String(animals.length).padStart(2, "0");

    const cards = document.querySelectorAll(".animal-card");

    // Highlight only the currently selected animal.
    for (let i = 0; i < cards.length; i++) {
        if (i === index) {
            cards[i].classList.add("active");
            cards[i].setAttribute("aria-pressed", "true");
        } else {
            cards[i].classList.remove("active");
            cards[i].setAttribute("aria-pressed", "false");
        }
    }

    if (shouldPlay) {
        playAnimalSound();
    }
}

// ==========================================
// ANIMAL SOUND
// ==========================================

// Play the selected animal sound if sound is enabled.
function playAnimalSound() {
    if (!soundEnabled) {
        return;
    }

    animalAudio.pause();

    animalAudio.src =
        "sounds/" + animals[currentIndex].sound;

    animalAudio.currentTime = 0;

    animalAudio.play().catch(function (error) {
        stopAnimation();

        // Ignore interruptions caused by selecting another animal.
        if (error.name !== "AbortError") {
            console.error("Audio playback failed:", error);
        }
    });
}

// Start the sound animation and lower background music
// so the animal sound can be heard more clearly.
animalAudio.addEventListener("playing", function () {
    soundWave.classList.add("playing");
    backgroundMusic.volume = reducedMusicVolume;
});

// Restore the normal music volume when the sound stops.
function stopAnimation() {
    soundWave.classList.remove("playing");
    backgroundMusic.volume = normalMusicVolume;
}

animalAudio.addEventListener("ended", stopAnimation);
animalAudio.addEventListener("pause", stopAnimation);

// Handle missing or invalid audio files.
animalAudio.addEventListener("error", function () {
    stopAnimation();

    alert(
        "Unable to load the sound for " +
        animals[currentIndex].name +
        ". Please check the audio file."
    );
});

// ==========================================
// BACKGROUND MUSIC
// ==========================================

// Synchronize the music button with the playback state.
function updateMusicButton() {
    musicButton.classList.toggle(
        "active",
        !backgroundMusic.paused
    );

    musicButton.setAttribute(
        "aria-pressed",
        String(!backgroundMusic.paused)
    );
}

// Attempt to play background music.
// Some browsers require user interaction before playing audio.
function startMusic() {
    if (musicEnabled && backgroundMusic.paused) {
        backgroundMusic.play().catch(function () {
            console.log("Background music requires user interaction.");
        });
    }
}

backgroundMusic.addEventListener("playing", updateMusicButton);
backgroundMusic.addEventListener("pause", updateMusicButton);

// Attempt playback when the website finishes loading.
window.addEventListener("load", startMusic);

// Fallback for browsers that block automatic audio playback.
document.addEventListener("click", startMusic);
document.addEventListener("keydown", startMusic);

// Toggle background music independently of animal sounds.
musicButton.addEventListener("click", function (event) {
    event.stopPropagation();

    if (backgroundMusic.paused) {
        musicEnabled = true;
        startMusic();
    } else {
        musicEnabled = false;
        backgroundMusic.pause();
    }
});

// ==========================================
// SOUND CONTROLS
// ==========================================

soundButton.addEventListener("click", function () {
    soundEnabled = !soundEnabled;

    if (soundEnabled) {
        soundButton.textContent = "🔊";
    } else {
        soundButton.textContent = "🔇";
        animalAudio.pause();
    }

    soundButton.setAttribute(
        "aria-pressed",
        String(soundEnabled)
    );
});

playButton.addEventListener("click", playAnimalSound);

// ==========================================
// ANIMAL NAVIGATION
// ==========================================

// Move to the previous animal.
// Return to the last animal when reaching the beginning.
function previousAnimal() {
    let previousIndex = currentIndex - 1;

    if (previousIndex < 0) {
        previousIndex = animals.length - 1;
    }

    selectAnimal(previousIndex, true);
}

// Move to the next animal.
// Return to the first animal when reaching the end.
function nextAnimal() {
    let nextIndex = currentIndex + 1;

    if (nextIndex >= animals.length) {
        nextIndex = 0;
    }

    selectAnimal(nextIndex, true);
}

document.getElementById("previousButton")
    .addEventListener("click", previousAnimal);

document.getElementById("nextButton")
    .addEventListener("click", nextAnimal);

// ==========================================
// KEYBOARD INTERACTION
// ==========================================

// Listen for keyboard shortcuts and arrow keys.
document.addEventListener("keydown", function (event) {

    // Prevent repeated playback when holding down a key.
    // Ignore shortcuts while the About dialog is open.
    if (event.repeat || aboutDialog.open ||
        event.ctrlKey || event.metaKey || event.altKey) {
        return;
    }

    // Arrow keys allow navigation between animals.
    if (event.key === "ArrowRight") {
        event.preventDefault();
        nextAnimal();
        return;
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        previousAnimal();
        return;
    }

    const pressedKey = event.key.toLowerCase();

    // Find the animal matching the pressed keyboard key.
    for (let i = 0; i < animals.length; i++) {
        if (animals[i].key === pressedKey) {
            selectAnimal(i, true);
            break;
        }
    }
});

// ==========================================
// ADDITIONAL JAVASCRIPT FEATURE
// ==========================================

// Additional feature: HTMLDialogElement.showModal()
//
// The showModal() method opens a native modal dialog.
// It prevents interaction with the background page
// while the dialog is open and supports closing with Escape.

document.getElementById("aboutButton")
    .addEventListener("click", function () {
        aboutDialog.showModal();
    });

// The close() method closes the modal dialog.
document.getElementById("closeAbout")
    .addEventListener("click", function () {
        aboutDialog.close();
    });

// ==========================================
// INITIALIZATION
// ==========================================

// Create the gallery and display the lion by default,
// without automatically playing its animal sound.
createGallery();
selectAnimal(0, false);
updateMusicButton();

soundButton.setAttribute("aria-pressed", "true");
