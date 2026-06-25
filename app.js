const duyme = document.getElementById("btn");


duyme.onclick = () => {

    if (document.body.style.backgroundColor === "white") {

        document.body.style.backgroundColor = "#121212";
        document.body.style.color = "white";

    } else {

        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";

    }
};

const ekran = document.getElementById("result");
const tarixce = document.getElementById("history");
let setir = "";

function hesablayici(duyme) {

    const dəyər = duyme.innerText; 

    if (dəyər === "C") {

        setir = "";
        ekran.innerText = "0";
        tarixce.innerText = "";

    } 
    else if (dəyər === "Del") {

        setir = setir.slice(0, -1);
        ekran.innerText = setir || "0";

    } 
    else if (dəyər === "=") {

        try {

            tarixce.innerText = setir + " =";
            setir = eval(setir).toString();
            ekran.innerText = setir;

        } catch {

            ekran.innerText = "Error";
            setir = "";

        }
    } 
    else {

        setir += dəyər;
        ekran.innerText = setir;
        
    }
}