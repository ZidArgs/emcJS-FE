import Enum from "@emcjs/core/enum/Enum.js";

export default class ToastType extends Enum {

    static DEFAULT = new this("default");

    static INFO = new this("info");

    static SUCCESS = new this("success");

    static WARNING = new this("warning");

    static ERROR = new this("error");

}
