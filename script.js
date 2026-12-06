const textfield = document.getElementsByClassName("textfield")

const checkbox = document.getElementById("divStyle")

const button = document.querySelector("button")

const div = document.getElementsByTagName("div")[0]

function utskrift(event) {

console.log(event.target)

const utskriftID = event.target.id;

if (utskriftID === "content")
{
    div.innerHTML = event.target.value;

}
}

checkbox.addEventListener("change", function()
{
    div.style.backgroundColor = textfield[0].value;
}    
);

for(let i = 0; i < textfield.length; i++)
{
    textfield[i].addEventListener("input", utskrift);
}


button.addEventListener("click", function()
{
    div.remove();
} )