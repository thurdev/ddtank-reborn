// Gerado de `ddt/manager/CheckWeaponManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { PlayerManager } from "./PlayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "./LanguageMgr";
import { SoundManager } from "./SoundManager";
import { StateManager } from "./StateManager";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { FrameEvent } from "../../com/pickgliss/events/FrameEvent";

export class CheckWeaponManager {
  declare _alert: BaseAlerFrame;
  declare _skipCheck: boolean;
  declare _funcObject: any;
  declare _func: Function;
  declare _funcArgs: any[];

  static _instance: CheckWeaponManager = null;

  constructor() {
    $init(this);
  }

  static get instance(): CheckWeaponManager {
    if (!CheckWeaponManager._instance) {
      CheckWeaponManager._instance = new CheckWeaponManager();
    }
    return CheckWeaponManager._instance;
  }

  setFunction(param1: any, param2: Function = null, param3: any[] = null): void {
    this._funcObject = param1;
    this._func = param2;
    this._funcArgs = param3;
  }

  isNoWeapon(): boolean {
    if (!this._skipCheck && PlayerManager.Instance.Self.Bag.getItemAt(6) == null) {
      return true;
    }
    return false;
  }

  isNoWeaponFragment(): boolean {
    if (!this._skipCheck && PlayerManager.Instance.Self.Bag.getItemAt(20) == null) {
      return true;
    }
    return false;
  }

  showFragmentAlert(): void {
    ObjectUtils.disposeObject(this._alert);
    this._alert = null;
    this._alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("ddt.battleRoom.noWeaponFragment"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, 2, null, "SimpleAlert", 50, true);
    this._alert.addEventListener("response", $m(this, "onWeaponFragmentResponse"));
  }

  onWeaponFragmentResponse(param1: FrameEvent): void {
    this._alert.removeEventListener("response", $m(this, "onWeaponFragmentResponse"));
    ObjectUtils.disposeObject(this._alert);
    this._alert = null;
    SoundManager.instance.play("008");
    if (param1.responseCode == 2 || param1.responseCode == 3) {
      this._funcArgs.push(true);
    }
    else {
      this._funcArgs.push(false);
    }
    this.callBack();
  }

  showGoShopAlert(): void {
    ObjectUtils.disposeObject(this._alert);
    this._alert = null;
    this._alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.room.ToShopConfirm"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, 2);
    this._alert.addEventListener("response", $m(this, "__confirmToShopResponse"));
  }

  __confirmToShopResponse(param1: FrameEvent): void {
    this._alert.removeEventListener("response", $m(this, "__confirmToShopResponse"));
    ObjectUtils.disposeObject(this._alert);
    this._alert = null;
    SoundManager.instance.play("008");
    if (param1.responseCode == 2 || param1.responseCode == 3) {
      StateManager.setState("shop");
    }
  }

  showAlert(): void {
    ObjectUtils.disposeObject(this._alert);
    this._alert = null;
    this._alert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tips"), LanguageMgr.GetTranslation("tank.room.RoomIIController.weapon"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, 2, null, "SimpleAlert", 50, true);
    this._alert.addEventListener("response", $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    if (param1.responseCode == 3 || param1.responseCode == 2) {
      this._skipCheck = true;
      this.callBack();
    }
    this._alert.removeEventListener("response", $m(this, "onFrameResponse"));
    ObjectUtils.disposeObject(this._alert);
    this._alert = null;
  }

  callBack(): void {
    if (this._funcObject != null && this._func != null) {
      this._func.apply(this._funcObject, this._funcArgs);
    }
    this._funcObject = null;
    this._func = null;
    this._funcArgs = null;
    this._skipCheck = false;
  }

}
$class(CheckWeaponManager, "ddt.manager.CheckWeaponManager", {
  fields(this: CheckWeaponManager) {
    this._alert ??= null;
    this._skipCheck ??= false;
    this._funcObject ??= null;
    this._func ??= null;
    this._funcArgs ??= null;
  },
});
