// Gerado de `texpSystem/controller/TexpManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { TexpInfo } from "../data/TexpInfo";
import { TexpType } from "../data/TexpType";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TexpEvent } from "../TexpEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { TexpExpAnalyze } from "../../ddt/data/analyze/TexpExpAnalyze";
import type { TexpExp } from "../data/TexpExp";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";

export class TexpManager extends EventDispatcher {
  declare _texpExp: Dictionary;

  static readonly MAX_LV: number = 55;
  static _instance: TexpManager = null;

  constructor(param1: TexpManagerEnforcer) {
    super();
    $init(this);
  }

  static get Instance(): TexpManager {
    if (!TexpManager._instance) {
      TexpManager._instance = new TexpManager(new TexpManagerEnforcer());
    }
    return TexpManager._instance;
  }

  setup(param1: TexpExpAnalyze): void {
    this._texpExp = param1.list;
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onChange"));
  }

  getLv(param1: number): number {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: TexpExp = null;
    var _loc2_: number = 1;
    while (_loc2_ <= TexpManager.MAX_LV) {
      _loc4_ = this._texpExp.get(_loc2_);
      if (param1 < _loc4_.GP) {
        break;
      }
      _loc3_ = _loc2_;
      _loc2_++;
    }
    return _loc3_;
  }

  getInfo(param1: number, param2: number): TexpInfo {
    param1 |= 0; param2 |= 0;
    var _loc3_: TexpInfo = new TexpInfo();
    var _loc4_: number = this.getLv(param2);
    _loc3_.type = param1;
    _loc3_.lv = _loc4_;
    if (_loc4_ == 0) {
      _loc3_.currExp = param2;
      _loc3_.currEffect = 0;
      _loc3_.upExp = int(this._texpExp.get(1).GP);
      _loc3_.upEffect = this.getEffect(param1, this._texpExp.get(_loc4_ + 1));
    }
    else if (_loc4_ == TexpManager.MAX_LV) {
      _loc3_.currExp = 0;
      _loc3_.currEffect = this.getEffect(param1, this._texpExp.get(_loc4_));
      _loc3_.upExp = 0;
      _loc3_.upEffect = 0;
    }
    else {
      _loc3_.currExp = int(param2 - this._texpExp.get(_loc4_).GP);
      _loc3_.currEffect = this.getEffect(param1, this._texpExp.get(_loc4_));
      _loc3_.upExp = int(this._texpExp.get(_loc4_ + 1).GP - this._texpExp.get(_loc4_).GP);
      _loc3_.upEffect = this.getEffect(param1, this._texpExp.get(_loc4_ + 1));
    }
    return _loc3_;
  }

  getName(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case TexpType.HP:
        return LanguageMgr.GetTranslation("texpSystem.view.TexpView.hp");
      case TexpType.ATT:
        return LanguageMgr.GetTranslation("texpSystem.view.TexpView.att");
      case TexpType.DEF:
        return LanguageMgr.GetTranslation("texpSystem.view.TexpView.def");
      case TexpType.SPD:
        return LanguageMgr.GetTranslation("texpSystem.view.TexpView.spd");
      case TexpType.LUK:
        return LanguageMgr.GetTranslation("texpSystem.view.TexpView.luk");
      default:
        return "";
    }
  }

  getExp(param1: number): number {
    param1 |= 0;
    var _loc2_: SelfInfo = PlayerManager.Instance.Self;
    switch (param1) {
      case TexpType.HP:
        return _loc2_.hpTexpExp;
      case TexpType.ATT:
        return _loc2_.attTexpExp;
      case TexpType.DEF:
        return _loc2_.defTexpExp;
      case TexpType.SPD:
        return _loc2_.spdTexpExp;
      case TexpType.LUK:
        return _loc2_.lukTexpExp;
      default:
        return 0;
    }
  }

  getEffect(param1: number, param2: TexpExp): number {
    param1 |= 0;
    switch (param1) {
      case TexpType.HP:
        return param2.ExerciseH;
      case TexpType.ATT:
        return param2.ExerciseA;
      case TexpType.DEF:
        return param2.ExerciseD;
      case TexpType.SPD:
        return param2.ExerciseAG;
      case TexpType.LUK:
        return param2.ExerciseL;
      default:
        return 0;
    }
  }

  isUp(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = this.getExp(param1);
    if (this.getLv(_loc3_) > this.getLv(param2)) {
      return true;
    }
    return false;
  }

  __onChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("hpTexpExp")) {
      this.dispatchEvent(new TexpEvent(TexpEvent.TEXP_HP));
      if (this.isUp(TexpType.HP, param1.lastValue.get("hpTexpExp"))) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpView.up", this.getName(TexpType.HP)));
      }
    }
    if (param1.changedProperties.get("attTexpExp")) {
      this.dispatchEvent(new TexpEvent(TexpEvent.TEXP_ATT));
      if (this.isUp(TexpType.ATT, param1.lastValue.get("attTexpExp"))) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpView.up", this.getName(TexpType.ATT)));
      }
    }
    if (param1.changedProperties.get("defTexpExp")) {
      this.dispatchEvent(new TexpEvent(TexpEvent.TEXP_DEF));
      if (this.isUp(TexpType.DEF, param1.lastValue.get("defTexpExp"))) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpView.up", this.getName(TexpType.DEF)));
      }
    }
    if (param1.changedProperties.get("spdTexpExp")) {
      this.dispatchEvent(new TexpEvent(TexpEvent.TEXP_SPD));
      if (this.isUp(TexpType.SPD, param1.lastValue.get("spdTexpExp"))) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpView.up", this.getName(TexpType.SPD)));
      }
    }
    if (param1.changedProperties.get("lukTexpExp")) {
      this.dispatchEvent(new TexpEvent(TexpEvent.TEXP_LUK));
      if (this.isUp(TexpType.LUK, param1.lastValue.get("lukTexpExp"))) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("texpSystem.view.TexpView.up", this.getName(TexpType.LUK)));
      }
    }
  }

}
$class(TexpManager, "texpSystem.controller.TexpManager", {
  fields(this: TexpManager) {
    this._texpExp ??= null;
  },
});

class TexpManagerEnforcer {
  constructor() {
    $init(this);
  }

}
$class(TexpManagerEnforcer, "texpSystem.controller.TexpManagerEnforcer");
