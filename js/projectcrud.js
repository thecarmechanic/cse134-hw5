// This file triggers Create, Update, and Delete operations for project cards
document.addEventListener('click', (event) => {
    let card = event.target.closest('project-card');
    if (!card) return;
    const path = event.composedPath();

    // Update
    const editTrigger = path.find(el => el?.id === "edit"); // checks that edit is clicked
    if (editTrigger) {
        console.log(`Editing card: ${card}`); // returns all elements in click path
        card.update();
    }
    // Delete
    const delTrigger = path.find(el => el?.id === "delete"); // checks that delete is clicked
    if (delTrigger) {
        console.log(`Deleting card: ${card}`);
        card.remove();
    }
});

// create
const createBtns = document.querySelectorAll('.create');
createBtns.forEach(btn => {
    btn.addEventListener("click", createProjForm);
});

function createProjForm(event) {
    const btn = event.currentTarget;
    console.log("click registered");

    const createForm = document.createElement("form");
    createForm.innerHTML = `
        <style>
            form {
                display: grid;
                width: fit-content;
            }
        </style>
        <label>Title:</label>
        <input type="text" class="title" placeholder="Project name">
        <label>Project type:</label>
        <input type="text" class="genre" list="genres" placeholder="category">
        <datalist id="genres">
            <option value="web dev">web dev</option>
            <option value="machine learning">machine learning</option>
            <option value="creative writing">creative writing</option>
        </datalist>
        <label>Limit 3 image files</label>
        <input type="file" class="images" accept=".jpg,.png,.svg,.webp,.avig,.gif" multiple>
        <label>Project Tags:</label>
        <select class="tags" multiple>
            <option value="html">html</option>
            <option value="css">css</option>
            <option value="javascript">javascript</option>
            <option value="html">python</option>
            <option value="html">java</option>
            <option value="html">ai</option>
            <option value="html">deep reinforcement learning</option>
        </select>
        <label>Description:</label>
        <input type="text" class="preview" placeholder="Short News Caption for Project.">
        <label>Learnings:</label>
        <textarea rows="8" class="synopsis" placeholder="Describe what you learned from the project."></textarea>
        <label>Access link:</label>
        <input type="url" class="link" placeholder="https://github.com/">
        <button type="submit" class="submit">Save</button>
        <button type="button" class="cancel">Cancel</button>
    `;
    btn.parentNode.insertBefore(createForm, btn);
    createForm.addEventListener("submit", (event) => {
        event.preventDefault();
        handleFormSave(event.target);
        handleFormClose(event);
    });
    createForm.querySelector('.cancel').addEventListener("click", handleFormClose);
    
}
async function handleFormSave(form) {
    const imageFiles = Array.from(form.querySelector('.images').files);
    const base64Images = await Promise.all(imageFiles.map(file => fileToBase64(file)));

    const newProj = {
        proj_title: form.querySelector('.title').value,
        genre: form.querySelector('.genre').value,
        image_urls: base64Images,
        image_content: `${form.querySelector('.title').value} demo`,
        tags: Array.from(form.querySelector('.tags').selectedOptions).map(tag => tag.value),
        preview: form.querySelector('.preview').value,
        synopsis: form.querySelector('.synopsis').value,
        link: form.querySelector('.link').value
    }
    const projKey = `p-${newProj["proj_title"]}`.toLowerCase().replaceAll(' ', '-');

    // save to local
    localStorage.setItem(projKey, JSON.stringify(newProj));
    localStorage.setItem("projectsloaded",true);

    // save to remote
    // await fetch(``https://api.jsonbin.io/v3/b/6932af27ae596e708f850dcb"url``, {
    //     method: 'POST', headers:{
    //         'Content-Type': 'application/json',
    //         'X-Master-Key':'$2a$10$ljkp2hT31vQmNcZh0aAt4e0WgQlJJLtvSTM6Zfl.bTxL9qo3xh9Nm',
    //         'X-Access-Key': '$2a$10$CciXh/0vGHtYnt9dOzzuZ.3NghwTBH6a/uAUapK4fJH8GwHSA/5Z6'
    //     }, body: JSON.stringify(newProj)
    // });
    // localStorage.setItem("projectloaded",false); // will update on next click
}
function handleFormClose(event) { // btn can be either submit or cancel
    const form = event.target.closest('form');
    form.querySelector('.submit').removeEventListener("click",handleFormSave);
    form.querySelector('.cancel').removeEventListener("click",handleFormClose);
    event.target.remove();
}

function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result); // Base64 string
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}