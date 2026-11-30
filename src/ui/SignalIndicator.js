import CustomElement from "./element/CustomElement.js";
import TPL from "./SignalIndicator.js.html" assert {type: "html"};
import STYLE from "./SignalIndicator.js.css" assert {type: "css"};

const DEFAULT_THRESHOLD_100 = 50;
const DEFAULT_THRESHOLD_75 = 100;
const DEFAULT_THRESHOLD_50 = 250;
const DEFAULT_THRESHOLD_25 = 1000;

const SIGNAL_NO_ICON = "cross";
const SIGNAL_0_ICON = "signal-0";
const SIGNAL_25_ICON = "signal-25";
const SIGNAL_50_ICON = "signal-50";
const SIGNAL_75_ICON = "signal-75";
const SIGNAL_100_ICON = "signal-100";

export default class SignalIndicator extends CustomElement {

    #signalIconEl;

    constructor() {
        super();
        this.shadowRoot.append(TPL.generate());
        STYLE.apply(this.shadowRoot);
        /* --- */
        this.#signalIconEl = this.shadowRoot.getElementById("signal-icon");
    }

    connectedCallback() {
        super.connectedCallback?.();
        this.#updateIcon();
    }

    set threshold25(value) {
        this.setIntAttribute("threshold25", value);
    }

    get threshold25() {
        return this.getIntAttribute("threshold25") ?? DEFAULT_THRESHOLD_25;
    }

    set threshold50(value) {
        this.setIntAttribute("threshold50", value);
    }

    get threshold50() {
        return this.getIntAttribute("threshold50") ?? DEFAULT_THRESHOLD_50;
    }

    set threshold75(value) {
        this.setIntAttribute("threshold75", value);
    }

    get threshold75() {
        return this.getIntAttribute("threshold75") ?? DEFAULT_THRESHOLD_75;
    }

    set threshold100(value) {
        this.setIntAttribute("threshold100", value);
    }

    get threshold100() {
        return this.getIntAttribute("threshold100") ?? DEFAULT_THRESHOLD_100;
    }

    set ping(value) {
        this.setIntAttribute("ping", value);
    }

    get ping() {
        return this.getIntAttribute("ping");
    }

    static get observedAttributes() {
        const superObserved = super.observedAttributes ?? [];
        return [...superObserved, "ping", "threshold25", "threshold50", "threshold75", "threshold100"];
    }

    attributeChangedCallback(name, oldValue, newValue) {
        super.attributeChangedCallback?.(name, oldValue, newValue);
        switch (name) {
            case "ping":
            case "threshold25":
            case "threshold50":
            case "threshold75":
            case "threshold100": {
                if (oldValue != newValue) {
                    this.#updateIcon();
                }
            } break;
        }
    }

    #updateIcon() {
        const time = this.ping;
        if (time == null) {
            this.#signalIconEl.title = "Ping: unknown";
            this.#signalIconEl.icon = SIGNAL_NO_ICON;
        } else {
            this.#signalIconEl.title = `Ping: ${time}ms`;
            this.#signalIconEl.icon = this.#getPingIcon(time);
        }
    }

    #getPingIcon(time) {
        if (time <= this.threshold100) {
            return SIGNAL_100_ICON;
        }
        if (time <= this.threshold75) {
            return SIGNAL_75_ICON;
        }
        if (time <= this.threshold50) {
            return SIGNAL_50_ICON;
        }
        if (time <= this.threshold25) {
            return SIGNAL_25_ICON;
        }
        return SIGNAL_0_ICON;
    }

}

customElements.define("emc-signal-indicator", SignalIndicator);
