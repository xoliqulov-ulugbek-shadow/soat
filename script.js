// setInterval(() =>{
//     console.log("SalomBerma");
// }, 10);  // Har bir sekundda ishlidi.

// setTimeout(()=>{
//     console.log("Ha")
// }, 10)  // Bir marta ishlaydi.


function updateClock(){
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}
setInterval(updateClock, 1000);