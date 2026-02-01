let inputColor = document.getElementById("userColor")
let buttun = document.getElementById("applyBth")
let moodScreen = document.getElementById("sun-moon")



inputColor.addEventListener("input",()=>{
    document.getElementById("displayBox").style.backgroundColor = inputColor.value
}
   )


buttun.addEventListener('click',() => {
    if(inputColor.value === ""){
       alert("Enter color please");  
    }else{
        document.getElementById("displayBox").style.backgroundColor = inputColor.value
        inputColor.value = ""
    }
    } 
)





moodScreen.addEventListener('mousedown',()=> {
    
    
    if(inputColor.style.color == "black"){
        document.getElementById("img1").src = "./icons/Sun--Streamline-Plump.png"
        document.getElementById("body").style.backgroundColor = "black"
        inputColor.style.color = "red"
    }
    else{
        document.getElementById("img1").src = "./icons/Moon-Stars--Streamline-Plump.png"
        document.getElementById("body").style.backgroundColor = "white"
        inputColor.style.color = "black"
    }
})






