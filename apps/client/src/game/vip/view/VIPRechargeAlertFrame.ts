// Gerado de `vip/view/VIPRechargeAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { VipFrameHead } from "./VipFrameHead";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { VipController } from "../VipController";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";

export class VIPRechargeAlertFrame extends Frame {
  declare _content: DisplayObject;
  declare _renewalVipBtn: BaseButton;
  declare _contentScroll: ScrollPanel;
  declare _buttomBit: ScaleBitmapImage;
  declare _head: VipFrameHead;
  declare _dueDataWord: Bitmap;
  declare _dueData: FilterFrameText;

  constructor() {
    super();
    this.initFrame();
  }

  set content(param1: DisplayObject) {
    this._content = param1;
    this._contentScroll.setView(this._content);
  }

  initFrame(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this._dueDataWord = ComponentFactory.Instance.creatBitmap("asset.vip.dueDate2");
    this._dueData = ComponentFactory.Instance.creat("VipStatusView.dueDate2");
    this.addToContent(this._dueDataWord);
    this.addToContent(this._dueData);
    this._buttomBit = ComponentFactory.Instance.creatComponentByStylename("VIPRechargeAlert.buttomBG");
    this.addToContent(this._buttomBit);
    this._buttomBit.y = 365;
    this._renewalVipBtn = ComponentFactory.Instance.creatComponentByStylename("GiveYourselfOpenView.renewalVipBtn");
    this.addToContent(this._renewalVipBtn);
    _loc1_ = ComponentFactory.Instance.creatCustomObject("VIPRechargeAlert.renewalVipBtnPos");
    this._renewalVipBtn.x = _loc1_.x;
    this._renewalVipBtn.y = _loc1_.y;
    this._contentScroll = ComponentFactory.Instance.creatComponentByStylename("vipRechargeAlertFrame.scroll");
    this.addToContent(this._contentScroll);
    this._contentScroll.vScrollProxy = ScrollPanel.AUTO;
    this._contentScroll.hScrollProxy = ScrollPanel.OFF;
    this._head = new VipFrameHead(true);
    this._head.y = 20;
    this.addToContent(this._head);
    this.titleText = LanguageMgr.GetTranslation("ddt.vip.helpFrame.title");
    StageReferance.stage.focus = this;
    this._renewalVipBtn.addEventListener(MouseEvent.CLICK, $m(this, "__OK"));
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    this.updata();
  }

  updata(): void {
    var _loc1_: Date = $as(PlayerManager.Instance.Self.VIPExpireDay, Date);
    this._dueData.text = _loc1_.fullYear + "-" + (_loc1_.month + 1) + "-" + _loc1_.date;
  }

  __OK(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    VipController.instance.show();
    this.dispatchEvent(new FrameEvent(FrameEvent.CLOSE_CLICK));
  }

  dispose(): void {
    super.dispose();
    if (this._head) {
      this._head.dispose();
      this._head = null;
    }
    if (this._dueDataWord) {
      ObjectUtils.disposeObject(this._dueDataWord);
      this._dueDataWord = null;
    }
    if (this._dueData) {
      ObjectUtils.disposeObject(this._dueData);
      this._dueData = null;
    }
    if (this._renewalVipBtn) {
      this._renewalVipBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__OK"));
    }
    if (this._content) {
      ObjectUtils.disposeObject(this._content);
    }
    this._content = null;
    if (this._renewalVipBtn) {
      ObjectUtils.disposeObject(this._renewalVipBtn);
    }
    this._renewalVipBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VIPRechargeAlertFrame, "vip.view.VIPRechargeAlertFrame", {
  fields(this: VIPRechargeAlertFrame) {
    this._content ??= null;
    this._renewalVipBtn ??= null;
    this._contentScroll ??= null;
    this._buttomBit ??= null;
    this._head ??= null;
    this._dueDataWord ??= null;
    this._dueData ??= null;
  },
  describe: "a:content:flash.display::DisplayObject:writeonly",
});
