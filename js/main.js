 const background = document.querySelector("#parent-container")
 const signin = document.querySelector("#siginBtn")
 const signinform = document.querySelector("#signin")
 const logform = document.querySelector("#login")
 const  sign = document.querySelector("#toLog")
 const log = document.querySelector("#toSign")

 const login = document.querySelector("#required-details")


 const closes = document.querySelector("#iconClose")
 closes.addEventListener('click', ()=>{
  signinform.style.display = "none"
  background.className = "none"
 })
 const closeit =document.querySelector("#iconCloses")
 closeit.addEventListener('click', (e) =>{
  e.preventDefault()
logform.style.display = "none"
background.className = "none"
signinform.style.display ="none"
 })


 signin.addEventListener("click", (e) => {
  e.preventDefault()

  
     signinform.style.display = "block"
  background.className = "fade"
  // para.style.display = ""
  
  
 })
  
   
const sinput = document.querySelector("#sinput")
const  namen = document.querySelector("#name")
const email = document.querySelector("#email")
const password = document.querySelector("#password")

const para = document.querySelector("#errorMessage")
para.style.color = "red"
para.textContent = ""

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

sinput.addEventListener("submit", (e) => {
    e.preventDefault();

    const NameValue = namen.value.trim();
    const emailValue = email.value.trim();
    // const passwordValue = password

    para.textContent = ""; 

    if (NameValue === "" || emailValue === "" || passwordValue === "") {
        para.textContent = "Please fill in all fields.";
        return;
    }

    if (!emailPattern.test(emailValue)) {
        para.textContent = "Please enter a valid email address.";
        return;
    }

    if (password) {
        para.textContent = "Password must be at least 6 characters.";
        return;
    }

        localStorage.setItem("userName", NameValue);
        localStorage.setItem("userEmail", emailPattern);
        localStorage.setItem("userPassword", password);

    para.textContent.display = "none"
    alert("Sign in successful!");
    sinput.reset();



});

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const errMessage=document.querySelector("#errMessage")
errMessage.style.color = "red"
errMessage.textContent = ""
login.addEventListener("click",(e) =>{
  e.preventDefault()

  const emailValue = email.value.trim();
     const passwordValue = password

     if (!emailRegex.test(emailValue)) {
        para.textContent = "Please enter a valid email address.";
        return;
    }

    if (password) {
        para.textContent = "Password must be at least 6 characters.";
        return;
    }

        localStorage.setItem("userName", nameValue);
        localStorage.setItem("userEmail", emailRegex);
        localStorage.setItem("userPassword", password);

    para.textContent.display = "none"
    alert("login in successful!");
    login.reset();

   
 

 } )

   sign.addEventListener('click', () =>{
    logform.style.display = "block"
    background.className = "fade"
   })
  
//  log.addEventListener("click",() =>{
//  window.location.href ="profile.html"

//  } )

 log.addEventListener('click',()=>{
      window.location.href ="profile.html"
    })
 
const emptyContainer = document.querySelector("#empty")
const elementcontainer = document.querySelector("#element")



// function change(){
//   document.getElementById("#hamburger").onclick = () =>{
//     nav-bar
//   }
// }

 const navBar = document.querySelector("#nav-bar")
 const hamburger = document.querySelector("#hamburger")
 const closeNav = document.querySelector("#close-nav")
  const signInBtn = document.querySelector(".btn")

hamburger.addEventListener("click", () => {
  navBar.classList.toggle("show");
  signInBtn.classList.toggle("show");
  hamburger.style.display = "none";
})

closeNav.addEventListener("click", () => {
  navBar.classList.remove("show");
  signInBtn.classList.remove("show");
  hamburger.style.display = "flex";
})




 const input = document.querySelector(".form")
const store = JSON.parse(localStorage.getItem("input")) || []
input .addEventListener("submit",(e)=>{
e.preventDefault()

const location = document.querySelector("#location").value
 const guest = document.querySelector("#guests").value
 const date = document.querySelector("#date").value

 const guestData ={location,guest,date}
 store.push(guestData)

 localStorage.setItem("input", JSON.stringify(store))

})


