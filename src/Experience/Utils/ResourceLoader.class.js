

import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import EventEmitter from './EventEmitter.class';

const dracoLoader = new DRACOLoader()
dracoLoader.setDecoderPath('/draco/')
export default class ResourceLoader extends EventEmitter
{
    constructor (sources)
    {
        super(); 

        this.sources = sources; 
        // to end loading and apply environment changes on each object {loop using traverse}
        this.items = {}; 
        this.toLoad = this.sources.length;
        this.loaded = 0 ; 

        this.setLoaders();
        this.startLoading(); 

    }


    setLoaders()
    {
        this.loaders = {}
        this.loaders.gltfLoader = new GLTFLoader();
       this.loaders.gltfLoader.setDRACOLoader(dracoLoader)
        this.loaders.textureLoader = new THREE.TextureLoader(); 
        this.loaders.cubeTextureLoader = new THREE.CubeTextureLoader()
    }

    startLoading()
    {
        for(const source of this.sources){
            switch(source.type){
                case "gltfModel":
                   
                         this.loaders.gltfLoader.load(
                        source.path,
                        (file)=>{
                            this.sourceLoaded(source,file)
                        },
                        undefined,
                        error=>{
                            console.error('faild to load the GLTF file', source);
                        this.trigger('error', [source , error])
                        }
                    )
                   
                    break; 
                case "texture":
                     
                        this.loaders.textureLoader.load(
                            source.path,
                            (file)=>{
                                this.sourceLoaded(source, file)
                            },
                            undefined,
                            error=>{
                                console.error('faild loaing texture loader')
                                this.trigger('error', [source , error])
                            }
                        )
                    
                        break;

                case "cubeTexture":
                     this.loaders.cubeTextureLoader.load(
                        source.path,
                        (file)=>{
                            this.sourceLoaded(source,file),
                            undefined,
                            error=>{
                                console.error('error loading Cube texture')
                                this.trigger('error', [source , error])
                            }
                        }
                     )

            }
        }
    }


      sourceLoaded(source , file)
    {

    
        this.items[source.name] = file ; 
        // console.log(this.items)
        this.loaded++ ; 
        if(this.loaded === this.toLoad){
            this.trigger('ready')
        }
    }
}