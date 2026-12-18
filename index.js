/*
1 meter = 3.281 feet
1 liter = 0.264 gallonasd
1 kilogram = 2.204 pound
*/

const inputEl = document.querySelector("input")
const buttonEl = document.querySelector("button")
const lengthEl = document.querySelector(".length")
const volumeEl = document.querySelector(".volume")
const massEl = document.querySelector(".mass")

buttonEl.addEventListener("click", function () {
    let number = inputEl.value
    let feet = (number * 3.28084).toFixed(3)
    let meter = (number * 0.3048).toFixed(3)
    let liters = (number * 3.78541).toFixed(3)
    let gallons = (number * 0.264172).toFixed(3)
    let kilos = (number * 0.453592).toFixed(3)
    let pounds = (number * 2.20462).toFixed(3)

    lengthEl.innerHTML = `${number} meters = ${feet} feet | ${number} feet = ${meter} meters`
    volumeEl.innerHTML = `${number} liters = ${liters} gallons | ${number} gallons = ${gallons} liters`
    massEl.innerHTML = `${number} kilos = ${kilos} pounds | ${number} pounds = ${pounds} kilos`
})
