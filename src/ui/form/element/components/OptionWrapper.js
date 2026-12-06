import CustomElement from "../../../element/CustomElement.js";
import TPL from "./OptionWrapper.js.html" assert {type: "html"};
import STYLE from "./OptionWrapper.js.css" assert {type: "css"};

export default class OptionWrapper extends CustomElement {

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
    }

    set value(val) {
        this.setAttribute("value", val);
    }

    get value() {
        return this.getAttribute("value");
    }

    set selected(value) {
        if (value == null) {
            this.removeAttribute("selected");
        } else if (typeof value === "boolean") {
            if (value) {
                this.setAttribute("selected", "");
            } else {
                this.removeAttribute("selected");
            }
        } else {
            this.setAttribute("selected", value);
        }
    }

    get selected() {
        const value = this.getAttribute("selected");
        if (value == null || value === "false") {
            return false;
        }
        if (value === "" || value === "true") {
            return true;
        }
        return value;
    }

    set disabled(value) {
        this.setBooleanAttribute("disabled", value);
    }

    get disabled() {
        return this.getBooleanAttribute("disabled");
    }

    static create(value) {
        const el = document.createElement("emc-option-wrapper");
        el.value = value;
        return el;
    }

}

customElements.define("emc-option-wrapper", OptionWrapper);
