import Theme from "../../enum/Theme.js";
import CustomElement from "../element/CustomElement.js";
import "../form/button/Button.js";
import "../i18n/I18nLabel.js";
import "../icon/FontIcon.js";

import STYLE from "./ThemeSwitch.js.css" assert {type: "css"};
import TPL from "./ThemeSwitch.js.html" assert {type: "html"};

const ICONS = {
    "": "circle-half-stroke",
    "light": "theme-light",
    "dark": "theme-dark"
};

export default class ThemeSwitch extends CustomElement {

    #buttonEl;

    #iconEl;

    #optionContainerEl;

    #optionAutoEl;

    #optionLightEl;

    #optionDarkEl;

    #isPopupVisible = false;

    constructor() {
        super();
        TPL.apply(this.shadowRoot);
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#buttonEl = this.shadowRoot.getElementById("button");
        this.#iconEl = this.shadowRoot.getElementById("icon");
        this.#optionContainerEl = this.shadowRoot.getElementById("option-container");
        this.#optionAutoEl = this.shadowRoot.getElementById("option-auto");
        this.#optionLightEl = this.shadowRoot.getElementById("option-light");
        this.#optionDarkEl = this.shadowRoot.getElementById("option-dark");
        /* --- */
        this.#buttonEl.addEventListener("click", () => {
            if (this.#isPopupVisible) {
                this.#closePopup();
            } else {
                this.#openPopup();
            }
        });
        this.#optionAutoEl.addEventListener("click", (event) => {
            event.stopPropagation();
            this.value = Theme.AUTO;
            this.#closePopup();
        });
        this.#optionLightEl.addEventListener("click", (event) => {
            event.stopPropagation();
            this.value = Theme.LIGHT;
            this.#closePopup();
        });
        this.#optionDarkEl.addEventListener("click", (event) => {
            event.stopPropagation();
            this.value = Theme.DARK;
            this.#closePopup();
        });
    }

    focus(options) {
        super.focus(options);
        this.#buttonEl.focus(options);
    }

    set value(value) {
        this.setEnumAttribute("value", value, Theme);
    }

    get value() {
        return this.getEnumAttribute("value", Theme);
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [
            ...superObserved,
            "value"
        ];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "value": {
                if (oldValue != newValue) {
                    this.#iconEl.icon = ICONS[newValue] ?? ICONS[""];
                    this.dispatchEvent(new Event("change"));
                }
            } break;
        }
    }

    #openPopup() {
        this.#isPopupVisible = true;
        const thisRect = this.getBoundingClientRect();
        this.#optionContainerEl.style.display = "block";
        this.#optionContainerEl.style.minWidth = `${thisRect.width}px`;
        this.#optionContainerEl.style.zIndex = 200;
        const containerRect = this.#optionContainerEl.getBoundingClientRect();
        if (thisRect.bottom + containerRect.height > window.innerHeight - 25) {
            this.#optionContainerEl.style.bottom = `${window.innerHeight - thisRect.top}px`;
        } else {
            this.#optionContainerEl.style.top = `${thisRect.bottom}px`;
        }
        if (thisRect.left + containerRect.width > window.innerWidth - 25) {
            if (thisRect.right - containerRect.width < 25) {
                this.#optionContainerEl.style.left = "25px";
                this.#optionContainerEl.style.right = "25px";
            } else {
                this.#optionContainerEl.style.right = `${window.innerWidth - thisRect.right}px`;
            }
        } else {
            this.#optionContainerEl.style.left = `${thisRect.left}px`;
        }
    }

    #closePopup() {
        this.#isPopupVisible = false;
        this.#optionContainerEl.style.display = "";
        this.#optionContainerEl.style.bottom = "";
        this.#optionContainerEl.style.top = "";
        this.#optionContainerEl.style.left = "";
        this.#optionContainerEl.style.right = "";
        this.#optionContainerEl.style.zIndex = "";
    }

}

customElements.define("emc-switch-theme", ThemeSwitch);
