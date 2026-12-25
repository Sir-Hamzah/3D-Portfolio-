import * as THREE from 'three'; 

import Experience from '../Experience.class';

export default class desktopModel{

    constructor()
    {
        this.experience = new Experience(); 
        this.scene = this.experience.scene
        this.resourceLoader = this.experience.resourceLoader
        this.resource = this.resourceLoader.items.desktopModel
        this.time = this.experience.time


        this.setModel(this.time , 'time')
        this.setAnimation()
        this.experience.allAnimations.geomatriesAnimations(this.model);
        this.experience.allAnimations.desktopMovement(this.resource.scene)
        
    }


    setModel()
    {
        this.model = this.resource.scene

        this.model.scale.set(5,4.52,5)
        this.scene.add(this.model)

        this.model.traverse((child)=>{
            if(child instanceof THREE.Mesh){
                child.castShadow = true
            }
        })
    }

    setAnimation()
    {
        this.animation = {}; 
        this.animation.mixer = new THREE.AnimationMixer(this.model);
        this.animation.actions = []

        this.resource.animations.forEach((clip) =>{
           const action = this.animation.mixer.clipAction(clip)
           action.play()
           this.animation.actions.push(action)
        })

    }

    update()
    {
        this.animation.mixer.update(this.time.delta * 0.004)
    }


    
}