const imgBox = [{
image: "../asset/images/way.png",
title: "Alaska: Westminster to Greenwich River Thames",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"
},
{
  image: "../asset/images/beach.png",
title: "Alaska: Vintage Double Decker Bus Tour & Thames ",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"
} ,
{
 image: "../asset/images/water.png",
title: "Alaska: Magic of London Tour with Afternoon Tea at  ",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"  
},
{
 image: "../asset/images/grases.png",
title: "Alaska: Magic of London Tour with Afternoon Tea at  ",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"  
}
]

imgBox.forEach((item) => {

  const divtag = document.createElement("div")
  divtag.classList.add("boxcontainer")

  const images = document.createElement("img")
  images.src= item.image
  images.className = "images"

  const title = document.createElement("h2")
  title.textContent = item.title
  title.className = "header"

  const durationBox = document.createElement("div")
  const icon1 = document.createElement("i")
  icon1.className = item.icon1
  const duration = document.createElement("span")
  duration.textContent = item.duration
  durationBox.appendChild(icon1)
  durationBox.appendChild(duration)
  durationBox.className = "duration"

  const transportBox = document.createElement("div")
  const icon2 =document.createElement("i")
  icon2.className = item.icon2
  const transport = document.createElement("span")
  transport.textContent = item.transport
  transportBox.appendChild(icon2)
  transportBox.appendChild(transport)
  transportBox.className = "transport"

  const planBox = document.createElement("div")
  const icon3 = document.createElement("i")
  icon3.className = item.icon3
  const plan = document.createElement("span")
  plan.textContent = item.plan
  planBox.appendChild(icon3)
  planBox.appendChild(plan)
  planBox.className = "plan"

   const boader = document.createElement("div")
   boader.className = "boader"

   const boxborder = document.createElement("div")
   boxborder.classList.add("boxborder")


   const ratingcontainer = document.createElement("div")
   ratingcontainer.className = "ratingcontainer"

    let countView = parseInt(item.view)

    const rating = document.createElement("p")
    for(let i = 0; i < item.icon.length; i++){
      const star = document.createElement("i")
      star.className = item.icon[i]
      rating.appendChild(star)
    
      star.style.color ="whitesmoke"
      

      star.addEventListener("click", () => {

        if(star.style.color === "whitesmoke"){
          star.style.color = "yellow"; countView 
        }else{
          star.style.color =  "whitesmoke"; countView 
        }
        view.textContent = countView + " reviews"
      })
    }
  

    const view = document.createElement("span")
    view.textContent =  item.view
    view.className = "view"
    ratingcontainer.appendChild(rating) 
    ratingcontainer.appendChild(view)
    
  
    const pricecontainer = document.createElement("div")
    pricecontainer.className = "pricecontainer"
    const price = document.createElement("p")
    price.textContent = item.price
    price.className = "price"

    const per = document.createElement("span")
    per.textContent = item.per
    pricecontainer.append(price, per)
    
    per.className = "perperson"
    boxborder.appendChild(ratingcontainer)
    boxborder.appendChild(pricecontainer)

    divtag.appendChild(images)
    divtag.appendChild(title)
    divtag.appendChild(durationBox)
    divtag.appendChild(transportBox)
    divtag.appendChild(planBox)
    divtag.appendChild(boader)
    divtag.appendChild(boxborder)
    emptyContainer.appendChild(divtag)
  
    
})

