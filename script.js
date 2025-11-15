function add(){
    var input = document.getElementById("input").value;
    var taskList = document.getElementById("tasklist");
    if(input.trim() !== ''){
    let list = document.createElement("li");
    list.id="list";
    list.textContent = input;
    taskList.appendChild(list);
    document.getElementById("input").value = "";//after adding the items into the tasklist input field is empty
    }else{
        alert("Enter your items");
    }
}
function remove(){
    var tasklist = document.getElementById("tasklist");
    
    if(tasklist.lastChild){
        tasklist.lastChild.remove();
       document.getElementById("input").value = "";
    }else{
        alert("Empty")
    }

}