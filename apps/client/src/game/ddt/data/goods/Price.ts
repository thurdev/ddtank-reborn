// Gerado de `ddt/data/goods/Price.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { ItemManager } from "../../manager/ItemManager";
import { LanguageMgr } from "../../manager/LanguageMgr";

export class Price {
  declare _value: number;
  declare _unit: number;

  static readonly MONEY: number = -1;
  static readonly GOLD: number = -2;
  static readonly GESTE: number = -3;
  static readonly GIFT: number = -4;
  static readonly MEDAL: number = -5;
  static readonly SCORE: number = -6;
  static readonly WORLDBOSS_SCORE: number = -7;
  static readonly PETSCORE: number = -8;
  static readonly HARD_CURRENCY: number = -900;
  declare static MONEYTOSTRING: string;
  declare static GOLDTOSTRING: string;
  declare static GESTETOSTRING: string;
  declare static GIFTTOSTRING: string;
  declare static SCORETOSTRING: string;
  declare static PETSCORETOSTRING: string;
  declare static HARD_CURRENCY_TO_STRING: string;

  constructor(param1: number, param2: number) {
    param1 |= 0; param2 |= 0;
    $init(this);
    this._value = param1;
    this._unit = param2;
  }

  clone(): Price {
    return new Price(this._value, this._unit);
  }

  get Value(): number {
    return this._value;
  }

  get Unit(): number {
    return this._unit;
  }

  get UnitToString(): string {
    if (this._unit == Price.MONEY) {
      return Price.MONEYTOSTRING;
    }
    if (this._unit == Price.GOLD) {
      return Price.GOLDTOSTRING;
    }
    if (this._unit == Price.GESTE) {
      return Price.GESTETOSTRING;
    }
    if (this._unit == Price.GIFT) {
      return Price.GIFTTOSTRING;
    }
    if (this._unit == Price.SCORE || this._unit == Price.WORLDBOSS_SCORE) {
      return Price.SCORETOSTRING;
    }
    if (this._unit == Price.PETSCORE) {
      return Price.PETSCORETOSTRING;
    }
    if (this._unit == Price.HARD_CURRENCY) {
      return Price.HARD_CURRENCY_TO_STRING;
    }
    if (ItemManager.Instance.getTemplateById(this._unit)) {
      return ItemManager.Instance.getTemplateById(this._unit).Name;
    }
    return LanguageMgr.GetTranslation("wrongUnit");
  }

}
$class(Price, "ddt.data.goods.Price", {
  fields(this: Price) {
    this._value ??= 0;
    this._unit ??= 0;
  },
  describe: "a:Value:int:readonly;a:Unit:int:readonly;a:UnitToString:String:readonly",
});
$statics(Price, ["MONEYTOSTRING","GOLDTOSTRING","GESTETOSTRING","GIFTTOSTRING","SCORETOSTRING","PETSCORETOSTRING","HARD_CURRENCY_TO_STRING"], () => {
  Price.MONEYTOSTRING = LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.stipple");
  Price.GOLDTOSTRING = LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.gold");
  Price.GESTETOSTRING = LanguageMgr.GetTranslation("gongxun");
  Price.GIFTTOSTRING = LanguageMgr.GetTranslation("tank.gameover.takecard.gifttoken");
  Price.SCORETOSTRING = LanguageMgr.GetTranslation("tank.gameover.takecard.score");
  Price.PETSCORETOSTRING = LanguageMgr.GetTranslation("ddt.farm.petScore");
  Price.HARD_CURRENCY_TO_STRING = LanguageMgr.GetTranslation("dt.labyrinth.LabyrinthShopFrame.text1");
});
