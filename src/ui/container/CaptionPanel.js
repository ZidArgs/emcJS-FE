import CustomElement from "../element/CustomElement.js";

import STYLE from "./CaptionPanel.js.css" assert {type: "css"};
import TPL from "./CaptionPanel.js.html" assert {type: "html"};

export default class CaptionPanel extends CustomElement {

    #titleEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#titleEl = this.shadowRoot.getElementById("title");
    }

    get caption() {
        return this.getAttribute("caption");
    }

    set caption(val) {
        this.setAttribute("caption", val);
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [...superObserved, "caption"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "caption":
                if (oldValue != newValue) {
                    this.#titleEl.innerHTML = newValue;
                }
                break;
        }
    }

}

customElements.define("emc-captionpanel", CaptionPanel);
