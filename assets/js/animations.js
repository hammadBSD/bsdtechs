gsap.registerPlugin(ScrollTrigger);



// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector(".smooth-scroll"),
  smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the ".smooth-scroll" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy(".smooth-scroll", {
  scrollTop(value) {
    return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector(".smooth-scroll").style.transform ? "transform" : "fixed"
});

//Header

var header = gsap.timeline({delay:0.5});
        
	header.from('.navbar-brand', {duration:0.6, ease:'power2. out', y:-200,delay:0.4});
	header.from('#navbarNavDropdown', {duration:0.6, opacity:0, ease:'power2. out', y:-60});
	

  //End Header

// Header Animations
// var about = gsap.timeline({
//     scrolltrigger:{
//         trigger: '#about',
//         scroller: '.smooth-scroll',
//         scrub:true,
//         pin:true,
//         start:"top top",
//         end:"+=100%",
//         markers:true
//     }
// });

// about.from(".section-heading", 2.5, {
//     x:200,
//     duration:5,
//     ease: "Back.easeOuteaseOut.config(1.7)"
// });

// Trigger left


// About Animations
// gsap.from(".trigger-left",{
//     scrollTrigger: {
//       trigger: "#about",
//       scroller: ".smooth-scroll",
//       scrub: 1,
//       start: "top bottom",
//       end: "+=100%"
//     },
//     y:-800,
//     duration:4,
//     ease: "Power2.easeOut"
//   });



//About
gsap.from("#about .section-heading",{
  scrollTrigger: {
    trigger: "#about",
    scroller: ".smooth-scroll",
    scrub: 3,
    start: "top bottom",
    end: "+=100%"
  },
  x:400,
  duration:4,
  ease: "Power2.easeOut"
});
gsap.from(".section-heading.inner.active",{
  x:400,
  duration:4,
  ease: "Power2.easeOut",
});
var about = gsap.timeline({
  scrollTrigger: {
    trigger: "#about",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none",
    onEnter: () => $('#about .split').addClass('active')
  },
  x:-200,
  ease:'Bounce.easeOut',
});

about.from(".about-left", 1.5, {x:-200,ease:'Bounce.easeOut'});

about.to(".cas .cas-1", 1.5, {x:360,y:-30,ease:'Power1.easeOut'}, 0);
about.to(".cas .cas-2", 1.5, {x:130,y:210,ease:'Power1.easeOut',opacity:1}, 0);
about.to(".cas .cas-3", 1.5, {x:0,y:90,ease:'Power1.easeOut',opacity:1}, 0);
about.to(".cas .cas-4", 1.5, {x:200,ease:'Power1.easeOut',opacity:1}, 0);



//Services 
gsap.from("#services .section-heading",{
  scrollTrigger: {
    trigger: "#services",
    scroller: ".smooth-scroll",
    scrub: 3,
    start: "top bottom",
    end: "+=100%"
  },
  x:-400,
  duration:4,
  ease: "Power2.easeOut"
});


var services = gsap.timeline({
  scrollTrigger: {
    trigger: "#services",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none"
  },
  x:200,
  ease:'Bounce.easeOut',
});

services.from(".services-right", 1.5, {x:200,ease:'Bounce.easeOut'});

// inner Services

gsap.from(".section-heading.inner",{
  x:400,
  duration:4,
  ease: "Power2.easeOut",
});

//one
var innerserv = gsap.timeline({
  scrollTrigger: {
    trigger: "#service-1",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none"
  },
  x:200,
  ease:'Bounce.easeOut',
});

innerserv.from(".one-right", 1.5, {x:200,ease:'Bounce.easeOut'}, 0);

innerserv.to("#cas-rev .cas-1", 1.5, {x:-330,y:30,ease:'Power1.easeOut'}, 0);
innerserv.to("#cas-rev .cas-2", 1.5, {x:0,y:260,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev .cas-3", 1.5, {x:240,y:130,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev .cas-4", 1.5, {x:0,y:60,ease:'Power1.easeOut',opacity:1}, 0);

//two
var innerserv = gsap.timeline({
  scrollTrigger: {
    trigger: "#service-2",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none"
  },
  x:200,
  ease:'Bounce.easeOut',
});

innerserv.from(".one-left", 1.5, {x:-200,ease:'Bounce.easeOut'}, 0);

innerserv.to("#cas-rev-2 .cas-1", 1.5, {x:360,y:30,ease:'Power1.easeOut'}, 0);
innerserv.to("#cas-rev-2 .cas-2", 1.5, {x:200,y:260,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev-2 .cas-3", 1.5, {x:60,y:130,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev-2 .cas-4", 1.5, {x:200,y:60,ease:'Power1.easeOut',opacity:1}, 0);

//three
var innerserv = gsap.timeline({
  scrollTrigger: {
    trigger: "#service-3",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none"
  },
  x:200,
  ease:'Bounce.easeOut',
});

innerserv.from(".two-right", 1.5, {x:200,ease:'Bounce.easeOut'}, 0);

innerserv.to("#cas-rev-3 .cas-1", 1.5, {x:-330,y:30,ease:'Power1.easeOut'}, 0);
innerserv.to("#cas-rev-3 .cas-2", 1.5, {x:0,y:260,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev-3 .cas-3", 1.5, {x:240,y:130,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev-3 .cas-4", 1.5, {x:0,y:60,ease:'Power1.easeOut',opacity:1}, 0);

//four
var innerserv = gsap.timeline({
  scrollTrigger: {
    trigger: "#service-4",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none"
  },
  x:200,
  ease:'Bounce.easeOut',
});

innerserv.from(".two-left", 1.5, {x:-200,ease:'Bounce.easeOut'}, 0);

innerserv.to("#cas-rev-4 .cas-1", 1.5, {x:360,y:30,ease:'Power1.easeOut'}, 0);
innerserv.to("#cas-rev-4 .cas-2", 1.5, {x:200,y:260,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev-4 .cas-3", 1.5, {x:60,y:130,ease:'Power1.easeOut',opacity:1}, 0);
innerserv.to("#cas-rev-4 .cas-4", 1.5, {x:200,y:60,ease:'Power1.easeOut',opacity:1}, 0);



//work  

var work = gsap.timeline({
  scrollTrigger: {
    trigger: "#work",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none"
  },
  x:-200,
  ease:'Bounce.easeOut',
});

work.from(".circle-items", 0.5, {scaleX:0.8, scaleY:0.8, opacity:0.7}),
work.from(".circle-items.left", 4.5, {rotation:"-360", ease:Linear.easeNone, repeat:-1});
work.from(".circle-items.right", 4.5, {rotation:"360", ease:Linear.easeNone, repeat:-1}, 0);

// count.from(".count-left", 1.5, {x:-200,ease:'Bounce.easeOut'});
// count.from(".count-right", 1.5, {x:200,ease:'Bounce.easeOut'});

//Count  

var count = gsap.timeline({
  scrollTrigger: {
    trigger: "#count-section",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none",
    onEnter: () => $('#count-section .split').addClass('active')
  },
  x:-200,
  ease:'Bounce.easeOut',
});

count.from(".count-left", 1.5, {x:-200,ease:'Bounce.easeOut'}, 0);
count.from(".count-right", 1.5, {x:200,ease:'Bounce.easeOut'}, 0);

//Map
gsap.from("#map-sec .section-heading",{
  scrollTrigger: {
    trigger: "#map-sec",
    scroller: ".smooth-scroll",
    scrub: 3,
    start: "top bottom",
    end: "+=100%"
  },
  x:400,
  duration:4,
  ease: "Power2.easeOut"
});

var map = gsap.timeline({
  scrollTrigger: {
    trigger: "#map-sec",
    scroller: ".smooth-scroll",
    start: "center 70%",
    end:'center 70%',
    toggleActions: "play none reverse none",
    onEnter: () => $('#map-sec .split').addClass('active')
  },
  x:-200,
  ease:'Bounce.easeOut',
});

map.from(".map-left", 1.5, {x:-200,ease:'Bounce.easeOut'});
map.from(".map-right", 1.5, {x:200,ease:'Bounce.easeOut'}, 0);

//Cta 
gsap.from("#cta .s-head-img",{
  scrollTrigger: {
    trigger: "#cta",
    scroller: ".smooth-scroll",
    scrub: 3,
    start: "top bottom",
    end: "+=100%",
    onEnter: () => $('#cta .split').addClass('active')
  },
  x:-400,
  duration:4,
  ease: "Power2.easeOut"
});


/*slideshow*/

// var imgs = document.querySelectorAll('#mainimgcontainer img');

// // Create the slideshow timeline
// var tl = gsap.timeline({paused: true, repeat: -1});
// imgs.forEach(function(img, i) {
//   var lastI = i === 0 ? imgs.length - 1 : i;
  
//   tl.to(imgs[lastI], { duration: 1, autoAlpha: 0, scale: 1.1 }, "+=4");
//   tl.to(imgs[i], { duration: 1.3, autoAlpha: 1, scale: 1 }, "<");
// });

// gsap.set("#mainimgcontainer", { opacity: 0, yPercent: -10 });

// /*fullpage*/
// $('#fullpage').fullpage({
//   autoScrolling: true,
//   navigation: true,
//   scrollingSpeed: 700,
//   onLeave: (origin, destination, direction) => {
//     if (destination === 2) {
//       gsap.to("#mainimgcontainer", { opacity: 1, yPercent: 0, delay: 0.6 });
//       tl.play();
//     } else {
//       gsap.to("#mainimgcontainer", { opacity: 0, yPercent: -10 });
//       tl.pause();
//     }
//   }
// }); 



















// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();
