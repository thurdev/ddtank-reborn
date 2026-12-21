// Gerado de `invite/view/NavigationList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ListPanel } from "../../com/pickgliss/ui/controls/ListPanel";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { NavButton } from "./NavButton";

export class NavigationList extends Sprite {
  declare _type: number;
  declare _modeArr: any[];
  declare _buttons: any[];
  declare _list: ListPanel;
  declare _listBack: DisplayObject;
  declare _listArr: any[];

  constructor() {
    super();
    $init(this);
    this.configUI();
  }

  configUI(): void {
    this._listBack = ComponentFactory.Instance.creatComponentByStylename("invite.list.BackgroundList");
    this.addChild(this._listBack);
  }

  get type(): number {
    return this._type;
  }

  set type(param1: number) {
    param1 |= 0;
  }

  get list(): any[] {
    return this._listArr;
  }

  set list(param1: any[]) {
  }

  get mode(): string {
    var _loc1_: string = "";
    var _loc2_: number = 0;
    while (_loc2_ < this._modeArr.length) {
      _loc1_ += this._modeArr[_loc2_] + ",";
      _loc2_++;
    }
    return _loc1_.substr(0, _loc1_.length - 1);
  }

  set mode(param1: string) {
    this._modeArr = param1.split(",");
  }

  addNavButton(param1: NavButton, param2: number): void {
    param2 |= 0;
    var _loc3_: ButtonProxy = new ButtonProxy();
    _loc3_.button = param1;
    _loc3_.type = param2;
    this._buttons.push(_loc3_);
  }

  setNavigationPos(param1: number): void {
    param1 |= 0;
  }

  dispose(): void {
  }

}
$class(NavigationList, "invite.view.NavigationList", {
  implements: [Disposeable],
  fields(this: NavigationList) {
    this._type ??= 0;
    this._modeArr ??= null;
    this._buttons ??= null;
    this._list ??= null;
    this._listBack ??= null;
    this._listArr ??= null;
  },
  describe: "a:type:int:readwrite;a:list:Array:readwrite;a:mode:String:readwrite",
});

class ButtonProxy {
  declare button: NavButton;
  declare type: number;

  constructor() {
    $init(this);
  }

}
$class(ButtonProxy, "invite.view.ButtonProxy", {
  fields(this: ButtonProxy) {
    this.button ??= null;
    this.type ??= 0;
  },
  describe: "v:button:invite.view::NavButton;v:type:int",
});
