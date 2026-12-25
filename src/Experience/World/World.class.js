
import Experience from "../Experience.class";
import Environment from "./Environment.class";
import Desktop from'./Desktop.class'
import Astronaut from "./Astronaut.class.js";
export default class World
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resourceLoader = this.experience.resourceLoader; 

        this.resourceLoader.on('ready', ()=>
        {
            this.desktop = new Desktop()
            this.astronaut = new Astronaut()
            this.environment = new Environment()

            this.experience.resizeMethod()
        })

    }


    update()
    {
        if(this.desktop ){
            this.desktop.update()
        }
         if(this.astronaut){
            this.astronaut.update()
        }
        
    }
}