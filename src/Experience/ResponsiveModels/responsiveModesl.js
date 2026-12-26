export default function resizeModels(desktop , astronaut)
{
 
    const width = window.innerWidth

   
    if(width <= 768)
    {
        desktop?.scale.setScalar(3)
        // desktop?.position.set(-2,1,2);


        astronaut?.scale.setScalar(2.5)
        // astronaut?.position.set(-2,-12,-8);

        // reocket?.scale.setScalar(0.7)
    }
     else if(width <= 1024)
    {
        desktop?.scale.setScalar(3)
        // desktop?.position.set(-1,0,0);

        astronaut?.scale.setScalar(3);
        // astronaut?.position.set(-11,-25,-8);

        // reocket?.scale.setScalar(0.7)
    }
    else{
     
            desktop?.scale.set(5,4.52,5)
            // desktop?.position.set(2,0,0);

            astronaut?.scale.setScalar(4);
            // astronaut?.position.set(-11,-25,-8);

        // reocket?.scale.setScalar(0.7)
    
    }

    
}