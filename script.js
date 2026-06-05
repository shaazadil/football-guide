alert("Welcome to The Football Guide");

gsap.registerPlugin(ScrollTrigger);

// ===================================
// HERO INTRO
// ===================================

const heroTL = gsap.timeline();

heroTL
.from(".navbar",{
    y:-100,
    opacity:0,
    duration:1,
    ease:"power4.out"
})

.from(".hero-title",{
    y:150,
    opacity:0,
    duration:1.2,
    ease:"power4.out"
},"-=0.6")

.from(".hero-subtitle",{
    y:80,
    opacity:0,
    duration:1
},"-=0.8")

.from(".hero-text",{
    y:50,
    opacity:0,
    duration:1
},"-=0.8")

.from(".hero-btn",{
    scale:0,
    opacity:0,
    duration:.8,
    ease:"back.out(1.7)"
},"-=0.6");


// ===================================
// HERO PARALLAX
// ===================================

gsap.to(".hero-content",{

    y:-250,

    opacity:0,

    scrollTrigger:{
        trigger:".hero",
        start:"top top",
        end:"bottom top",
        scrub:1
    }

});


// ===================================
// ABOUT SECTION
// ===================================

gsap.from(".about-text",{

    x:-150,
    opacity:0,

    duration:1.3,

    scrollTrigger:{
        trigger:".about",
        start:"top 75%"
    }

});

gsap.from(".about-image",{

    x:150,
    opacity:0,

    duration:1.3,

    scrollTrigger:{
        trigger:".about",
        start:"top 75%"
    }

});


// ===================================
// PLAYER REVEAL
// ===================================

gsap.utils.toArray(".player").forEach((section)=>{

    const image =
    section.querySelector(".player-image");

    const content =
    section.querySelector(".player-content");

    const bg =
    section.querySelector(".bg-name");

    // IMAGE ENTER

    gsap.from(image,{

        x:-200,
        opacity:0,

        duration:1.4,

        ease:"power4.out",

        scrollTrigger:{
            trigger:section,
            start:"top 75%"
        }

    });

    // TEXT ENTER

    gsap.from(content,{

        x:200,
        opacity:0,

        duration:1.4,

        ease:"power4.out",

        scrollTrigger:{
            trigger:section,
            start:"top 75%"
        }

    });

    // BG NAME FADE

    gsap.from(bg,{

        scale:1.3,
        opacity:0,

        duration:1.5,

        scrollTrigger:{
            trigger:section,
            start:"top 70%"
        }

    });

});


// ===================================
// CINEMATIC TRANSITIONS
// ===================================

gsap.utils.toArray(".player").forEach((section)=>{

    const container =
    section.querySelector(".player-container");

    gsap.fromTo(container,

{
    y:80,
    opacity:0
},

{
    y:0,
    opacity:1,

    scrollTrigger:{
        trigger:section,
        start:"top 85%",
        end:"top 45%",
        scrub:1
    }
});
    
});


// ===================================
// IMAGE PARALLAX
// ===================================

gsap.utils.toArray(".player-image img")
.forEach((img)=>{

    gsap.to(img,{

        y:-80,

        ease:"none",

        scrollTrigger:{
            trigger:img,
            start:"top bottom",
            end:"bottom top",
            scrub:true
        }

    });

});


// ===================================
// PLAYER TITLE ANIMATION
// ===================================

gsap.utils.toArray(".player-content h2")
.forEach((title)=>{

    gsap.from(title,{

        y:100,
        opacity:0,

        duration:1.2,

        ease:"power4.out",

        scrollTrigger:{
            trigger:title,
            start:"top 85%"
        }

    });

});


// ===================================
// PLAYER PARAGRAPH
// ===================================

gsap.utils.toArray(".player-content p")
.forEach((text)=>{

    gsap.from(text,{

        y:50,
        opacity:0,

        duration:1,

        scrollTrigger:{
            trigger:text,
            start:"top 90%"
        }

    });

});


// ===================================
// NAVBAR HIDE SHOW
// ===================================

let lastScroll = 0;

window.addEventListener("scroll",()=>{

    const navbar =
    document.querySelector(".navbar");

    const currentScroll =
    window.pageYOffset;

    if(
        currentScroll > lastScroll &&
        currentScroll > 200
    ){

        navbar.style.transform =
        "translateX(-50%) translateY(-120px)";
    }

    else{

        navbar.style.transform =
        "translateX(-50%) translateY(0px)";
    }

    lastScroll = currentScroll;

});


// ===================================
// HERO BUTTON PULSE
// ===================================

gsap.to(".hero-btn",{

    scale:1.05,

    duration:1.5,

    repeat:-1,

    yoyo:true,

    ease:"power1.inOut"

});


// ===================================
// CURSOR GLOW
// ===================================

const glow = document.createElement("div");

glow.classList.add("mouse-glow");

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

    glow.style.left =
    e.clientX + "px";

    glow.style.top =
    e.clientY + "px";

});


// ===================================
// REFRESH SCROLLTRIGGER
// ===================================

window.addEventListener("load",()=>{

    ScrollTrigger.refresh();

});