let navbarColor = document.querySelector('#navbar-color');
let linkColor = document.querySelectorAll('.linkColor');
let logo_navbar = document.querySelector('#logo-navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 0){
        navbarColor.style.backgroundColor = 'var(--dark-custom)';
        linkColor.forEach((nav_link) => {
            nav_link.style.color = 'var(--white-custom)'
        })
        logo_navbar.src = "http://127.0.0.1:5500/media/logo-white.png";
    } else {
        navbarColor.style.backgroundColor = 'transparent';
        linkColor.forEach((nav_link) => {
            nav_link.style.color = 'var(--dark-custom)'
        })
        logo_navbar.src = "http://127.0.0.1:5500/media/logo-dark.png";
    }
})

// Incremental

let number_one = document.querySelector('#number_one');
let number_two = document.querySelector('#number_two');
let number_three = document.querySelector('#number_three');

function createInterval(final_N, element) {
    let counter = 0;
    let interval = setInterval(() => {
        if(counter < final_N) {
            counter++;
            element.innerHTML = counter
        } else {
            clearInterval(interval);
        }
    })
}

let confirm = false;

let observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if(entry.isIntersecting && confirm == false){
            createInterval(190, number_one);
            createInterval(350, number_two);
            createInterval(700, number_three);
            confirm = true
            setTimeout(() => {
                confirm = false
            }, 5000)
        }
    })
}) 

observer.observe(number_one);

// Reviews

let reviews = [
    {name: 'Michele', review: 'Wow!'},
    {name: 'Antonio', review: 'Perfect!'},
    {name: 'Giuseppe', review: 'Good!'},
]

let carousel_Inner = document.querySelector('.carousel-inner');

reviews.forEach((review) => {
    let div =document.createElement('div');
    div.classList.add('carousel-item');
    div.innerHTML = `
        <div class="review_card">
            <p class="lead fw-bold">${review.name}</p>
            <p class="p-3">${review.review}</p>
        </div>
    `
    carousel_Inner.appendChild(div)
})
