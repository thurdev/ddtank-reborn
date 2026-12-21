// Gerado de `giftSystem/element/RebackMenu.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerInfoViewControl } from "../../bagAndInfo/info/PlayerInfoViewControl";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { setTimeout } from "@ddt/flash/utils/functions";
import { GiftController } from "../GiftController";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { RecordItemInfo } from "../data/RecordItemInfo";

export class RebackMenu extends Sprite {
  declare _BG: Bitmap;
  declare _rebackBtn: BaseButton;
  declare _checkBtn: BaseButton;
  declare _info: RecordItemInfo;

  static _instance: RebackMenu = null;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  static get Instance(): RebackMenu {
    if (RebackMenu._instance == null) {
      RebackMenu._instance = new RebackMenu();
    }
    return RebackMenu._instance;
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("bagAndInfo.cellMenu.CellMenuBGAsset");
    this._rebackBtn = ComponentFactory.Instance.creatComponentByStylename("RebackMenu.rebackBtn");
    this._checkBtn = ComponentFactory.Instance.creatComponentByStylename("RebackMenu.checkBtn");
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(-3000, -3000, 6000, 6000);
    this.graphics.endFill();
    this.addChild(this._BG);
    this.addChild(this._rebackBtn);
    this.addChild(this._checkBtn);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__mouseClick"));
    this._rebackBtn.addEventListener(MouseEvent.CLICK, $m(this, "__reback"));
    this._checkBtn.addEventListener(MouseEvent.CLICK, $m(this, "__check"));
  }

  __mouseClick(param1: MouseEvent): void {
    this.hide();
    SoundManager.instance.play("008");
  }

  __check(param1: MouseEvent): void {
    PlayerInfoViewControl.viewByID(this._info.playerID);
    BagAndInfoManager.Instance.hideBagAndInfo();
    PlayerInfoViewControl.isOpenFromBag = true;
  }

  __reback(param1: MouseEvent): void {
    setTimeout($m(GiftController.Instance, "RebackClick"), 200, this._info.name);
  }

  show(param1: RecordItemInfo, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    if (this._info != param1) {
      this._info = param1;
    }
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER);
    this.x = param2;
    this.y = param3;
  }

  hide(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(RebackMenu, "giftSystem.element.RebackMenu", {
  fields(this: RebackMenu) {
    this._BG ??= null;
    this._rebackBtn ??= null;
    this._checkBtn ??= null;
    this._info ??= null;
  },
});
