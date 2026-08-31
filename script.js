/* =========================================
   THREE.JS GALAXY
========================================= */

const canvas =
    document.getElementById("galaxy");

const scene =
    new THREE.Scene();

const camera =
    new THREE.PerspectiveCamera(
        70,
        window.innerWidth /
        window.innerHeight,
        0.1,
        2000
    );

camera.position.z = 500;


const renderer =
    new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

renderer.setPixelRatio(
    Math.min(
        window.devicePixelRatio,
        2
    )
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);


/* =========================================
   STARS
========================================= */

const starGeometry =
    new THREE.BufferGeometry();

const starCount = 3500;

const starPositions =
    new Float32Array(
        starCount * 3
    );


for (
    let i = 0;
    i < starCount * 3;
    i += 3
) {

    starPositions[i] =
        (Math.random() - .5) * 1800;

    starPositions[i + 1] =
        (Math.random() - .5) * 1200;

    starPositions[i + 2] =
        (Math.random() - .5) * 1600;

}


starGeometry.setAttribute(
    "position",

    new THREE.BufferAttribute(
        starPositions,
        3
    )
);


const starMaterial =
    new THREE.PointsMaterial({

        color: 0xffffff,

        size: 1.8,

        transparent: true,

        opacity: .8

    });


const stars =
    new THREE.Points(
        starGeometry,
        starMaterial
    );

scene.add(stars);


/* =========================================
   GALAXY SPIRAL
========================================= */

const galaxyGeometry =
    new THREE.BufferGeometry();

const galaxyCount = 4000;

const galaxyPositions =
    new Float32Array(
        galaxyCount * 3
    );


for (
    let i = 0;
    i < galaxyCount;
    i++
) {

    const radius =
        Math.random() * 650;

    const angle =
        Math.random() *
        Math.PI * 2;

    const spiral =
        angle +
        radius * 0.012;

    galaxyPositions[i * 3] =
        Math.cos(spiral) *
        radius;

    galaxyPositions[i * 3 + 1] =
        (Math.random() - .5) *
        80;

    galaxyPositions[i * 3 + 2] =
        Math.sin(spiral) *
        radius;

}


galaxyGeometry.setAttribute(
    "position",

    new THREE.BufferAttribute(
        galaxyPositions,
        3
    )
);


const galaxyMaterial =
    new THREE.PointsMaterial({

        color: 0xff55bb,

        size: 2.3,

        transparent: true,

        opacity: .5

    });


const galaxy =
    new THREE.Points(
        galaxyGeometry,
        galaxyMaterial
    );

scene.add(galaxy);


/* =========================================
   ANIMATION
========================================= */

function animate() {

    requestAnimationFrame(
        animate
    );

    stars.rotation.y +=
        0.00015;

    stars.rotation.x +=
        0.00003;

    galaxy.rotation.y +=
        0.0008;

    galaxy.rotation.z +=
        0.00015;

    renderer.render(
        scene,
        camera
    );

}

animate();


/* =========================================
   RESIZE
========================================= */

window.addEventListener(
    "resize",
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);


/* =========================================
   LOADING
========================================= */

const progress =
    document.getElementById(
        "loadingProgress"
    );

const loading =
    document.getElementById(
        "loading"
    );

let loadingValue = 0;


const loadingInterval =
    setInterval(() => {

        loadingValue +=
            Math.random() * 12;

        if (
            loadingValue >= 100
        ) {

            loadingValue = 100;

            clearInterval(
                loadingInterval
            );

            setTimeout(() => {

                loading.classList.add(
                    "hide"
                );

            }, 500);

        }

        progress.style.width =
            loadingValue + "%";

    }, 180);


/* =========================================
   TYPING MESSAGE
========================================= */

const typingText =

    "Kadang seseorang pergi dari hidup kita, " +
    "tapi bukan berarti perasaannya ikut pergi. " +
    "Dan mungkin... sampai sekarang aku masih " +
    "berharap kita punya kesempatan untuk memperbaiki semuanya.";


