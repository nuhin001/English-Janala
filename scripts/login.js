
// login button
document.getElementById("get-started-btn").addEventListener("click" ,function(event){

    event.preventDefault();

    const enterName = document.getElementById("name").value.trim();

    const pinNumber = document.getElementById("pin").value;
    console.log(pinNumber);

    // for name 
    if(!enterName){
        alert("please enter your name")
        return ;
    }

    convertedPin = parseInt(pinNumber);

    if( convertedPin === 1234){

        alert("Login sucessful! welcome + enterName");
        
        window.location.href = "./main.html"

    }else{
        alert("Pin is not valid");
    }

   
});