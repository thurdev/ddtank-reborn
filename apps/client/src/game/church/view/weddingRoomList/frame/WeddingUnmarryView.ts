// Gerado de `church/view/weddingRoomList/frame/WeddingUnmarryView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { LeavePageManager } from "../../../../ddt/manager/LeavePageManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { EquipType } from "../../../../ddt/data/EquipType";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { ChurchRoomListController } from "../../../controller/ChurchRoomListController";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { QuickBuyFrame } from "../../../../ddt/command/QuickBuyFrame";

export class WeddingUnmarryView extends BaseAlerFrame {
  declare _controller: ChurchRoomListController;
  declare _alertInfo: AlertInfo;
  declare _text1: FilterFrameText;
  declare _text2: FilterFrameText;
  declare _text3: FilterFrameText;
  declare _bg: Bitmap;
  declare _titleBg: Bitmap;
  declare _needMoney: number;

  constructor() {
    super();
    this.initialize();
  }

  set controller(param1: ChurchRoomListController) {
    this._controller = param1;
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.moveEnable = false;
    this.escEnable = true;
    this.info = this._alertInfo;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.UnmarryAsset");
    this.addToContent(this._bg);
    this._titleBg = ComponentFactory.Instance.creatBitmap("asset.church.divorceTitleAsset");
    this.addToContent(this._titleBg);
    this._text1 = ComponentFactory.Instance.creatComponentByStylename("church.view.weddingRoomList.WeddingUnmarryViewT1");
    this.addToContent(this._text1);
    this._text2 = ComponentFactory.Instance.creatComponentByStylename("church.view.weddingRoomList.WeddingUnmarryViewT2");
    this.addToContent(this._text2);
    this._text3 = ComponentFactory.Instance.creatComponentByStylename("church.view.weddingRoomList.WeddingUnmarryViewT3");
    this._text3.text = LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.note");
    this.addToContent(this._text3);
  }

  setText(param1: string = "", param2: string = ""): void {
    this._text1.htmlText = param1;
    this._text2.htmlText = param2;
  }

  removeView(): void {
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    if (this._text1) {
      this._text1.dispose();
    }
    this._text1 = null;
    if (this._text2) {
      this._text2.dispose();
    }
    this._text2 = null;
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.confirmSubmit();
    }
  }

  confirmSubmit(): void {
    if (PlayerManager.Instance.Self.Money < this._needMoney) {
      LeavePageManager.showFillFrame();
      return;
    }
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._controller.unmarry();
    this.dispose();
  }

  _responseV(param1: FrameEvent): void {
    var _loc2_: QuickBuyFrame = null;
    SoundManager.instance.play("008");
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseV"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      _loc2_.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      _loc2_.itemID = EquipType.GOLD_BOX;
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
    ObjectUtils.disposeObject(param1.currentTarget);
  }

  show(param1: number): void {
    param1 |= 0;
    this._needMoney = param1;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingUnmarryView, "church.view.weddingRoomList.frame.WeddingUnmarryView", {
  fields(this: WeddingUnmarryView) {
    this._controller ??= null;
    this._alertInfo ??= null;
    this._text1 ??= null;
    this._text2 ??= null;
    this._text3 ??= null;
    this._bg ??= null;
    this._titleBg ??= null;
    this._needMoney ??= 0;
  },
  describe: "a:controller:church.controller::ChurchRoomListController:writeonly",
});
