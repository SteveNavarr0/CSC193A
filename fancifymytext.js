
function handler(){
let value = document.getElementById("inputtxt");
value.style.fontSize = "24pt";
}

function alerting(){
let value = document.getElementById("inputtxt");
value.style.fontWeight = "bold";
value.style.color = "blue";
value.style.textDecoration = "underline";
}

function normal(){
    let value = document.getElementById("checked");
    let value2 = document.getElementById("inputtxt");
        value2.style.fontWeight="normal";
}

function upper(){
     let value2 = document.getElementById("inputtxt").value;
     value2= value2.toUpperCase();

     var str = value2;
     var parts = str.split(".");
     str = parts.join("-Moo.");
    document.getElementById("inputtxt").value = value2;
    document.getElementById("inputtxt").value = str;
    }