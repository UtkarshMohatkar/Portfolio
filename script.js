
//Automatic Year
let currentYear = new Date().getFullYear();
document.getElementById("year").textContent = currentYear;


//About me button click action
let aboutMeBtn = document.querySelector(".about-me") ;
let aboutSection = document.querySelector(".about-section");

aboutMeBtn.addEventListener("click" , () => {
    aboutSection.scrollIntoView({ behavior: "smooth" });
}) ;


//Explore my project button click action
let projectBtn = document.querySelector(".projects-btn") ;
let projectSection = document.querySelector(".projects-section") ;

projectBtn.addEventListener("click" , () => {
    projectSection.scrollIntoView({behavior: "smooth"}) ;
})

//Download resume buttion click action
let resumeBtn = document.querySelector(".resume-btn") ;
resumeBtn.addEventListener("click", () => {
    let link = document.createElement("a");
    link.download = "Utkarsh_Mohatkar_Resume.pdf";
    link.href = "resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
});


//POPUP HANDLING
let popup = document.querySelector(".popup") ;
let contactBtn = document.querySelector(".ContactBtn") ;
let closeBtn = document.querySelector(".close-btn") ;
let contactForm = document.querySelector("#contactForm");
let subPopup = document.querySelector(".submit-popup") ;
let okBtn = document.querySelector(".ok") ;

const openPopup = () => {
    popup.classList.add("popup-open") ;
}

const closePopup = () => {
    popup.classList.remove("popup-open") ;
}

contactBtn.addEventListener("click" , () => {
    openPopup() ;
});

closeBtn.addEventListener("click" , () => {
    closePopup() ;
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    closePopup();
    contactForm.reset();
    subPopup.classList.add("popup-open");
});

okBtn.addEventListener("click" , () => {
    subPopup.classList.remove("popup-open") ;
});




