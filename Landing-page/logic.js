const name=document.querySelector(".name");

name.addEventListener("input",()=>{
    const pattren=/^[A-Za-z\s]+$/;
    if(!pattren.test(name.value)){
      name.classList.add("invalid");
      
    }
    else{
      name.classList.remove("invalid");
    }
});

const emial=document.querySelector(".emial");
emial.addEventListener("input",()=>{
  const pattren=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if(!pattren.test(emial.value)){
    emial.classList.add("invalid");
  }
  else{
    emial.classList.remove("invalid");
  }
})

const password=document.querySelector(".password");
password.addEventListener("input",()=>{
  StrongPattren=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if(!StrongPattren.test(password.value)){
    password.classList.add("invalid");
   
  }
 else{
  password.classList.remove("invalid");
 }
})

const confirmP=document.querySelector(".confirm");
confirmP.addEventListener("input",()=>{
  if(confirmP.value!==password.value){
    confirmP.classList.add("invalid");
  }
  else{
    confirmP.classList.remove("invalid");
  }
})