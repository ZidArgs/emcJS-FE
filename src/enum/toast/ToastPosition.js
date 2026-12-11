import Enum from "@emcjs/core/enum/Enum.js";

export default class ToastPosition extends Enum {

    static TOP_RIGHT = new this("top-right");

    static TOP_CENTER = new this("top-center");

    static TOP_LEFT = new this("top-left");

    static BOTTOM_RIGHT = new this("bottom-right");

    static BOTTOM_CENTER = new this("bottom-center");

    static BOTTOM_LEFT = new this("bottom-left");

}
