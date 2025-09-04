const profilecontainer = document.querySelector("#profile-container")
const tableContainer = document.querySelector("#table-container")
const formcontainer = document.querySelector("#form")

const person =document.querySelector("#information")
person.addEventListener("click",(e) =>{
  e.preventDefault()
tableContainer.style.display = "block"
person.className = "active"
activebtn.className = "none"
form.style.display = "none"
})

// const profileInfor = document.querySelector("#active")
// profileInfor.addEventListener("click", (e) =>{
//   e.preventDefault()
// formcontainer.style.display ="block"
// profileInfor.className = "active"
// })

const paraError = document.querySelector("#paraError")
paraError.style.color = "red"
paraError.textContent = ""

const saveBtnOne = document.querySelector("#saveBtn1")
const saveBtnTwo = document.querySelector("#saveBtn2")

saveBtnOne.addEventListener('submit',(e)=>{
  e.preventDefault()
  if(profileName === ""){
    paraError.textContent ="please this form can't be empty"
    profileName.style.display ="none"
  return
  }else{
    profileName.textContent = nameInput.value;
  }
  if(profileLocation === ""){
    paraError.textContent ="please add your location"
    profileLocation.style.display = "none"
    return
  }else{
     profileLocation.textContent = locationInput.value;
  }

  if(profileDate === ""){
    paraError.textContent = "please fill your date of birth"
    
    return
  }

  if(phone === ""){
    paraError.textContent = "this form can't be empty"
    return
  }

  
})
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
saveBtnTwo.addEventListener('submit',(e)=>{
  e.preventDefault()


  if (!emailRegex.test(address)) {
        para.textContent = "Please enter a valid email address.";
        return;
    }

  if(password === "" || password.length < 6 ){
    paraError.textContent = "Password must be at least 6 characters."
    return
  }

// if(password !== confirmpass){
//     paraError.textContent = "Passwords do not match!"
//   return
//     }
    if(password !== confirmpass){
      alert("Passwords do not match!")
      return
    }
})

//const form = document.querySelector("#form")
formcontainer.addEventListener('submit',(e)=>{
e.preventDefault()

const nameInput =document.querySelector("#name")
const dateInput =document.querySelector("#dateOfBirth")
const phone =document.querySelector("#Phone").value
const locationInput =document.querySelector("#location")
const address =document.querySelector("#email").value
const password =document.querySelector("#password").value
const confirmpass =document.querySelector("#ConfirmPass").value

        localStorage.setItem("userName", phone);
        localStorage.setItem("userEmail", address);
        localStorage.setItem("userPassword", password);
         localStorage.setItem("userPassword", confirmpass);


const  profileName =document.querySelector("#profile-name")
const profileLocation =document.querySelector("#profile-location")
const profileDate = document.querySelector("#profile-date")

        localStorage.setItem("userName", profileName);
        localStorage.setItem("userLocation", profileLocation);
        localStorage.setItem("userDate", profileDate);


    
    profileName.textContent = nameInput.value;
  profileLocation.textContent = locationInput.value;

  const date = new Date(dateInput.value)
  const day = date.getDate()
  const month = date.toLocaleString("en", { month: "long" });
  let suffix = "th";
  if (day % 10 === 1 && day !== 10) {
    suffix = "th";
  } else if (day % 10 === 2 && day !== 12) {
    suffix = "nd";
  } else if (day % 10 === 3 && day !== 13) {
    suffix = "rd";
  }
  profileDate.textContent = `${day}${suffix} ${month}`;



 formcontainer.reset()
 })

 const profilePic = document.querySelector("#profile-pic")
const fileInput = document.querySelector("#file-input")
 const toChangepic = document.querySelector("#change-pic")

 toChangepic.addEventListener('click', () => {
  fileInput.click()

 })

 fileInput.addEventListener('change', (e) =>{
  const file = e.target.files[0]
  const reader = new FileReader()
  reader.onload = () => {
     profilePic.src = reader.result
  }
  reader.readAsDataURL(file)
 })


const activebtn = document.querySelector("#active")
activebtn.addEventListener('click', () =>{
  form.style.display = "block"
  activebtn.className ="active"
  person.className = "none"
  tableContainer.style.display = "none"
})

// function accessLocalStorage(){
//   const tbody =document.querySelector("tbody")
//   tbody.innerHTML = ""

//let store = JSON.parse(localStorage.getItem("personal-information")) || []

//   store.forEach((save) => {
//     const trow =document.createElement("tr")

//     const firstTable =document.createElement("td")
//     firstTable.textContent = save.name
//     const secondTable =document.createElement("td")
//     secondTable.textContent = save.dateBirth
//     const thirdTable =document.createElement("td")
//     thirdTable.textContent = save.phone
//     const fourthTable =document.createElement("td")
//     fourthTable.textContent = save.location
//     const fifthTable = document.createElement("td")
//     fifthTable.textContent = save.address
//     const sixthTable = document.createElement("td")
//     sixthTable.textContent = save.password
//     const seventhTable = document.createElement("td")
//     seventhTable.textContent = save.confirmpass 
    
    // const personalData ={name,dateBirth,phone,location,address,password,confirmpass}
// store.push(personalData)

// localStorage.setItem("personal-information", JSON.stringify(store))
// accessLocalStorage()

//      trow.append(firstTable,secondTable,thirdTable,fourthTable,fifthTable,sixthTable,seventhTable)
//     tbody.append(trow)
   
//   });
// }
// accessLocalStorage()