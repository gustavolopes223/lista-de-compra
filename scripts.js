const addItem = document.getElementById('adding')
const form = document.querySelector('form')
const button = document.querySelector('button')
const insertList = document.querySelector('ul')
const deleteItens = document.getElementById('img-delete')
const showMessage = document.querySelector('footer')

addItem.addEventListener("input", () => {
  const hasNumber = /[^a-zA-Z\s]/g;
  addItem.value = addItem.value.replace(hasNumber, "");
});

form.onsubmit = (event) => {
  event.preventDefault();
  const itemText = addItem.value;

  if (itemText.trim() !== "") {
    addItemToList(itemText);
    addItem.value = "";
  }
};

const addItemToList = (itemText) => {
  const li = document.createElement("li");
  li.classList.add("flex");

  const div1 = document.createElement("div");
  div1.classList.add("itens"); 

  const checkbox = document.createElement("input")
  checkbox.type = "checkbox";

  checkbox.id = itemText;
  checkbox.value = itemText;

  const label = document.createElement("label");
  label.htmlFor = itemText;
  label.textContent = itemText;

  div1.appendChild(checkbox);
  div1.appendChild(label);

  const div2 = document.createElement("div");
  div2.id = "delet";

  const img = document.createElement("img");
  img.src = "assets/icons/trash.svg";
  img.alt = "";

  img.addEventListener("click", () => {
    li.remove();
    
    showMessage.classList.add('show-danger')
  });

  div2.appendChild(img);

  li.appendChild(div1);
  li.appendChild(div2);

  insertList.appendChild(li);
};












