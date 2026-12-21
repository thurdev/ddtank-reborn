// Gerado de `activeEvents/data/ActiveEventsInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { GoodsExchangeInfo } from "../../calendar/view/goodsExchange/GoodsExchangeInfo";
import { DateUtils } from "../../road7th/utils/DateUtils";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TimeManager } from "../../ddt/manager/TimeManager";

export class ActiveEventsInfo {
  declare ActiveID: number;
  declare Title: string;
  declare isAttend: boolean;
  declare Description: string;
  declare _StartDate: string;
  declare IsShow: boolean;
  declare _start: Date;
  declare _EndDate: string;
  declare _end: Date;
  declare Content: string;
  declare AwardContent: string;
  declare IsAdvance: boolean;
  declare Type: number;
  declare IsOnly: number;
  declare HasKey: number;
  declare ActiveType: number;
  declare GoodsExchangeTypes: string;
  declare limitType: string;
  declare limitValue: string;
  declare GoodsExchangeNum: string;
  declare goodsExchangeInfos: GoodsExchangeInfo[];
  declare ActionTimeContent: string;

  static readonly COMMON: number = 0;
  static readonly GOODS_EXCHANGE: number = 1;
  static readonly PICC: number = 2;

  constructor() {
    $init(this);
  }

  get StartDate(): string {
    return this._StartDate;
  }

  set StartDate(param1: string) {
    this._StartDate = param1;
    this._start = DateUtils.getDateByStr(this._StartDate);
  }

  get start(): Date {
    return this._start;
  }

  get EndDate(): string {
    return this._EndDate;
  }

  set EndDate(param1: string) {
    this._EndDate = param1;
    this._end = DateUtils.getDateByStr(this._EndDate);
  }

  get end(): Date {
    return this._end;
  }

  analyzeGoodsExchangeInfo(): void {
    var _loc6_: GoodsExchangeInfo = null;
    if (this.GoodsExchangeTypes == "") {
      return;
    }
    this.goodsExchangeInfos = [];
    var _loc1_: any[] = this.GoodsExchangeTypes.split(",");
    var _loc2_: any[] = this.limitType.split(",");
    var _loc3_: any[] = this.limitValue.split(",");
    var _loc4_: any[] = this.GoodsExchangeNum.split(",");
    var _loc5_: number = 0;
    while (_loc5_ < _loc1_.length) {
      _loc6_ = new GoodsExchangeInfo();
      _loc6_.goodsExchangeType = int(_loc1_[_loc5_]);
      _loc6_.limitType = int(_loc2_[_loc5_]);
      _loc6_.limitValue = int(_loc3_[_loc5_]);
      _loc6_.GoodsExchangeNum = int(_loc4_[_loc5_]);
      this.goodsExchangeInfos.push(_loc6_);
      _loc5_++;
    }
  }

  activeTime(): string {
    var _loc1_: string = null;
    var _loc2_: Date = null;
    var _loc3_: Date = null;
    if (this.ActionTimeContent) {
      _loc1_ = this.ActionTimeContent;
    }
    else if (this.EndDate) {
      _loc2_ = DateUtils.getDateByStr(this.StartDate);
      _loc3_ = DateUtils.getDateByStr(this.EndDate);
      _loc1_ = this.getActiveString(_loc2_) + "-" + this.getActiveString(_loc3_);
    }
    else {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.MovementInfo.begin", this.getActiveString(_loc2_));
    }
    return _loc1_;
  }

  getActiveString(param1: Date): string {
    return LanguageMgr.GetTranslation("tank.data.MovementInfo.date", this.addZero(param1.getFullYear()), this.addZero(param1.getMonth() + 1), this.addZero(param1.getDate()));
  }

  addZero(param1: number): string {
    param1 = +param1;
    var _loc2_: string = null;
    if (param1 < 10) {
      _loc2_ = "0" + param1.toString();
    }
    else {
      _loc2_ = param1.toString();
    }
    return _loc2_;
  }

  overdue(): boolean {
    var _loc4_: Date = null;
    var _loc1_: Date = TimeManager.Instance.Now();
    var _loc2_: number = _loc1_.time;
    var _loc3_: Date = DateUtils.getDateByStr(this.StartDate);
    if (_loc2_ < _loc3_.getTime()) {
      return true;
    }
    if (this.EndDate) {
      _loc4_ = DateUtils.getDateByStr(this.EndDate);
      if (_loc2_ > _loc4_.getTime()) {
        return true;
      }
    }
    return false;
  }

}
$class(ActiveEventsInfo, "activeEvents.data.ActiveEventsInfo", {
  fields(this: ActiveEventsInfo) {
    this.ActiveID ??= 0;
    this.Title ??= null;
    this.isAttend = false;
    this.Description ??= null;
    this._StartDate ??= null;
    this.IsShow ??= false;
    this._start ??= null;
    this._EndDate ??= null;
    this._end ??= null;
    this.Content ??= null;
    this.AwardContent ??= null;
    this.IsAdvance ??= false;
    this.Type ??= 0;
    this.IsOnly ??= 0;
    this.HasKey ??= 0;
    this.ActiveType ??= 0;
    this.GoodsExchangeTypes ??= null;
    this.limitType ??= null;
    this.limitValue ??= null;
    this.GoodsExchangeNum ??= null;
    this.goodsExchangeInfos ??= null;
    this.ActionTimeContent ??= null;
  },
  describe: "v:ActiveID:int;v:Title:String;v:isAttend:Boolean;v:Description:String;v:IsShow:Boolean;v:Content:String;v:AwardContent:String;v:IsAdvance:Boolean;v:Type:int;v:IsOnly:int;v:HasKey:int;v:ActiveType:int;v:GoodsExchangeTypes:String;v:limitType:String;v:limitValue:String;v:GoodsExchangeNum:String;v:goodsExchangeInfos:__AS3__.vec::Vector.<calendar.view.goodsExchange::GoodsExchangeInfo>;v:ActionTimeContent:String;a:StartDate:String:readwrite;a:start:Date:readonly;a:EndDate:String:readwrite;a:end:Date:readonly",
});
