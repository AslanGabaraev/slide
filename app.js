const sliderBox = document.querySelector(".slider"); 
const sliderButtonNext = document.querySelector(".button__next");
const sliderButtonPrev = document.querySelector(".button__prev");

let sliderButtonImg = document.querySelectorAll(".slider__img");
let sliderCol = sliderButtonImg.length - 1;
let sliderMove = 0;


function MoveSlide()
{
    sliderBox.style.transform = `translateX(-${sliderMove * 100}%)`;
}

setInterval(NextSlide,5000)

function NextSlide()
{
    if(sliderMove < sliderCol)
    {
        sliderMove++;
        MoveSlide() 
    }
    else
    {
        sliderMove = 0
        MoveSlide()
    }

}
function PrevSlide()
{
    if(sliderMove > 0)
    {
        sliderMove--;
        MoveSlide()
    }
    else
    {
        sliderMove = sliderCol
        MoveSlide()
    }
}

