// Gerado de `ddt/data/quest/QuestItemReward.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class QuestItemReward {
  declare _selectGroup: number;
  declare _itemID: number;
  declare _count: number;
  declare _isOptional: number;
  declare _time: number;
  declare _StrengthenLevel: number;
  declare _AttackCompose: number;
  declare _DefendCompose: number;
  declare _AgilityCompose: number;
  declare _LuckCompose: number;
  declare _isBind: boolean;
  declare AttackCompose: number;
  declare DefendCompose: number;
  declare LuckCompose: number;
  declare AgilityCompose: number;
  declare StrengthenLevel: number;
  declare IsCount: boolean;

  constructor(param1: number, param2: number, param3: string, param4: string = "true") {
    param1 |= 0; param2 |= 0;
    $init(this);
    this._itemID = param1;
    this._count = param2;
    if (param3 == "true") {
      this._isOptional = 1;
    }
    else {
      this._isOptional = 0;
    }
    if (param4 == "true") {
      this._isBind = true;
    }
    else {
      this._isBind = false;
    }
  }

  get itemID(): number {
    return this._itemID;
  }

  get count(): number {
    return this._count;
  }

  set time(param1: number) {
    param1 |= 0;
    this._time = param1;
  }

  get time(): number {
    return this._time;
  }

  get ValidateTime(): number {
    return this._time;
  }

  get isOptional(): number {
    return this._isOptional;
  }

  get isBind(): boolean {
    return this._isBind;
  }

}
$class(QuestItemReward, "ddt.data.quest.QuestItemReward", {
  fields(this: QuestItemReward) {
    this._selectGroup ??= 0;
    this._itemID ??= 0;
    this._count ??= 0;
    this._isOptional ??= 0;
    this._time ??= 0;
    this._StrengthenLevel ??= 0;
    this._AttackCompose ??= 0;
    this._DefendCompose ??= 0;
    this._AgilityCompose ??= 0;
    this._LuckCompose ??= 0;
    this._isBind ??= false;
    this.AttackCompose ??= 0;
    this.DefendCompose ??= 0;
    this.LuckCompose ??= 0;
    this.AgilityCompose ??= 0;
    this.StrengthenLevel ??= 0;
    this.IsCount ??= false;
  },
  describe: "v:AttackCompose:int;v:DefendCompose:int;v:LuckCompose:int;v:AgilityCompose:int;v:StrengthenLevel:int;v:IsCount:Boolean;a:itemID:int:readonly;a:count:int:readonly;a:time:int:readwrite;a:ValidateTime:Number:readonly;a:isOptional:int:readonly;a:isBind:Boolean:readonly",
});
