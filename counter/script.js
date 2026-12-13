document.addEventListener("readystatechange",(event)=>{
    if(event.target.readyState ==="complete"){
       
        initApp();
    }
})

const initApp=()=>{
    const min = document.getElementById("min");
    const count = document.getElementById("count");
    const plus = document.getElementById("plus");
    let counter = 0;
    
    min.addEventListener("click",()=>{
        if(counter>0){
            counter--;
            count.textContent = counter;
        }
    });
    
    plus.addEventListener("click",()=>{
        counter++;
        count.textContent = counter;
    });
    
}