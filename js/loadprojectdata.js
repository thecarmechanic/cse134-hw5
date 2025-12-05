
const techProjContainer = document.querySelector('#tech_cards');
const creativeProjContainer = document.querySelector('#creative_cards');

// Step 1: Define button with event listender
window.addEventListener('DOMContentLoaded', () => {
    const remoteButton = document.querySelector("#remote");
    const localButton = document.querySelector("#local");
    
    remoteButton.addEventListener('click', getRemote);
    localButton.addEventListener('click', getLocal);
});

// Load from Remote
async function getRemote() {
    // remove redundancy
    techProjContainer.innerHTML=``;
    creativeProjContainer.innerHTML=``;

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
        let proj_id = 0; // for local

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

            // local storage support -- each time we load from remote successfully, update local
            proj_id++;
            if (!localStorage.getItem("projectloaded")) {
                localStorage.setItem(proj_id, JSON.stringify(project));
                localStorage.setItem("projectsloaded", true );
            }
        });
    } catch(error) {
        console.error(error.message);
    }
}

// Load from LocalStorage
function getLocal() {
    // prevent redundancy
    techProjContainer.innerHTML=``;
    creativeProjContainer.innerHTML=``;

    // Step 2: serialize json and store in localStorage
    if (!localStorage.getItem("projectsloaded")){ // first load pulls from the remote -- requires network
        getRemote();
        console.log("Initial network load");
    } else {
        console.log("Truely local load");
        // Step 3: retrieve from local storage
        let id = 1;
        while (localStorage.getItem(id)) {
            const project = JSON.parse(localStorage.getItem(id));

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
            id++;
        }
    
    }
}
