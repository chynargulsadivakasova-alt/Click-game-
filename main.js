
    const clickBtn = document.getElementById('clickBtn');
    const clickCountSpan = document.getElementById('clickCount');
    const timeLeftSpan = document.getElementById('timeLeft');
    const resultMessage = document.getElementById('resultMessage');

    
    let clicks = 0;
    let timeLeft = 10; 

    clickBtn.onclick = function() {
    clicks++; 
    clickCountSpan.innerText = clicks; 
    };

    let countdown = setInterval(() => {
    timeLeft--; 
    timeLeftSpan.innerText = timeLeft; 


    if (timeLeft <= 0) {
    clearInterval(countdown);
    }
    }, 1000);

    setTimeout(() => {
    clickBtn.disabled = true; 

 
    result.innerText = `Игра окончена! Вы набрали ${clicks} кликов.`;
    }, 10000); 