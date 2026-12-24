
import * as THREE from 'three'
import Experience from '../Experience.class.js'
export default class environment
{
    constructor()
    {
        this.experience = new Experience(); 
        this.scene = this.experience.scene
        this.resourceLoader = this.experience.resourceLoader

        this.setLights();
        this.setEnvironmentMap(); 


    }

    setLights()
    {
        
        this.ambientLight = new THREE.AmbientLight(0xffffff, 2.4)
        this.scene.add(this.ambientLight)

        this.directionalLight = new THREE.DirectionalLight(0xffffff, 1.8)
        this.directionalLight.castShadow = true
        this.directionalLight.shadow.mapSize.set(1024, 1024)
        this.directionalLight.shadow.camera.far = 15
        this.directionalLight.shadow.camera.left = - 7
        this.directionalLight.shadow.camera.top = 7
        this.directionalLight.shadow.camera.right = 7
        this.directionalLight.shadow.camera.bottom = - 7
        this.directionalLight.position.set(5, 5, 5)
        this.scene.add(this.directionalLight)


        this.purpuleDirectionalLight = new THREE.DirectionalLight(0xa855f7, 2); 
        this.purpuleDirectionalLight.castShadow = true 
        this.purpuleDirectionalLight.shadow.mapSize.set(1024,1024)
        this.purpuleDirectionalLight.position.set(2, 1.7 , 0);
        this.scene.add(this.purpuleDirectionalLight) 
    }

    setEnvironmentMap()
    {
        this.environmentMap = {}; 

        this.environmentMap.intensity = 0.4;
        this.environmentMap.texture = this.resourceLoader.items.environmentMapTexture
        // this.environmentMap.texture.colorSpace = THREE.SRGBColorSpace
        this.scene.environment = this.environmentMap.texture; 

        this.environmentMap.updateMaterial= ()=>
        {
            this.scene.traverse((child)=>{
                if(child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial)
                {
                    child.material.envMap = this.environmentMap.texture
                    child.material.envMapIntensity = this.environmentMap.intensity
                    child.material.needsUpdate = true
                }
            })
        }
        this.environmentMap.updateMaterial()
    }

    

}