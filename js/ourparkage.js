const blockground = document.querySelector("#patanal-container")
const herocontainer = document.querySelector("#hero")
const specialfoods = document.querySelector("#foods")
const riveractivity =document.querySelector("#river")
const second = document.querySelector("#second")
second.addEventListener('click',()=>{
  window.location.href ="vintage.html"
  
})
const waterland = document.querySelector("#waterland")
waterland.addEventListener('click',()=>{
  window.location.href ="card1.html"
  
})

const imgbutti = document.querySelector("#imgbutti")
imgbutti.addEventListener('click',()=>{
  window.location.href ="card2.html"
})

const apple = document.querySelector("#apple")
apple.addEventListener('click',()=>{
  window.location.href ="card3.html"
})

const pawpaw = document.querySelector("#pawpaw")
pawpaw.addEventListener('click',()=>{
  window.location.href ="card4.html"
})

const cardFive = document.querySelector("#cardFive")
cardFive.addEventListener('click',()=>{
  window.location.href ="card5.html"
})

const cardsix = document.querySelector("#cardsix")
cardsix.addEventListener('click',()=>{
  window.location.href ="card6.html"
})

const cardsev = document.querySelector("#cardsev")
cardsev.addEventListener('click',()=>{
  window.location.href ="card7.html"
})

const cardEight = document.querySelector("#cardEight")
cardEight.addEventListener('click',()=>{
  window.location.href ="card8.html"
  
})

 const leftAngle = document.querySelector("#left-angle")
const rightAngle = document.querySelector("#right-angle")
const settimers = 300
leftAngle.addEventListener("click", () =>{
  herocontainer.scrollLeft += settimers
})
rightAngle.addEventListener("click", () =>{
  herocontainer.scrollLeft -= settimers
})

const heroBox = [{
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
} 
]

heroBox.forEach((item) => {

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
    herocontainer.appendChild(divtag) 
})


const leftAngle1 = document.querySelector("#left-angle1")
const rightAngle1 = document.querySelector("#right-angle1")
const settimer = 300
leftAngle1.addEventListener("click", () =>{
  specialfoods.scrollLeft += settimer
})
rightAngle1.addEventListener("click", () =>{
  specialfoods.scrollLeft -= settimer
})

const foodsBox = [ 
{
image: "../asset/images/Rectangle 129 (5).png",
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
  image: "../asset/images/Rectangle 129 (6).png",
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
 image: "../asset/images/Rectangle 129 (7).png",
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
 image: "../asset/images/Rectangle 129 (8).png",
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
image: "../asset/images/Rectangle 129 (5).png",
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
  image: "../asset/images/Rectangle 129 (6).png",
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
} 
]

foodsBox.forEach((item) => {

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
    specialfoods.appendChild(divtag) 
})

const leftAngle2 = document.querySelector("#left-angle2")
const rightAngle2 = document.querySelector("#right-angle2")
const settime = 300
leftAngle2.addEventListener("click", () =>{
   riveractivity.scrollLeft += settime
})
rightAngle2.addEventListener("click", () =>{
   riveractivity.scrollLeft -= settime
})



const riverBox = [ 
{
image: "../asset/images/Rectangle 129 (10).png",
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
  image: "../asset/images/Rectangle 129 (11).png",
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
 image: "../asset/images/Rectangle 129 (9).png",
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
 image: "../asset/images/Rectangle 129 (4).png",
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
image: "../asset/images/Rectangle 129 (10).png",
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
  image: "../asset/images/Rectangle 129 (11).png",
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
} 
]

riverBox.forEach((item) => {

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
    riveractivity.appendChild(divtag) 
})
