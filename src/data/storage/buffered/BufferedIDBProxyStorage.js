import BufferedStorage from "@emcjs/core/data/storage/buffered/BufferedStorage.js";
import EventTargetManager from "@emcjs/core/util/event/EventTargetManager.js";
import IDBStorage from "../IDBStorage.js";

const BRROADCAST_PREFIX = "emcJS::BufferedIDBProxyStorage::";

const INSTANCES = new Map();

export default class BufferedIDBProxyStorage extends BufferedStorage {

    #storage;

    #eventManager = new EventTargetManager();

    #syncChannel;

    static async create(name, ...args) {
        const inst = new this(name, ...args);
        return await inst.awaitLoaded();
    }

    constructor(name) {
        if (INSTANCES.has(name)) {
            return INSTANCES.get(name);
        }
        super();
        this.#createStorage(name);
        INSTANCES.set(name, this);
        // ---
        this.#syncChannel = new BroadcastChannel(`${BRROADCAST_PREFIX}${name}`);
        this.#syncChannel.addEventListener("message", (event) => {
            const {
                type, data
            } = event.data;
            this.#eventManager.active = false;
            switch (type) {
                case "clear": {
                    this.clear();
                } break;
                case "load": {
                    this.deserialize(data);
                } break;
                case "change": {
                    this.setAll(data);
                } break;
            }
            this.#eventManager.active = true;
        });
        // ---
        this.#eventManager.set("change", (event) => {
            this.#storage.setAll(event.data);
            this.#syncChannel.postMessage({
                "type": "change",
                "data": event.data
            });
        });
        this.#eventManager.set("load", (event) => {
            this.#storage.clear().then(() => this.#storage.setAll(event.data));
            this.#syncChannel.postMessage({
                "type": "load",
                "data": event.data
            });
        });
        this.#eventManager.set("clear", () => {
            this.#storage.clear();
            this.#syncChannel.postMessage({"type": "clear"});
        });
    }

    clone() {
        return this;
    }

    async #createStorage(name) {
        const storage = new IDBStorage(name);
        try {
            const data = await storage.getAll();
            this.deserialize(data);
            const ev = new Event("init");
            this.dispatchEvent(ev);
        } catch (err) {
            console.error(err);
            const ev = new Event("error");
            ev.data = err;
            this.dispatchEvent(ev);
        }
        this.#eventManager.switchTarget(this);
        this.#storage = storage;
    }

    awaitLoaded() {
        return new Promise((resolve, reject) => {
            if (this.#storage != null) {
                resolve(this);
            } else {
                const successHandler = () => {
                    resolve(this);
                    this.removeEventListener("init", successHandler);
                    this.removeEventListener("error", errorHandler);
                };
                const errorHandler = (event) => {
                    reject(event.data);
                    this.removeEventListener("init", successHandler);
                    this.removeEventListener("error", errorHandler);
                };
                this.addEventListener("init", successHandler);
                this.addEventListener("error", errorHandler);
            }
        });
    }

    async resync() {
        await this.awaitLoaded();
        const data = await this.#storage.getAll();
        this.deserialize(data);
    }

}
