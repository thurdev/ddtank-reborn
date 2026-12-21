// Gerado de `org/aswing/KeyStroke.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics } from "@ddt/flash/as3";
import { KeyType } from "./KeyType";

export class KeyStroke {
  declare codeString: string;
  declare code: number;

  declare static VK_0: KeyStroke;
  declare static VK_1: KeyStroke;
  declare static VK_2: KeyStroke;
  declare static VK_3: KeyStroke;
  declare static VK_4: KeyStroke;
  declare static VK_5: KeyStroke;
  declare static VK_6: KeyStroke;
  declare static VK_7: KeyStroke;
  declare static VK_8: KeyStroke;
  declare static VK_9: KeyStroke;
  declare static VK_A: KeyStroke;
  declare static VK_B: KeyStroke;
  declare static VK_C: KeyStroke;
  declare static VK_D: KeyStroke;
  declare static VK_E: KeyStroke;
  declare static VK_F: KeyStroke;
  declare static VK_G: KeyStroke;
  declare static VK_H: KeyStroke;
  declare static VK_I: KeyStroke;
  declare static VK_J: KeyStroke;
  declare static VK_K: KeyStroke;
  declare static VK_L: KeyStroke;
  declare static VK_M: KeyStroke;
  declare static VK_N: KeyStroke;
  declare static VK_O: KeyStroke;
  declare static VK_P: KeyStroke;
  declare static VK_Q: KeyStroke;
  declare static VK_R: KeyStroke;
  declare static VK_S: KeyStroke;
  declare static VK_T: KeyStroke;
  declare static VK_U: KeyStroke;
  declare static VK_V: KeyStroke;
  declare static VK_W: KeyStroke;
  declare static VK_X: KeyStroke;
  declare static VK_Y: KeyStroke;
  declare static VK_Z: KeyStroke;
  declare static VK_F1: KeyStroke;
  declare static VK_F2: KeyStroke;
  declare static VK_F3: KeyStroke;
  declare static VK_F4: KeyStroke;
  declare static VK_F5: KeyStroke;
  declare static VK_F6: KeyStroke;
  declare static VK_F7: KeyStroke;
  declare static VK_F8: KeyStroke;
  declare static VK_F9: KeyStroke;
  declare static VK_F10: KeyStroke;
  declare static VK_F11: KeyStroke;
  declare static VK_F12: KeyStroke;
  declare static VK_F13: KeyStroke;
  declare static VK_F14: KeyStroke;
  declare static VK_F15: KeyStroke;
  declare static VK_NUMPAD_0: KeyStroke;
  declare static VK_NUMPAD_1: KeyStroke;
  declare static VK_NUMPAD_2: KeyStroke;
  declare static VK_NUMPAD_3: KeyStroke;
  declare static VK_NUMPAD_4: KeyStroke;
  declare static VK_NUMPAD_5: KeyStroke;
  declare static VK_NUMPAD_6: KeyStroke;
  declare static VK_NUMPAD_7: KeyStroke;
  declare static VK_NUMPAD_8: KeyStroke;
  declare static VK_NUMPAD_9: KeyStroke;
  declare static VK_NUMPAD_MULTIPLY: KeyStroke;
  declare static VK_NUMPAD_ADD: KeyStroke;
  declare static VK_NUMPAD_ENTER: KeyStroke;
  declare static VK_NUMPAD_SUBTRACT: KeyStroke;
  declare static VK_NUMPAD_DECIMAL: KeyStroke;
  declare static VK_NUMPAD_DIVIDE: KeyStroke;
  declare static VK_BACKSPACE: KeyStroke;
  declare static VK_TAB: KeyStroke;
  declare static VK_ENTER: KeyStroke;
  declare static VK_SHIFT: KeyStroke;
  declare static VK_CONTROL: KeyStroke;
  declare static VK_ESCAPE: KeyStroke;
  declare static VK_SPACE: KeyStroke;
  declare static VK_CAPS_LOCK: KeyStroke;
  declare static VK_NUM_LOCK: KeyStroke;
  declare static VK_SCROLL_LOCK: KeyStroke;
  declare static VK_PAUSE: KeyStroke;
  declare static VK_PAGE_UP: KeyStroke;
  declare static VK_PAGE_DOWN: KeyStroke;
  declare static VK_END: KeyStroke;
  declare static VK_HOME: KeyStroke;
  declare static VK_INSERT: KeyStroke;
  declare static VK_DELETE: KeyStroke;
  declare static VK_LEFT: KeyStroke;
  declare static VK_UP: KeyStroke;
  declare static VK_RIGHT: KeyStroke;
  declare static VK_DOWN: KeyStroke;
  declare static VK_WINDOWS: KeyStroke;
  declare static VK_MENU: KeyStroke;

