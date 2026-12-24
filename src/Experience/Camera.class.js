import gsap from "gsap";
import * as THREE from 'three'
import Experience from './Experience.class'

export default class Camera
{
    constructor()
    {
        this.experience = new Experience(); 
        this.sizes = this.experience.sizes;
        this.scene = this.experience.scene;
        this.canvas = this.experience.canvas; 

        this.setInstance(); 
        

    }
    setInstance()
    {
        // regular screens
        this.instance = new THREE.PerspectiveCamera(75, this.sizes.width / this.sizes.height, 0.01 , 100); 
        this.instance.position.set(-4, 6.5, 10);
        this.scene.add(this.instance)
        this.initialCameraY = this.instance.position.y;

 




        //animation
        gsap.from(this.instance.position, {
        x: 1.5,
        z: 1.4,
        duration: 1.2

})


    }


      resize()
      {

        this.instance.aspect = this.sizes.width / this.sizes.height; 
        this.instance.updateProjectionMatrix()
        // console.log('resized')

    }

    scrollYFunc()
    {
        const targetY = this.initialCameraY-(scrollY / this.sizes.height) * 8
        this.instance.position.y = THREE.MathUtils.lerp(
        this.instance.position.y , 
        targetY,
        0.05
    )
    }
}