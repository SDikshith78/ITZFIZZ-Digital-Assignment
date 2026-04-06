gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {

  const scrollContainer = document.querySelector("[data-scroll-container]");
  const car = document.getElementById("car");
  const roadWay = document.getElementById("road_way");
  const letters = gsap.utils.toArray(".add_letter");
  const valueAdd = document.querySelector(".add_value");


  /* =========================
     LOCOMOTIVE INIT
  ========================= */

  const locoScroll = new LocomotiveScroll({
    el: scrollContainer,
    smooth: true,
    lerp: 0.08
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy(scrollContainer, {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },

    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      };
    },

    pinType: "transform"
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  /* 🔥 IMPORTANT FIX — ensures car appears immediately */
  ScrollTrigger.update();


  /* =========================
     WAIT FOR IMAGE SIZE
  ========================= */

  function startAnimations() {

    const valueRect = valueAdd.getBoundingClientRect();
    const letterOffsets = letters.map(l => l.offsetLeft);

    const carWidth = car.offsetWidth;
    const roadWidth = window.innerWidth;
    const endX = roadWidth - carWidth;


    /* =========================
       CAR ANIMATION
    ========================= */

    gsap.set(car, { x: -10 });

    gsap.to(car, {
      x: endX + 1650,
      ease: "none",

      scrollTrigger: {
        trigger: ".section",
        scroller: scrollContainer,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: ".road_track",
        anticipatePin: 1
      },

      onUpdate: () => {

        const carX = gsap.getProperty(car, "x") + carWidth / 5.5;

        letters.forEach((letter, i) => {
          letter.style.opacity =
            carX >= valueRect.left + letterOffsets[i] ? 1 : 0;
        });

        gsap.set(roadWay, { width: carX });

      }
    });


    /* =========================
       CARD ANIMATIONS
    ========================= */

    gsap.to("#box1", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".section",
        scroller: scrollContainer,
        start: "top+=200 top",
        end: "top+=290 top",
        scrub: true
      }
    });

    gsap.to("#box2", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".section",
        scroller: scrollContainer,
        start: "top+=323 top",
        end: "top+=390 top",
        scrub: true
      }
    });

    gsap.to("#box3", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".section",
        scroller: scrollContainer,
        start: "top+=423 top",
        end: "top+=490 top",
        scrub: true
      }
    });

    gsap.to("#box4", {
      opacity: 1,
      scrollTrigger: {
        trigger: ".section",
        scroller: scrollContainer,
        start: "top+=523 top",
        end: "top+=590 top",
        scrub: true
      }
    });


    /* =========================
       FINAL SYNC FIX
    ========================= */

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      locoScroll.update();
    });

  }


  /* =========================
     IMAGE LOAD SAFETY
  ========================= */

  if (car.complete) {
    startAnimations();
  } else {
    car.onload = startAnimations;
  }

});