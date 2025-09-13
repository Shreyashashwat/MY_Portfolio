import React, { useEffect, useRef } from 'react'
import {gsap} from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import Cards  from './components/Cards';

gsap.registerPlugin(ScrollTrigger,TextPlugin);

const App = () => {
   const menuItemref=useRef([]);
   useEffect(() => {
    gsap.fromTo(
                    menuItemref.current,
                    {
                      opacity:0,
                      y:-50,
                    },
                    {
                        opacity:1,
                      y:0,
                     
                      duration:1,
                      ease:"power3.out"
        
                    }
                );
      gsap.to(".star",{
      x: () => gsap.utils.random(-30, 30),
        y: () => gsap.utils.random(-30, 30),
        opacity: () => gsap.utils.random(0.5, 1),
        duration: () => gsap.utils.random(2, 5),
        repeat:-1,

        ease: "sine.inOut",
         yoyo: true,
      stagger: 0.1,
      });
      gsap.fromTo(".astro",{
        y:-30,
      },
      {
        y:0,
      duration:2,
        repeat:-1,
        yoyo:true,
        ease:'sine.inOut'

      }


      );
      gsap.fromTo("#home",{
        opacity:0
      },
      {
        opacity:1,
        duration:3,
      }
    )
   gsap.utils.toArray(".skill").forEach((skills, i, arr) => {
  let total = arr.length; // number of skills
  let angle = (360 / total) * i; // even spacing
  let radius = 180; // orbit radius

  // Place each skill around the circle
  gsap.set(skills, {
    x: Math.cos((angle * Math.PI) / 180) * radius,
    y: Math.sin((angle * Math.PI) / 180) * radius,
  });

  // Make each skill spin on its own axis
  // gsap.to(skills, {
  //   rotation: 360,
  //   transformOrigin: "center center",
  //   duration: 5,
  //   ease: "linear",
  //   repeat: -1,
  // });
});

// Make all skills orbit around center
gsap.to(".orbit", {
  rotation: 360,
  transformOrigin: "center center",
  duration: 20,
  ease: "linear",
  repeat: -1,
});
gsap.fromTo(
  ".project",
  {
    opacity:0,
    y:50,
    scale:0.9,
  },
  {
    opacity:1,
    scale:1,
    duration:1,
    y:0,
    ease:'power3.Out',
    stagger:0.3,
    scrollTrigger: {
        trigger: "#project",
        start: "top 70%", // animation starts when section is 70% visible
      },
  }

)


   },[])
  
  return (
    <div className='bg-[radial-gradient(circle_at_center,_#000000,_#0a0a0a,_#111111,_#1a1a1a)]> text-white min-h-screen overflow-hidden '>
      <div className="fixed w-full h-full top-0 left-0">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className="star absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
               opacity: Math.random(),
            }}
          />
        ))}
      </div>
      <div className="navbar w-full h-30px bg-transparent flex items-center justify-between px-20 py-5 text relative  font-medium">
        <a href="#home" className='menu-items'ref={(ele)=>(menuItemref.current[0]=ele)}>Home</a>
        <a href="#about" className='menu-items'ref={(ele)=>(menuItemref.current[1]=ele)}>About</a>
        <a href="#project" className='menu-items'ref={(ele)=>(menuItemref.current[2]=ele)}>Project</a>
        <a href="#skill" className='menu-items'ref={(ele)=>(menuItemref.current[3]=ele)}>Skills</a>
        <a href="#contact" className='menu-items'ref={(ele)=>(menuItemref.current[4]=ele)}>Contact</a>
      

      </div>
         <div  className='absolute w-full h-[1px] bg-[#ffffff]'></div>
         <div className="flex items-center w-full h-screen justify-center ">
          <div className='home flex flex-col gap-10 ' id='home'>
            <h1 className='text-6xl tracking-wide'> Hi,I am Shreya Shashwat </h1>
             <p className='text-2xl tracking-wide text-center'>Welcome to my Spaceship || Let's Explore together</p>
            
          </div>
          <img src="home.webp" alt="" className='astro' />
         
        
         </div>
         <div className="about  h-screen flex flex-col items-center px-60 text-center" id='about'>
            <h2 className="text-4xl font-bold mb-10">About Me</h2>
            <p className=' mb-4'>I’m currently an Electrical Engineering student at MNNIT.
            Passionate about designing and building unique unmanned systems (ULS) and exploring how technology can solve real-world problems.
            Always curious to learn, experiment, and push boundaries in electronics, robotics, and system design.</p>
            <p>I’ve solved 200+ DSA problems, built several mini projects, and explored the MERN stack (MongoDB, Express, React, Node.js) along with GSAP to bring smooth animations to life.

When I’m not debugging code, I’m usually experimenting with new technologies, improving my problem-solving skills, or brainstorming project ideas. My goal is to build scalable, user-friendly applications that not only work well but also feel great to use.</p>
         </div>
         <div className='flex flex-col items-center mt-20 h-screen'>
         <h2 className="text-5xl font-bold tracking-wide mb-14 ">Project</h2>
         <div className='project flex flex-wrap gap-10' id='project'>
           
           <Cards name="Netflix Clone" skills={["React","Firebase","CSS","Html","Javascript"]} status="Completed"/>
           <Cards name="PlaylistMaker" skills={["React","CSS","Html","Javascript","NodeJS" , "MongoDb","Express Js"]} status="Inprogess"/>
           <Cards name="Weather App" skills={["React","OpenApi","CSS","Html","Javascript"]} status="Completed"/>
          
           
         </div>
         </div>
         <div className="skills h-screen flex items-center justify-center" id="skill">
          <div className="orbit relative w-[400px] h-[400px] rounded-full flex items-center justify-center border border-gray-500 ">
              <div class="absolute text-2xl z-10 center">👩‍🚀 Me</div>
              <div class="skill">⚛️ React</div>
              <div class="skill">🎨 Tailwind</div>
              <div class="skill">⚡ JS</div>
              <div class="skill">🌙 Next.js</div>
              <div class="skill">📦 Node.js</div>
              <div class="skill">🛰️ Git</div>
            </div>

         </div>
         <div className="contact" id="contact">
           <section className="h-screen flex flex-col items-center justify-center">
        <h2 className="text-4xl font-bold mb-4">Contact Me</h2>
        <p className="text-gray-300">📧 shreya@example.com</p>
        <p className="text-gray-300"> www.linkedin.com/in/shreya-shashwat-abb892323</p>
        <p className="text-gray-300"></p>
        <p className="text-gray-300"></p>
      </section>

         </div>


      
      
    </div>
  )
}

export default App
