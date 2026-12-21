// Gerado de `trainer/view/WelcomeView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { NewHandGuideManager } from "../controller/NewHandGuideManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";

export class WelcomeView extends BaseAlerFrame {
  declare _bmpTxt: Bitmap;
  declare _bmpNpc: Bitmap;
  declare _txtName: FilterFrameText;

  constructor() {
    super();
    this.initView();
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bmpTxt = null;
    this._bmpNpc = null;
    this._txtName = null;
    super.dispose();
  }

  initView(): void {
    this.info = new AlertInfo();
    this._info.showCancel = false;
    this._info.moveEnable = false;
    this._info.autoButtonGape = false;
    this._info.customPos = ComponentFactory.Instance.creatCustomObject("trainer.welcome.posBtn");
    this._bmpNpc = ComponentFactory.Instance.creat("asset.trainer.welcome.girl");
    this.addToContent(this._bmpNpc);
    this._bmpTxt = ComponentFactory.Instance.creatBitmap("asset.trainer.welcome.txt");
    this.addToContent(this._bmpTxt);
    this._txtName = ComponentFactory.Instance.creat("trainer.welcome.name");
    this._txtName.text = PlayerManager.Instance.Self.NickName;
    this.addToContent(this._txtName);
    ChatManager.Instance.releaseFocus();
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      SoundManager.instance.play("008");
      NewHandGuideManager.Instance.mapID = 111;
      SocketManager.Instance.out.createUserGuide();
    }
  }

  show(): void {
    var _loc1_: Point = null;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("trainer.posWelcome");
    this.x = _loc1_.x;
    this.y = _loc1_.y;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, false, LayerManager.BLCAK_BLOCKGOUND);
  }

}
$class(WelcomeView, "trainer.view.WelcomeView", {
  fields(this: WelcomeView) {
    this._bmpTxt ??= null;
    this._bmpNpc ??= null;
    this._txtName ??= null;
  },
});
