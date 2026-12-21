// Gerado de `ddt/view/buff/buffButton/DoubExpBuffButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BuffButton } from "./BuffButton";
import { BuffInfo } from "../../../data/BuffInfo";
import { ShowTipManager } from "../../../../com/pickgliss/ui/ShowTipManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { ShopManager } from "../../../manager/ShopManager";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { LeavePageManager } from "../../../manager/LeavePageManager";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class DoubExpBuffButton extends BuffButton {
  constructor() {
    super("asset.core.doubleExpAsset");
    this.info = new BuffInfo(BuffInfo.DOUBEL_EXP);
  }

  __onclick(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    if (BuffButton.Setting) {
      return;
    }
    ShowTipManager.Instance.removeCurrentTip();
    super.__onclick(param1);
    if (PlayerManager.Instance.Self.Money >= ShopManager.Instance.getMoneyShopItemByTemplateID(this._info.buffItemInfo.TemplateID).getItemPrice(1).moneyValue) {
      if (!this.checkBagLocked()) {
        return;
      }
      if (!(this._info && this._info.IsExist)) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.info"), LanguageMgr.GetTranslation("tank.view.buff.doubleExp", ShopManager.Instance.getMoneyShopItemByTemplateID(this._info.buffItemInfo.TemplateID).getItemPrice(1).moneyValue), "", LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      }
      else {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.info"), LanguageMgr.GetTranslation("tank.view.buff.addPrice", ShopManager.Instance.getMoneyShopItemByTemplateID(this._info.buffItemInfo.TemplateID).getItemPrice(1).moneyValue), "", LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      }
      BuffButton.Setting = true;
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onBuyResponse"));
    }
    else {
      LeavePageManager.showFillFrame();
    }
  }

  dispose(): void {
    BuffButton.Setting = false;
  }

}
$class(DoubExpBuffButton, "ddt.view.buff.buffButton.DoubExpBuffButton");
