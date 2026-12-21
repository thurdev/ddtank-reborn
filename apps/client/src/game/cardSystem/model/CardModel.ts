// Gerado de `cardSystem/model/CardModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { CardEvent } from "../CardEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { SetsInfo } from "../data/SetsInfo";
import type { SetsUpgradeRuleInfo } from "../data/SetsUpgradeRuleInfo";
import type { CardInfo } from "../data/CardInfo";

export class CardModel extends EventDispatcher {
  declare _setsList: DictionaryData;
  declare _setsSortRuleVector: SetsInfo[];
  declare upgradeRuleVec: SetsUpgradeRuleInfo[];
  declare propIncreaseDic: DictionaryData;

  static readonly OPEN_FOUR_NEEDS_TWOSTAR: number = 1;
  static readonly OPEN_FIVE_NEEDS_THREESTAR: number = 2;
  static readonly OPEN_FIVE_NEEDS_THREESTARTWO: number = 3;
  static readonly MONSTER_CARDS: number = 0;
  static readonly WEQPON_CARDS: number = 1;
  static readonly PVE_CARDS: number = 2;
  static readonly CELLS_SUM: number = 15;
  static readonly EQUIP_CELLS_SUM: number = 5;

  constructor() {
    super();
    $init(this);
  }

  get setsSortRuleVector(): SetsInfo[] {
    return this._setsSortRuleVector;
  }

  set setsSortRuleVector(param1: SetsInfo[]) {
    this._setsSortRuleVector = param1;
    this.dispatchEvent(new CardEvent(CardEvent.SETSSORTRULE_INIT_COMPLETE, this.setsSortRuleVector));
  }

  get setsList(): DictionaryData {
    return this._setsList;
  }

  set setsList(param1: DictionaryData) {
    this._setsList = param1;
    this.dispatchEvent(new CardEvent(CardEvent.SETSPROP_INIT_COMPLETE, this.setsList));
  }

  fourIsOpen(): boolean {
    var _loc2_: CardInfo = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(PlayerManager.Instance.Self.cardBagDic)) {
      if (_loc2_.Level >= 20) {
        _loc1_++;
      }
    }
    return _loc1_ >= CardModel.OPEN_FOUR_NEEDS_TWOSTAR;
  }

  fiveIsOpen(): boolean {
    var _loc2_: CardInfo = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(PlayerManager.Instance.Self.cardBagDic)) {
      if (_loc2_.Level == 30) {
        _loc1_++;
      }
    }
    return _loc1_ >= CardModel.OPEN_FOUR_NEEDS_TWOSTAR;
  }

  fiveIsOpen2(): boolean {
    var _loc2_: CardInfo = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(PlayerManager.Instance.Self.cardBagDic)) {
      if (_loc2_.Level >= 20) {
        _loc1_++;
      }
    }
    return _loc1_ >= CardModel.OPEN_FIVE_NEEDS_THREESTARTWO;
  }

  get Pages(): number {
    return int(Math.ceil(PlayerManager.Instance.Self.cardBagDic.length / CardModel.CELLS_SUM));
  }

  getDataByPage(param1: number): DictionaryData {
    param1 |= 0;
    var _loc6_: CardInfo = null;
    var _loc2_: DictionaryData = new DictionaryData();
    var _loc3_: DictionaryData = PlayerManager.Instance.Self.cardBagDic;
    var _loc4_: number = (param1 - 1) * CardModel.CELLS_SUM + CardModel.EQUIP_CELLS_SUM;
    var _loc5_: number = _loc4_ + CardModel.CELLS_SUM;
    for (_loc6_ of $each(_loc3_)) {
      if (_loc6_.Place >= _loc4_ && _loc6_.Place < _loc5_) {
        _loc2_.set(_loc6_.Place, _loc6_);
      }
    }
    return _loc2_;
  }

  getBagListData(): any[] {
    var _loc4_: CardInfo = null;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc1_: any[] = new Array();
    var _loc2_: DictionaryData = PlayerManager.Instance.Self.cardBagDic;
    var _loc3_: number = 0;
    for (_loc4_ of $each(_loc2_)) {
      _loc6_ = _loc4_.Place % 4 == 0 ? int(int(_loc4_.Place / 4 - 2)) : int(int(_loc4_.Place / 4 - 1));
      if (_loc1_[_loc6_] == null) {
        _loc1_[_loc6_] = new Array();
      }
      _loc7_ = _loc4_.Place % 4 == 0 ? int(int(4)) : int(int(_loc4_.Place % 4));
      $dset(_loc1_[_loc6_], 0, _loc6_ + 1);
      $dset(_loc1_[_loc6_], _loc7_, _loc4_);
      if (_loc6_ + 1 > _loc3_) {
        _loc3_ = _loc6_ + 1;
      }
    }
    if (_loc3_ < 3) {
      _loc3_ = 3;
    }
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      if (_loc1_[_loc5_] == null) {
        _loc1_[_loc5_] = new Array();
        $dset(_loc1_[_loc5_], 0, _loc5_ + 1);
      }
      _loc5_++;
    }
    return _loc1_;
  }

  getSetsCardFromCardBag(param1: string): CardInfo[] {
    var _loc4_: CardInfo = null;
    var _loc2_: DictionaryData = PlayerManager.Instance.Self.cardBagDic;
    var _loc3_: CardInfo[] = [];
    for (_loc4_ of $each(_loc2_)) {
      if (_loc4_.templateInfo.Property7 == param1) {
        _loc3_.push(_loc4_);
      }
    }
    return _loc3_;
  }

}
$class(CardModel, "cardSystem.model.CardModel", {
  fields(this: CardModel) {
    this._setsList ??= null;
    this._setsSortRuleVector ??= null;
    this.upgradeRuleVec ??= null;
    this.propIncreaseDic ??= null;
  },
  describe: "v:upgradeRuleVec:__AS3__.vec::Vector.<cardSystem.data::SetsUpgradeRuleInfo>;v:propIncreaseDic:road7th.data::DictionaryData;a:setsSortRuleVector:__AS3__.vec::Vector.<cardSystem.data::SetsInfo>:readwrite;a:setsList:road7th.data::DictionaryData:readwrite;a:Pages:int:readonly",
});
