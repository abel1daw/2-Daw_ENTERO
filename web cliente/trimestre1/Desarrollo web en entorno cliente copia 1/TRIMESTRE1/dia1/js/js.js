
let campo= document.getElementById("laP");
for (let x = 1; x < 21; x++) {
    if (x%3==0&&x%5==0) {
        campo.append("FizzBuzz");
    }else if(x%3==0){
        campo.append("Fizz");
    }else if(x%5==0){
        campo.append("Buzz");
    }else{
        let numero=x.toString();
        campo.append(numero);
        
    }
    campo.append(document.createElement("br"));
}
