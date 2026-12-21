// Gerado de `road7th/manager/KeyManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { GameManager } from "./GameManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { PromptManager } from "../game/view/prompt/PromptManager";
import { GameKeyEvent } from "../events/GameKeyEvent";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { Stage } from "@ddt/flash/display/Stage";

export class KeyManager extends EventDispatcher {
  declare _lockKey: Dictionary;

  static _instance: KeyManager = null;
  declare static VK_SPACE: number;
  static readonly VK_LEFT: number = 37;
  static readonly VK_RIGHT: number = 39;
  static readonly VK_A: number = 65;
  static readonly VK_D: number = 68;

  constructor(target: IEventDispatcher = null) {
    super(target);
    $init(this);
  }

  static get Instance(): KeyManager {
    var _loc1_: any = KeyManager._instance || new KeyManager();
    KeyManager._instance = KeyManager._instance || new KeyManager();
    return _loc1_;
  }

  start(stage: Stage): void {
    this._lockKey = new Dictionary();
    stage.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "_keyDownFun"));
    stage.addEventListener(KeyboardEvent.KEY_UP, $m(this, "_keyUpFun"));
  }

  _keyDownFun(e: KeyboardEvent): void {
    if (GameManager.Instance.Current == null || GameManager.Instance.Current.currentLiving == null) {
      return;
    }
    if (!GameManager.Instance.Current.currentLiving.isSelf && e.keyCode == Keyboard.SPACE) {
      PromptManager.Instance.show(PromptManager.Instance.SHOW_INFO_YOUCANNOTDO);
    }
    if (Boolean(this._lockKey.get("all"))) {
      return;
    }
    if (!this._lockKey.get(String(e.keyCode))) {
      this.dispatchEvent(new GameKeyEvent(GameKeyEvent.KEY_DOWN, e.keyCode));
    }
  }

  _keyUpFun(e: KeyboardEvent): void {
    if (Boolean(this._lockKey.get("all"))) {
      return;
    }
    if (!this._lockKey.get(String(e.keyCode))) {
      this.dispatchEvent(new GameKeyEvent(GameKeyEvent.KEY_UP, e.keyCode));
    }
  }

  lockKeyNum(num: number): void {
    num |= 0;
    this._lockKey.set(String(num), "lock");
  }

  lockAllKey(): void {
    this._lockKey.set("all", "lock");
  }

  openKeyNum(num: number): void {
    num |= 0;
    this._lockKey.set(String(num), null);
  }

  openAllKey(): void {
    this._lockKey = new Dictionary();
  }

  openUnlockKey(): void {
    this._lockKey.set("all", null);
  }

}
$class(KeyManager, "road7th.manager.KeyManager", {
  fields(this: KeyManager) {
    this._lockKey ??= null;
  },
});
$statics(KeyManager, ["VK_SPACE"], () => {
  KeyManager.VK_SPACE = Keyboard.SPACE;
});
