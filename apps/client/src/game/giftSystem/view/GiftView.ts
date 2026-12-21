// Gerado de `giftSystem/view/GiftView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { GiftInfoView } from "./GiftInfoView";
import type { GiftShopView } from "./GiftShopView";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class GiftView extends Sprite {
  declare _giftInfoView: GiftInfoView;
  declare _giftShopView: GiftShopView;
  declare _helpBtn: BaseButton;
  declare _info: PlayerInfo;
  declare _helpFrame: Frame;
  declare _okBtn: TextButton;
  declare _content: Bitmap;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  set info(param1: PlayerInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    this._giftInfoView.info = this._info;
  }

  initView(): void {
    this._giftInfoView = ComponentFactory.Instance.creatCustomObject("giftInfoView");
    this._giftShopView = ComponentFactory.Instance.creatCustomObject("giftShopView");
    this._helpBtn = ComponentFactory.Instance.creatComponentByStylename("GiftView.helpBtn");
    this.addChild(this._giftInfoView);
    this.addChild(this._giftShopView);
    this.addChild(this._helpBtn);
  }

  initEvent(): void {
    this._helpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__openHelpFrame"));
  }

  removeEvent(): void {
    this._helpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__openHelpFrame"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._giftInfoView) {
      this._giftInfoView.dispose();
    }
    this._giftInfoView = null;
    if (this._giftShopView) {
      this._giftShopView.dispose();
    }
    this._giftShopView = null;
    if (this._helpBtn) {
      ObjectUtils.disposeObject(this._helpBtn);
    }
    this._helpBtn = null;
    if (this._helpFrame) {
      this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
      this._helpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
      this._helpFrame.dispose();
      if (this._okBtn) {
        ObjectUtils.disposeObject(this._okBtn);
      }
      this._okBtn = null;
      if (this._content) {
        ObjectUtils.disposeObject(this._content);
      }
      this._content = null;
      this._helpFrame = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __openHelpFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._helpFrame == null) {
      this._helpFrame = ComponentFactory.Instance.creatComponentByStylename("GiftView.helpFrame");
      this._okBtn = ComponentFactory.Instance.creatComponentByStylename("GiftView.helpFrame.OK");
      this._content = ComponentFactory.Instance.creatBitmap("asset.giftSystem.helpContent");
      this._okBtn.text = LanguageMgr.GetTranslation("ok");
      this._helpFrame.titleText = LanguageMgr.GetTranslation("ddt.giftSystem.giftView.helpFrameTitle");
      this._helpFrame.addToContent(this._okBtn);
      this._helpFrame.addToContent(this._content);
      this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeHelpFrame"));
      this._helpFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__helpFrameRespose"));
    }
    LayerManager.Instance.addToLayer(this._helpFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __helpFrameRespose(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this._helpFrame.parent.removeChild(this._helpFrame);
    }
  }

  __closeHelpFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._helpFrame.parent.removeChild(this._helpFrame);
  }

}
$class(GiftView, "giftSystem.view.GiftView", {
  implements: [Disposeable],
  fields(this: GiftView) {
    this._giftInfoView ??= null;
    this._giftShopView ??= null;
    this._helpBtn ??= null;
    this._info ??= null;
    this._helpFrame ??= null;
    this._okBtn ??= null;
    this._content ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly",
});
