const background = document.querySelector("#patanal-container")

const emptyContainer = document.querySelector("#empty")
const elementcontainer = document.querySelector("#element")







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




 const carocells = document.querySelector("#carocells")
const carosel = document.querySelector("#carosel")
const settimers = 300
carocells.addEventListener("click", () =>{
  emptyContainer.scrollLeft += settimers
})
carosel.addEventListener("click", () =>{
  emptyContainer.scrollLeft -= settimers
})
const rolecard = [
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

rolecard.forEach((item) =>{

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
emptyContainer.appendChild(divtag)
 })