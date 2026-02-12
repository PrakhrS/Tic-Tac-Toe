let boxes = document.querySelectorAll(".box")
let resetBtn = document.querySelector('.reset-btn')
let msgContainer = document.querySelector('.msg-container')
let msg = document.querySelector('#msg')

let turn0 = true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

const resetGame = () =>{
    turn0 = true
    msgContainer.style.display = 'none'
    for(let box of boxes){
        box.disabled = false
        box.innerText = ""
    }
    
}
resetBtn.addEventListener("click", resetGame)

let count = 0;
boxes.forEach((box) => {
    box.addEventListener("click", () =>{
        if(turn0){
            box.innerText = "O"
            turn0 = false
            box.style.color = "red"
            count++
        }else{
            box.innerText = "X"
            turn0 = true
            box.style.color = "green"
            count++
        }
        box.disabled = true
        checkWinner()
    })
})

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`
    msgContainer.style.display = 'block'
}


const checkWinner = () => {
            for(let pattern of winPatterns){
                let pos1Val = boxes[pattern[0]].innerText;
                let pos2Val = boxes[pattern[1]].innerText;
                let pos3Val = boxes[pattern[2]].innerText;


                if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
                    if(pos1Val === pos2Val && pos2Val === pos3Val){
                        showWinner(pos1Val)
                        for(let box of boxes){
                            box.disabled = true
                        }
                    } else if(count === 9){
                        msg.innerText = "Draw"
                        msgContainer.style.display = 'block'
                    }
                }
            }
        }



