
import Experience from "../Experience.class";
import Environment from "./Environment.class";
import Desktop from'./Desktop.class'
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
            this.environment = new Environment()
        })

    }


    update()
    {
        if(this.desktop)
            this.desktop.update()
            
        
    }
}