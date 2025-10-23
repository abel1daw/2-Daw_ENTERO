function lafuncInvent(items){
    return items.reduce((res,a)=>res+=a.quantity,0);
};

function borrarDeTabla(miBoton) {
  let theDad=miBoton.parentElement;
  inventory.removeItem(theDad.querySelector("td").textContent);
  theDad.remove();
}

let inventory = {
  items: [
    { name: "Laptop", quantity: 5, price: 1200 },
    { name: "Mouse", quantity: 25, price: 20 },
    { name: "Keyboard", quantity: 15, price: 50 }
  ],
  totalItems: 0,

  removeItem(itemName){
    this.items=this.items.filter(a =>a.name !== itemName);
    this.totalItems = lafuncInvent(this.items);
  },

  addItem(itemName, quantity, price){
    let elObjeto = this.items.find(a => a.name === itemName);

    if (elObjeto) {
        elObjeto.quantity=quantity;
        inventory.totalItems=lafuncInvent(inventory.items);
    }else{
        this.items.push({name: itemName, quantity, price })
        inventory.totalItems=lafuncInvent(inventory.items);
    }
  }

};

inventory.addItem("Mouse", 5, 20);    
inventory.addItem("Monitor", 10, 200); 
inventory.addItem("Chair", 50, 17); 



function anyadirObjetp(name,quantity,price) {
  let erTr=document.createElement("tr");
  let erTd =document.createElement("td");
  erTd.textContent=name;
  erTr.appendChild(erTd);
  let erTd2 =document.createElement("td");
  erTd2.textContent=quantity;
  erTr.appendChild(erTd2);
  let erTd3 =document.createElement("td");
  erTd3.textContent=price;
  erTr.appendChild(erTd3);
  let erTd4 =document.createElement("button");
  erTd4.textContent="borrar";
  erTd4.name="botonBorrar";
  erTr.appendChild(erTd4);
  return erTr;
}

function comprobar(params) {
  let aname = document.getElementById("name").value;
  let quantity = document.getElementById("cuantity").value
  let price = document.getElementById("price").value;
  console.log(inventory.items.find(a=>a.name.textContent==aname));
  
  if (inventory.items.find(a=>a.name==aname)) {
    return false;
  }else if (aname !== "" && quantity > 0 && price > 0) {
    return true;
  }else{
    return false;
  }
}


let erDiv =document.getElementById("table");

let laTable=document.createElement("table");
let erTr=document.createElement("tr");

let erTh =document.createElement("th");
erTh.textContent="Producto";
erTr.appendChild(erTh);
let erTh2 =document.createElement("th");
erTh2.textContent="Cantidad del producto";
erTr.appendChild(erTh2);
let erTh3 =document.createElement("th");
erTh3.textContent="Precio del producto";
erTr.appendChild(erTh3);
laTable.appendChild(erTr);



for (let index = 0; index < inventory.items.length; index++) {
  laTable.appendChild(anyadirObjetp(inventory.items[index].name,inventory.items[index].quantity,inventory.items[index].price));
}
erDiv.appendChild(laTable);

function name(params) {
  
}

const theButoon=document.getElementById("sendForm");

theButoon.addEventListener("click", function(params) {
  params.preventDefault();
  
  if (comprobar()) {

    inventory.addItem(document.getElementById("name").value ,document.getElementById("quantity").value ,document.getElementById("price").value );
    laTable.appendChild(anyadirObjetp(document.getElementById("name").value,document.getElementById("cuantity").value,document.getElementById("price").value));
  }
  document.getElementById("name").value = "";
  document.getElementById("quantity").value = 0;
  document.getElementById("price").value = "";
});

let botonBorrar2=Array.from(document.getElementsByName("botonBorrar"));
console.log(botonBorrar2);
botonBorrar2.map(a=>a.addEventListener("click",()=>borrarDeTabla(a)));

