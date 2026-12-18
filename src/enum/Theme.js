import Enum from "@emcjs/core/enum/Enum.js";

export default class Theme extends Enum {

    static AUTO = new this("");

    static LIGHT = new this("light");

    static DARK = new this("dark");

}
