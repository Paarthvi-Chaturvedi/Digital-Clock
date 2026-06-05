const rightEl = document.getElementById("right-el")
const leftEl = document.getElementById("left-el")


function renderTime(){
const dateEl = new Date()
const year = dateEl.getFullYear()
const month = String(dateEl.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
const day = String(dateEl.getDate()).padStart(2, '0');
const hours = dateEl.getHours()
const minutes = dateEl.getMinutes()
const seconds = dateEl.getSeconds()
const dayName = dateEl.toLocaleDateString('en-US', { weekday: 'long' });


//Date Element
leftEl.innerHTML = ''
const dateH3 = document.createElement('h3')
dateH3.textContent =`${year}-${month}-${day} ${dayName}`
leftEl.appendChild(dateH3)

//timeElement
rightEl.innerHTML= ''
const timeH1 = document.createElement('h1')
timeH1.textContent = `${hours}:${minutes}:${seconds}`
rightEl.appendChild(timeH1)
     

}

renderTime()

setInterval(renderTime, 1000)