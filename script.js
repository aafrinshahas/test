const inputbox = document.getElementById('inputbox')
const playarea = document.querySelector('.playarea');
const target = document.getElementById('target');
const reactiontable = document.getElementById('reactiontable')
const mouseclicktable = document.getElementById('mouseclicktable')
const addinterval = document.querySelector('.interval')
let score = 0;//mouse click
let gameStart = false; //by defaulut
let startTimer = 0;
let timer = null;
let reaction = 0
var time = ''

// let intervalTimer = ''

//get user entered value
// inputbox.addEventListener('change', ()=>{
// let result = inputbox.value
// console.log(result)

// })
console.log(`input box value ${inputbox}`)

addinterval.addEventListener('click', ()=>{
  time = Number(inputbox.value);
})

console.log(time)

function startGame(){
    if(gameStart) return
    gameStart = true
   showTarget()
   console.log('clicked')
}

function showTarget(){
 const maxX = playarea.clientWidth - 40;
const maxY = playarea.clientHeight - 40;
    //find x and y axis
   const x = Math.random() * maxX;
const y = Math.random() * maxY;

console.log(x, y)
    target.style.left = `${x}px`
    target.style.right = `${y}px`
    target.style.display = 'block'
    //set timer
    startTimer = Date.now()//generate random time
    console.log(startTimer)

    //setinterval
 if (timer !== null) clearTimeout(timer);
    timer = setTimeout(()=>{
      
        if(target){
            // score++
            console.log(score)
            // target.style.display = 'none'
            showTarget()
        }

    }, time)//need to set this timer value based on inputbox
}

target.addEventListener('click', ()=>{
    var reactionTime = Date.now() - startTimer;//get reaction here
    reactionTime += reactionTime
    const convertvalue = Math.floor(reactionTime / 1000)
    const res = Math.floor(convertvalue)
    console.log(`converted ${reactionTime}`)
   console.log(reactionTime)
    reactiontable.innerHTML += `
   <tbody>
   <tr>${convertvalue}<td></td></tr>
   </tbody>
   `
   
    score++;

    mouseclicktable.innerHTML +=`
     <tbody>
   <tr>${score}<td></td></tr>
   </tbody>
    `
showTarget()

})



function pauseGame(){
clearTimeout(timer);
score = 0;
gameStart = false; 
startTimer = 0;
 target.style.display = 'none'
}


function reset(){
    console.log('rest')
    clearTimeout(timer);
    inputbox.value = ''
 score = 0;
gameStart = false; 
startTimer = 0;
target.style.display = 'none'
    reactiontable.innerHTML = `
                        <thead>
                        <tr><th>Reaction Time</th></tr>
                    </thead>
  <tbody>
   <tr>${reaction}<td></td></tr>
   </tbody>
   `

    mouseclicktable.innerHTML =`
          <thead>
                        <tr><th>Mouse Click</th></tr>
                    </thead>
  <tbody>
   <tr>${score}<td></td></tr>
   </tbody>
    `
}
