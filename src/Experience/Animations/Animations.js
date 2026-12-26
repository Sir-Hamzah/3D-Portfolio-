import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger)

ScrollTrigger.config({
            ignoreMobileResize:true
        })
export default class Animations {

    constructor()
    {
        // this.experience = new Experience()

        // this.camera = this.experience.camera.instance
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


//desktop animation

desktopMovement(model)
{
    if (!model) return

    let x, z, rotation

    if (window.innerWidth <= 768)
    {
        x = 30
        z = -8
        rotation = -1.5
    }
    else if (window.innerWidth <= 1024)
    {
        x = 40
        z = -10
        rotation = -2
    }
    else
    {
        x = 70
        z = -13
        rotation = -2.4
    }

    gsap.timeline({
        scrollTrigger: {
            trigger: '#hero',
            start: 'top -30%',
            end: 'bottom 20%',
            scrub: 1.5,
            
        }

        
    })

    .to(model.position, {
        x: x,
        z: z,
        ease: 'none'
    })

    .to(model.rotation, {
        y: rotation,
        ease: 'none'
    }, '<')
}





// astrunaut animation .. 

astronautAnimation(astronaut)
{
    console.log(astronaut, 'xx')
  let x,y,z; 
        if(window.innerWidth <= 768)
        {
            x = -7
            y = -9
            z=-2
        }
        else if(window.innerWidth <= 1024)
        {
            x = -5
            y =-6 
            z=1

        }else{
            x = -5
            y = -7 
            z=-2
        }
     ScrollTrigger.create({
                x: -8 , 
                y: -19,
                z:-2,
                duration: 2,
                ease:'power2.out',
                
                    trigger: "#about",
                    start: 'top 75%',
                    endTrigger: '.project-container',
                    end: 'top 80%',
                    onEnter: ()=> gsap.to(astronaut.position, {x , y , z,
                         duration: 1 ,
                          overwrite: 'auto' ,
                           ease:'power3.out'})
                           ,
                    onLeave: ()=> gsap.to(astronaut.position , 
                        {
                        x: 50 , y:24 , z: -2, 
                        duration: 1 , 
                        overwrite: 'auto',
                         ease: 'power2.inOut'}),
                    onEnterBack: ()=> gsap.to(astronaut.position,
                         {x, y  , z, 
                        duration: 1 , 
                        overwrite: 'auto' ,
                        ease:'power3.out'}),
                    onLeaveBack: ()=> gsap.to(astronaut.position , 
                        {
                        x: -50,y: -24 ,
                         duration: 1 , 
                         overwrite: 'auto' ,
                         ease: 'power2.inOut'
                        } ),

                   
                
            }
        )}



        }// end of the class
