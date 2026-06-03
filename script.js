let container = document.getElementById("container");

function createGrid(n) {
    for(let row = 0; row < n; row++) {
        for(let column = 0; column < n; column++) {
            let div1 = document.createElement("div");
            div1.classList.add("grid");
            div1.style.border = "1px solid black"
            div1.style.background = "pink"
            div1.style.width = `${960/n}px`
            div1.style.height = `${960/n}px`
            container.appendChild(div1);
        }
    }
} 

function reset(parentContainer) {
    parentContainer.innerHTML = "";
}

container.addEventListener('mouseover', handHover);
function handHover(e) {
    if (e.target.classList.contains("grid")) {
            e.target.style.background = "purple";
    }
}

let btn = document.getElementById("btn");

btn.addEventListener('click', function newGrid(e) {
    let gridSquare = prompt("Please enter the number of new square grid.");
    if (gridSquare >= 1 && gridSquare <= 100) {
        reset(container);
        createGrid(gridSquare);
    } else {
        alert ("Choose a number between 1-100")
    }
})


createGrid(16);