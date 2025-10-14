let display = document.querySelector("#display")

let result = document.querySelector('#result')

let calculation = "";


const del = document.querySelector("#del")
del.addEventListener("click", () => {
    const delText = display.textContent;
    display.textContent = delText.length > 0 ? delText.slice(0, -1): delText;
})