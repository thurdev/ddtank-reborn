// Gerado de `farm/viewx/CountdownView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FarmModelController } from "../FarmModelController";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";

export class CountdownView extends Sprite {
  declare _fastForward: BaseButton;
  declare _fieldID: number;
  declare _money: number;
  declare _outFun: Function;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._fastForward = ComponentFactory.Instance.creatComponentByStylename("farm.fastForwardBtn");
    this.addChild(this._fastForward);
  }

  setCountdown(param1: number): void {
    param1 |= 0;
    this._fieldID = param1;
  }

  setFastBtnEnable(param1: boolean): void {
    this._fastForward.visible = param1;
  }

  initEvent(): void {
    this._fastForward.addEventListener(MouseEvent.CLICK, $m(this, "__fastBtnClick"));
  }

  __fastBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.visible = false;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.farms.fastForwardInfo", FarmModelController.instance.gropPrice), "", LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND, null, "SimpleAlert", 30, true);
    _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
    var _loc3_: number = 0;
    SoundManager.instance.play("008");
    var _loc2_: boolean = ($as(param1.target, BaseAlerFrame)).isBand;
    ($as(param1.target, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    ($as(param1.target, BaseAlerFrame)).dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      _loc3_ = FarmModelController.instance.gropPrice;
      //ConsoleLog.write("gropPrice = " + FarmModelController.instance.gropPrice);
      if (this.checkMoney(false, _loc3_)) {
        return;
      }
      SocketManager.Instance.out.fastForwardGrop(_loc2_, false, this._fieldID);
    }
  }

  checkMoney(param1: boolean, param2: number, param3: Function = null): boolean {
    param2 |= 0;
    this._money = param2;
    this._outFun = param3;
    //ConsoleLog.write("PlayerMoney = " + PlayerManager.Instance.Self.Money);
    //ConsoleLog.write("param2 = " + param2);
    if (PlayerManager.Instance.Self.Money < param2) {
      LeavePageManager.showFillFrame();
      return true;
    }
    return false;
  }

  remvoeEvent(): void {
    this._fastForward.removeEventListener(MouseEvent.CLICK, $m(this, "__fastBtnClick"));
  }

  dispose(): void {
    this.remvoeEvent();
    if (this._fastForward) {
      this._fastForward.dispose();
      this._fastForward = null;
    }
  }

}
$class(CountdownView, "farm.viewx.CountdownView", {
  fields(this: CountdownView) {
    this._fastForward ??= null;
    this._fieldID ??= 0;
    this._money ??= 0;
    this._outFun ??= null;
  },
});
