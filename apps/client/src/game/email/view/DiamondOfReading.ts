// Gerado de `email/view/DiamondOfReading.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, $m } from "@ddt/flash/as3";
import { DiamondBase } from "./DiamondBase";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MailManager } from "../manager/MailManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";

export class DiamondOfReading extends DiamondBase {
  declare type: number;
  declare payAlertFrame: BaseAlerFrame;

  constructor() {
    super();
  }

  set readOnly(value: boolean) {
    if (value) {
      this.removeEvent();
    }
    else {
      this.addEvent();
    }
  }

  addEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__distill"));
  }

  removeEvent(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__distill"));
  }

  update(): void {
    var annex: any = undefined;
    annex = undefined;
    annex = undefined;
    annex = this._info.getAnnexByIndex(this.index);
    this.chargedImg.visible = false;
    if (annex && $is(annex, "String")) {
      this.buttonMode = true;
      this._cell.visible = false;
      this.centerMC.visible = true;
      this.countTxt.text = "";
      this.mouseEnabled = true;
      this.mouseChildren = true;
      if (annex == "gold") {
        this.centerMC.setFrame(3);
        this.countTxt.text = String(this._info.Gold);
        this.mouseChildren = false;
      }
      else if (annex == "money") {
        if (this._info.Type > 100) {
          this.centerMC.visible = false;
          this.mouseEnabled = false;
          this.mouseChildren = false;
        }
        else {
          this.centerMC.setFrame(2);
          this.countTxt.text = String(this._info.Money);
          this.mouseChildren = false;
        }
      }
      else if (annex == "gift") {
        this.centerMC.setFrame(6);
        this.countTxt.text = String(this._info.GiftToken);
        this.mouseChildren = false;
      }
      else if (annex == "medal") {
        this.centerMC.setFrame(7);
        this.countTxt.text = String(this._info.Medal);
        this.mouseChildren = false;
      }
    }
    else if (annex) {
      this._cell.visible = true;
      this._cell.info = $as(annex, InventoryItemInfo);
      this.mouseEnabled = true;
      this.mouseChildren = true;
      this.countTxt.text = "";
      if (this._info.Type > 100 && this._info.Money > 0) {
        this.centerMC.visible = false;
        this.chargedImg.visible = true;
      }
      else {
        this.centerMC.visible = false;
      }
    }
    else {
      this.mouseEnabled = false;
      this.mouseChildren = false;
      this.centerMC.visible = false;
      this._cell.visible = false;
      this.countTxt.text = "";
    }
  }

  __distill(event: MouseEvent): void {
    var i: number = 0;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this.mouseEnabled = false;
    this.mouseChildren = false;
    if (this._info == null) {
      return;
    }
    var annex: any = this._info.getAnnexByIndex(this.index);
    if (annex) {
      for (i = 1; i <= 5; i++) {
        if (annex == this._info["Annex" + i]) {
          this.type = i;
          break;
        }
      }
      if (annex == "gold") {
        this.type = 6;
      }
      else if (annex == "money") {
        this.type = 7;
      }
      else if (annex == "gift") {
        this.type = 8;
      }
      else if (annex == "medal") {
        this.type = 9;
      }
    }
    if (this.type > -1) {
      if (this._info.Type > 100 && (this.type >= 1 && this.type <= 5) && this._info.Money > 0) {
        this.payAlertFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.view.emailII.EmailIIDiamondView.emailTip"), LanguageMgr.GetTranslation("tank.view.emailII.EmailIIDiamondView.deleteTip") + " " + this._info.Money + LanguageMgr.GetTranslation("tank.view.emailII.EmailIIDiamondView.money"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        this.payAlertFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__payFrameResponse"));
        return;
      }
      MailManager.Instance.getAnnexToBag(this._info, this.type);
    }
  }

  __payFrameResponse(event: FrameEvent): void {
    SoundManager.instance.play("008");
    this.payAlertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__payFrameResponse"));
    this.payAlertFrame.dispose();
    this.payAlertFrame = null;
    if (event.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.confirmPay();
    }
    else if (event.responseCode == FrameEvent.CANCEL_CLICK || event.responseCode == FrameEvent.CLOSE_CLICK || event.responseCode == FrameEvent.ESC_CLICK) {
      this.canclePay();
    }
  }

  confirmPay(): void {
    var confirm: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.Money >= this._info.Money) {
      MailManager.Instance.getAnnexToBag(this._info, this.type);
      this.mouseEnabled = false;
      this.mouseChildren = false;
    }
    else {
      confirm = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      confirm.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
      this.mouseEnabled = true;
      this.mouseChildren = true;
    }
  }

  __confirmResponse(evt: FrameEvent): void {
    SoundManager.instance.play("008");
    var frame: BaseAlerFrame = $as(evt.currentTarget, BaseAlerFrame);
    frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponse"));
    ObjectUtils.disposeObject(frame);
    if (frame.parent) {
      frame.parent.removeChild(frame);
    }
    if (evt.responseCode == FrameEvent.SUBMIT_CLICK || evt.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  canclePay(): void {
    this.mouseEnabled = true;
    this.mouseChildren = true;
  }

  dispose(): void {
    if (this.payAlertFrame) {
      this.payAlertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__payFrameResponse"));
      this.payAlertFrame.dispose();
    }
    this.payAlertFrame = null;
    super.dispose();
  }

}
$class(DiamondOfReading, "email.view.DiamondOfReading", {
  fields(this: DiamondOfReading) {
    this.type ??= 0;
    this.payAlertFrame ??= null;
  },
  describe: "a:readOnly:Boolean:writeonly",
});
