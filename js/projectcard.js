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
                    border: 1px solid;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 0.75em;
                    gap: 0.5em;
                    @media (min-width: 768px) {
                        font-size: 16px;
                        width: 30vw;
                        max-width: 320px;
                    }
                    @media (max-width: 768px) and (min-width: 480px) {
                    font-size: 12px;
                    width: 30vw;
                    min-width: 160px;
                    max-width: 230px;
                    }
                    @media (max-width: 480px) {
                    font-size: 12px;
                    width: 75vw;
                    max-width: 270px;
                    }
                }
                .cardHeader {
                    width: 100%;
                    display: inherit;
                    justify-content: space-between;
                    align-items: center;
                }
                .cardHeader * {
                    margin: 0;
                }
                .cardHeader h3 {
                    font-size: 1.25em;
                }
                .tags {
                    width: 100%;
                    display: inherit;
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
            </style>
            <hgroup class="cardHeader">
                <h3>${proj_title.toUpperCase()}</h3>
                <p class="genre">${genre.toUpperCase()}</p>
            </hgroup>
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
        console.log(this);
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