export function attachButtonAction(buttonEl, actionFn) {
    buttonEl.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();
        actionFn(event);
    });
    buttonEl.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            event.stopPropagation();
            actionFn(event);
        }
    });
}
