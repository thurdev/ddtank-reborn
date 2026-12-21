// Gerado de `shop/view/ShopRechargeEquipServer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class ShopRechargeEquipServer extends Sprite {
  declare _girl: Bitmap;
  declare _description: Bitmap;
  declare _frame: BaseAlerFrame;

  constructor() {
    super();
    $init(this);
    this._girl = ComponentFactory.Instance.creatBitmap("asset.trainer.welcome.npc");
    this._description = ComponentFactory.Instance.creatBitmap("asset.shop.ShopRechargeServerDescription");
    this._frame = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewServer");
    var _loc1_: AlertInfo = new AlertInfo("", LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation(""));
    this._girl.scaleX = -1;
    _loc1_.autoButtonGape = false;
    _loc1_.buttonGape = 50;
    _loc1_.customPos = ComponentFactory.Instance.creatCustomObject("shop.RechargeEquipServerButtonPos");
    this._frame.info = _loc1_;
    this._frame.moveEnable = false;
    this._frame.addToContent(this._girl);
    this._frame.addToContent(this._description);
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this._frame.dispose();
    this._girl = null;
    this._description = null;
    this._frame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShopRechargeEquipServer, "shop.view.ShopRechargeEquipServer", {
  implements: [Disposeable],
  fields(this: ShopRechargeEquipServer) {
    this._girl ??= null;
    this._description ??= null;
    this._frame ??= null;
  },
});
