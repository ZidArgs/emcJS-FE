import CustomElement from "../element/CustomElement.js";
import "../icon/FontIcon.js";
import "./color/ColorGrid.js";
import ColorVarsRegistry from "./color/registry/ColorVarsRegistry.js";

import STYLE from "./ThemeEditor.js.css" assert {type: "css"};
import TPL from "./ThemeEditor.js.html" assert {type: "html"};

export default class ThemeEditor extends CustomElement {

    #editButtonEl;

    #iconEl;

    #overlayEl;

    #colorGridEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#editButtonEl = this.shadowRoot.getElementById("edit-button");
        this.#iconEl = this.shadowRoot.getElementById("icon");
        this.#overlayEl = this.shadowRoot.getElementById("overlay");
        this.#colorGridEl = this.shadowRoot.getElementById("color-grid");
        /* --- */
        this.#editButtonEl.addEventListener("click", () => {
            if (this.#editButtonEl.classList.contains("active")) {
                this.#editButtonEl.classList.remove("active");
                this.#overlayEl.style.display = "";
                this.#iconEl.icon = "edit";
            } else {
                this.#editButtonEl.classList.add("active");
                this.#overlayEl.style.display = "block";
                this.#iconEl.icon = "cancel";
            }
        });
        this.#colorGridEl.addEventListener("color", (event) => {
            const {
                name,
                value
            } = event.data;
            const ev = new Event("color", {
                bubbles: true,
                cancelable: true
            });
            ev.data = {
                name,
                value
            };
            this.dispatchEvent(ev);
        });
    }

    loadValues(values) {
        this.#colorGridEl.loadValues(values);
        ColorVarsRegistry.addAll(Object.keys(values));
    }

}

customElements.define("emc-editor-theme", ThemeEditor);
