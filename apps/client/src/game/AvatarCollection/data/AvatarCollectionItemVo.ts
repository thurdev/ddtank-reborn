// Gerado de `AvatarCollection/data/AvatarCollectionItemVo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { BagInfo } from "../../ddt/data/BagInfo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { AvatarCollectionManager } from "../AvatarCollectionManager";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class AvatarCollectionItemVo {
  declare id: number;
  declare itemId: number;
  declare sex: number;
  declare proArea: string;
  declare needGold: number;
  declare isActivity: boolean;
  declare buyPrice: number;
  declare isDiscount: number;
  declare goodsId: number;
  declare _canBuyStatus: number;

  constructor() {
    $init(this);
  }

  get isHas(): boolean {
    var _loc1_: BagInfo = PlayerManager.Instance.Self.getBag(BagInfo.EQUIPBAG);
    return Boolean(_loc1_.getItemByTemplateId(this.itemId));
  }

  get itemInfo(): ItemTemplateInfo {
    return ItemManager.Instance.getTemplateById(this.itemId);
  }

  get canBuyStatus(): number {
    var _loc1_: ShopItemInfo = null;
    if (this._canBuyStatus == -1) {
      _loc1_ = AvatarCollectionManager.instance.getShopItemInfoByItemId(this.itemId, this.sex);
      if (_loc1_) {
        this._canBuyStatus = 1;
        this.buyPrice = _loc1_.getItemPrice(1).moneyValue;
        this.isDiscount = _loc1_.isDiscount;
        this.goodsId = _loc1_.GoodsID;
      }
      else {
        this._canBuyStatus = 0;
      }
    }
    return this._canBuyStatus;
  }

  set canBuyStatus(param1: number) {
    param1 |= 0;
    this._canBuyStatus = param1;
  }

}
$class(AvatarCollectionItemVo, "AvatarCollection.data.AvatarCollectionItemVo", {
  fields(this: AvatarCollectionItemVo) {
    this.id ??= 0;
    this.itemId ??= 0;
    this.sex ??= 0;
    this.proArea ??= null;
    this.needGold ??= 0;
    this.isActivity ??= false;
    this.buyPrice = -1;
    this.isDiscount = -1;
    this.goodsId = -1;
    this._canBuyStatus = -1;
  },
  describe: "v:id:int;v:itemId:int;v:sex:int;v:proArea:String;v:needGold:int;v:isActivity:Boolean;v:buyPrice:int;v:isDiscount:int;v:goodsId:int;a:isHas:Boolean:readonly;a:itemInfo:ddt.data.goods::ItemTemplateInfo:readonly;a:canBuyStatus:int:readwrite",
});
