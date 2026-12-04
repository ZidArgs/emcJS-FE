import {isEqual} from "@emcjs/core/util/helper/Comparator.js";
import {deepClone} from "@emcjs/core/util/helper/DeepClone.js";

const BRROADCAST_PREFIX = "emcJS::SyncMemoryStorage::";

const INSTANCES = new Map();

export default class MemoryStorageSynced extends EventTarget {

    #storage = new Map();

    #syncChannel;

    constructor(name) {
        if (INSTANCES.has(name)) {
            return INSTANCES.get(name);
        }
        super();
        INSTANCES.set(name, this);
        // event
        this.#syncChannel = new BroadcastChannel(`${BRROADCAST_PREFIX}${name}`);
        this.#syncChannel.addEventListener("message", (event) => {
            const {
                type, data
            } = event.data;

            switch (type) {
                case "clear": {
                    this.#doClear();
                } break;
                case "load": {
                    this.#doLoad(data);
                } break;
                case "change": {
                    this.#doSetAll(data);
                } break;
            }
        });
    }

    set(key, value) {
        if (this.#setValue(key, value)) {
            const oldValue = this.#storage.get(key);
            // sync
            this.#syncChannel.postMessage({
                "type": "change",
                "data": {[key]: value}
            });
            // change event
            const ev = new Event("change");
            ev.data = {[key]: value};
            ev.changes = {
                [key]: {
                    oldValue,
                    newValue: value
                }
            };
            this.dispatchEvent(ev);
        }
    }

    get(key, value) {
        const res = this.#storage.get(key);
        return res ?? value;
    }

    has(key) {
        return this.#storage.has(key);
    }

    delete(key) {
        const oldValue = this.get(key);
        if (oldValue != null) {
            this.#storage.delete(key);
            // sync
            this.#syncChannel.postMessage({
                "type": "change",
                "data": {[key]: null}
            });
            // change event
            const ev = new Event("change");
            ev.data = {[key]: null};
            ev.changes = {
                [key]: {
                    oldValue,
                    newValue: null
                }
            };
            this.dispatchEvent(ev);
        }
    }

    clear() {
        this.#doClear();
        // sync
        this.#syncChannel.postMessage({"type": "clear"});
    }

    keys(filter) {
        const keys = this.#storage.keys();
        if (typeof filter === "string") {
            return keys.filter((key) => key.startsWith(filter));
        }
        return keys;
    }

    setAll(data) {
        const values = this.#doSetAll(data);
        if (Object.keys(values).length) {
            // sync
            this.#syncChannel.postMessage({
                "type": "change",
                "data": values
            });
        }
    }

    getAll(filter) {
        const entries = this.#storage.entries();
        if (typeof filter === "string") {
            return entries.filter(([key]) => key.startsWith(filter));
        }
        const res = entries.map(([key, value]) => [key, deepClone(value)]);
        return Object.fromEntries(res);
    }

    serialize() {
        return this.getAll();
    }

    deserialize(data = {}) {
        const values = this.#doLoad(data);
        // sync
        this.#syncChannel.postMessage({
            "type": "load",
            "data": values
        });
    }

    #doClear() {
        this.#storage.clear();
        // clear event
        const ev = new Event("clear");
        this.dispatchEvent(ev);
    }

    #doSetAll(data) {
        const values = {};
        const changes = {};
        for (const key in data) {
            const newValue = data[key];
            if (this.#setValue(key, newValue)) {
                const oldValue = this.get(key);
                values[key] = newValue;
                changes[key] = {
                    oldValue,
                    newValue
                };
            }
        }
        if (Object.keys(values).length) {
            // change event
            const ev = new Event("change");
            ev.data = values;
            ev.changes = changes;
            this.dispatchEvent(ev);
        }

        return values;
    }

    #doLoad(data) {
        this.#storage.clear();
        const values = {};
        for (const key in data) {
            const newValue = data[key];
            if (this.#setValue(key, newValue)) {
                values[key] = newValue;
            }
        }
        // load event
        const ev = new Event("load");
        ev.data = values;
        this.dispatchEvent(ev);
        // ---
        return values;
    }

    #setValue(key, value) {
        const oldValue = this.#storage.get(key);
        if (!isEqual(oldValue, value)) {
            if (value == null) {
                this.#storage.delete(key);
            } else {
                const clonedValue = deepClone(value);
                this.#storage.set(key, clonedValue);
            }
            return true;
        }
        return false;
    }

}
