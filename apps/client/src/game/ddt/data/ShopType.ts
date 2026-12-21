// Gerado de `ddt/data/ShopType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";

export class ShopType {
  static readonly MONEY_M_HOTSALE: number = 63;
  static readonly MONEY_F_HOTSALE: number = 64;
  static readonly MONEY_M_RECOMMEND: number = 1;
  static readonly MONEY_F_RECOMMEND: number = 2;
  static readonly MONEY_M_CONCESSIONS: number = 3;
  static readonly MONEY_F_CONCESSIONS: number = 4;
  static readonly MONEY_M_WEAPON: number = 5;
  static readonly MONEY_F_WEAPON: number = 6;
  static readonly MONEY_M_CLOTH: number = 7;
  static readonly MONEY_F_CLOTH: number = 8;
  static readonly MONEY_M_HAT: number = 9;
  static readonly MONEY_F_HAT: number = 10;
  static readonly MONEY_M_GLASS: number = 11;
  static readonly MONEY_F_GLASS: number = 12;
  static readonly MONEY_M_SHIPIN: number = 13;
  static readonly MONEY_F_SHIPIN: number = 14;
  static readonly MONEY_M_SUIT: number = 15;
  static readonly MONEY_F_SUIT: number = 16;
  static readonly MONEY_M_HAIR: number = 17;
  static readonly MONEY_F_HAIR: number = 18;
  static readonly MONEY_M_WING: number = 19;
  static readonly MONEY_F_WING: number = 20;
  static readonly MONEY_M_EYES: number = 21;
  static readonly MONEY_F_EYES: number = 22;
  static readonly MONEY_M_LIANSHI: number = 23;
  static readonly MONEY_F_LIANSHI: number = 24;
  static readonly MONEY_M_FUNCTIONPROP: number = 25;
  static readonly MONEY_F_FUNCTIONPROP: number = 26;
  static readonly MONEY_M_PAOPAO: number = 27;
  static readonly MONEY_F_PAOPAO: number = 28;
  static readonly GIFT_M_ALL: number = 29;
  static readonly GIFT_F_ALL: number = 30;
  static readonly GIFT_M_CLOTH: number = 31;
  static readonly GIFT_F_CLOTH: number = 32;
  static readonly GIFT_M_WEAPON: number = 33;
  static readonly GIFT_F_WEAPON: number = 34;
  static readonly GIFT_M_BEAUTY: number = 35;
  static readonly GIFT_F_BEAUTY: number = 36;
  static readonly GIFT_M_PROP: number = 37;
  static readonly GIFT_F_PROP: number = 38;
  static readonly MADEL_M_ALL: number = 39;
  static readonly MADEL_F_ALL: number = 40;
  static readonly MADEL_M_CLOTH: number = 41;
  static readonly MADEL_F_CLOTH: number = 42;
  static readonly MADEL_M_WEAPON: number = 43;
  static readonly MADEL_F_WEAPON: number = 44;
  static readonly MADEL_M_BEAUTY: number = 45;
  static readonly MADEL_F_BEAUTY: number = 46;
  static readonly MADEL_M_PROP: number = 47;
  static readonly MADEL_F_PROP: number = 48;
  static readonly RECHARGE: number = 49;
  static readonly GUILD_SHOP_1: number = 50;
  static readonly GUILD_SHOP_2: number = 51;
  static readonly GUILD_SHOP_3: number = 52;
  static readonly GUILD_SHOP_4: number = 53;
  static readonly GUILD_SHOP_5: number = 54;
  static readonly CONCESSIONS: number = 55;
  static readonly ROOM_PROP: number = 56;
  static readonly HOT_GOODS: number = 57;
  static readonly FLOWER: number = 58;
  static readonly DESSERT: number = 59;
  static readonly TOYS: number = 60;
  static readonly RARE: number = 61;
  static readonly FESTIVAL: number = 62;
  static readonly WEDDING: number = 71;
  static readonly M_FREEGET: number = 65;
  static readonly F_FREEGET: number = 66;
  static readonly M_POPULARITY_RANKING: number = 67;
  static readonly F_POPULARITY_RANKING: number = 68;
  static readonly M_PRAISE_RANKING: number = 69;
  static readonly F_PRAISE_RANKING: number = 70;
  static readonly FARM_SEED_TYPE: number = 88;
  static readonly FARM_MANURE_TYPE: number = 89;
  static readonly FARM_PETEGG_TYPE: number = 92;
  static readonly LITTLEGAME_AWARD_TYPE: number = 72;
  static readonly WORLDBOSS_AWARD_TYPE: number = 91;
  declare static MALE_TYPE: any[];
  declare static FEMALE_TYPE: any[];

  constructor() {
    $init(this);
  }

}
$class(ShopType, "ddt.data.ShopType");
$statics(ShopType, ["MALE_TYPE","FEMALE_TYPE"], () => {
  ShopType.MALE_TYPE = [[ShopType.MONEY_M_HOTSALE, ShopType.MONEY_M_RECOMMEND, ShopType.MONEY_M_CONCESSIONS], [ShopType.MONEY_M_WEAPON, ShopType.MONEY_M_CLOTH, ShopType.MONEY_M_HAT, ShopType.MONEY_M_GLASS, ShopType.MONEY_M_SHIPIN], [ShopType.MONEY_M_HAIR, ShopType.MONEY_M_EYES, ShopType.MONEY_M_LIANSHI, ShopType.MONEY_M_SUIT, ShopType.MONEY_M_WING], [ShopType.MONEY_M_FUNCTIONPROP, ShopType.MONEY_M_PAOPAO], [[ShopType.GIFT_M_ALL, ShopType.GIFT_M_WEAPON, ShopType.GIFT_M_CLOTH, ShopType.GIFT_M_BEAUTY, ShopType.GIFT_M_PROP], [ShopType.MADEL_M_ALL, ShopType.MADEL_M_WEAPON, ShopType.MADEL_M_CLOTH, ShopType.MADEL_M_BEAUTY, ShopType.MADEL_M_PROP]], [ShopType.M_FREEGET]];
  ShopType.FEMALE_TYPE = [[ShopType.MONEY_F_HOTSALE, ShopType.MONEY_F_RECOMMEND, ShopType.MONEY_F_CONCESSIONS], [ShopType.MONEY_F_WEAPON, ShopType.MONEY_F_CLOTH, ShopType.MONEY_F_HAT, ShopType.MONEY_F_GLASS, ShopType.MONEY_F_SHIPIN], [ShopType.MONEY_F_HAIR, ShopType.MONEY_F_EYES, ShopType.MONEY_F_LIANSHI, ShopType.MONEY_F_SUIT, ShopType.MONEY_F_WING], [ShopType.MONEY_F_FUNCTIONPROP, ShopType.MONEY_F_PAOPAO], [[ShopType.GIFT_F_ALL, ShopType.GIFT_F_WEAPON, ShopType.GIFT_F_CLOTH, ShopType.GIFT_F_BEAUTY, ShopType.GIFT_F_PROP], [ShopType.MADEL_F_ALL, ShopType.MADEL_F_WEAPON, ShopType.MADEL_F_CLOTH, ShopType.MADEL_F_BEAUTY, ShopType.MADEL_F_PROP]], [ShopType.F_FREEGET]];
});
