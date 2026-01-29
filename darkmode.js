const inputEl = document.querySelector(".input");
const bodyEl = document.querySelector("body");

console.log(inputEl.checked);
inputEl.checked = JSON.parse(localStorage.getItem("mode"));
updateBody();
function updateBody() {
    if (inputEl.checked) {
        bodyEl.style.background = "rgb(202, 241, 245, 1)";
    } else {
        bodyEl.style.background = "rgb(120, 95, 110)";
    }
}

inputEl.addEventListener("input", () => {
    updateBody();
    updateLocalStorage();
})
function updateLocalStorage() {
    // in local source we
    // can not set the boollean true falsse so we need to use string
    // use JSON.stringify to change to string
   localStorage.setItem("mode", JSON.stringify(inputEl.checked));
}