let input = document.querySelector(".input");
let buttons = document.querySelectorAll("button");

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {

        let value = btn.innerText;

        if (value == "AC") {
            input.value = "";
        }

        else if (value == "DEL") {
            input.value = input.value.slice(0, -1);
        }

        else if (value == "=") {
            input.value = eval(input.value);
        }

        else {
            input.value += value;
        }
    });
});
