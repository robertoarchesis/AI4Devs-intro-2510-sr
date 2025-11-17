function autoReverse() {
    const text = document.getElementById("inputText").value;
    document.getElementById("outputText").value = reverseString(text);
}

function reverseText() {
    const text = document.getElementById("inputText").value;
    document.getElementById("outputText").value = reverseString(text);
}

function reverseString(str) {
    return str.split("").reverse().join("");
}
