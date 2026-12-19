import CustomElementDelegating from "../../element/CustomElementDelegating.js";
import "../../i18n/I18nTooltip.js";

import STYLE from "./HamburgerButton.js.css" assert {type: "css"};
import TPL from "./HamburgerButton.js.html" assert {type: "html"};

export default class HamburgerButton extends CustomElementDelegating {

    #tooltipEl;

    #iconEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#tooltipEl = this.shadowRoot.getElementById("tooltip");
        this.#iconEl = this.shadowRoot.getElementById("icon");
    }

    set open(val) {
        this.setBooleanAttribute("open", val);
    }

    get open() {
        return this.getBooleanAttribute("open");
    }

    set tooltip(val) {
        this.setAttribute("tooltip", val);
    }

    get tooltip() {
        return this.getAttribute("tooltip");
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [
            ...superObserved,
            "tooltip",
            "open"
        ];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "tooltip": {
                if (oldValue != newValue) {
                    this.#tooltipEl.i18nTooltip = newValue;
                }
            } break;
            case "open": {
                if (oldValue != newValue) {
                    this.#iconEl.icon = this.open ? "cross" : "menu";
                }
            } break;
        }
    }

}

customElements.define("emc-navbar-hamburger", HamburgerButton);
