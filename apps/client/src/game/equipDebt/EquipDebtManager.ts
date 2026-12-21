// Gerado de `equipDebt/EquipDebtManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { EquipDebtFrame } from "./view/EquipDebtFrame";
import type { EquipAddMoneyFrame } from "./view/EquipAddMoneyFrame";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class EquipDebtManager extends EventDispatcher {
  declare _viewPrompt: EquipDebtFrame;
  declare _viewDebt: EquipAddMoneyFrame;
  declare _equipTimeOutArr: any[];
  declare _isOpen: boolean;

  static _instance: EquipDebtManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get Instance(): EquipDebtManager {
    if (EquipDebtManager._instance == null) {
      EquipDebtManager._instance = new EquipDebtManager();
    }
    return EquipDebtManager._instance;
  }

  start(): void {
    if (this._isOpen == true) {
      return;
    }
    this._equipTimeOutArr = new Array();
    this._viewPrompt = null;
    this.checkEquipTime();
    this._isOpen = true;
  }

  checkEquipTime(): void {
  }

  openEquipDebt(): void {
    if (this._equipTimeOutArr.length > 0) {
      this._viewDebt = ComponentFactory.Instance.creatComponentByStylename("EquipAddMoneyFrame");
      this._viewDebt.Equiplist = this._equipTimeOutArr;
      this._viewDebt.show();
    }
  }

  dispose(): void {
    this._equipTimeOutArr = null;
    if (this._viewPrompt) {
      this._viewPrompt.dispose();
    }
    if (this._viewDebt) {
      this._viewDebt.dispose();
    }
    this._viewDebt = null;
    this._viewPrompt = null;
  }

}
$class(EquipDebtManager, "equipDebt.EquipDebtManager", {
  fields(this: EquipDebtManager) {
    this._viewPrompt ??= null;
    this._viewDebt ??= null;
    this._equipTimeOutArr ??= null;
    this._isOpen = false;
  },
});
