import {isNull} from "@emcjs/core/util/helper/CheckType.js";

import {
    readTextFromClipboard, writeTextToClipboard
} from "../../../util/Clipboard.js";
import Toast from "../../../util/toast/Toast.js";
import "../../form/button/Button.js";
import "../../form/element/input/code/CodeInput.js";
import ModalDialog from "../ModalDialog.js";

import STYLE from "./ModalDialogCodeInput.js.css" assert {type: "css"};
import TPL from "./ModalDialogCodeInput.js.html" assert {type: "html"};

export default class ModalDialogCodeInput extends ModalDialog {

    #contentEl;

    #footerEl;

    #inputEl;

    #errorEl;

    #copyEl;

    #pasteEl;

    #submitEl;

    #cancelEl;

    constructor(caption = "Code Input", options = {}) {
        super(caption, {
            submit: true,
            cancel: true,
            ...options
        });
        this.setIcon({
            type: "font",
            content: "code"
        });
        const els = TPL.generate();
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#contentEl = this.shadowRoot.getElementById("content");
        this.#footerEl = this.shadowRoot.getElementById("footer");
        this.#submitEl = this.shadowRoot.getElementById("submit");
        this.#cancelEl = this.shadowRoot.getElementById("cancel");

        this.#inputEl = els.getElementById("input");
        this.#errorEl = els.getElementById("error");
        this.#inputEl.addEventListener("validity", (event) => {
            const {message} = event;
            this.#errorEl.innerHTML = message;
        });
        this.#inputEl.addEventListener("submit", (event) => {
            this.submit();
            event.stopPropagation();
        });
        this.#errorEl.addEventListener("click", () => {
            this.#inputEl.focus();
        });
        this.#contentEl.append(this.#inputEl);
        this.#contentEl.append(this.#errorEl);

        this.#pasteEl = els.getElementById("paste");
        this.#pasteEl.addEventListener("click", async (event) => {
            if (!this.#inputEl.readOnly) {
                event.stopPropagation();
                event.preventDefault();
                const cbText = await readTextFromClipboard();
                if (!isNull(cbText)) {
                    this.#inputEl.value = cbText;
                    this.#inputEl.dispatchEvent(new Event("input"));
                    Toast.success({text: "pasted from clipboard"});
                } else {
                    Toast.error({text: "could not paste from clipboard"});
                }
            }
        });
        this.#footerEl.prepend(this.#pasteEl);

        this.#copyEl = els.getElementById("copy");
        this.#copyEl.addEventListener("click", async (event) => {
            event.stopPropagation();
            event.preventDefault();
            if (await writeTextToClipboard(this.#inputEl.value ?? "")) {
                Toast.success({text: "copied to clipboard"});
            } else {
                Toast.error({text: "could not copy to clipboard"});
            }
        });
        this.#footerEl.prepend(this.#copyEl);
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

    get initialFocusElement() {
        return this.#inputEl;
    }

    set readOnly(value) {
        this.#inputEl.readOnly = value;
        this.#submitEl.hidden = value;
        this.#pasteEl.hidden = value;
        this.#cancelEl.text = value ? "close" : "cancel";
    }

    get readOnly() {
        return this.#inputEl.readOnly;
    }

}

customElements.define("emc-modal-dialog-input-code", ModalDialogCodeInput);
