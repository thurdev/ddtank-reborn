// Gerado de `luckStar/model/LuckStarModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { LuckStarEvent } from "../event/LuckStarEvent";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { LuckStarPlayerInfo } from "./LuckStarPlayerInfo";

export class LuckStarModel extends EventDispatcher {
  declare _rank: any[];
  declare _reward: InventoryItemInfo[];
  declare _goods: InventoryItemInfo[];
  declare _newRewardList: any[][];
  declare _coins: number;
  declare _activityDate: any[];
  declare _selfInfo: LuckStarPlayerInfo;
  declare _lastDate: string;
  declare _minUseNum: number;

  constructor() {
    super();
    $init(this);
    this._goods = [];
  }

  set reward(param1: InventoryItemInfo[]) {
    this._reward = param1;
  }

  set rank(param1: any[]) {
    this._rank = param1;
  }

  set newRewardList(param1: any[][]) {
    this._newRewardList = param1;
    this.dispatchEvent(new LuckStarEvent(LuckStarEvent.NEW_REWARD_LIST));
  }

  set goods(param1: InventoryItemInfo[]) {
    this._goods = param1;
    this.dispatchEvent(new LuckStarEvent(LuckStarEvent.GOODS));
  }

  set coins(param1: number) {
    param1 |= 0;
    if (this._coins == param1) {
      return;
    }
    this._coins = param1;
    this.dispatchEvent(new LuckStarEvent(LuckStarEvent.COINS));
  }

  setActivityDate(param1: Date, param2: Date): void {
    if (this._activityDate == null) {
      this._activityDate = new Array(2);
    }
    this._activityDate[0] = param1;
    this._activityDate[1] = param2;
  }

  set selfInfo(param1: LuckStarPlayerInfo) {
    this._selfInfo = param1;
  }

  set lastDate(param1: string) {
    this._lastDate = param1;
  }

  get lastDate(): string {
    return this._lastDate;
  }

  get selfInfo(): LuckStarPlayerInfo {
    return this._selfInfo;
  }

  get activityDate(): any[] {
    return this._activityDate;
  }

  get rank(): any[] {
    return this._rank;
  }

  get goods(): InventoryItemInfo[] {
    return this._goods;
  }

  get reward(): InventoryItemInfo[] {
    return this._reward;
  }

  get newRewardList(): any[][] {
    return this._newRewardList;
  }

  get coins(): number {
    return this._coins;
  }

  set minUseNum(param1: number) {
    param1 |= 0;
    this._minUseNum = param1;
  }

  get minUseNum(): number {
    return this._minUseNum;
  }

}
$class(LuckStarModel, "luckStar.model.LuckStarModel", {
  fields(this: LuckStarModel) {
    this._rank ??= null;
    this._reward ??= null;
    this._goods ??= null;
    this._newRewardList ??= null;
    this._coins = 0;
    this._activityDate ??= null;
    this._selfInfo ??= null;
    this._lastDate ??= null;
    this._minUseNum ??= 0;
  },
  describe: "a:reward:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>:readwrite;a:rank:Array:readwrite;a:newRewardList:__AS3__.vec::Vector.<Array>:readwrite;a:goods:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>:readwrite;a:coins:int:readwrite;a:selfInfo:luckStar.model::LuckStarPlayerInfo:readwrite;a:lastDate:String:readwrite;a:activityDate:Array:readonly;a:minUseNum:int:readwrite",
});
