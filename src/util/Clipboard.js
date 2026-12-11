export async function writeTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            // ignore
        }
    }
    return false;
}

export async function writeJSONToClipboard(obj) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.writeText(JSON.stringify(obj));
            return true;
        } catch {
            // ignore
        }
    }
    return false;
}

export async function writeToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            await navigator.clipboard.write(text);
            return true;
        } catch {
            // ignore
        }
    }
    return false;
}

export async function readTextFromClipboard() {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            return await navigator.clipboard.readText();
        } catch {
            // ignore
        }
    }
    return null;
}

export async function readJSONFromClipboard() {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            return JSON.parse(await navigator.clipboard.readText());
        } catch {
            // ignore
        }
    }
    return null;
}

export async function readFromClipboard() {
    if (navigator.clipboard && window.isSecureContext) {
        try {
            return await navigator.clipboard.read();
        } catch {
            // ignore
        }
    }
    return null;
}