/* =========================================
   BUTTON SYSTEM
========================================= */

const area =
    document.getElementById(
        "buttonArea"
    );

const yesButton =
    document.getElementById(
        "yesButton"
    );

const noButton =
    document.getElementById(
        "noButton"
    );


function moveButton(button) {

    const areaRect =
        area.getBoundingClientRect();

    const buttonRect =
        button.getBoundingClientRect();


    const maxX =
        areaRect.width -
        buttonRect.width;

    const maxY =
        areaRect.height -
        buttonRect.height;


    const x =
        Math.random() *
        Math.max(
            0,
            maxX
        );

    const y =
        Math.random() *
        Math.max(
            0,
            maxY
        );


    button.style.left =
        x + "px";

    button.style.top =
        y + "px";

}


/* =========================================
   DESKTOP
========================================= */

noButton.addEventListener(
    "mouseenter",
    () => {

        moveButton(
            noButton
        );

    }
);


yesButton.addEventListener(
    "mouseenter",
    () => {

        // tombol YES kadang kabur
        if (
            Math.random() < .65
        ) {

            moveButton(
                yesButton
            );

        }

    }
);


/* =========================================
   MOBILE TOUCH
========================================= */

noButton.addEventListener(
    "touchstart",
    (event) => {

        event.preventDefault();

        moveButton(
            noButton
        );

    },
    {
        passive: false
    }
);


yesButton.addEventListener(
    "touchstart",
    (event) => {

        event.preventDefault();

        /*
         * Di HP tombol YES juga
         * bisa kabur.
         */

        if (
            Math.random() < .45
        ) {

            moveButton(
                yesButton
            );

        } else {

            showSuccess();

        }

    },
    {
        passive: false
    }
);


/* =========================================
   YES CLICK
========================================= */

yesButton.addEventListener(
    "click",
    () => {

        showSuccess();

    }
);


/* =========================================
   SUCCESS
========================================= */

const success =
    document.getElementById(
        "success"
    );


function showSuccess() {

    success.classList.add(
        "show"
    );

    createExplosion();

}


/* =========================================
   HEART EXPLOSION
========================================= */

function createExplosion() {

    const hearts = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💘",
        "✨"
    ];


    for (
        let i = 0;
        i < 70;
        i++
    ) {

        const heart =
            document.createElement(
                "div"
            );

        heart.className =
            "explosion";

        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        const angle =
            Math.random() *
            Math.PI *
            2;

        const distance =
            150 +
            Math.random() *
            500;


        heart.style.setProperty(
            "--x",
            Math.cos(angle) *
            distance +
            "px"
        );

        heart.style.setProperty(
            "--y",
            Math.sin(angle) *
            distance +
            "px"
        );


        heart.style.fontSize =
            15 +
            Math.random() *
            25 +
            "px";


        document.body.appendChild(
            heart
        );


        setTimeout(
            () => {

                heart.remove();

            },
            2000
        );

    }

}


/* =========================================
   WHATSAPP
========================================= */

/*
    ===============================
    GANTI NOMOR DI BAWAH
    ===============================

    Contoh Indonesia:

    6281234567890

    JANGAN gunakan:
    +62
    spasi
    tanda -
*/

const nomorWhatsApp =
    "6282341641948";


const pesanWhatsApp =
    "Aku mau balikan ❤️🥹";


const whatsappButton =
    document.getElementById(
        "whatsappButton"
    );


whatsappButton.href =
    "https://wa.me/" +
    nomorWhatsApp +
    "?text=" +
    encodeURIComponent(
        pesanWhatsApp
    );


/* =========================================
   RESTART
========================================= */

document
    .getElementById("restart")
    .addEventListener(
        "click",
        () => {

            success.classList.remove(
                "show"
            );

            // posisi tombol di-reset
            yesButton.style.left =
                "18%";

            yesButton.style.top =
                "35%";

            noButton.style.left =
                "57%";

            noButton.style.top =
                "35%";

        }
    );