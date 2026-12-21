// Gerado de `vip/view/VIPHelpFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ExpTweenManager } from "../../game/view/experience/ExpTweenManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../VipController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Point } from "@ddt/flash/geom/Point";

export class VIPHelpFrame extends Frame {
  declare content: Bitmap;
  declare openVip: BaseButton;
  declare _openFun: Function;
  declare _contentScroll: ScrollPanel;
  declare _buttomBit: ScaleBitmapImage;

  constructor() {
    super();
    this.initFrame();
  }

  initFrame(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this.titleText = LanguageMgr.GetTranslation("ddt.vip.helpFrame.title");
    this.content = ComponentFactory.Instance.creatBitmap("asset.vip.helpFrame.content");
    this._contentScroll = ComponentFactory.Instance.creatComponentByStylename("viphelpFrame.scroll");
    this.addToContent(this._contentScroll);
    this._contentScroll.setView(this.content);
    this._buttomBit = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.buttomBG");
    this.addToContent(this._buttomBit);
    this._buttomBit.y = 365;
    this.openVip = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.openVipBtn");
    this.addToContent(this.openVip);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("vipHelpFrame.openBtnPos");
    this.openVip.x = _loc1_.x;
    this.openVip.y = _loc1_.y;
    StageReferance.stage.focus = this;
    this.openVip.addEventListener(MouseEvent.CLICK, $m(this, "__open"));
  }

  set openFun(param1: Function) {
    this._openFun = param1;
  }

  show(): void {
    if (ExpTweenManager.Instance.isPlaying) {
      return;
    }
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __open(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.Grade < 3) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.functionLimitTip", 3));
      return;
    }
    if (this._openFun != null) {
      this._openFun();
    }
    this.dispatchEvent(new FrameEvent(FrameEvent.CLOSE_CLICK));
  }

  dispose(): void {
    super.dispose();
    if (this.openVip) {
      this.openVip.removeEventListener(MouseEvent.CLICK, $m(this, "__open"));
    }
    if (this.content) {
      ObjectUtils.disposeObject(this.content);
    }
    this.content = null;
    if (this.openVip) {
      ObjectUtils.disposeObject(this.openVip);
    }
    this.openVip = null;
    this._openFun = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    VipController.instance.helpframeNull();
  }

}
$class(VIPHelpFrame, "vip.view.VIPHelpFrame", {
  fields(this: VIPHelpFrame) {
    this.content ??= null;
    this.openVip ??= null;
    this._openFun ??= null;
    this._contentScroll ??= null;
    this._buttomBit ??= null;
  },
  describe: "a:openFun:Function:writeonly",
});
