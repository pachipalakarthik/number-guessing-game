/*const minnum=1;
const maxnum=100;
const answer=Math.floor(Math.random()*(maxnum-minnum+1))+minnum;

let attempts=0;
let guess;
let running=true;

while(running)
{
    guess=window.prompt(`guess a number between ${minnum}-${maxnum}`);
    guess=Number(guess);

    if(isNaN(guess))
    {
        window.alert("please enter a valid number");
    }
    else if(guess<minnum|| guess>maxnum)
    {
        window.alert("please enter a vallid number");

    }
    else{
        attempts++;
        if(guess<answer)
        {
            window.alert("To low! try again");
        }
        else if(guess>answer)
        {
            window.alert("Too high! try again");
        }
        else{
            window.alert(`Correct the answer was ${answer}. it took you ${attempts}`);
            running=false;
        }

    }
}*/
const minnum=1;
const maxnum=100;
let answer=Math.floor(Math.random()*(maxnum-minnum+1))+minnum;
let gameOver=false;


let attempts=0;

function guessNum(event){

    event.preventDefault();
    if (gameOver) return;

    const input = document.getElementById("textBox");
    const userGuess = parseInt(input.value);
    const yourGuess = document.getElementById("yourGuess");

    if (isNaN(userGuess) || userGuess < minnum || userGuess > maxnum) {
        yourGuess.textContent = "⚠️ Please enter a valid number between 1 and 100.";
        return;
    }

    attempts++;

    if (userGuess === answer) {
        yourGuess.textContent = `🎉 Correct! The number was ${answer}. You guessed it in ${attempts} attempts.`;
        input.disabled = true;
        document.getElementById("Myguess").disabled = true;
        gameOver = true;
    } else if (userGuess > answer) {
        yourGuess.textContent = ` Too High! Attempts: ${attempts}`;
    } else {
        yourGuess.textContent = ` Too Low! Attempts: ${attempts}`;
    }

    input.value = ""; // Clear input after every guess
       
    
}
