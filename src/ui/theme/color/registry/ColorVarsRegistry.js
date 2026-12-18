class ColorVarsRegistry extends EventTarget {

    #vars = new Set();

    add(key) {
        if (!this.#vars.has(key)) {
            this.#vars.add(key);
            const event = new Event("change");
            this.dispatchEvent(event);
        }
    }

    has(key) {
        return this.#vars.has(key);
    }

    delete(key) {
        if (this.#vars.has(key)) {
            this.#vars.delete(key);
            const event = new Event("change");
            this.dispatchEvent(event);
        }
    }

    clear() {
        if (this.#vars.size > 0) {
            this.#vars.clear();
            const event = new Event("change");
            this.dispatchEvent(event);
        }
    }

    addAll(keys) {
        if (!Array.isArray(keys)) {
            throw new TypeError("keys has to be an array");
        }
        let changed = false;
        for (const key of keys) {
            if (!this.#vars.has(key)) {
                this.#vars.add(key);
                changed = true;
            }
        }
        if (changed) {
            const event = new Event("change");
            this.dispatchEvent(event);
        }
    }

    getAll() {
        return [...this.#vars];
    }

    [Symbol.iterator]() {
        return this.#vars[Symbol.iterator]();
    }

}

export default new ColorVarsRegistry();
