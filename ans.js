let btn=document.querySelector("button");
let ul=document.querySelector("ul");
let inp=document.querySelector("input");

btn.addEventListener("click",function(){
    // console.log("Clicked");//try whether it is linked
    let item = document.createElement("li");
    item.innerText=inp.value;

    let delBtn = document.createElement("Button");
    delBtn.innerText="Delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    // console.log(inp.value);
    inp.value="";
});



//event delegation
ul.addEventListener("click", function(event){
    if(event.target.nodeName == "BUTTON"){
        // console.log("delete");
        let listItem = event.target.parentElement;
        console.log(listItem);
        listItem.remove();
        console.log("delete");
    }
    // console.log("button clicked");
    // console.log(event.target);
    // console.dir(event.target);
    //  console.dir(event.target.nodeName);
} )



// //this deletes the existing button not the btns which v add
// let delBtns = document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//     // console.log("element delete");
//     let par = this.parentElement;
//     console.log(par);
//     par.remove();
// });
// }