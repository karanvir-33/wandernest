const navBarToggleButton = document.querySelector(".navbar-toggler");
const navBar = document.querySelector(".navbar");
const searchBar = document.querySelector(".search-inp");

function updateNavBarState(){
    const screenSize = window.innerWidth;
    const isPressed = navBarToggleButton.getAttribute('aria-expanded') === 'true';

    if(screenSize < 760 && isPressed)
    {
        navBar.style.height = "15rem";
        searchBar.style.padding = "0.5rem";

        // console.log("The navbar is open!");
    }
    else
    {
        navBar.style.height = "";
        searchBar.style.padding = "";
        // console.log("The navbar is closed!")
    }
}

navBarToggleButton.addEventListener('click', () => {
    setTimeout(updateNavBarState, 50);
});

window.addEventListener('resize', updateNavBarState);
