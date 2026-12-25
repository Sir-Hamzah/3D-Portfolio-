import * as THREE from 'three'
import Time from "./Utils/Time.class";
import Sizes from "./Utils/Sizes.class.js";
import Camera from './Camera.class.js';
import Renderer from './Renderer.class.js';
import sources from '../sources.js';
import ResourceLoader from './Utils/ResourceLoader.class.js';
import World from './World/World.class.js';
import Animations from './Animations/Animations.js';
import  resizeModels  from '../Experience/ResponsiveModels/responsiveModesl.js'

let instance = null; 
export default class Experience
{

    constructor(canvas)
    {

        if(instance){
            return instance
        }

        instance = this; 

        this.canvas = canvas; 


        //setup 

        this.time = new Time(); 
        this.sizes = new Sizes()
        this.scene = new THREE.Scene();
        this.camera = new Camera()
        this.renderer = new Renderer(); 
        this.resourceLoader = new ResourceLoader(sources)
        this.world = new World()
        this.allAnimations = new Animations(); 
        
        this.sizes.on('resize', ()=>{
            this.resizeMethod()
        })

        this.time.on('tick', ()=>{
            this.update()
        })

    }


    resizeMethod()
    {
        this.camera.resize()
        this.renderer.resize()
        resizeModels(this.world.desktop?.model, this.world.astronaut?.model)
    }

    update()
    {
        this.camera.scrollYFunc()
        this.world.update()
        this.renderer.update()
        
    }
}