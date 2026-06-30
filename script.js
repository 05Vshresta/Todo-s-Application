let todosItemContainerEl = document.getElementById("todosItemContainer");
let addBtnEl = document.getElementById("addBtn");
let saveBtnEl = document.getElementById("saveBtn");

//Getting the list 
function getTodoListFromLocalStorage(){
let strTodoList = localStorage.getItem("todoList"); //frontend //strList //getting the items from local storage
let parseTodoList = JSON.parse(strTodoList);//JSON converts into other format
  if(parseTodoList === null){  //If the list is empty
    return [];
  } else {
    return parseTodoList;
  }
} 

let todoList = getTodoListFromLocalStorage(); 
let todoCount = todoList.length; 

//Save Btn functionality
saveBtnEl.onclick = function(){  //input
  localStorage.setItem("todoList",JSON.stringify(todoList));//adding task from userinput //localstorage can only store strings not objects
};

//Add Btn function
function onAddBtn(){
    let userInputEl = document.getElementById("userInput");//it getting id from html
    let userInputVal = userInputEl.value;//It retrieves the user-entered value from an input element

    if(userInputVal === ""){  //Please enter the text
      alert("Enter valid text"); 
      return;
    }
       
    todoCount = todoCount + 1//increement operator

    let newTodo = {
      text : userInputVal,   //input
      uniqueNo : todoCount,  //indexing
      isChecked : false      //status
    };

    todoList.push(newTodo);//adding the task into the list
    createAndAppendTodo(newTodo);
    userInputEl.value = "";
}

//Add Btn functionality
addBtnEl.onclick = function(){
  onAddBtn();
};

//Change the status of todo item (task)
 function onTodoStatusChange(checkboxId, labelId, todoId){
  let checkboxEl = document.getElementById(checkboxId);
  let labelEl = document.getElementById(labelId);
  labelEl.classList.toggle("checked");//If the label is checked


  let todoObjIndex = todoList.findIndex(function(eachTodo){//
    let eachTodoId = eachTodo.uniqueNo; //Task UniqueNo

    if(eachTodoId === todoId){
      return true;
    }else{
      return false;
    }
  
  
});

let todoObj = todoList[todoObjIndex]
if(todoObj.isChecked === true){
  todoObj.isChecked = false;
}else{
   todoObj.isChecked = true;
}

}

//Delete Task/Todo
function onDeleteTodo(todoId){
let todoEl =document.getElementById("todo"+todoId);
todosItemContainerEl.removeChild(todoEl);

let deleteElIndex =todoList.findIndex(function(eachTodo){
return eachTodo.uniqueNo === todoId;
});

todoList.splice(deleteElIndex,1);
}

//Create Todo item
function createAndAppendTodo(todo){
 let todoId = "todo" + todo.uniqueNo;
 let checkboxId = "checkbox" + todo.uniqueNo;
 let labelId = "label" + todo.uniqueNo;

 let todoElement = document.createElement("li");
 todoElement.classList.add("todo-item-container","d-flex","flex-row","align-items-center");

 todoElement.id = todoId;

 // Checkbox
 let inputElement = document.createElement("input");
 inputElement.type = "checkbox";
 inputElement.id = checkboxId;
 inputElement.checked = todo.isChecked;

 inputElement.onclick = function () {
  onTodoStatusChange(checkboxId, labelId, todo.uniqueNo);
 };

 // Add checkbox ONCE
 todoElement.appendChild(inputElement);


 // Label + Delete Container
 let labelContainer = document.createElement("div");

 labelContainer.classList.add("label-container","d-flex","justify-content-between","align-items-center");

 let labelElement = document.createElement("label");

 labelElement.id = labelId;
 labelElement.textContent = todo.text;

 if(todo.isChecked){
  labelElement.classList.add("checked");
 }

 let deleteContainer = document.createElement("div");

 let deleteItem = document.createElement("i");

 deleteItem.classList.add("far","fa-trash-alt","delete-icon");

 deleteItem.onclick = function () {
  onDeleteTodo(todo.uniqueNo);
 };

 deleteContainer.appendChild(deleteItem);
 labelContainer.appendChild(labelElement);
 labelContainer.appendChild(deleteContainer);
 todoElement.appendChild(labelContainer);

 // Add whole task
 todosItemContainerEl.appendChild(todoElement);
}

for(let todo of todoList){
  createAndAppendTodo(todo);
}


















