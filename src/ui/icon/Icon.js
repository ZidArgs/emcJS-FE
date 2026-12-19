import CustomElement from "../element/CustomElement.js";

import STYLE from "./Icon.js.css" assert {type: "css"};
import TPL from "./Icon.js.html" assert {type: "html"};

export default class Icon extends CustomElement {

    #iconEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#iconEl = this.shadowRoot.getElementById("icon");
    }

    set src(val) {
        this.setAttribute("src", val);
    }

    get src() {
        return this.getAttribute("src");
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [...superObserved, "src"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        if (oldValue != newValue) {
            switch (name) {
                case "src": {
                    if (newValue) {
                        this.#iconEl.style.backgroundImage = `url("${newValue}")`;
                    } else {
                        this.#iconEl.style.backgroundImage = "";
                    }
                } break;
            }
        }
    }

}

customElements.define("emc-icon", Icon);
