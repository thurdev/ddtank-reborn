// Gerado de `consortion/view/club/ClubRecordList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ClubRecordItem } from "./ClubRecordItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ScrollPanel } from "../../../com/pickgliss/ui/controls/ScrollPanel";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";

export class ClubRecordList extends Sprite {
  declare _items: ClubRecordItem[];
  declare _panel: ScrollPanel;
  declare _vbox: VBox;
  declare _data: any;

  static readonly INVITE: number = 1;
  static readonly APPLY: number = 2;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._vbox = ComponentFactory.Instance.creatComponentByStylename("club.recordList.vbox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("club.recordList.panel");
    this._panel.setView(this._vbox);
    this.addChild(this._panel);
  }

  setData(param1: any, param2: number): void {
    param2 |= 0;
    var _loc3_: number = 0;
    var _loc4_: ClubRecordItem = null;
    if (this._data == param1) {
      return;
    }
    this.clearItem();
    this._items = [];
    if (param1 && param1.length > 0) {
      _loc3_ = 0;
      while (_loc3_ < param1.length) {
        _loc4_ = new ClubRecordItem(param2);
        _loc4_.info = param1[_loc3_];
        this._items.push(_loc4_);
        this._vbox.addChild(_loc4_);
        _loc3_++;
      }
    }
    this._panel.invalidateViewport();
  }

  clearItem(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this._items && this._items.length > 0) {
      _loc1_ = this._items.length;
      _loc2_ = 0;
      while (_loc2_ < _loc1_) {
        this._items[_loc2_].dispose();
        this._items[_loc2_] = null;
        _loc2_++;
      }
    }
    this._items = null;
  }

  dispose(): void {
    this.clearItem();
    ObjectUtils.disposeAllChildren(this);
    this._vbox = null;
    this._panel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ClubRecordList, "consortion.view.club.ClubRecordList", {
  implements: [Disposeable],
  fields(this: ClubRecordList) {
    this._items ??= null;
    this._panel ??= null;
    this._vbox ??= null;
    this._data ??= undefined;
  },
});
