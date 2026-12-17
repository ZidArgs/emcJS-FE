import {registerFocusable} from "../../../../util/element/ElementFocusManager.js";
import {setBooleanAttribute} from "../../../../util/node/NodeAttributes.js";
import AbstractFormElement from "../../../form/element/AbstractFormElement.js";
import "../../../form/element/input/color/ColorAlphaInput.js";
import "../../../i18n/I18nTooltip.js";
import ModalDialogCSSColor from "../modal/ModalDialogCSSColor.js";

import STYLE from "./CSSColorInput.js.css" assert {type: "css"};
import TPL from "./CSSColorInput.js.html" assert {type: "html"};

const modalDialogCSSColor = new ModalDialogCSSColor();

export default class CSSColorInput extends AbstractFormElement {

    static get changeDebounceTime() {
        return 0;
    }

    #containerEl;

    #colorEl;

    #viewEl;

    #buttonEl;

    constructor() {
        super();
        TPL.apply(this.shadowRoot);
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#containerEl = this.shadowRoot.getElementById("container");
        this.#colorEl = this.shadowRoot.getElementById("color");
        this.#viewEl = this.shadowRoot.getElementById("view");
        this.#buttonEl = this.shadowRoot.getElementById("button");
        /* --- */
        this.#colorEl.addEventListener("input", () => {
            this.value = this.#colorEl.value;
        });
        this.#buttonEl.addEventListener("click", async () => {
            const value = this.value;
            const newValue = await modalDialogCSSColor.show(!value || value.startsWith("#") ? "" : value);
            if (typeof newValue === "string") {
                this.#selectValue(newValue);
            }
        });
    }

    formDisabledCallback(disabled) {
        super.formDisabledCallback(disabled);
        this.#colorEl.disabled = disabled;
        this.#buttonEl.disabled = disabled;
    }

    focus(options) {
        super.focus(options);
        if (this.#containerEl.classList.contains("color")) {
            this.#colorEl.focus();
        } else {
            this.#buttonEl.focus();
        }
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [
            ...superObserved,
            "readonly"
        ];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "readonly": {
                if (oldValue != newValue) {
                    setBooleanAttribute(this.#colorEl, "readonly", this.readOnly);
                }
            } break;
        }
    }

    renderValue(value) {
        if (typeof value === "string") {
            if (!value || value.startsWith("#")) {
                this.#colorEl.value = value;
                this.#containerEl.classList.remove("view");
            } else {
                this.#viewEl.value = value;
                this.#containerEl.classList.add("view");
            }
        } else {
            this.#containerEl.classList.remove("view");
            this.#colorEl.value = "";
        }
    }

    #selectValue(value) {
        if (!this.getBooleanAttribute("readonly")) {
            if (value !== "") {
                this.value = value;
            } else {
                this.value = this.#colorEl.value;
            }
            this.dispatchEvent(new Event("input", {
                bubbles: true,
                cancelable: true
            }));
        }
    }

}

customElements.define("emc-input-csscolor", CSSColorInput);
registerFocusable("emc-input-csscolor");
