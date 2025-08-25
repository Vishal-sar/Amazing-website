
Shery.mouseFollower({
  //Parameters are optional.
  skew: true,
  ease: "cubic-bezier(0.23, 1, 0.320, 1)",
  duration: 1,
});

shery.makemagnet(".magnet", {
    strength: 25,
    duration: 0.3,
    easing: "cubic-bezier(0.23, 1, 0.320, 1)",
    scale: 1.1
});
shery.hoverWithMagnet(".hvr", {
    videos: ["./0.mp4", "./2.mp4", "./3.mp4"]
});



//Image Effect
gsap.to(".fleftelm", {
    scrollTrigger: {   
        trigger: "#fimages",
        pin: true,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        endTrigger: ".last",

    },
    y:"-300%",
    ease: "power1.inOut"
})


Shery.imageEffect(".images", {
  style: 5,
  slideStyle: (setScroll) => {
    window.addEventListener("scroll", () => {
      setScroll(window.scrollY / innerHeight); //Updating the scroll
    });
  },
});


gsap.to(".fleftelm", {
  scrollTrigger: {
    trigger: "#fimages",
    pin: true,
    start: "top top",
    end: "bottom bottom",
    endTrigger: ".last",
    scrub: 1,
  },
  y: "-300%",
  ease: Power1,
});

let sections = document.querySelectorAll(".fleftelm");
Shery.imageEffect(".images", {
  style: 4,
  config: { onMouse: { value: 1 } },
  slideStyle: (setScroll) => {
    sections.forEach(function (section, index) {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        scrub: 1,
        onUpdate: function (prog) {
          setScroll(prog.progress + index);
        },
      });
    });
  },
});