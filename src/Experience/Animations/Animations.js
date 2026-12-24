
import *as THREE from 'three'
import Experience from '../Experience.class';

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger)

export default class Animations {

    constructor()
    {
        this.experience = new Experience()

        this.camera = this.experience.camera.instance
        this.projectcardScrollAnimation()
        this.heroContentAnimation()
        this.desktopMovement(this.camera)
    }







 geomatriesAnimations(model )
{

 
    let isAnimate = false //flag

    window.addEventListener('mousemove', (e)=>{
    
    //animations 

 if(isAnimate || !model) return; //flag to eliminate wasting performnce  
    isAnimate = true
   const cube = model.getObjectByName('Cube')
   const cone = model.getObjectByName('Cone')
   const donat = model.getObjectByName('Donut')

   const arrayOfMeshes = [cube, cone, donat]
  arrayOfMeshes.forEach(mesh => {

      if(mesh){

        gsap.to(mesh.rotation, {
           z:'random(-3, 3)',
           y: 'random(-6 , 6)',
           x:'random(-2 , 2)', 
        duration: 3,
        repeat: -1,
        repeatRefresh : true,
         yoyo: true,
        ease: 'sine.inOut',
        overwrite: true
        }
    )
    gsap.to(mesh.position, {

        y: mesh.position.y  + gsap.utils.random(0.2 , 0.6),
        duration: 1.4,
        overwrite: true

    })

    
    }else {
        return;
    }
  });

})

}


projectcardScrollAnimation ()
{
    const projectCards = document.querySelectorAll('.project-card')
    gsap.fromTo(projectCards, {
    x: -150,
    y: 50, 
    rotationY: 2,
    scale: 0.8,
    opacity: 0,
},{
    x:0 , 
    y:0,
    rotationY: 0,
    scale:1,
    opacity: 1,
    transformPerspective: 1000,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.project-card',
        start: 'top 90%',
        end: 'center center',
        scrub: 2
    }
})

}

heroContentAnimation()
{
    const heroContent = document.querySelectorAll('.hero-content > *')
    gsap.from(heroContent , {
    y:50 , 
    opacity: 0, 
    filter: 'blur(8px)',
    duration: 1.6,
    stagger: 0.4,
    delay: 0.5,
    ease: 'power4.out'
})

}


desktopMovement(camera)
{

    gsap.timeline(
        {
            scrollTrigger:
            {
                start: 154,
                end:600,
                scrub: 2,
                duration: 2,
                ease: 'none'
            }
        }
    ).to(camera.position, {z: 13, x: -50})
    .to(camera.rotation, {y:2.4,
        ease: 'none'

    }, '<')
    
}

}




