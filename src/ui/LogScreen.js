import CustomElement from "./element/CustomElement.js";

import STYLE from "./LogScreen.js.css" assert {type: "css"};
import TPL from "./LogScreen.js.html" assert {type: "html"};

export default class LogScreen extends CustomElement {

    #titleEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#titleEl = this.shadowRoot.getElementById("title");
    }

    set title(value) {
        this.setAttribute("title", value);
    }

    get title() {
        return this.getAttribute("title");
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [...superObserved, "title"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "title":
                if (oldValue != newValue) {
                    this.#titleEl.innerText = newValue;
                }
                break;
        }
    }

}

customElements.define("emc-logscreen", LogScreen);
