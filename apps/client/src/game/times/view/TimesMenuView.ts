// Gerado de `times/view/TimesMenuView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $vector } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { TimesPicInfo } from "../data/TimesPicInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { TimesController } from "../TimesController";
import { TimesEvent } from "../data/TimesEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";

export class TimesMenuView extends Sprite {
  declare _vBox: VBox;
  declare _btnGroup: SelectedButtonGroup;
  declare _menus: SelectedButton[];
  declare _infos: TimesPicInfo[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._vBox = ComponentFactory.Instance.creatComponentByStylename("times.MenuContainer");
    this._menus = $vector(4, null);
    this._infos = $vector(4, null);
    var _loc1_: number = 0;
    while (_loc1_ < this._menus.length) {
      this._menus[_loc1_] = ComponentFactory.Instance.creatComponentByStylename("times.MenuButton_" + String(_loc1_ + 1));
      this._vBox.addChild(this._menus[_loc1_]);
      this._infos[_loc1_] = new TimesPicInfo();
      this._infos[_loc1_].type = "category" + String(_loc1_);
      this._infos[_loc1_].targetCategory = _loc1_;
      this._infos[_loc1_].targetPage = 0;
      _loc1_++;
    }
    this._btnGroup = new SelectedButtonGroup();
    var _loc2_: number = 0;
    while (_loc2_ < 4) {
      this._btnGroup.addSelectItem(this._menus[_loc2_]);
      _loc2_++;
    }
    this._btnGroup.selectIndex = 0;
    this._btnGroup.addEventListener(Event.CHANGE, $m(this, "__btnChangeHandler"));
    this.addChild(this._vBox);
  }

  set selected(param1: number) {
    param1 |= 0;
    this._btnGroup.selectIndex = param1;
  }

  __btnChangeHandler(param1: Event): void {
    TimesController.Instance.dispatchEvent(new TimesEvent(TimesEvent.PLAY_SOUND));
    TimesController.Instance.dispatchEvent(new TimesEvent(TimesEvent.GOTO_CONTENT, this._infos[this._btnGroup.selectIndex]));
  }

  dispose(): void {
    this._btnGroup.removeEventListener(Event.CHANGE, $m(this, "__btnChangeHandler"));
    var _loc1_: number = 0;
    while (_loc1_ < this._menus.length) {
      this._infos[_loc1_] = null;
      _loc1_++;
    }
    ObjectUtils.disposeObject(this._vBox);
    this._vBox = null;
    this._menus = null;
    this._infos = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TimesMenuView, "times.view.TimesMenuView", {
  implements: [Disposeable],
  fields(this: TimesMenuView) {
    this._vBox ??= null;
    this._btnGroup ??= null;
    this._menus ??= null;
    this._infos ??= null;
  },
  describe: "a:selected:int:writeonly",
});
