const tl = gsap.timeline({
defaults: {ease: "circ.out",},
  scrollTrigger: {
    trigger: ".vision-main",
    start: "center center",
    end: "+=100%",
    scrub: 0.3,
    pin: true
  }
});

let rem = 16
let ww = window.innerWidth
let shift = ww * 0.32


tl.to(".vision-middle", {
  width: (ww + rem * 2),
  height: "100vh",
  x: -(shift + rem),
  borderRadius: 0,
  
}, 0)

.to(".vision-side-l", {
  x: -(shift + rem),
}, 0)

.to(".vision-side-r", {
  x: (shift + rem),
}, 0);