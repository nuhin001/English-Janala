
// login button
document.getElementById("get-started-btn").addEventListener("click" ,function(event){

    event.preventDefault();

    const pinNumber = document.getElementById("pin").value;
    console.log(pinNumber);

    convertedPin = parseInt(pinNumber);

    if( convertedPin === 1234){
        window.location.href = "./main.html"

    }else{
        alert("Pin is not valid");
    }

});