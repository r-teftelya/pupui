// CAROUSEL

const slides = document.querySelectorAll(".slide");

const nextBtn =
    document.querySelector(".next");

const prevBtn =
    document.querySelector(".prev");

let currentSlide = 0;

// ПОКАЗ СЛАЙДА

function showSlide(index){

    slides.forEach(slide => {

        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
}

// NEXT

function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;
    }

    showSlide(currentSlide);
}

// PREV

function prevSlide(){

    currentSlide--;

    if(currentSlide < 0){

        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}

// КНОПКИ

if(nextBtn){

    nextBtn.addEventListener("click", nextSlide);
}

if(prevBtn){

    prevBtn.addEventListener("click", prevSlide);
}

// АВТОПРОКРУТКА

if(slides.length > 0){

    setInterval(nextSlide, 3000);
}

// КЛАВИАТУРА

document.addEventListener("keydown", (event) => {

    if(event.key === "ArrowRight"){

        nextSlide();
    }

    if(event.key === "ArrowLeft"){

        prevSlide();
    }
});

// ACCORDION

const accordions = document.querySelectorAll(".accordion");

accordions.forEach(button => {

    button.addEventListener("click", () => {

        const panel = button.nextElementSibling;

        if(panel.style.display === "block"){
            panel.style.display = "none";
        }
        else{
            panel.style.display = "block";
        }
    });
});

// IMAGE PICKER

const mainImage = document.getElementById("mainImage");

const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(thumb => {

    thumb.addEventListener("click", () => {

        mainImage.src = thumb.src;

        document.querySelector(".active-thumb")
            .classList.remove("active-thumb");

        thumb.classList.add("active-thumb");
    });
});

// LIGHTBOX

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const galleryImages =
    document.querySelectorAll(".bed-card img");

// ОТКРЫТИЕ

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImage.src = image.src;
    });
});

// КНОПКА ЗАКРЫТИЯ

const closeLightbox =
    document.getElementById("closeLightbox");

if(closeLightbox){

    closeLightbox.onclick = () => {

        lightbox.style.display = "none";
    }
}

// ЗАКРЫТИЕ ПРИ КЛИКЕ НА ФОН

if(lightbox){

    lightbox.addEventListener("click", (event) => {

        if(event.target === lightbox){

            lightbox.style.display = "none";
        }
    });
}

document.addEventListener("keydown", (event) => {

    if(event.key === "Escape"){

        if(lightbox &&
           lightbox.style.display === "flex"){

            lightbox.style.display = "none";
        }
    }
});

// КЛАВИАТУРА

document.addEventListener("keydown", (event) => {

    if(event.key === "1"){
        document.body.style.background = "#fff5f5";
    }

    if(event.key === "2"){
        document.body.style.background = "#f5fff7";
    }

    if(event.key === "3"){
        document.body.style.background = "#f5f7ff";
    }
});

// DROPDOWN MENU

const dropButton =
    document.querySelector(".dropbtn");

const dropdown =
    document.querySelector(".dropdown");

// ОТКРЫТЬ / ЗАКРЫТЬ

if(dropButton){

    dropButton.addEventListener("click", (event) => {

        event.stopPropagation();

        dropdown.classList.toggle("active");
    });
}

// ЗАКРЫТИЕ ПРИ КЛИКЕ ВНЕ МЕНЮ

document.addEventListener("click", (event) => {

    if(dropdown &&
       !dropdown.contains(event.target)){

        dropdown.classList.remove("active");
    }
});

// SIDEBAR CATALOG

const catalogButtons =
    document.querySelectorAll(".catalog-btn");

catalogButtons.forEach(button => {

    button.addEventListener("click", () => {

        const list =
            button.nextElementSibling;

        // ОТКРЫТЬ / ЗАКРЫТЬ СПИСОК

        list.classList.toggle("active");

        // ПОВОРОТ СТРЕЛКИ

        button.classList.toggle("active");
    });
});

// PROFILE SLIDER

const profileSlides =
    document.querySelectorAll(".profile-slide");

const profileNext =
    document.querySelector(".profile-next");

const profilePrev =
    document.querySelector(".profile-prev");

let currentProfileSlide = 0;

// SHOW

function showProfileSlide(index){

    profileSlides.forEach(slide => {

        slide.classList.remove(
            "active-profile-slide"
        );
    });

    profileSlides[index].classList.add(
        "active-profile-slide"
    );
}

// NEXT

function nextProfileSlide(){

    currentProfileSlide++;

    if(currentProfileSlide >=
       profileSlides.length){

        currentProfileSlide = 0;
    }

    showProfileSlide(currentProfileSlide);
}

// PREV

function prevProfileSlide(){

    currentProfileSlide--;

    if(currentProfileSlide < 0){

        currentProfileSlide =
            profileSlides.length - 1;
    }

    showProfileSlide(currentProfileSlide);
}

// BUTTONS

if(profileNext){

    profileNext.addEventListener(
        "click",
        nextProfileSlide
    );
}

if(profilePrev){

    profilePrev.addEventListener(
        "click",
        prevProfileSlide
    );
}

// KEYBOARD

document.addEventListener(
    "keydown",
    (event) => {

        if(event.key === "ArrowRight"){

            nextProfileSlide();
        }

        if(event.key === "ArrowLeft"){

            prevProfileSlide();
        }
    }
);