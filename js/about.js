
const background = document.querySelector("#parent-container")
const input =document.querySelector("#input")

const message =document.querySelector("#message")
// message.style .color = "black"

const subscrib = document.querySelector("#subscribed")
subscrib.addEventListener('click', (e)=>{
  e.preventDefault()
  const inputValue = input.value
  if(input === "") {
    message.textContent = "please subscribe for more"
    return
  }
   if(input === inputValue){
     message.textContent = "Thanks for Subscribing"
     return
  }
//  input.reset()
})

const images = document.querySelector("#contimg")
images.addEventListener('click', () =>{
  window.location.href =  "gallary.html"
})