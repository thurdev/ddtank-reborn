// Gerado de `store/equipGhost/data/GhostData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, XML, int } from "@ddt/flash/as3";

export class GhostData {
  declare _level: number;
  declare _mustGetTimes: number;
  declare _baseSuccessPro: number;
  declare _refrenceValue: number;
  declare _skillId: number;
  declare _attackAdd: number;
  declare _luckAdd: number;
  declare _defendAdd: number;
  declare _agilityAdd: number;
  declare _bagType: number;
  declare _place: number;
  declare _categoryid: number;

  constructor() {
    $init(this);
  }

  get skillId(): number {
    return this._skillId;
  }

  get categoryID(): number {
    return this._categoryid;
  }

  get agilityAdd(): number {
    return this._agilityAdd;
  }

  get defendAdd(): number {
    return this._defendAdd;
  }

  get luckAdd(): number {
    return this._luckAdd;
  }

  get attackAdd(): number {
    return this._attackAdd;
  }

  get refrenceValue(): number {
    return this._refrenceValue;
  }

  get place(): number {
    return this._place;
  }

  parseXML(param1: XML): void {
    this._level = int(parseInt(String(param1.attribute("Level")), 10));
    this._mustGetTimes = int(parseInt(String(param1.attribute("MustGetTimes")), 10));
    this._baseSuccessPro = int(parseInt(String(param1.attribute("BaseSuccessPro")), 10));
    this._refrenceValue = int(parseInt(String(param1.attribute("RefrenceValue")), 10));
    this._skillId = int(parseInt(String(param1.attribute("SkillId")), 10));
    this._attackAdd = int(parseInt(String(param1.attribute("AttackAdd")), 10));
    this._luckAdd = int(parseInt(String(param1.attribute("LuckAdd")), 10));
    this._defendAdd = int(parseInt(String(param1.attribute("DefendAdd")), 10));
    this._agilityAdd = int(parseInt(String(param1.attribute("AgilityAdd")), 10));
    this._bagType = int(parseInt(String(param1.attribute("BagType")), 10));
    this._place = int(parseInt(String(param1.attribute("BagPlace")), 10));
    this._categoryid = int(parseInt(String(param1.attribute("CategoryId")), 10));
  }

  get baseSuccessPro(): number {
    return this._baseSuccessPro;
  }

  get mustGetTimes(): number {
    return this._mustGetTimes;
  }

  get level(): number {
    return this._level;
  }

  get bagType(): number {
    return this._bagType;
  }

}
$class(GhostData, "store.equipGhost.data.GhostData", {
  fields(this: GhostData) {
    this._level ??= 0;
    this._mustGetTimes ??= 0;
    this._baseSuccessPro ??= 0;
    this._refrenceValue ??= 0;
    this._skillId ??= 0;
    this._attackAdd ??= 0;
    this._luckAdd ??= 0;
    this._defendAdd ??= 0;
    this._agilityAdd ??= 0;
    this._bagType ??= 0;
    this._place ??= 0;
    this._categoryid ??= 0;
  },
  describe: "a:skillId:int:readonly;a:categoryID:int:readonly;a:agilityAdd:int:readonly;a:defendAdd:int:readonly;a:luckAdd:int:readonly;a:attackAdd:int:readonly;a:refrenceValue:int:readonly;a:place:int:readonly;a:baseSuccessPro:int:readonly;a:mustGetTimes:int:readonly;a:level:int:readonly;a:bagType:int:readonly",
});
