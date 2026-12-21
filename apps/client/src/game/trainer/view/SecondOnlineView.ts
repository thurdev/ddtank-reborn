// Gerado de `trainer/view/SecondOnlineView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Point } from "@ddt/flash/geom/Point";

export class SecondOnlineView extends BaseAlerFrame {
  declare _bmpBg: Bitmap;
  declare _bmpNpc: Bitmap;
  declare _tile: SimpleTileList;

  constructor() {
    super();
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.initView();
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    ObjectUtils.disposeAllChildren(this);
    this._tile.dispose();
    this._bmpBg = null;
    this._bmpNpc = null;
    this._tile = null;
    super.dispose();
  }

  initView(): void {
    var _loc1_: Point = null;
    var _loc4_: Bitmap = null;
    var _loc5_: Bitmap = null;
    var _loc6_: BaseCell = null;
    this.info = new AlertInfo();
    this._info.showCancel = false;
    this._info.moveEnable = false;
    this._info.autoButtonGape = false;
    this._info.customPos = ComponentFactory.Instance.creatCustomObject("trainer.second.posBtn");
    this._bmpBg = ComponentFactory.Instance.creatBitmap("asset.trainer.secondBg");
    this.addToContent(this._bmpBg);
    this._bmpNpc = ComponentFactory.Instance.creat("asset.trainer.welcome.girl");
    PositionUtils.setPos(this._bmpNpc, "trainer.second.posGirl");
    this.addToContent(this._bmpNpc);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("trainer.posSecondTile");
    var _loc2_: any[] = [9003, 8003, 112097, 11998, 11901, 11233];
    this._tile = new SimpleTileList(3);
    this._tile.hSpace = 2;
    this._tile.vSpace = 2;
    this._tile.x = _loc1_.x;
    this._tile.y = _loc1_.y;
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      _loc4_ = ComponentFactory.Instance.creatBitmap("asset.trainer.secondOutBg");
      _loc5_ = ComponentFactory.Instance.creatBitmap("asset.trainer.secondOverBg");
      _loc6_ = new BaseCell(_loc4_, ItemManager.Instance.getTemplateById(_loc2_[_loc3_]), true, true);
      _loc6_.overBg = _loc5_;
      this._tile.addChild(_loc6_);
      _loc3_++;
    }
    this.addToContent(this._tile);
    ChatManager.Instance.releaseFocus();
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

}
$class(SecondOnlineView, "trainer.view.SecondOnlineView", {
  fields(this: SecondOnlineView) {
    this._bmpBg ??= null;
    this._bmpNpc ??= null;
    this._tile ??= null;
  },
});
