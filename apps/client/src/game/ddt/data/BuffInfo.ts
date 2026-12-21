// Gerado de `ddt/data/BuffInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { ItemTemplateInfo } from "./goods/ItemTemplateInfo";
import { TimeManager } from "../manager/TimeManager";
import { ItemManager } from "../manager/ItemManager";
import { EquipType } from "./EquipType";

export class BuffInfo {
  declare Type: number;
  declare IsExist: boolean;
  declare BeginData: Date;
  declare ValidDate: number;
  declare Value: number;
  declare TemplateID: number;
  declare ValidCount: number;
  declare isSelf: boolean;
  declare _buffName: string;
  declare _buffItem: ItemTemplateInfo;
  declare _description: string;
  declare day: number;
  declare _valided: boolean;

  static readonly FREE: number = 15;
  static readonly DOUBEL_EXP: number = 13;
  static readonly DOUBLE_GESTE: number = 12;
  static readonly PREVENT_KICK: number = 11;
  static readonly GROW_HELP: number = 14;
  static readonly LABYRINTH_BUFF: number = 17;
  static readonly Caddy_Good: number = 70;
  static readonly Save_Life: number = 51;
  static readonly Agility: number = 50;
  static readonly ReHealth: number = 52;
  static readonly Train_Good: number = 71;
  static readonly Level_Try: number = 72;
  static readonly Card_Get: number = 73;
  static readonly Pay_Buff: number = 16;
  static readonly PropertyWater_74: number = 74;

  constructor(param1: number = -1, param2: boolean = false, param3: Date = null, param4: number = 0, param5: number = 0, param6: number = 0, param7: number = 0) {
    param1 |= 0; param4 |= 0; param5 |= 0; param6 |= 0; param7 |= 0;
    $init(this);
    this.Type = param1;
    this.IsExist = param2;
    this.BeginData = param3;
    this.ValidDate = param4;
    this.Value = param5;
    this.ValidCount = param6;
    this.TemplateID = param7;
    this.initItemInfo();
  }

  get maxCount(): number {
    return this._buffItem != null ? int(int(int(this._buffItem.Property3))) : int(int(0));
  }

  getLeftTimeByUnit(param1: number): number {
    param1 = +param1;
    if (this.getLeftTime() > 0) {
      switch (param1) {
        case TimeManager.DAY_TICKS:
          return int(Math.floor(this.getLeftTime() / TimeManager.DAY_TICKS));
        case TimeManager.HOUR_TICKS:
          return int(Math.floor(this.getLeftTime() % TimeManager.DAY_TICKS / TimeManager.HOUR_TICKS));
        case TimeManager.Minute_TICKS:
          return int(Math.floor(this.getLeftTime() % TimeManager.HOUR_TICKS / TimeManager.Minute_TICKS));
      }
    }
    return 0;
  }

  get valided(): boolean {
    return this._valided;
  }

  calculatePayBuffValidDay(): void {
    var _loc1_: Date = null;
    var _loc2_: Date = null;
    var _loc3_: number = 0;
    if (this.BeginData) {
      _loc1_ = TimeManager.Instance.Now();
      _loc2_ = new Date(this.BeginData.fullYear, this.BeginData.month, this.BeginData.date);
      _loc1_ = new Date(_loc1_.fullYear, _loc1_.month, _loc1_.date);
      _loc3_ = int((_loc1_.time - _loc2_.time) / TimeManager.DAY_TICKS);
      if (_loc3_ < this.ValidDate) {
        this._valided = true;
        this.day = this.ValidDate - _loc3_;
      }
      else {
        this._valided = false;
      }
    }
  }

  getLeftTime(): number {
    var _loc1_: number = NaN;
    if (this.IsExist) {
      _loc1_ = this.ValidDate - Math.floor((TimeManager.Instance.Now().time - this.BeginData.time) / TimeManager.Minute_TICKS);
    }
    else {
      _loc1_ = -1;
    }
    return _loc1_ * TimeManager.Minute_TICKS;
  }

  get buffName(): string {
    return this._buffItem.Name;
  }

  get description(): string {
    return this._buffItem.Data;
  }

  set description(param1: string) {
    this._buffItem.Data = param1;
  }

  get buffItemInfo(): ItemTemplateInfo {
    return this._buffItem;
  }

  initItemInfo(): void {
    switch (this.Type) {
      case BuffInfo.PREVENT_KICK:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.PREVENT_KICK);
        break;
      case BuffInfo.DOUBLE_GESTE:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.DOUBLE_GESTE_CARD);
        break;
      case BuffInfo.DOUBEL_EXP:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.DOUBLE_EXP_CARD);
        break;
      case BuffInfo.FREE:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.FREE_PROP_CARD);
        break;
      case BuffInfo.Caddy_Good:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.Caddy_Good);
        break;
      case BuffInfo.Save_Life:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.Save_Life);
        break;
      case BuffInfo.Agility:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.Agility_Get);
        break;
      case BuffInfo.ReHealth:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.ReHealth);
        break;
      case BuffInfo.Level_Try:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.Level_Try);
        break;
      case BuffInfo.Card_Get:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.Card_Get);
        break;
      case BuffInfo.Train_Good:
        this._buffItem = ItemManager.Instance.getTemplateById(EquipType.Train_Good);
        break;
      case BuffInfo.LABYRINTH_BUFF:
        this._buffItem = new ItemTemplateInfo();
        break;
      default:
        this._buffItem = ItemManager.Instance.getTemplateById(this.TemplateID);
    }
  }

  dispose(): void {
  }

}
$class(BuffInfo, "ddt.data.BuffInfo", {
  fields(this: BuffInfo) {
    this.Type ??= 0;
    this.IsExist ??= false;
    this.BeginData ??= null;
    this.ValidDate ??= 0;
    this.Value ??= 0;
    this.TemplateID ??= 0;
    this.ValidCount ??= 0;
    this.isSelf = true;
    this._buffName ??= null;
    this._buffItem ??= null;
    this._description ??= null;
    this.day ??= 0;
    this._valided = true;
  },
  describe: "v:Type:int;v:IsExist:Boolean;v:BeginData:Date;v:ValidDate:int;v:Value:int;v:TemplateID:int;v:ValidCount:int;v:isSelf:Boolean;v:day:int;a:maxCount:int:readonly;a:valided:Boolean:readonly;a:buffName:String:readonly;a:description:String:readwrite;a:buffItemInfo:ddt.data.goods::ItemTemplateInfo:readonly",
});
