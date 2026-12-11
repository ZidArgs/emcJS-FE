import CustomElement from "../element/CustomElement.js";
import ToastPosition from "../../enum/toast/ToastPosition.js";
import TPL from "./ToastContainer.js.html" assert {type: "html"};
import STYLE from "./ToastContainer.js.css" assert {type: "css"};

export default class ToastContainer extends CustomElement {

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
    }

    set position(value) {
        this.setEnumAttribute("position", value, ToastPosition);
    }

    get position() {
        return this.getEnumAttribute("position", ToastPosition);
    }

}

customElements.define("emc-toast-container", ToastContainer);
