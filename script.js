// Add Task Function
const AddTask = () => {
    // get textbox, tasklist and "notask" text
    const input = document.getElementById('input-value')
    const output = document.getElementById('display-list')
    const nodata = document.getElementById('no-data')

    // if input is not empty
    if (input.value.trim()) {
        // hide "no task" text
        nodata.style.display = 'none'

        // create li
        const li = document.createElement("li")
        li.className = "d-flex align-items-center gap-2 mb-2"

        // checkbox
        const check = document.createElement("input")
        check.type = "checkbox"
        check.addEventListener("click", () => toggleTask(check))

        // text input
        const textInput = document.createElement("input")
        textInput.type = "text"
        textInput.className = "form-control task-text"
        textInput.value = input.value
        textInput.setAttribute("readonly", true)

        // edit button
        const editBtn = document.createElement("button")
        editBtn.className = "btn btn-sm edit-btn"
        editBtn.innerHTML = `<i class="text-warning fs-5 fa-solid fa-pen-to-square"></i>`
        editBtn.addEventListener("click", () => editTask(editBtn))

        // delete button
        const delBtn = document.createElement("button")
        delBtn.className = "btn btn-sm"
        delBtn.innerHTML = `<i class="text-danger fs-5 fa-solid fa-trash"></i>`
        delBtn.addEventListener("click", () => deleteTask(delBtn))

        // append to li
        li.appendChild(check)
        li.appendChild(textInput)
        li.appendChild(editBtn)
        li.appendChild(delBtn)

        // add li to list
        output.appendChild(li)

        // clear textbox
        input.value = ""
    } else {
        alert("Please enter a task")
    }
}



// Delete Task Function
const deleteTask = (btn) => {
    // delete that <li>
    btn.parentElement.remove()

    const output = document.getElementById('display-list')
    const nodata = document.getElementById('no-data')

    // show "no tasks" again
    if (output.children.length === 0) {
        nodata.style.display = 'block'
    }
}



// Edit Task Function
const editTask = (btn) => {
    // get input box
    const textInput = btn.parentElement.querySelector(".task-text")

    // if readonly , editable
    if (textInput.hasAttribute("readonly")) {
        textInput.removeAttribute("readonly")
        // cursor inside box
        textInput.focus()
        // show editbutton
        btn.innerHTML = `<i class="text-success fs-5 ">Editing</i>`
    } else {
        // save text 
        textInput.setAttribute("readonly", true)
        btn.innerHTML = `<i class="text-warning fs-5 ">Edited</i>`
    }
}



// Toggle Checkbox Function
const toggleTask = (checkbox) => {
    const li = checkbox.parentElement
    // task text
    const textInput = li.querySelector(".task-text")
    // edit button
    const editBtn = li.querySelector(".edit-btn")

    if (checkbox.checked) {
        textInput.style.textDecoration = "line-through"
        textInput.style.color = "gray"

        // hide edit
        textInput.setAttribute("readonly", true)
        editBtn.style.display = "none"
    } else {
        textInput.style.textDecoration = "none"
        textInput.style.color = "black"

        // show edit
        textInput.setAttribute("readonly", true)
        editBtn.style.display = "inline-block"
    }
}



// Delete All Function
function deleteAll() {
    document.getElementById('display-list').innerHTML = ""
}
// Add event listeners for buttons
document.getElementById("add-btn").addEventListener("click", AddTask)
document.getElementById("delete-all").addEventListener("click", deleteAll)




