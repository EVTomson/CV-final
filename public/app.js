const images = ["3.jpg", "4.jpg"];

const targetImage = document.querySelector(".profile-picture img");

let i = 1;

targetImage.addEventListener("click", () => {

    targetImage.style.opacity = "0";
    setTimeout(() => {
        if (i === images.length) {
            i = 0;
        }   
        
        targetImage.src = "images/" + images[i];
        i++;

        targetImage.style.opacity = "1";
    }, 300);
    
});

console.log(images[i])
console.log(images[i]);