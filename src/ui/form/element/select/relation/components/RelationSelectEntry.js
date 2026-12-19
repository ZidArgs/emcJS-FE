import CheckBoxStyles from "../../../../../../enum/form/CheckBoxStyles.js";
import CustomElement from "../../../../../element/CustomElement.js";

import STYLE from "./RelationSelectEntry.js.css" assert {type: "css"};
import TPL from "./RelationSelectEntry.js.html" assert {type: "html"};

export default class RelationSelectEntry extends CustomElement {

    #checkboxEl;

    #containerEl;

    #nameEl;

    #typeEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#checkboxEl = this.shadowRoot.getElementById("checkbox");
        this.#containerEl = this.shadowRoot.getElementById("container");
        this.#nameEl = this.shadowRoot.getElementById("name");
        this.#typeEl = this.shadowRoot.getElementById("type");
    }

    set name(value) {
        this.setAttribute("name", value);
    }

    get name() {
        return this.getAttribute("name");
    }

    set type(value) {
        this.setAttribute("type", value);
    }

    get type() {
        return this.getAttribute("type");
    }

    get value() {
        return {
            "type": this.type ?? "",
            "name": this.name ?? ""
        };
    }

    set selected(value) {
        this.setBooleanAttribute("selected", value);
    }

    get selected() {
        return this.getBooleanAttribute("selected");
    }

    set checkStyle(value) {
        this.setEnumAttribute("checkstyle", value, CheckBoxStyles);
    }

    get checkStyle() {
        return this.getEnumAttribute("checkstyle", CheckBoxStyles);
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [
            ...superObserved,
            "name",
            "type",
            "selected",
            "checkstyle"
        ];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "name": {
                if (oldValue != newValue) {
                    this.#nameEl.innerText = newValue;
                    this.#containerEl.title = `${newValue || "---"}\n[${this.type || "---"}]`;
                }
            } break;
            case "type": {
                if (oldValue != newValue) {
                    this.#typeEl.innerText = newValue;
                    this.#containerEl.title = `${this.name || "---"}\n[${newValue || "---"}]`;
                }
            } break;
            case "selected": {
                if (oldValue != newValue) {
                    this.#checkboxEl.value = this.selected;
                }
            } break;
            case "checkstyle": {
                if (oldValue != newValue) {
                    this.#checkboxEl.checkStyle = this.checkStyle;
                }
            } break;
        }
    }

    get comparatorText() {
        if (!this.name || !this.type) {
            return "";
        }
        return `${this.name}\n[${this.type}]`;
    }

}

customElements.define("emc-select-relation-entry", RelationSelectEntry);
