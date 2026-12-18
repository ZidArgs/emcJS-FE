import SimpleDataProvider from "@emcjs/core/util/dataprovider/SimpleDataProvider.js";

import {registerFocusable} from "../../../util/element/ElementFocusManager.js";
import "../../dataview/datagrid/DataGrid.js";
import CustomElement from "../../element/CustomElement.js";
import "../../form/element/components/searchheader/SearchHeader.js";
import "../../form/FormRow.js";
import "./cell/DataGridCellCSSColor.js";

import STYLE from "./ColorGrid.js.css" assert {type: "css"};
import TPL from "./ColorGrid.js.html" assert {type: "html"};

export default class ColorGrid extends CustomElement {

    #searchHeaderEl;

    #gridEl;

    #dataManager;

    constructor() {
        super();
        TPL.apply(this.shadowRoot);
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#searchHeaderEl = this.shadowRoot.getElementById("search-header");
        this.#gridEl = this.shadowRoot.getElementById("grid");
        this.#dataManager = new SimpleDataProvider(this.#gridEl);
        /* --- */
        this.#gridEl.addEventListener("edit", (event) => {
            event.stopPropagation();
            event.preventDefault();
            const {
                value, rowKey
            } = event.data;
            const ev = new Event("color", {
                bubbles: true,
                cancelable: true
            });
            ev.data = {
                name: rowKey,
                value
            };
            this.dispatchEvent(ev);
        });
        /* --- */
        this.#searchHeaderEl.addEventListener("search", () => {
            const options = {filter: {}};
            const seearchValue = this.#searchHeaderEl.search;
            if (seearchValue != "") {
                options.filter = {key: seearchValue};
            }
            this.#dataManager.updateConfig(options);
        }, {capture: true});
    }

    focus(options) {
        super.focus(options);
        this.#searchHeaderEl.focus(options);
    }

    loadValues(values) {
        const data = Object.entries(values).map((row) => {
            return {
                key: row[0],
                color: row[1]
            };
        });
        this.#dataManager.setSource(data);
    }

}

customElements.define("emc-grid-color", ColorGrid);
registerFocusable("emc-grid-color");
