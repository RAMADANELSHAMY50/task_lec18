
var storeMedcine=["omage 3","panadol", "cataflam","voltaren","adol"];


function addproduct() {
  var addcheck=prompt("You want to add in the first place enter first and the last place enter end")

  if (addcheck == "end") {
    var newProduct=prompt("enter new product")
    storeMedcine.push(newProduct);
    console.log(storeMedcine);
  }else if (addcheck == "first") {
    var newProduct=prompt("enter new product")
    storeMedcine.unshift(newProduct);
    console.log(storeMedcine);
  } else {
    console.log("invalid ") 
  }
}

function viewProduct() {
    var view=prompt("You want to add in the all display enter all and the display limited index enter limited")

  if (view == "all") {
    console.log(storeMedcine);
    
  }else if (view == "limited") {
    var product=prompt("enter display produt name")
    for(var index=0; index<storeMedcine.length; index++){
    if (storeMedcine[index] == product) {
      console.log(storeMedcine[index]);
    }
  }
    
  } else {
    console.log("invalid ") 
  }

}

function updateProduct() {
  var start=prompt("enter product name for update")
  var update=prompt(" enter new product name")

  for(var index=0; index<storeMedcine.length; index++){
    if (storeMedcine[index] == start) {
      storeMedcine.splice(index,1,update);
      console.log(storeMedcine);
    }
  }

}


function deleteProduct() {
  var start=Number(prompt("enter start number index"))
  var deleteCount=prompt("enter delete count")
  
  storeMedcine.splice(start,deleteCount);
  console.log(storeMedcine);
}

















