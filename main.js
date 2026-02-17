setInterval(function(){
    let time = new Date()

console.log(time)

let hour = time.getHours()

let minute = time.getMinutes()

let seconds = time.getSeconds()

let h2 = document.querySelector('h2')

let h1 = document.querySelector('h1')

let h3 = document.querySelector('h3')

    h2.textContent = `${hour}`

    h1.textContent = `${minute}`

    h3.textContent = `${seconds}`

}, 1000)