var expenses = [];
   var editIndex = -1;

  
function addOrUpdate() {
    var type = document.getElementById("type").value;
    var amount = document.getElementById("amount").value;
  
    if (type === "" || amount === "") {
      alert("Please fill both fields");
      return;
    }
  
    var item = {
      type: type,
      amount: Number(amount)
    };
  
    if (editIndex === -1) {
      expenses.push(item);
    } else {
      expenses[editIndex] = item;
      editIndex = -1;
      document.getElementById("mainBtn").textContent = "Add";
    }
  
    document.getElementById("type").value = "";
    document.getElementById("amount").value = "";
  



    displayList();
    updateTotal();
}
  
  
  function displayList() {
    var list = document.getElementById("list");
    list.innerHTML = "";
  
    expenses.forEach(function (item, index) {
      var li = document.createElement("li");
      li.innerHTML = `${item.type} - $${item.amount} 
        <button onclick="editItem(${index})">Edit</button> 
        <button onclick="deleteItem(${index})">Delete</button>`;
      list.appendChild(li);
    });
  }
  
  function updateTotal() {
    var total = expenses.reduce((sum, item) => sum + item.amount, 0);
    document.getElementById("total").textContent = total;
  }
  
  function editItem(index) {
    var item = expenses[index];
    document.getElementById("type").value = item.type;
    document.getElementById("amount").value = item.amount;
    editIndex = index;
    document.getElementById("mainBtn").textContent = "Update";
  }
  
  function deleteItem(index) {
    expenses.splice(index, 1);
    displayList();
    updateTotal();
  }