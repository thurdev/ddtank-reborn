// Gerado de `ddt/data/fightLib/FightLibInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $statics, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";
import { EquipType } from "../EquipType";
import { FightLibManager } from "../../manager/FightLibManager";
import { PlayerManager } from "../../manager/PlayerManager";
import type { FightLibAwardInfo } from "./FightLibAwardInfo";

export class FightLibInfo extends EventDispatcher {
  declare _id: number;
  declare _name: string;
  declare _difficulty: number;
  declare _requiedLevel: number;
  declare _description: string;
  declare _mapID: number;
  declare _commit: number;
  declare value1: number;
  declare value2: number;

  static readonly MEASHUR_SCREEN: number = 1;
  static readonly TWENTY_DEGREE: number = 2;
  static readonly SIXTY_FIVE_DEGREE: number = 3;
  static readonly HIGH_THROW: number = 4;
  static readonly HIGH_GAP: number = 5;
  static readonly EASY: number = 0;
  static readonly NORMAL: number = 1;
  static readonly DIFFICULT: number = 2;
  static readonly AWARD_GIFTS: any[] = [100, 300, 500];
  static readonly AWARD_EXP: any[] = [2000, 5000, 8000];
  declare static AWARD_ITEMS: any[];

  constructor() {
    super();
    $init(this);
  }

  get id(): number {
    return this._id;
  }

  set id(param1: number) {
    param1 |= 0;
    this._id = param1;
  }

  get name(): string {
    return this._name;
  }

  set name(param1: string) {
    this._name = param1;
  }

  get difficulty(): number {
    return this._difficulty;
  }

  set difficulty(param1: number) {
    param1 |= 0;
    this._difficulty = param1;
    if (this._commit <= 0) {
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  get requiedLevel(): number {
    return this._requiedLevel;
  }

  set requiedLevel(param1: number) {
    param1 |= 0;
    this._requiedLevel = param1;
    if (this._commit <= 0) {
      this.dispatchEvent(new Event(Event.CHANGE));
    }
  }

  get description(): string {
    return this._description;
  }

  set description(param1: string) {
    this._description = param1;
  }

  get mapID(): number {
    return this._mapID;
  }

  set mapID(param1: number) {
    param1 |= 0;
    this._mapID = param1;
  }

  beginChange(): void {
    ++this._commit;
  }

  commitChange(): void {
    --this._commit;
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  getAwardMedal(): number {
    var _loc1_: any[] = null;
    var _loc2_: any = null;
    if (this.difficulty > -1 && this.difficulty < 3) {
      _loc1_ = this.getAwardInfoItems();
      for (_loc2_ of $each(_loc1_)) {
        if (_loc2_.id == EquipType.MEDAL) {
          return int(_loc2_.count);
        }
      }
    }
    return 0;
  }

  getAwardGiftsNum(): number {
    var _loc1_: any[] = null;
    var _loc2_: any = null;
    if (this.difficulty > -1 && this.difficulty < 3) {
      _loc1_ = this.getAwardInfoItems();
      for (_loc2_ of $each(_loc1_)) {
        if (_loc2_.id == EquipType.GIFT) {
          return int(_loc2_.count);
        }
      }
    }
    return 0;
  }

  getAwardEXPNum(): number {
    var _loc1_: any[] = null;
    var _loc2_: any = null;
    if (this.difficulty > -1 && this.difficulty < 3) {
      _loc1_ = this.getAwardInfoItems();
      for (_loc2_ of $each(_loc1_)) {
        if (_loc2_.id == EquipType.EXP) {
          return int(_loc2_.count);
        }
      }
    }
    return 0;
  }

  getAwardItems(): any[] {
    var _loc2_: any[] = null;
    var _loc3_: any = null;
    var _loc1_: any[] = [];
    if (this.difficulty > -1 && this.difficulty < 3) {
      _loc2_ = this.getAwardInfoItems();
      for (_loc3_ of $each(_loc2_)) {
        if (_loc3_.id != EquipType.GIFT && _loc3_.id != EquipType.EXP) {
          _loc1_.push(_loc3_);
        }
      }
    }
    return _loc1_;
  }

  getAwardInfoItems(): any[] {
    var _loc1_: any[] = null;
    var _loc2_: FightLibAwardInfo = FightLibManager.Instance.getFightLibAwardInfoByID(this.id);
    switch (this.difficulty) {
      case FightLibInfo.EASY:
        _loc1_ = _loc2_.easyAward;
        break;
      case FightLibInfo.NORMAL:
        _loc1_ = _loc2_.normalAward;
        break;
      case FightLibInfo.DIFFICULT:
        _loc1_ = _loc2_.difficultAward;
    }
    return _loc1_;
  }

  initMissionValue(): void {
    var _loc1_: string = PlayerManager.Instance.Self.fightLibMission.substr((this.id - 1000) * 2, 2);
    this.value1 = int(_loc1_.substr(0, 1));
    this.value2 = int(_loc1_.substr(1, 1));
  }

  get InfoCanPlay(): boolean {
    this.initMissionValue();
    return this.value1 > 0;
  }

  get easyCanPlay(): boolean {
    return this.InfoCanPlay;
  }

  get normalCanPlay(): boolean {
    this.initMissionValue();
    return this.value1 > 1;
  }

  get difficultCanPlay(): boolean {
    this.initMissionValue();
    return this.value1 > 2;
  }

  get easyAwardGained(): boolean {
    this.initMissionValue();
    return this.value2 > 0;
  }

  get normalAwardGained(): boolean {
    this.initMissionValue();
    return this.value2 > 1;
  }

  get difficultAwardGained(): boolean {
    this.initMissionValue();
    return this.value2 > 2;
  }

}
$class(FightLibInfo, "ddt.data.fightLib.FightLibInfo", {
  fields(this: FightLibInfo) {
    this._id ??= 0;
    this._name ??= null;
    this._difficulty ??= 0;
    this._requiedLevel ??= 0;
    this._description ??= null;
    this._mapID ??= 0;
    this._commit = 0;
    this.value1 ??= 0;
    this.value2 ??= 0;
  },
  describe: "a:id:int:readwrite;a:name:String:readwrite;a:difficulty:int:readwrite;a:requiedLevel:int:readwrite;a:description:String:readwrite;a:mapID:int:readwrite;a:InfoCanPlay:Boolean:readonly;a:easyCanPlay:Boolean:readonly;a:normalCanPlay:Boolean:readonly;a:difficultCanPlay:Boolean:readonly;a:easyAwardGained:Boolean:readonly;a:normalAwardGained:Boolean:readonly;a:difficultAwardGained:Boolean:readonly",
});
$statics(FightLibInfo, ["AWARD_ITEMS"], () => {
  FightLibInfo.AWARD_ITEMS = [[{ "id": 11021, "number": 4 }, { "id": 11002, "number": 4 }, { "id": 11006, "number": 4 }, { "id": 11010, "number": 4 }, { "id": 11014, "number": 4 }, { "id": 11408, "number": 4 }], [{ "id": 11022, "number": 4 }, { "id": 11003, "number": 4 }, { "id": 11007, "number": 4 }, { "id": 11011, "number": 4 }, { "id": 11015, "number": 4 }, { "id": 11408, "number": 4 }], [{ "id": 11023, "number": 4 }, { "id": 11004, "number": 4 }, { "id": 11008, "number": 4 }, { "id": 11012, "number": 4 }, { "id": 11016, "number": 4 }, { "id": 11408, "number": 4 }]];
});
