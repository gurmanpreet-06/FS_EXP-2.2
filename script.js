const textarea = document.getElementById("textarea");
const count = document.getElementById("count");

const MAX = 200;

textarea.addEventListener("input", () => {
    const remaining = MAX - textarea.value.length;
    count.textContent = remaining;

    count.classList.remove("warning", "danger");

    if (remaining <= 40 && remaining > 0) {
        count.classList.add("warning");
    }

    if (remaining === 0) {
        count.classList.add("danger");
    }
});
