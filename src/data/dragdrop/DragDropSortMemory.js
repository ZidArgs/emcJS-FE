import {isEqual} from "@emcjs/core/util/helper/Comparator.js";

export default class DragDropSortMemory {

    #draggedElement;

    #sortOrder;

    constructor(draggedElement, sortOrder) {
        this.#draggedElement = draggedElement;
        this.#sortOrder = [...sortOrder];
    }

    get draggedElement() {
        return this.#draggedElement;
    }

    get sortOrder() {
        return [...this.#sortOrder];
    }

    sortChanged(newSortOrder) {
        return !isEqual(newSortOrder, this.#sortOrder);
    }

}
