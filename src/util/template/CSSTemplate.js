import "../../polyfills/adoptedStyleSheet.polyfill.js";

const URI_REGEXP = /(url\((?:"|')?)(.*?)((?:"|')?\))/g;

const INDEX = new Map();

export default class CSSTemplate {

    #stylesheet;

    constructor(rules, baseUrl) {
        if (rules instanceof CSSStyleSheet) {
            this.#stylesheet = rules;
        } else if (typeof rules === "string") {
            if (baseUrl) {
                rules = resolveBaseUrl(rules, baseUrl);
            }
            if ("replaceSync" in CSSStyleSheet.prototype) {
                const styleSheet = new CSSStyleSheet(/* {baseUrl} */);
                styleSheet.replaceSync(rules);
                this.#stylesheet = styleSheet;
            } else {
                const element = document.createElement("style");
                element.innerHTML = rules;
                this.#stylesheet = element;
            }
        }
    }

    apply(target) {
        if (target instanceof Document || target instanceof ShadowRoot) {
            target.adoptedStyleSheets.push(this.#stylesheet);
        }
    }

    register(ref) {
        INDEX.set(ref, this);
    }

    static register(ref, style) {
        if (style instanceof CSSTemplate) {
            INDEX.set(ref, style);
        }
    }

    static getStyle(ref) {
        return INDEX.get(ref);
    }

}

function resolveBaseUrl(rules, baseUrl) {
    return rules.replace(URI_REGEXP, (match, prefix, urlValue, postfix) => {
        if (urlValue.startsWith("data:")) {
            return match;
        }
        const resultUrl = new URL(urlValue, baseUrl);
        const resultPath = resultUrl.pathname;
        return `${prefix}${resultPath}${postfix}`;
    });
}