const carocell = document.querySelector("#carocell")
const carocel = document.querySelector("#carocel")
const settimer = 200
carocell.addEventListener("click", () =>{
  elementcontainer.scrollLeft += settimer
})
carocel.addEventListener("click", () =>{
  elementcontainer.scrollLeft -= settimer
})
const card = [
  {
image: "../asset/images/way.png",
title: "Alaska: Westminster to Greenwich River Thames",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"
},
{
  image: "../asset/images/beach.png",
title: "Alaska: Vintage Double Decker Bus Tour & Thames ",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"
} ,
{
 image: "../asset/images/water.png",
title: "Alaska: Magic of London Tour with Afternoon Tea at  ",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"  
},
{
 image: "../asset/images/grases.png",
title: "Alaska: Magic of London Tour with Afternoon Tea at  ",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"  
},
{
image: "../asset/images/way.png",
title: "Alaska: Westminster to Greenwich River Thames",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"
},
{
  image: "../asset/images/beach.png",
title: "Alaska: Vintage Double Decker Bus Tour & Thames ",
icon1: "fa-regular fa-clock",
duration: "Duration 2 hours",
icon2: "fa-solid fa-car-side",
transport: "Transport Facility",
icon3: "fa-solid fa-user-group",
plan: "Family Plan",
icon: ["fa fa-star", "fa fa-star","fa fa-star","fa fa-star","fa fa-star",],
view: "584 reviews",
price: "$35.00",
per: "per person"
} ,
]

card.forEach((item) =>{

 const divtag = document.createElement("div")
  divtag.classList.add("boxcontainer")

  const images = document.createElement("img")
  images.src= item.image
  images.className = "images"

  const title = document.createElement("h2")
  title.textContent = item.title
  title.className = "header"

  const durationBox = document.createElement("div")
  const icon1 = document.createElement("i")
  icon1.className = item.icon1
  const duration = document.createElement("span")
  duration.textContent = item.duration
  durationBox.appendChild(icon1)
  durationBox.appendChild(duration)
  durationBox.className = "duration"

  const transportBox = document.createElement("div")
  const icon2 =document.createElement("i")
  icon2.className = item.icon2
  const transport = document.createElement("span")
  transport.textContent = item.transport
  transportBox.appendChild(icon2)
  transportBox.appendChild(transport)
  transportBox.className = "transport"

  const planBox = document.createElement("div")
  const icon3 = document.createElement("i")
  icon3.className = item.icon3
  const plan = document.createElement("span")
  plan.textContent = item.plan
  planBox.appendChild(icon3)
  planBox.appendChild(plan)
  planBox.className = "plan"

   const boader = document.createElement("div")
   boader.className = "boader"

   const boxborder = document.createElement("div")
   boxborder.className = "boxborder"

   const ratingcontainer = document.createElement("div")
   ratingcontainer.className = "ratingcontainer"
   
  let countView = parseInt(item.view)
  const rating = document.createElement("p")
  for(let i = 0; i < item.icon.length; i++){
    const star = document.createElement("i")
    star.className = item.icon[i]
    rating.appendChild(star)
  
    star.style.color ="whitesmoke"

    star.addEventListener("click",() =>{
    if(star.style.color === "whitesmoke"){
      star.style.color = "yellow"; countView ++
    }else{
      star.style.color =  "whitesmoke"; countView --
    }
    view.textContent = countView + " reviews"
  })
}
  

  const view = document.createElement("span")
  view.textContent =  item.view
  view.className = "view"
    ratingcontainer.appendChild(rating) 
    ratingcontainer.appendChild(view)
    
  
    const pricecontainer = document.createElement("div")
    pricecontainer.className = "pricecontainer"
  const price = document.createElement("p")
  price.textContent = item.price
  price.className = "price"

  const per = document.createElement("span")
  per.textContent = item.per
 pricecontainer.appendChild(price)
  pricecontainer.appendChild(per)
 per.className = "perperson"
 boxborder.appendChild(ratingcontainer) 
 boxborder.appendChild(pricecontainer)

divtag.appendChild(images)
divtag.appendChild(title)
divtag.appendChild(durationBox)
divtag.appendChild(transportBox)
divtag.appendChild(planBox)
divtag.appendChild(boader)
divtag.appendChild(boxborder)
elementcontainer.appendChild(divtag)
 })
 