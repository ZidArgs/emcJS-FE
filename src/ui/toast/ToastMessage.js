import ToastType from "../../enum/toast/ToastType.js";
import CustomElement from "../element/CustomElement.js";

import STYLE from "./ToastMessage.js.css" assert {type: "css"};
import TPL from "./ToastMessage.js.html" assert {type: "html"};

// TODO add theming
export default class ToastMessage extends CustomElement {

    #autocloseEl;

    #textEl;

    constructor() {
        /* --- */
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#autocloseEl = this.shadowRoot.getElementById("autoclose");
        this.#textEl = this.shadowRoot.getElementById("text");
        /* --- */
        this.addEventListener("click", (event) => {
            event.stopPropagation();
            const actionEvent = new Event("action", {
                bubbles: true,
                cancelable: true
            });
            this.dispatchEvent(actionEvent);
            if (!actionEvent.defaultPrevented && this.canClose) {
                this.remove();
            }
        });
        this.#autocloseEl.addEventListener("animationend", (event) => {
            event.stopPropagation();
            this.remove();
        });
        /* --- */
        window.addEventListener("blur", () => {
            if (this.pauseOnFocusLoss) {
                this.#autocloseEl.classList.add("paused");
            }
        });
        window.addEventListener("focus", () => {
            this.#autocloseEl.classList.remove("paused");
        });
    }

    remove() {
        this.classList.add("fade-out");
        if (this.getAnimations().length) {
            this.addEventListener("animationend", (event) => {
                event.stopPropagation();
                super.remove();
                this.dispatchEvent(new Event("close"));
            });
        } else {
            super.remove();
            this.dispatchEvent(new Event("close"));
        }
    }

    set type(value) {
        this.setEnumAttribute("type", value, ToastType);
    }

    get type() {
        return this.getEnumAttribute("type", ToastType);
    }

    set text(value) {
        this.setStringAttribute("text", value);
    }

    get text() {
        return this.getStringAttribute("text");
    }

    set canClose(value) {
        this.setBooleanAttribute("can-close", value);
    }

    get canClose() {
        return this.getBooleanAttribute("can-close");
    }

    set autoCloseTime(value) {
        this.setIntAttribute("autoclose-time", value, 0);
    }

    get autoCloseTime() {
        return this.getIntAttribute("autoclose-time");
    }

    set showProgress(value) {
        this.setBooleanAttribute("show-progress", value);
    }

    get showProgress() {
        return this.getBooleanAttribute("show-progress");
    }

    set pauseOnFocusLoss(value) {
        this.setBooleanAttribute("pause-on-focus-loss", value);
    }

    get pauseOnFocusLoss() {
        return this.getBooleanAttribute("pause-on-focus-loss");
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [...superObserved, "text", "autoclose-time"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        if (oldValue != newValue) {
            switch (name) {
                case "autoclose-time": {
                    this.#applyAutoClose();
                } break;
                case "text": {
                    this.#textEl.innerText = newValue ?? "";
                } break;
            }
        }
    }

    #applyAutoClose() {
        const time = this.autoCloseTime;
        if (time && time > 0) {
            this.#autocloseEl = this.shadowRoot.getElementById("autoclose");
            this.#autocloseEl.style.animation = `autoclose ${time}ms linear 1`;
        }
    }

}

customElements.define("emc-toast-message", ToastMessage);
