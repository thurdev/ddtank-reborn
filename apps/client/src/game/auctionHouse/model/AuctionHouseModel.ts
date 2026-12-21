// Gerado de `auctionHouse/model/AuctionHouseModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { AuctionState } from "../AuctionState";
import { AuctionHouseEvent } from "../event/AuctionHouseEvent";
import type { CateCoryInfo } from "../../ddt/data/goods/CateCoryInfo";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { AuctionGoodsInfo } from "../../ddt/data/auctionHouse/AuctionGoodsInfo";

export class AuctionHouseModel extends EventDispatcher {
  declare _state: string;
  declare _categorys: CateCoryInfo[];
  declare _myAuctionData: DictionaryData;
  declare _sellTotal: number;
  declare _sellCurrent: number;
  declare _browseAuctionData: DictionaryData;
  declare _browseTotal: number;
  declare _browseCurrent: number;
  declare _currentBrowseGoodInfo: CateCoryInfo;
  declare _buyAuctionData: DictionaryData;
  declare _buyTotal: number;
  declare _buyCurrent: number;

  static searchType: number = 0;
  static SINGLE_PAGE_NUM: number = 20;
  static _dimBooble: boolean = false;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this._state = AuctionState.BROWSE;
    this._myAuctionData = new DictionaryData();
    this._browseAuctionData = new DictionaryData();
    this._buyAuctionData = new DictionaryData();
  }

  get state(): string {
    return this._state;
  }

  set state(param1: string) {
    this._state = param1;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.CHANGE_STATE));
  }

  get category(): CateCoryInfo[] {
    return this._categorys.slice(0);
  }

  set category(param1: CateCoryInfo[]) {
    this._categorys = param1;
    if (param1.length != 0) {
      this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.GET_GOOD_CATEGORY));
    }
  }

  getCatecoryById(param1: number): CateCoryInfo {
    param1 |= 0;
    var _loc2_: CateCoryInfo = null;
    for (_loc2_ of $each(this._categorys)) {
      if (_loc2_.ID == param1) {
        return _loc2_;
      }
    }
    return null;
  }

  get myAuctionData(): DictionaryData {
    return this._myAuctionData;
  }

  addMyAuction(param1: AuctionGoodsInfo): void {
    if (this._state == AuctionState.SELL) {
      this._myAuctionData.add(param1.AuctionID, param1);
    }
    else if (this._state == AuctionState.BROWSE) {
      this._browseAuctionData.add(param1.AuctionID, param1);
    }
    else if (this._state == AuctionState.BUY) {
      this._buyAuctionData.add(param1.AuctionID, param1);
    }
  }

  clearMyAuction(): void {
    this._myAuctionData.clear();
  }

  removeMyAuction(param1: AuctionGoodsInfo): void {
    if (this._state == AuctionState.SELL) {
      this._myAuctionData.remove(param1.AuctionID);
    }
    else if (this._state == AuctionState.BROWSE) {
      this._browseAuctionData.remove(param1.AuctionID);
    }
    else if (this._state == AuctionState.BUY) {
      this._buyAuctionData.remove(param1.AuctionID);
    }
  }

  set sellTotal(param1: number) {
    param1 |= 0;
    this._sellTotal = param1;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.UPDATE_PAGE));
  }

  get sellTotal(): number {
    return this._sellTotal;
  }

  get sellTotalPage(): number {
    return int(Math.ceil(this._sellTotal / AuctionHouseModel.SINGLE_PAGE_NUM));
  }

  set sellCurrent(param1: number) {
    param1 |= 0;
    this._sellCurrent = param1;
  }

  get sellCurrent(): number {
    return this._sellCurrent;
  }

  get browseAuctionData(): DictionaryData {
    return this._browseAuctionData;
  }

  addBrowseAuctionData(param1: AuctionGoodsInfo): void {
    this._browseAuctionData.add(param1.AuctionID, param1);
  }

  clearBrowseAuctionData(): void {
    this._browseAuctionData.clear();
  }

  removeBrowseAuctionData(param1: AuctionGoodsInfo): void {
    this._browseAuctionData.remove(param1.AuctionID);
  }

  set browseTotal(param1: number) {
    param1 |= 0;
    this._browseTotal = param1;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.UPDATE_PAGE));
  }

  get browseTotal(): number {
    return this._browseTotal;
  }

  get browseTotalPage(): number {
    return int(Math.ceil(this._browseTotal / AuctionHouseModel.SINGLE_PAGE_NUM));
  }

  set browseCurrent(param1: number) {
    param1 |= 0;
    this._browseCurrent = param1;
  }

  get browseCurrent(): number {
    return this._browseCurrent;
  }

  get currentBrowseGoodInfo(): CateCoryInfo {
    return this._currentBrowseGoodInfo;
  }

  set currentBrowseGoodInfo(param1: CateCoryInfo) {
    this._currentBrowseGoodInfo = param1;
    this._browseCurrent = 1;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.BROWSE_TYPE_CHANGE));
  }

  get buyAuctionData(): DictionaryData {
    return this._buyAuctionData;
  }

  addBuyAuctionData(param1: AuctionGoodsInfo): void {
    this._buyAuctionData.add(param1.AuctionID, param1);
  }

  removeBuyAuctionData(param1: AuctionGoodsInfo): void {
    this._buyAuctionData.remove(param1);
  }

  clearBuyAuctionData(): void {
    this._buyAuctionData.clear();
  }

  set buyTotal(param1: number) {
    param1 |= 0;
    this._buyTotal = param1;
    this.dispatchEvent(new AuctionHouseEvent(AuctionHouseEvent.UPDATE_PAGE));
  }

  get buyTotal(): number {
    return this._buyTotal;
  }

  get buyTotalPage(): number {
    return int(Math.ceil(this._buyTotal / 50));
  }

  set buyCurrent(param1: number) {
    param1 |= 0;
    this._buyCurrent = param1;
  }

  get buyCurrent(): number {
    return this._buyCurrent;
  }

  dispose(): void {
    this._categorys = [];
    if (this._myAuctionData) {
      this._myAuctionData.clear();
    }
    this._myAuctionData = null;
    if (this._browseAuctionData) {
      this._browseAuctionData.clear();
    }
    this._browseAuctionData = null;
    if (this._buyAuctionData) {
      this._buyAuctionData.clear();
    }
    this._buyAuctionData = null;
  }

}
$class(AuctionHouseModel, "auctionHouse.model.AuctionHouseModel", {
  fields(this: AuctionHouseModel) {
    this._state ??= null;
    this._categorys ??= null;
    this._myAuctionData ??= null;
    this._sellTotal ??= 0;
    this._sellCurrent ??= 0;
    this._browseAuctionData ??= null;
    this._browseTotal ??= 0;
    this._browseCurrent = 1;
    this._currentBrowseGoodInfo ??= null;
    this._buyAuctionData ??= null;
    this._buyTotal ??= 0;
    this._buyCurrent = 1;
    this._categorys = [];
  },
  describe: "a:state:String:readwrite;a:category:__AS3__.vec::Vector.<ddt.data.goods::CateCoryInfo>:readwrite;a:myAuctionData:road7th.data::DictionaryData:readonly;a:sellTotal:int:readwrite;a:sellTotalPage:int:readonly;a:sellCurrent:int:readwrite;a:browseAuctionData:road7th.data::DictionaryData:readonly;a:browseTotal:int:readwrite;a:browseTotalPage:int:readonly;a:browseCurrent:int:readwrite;a:currentBrowseGoodInfo:ddt.data.goods::CateCoryInfo:readwrite;a:buyAuctionData:road7th.data::DictionaryData:readonly;a:buyTotal:int:readwrite;a:buyTotalPage:int:readonly;a:buyCurrent:int:readwrite",
});
