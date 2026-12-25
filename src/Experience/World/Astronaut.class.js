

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