
const toggleCont= document.querySelector(".toggle-mover")
const toggleChanger= document.querySelector(".change-toggle")

toggleChanger.addEventListener("click", (e)=>{
    e.preventDefault();
    if(toggleChanger.dataset.current === "login")
    {    
        toggleCont.style.width="100%";
        setTimeout(()=> {
            toggleCont.style.width="50%";
            toggleCont.style.left= "50%";
            toggleChanger.textContent= "Login";
        }, 500)
        toggleChanger.dataset.current = "register";
    }
    else 
        {  
            toggleCont.style.left= "100%";
            toggleCont.style.width= "0%";
            toggleChanger.textContent= "";
        setTimeout(()=> {
            toggleCont.style.left= "0%";
        }, 300)
        setTimeout(()=> {
            toggleCont.style.width= "50%";
            toggleChanger.textContent= "Register";
        }, 900)
        // setTimeout(()=> {
        // }, 500)
        toggleChanger.dataset.current = "login"
     }
})