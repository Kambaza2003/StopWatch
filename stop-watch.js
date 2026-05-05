let [milliseconds, seconds, minutes, hours] = [0,0,0,0];
let timer = document.getElementById("timer");
let time = null;

function stopWatch(){
    milliseconds += 10;
    if (milliseconds === 1000){
        milliseconds = 0;
        seconds++;
            if (seconds === 60){
                seconds = 0;
                minutes++;
                if (minutes === 60){
                    minutes = 0;
                    hours++;
                }
            }
        }
    
    let ms = milliseconds;
    if(milliseconds < 10){
        ms = "00" + milliseconds;        
    } else if (milliseconds < 100){
        ms = "0" + milliseconds;
    } 
    let h = hours;
    if(hours < 10){
        h = "0" + hours;
    }
    let m = minutes;
    if(minutes < 10){
        m = "0" + minutes;
    }
    let s = seconds;
    if(seconds < 10){
        s = "0" + seconds;
    }

    timer.textContent = h + ": " + m + ": " + s + ": " + ms;
}
function watchStart(){
    if(time !== null){
        clearInterval(time);
    }
    time = setInterval(stopWatch, 10);
}
function watchStop(){
    clearInterval(time);
}
function watchReset(){
    clearInterval(time);
    [milliseconds,seconds, minutes, hours] = [0, 0, 0, 0];
    timer.textContent = "00:00:00:000";
}