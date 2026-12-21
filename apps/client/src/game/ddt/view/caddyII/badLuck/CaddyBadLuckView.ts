// Gerado de `ddt/view/caddyII/badLuck/CaddyBadLuckView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { RouletteManager } from "../../../manager/RouletteManager";
import { CaddyEvent } from "../CaddyEvent";
import { SocketManager } from "../../../manager/SocketManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { MutipleImage } from "../../../../com/pickgliss/ui/image/MutipleImage";
import type { VBox } from "../../../../com/pickgliss/ui/controls/container/VBox";
import type { ScrollPanel } from "../../../../com/pickgliss/ui/controls/ScrollPanel";
import type { BadLuckItem } from "./BadLuckItem";

export class CaddyBadLuckView extends Sprite {
  declare _bg: MutipleImage;
  declare _title: MutipleImage;
  declare _list: VBox;
  declare _panel: ScrollPanel;
  declare _itemList: BadLuckItem[];
  declare _dataList: any[];
  declare _timer: Timer;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    var _loc2_: BadLuckItem = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuckBg2");
    this._title = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuck.badLuckTitle");
    this._list = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuckBox");
    this._panel = ComponentFactory.Instance.creatComponentByStylename("caddy.badLuckScrollpanel");
    this._panel.setView(this._list);
    this._panel.invalidateViewport();
    this.addChild(this._bg);
    this.addChild(this._title);
    this.addChild(this._panel);
    this._itemList = [];
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("card.BadLuckItem");
      this._list.addChild(_loc2_);
      this._itemList.push(_loc2_);
      _loc1_++;
    }
    this._panel.invalidateViewport();
    this._dataList = [];
    this._timer = new Timer(30 * 60 * 1000, -1);
    this._timer.start();
    this.requestData();
  }

  initEvents(): void {
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__oneTimer"));
    RouletteManager.instance.addEventListener(CaddyEvent.UPDATE_BADLUCK, $m(this, "__getBadLuckHandler"));
  }

  removeEvents(): void {
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__oneTimer"));
    RouletteManager.instance.removeEventListener(CaddyEvent.UPDATE_BADLUCK, $m(this, "__getBadLuckHandler"));
  }

  __oneTimer(param1: TimerEvent): void {
    this.requestData();
  }

  requestData(): void {
    SocketManager.Instance.out.sendQequestBadLuck();
  }

  __getBadLuckHandler(param1: CaddyEvent): void {
    this._dataList = param1.dataList;
    this.updateData();
  }

  updateData(): void {
    var _loc2_: any = null;
    var _loc1_: number = 0;
    while (_loc1_ < 10 && _loc1_ < this._dataList.length) {
      _loc2_ = this._dataList[_loc1_];
      this._itemList[_loc1_].update(_loc1_, _loc2_["Nickname"], _loc2_["Count"]);
      _loc1_++;
    }
  }

  dispose(): void {
    var _loc1_: BadLuckItem = null;
    this.removeEvents();
    for (_loc1_ of $each(this._itemList)) {
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
    }
    this._dataList = null;
    this._itemList = null;
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._panel) {
      ObjectUtils.disposeObject(this._panel);
    }
    this._panel = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CaddyBadLuckView, "ddt.view.caddyII.badLuck.CaddyBadLuckView", {
  implements: [Disposeable],
  fields(this: CaddyBadLuckView) {
    this._bg ??= null;
    this._title ??= null;
    this._list ??= null;
    this._panel ??= null;
    this._itemList ??= null;
    this._dataList ??= null;
    this._timer ??= null;
  },
});
