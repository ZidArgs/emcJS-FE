import "../../../form/button/Button.js";
import "../../../form/element/select/search/SearchSelect.js";
import ModalDialog from "../../../modal/ModalDialog.js";
import ColorVarsRegistry from "../registry/ColorVarsRegistry.js";

import STYLE from "./ModalDialogCSSColor.js.css" assert {type: "css"};
import TPL from "./ModalDialogCSSColor.js.html" assert {type: "html"};

export default class ModalDialogCSSColor extends ModalDialog {

    #contentEl;

    #inputEl;

    constructor(caption = "Select entity", options = {}) {
        super(caption, {
            submit: true,
            cancel: true,
            ...options
        });
        const els = TPL.generate();
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#contentEl = this.shadowRoot.getElementById("content");

        this.#inputEl = els.getElementById("input");
        this.#contentEl.append(this.#inputEl);
        this.#inputEl.addEventListener("submit", (event) => {
            this.submit();
            event.stopPropagation();
        });

        ColorVarsRegistry.addEventListener("change", () => {
            this.#updateColorVars();
        });
        this.#updateColorVars();
    }

    async show(value) {
        this.#inputEl.value = value;
        return await super.show();
    }

    getSubmitValue() {
        return this.#inputEl.value;
    }

    getCancelValue() {
        return null;
    }

    set types(value) {
        this.#inputEl.types = value;
    }

    get types() {
        return this.#inputEl.types;
    }

    set sorted(value) {
        this.#inputEl.sorted = value;
    }

    get sorted() {
        return this.#inputEl.sorted;
    }

    get initialFocusElement() {
        return this.#inputEl;
    }

    #updateColorVars() {
        this.#inputEl.innerHTML = "";
        const emptyOptionEl = document.createElement("option");
        emptyOptionEl.value = "";
        emptyOptionEl.label = "Color";
        this.#inputEl.append(emptyOptionEl);

        const colorVars = ColorVarsRegistry.getAll();
        for (const key of colorVars) {
            const optionEl = document.createElement("option");
            optionEl.value = key;
            optionEl.label = key;
            this.#inputEl.append(optionEl);
        }
    }

}

customElements.define("emc-modal-dialog-csscolor", ModalDialogCSSColor);
