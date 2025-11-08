// JavaScript for Modal

const openModal = document.querySelector(".open");
const modal = document.querySelector(".modal");
const closeModal = document.querySelector(".close");

openModal.addEventListener("click", function() {
    modal.style.display = "flex";
})
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
})

window.addEventListener("click", function (e){
    if (e.target === modal) {
        modal.style.display = "none";
    }
})