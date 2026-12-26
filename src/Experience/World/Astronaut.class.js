

import * as THREE from 'three'
import Experience from '../Experience.class.js'
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger)


export default class Astronaut
{
    constructor()
    {
        this.experience = new Experience(); 


        this.scene = this.experience.scene
        this.resourceLoader = this.experience.resourceLoader
        this.resource = this.resourceLoader.items.astronaut
        this.time = this.experience.time

        
        this.setModel(this.time , 'time');
        this.setAnimation()

        this.experience.allAnimations.astronautAnimation(this.resource.scene)

    }

    setModel()
    {
        this.model = this.resource.scene
        if(window.innerWidth<=768)
        {
            this.model?.position.set(-4,-12,-8);
        }
        else if(window.innerWidth<= 1024)
        {
                        this.model?.position.set(-11,-25,-8);

        }else {
                                    this.model?.position.set(-11,-25,-8);

        }
        this.scene.add(this.model)
    }


    setAnimation()
    {
        this.animation = {}; 

        this.animation.mixer = new THREE.AnimationMixer(this.model);
        this.animation.action = this.animation.mixer.clipAction(this.resource.animations[2]);
        // this.animation.action.setLoop(THREE.LoopOnce);
        this.animation.action.clampWhenFinished = true
        this.animation.action.play()
   
    }

    update()
    {
        if(this.animation?.mixer)
        this.animation.mixer.update(Math.min(this.time.delta * 0.001))

    }



}