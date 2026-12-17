import {immute} from "@emcjs/core/data/Immutable.js";

import FormElementRegistry from "../../../../../registry/form/FormElementRegistry.js";
import {registerFocusable} from "../../../../../util/element/ElementFocusManager.js";
import {setBooleanAttribute} from "../../../../../util/node/NodeAttributes.js";
import "../../../../i18n/builtin/I18nInput.js";
import "../../../../i18n/I18nTooltip.js";
import AbstractFormElement from "../../AbstractFormElement.js";

import CONFIG_FIELDS from "./ColorAlphaInput.js.json" assert {type: "json"};
import STYLE from "./ColorAlphaInput.js.css" assert {type: "css"};
import TPL from "./ColorAlphaInput.js.html" assert {type: "html"};

const REGEX_HEX_3 = /^#[0-9a-f]{3}$/;
const REGEX_HEX_6 = /^#[0-9a-f]{6}$/;
const REGEX_HEX_8 = /^#[0-9a-f]{8}$/;

export default class ColorAlphaInput extends AbstractFormElement {

    static get formConfigurationFields() {
        return immute([...super.formConfigurationFields, ...CONFIG_FIELDS]);
    }

    #inputEl;

    #buttonEl;

    #alphaEl;

    constructor() {
        super();
        TPL.apply(this.shadowRoot);
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#inputEl = this.shadowRoot.getElementById("input");
        this.#buttonEl = this.shadowRoot.getElementById("button");
        this.#alphaEl = this.shadowRoot.getElementById("alpha");
        /* --- */
        this.#inputEl.addEventListener("input", () => {
            this.value = this.#inputEl.value;
        });
        this.#inputEl.addEventListener("change", () => {
            this.#inputEl.value = this.#generateValue();
        });
        this.#buttonEl.addEventListener("input", () => {
            this.#alphaEl.style.setProperty("--value-color", this.#buttonEl.value);
            this.#inputEl.value = this.#generateValue();
        });
        this.#buttonEl.addEventListener("change", () => {
            this.value = this.#generateValue();
            this.dispatchEvent(new Event("input", {
                bubbles: true,
                cancelable: true
            }));
        });
        this.#buttonEl.addEventListener("click", () => {
            if (this.value !== this.#buttonEl.value) {
                this.value = this.#generateValue();
                this.dispatchEvent(new Event("input", {
                    bubbles: true,
                    cancelable: true
                }));
            }
        });
        /* --- */
        this.#alphaEl.addEventListener("input", () => {
            this.value = this.#generateValue();
            this.dispatchEvent(new Event("input", {
                bubbles: true,
                cancelable: true
            }));
        });
        /* --- */
        this.#alphaEl.style.setProperty("--value-color", this.#buttonEl.value);
    }

    #generateValue() {
        return this.#buttonEl.value + (parseInt(this.#alphaEl.value) || 0).toString(16).padStart(2, "0");
    }

    formDisabledCallback(disabled) {
        super.formDisabledCallback(disabled);
        this.#inputEl.disabled = disabled;
        this.#buttonEl.disabled = disabled;
    }

    validityCallback(message) {
        this.#inputEl.setCustomValidity(message);
    }

    focus(options) {
        super.focus(options);
        this.#buttonEl.focus(options);
    }

    set placeholder(value) {
        this.setStringAttribute("placeholder", value);
    }

    get placeholder() {
        return this.getStringAttribute("placeholder");
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [
            ...superObserved,
            "placeholder",
            "readonly"
        ];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "placeholder": {
                if (oldValue != newValue) {
                    this.#inputEl.i18nPlaceholder = this.placeholder || "Color...";
                }
            } break;
            case "readonly": {
                if (oldValue != newValue) {
                    setBooleanAttribute(this.#inputEl, name, this.readOnly);
                    setBooleanAttribute(this.#buttonEl, name, this.readOnly);
                }
            } break;
        }
    }

    checkValid() {
        const value = this.value;
        if (value != null && value !== "" && !REGEX_HEX_8.test(value) && !REGEX_HEX_6.test(value) && !REGEX_HEX_3.test(value)) {
            return "Please enter a valid hexadecimal color (#00000000 - #FFFFFFFF)";
        }
        return super.checkValid();
    }

    renderValue(value) {
        this.#inputEl.value = value ?? "";
        if (REGEX_HEX_8.test(value)) {
            this.#buttonEl.value = value.slice(0, 7);
            this.#alphaEl.value = parseInt(value.slice(7), 16) || 0;
        } else if (REGEX_HEX_6.test(value)) {
            this.#buttonEl.value = value;
            this.#alphaEl.value = 255;
        } else if (REGEX_HEX_3.test(value)) {
            const [r, g, b] = value.slice(1);
            this.#buttonEl.value = `#${r}${r}${g}${g}${b}${b}`;
            this.#alphaEl.value = 255;
        } else {
            this.#buttonEl.value = "#000000";
            this.#alphaEl.value = 255;
        }
        this.#alphaEl.style.setProperty("--value-color", this.#buttonEl.value);
    }

}

FormElementRegistry.register("ColorAlphaInput", ColorAlphaInput);
customElements.define("emc-input-color-alpha", ColorAlphaInput);
registerFocusable("emc-input-color-alpha");
