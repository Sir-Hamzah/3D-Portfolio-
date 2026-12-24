import EventEmitter from "./EventEmitter.class";


export default class Time extends EventEmitter
{
    constructor()
    {
        super()
        console.log(' this has been initiated'); 

        this.start =  Date.now(); 
        this.current = this.start; 
        this.elapsed = 0; 
        this.delta = 16; //regular frame rate

        window.requestAnimationFrame(()=>{
            this.tick()
        })
    }

    tick()
    {
        const currentTime = Date.now(); 
        this.delta = currentTime - this.current
        this.current = currentTime; 
        this.elapsed = this.current - this.start
        this.trigger('tick')
        window.requestAnimationFrame(()=>{
            this.tick()
        })
    }
}