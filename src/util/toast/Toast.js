import ToastPosition from "../../enum/toast/ToastPosition.js";
import ToastType from "../../enum/toast/ToastType.js";
import ToastContainer from "../../ui/toast/ToastContainer.js";
import ToastMessage from "../../ui/toast/ToastMessage.js";

const CONTAINERS = new Map();

const DEFAULT_AUTOCLOSE_TIME = 5000;

export default class Toast {

    #toastEl;

    static POSITION = ToastPosition;

    static TYPE = ToastType;

    constructor(options) {
        if (typeof options === "string") {
            options = {text: options};
        }
        const {
            position = ToastPosition.defaultValue,
            type = ToastType.defaultValue,
            text = "",
            canClose = false,
            autoCloseTime = 0,
            showProgress = false,
            pauseOnFocusLoss = false,
            onAction,
            onClose
        } = options ?? {};

        const toastPosition = ToastPosition.get(position);
        const containerEl = Toast.#getOrCreateContainer(toastPosition);

        this.#toastEl = new ToastMessage();
        this.#toastEl.type = type;
        this.#toastEl.canClose = canClose;
        this.#toastEl.autoCloseTime = autoCloseTime;
        this.#toastEl.showProgress = showProgress;
        this.#toastEl.pauseOnFocusLoss = pauseOnFocusLoss;
        this.#toastEl.text = text;

        this.#toastEl.addEventListener("action", (event) => {
            if (typeof onAction === "function") {
                onAction(event);
            }
        });

        this.#toastEl.addEventListener("close", () => {
            if (!containerEl.hasChildNodes()) {
                containerEl.remove();
            }
            if (typeof onClose === "function") {
                onClose();
            }
        });

        containerEl.append(this.#toastEl);
    }

    remove() {
        this.#toastEl.remove();
    }

    updateText(text) {
        this.#toastEl.text = text;
        return this;
    }

    updateAutoClose(autoCloseTime) {
        this.#toastEl.autoCloseTime = autoCloseTime;
        return this;
    }

    updateShowProgress(value) {
        this.#toastEl.showProgress = value;
        return this;
    }

    updatePauseOnFocusLoss(value) {
        this.#toastEl.pauseOnFocusLoss = value;
        return this;
    }

    static #getOrCreateContainer(position) {
        const containerEl = CONTAINERS.getOrInsertComputed(position, () => {
            const newContainerEl = new ToastContainer();
            newContainerEl.position = position;
            return newContainerEl;
        });
        if (!document.contains(containerEl)) {
            document.body.append(containerEl);
        }
        return containerEl;
    }

    static show(options) {
        if (typeof options === "string") {
            options = {text: options};
        }
        return new Toast({
            canClose: true,
            autoCloseTime: DEFAULT_AUTOCLOSE_TIME,
            showProgress: true,
            ...options,
            type: ToastType.DEFAULT
        });
    }

    static info(options) {
        if (typeof options === "string") {
            options = {text: options};
        }
        return new Toast({
            canClose: true,
            autoCloseTime: DEFAULT_AUTOCLOSE_TIME,
            showProgress: true,
            pauseOnFocusLoss: true,
            ...options,
            type: ToastType.INFO
        });
    }

    static success(options) {
        if (typeof options === "string") {
            options = {text: options};
        }
        return new Toast({
            canClose: true,
            autoCloseTime: DEFAULT_AUTOCLOSE_TIME,
            showProgress: true,
            pauseOnFocusLoss: true,
            ...options,
            type: ToastType.SUCCESS
        });
    }

    static warn(options) {
        if (typeof options === "string") {
            options = {text: options};
        }
        return new Toast({
            canClose: true,
            autoCloseTime: DEFAULT_AUTOCLOSE_TIME,
            showProgress: true,
            pauseOnFocusLoss: true,
            ...options,
            type: ToastType.WARNING
        });
    }

    static error(options) {
        if (typeof options === "string") {
            options = {text: options};
        }
        return new Toast({
            canClose: true,
            pauseOnFocusLoss: true,
            ...options,
            type: ToastType.ERROR
        });
    }

}

window.Toast = Toast;
