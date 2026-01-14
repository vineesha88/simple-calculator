let count=0;
let addition=document.getElementById("add");
let substraction=document.getElementById("minus");
let reset=document.getElementById("reset");
let counts=document.getElementById("display");
addition.addEventListener("click",function(){
    count++;
    counts.innerText=count;
});
substraction.addEventListener("click",function(){
    if(count>0){
        count--;
    }
    counts.innerText=count;
})
reset.addEventListener("click", function () {
    count = 0;
    counts.innerText = count;
});
