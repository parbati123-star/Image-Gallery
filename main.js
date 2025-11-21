//select Elements
const images=document.querySelectorAll('.image img');
const lightboxes=document.querySelector('.lightbox');
const lightboximages=document.querySelector('.lightbox img');
const closes=document.querySelector('.close');
const prevbtn=document.querySelector('.previous');
const nextbtn=document.querySelector('.next');
const filterbutton=document.querySelectorAll('.filters button');

let currentIndex=0;

//open lightbox
images.forEach((img, index)=>{
    img.addEventListener('click',()=>{
     lightboxes.style.display='flex';
     lightboximages.src=img.src;
     currentIndex=index;
    });
    });

//Close lightbox
closes.addEventListener('click',()=>{
    lightboxes.style.display='none';
});
//Next image
nextbtn.addEventListener('click',()=>{
currentIndex=(currentIndex+1) % images.length;
lightboximages.src=images[currentIndex].src;
});
//previous image
prevbtn.addEventListener('click',()=>{
    currentIndex=(currentIndex-1) % images.length;
    lightboximages=images[currentIndex].src;
});
//Filter functionality
filterbutton.forEach(button=>{
    button.addEventListener('click',()=>{
    const category=button.textContent.toLowerCase();
    images.forEach(img=>{
        if(category==='all' || img.dataset.category===category)
        {
            img.style.display='block';

        }
        else{
            img.style.display='none';
        }
    });
    });
});
//Keyboard Navigation
document.addEventListener('keydown',(e)=>{
    if(lightboxes.style.display==='flex')
    {
        if(e.key==='ArrowRight') nextbtn.click();
        if(e.key==='ArrowLeft') prevbtn.click();
        if(e.key==='Escape' )closes.click();
    }
});