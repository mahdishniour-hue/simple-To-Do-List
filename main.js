let textName = document.querySelector('.input');
let btn = document.querySelector('.add');
let task = document.querySelector('.tasks');


let storage = [];
let items = [];
let removeItem = [];
if (window.localStorage.getItem('Task')) {
    items = JSON.parse(window.localStorage.getItem('Task'));
    items.forEach(el => {
        addTask(el);
    });
    items = [];
}

btn.onclick = function () {
    if (textName.value == '') { return; }
    storage = JSON.parse(window.localStorage.getItem('Task')) || [];
    storage.push(textName.value)
    window.localStorage.setItem('Task', JSON.stringify(storage));
    addTask(textName.value);
    textName.value = ''
}

function addTask(NameContent) {
    let el = document.createElement('div');
    let del = document.createElement('button');
    let content = document.createElement('div');

    el.className = 'task'
    content.className = NameContent;
    content.textContent = NameContent;
    del.className = 'delete'
    del.textContent = 'Delete'

    el.appendChild(content);
    el.appendChild(del);
    task.appendChild(el);
    del.onclick = function () {
        removeItem = JSON.parse(window.localStorage.getItem('Task'));
        index = removeItem.indexOf(content.className);
        removeItem.splice(index, 1);
        window.localStorage.setItem("Task", JSON.stringify(removeItem));
        del.parentElement.remove();
    }
}

textName.addEventListener('keydown', function (num) {
    if (num.key == 'Enter') {
        btn.click();
    }
});