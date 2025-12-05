class ProjectCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const proj_title = this.getAttribute('proj_title') || 'Untitled';
        const genre = this.getAttribute('genre') || '';
        
        const urls = JSON.parse(this.getAttribute('image_urls'));
        try {
            if (typeof urls !== 'object') {
                throw new Error("attribute type error");
            }

        } catch {
            console.error("image_urls attribute should be assigned as an array");
        }
        const desktopurl = urls[0] || "";
        const tableturl = urls[1] || desktopurl;
        const mobileurl = urls[2] || tableturl;

        const imgcontent = this.getAttribute('img_content') || '';
        const preview = this.getAttribute('preview') || '';
        const synopsis = this.getAttribute('synopsis') || '';
        const link = this.getAttribute('link') || '';

        // create component template
        this.shadowRoot.innerHTML += `
            <style>
                :host {
                    border: 1px solid var(--border-color);
                    display: grid;
                    grid-template-columns: 1fr auto auto; /* Title expands, Genre auto, Menu auto */
                    grid-template-rows: auto auto auto;
                    row-gap: 0.5rem;  /* spacing between pic and content */
                    align-items: center;
                    padding: 0.75em;
                    @media (min-width: 768px) {
                        font-size: 1rem;
                        width: 30vw;
                        max-width: 320px;
                    }
                    @media (max-width: 768px) and (min-width: 480px) {
                    font-size: 0.75rem;
                    width: 30vw;
                    min-width: 160px;
                    max-width: 230px;
                    }
                    @media (max-width: 480px) {
                    font-size: 0.75rem;
                    width: 75vw;
                    max-width: 270px;
                    }
                }
                .cardHeader {
                    grid-column: 1 / 3; /* Title + genre like a sub-area */
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                }
                .cardHeader * {
                    margin: 0;
                }
                .cardHeader h3 {
                    font-size: 1.25em;
                }
                .action-menu {
                    grid-column: 3; /* last column */
                    cursor: pointer;
                    padding: 0;
                }
                picture, .tags, .content {
                    grid-column: 1 / 4; /* full width */
                }
                .tags {
                    display: flex;
                    justify-content: start;
                    vertical-align: center;
                }
                .tags project-tag{
                    padding: 2px;
                    outline: 1px solid;
                    font-size: 0.75em;
                    height: fit-content;
                    margin: 0 0.5em;
                    font-family: var(--default-script-font);
                }
                .preview {
                    font-family: var(--default-header-font);
                    font-weight: 700;
                }
                a[href] {
                    text-decoration: underline;
                    color: var(--valid-field);
                }
                p {
                    font-family: var(--default-body-font);
                }
                #menu-toggle {
                    border: 0;
                    background-color: unset;
                }
                #menu-toggle #menu-icon {
                    fill: var(--menu-icon-color);
                }
                ul[role="actions"] {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                    display: none;
                }
                .action-menu:hover ul[role="actions"] {
                    position: absolute;
                    display: block;
                }
                li[role="action"] {
                    border: 1px solid var(--border-color);
                    backround-color
                }
            </style>
            <hgroup class="cardHeader">
                <h3>${proj_title.toUpperCase()}</h3>
                <p class="genre">${genre.toUpperCase()}</p>
            </hgroup>
            <div class="action-menu">
                <button id="menu-toggle" role="menu toggle">
                    <svg viewBox="0 0 12 12" height="12" width="12" role="menu icon" title="actions" id="menu-icon">
                        <circle cx="6" cy="2" r="1.25" />
                        <circle cx="6" cy="6" r="1.25" />
                        <circle cx="6" cy="10" r="1.25" />
                    </svg>
                </button>
                <ul role="actions">
                    <li id="edit" role="action">Edit</li>
                    <li id="delete" role="action">Delete</li>
                </ul>
            </div>
            <picture style="display: block;">
                <source media="(width<=480px)" srcset="${mobileurl}">
                <source media="(width<=760px) and (width<768px)" srcset="${tableturl}">
                <source media="(width>=760px)" srcset="${desktopurl}">
                <img src="${desktopurl}" alt="${imgcontent}">
            </picture>
            <div class="tags"></div>
            <div class="content">
                <p class="preview">${preview}</p>
                <p class="synopsis">${synopsis}</p>
                <p class="code">Learn more about my process <a href="${link}">here</a>.</p>
            </div>
        `;
        this.populateTags();
    }

    populateTags() {
        const tagContainer = this.shadowRoot.querySelector('.tags');
        const tags = JSON.parse(this.getAttribute('tags'));
        try {
            if (typeof tags !== 'object') {
                throw new Error("attribute type error");
            }

        } catch {
            console.error("tags attribute should be assigned as an array");
        }
        for (let tag of tags) {
            let newTag = document.createElement('project-tag');
            newTag.textContent = tag;
            tagContainer.appendChild(newTag);
        }
    }
}

customElements.define('project-card', ProjectCard);