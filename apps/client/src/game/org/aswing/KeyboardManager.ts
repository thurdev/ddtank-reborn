// Gerado de `org/aswing/KeyboardManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ASWingVector } from "./util/ASWingVector";
import { KeyMap } from "./KeyMap";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Event } from "@ddt/flash/events/Event";
import type { Stage } from "@ddt/flash/display/Stage";
import type { KeyType } from "./KeyType";

export class KeyboardManager extends EventDispatcher {
  declare keymaps: ASWingVector;
  declare keySequence: ASWingVector;
  declare selfKeyMap: KeyMap;
  declare inited: boolean;
  declare keyJustActed: boolean;
  declare isStopDispatching: boolean;
  declare mnemonicModifier: any[];

  static instance: KeyboardManager = null;

  constructor() {
    super();
    $init(this);
    this.inited = false;
    this.keyJustActed = false;
    this.keymaps = new ASWingVector();
    this.keySequence = new ASWingVector();
    this.selfKeyMap = new KeyMap();
    this.mnemonicModifier = [Keyboard.CONTROL, Keyboard.SHIFT];
    this.registerKeyMap(this.selfKeyMap);
  }

  static getInstance(): KeyboardManager {
    if (KeyboardManager.instance == null) {
      KeyboardManager.instance = new KeyboardManager();
    }
    return KeyboardManager.instance;
  }

  static isDown(param1: number): boolean {
    param1 >>>= 0;
    return KeyboardManager.getInstance().isKeyDown(param1);
  }

  init(param1: Stage): void {
    if (!this.inited) {
      this.inited = true;
      param1.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onKeyDown"), false, 0, true);
      param1.addEventListener(KeyboardEvent.KEY_UP, $m(this, "__onKeyUp"), false, 0, true);
      param1.addEventListener(Event.DEACTIVATE, $m(this, "__deactived"), false, 0, true);
    }
  }

  dispatchEvent(param1: Event): boolean {
    if (this.isStopDispatching) {
      return false;
    }
    return super.dispatchEvent(param1);
  }

  registerKeyMap(param1: KeyMap): void {
    if (!this.keymaps.contains(param1)) {
      this.keymaps.append(param1);
    }
  }

  unregisterKeyMap(param1: KeyMap): void {
    this.keymaps.remove(param1);
  }

  registerKeyAction(param1: KeyType, param2: Function): void {
    this.selfKeyMap.registerKeyAction(param1, param2);
  }

  unregisterKeyAction(param1: KeyType, param2: Function): void {
    this.selfKeyMap.unregisterKeyAction(param1, param2);
  }

  isKeyDown(param1: number): boolean {
    param1 >>>= 0;
    return this.keySequence.contains(param1);
  }

  setMnemonicModifier(param1: any[]): void {
    this.mnemonicModifier = param1.concat();
  }

  isMnemonicModifierDown(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this.mnemonicModifier.length) {
      if (!this.isKeyDown(this.mnemonicModifier[_loc1_])) {
        return false;
      }
      _loc1_++;
    }
    return this.mnemonicModifier.length > 0;
  }

  isKeyJustActed(): boolean {
    return this.keyJustActed;
  }

  __onKeyDown(param1: KeyboardEvent): void {
    var _loc5_: KeyMap = null;
    this.dispatchEvent(param1);
    var _loc2_: number = param1.keyCode;
    if (!this.keySequence.contains(_loc2_) && _loc2_ < 139) {
      this.keySequence.append(_loc2_);
    }
    this.keyJustActed = false;
    var _loc3_: number = this.keymaps.size();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = (this.keymaps.get(_loc4_) as KeyMap);
      if (_loc5_.fireKeyAction(this.keySequence.toArray())) {
        this.keyJustActed = true;
      }
      _loc4_++;
    }
  }

  __onKeyUp(param1: KeyboardEvent): void {
    this.dispatchEvent(param1);
    var _loc2_: number = param1.keyCode;
    this.keySequence.remove(_loc2_);
    if (!param1.ctrlKey) {
      this.keySequence.remove(Keyboard.CONTROL);
    }
    if (!param1.shiftKey) {
      this.keySequence.remove(Keyboard.SHIFT);
    }
  }

  __deactived(param1: Event): void {
    this.keySequence.clear();
  }

  reset(): void {
    this.keySequence.clear();
  }

}
$class(KeyboardManager, "org.aswing.KeyboardManager", {
  fields(this: KeyboardManager) {
    this.keymaps ??= null;
    this.keySequence ??= null;
    this.selfKeyMap ??= null;
    this.inited ??= false;
    this.keyJustActed ??= false;
    this.isStopDispatching ??= false;
    this.mnemonicModifier ??= null;
  },
  describe: "v:isStopDispatching:Boolean",
});
