let timer = document.getElementById("timer")
let image = document.getElementById("image")
let count=10
let time = setInterval(function(){
    count--;
    timer.textContent="Timer: "+count;
    if(count<=3){
        timer.style.color='red'
    }
    if(count==0){
        image.src="https://t3.ftcdn.net/jpg/00/42/53/70/360_F_42537001_JMwYOwBmDJ4pXlkMNRUZl8LkZ7TYoa9x.jpg"
        clearInterval(time)
    }
},1000)