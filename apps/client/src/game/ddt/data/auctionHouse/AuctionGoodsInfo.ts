// Gerado de `ddt/data/auctionHouse/AuctionGoodsInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { TimeManager } from "../../manager/TimeManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import type { InventoryItemInfo } from "../goods/InventoryItemInfo";

export class AuctionGoodsInfo {
  declare AuctionID: number;
  declare AuctioneerID: number;
  declare AuctioneerName: string;
  declare ItemID: number;
  declare BagItemInfo: InventoryItemInfo;
  declare PayType: number;
  declare Price: number;
  declare Rise: number;
  declare Mouthful: number;
  declare _BeginDate: string;
  declare _beginDateObj: Date;
  declare ValidDate: number;
  declare BuyerID: number;
  declare BuyerName: string;

  constructor() {
    $init(this);
  }

  set BeginDate(param1: string) {
    this._BeginDate = param1;
  }

  get BeginDate(): string {
    return this._BeginDate;
  }

  get beginDateObj(): Date {
    return this._beginDateObj == null ? DateUtils.getDateByStr(this.BeginDate) : this._beginDateObj;
  }

  set beginDateObj(param1: Date) {
    this._beginDateObj = param1;
  }

  getTimeDescription(): string {
    var _loc1_: string = "";
    var _loc2_: Date = new Date();
    _loc2_.setTime(this.beginDateObj.getTime());
    _loc2_.hours = this.ValidDate + _loc2_.hours;
    var _loc3_: number = int(Math.abs(TimeManager.Instance.TotalHoursToNow(_loc2_)));
    if (_loc3_ <= 1.5) {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.short");
    }
    else if (_loc3_ <= 3) {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.middle");
    }
    else if (_loc3_ <= 13) {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.long");
    }
    else {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.very");
    }
    _loc2_ = null;
    return _loc1_;
  }

  getSithTimeDescription(): string {
    var _loc1_: string = "";
    var _loc2_: Date = new Date();
    _loc2_.setTime(this.beginDateObj.getTime());
    _loc2_.hours = this.ValidDate + _loc2_.hours;
    var _loc3_: number = int(Math.abs(TimeManager.Instance.TotalHoursToNow(_loc2_)));
    if (_loc3_ <= 1.5) {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.tshort");
    }
    else if (_loc3_ <= 3) {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.tmiddle");
    }
    else if (_loc3_ <= 13) {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.tlong");
    }
    else {
      _loc1_ = LanguageMgr.GetTranslation("tank.data.auctionHouse.AuctionGoodsInfo.tvery");
    }
    _loc2_ = null;
    return _loc1_;
  }

}
$class(AuctionGoodsInfo, "ddt.data.auctionHouse.AuctionGoodsInfo", {
  fields(this: AuctionGoodsInfo) {
    this.AuctionID ??= 0;
    this.AuctioneerID ??= 0;
    this.AuctioneerName ??= null;
    this.ItemID ??= 0;
    this.BagItemInfo ??= null;
    this.PayType ??= 0;
    this.Price ??= 0;
    this.Rise ??= 0;
    this.Mouthful ??= 0;
    this._BeginDate ??= null;
    this._beginDateObj ??= null;
    this.ValidDate ??= 0;
    this.BuyerID ??= 0;
    this.BuyerName ??= null;
  },
  describe: "v:AuctionID:int;v:AuctioneerID:int;v:AuctioneerName:String;v:ItemID:int;v:BagItemInfo:ddt.data.goods::InventoryItemInfo;v:PayType:int;v:Price:int;v:Rise:int;v:Mouthful:int;v:ValidDate:int;v:BuyerID:int;v:BuyerName:String;a:BeginDate:String:readwrite;a:beginDateObj:Date:readwrite",
});
