// Gerado de `ddt/view/academyCommon/myAcademy/myAcademyItem/MyAcademyApprenticeItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { MyAcademyMasterItem } from "./MyAcademyMasterItem";
import { Disposeable } from "../../../../../com/pickgliss/ui/core/Disposeable";
import { PositionUtils } from "../../../../utils/PositionUtils";
import { BaseAlerFrame } from "../../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SoundManager } from "../../../../manager/SoundManager";
import { AlertInfo } from "../../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../../manager/LanguageMgr";
import { AlertManager } from "../../../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../../../com/pickgliss/events/FrameEvent";
import { PlayerManager } from "../../../../manager/PlayerManager";
import { SocketManager } from "../../../../manager/SocketManager";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class MyAcademyApprenticeItem extends MyAcademyMasterItem {
  constructor() {
    super();
  }

  initComponent(): void {
    this._removeGold = 20000;
    this._sexIcon.visible = true;
    PositionUtils.setPos(this._stateTxt, "academyCommon.myAcademy.MyAcademyApprenticeItem.stateTxt");
    PositionUtils.setPos(this._removeBtn, "academyCommon.myAcademy.MyAcademyApprenticeItem.removeBtn");
    PositionUtils.setPos(this._levelIcon, "academyCommon.myAcademy.MyAcademyApprenticeItem.levelIcon");
    PositionUtils.setPos(this._sexIcon, "academyCommon.myAcademy.MyAcademyApprenticeItem.sexIcon");
    PositionUtils.setPos(this._emailBtn, "academyCommon.myAcademy.MyAcademyApprenticeItem.emailBtn");
  }

  __removeClick(param1: MouseEvent): void {
    var _loc3_: BaseAlerFrame = null;
    var _loc4_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    var _loc2_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("AlertDialog.Info"));
    if (!this.getTimerOvertop()) {
      _loc2_.data = LanguageMgr.GetTranslation("ddt.view.academyCommon.myAcademy.MyAcademyMasterItem.remove", this._info.NickName);
      _loc3_ = AlertManager.Instance.alert("academySimpleAlert", _loc2_, LayerManager.ALPHA_BLOCKGOUND);
      _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    }
    else {
      _loc2_.data = LanguageMgr.GetTranslation("ddt.view.academyCommon.myAcademy.MyAcademyApprenticeItem.removeIII", this._info.NickName);
      _loc4_ = AlertManager.Instance.alert("academySimpleAlert", _loc2_, LayerManager.ALPHA_BLOCKGOUND);
      _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alerFrameEvent"));
    }
  }

  __frameEvent(param1: FrameEvent): void {
    var _loc2_: BaseAlerFrame = null;
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    ($as(param1.currentTarget, BaseAlerFrame)).dispose();
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (PlayerManager.Instance.Self.Gold >= 20000) {
          this.submit();
          break;
        }
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
        break;
    }
  }

  submit(): void {
    SocketManager.Instance.out.sendAcademyFireApprentice(this._info.ID);
  }

}
$class(MyAcademyApprenticeItem, "ddt.view.academyCommon.myAcademy.myAcademyItem.MyAcademyApprenticeItem", {
  implements: [Disposeable],
});
