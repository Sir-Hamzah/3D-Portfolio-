import EventEmitter from "./EventEmitter.class";

export default class Sizes extends EventEmitter
{
    constructor ()
    {
        super(); 

        this.width = window.innerWidth;
        this.height = window.innerHeight; 

        this.pixelRatio = Math.min(window.devicePixelRatio, 2); // devices pixels are between (2,3) and most of them are running with 2, (no big deal if more than 3); 

        window.addEventListener('resize', ()=>{
            this.width = window.innerWidth;
            this.height = window.innerHeight; 
            this.pixelRatio = Math.min(window.devicePixelRatio, 2); 

            this.trigger('resize')

        })
    }
}
