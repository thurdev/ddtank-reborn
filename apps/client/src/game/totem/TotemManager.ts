// Gerado de `totem/TotemManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { TotemDataVo } from "./data/TotemDataVo";
import { TotemAddInfo } from "./data/TotemAddInfo";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { Experience } from "../ddt/data/Experience";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { TotemDataAnalyz } from "./data/TotemDataAnalyz";
import type { DictionaryData } from "../road7th/data/DictionaryData";

export class TotemManager extends EventDispatcher {
  declare isBindInNoPrompt: boolean;
  declare isDonotPromptActPro: boolean;
  declare isSelectedActPro: boolean;
  declare _dataList: any;
  declare _dataList2: any;
  declare _func: Function;
  declare _funcParams: any[];

  static _instance: TotemManager = null;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  static get instance(): TotemManager {
    if (TotemManager._instance == null) {
      TotemManager._instance = new TotemManager();
    }
    return TotemManager._instance;
  }

  loadTotemModule(param1: Function = null, param2: any[] = null): void {
    this._func = param1;
    this._funcParams = param2;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.TOTEM);
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.TOTEM) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadCompleteHandler(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.TOTEM) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "loadCompleteHandler"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
      if (null != this._func) {
        this._func.apply(null, this._funcParams);
      }
      this._func = null;
      this._funcParams = null;
    }
  }

  setup(param1: TotemDataAnalyz): void {
    this._dataList = param1.dataList;
    this._dataList2 = param1.dataList2;
  }

  getCurInfoByLevel(param1: number): TotemDataVo {
    param1 |= 0;
    return this._dataList2[param1];
  }

  getCurInfoById(param1: number): TotemDataVo {
    param1 |= 0;
    if (param1 == 0) {
      return new TotemDataVo();
    }
    return this._dataList[param1];
  }

  getNextInfoByLevel(param1: number): TotemDataVo {
    param1 |= 0;
    return this._dataList2[param1 + 1];
  }

  getNextInfoById(param1: number): TotemDataVo {
    param1 |= 0;
    var _loc2_: number = 0;
    if (param1 == 0) {
      _loc2_ = 0;
    }
    else {
      _loc2_ = int(this._dataList[param1].Point);
    }
    return this._dataList2[_loc2_ + 1];
  }

  getAddInfo(param1: number, param2: number = 1): TotemAddInfo {
    param1 |= 0; param2 |= 0;
    var _loc3_: TotemDataVo = null;
    var _loc4_: TotemAddInfo = new TotemAddInfo();
    for (_loc3_ of $each(this._dataList)) {
      if (_loc3_.Point <= param1 && _loc3_.Point >= param2) {
        _loc4_.Agility += _loc3_.AddAgility;
        _loc4_.Attack += _loc3_.AddAttack;
        _loc4_.Blood += _loc3_.AddBlood;
        _loc4_.Damage += _loc3_.AddDamage;
        _loc4_.Defence += _loc3_.AddDefence;
        _loc4_.Guard += _loc3_.AddGuard;
        _loc4_.Luck += _loc3_.AddLuck;
      }
    }
    return _loc4_;
  }

  getTotemPointLevel(param1: number): number {
    param1 |= 0;
    if (param1 == 0) {
      return 0;
    }
    return int(this._dataList[param1].Point);
  }

  get usableGP(): number {
    return int(PlayerManager.Instance.Self.GP - Experience.expericence[PlayerManager.Instance.Self.Grade - 1]);
  }

  getCurrentLv(param1: number): number {
    param1 |= 0;
    return int(param1 / 7);
  }

  updatePropertyAddtion(param1: number, param2: DictionaryData): void {
    param1 |= 0;
    if (!param2.get("Attack")) {
      return;
    }
    var _loc3_: TotemAddInfo = this.getAddInfo(this.getCurInfoById(param1).Point);
    $dset(param2.get("Attack"), "Totem", _loc3_.Attack);
    $dset(param2.get("Defence"), "Totem", _loc3_.Defence);
    $dset(param2.get("Agility"), "Totem", _loc3_.Agility);
    $dset(param2.get("Luck"), "Totem", _loc3_.Luck);
    $dset(param2.get("HP"), "Totem", _loc3_.Blood);
    $dset(param2.get("Damage"), "Totem", _loc3_.Damage);
    $dset(param2.get("Armor"), "Totem", _loc3_.Guard);
  }

  getSamePageLocationList(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    var _loc3_: TotemDataVo = null;
    var _loc4_: any[] = [];
    for (_loc3_ of $each(this._dataList)) {
      if (_loc3_.Page == param1 && _loc3_.Location == param2) {
        _loc4_.push(_loc3_);
      }
    }
    _loc4_.sortOn("Layers", Array.NUMERIC);
    return _loc4_;
  }

}
$class(TotemManager, "totem.TotemManager", {
  fields(this: TotemManager) {
    this.isBindInNoPrompt ??= false;
    this.isDonotPromptActPro ??= false;
    this.isSelectedActPro ??= false;
    this._dataList ??= null;
    this._dataList2 ??= null;
    this._func ??= null;
    this._funcParams ??= null;
  },
  describe: "v:isBindInNoPrompt:Boolean;v:isDonotPromptActPro:Boolean;v:isSelectedActPro:Boolean;a:usableGP:int:readonly",
});
