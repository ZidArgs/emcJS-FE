import CustomElement from "../element/CustomElement.js";

import STYLE from "./CollapsePanel.js.css" assert {type: "css"};
import TPL from "./CollapsePanel.js.html" assert {type: "html"};

export default class CollapsePanel extends CustomElement {

    #textEl;

    #titleEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#textEl = this.shadowRoot.getElementById("text");
        this.#titleEl = this.shadowRoot.getElementById("title");
        this.#titleEl.addEventListener("click", () => {
            if (!!this.expanded && this.expanded != "false") {
                this.expanded = "false";
            } else {
                this.expanded = "true";
            }
        });
    }

    get expanded() {
        return this.getBooleanAttribute("expanded");
    }

    set expanded(val) {
        this.setBooleanAttribute("expanded", val);
    }

    get compact() {
        return this.getBooleanAttribute("compact");
    }

    set compact(val) {
        this.setBooleanAttribute("compact", val);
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
                    this.#textEl.innerHTML = newValue;
                    this.#titleEl.title = newValue;
                }
                break;
        }
    }

}

customElements.define("emc-collapsepanel", CollapsePanel);
