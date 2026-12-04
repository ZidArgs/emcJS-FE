import {immute} from "@emcjs/core/data/Immutable.js";

export const importMap = immute(JSON.parse(document.head.querySelector("script[type=\"importmap\"]").innerText));
