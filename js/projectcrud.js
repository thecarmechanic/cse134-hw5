// Step 1: event delegation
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