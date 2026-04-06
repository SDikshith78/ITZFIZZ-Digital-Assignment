gsap.registerPlugin(ScrollTrigger);

const scrollContainer = document.querySelector("[data-scroll-container]");
const car = document.getElementById("car");
const roadWay = document.getElementById("road_way");
const letters = gsap.utils.toArray(".add_letter");
const valueAdd = document.querySelector(".add_value");


/* =========================
   LOCOMOTIVE SETUP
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

  pinType: scrollContainer.style.transform ? "transform" : "fixed"
});

ScrollTrigger.addEventListener("refresh", locoScroll.update.bind(locoScroll));


/* =========================
   MAIN ANIMATIONS
========================= */

window.addEventListener("load", () => {

  ScrollTrigger.clearScrollMemory();
  locoScroll.update();
  ScrollTrigger.refresh();

  const valueRect = valueAdd.getBoundingClientRect();
  const letterOffsets = letters.map(l => l.offsetLeft);

  const carWidth = car.offsetWidth;
  const roadWidth = window.innerWidth;
  const endX = roadWidth - carWidth;


  /* =========================
     CAR ANIMATION
  ========================= */

  gsap.set(car, { x: -1430 });

  gsap.to(car, {
    x: endX + 320,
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
      start: "top+=950 top",
      end: "top+=700 top",
      scrub: true
    }
  });

  gsap.to("#box2", {
    opacity: 1,
    scrollTrigger: {
      trigger: ".section",
      scroller: scrollContainer,
      start: "top+=1050 top",
      end: "top+=850 top",
      scrub: true
    }
  });

  gsap.to("#box3", {
    opacity: 1,
    scrollTrigger: {
      trigger: ".section",
      scroller: scrollContainer,
      start: "top+=1150 top",
      end: "top+=1050 top",
      scrub: true
    }
  });

  gsap.to("#box4", {
    opacity: 1,
    scrollTrigger: {
      trigger: ".section",
      scroller: scrollContainer,
      start: "top+=1260 top",
      end: "top+=1150 top",
      scrub: true
    }
  });

});



ScrollTrigger.refresh();