import "../../form/button/Button.js";
import "../../form/element/select/relation/RelationSelect.js";
import ModalDialog from "../ModalDialog.js";

import STYLE from "./ModalDialogRelationSelect.js.css" assert {type: "css"};
import TPL from "./ModalDialogRelationSelect.js.html" assert {type: "html"};

export default class ModalDialogRelationSelect extends ModalDialog {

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

}

customElements.define("emc-modal-dialog-select-relation", ModalDialogRelationSelect);
