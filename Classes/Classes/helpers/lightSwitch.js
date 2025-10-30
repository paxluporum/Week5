export class LightSwitch {

    

    switchOn() {
    
        if(this.isLightOn) {
            console.log("Nope!")
        } else {
            this.isLightOn = true;
            console.log("On!")
        }

        
    }
    
    switchOff() {
        if(!this.isLightOn) {
            console.log("Not a chance!")
        } else { 
            this.isLightOn = false;
        console.log("Off!");
        }
    } 

}