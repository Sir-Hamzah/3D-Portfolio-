
import * as THREE from 'three'
import Experience from './Experience.class'

export default class Renderer
{
    constructor()
    {
        this.experience = new Experience(); 
        this.canvas = this.experience.canvas;
        this.camera = this.experience.camera;
        this.sizes = this.experience.sizes;
        this.scene = this.experience.scene; 


        this.setInstance()
    }
    setInstance()
    {
        this.instance = new THREE.WebGLRenderer(
            {
                canvas: this.canvas,
                antialias:true,
                logarithmicDepthBuffer: true, 
                alpha: true
            })
        
            this.instance.toneMapping = THREE.CineonToneMapping
            this.instance.toneMappingExposure = 1.75
            this.instance.shadowMap.enabled = true
            this.instance.shadowMap.type = THREE.PCFShadowMap
            this.instance.setSize(this.sizes.width, this.sizes.height)
            this.instance.setPixelRatio(Math.min(this.sizes.pixelRatio , 2))
    
    }

    resize()
    {
        this.instance.setSize(this.sizes.width , this.sizes.height);
        this.instance.setPixelRatio(Math.min(this.sizes.pixelRatio , 2))
    }

    update()
    {
        this.instance.render(this.scene , this.camera.instance)
    }


}