  constructor(param1: string, param2: number) {
    param2 >>>= 0;
    $init(this);
    this.codeString = param1;
    this.code = param2;
  }

  getDescription(): string {
    return this.codeString;
  }

  getCodeSequence(): any[] {
    return [this.code];
  }

  getCode(): number {
    return this.code;
  }

  toString(): string {
    return "Keyboard[" + $m(this, "getDescription") + "]";
  }

}
$class(KeyStroke, "org.aswing.KeyStroke", {
  implements: [KeyType],
  fields(this: KeyStroke) {
    this.codeString ??= null;
    this.code ??= 0;
  },
});
$statics(KeyStroke, ["VK_0","VK_1","VK_2","VK_3","VK_4","VK_5","VK_6","VK_7","VK_8","VK_9","VK_A","VK_B","VK_C","VK_D","VK_E","VK_F","VK_G","VK_H","VK_I","VK_J","VK_K","VK_L","VK_M","VK_N","VK_O","VK_P","VK_Q","VK_R","VK_S","VK_T","VK_U","VK_V","VK_W","VK_X","VK_Y","VK_Z","VK_F1","VK_F2","VK_F3","VK_F4","VK_F5","VK_F6","VK_F7","VK_F8","VK_F9","VK_F10","VK_F11","VK_F12","VK_F13","VK_F14","VK_F15","VK_NUMPAD_0","VK_NUMPAD_1","VK_NUMPAD_2","VK_NUMPAD_3","VK_NUMPAD_4","VK_NUMPAD_5","VK_NUMPAD_6","VK_NUMPAD_7","VK_NUMPAD_8","VK_NUMPAD_9","VK_NUMPAD_MULTIPLY","VK_NUMPAD_ADD","VK_NUMPAD_ENTER","VK_NUMPAD_SUBTRACT","VK_NUMPAD_DECIMAL","VK_NUMPAD_DIVIDE","VK_BACKSPACE","VK_TAB","VK_ENTER","VK_SHIFT","VK_CONTROL","VK_ESCAPE","VK_SPACE","VK_CAPS_LOCK","VK_NUM_LOCK","VK_SCROLL_LOCK","VK_PAUSE","VK_PAGE_UP","VK_PAGE_DOWN","VK_END","VK_HOME","VK_INSERT","VK_DELETE","VK_LEFT","VK_UP","VK_RIGHT","VK_DOWN","VK_WINDOWS","VK_MENU"], () => {
  KeyStroke.VK_0 = new KeyStroke("0", 48);
  KeyStroke.VK_1 = new KeyStroke("1", 49);
  KeyStroke.VK_2 = new KeyStroke("2", 50);
  KeyStroke.VK_3 = new KeyStroke("3", 51);
  KeyStroke.VK_4 = new KeyStroke("4", 52);
  KeyStroke.VK_5 = new KeyStroke("5", 53);
  KeyStroke.VK_6 = new KeyStroke("6", 54);
  KeyStroke.VK_7 = new KeyStroke("7", 55);
  KeyStroke.VK_8 = new KeyStroke("8", 56);
  KeyStroke.VK_9 = new KeyStroke("9", 57);
  KeyStroke.VK_A = new KeyStroke("A", 65);
  KeyStroke.VK_B = new KeyStroke("B", 66);
  KeyStroke.VK_C = new KeyStroke("C", 67);
  KeyStroke.VK_D = new KeyStroke("D", 68);
  KeyStroke.VK_E = new KeyStroke("E", 69);
  KeyStroke.VK_F = new KeyStroke("F", 70);
  KeyStroke.VK_G = new KeyStroke("G", 71);
  KeyStroke.VK_H = new KeyStroke("H", 72);
  KeyStroke.VK_I = new KeyStroke("I", 73);
  KeyStroke.VK_J = new KeyStroke("J", 74);
  KeyStroke.VK_K = new KeyStroke("K", 75);
  KeyStroke.VK_L = new KeyStroke("L", 76);
  KeyStroke.VK_M = new KeyStroke("M", 77);
  KeyStroke.VK_N = new KeyStroke("N", 78);
  KeyStroke.VK_O = new KeyStroke("O", 79);
  KeyStroke.VK_P = new KeyStroke("P", 80);
  KeyStroke.VK_Q = new KeyStroke("Q", 81);
  KeyStroke.VK_R = new KeyStroke("R", 82);
  KeyStroke.VK_S = new KeyStroke("S", 83);
  KeyStroke.VK_T = new KeyStroke("T", 84);
  KeyStroke.VK_U = new KeyStroke("U", 85);
  KeyStroke.VK_V = new KeyStroke("V", 86);
  KeyStroke.VK_W = new KeyStroke("W", 87);
  KeyStroke.VK_X = new KeyStroke("X", 88);
  KeyStroke.VK_Y = new KeyStroke("Y", 89);
  KeyStroke.VK_Z = new KeyStroke("Z", 90);
  KeyStroke.VK_F1 = new KeyStroke("F1", 112);
  KeyStroke.VK_F2 = new KeyStroke("F2", 113);
  KeyStroke.VK_F3 = new KeyStroke("F3", 114);
  KeyStroke.VK_F4 = new KeyStroke("F4", 115);
  KeyStroke.VK_F5 = new KeyStroke("F5", 116);
  KeyStroke.VK_F6 = new KeyStroke("F6", 117);
  KeyStroke.VK_F7 = new KeyStroke("F7", 118);
  KeyStroke.VK_F8 = new KeyStroke("F8", 119);
  KeyStroke.VK_F9 = new KeyStroke("F9", 120);
  KeyStroke.VK_F10 = new KeyStroke("F10", 121);
  KeyStroke.VK_F11 = new KeyStroke("F11", 122);
  KeyStroke.VK_F12 = new KeyStroke("F12", 123);
  KeyStroke.VK_F13 = new KeyStroke("F13", 124);
  KeyStroke.VK_F14 = new KeyStroke("F14", 125);
  KeyStroke.VK_F15 = new KeyStroke("F15", 126);
  KeyStroke.VK_NUMPAD_0 = new KeyStroke("Numpad_0", 96);
  KeyStroke.VK_NUMPAD_1 = new KeyStroke("Numpad_1", 97);
  KeyStroke.VK_NUMPAD_2 = new KeyStroke("Numpad_2", 98);
  KeyStroke.VK_NUMPAD_3 = new KeyStroke("Numpad_3", 99);
  KeyStroke.VK_NUMPAD_4 = new KeyStroke("Numpad_4", 100);
  KeyStroke.VK_NUMPAD_5 = new KeyStroke("Numpad_5", 101);
  KeyStroke.VK_NUMPAD_6 = new KeyStroke("Numpad_6", 102);
  KeyStroke.VK_NUMPAD_7 = new KeyStroke("Numpad_7", 103);
  KeyStroke.VK_NUMPAD_8 = new KeyStroke("Numpad_8", 104);
  KeyStroke.VK_NUMPAD_9 = new KeyStroke("Numpad_9", 105);
  KeyStroke.VK_NUMPAD_MULTIPLY = new KeyStroke("Numpad_Multiply", 106);
  KeyStroke.VK_NUMPAD_ADD = new KeyStroke("Numpad_Add", 107);
  KeyStroke.VK_NUMPAD_ENTER = new KeyStroke("Numpad_Enter", 108);
  KeyStroke.VK_NUMPAD_SUBTRACT = new KeyStroke("Numpad_Subtract", 109);
  KeyStroke.VK_NUMPAD_DECIMAL = new KeyStroke("Numpad_Decimal", 110);
  KeyStroke.VK_NUMPAD_DIVIDE = new KeyStroke("Numpad_Divide", 111);
  KeyStroke.VK_BACKSPACE = new KeyStroke("Backspace", 8);
  KeyStroke.VK_TAB = new KeyStroke("Tab", 9);
  KeyStroke.VK_ENTER = new KeyStroke("Enter", 13);
  KeyStroke.VK_SHIFT = new KeyStroke("Shift", 16);
  KeyStroke.VK_CONTROL = new KeyStroke("Ctrl", 17);
  KeyStroke.VK_ESCAPE = new KeyStroke("Esc", 27);
  KeyStroke.VK_SPACE = new KeyStroke("Space", 32);
  KeyStroke.VK_CAPS_LOCK = new KeyStroke("Cap", 20);
  KeyStroke.VK_NUM_LOCK = new KeyStroke("Num", 144);
  KeyStroke.VK_SCROLL_LOCK = new KeyStroke("Scroll", 145);
  KeyStroke.VK_PAUSE = new KeyStroke("Pause", 19);
  KeyStroke.VK_PAGE_UP = new KeyStroke("PageUp", 33);
  KeyStroke.VK_PAGE_DOWN = new KeyStroke("PageDown", 34);
  KeyStroke.VK_END = new KeyStroke("End", 35);
  KeyStroke.VK_HOME = new KeyStroke("Home", 36);
  KeyStroke.VK_INSERT = new KeyStroke("Insert", 45);
  KeyStroke.VK_DELETE = new KeyStroke("Delete", 46);
  KeyStroke.VK_LEFT = new KeyStroke("Left", 37);
  KeyStroke.VK_UP = new KeyStroke("Up", 38);
  KeyStroke.VK_RIGHT = new KeyStroke("Right", 39);
  KeyStroke.VK_DOWN = new KeyStroke("Down", 40);
  KeyStroke.VK_WINDOWS = new KeyStroke("Win", 91);
  KeyStroke.VK_MENU = new KeyStroke("Menu", 93);
});
