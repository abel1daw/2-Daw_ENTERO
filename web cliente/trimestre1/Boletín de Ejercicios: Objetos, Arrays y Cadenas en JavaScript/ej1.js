function lafuncInvent(items){
    return items.reduce((res,a)=>res+=a.quantity,0);
};

let inventory = {
  items: [
    { name: "Laptop", quantity: 5, price: 1200 },
    { name: "Mouse", quantity: 25, price: 20 },
    { name: "Keyboard", quantity: 15, price: 50 }
  ],
  totalItems: 0,

  removeItem(itemName){
    elObjeto=this.items.findIndex(a => a.name == itemName);
    if (elObjeto!=-1) {
      this.items.splice(elObjeto,1);
      this.totalItems=lafuncInvent(inventory.items);
    }
  },

  addItem(itemName, quantity, price){
    let elObjeto = this.items.find(a => a.name == itemName);

    if (elObjeto) {
        elObjeto.quantity=quantity;
        inventory.totalItems=lafuncInvent(inventory.items);
    }else{
        this.items.push({ name: itemName, quantity, price })
        inventory.totalItems=lafuncInvent(inventory.items);
    }
  }

};

inventory.totalItems=lafuncInvent(inventory.items);

inventory.items.forEach(a => console.log(a));
console.log("Total Items:", inventory.totalItems,'\n \n');

inventory.addItem("Mouse", 5, 20);    
inventory.addItem("Monitor", 10, 200); 
inventory.addItem("Chair", 50, 17); 


inventory.items.forEach(a => console.log(a));
console.log("Total Items:", inventory.totalItems,'\n \n');


inventory.removeItem("Mouse"); 


inventory.items.forEach(a => console.log(a));
console.log("Total Items:", inventory.totalItems,'\n \n');


inventory.items.filter(a=>a.price>50).forEach(a => console.log(a));
console.log('\n \n');


console.log(inventory.items.filter(a => a.name.toLowerCase().includes("o")).reduce((result,a)=>result+=a.quantity,0));

