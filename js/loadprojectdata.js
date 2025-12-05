// Load from LocalStorage

// Load from Remote
const techProjContainer = document.querySelector('#tech_cards');
const creativeProjContainer = document.querySelector('#creative_cards');

// Step 1: Define button with event listender
window.addEventListener('DOMContentLoaded', () => {
    const remoteButton = document.querySelector("#remote");
    remoteButton.addEventListener('click', async () => {
        console.log("event fired");
        let records = {}; // use to hold fetched data
        // Step 2: request
        const url = "https://api.jsonbin.io/v3/b/6932af27ae596e708f850dcb";
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            // Step 3: receiving and handling response
            const projectData = await response.json();
            records = projectData.record;

            Object.keys(records).forEach(proj => {
                const project = records[proj];

                const newcard = document.createElement("project-card");
                
                newcard.setAttribute("proj_title", project.proj_title);
                newcard.setAttribute("genre", project.genre);
                newcard.setAttribute("image_urls", JSON.stringify(project.image_urls));
                newcard.setAttribute("img_content", project.image_content);
                newcard.setAttribute("tags", JSON.stringify(project.tags));
                newcard.setAttribute("preview", project.preview);
                newcard.setAttribute("synopsis", project.synopsis);
                newcard.setAttribute("link", project.link);

                const genre = newcard.getAttribute("genre").toLowerCase();
                if (genre.includes("writing") || genre.includes("art") || genre.includes("travel")) {
                    creativeProjContainer.appendChild(newcard);
                } else {
                    techProjContainer.appendChild(newcard);
                }
            });
        } catch(error) {
            console.error(error.message);
        }
    });
});

async function getRemote() {
    let records = {}; // use to hold fetched data
    // Step 2: request
    const url = "https://api.jsonbin.io/v3/b/6932af27ae596e708f850dcb";
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        // Step 3: receiving and handling response
        const projectData = await response.json();
        records = projectData.record;

        Object.keys(records).forEach(proj => {
            const project = records[proj];

            const newcard = document.createElement("project-card");
            
            newcard.setAttribute("proj_title", project.proj_title);
            newcard.setAttribute("genre", project.genre);
            newcard.setAttribute("image_urls", JSON.stringify(project.image_urls));
            newcard.setAttribute("img_content", project.image_content);
            newcard.setAttribute("tags", JSON.stringify(project.tags));
            newcard.setAttribute("preview", project.preview);
            newcard.setAttribute("synopsis", project.synopsis);
            newcard.setAttribute("link", project.link);

            const genre = project.genre.toLowerCase();
            if (genre.includes("writing") || genre.includes("art") || genre.includes("travel")) {
                creativeProjContainer.appendChild(newcard);
            } else {
                techProjContainer.appendChild(newcard);
            }
        });
    } catch(error) {
        console.error(error.message);
    }
}