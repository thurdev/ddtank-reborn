// Gerado de `ddt/data/EquipType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $statics, int } from "@ddt/flash/as3";
import { InventoryItemInfo } from "./goods/InventoryItemInfo";
import { BeadModel } from "./BeadModel";
import { ItemManager } from "../manager/ItemManager";
import { LanguageMgr } from "../manager/LanguageMgr";
import type { ItemTemplateInfo } from "./goods/ItemTemplateInfo";

export class EquipType {
  static readonly T_SBUGLE: number = 11101;
  static readonly T_BBUGLE: number = 11102;
  static readonly T_CBUGLE: number = 11100;
  static readonly EASY_TICKET_ID: number = 200619;
  static readonly NORMAL_TICKET_ID: number = 200620;
  static readonly HARD_TICKET_ID: number = 200621;
  static readonly HERO_TICKET_ID: number = 200622;
  static readonly EPIC_TICKET_ID: number = 201105;
  static readonly FOOTBALL_NORMAL_TICKET_ID: number = 201279;
  static readonly FOOTBALL_HARD_TICKET_ID: number = 201280;
  static readonly FOOTBALL_HERO_TICKET_ID: number = 201281;
  static readonly T_ALL_PROP: number = 10200;
  static readonly COLORCARD: number = 11999;
  static readonly REWORK_NAME: number = 11994;
  static readonly WISHBEAD_ATTACK: number = 11560;
  static readonly WISHBEAD_DEFENSE: number = 11561;
  static readonly WISHBEAD_AGILE: number = 11562;
  static readonly CONSORTIA_REWORK_NAME: number = 11993;
  static readonly CHANGE_SEX: number = 11569;
  static readonly VIPCARD: number = 11992;
  static readonly VIPCARD_TEST: number = 11991;
  static readonly TRANSFER_PROP: number = 34101;
  static readonly CHANGE_COLOR_SHELL: number = 11999;
  static readonly MEDAL: number = 11408;
  static readonly GIFT: number = -300;
  static readonly EXP: number = 11107;
  static readonly GOLD_BOX: number = 11233;
  static readonly ROULETTE_BOX: number = 112019;
  static readonly VIP_COIN: number = 112109;
  static readonly ROULETTE_KEY: number = 11444;
  static readonly SURPRISE_ROULETTE_BOX: number = 190000;
  static readonly SURPRISE_ROULETTE_KEY: number = 190001;
  static readonly CARD_CARTON: number = 112168;
  static readonly Silver_Caddy: number = 112100;
  static readonly Gold_Caddy: number = 112101;
  static readonly CADDY: number = 112047;
  static readonly GOLD_CADDY: number = 112101;
  static readonly SILVER_CADDY: number = 112100;
  static readonly CADDY_KEY: number = 11456;
  static readonly CADDY_BAGI: number = 112054;
  static readonly CADDY_BAGII: number = 112055;
  static readonly CADDY_BAGIII: number = 112056;
  static readonly BEAD_ATTRIBUTE: number = 313500;
  static readonly BEAD_ATTACK: number = 311500;
  static readonly BEAD_DEFENSE: number = 312500;
  static readonly MYSTICAL_CARDBOX: number = 112150;
  static readonly MY_CARDBOX: number = 112108;
  static readonly OFFER_PACK_I: number = 11252;
  static readonly OFFER_PACK_II: number = 11257;
  static readonly OFFER_PACK_III: number = 11258;
  static readonly OFFER_PACK_IV: number = 11259;
  static readonly OFFER_PACK_V: number = 11260;
  static readonly Caddy_Good: number = 11907;
  static readonly Save_Life: number = 11908;
  static readonly Agility_Get: number = 11909;
  static readonly ReHealth: number = 11910;
  static readonly Train_Good: number = 11911;
  static readonly Level_Try: number = 11912;
  static readonly Card_Get: number = 11913;
  static readonly FREE_PROP_CARD: number = 11995;
  static readonly DOUBLE_EXP_CARD: number = 11998;
  static readonly DOUBLE_GESTE_CARD: number = 11997;
  static readonly PREVENT_KICK: number = 11996;
  static readonly CHANGE_NAME_CARD: number = 11994;
  static readonly CONSORTIA_CHANGE_NAME_CARD: number = 11993;
  static readonly Pay_Buff: number = -1;
  static readonly STRENGTH_GIFT_BAG: number = 112051100;
  static readonly SYMBLE: number = 11020;
  static readonly LUCKY: number = 11018;
  static readonly STRENGTH_STONE4: number = 11023;
  static readonly WEDDING_RING: number = 9022;
  static readonly PIAN_OPENHOLE_STONE: number = 11034;
  static readonly SKY_OPENHOLE_STONE: number = 11036;
  static readonly GND_OPENHOLE_STONE: number = 11035;
  static readonly BADLUCK_STONE: number = 11550;
  static readonly TEXP_LV_II: number = 40002;
  static readonly HEAD: number = 1;
  static readonly GLASS: number = 2;
  static readonly HAIR: number = 3;
  static readonly EFF: number = 4;
  static readonly CLOTH: number = 5;
  static readonly FACE: number = 6;
  static readonly ARM: number = 7;
  static readonly ARMLET: number = 8;
  static readonly RING: number = 9;
  static readonly FRIGHTPROP: number = 10;
  static readonly UNFRIGHTPROP: number = 11;
  static readonly TASK: number = 12;
  static readonly SUITS: number = 13;
  static readonly NECKLACE: number = 14;
  static readonly WING: number = 15;
  static readonly CHATBALL: number = 16;
  static readonly OFFHAND: number = 17;
  static readonly CARDBOX: number = 18;
  static readonly HEALSTONE: number = 19;
  static readonly TEXP: number = 20;
  static readonly TEXP_TASK: number = 23;
  static readonly TITLE_CARD: number = 24;
  static readonly ACTIVE_TASK: number = 30;
  static readonly TEMPWEAPON: number = 27;
  static readonly TEMPARMLET: number = 28;
  static readonly TEMPRING: number = 29;
  static readonly TEMP_OFFHAND: number = 31;
  static readonly GIFTGOODS: number = 25;
  static readonly CARDEQUIP: number = 26;
  static readonly CATHARINE: number = 21;
  static readonly EFFECT: number = 30;
  static readonly LABYINTH_DOBLE_AWARD: number = 11916;
  static readonly LABYINTH_DOBLE_AWARD_GOODS_ID: number = 1191601;
  static readonly GIVING: number = 100;
  static readonly TYPES: any[] = ["", "head", "glass", "hair", "eff", "cloth", "face", "arm", "armlet", "ring", "", "", "", "suits", "necklace", "wing", "chatBall", "", "", "", "", "", "", "", "", "", "", "", "armlet", "ring"];
  declare static PARTNAME: any[];
  static readonly dressAbleIDs: any[] = [1, 2, 3, 4, 5, 6, 13, 15];
  static readonly DrillCategoryID: number = 11;
  static readonly DrillCategotyProperty: string = "16";
  static readonly HoleMaxExp: number = 100;
  static readonly HoleMaxLevel: number = 4;
  static readonly AttributeBeadLv1: number = 313199;
  static readonly AttributeBeadLv2: number = 313299;
  static readonly AttributeBeadLv3: number = 313399;
  static readonly AttributeBeadLv4: number = 313499;
  static readonly AttackBeadLv1: number = 311199;
  static readonly AttackBeadLv2: number = 311299;
  static readonly AttackBeadLv3: number = 311399;
  static readonly AttackBeadLv4: number = 311499;
  static readonly DefenceBeadLv1: number = 312199;
  static readonly DefenceBeadLv2: number = 312299;
  static readonly DefenceBeadLv3: number = 312399;
  static readonly DefenceBeadLv4: number = 312499;
  static readonly LaserBomdID: number = 87;
  static readonly FLY_CD: number = 2;
  static readonly FLY_ENERGY: number = 150;
  static readonly ADD_TWO_ATTACK: number = 10001;
  static readonly ADD_ONE_ATTACK: number = 10002;
  static readonly THREEKILL: number = 10003;
  static readonly FLY: number = 10006;
  static readonly Angle: number = 17001;
  static readonly TrueAngle: number = 17002;
  static readonly ExllenceAngle: number = 17005;
  static readonly FlyAngle: number = 17000;
  static readonly TrueShield: number = 17003;
  static readonly ExcellentShield: number = 17004;
  static readonly CardMaxLv: number = 30;
  static readonly GuildBomb: number = 10017;
  static readonly Hiding: number = 10010;
  static readonly HidingGroup: number = 10011;
  static readonly HealthGroup: number = 10009;
  static readonly Health: number = 10012;
  static readonly Freeze: number = 10015;
  static readonly FOOD: number = 34;
  static readonly PET_EGG: number = 35;
  static readonly BADGE: number = 40;
  static readonly PET_EQUIP_CLOTH: number = 52;
  static readonly PET_EQUIP_HEAD: number = 51;
  static readonly PET_EQUIP_ARM: number = 50;
  static readonly EXALT_ROCK: number = 11150;
  static readonly SEED: number = 32;
  static readonly MANURE: number = 33;
  static readonly VEGETABLE: number = 36;
  static readonly SPECIAL: number = 31;
  static readonly SUPER_PET_EXP_FOOD: number = 334102;
  static readonly LUCKYSTAR_ID: number = 201192;
  static readonly GEMSTONE: number = 100100;
  static readonly NECKLACE_PTETROCHEM_STONE: number = 11160;

  constructor() {
    $init(this);
  }

  static getPropNameByType(param1: number): string {
    param1 |= 0;
    switch (param1) {
      case 1:
        return "composestone";
      case 2:
        return "StrengthStoneCell";
      case 3:
        return "symbol";
      case 4:
        return "sbugle";
      case 5:
        return "bbugle";
      case 6:
        return "packages";
      case 7:
        return "symbol";
      case 8:
        return "other";
      default:
        return "";
    }
  }

  static dressAble(param1: ItemTemplateInfo): boolean {
    if (EquipType.dressAbleIDs.indexOf(param1.CategoryID) != -1) {
      return true;
    }
    return false;
  }

  static isRongLing(param1: ItemTemplateInfo): boolean {
    return param1.FusionType != 0 && param1.FusionRate > 0;
  }

  static isJewelryOrRing(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == 8 || param1.CategoryID == 9;
  }

  static isCards(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.CARDEQUIP;
  }

  static isWeddingRing(param1: ItemTemplateInfo): boolean {
    switch (param1.TemplateID) {
      case 9022:
      case 9122:
      case 9222:
      case 9322:
      case 9422:
      case 9522:
        return true;
      default:
        return false;
    }
  }

  static isPropertyWater(param1: ItemTemplateInfo): boolean {
    if (!param1) {
      return false;
    }
    if (param1.CategoryID == 11 && (int(param1.Property1) >= 74 && int(param1.Property1) <= 80) || param1.TemplateID >= 1120098 && param1.TemplateID <= 1120101) {
      return true;
    }
    return false;
  }

  static isEditable(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID <= 6 && param1.CategoryID >= 1) {
      if (param1.Property6 == "0") {
        return true;
      }
    }
    return false;
  }

  static canBeUsed(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID == 11 && param1.Property1 == "5" && param1.Property2 != "0") {
      return true;
    }
    if (param1.CategoryID == 11 && param1.Property1 == "21") {
      return true;
    }
    if (param1.CategoryID == 11 && param1.Property1 == "100") {
      return true;
    }
    if (param1.CategoryID == 11 && param1.Property1 == "37") {
      return true;
    }
    if (param1.CategoryID == 11 && (param1.Property1 == "27" || param1.Property1 == "29")) {
      return true;
    }
    if (param1.CategoryID == EquipType.CARDBOX) {
      return true;
    }
    if (param1.CategoryID == EquipType.TEXP_TASK) {
      return true;
    }
    if (param1.CategoryID == EquipType.PET_EGG) {
      return true;
    }
    if (param1.CategoryID == EquipType.CHANGE_SEX) {
      return true;
    }
    if (param1.CategoryID == EquipType.TITLE_CARD) {
      return true;
    }
    if (EquipType.isPropertyWater(param1)) {
      return true;
    }
    switch (param1.TemplateID) {
      case EquipType.TRANSFER_PROP:
      case EquipType.COLORCARD:
      case EquipType.FREE_PROP_CARD:
      case EquipType.DOUBLE_EXP_CARD:
      case EquipType.DOUBLE_GESTE_CARD:
      case EquipType.PREVENT_KICK:
      case EquipType.Caddy_Good:
      case EquipType.Save_Life:
      case EquipType.Agility_Get:
      case EquipType.ReHealth:
      case EquipType.Train_Good:
      case EquipType.Level_Try:
      case EquipType.Card_Get:
      case EquipType.CHANGE_NAME_CARD:
      case EquipType.CONSORTIA_CHANGE_NAME_CARD:
      case EquipType.VIPCARD:
      case EquipType.VIPCARD_TEST:
      case EquipType.WISHBEAD_ATTACK:
      case EquipType.WISHBEAD_DEFENSE:
      case EquipType.WISHBEAD_AGILE:
      case EquipType.CHANGE_SEX:
      case EquipType.GEMSTONE:
        return true;
      default:
        return false;
    }
  }

  static isEquipBoolean(param1: ItemTemplateInfo): boolean {
    switch (param1.CategoryID) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
      case 6:
      case 7:
      case 8:
      case 9:
      case 13:
      case 14:
      case 15:
      case 16:
      case 17:
      case 18:
      case EquipType.HEALSTONE:
      case EquipType.BADGE:
        return true;
      default:
        return false;
    }
  }

  static isBelongToPropBag(param1: ItemTemplateInfo): boolean {
    if (param1 == null) {
      return false;
    }
    switch (param1.CategoryID) {
      case EquipType.FRIGHTPROP:
      case EquipType.UNFRIGHTPROP:
      case EquipType.TASK:
      case EquipType.TEXP:
      case EquipType.TEXP_TASK:
      case EquipType.ACTIVE_TASK:
      case EquipType.FOOD:
      case EquipType.PET_EGG:
        return true;
      default:
        return false;
    }
  }

  static isPetEgg(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.PET_EGG;
  }

  static isHealStone(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.HEALSTONE;
  }

  static isFusion(param1: ItemTemplateInfo): boolean {
    return param1.FusionType != 0 && param1.FusionRate > 0;
  }

  static isStrengthStone(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID != EquipType.UNFRIGHTPROP) {
      return false;
    }
    if (param1.Property1 == "2" || param1.Property1 == "35") {
      return true;
    }
    return false;
  }

  static isSymbol(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID != EquipType.UNFRIGHTPROP) {
      return false;
    }
    if (param1.Property1 == "3") {
      return true;
    }
    return false;
  }

  static isBugle(param1: ItemTemplateInfo): boolean {
    return param1.TemplateID == 11101 || param1.TemplateID == 11102;
  }

  static isEquip(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID >= 1 && param1.CategoryID < 10 && param1.CategoryID != 7) {
      return true;
    }
    return false;
  }

  static isHead(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.HEAD;
  }

  static isCloth(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.CLOTH;
  }

  static isAvatar(param1: number): boolean {
    param1 |= 0;
    return [EquipType.HEAD, EquipType.GLASS, EquipType.HAIR, EquipType.EFF, EquipType.CLOTH, EquipType.FACE, EquipType.SUITS, EquipType.WING].indexOf(param1) != -1;
  }

  static isArm(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == 7 || param1.CategoryID == 27;
  }

  static canEquip(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID >= 1 && param1.CategoryID < 20 && param1.CategoryID != 18 && param1.CategoryID != 11 && param1.CategoryID != 12 && param1.CategoryID != 10 || param1.CategoryID == 27 || param1.CategoryID == 50 || param1.CategoryID == 51 || param1.CategoryID == 52 || param1.CategoryID == EquipType.TEMPARMLET || param1.CategoryID == EquipType.TEMPRING || param1.CategoryID == EquipType.TEMP_OFFHAND || param1.CategoryID == EquipType.BADGE) {
      return true;
    }
    return false;
  }

  static isChest(param1: ItemTemplateInfo): boolean {
    return param1.Property1 == "6";
  }

  static isMissionGoods(param1: ItemTemplateInfo): boolean {
    return param1.Property1 == "10";
  }

  static isProp(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.FRIGHTPROP || param1.CategoryID == EquipType.UNFRIGHTPROP;
  }

  static isTask(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.TASK;
  }

  static isPackage(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.UNFRIGHTPROP && param1.Property1 == "6";
  }

  static isCardBox(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.CARDBOX;
  }

  static isCard(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == EquipType.UNFRIGHTPROP && (param1.Property1 == "12" || param1.Property1 == "13");
  }

  static isCanBatchHandler(param1: InventoryItemInfo): boolean {
    return param1 && param1.Property4 == "2" && param1.Count > 1;
  }

  static placeToCategeryId(param1: number): number {
    param1 |= 0;
    switch (param1) {
      case 7:
      case 8:
        return 8;
      case 9:
      case 10:
        return 9;
      default:
        return param1 + 1;
    }
  }

  static CategeryIdToPlace(param1: number): any[] {
    param1 |= 0;
    switch (param1) {
      case 8:
      case EquipType.TEMPARMLET:
        return [7, 8];
      case 9:
      case EquipType.TEMPRING:
        return [9, 10];
      case 13:
        return [11];
      case 14:
        return [12];
      case 15:
        return [13];
      case 16:
        return [14];
      case EquipType.OFFHAND:
      case EquipType.TEMP_OFFHAND:
        return [15];
      case EquipType.TEMPWEAPON:
        return [6];
      case EquipType.BADGE:
        return [17];
      default:
        return [param1 - 1];
    }
  }

  static hasSkin(param1: number): boolean {
    param1 |= 0;
    return param1 == EquipType.FACE || param1 == EquipType.CLOTH;
  }

  static getRongLingEquipLevel(param1: ItemTemplateInfo): number {
    if (EquipType.isRongLing(param1)) {
      return int(param1.Property1);
    }
    return 0;
  }

  static isCaddy(param1: ItemTemplateInfo): boolean {
    if (param1.TemplateID == EquipType.CADDY || param1.TemplateID == EquipType.Silver_Caddy || param1.TemplateID == EquipType.Gold_Caddy) {
      return true;
    }
    return false;
  }

  static isValuableEquip(param1: ItemTemplateInfo): boolean {
    var _loc2_: InventoryItemInfo = $as(param1, InventoryItemInfo);
    if (_loc2_) {
      if (_loc2_.CategoryID == 27 || _loc2_.CategoryID == EquipType.TEMPARMLET || _loc2_.CategoryID == EquipType.TEMPRING) {
        return true;
      }
      if (_loc2_.CategoryID == EquipType.HEAD || _loc2_.CategoryID == EquipType.CLOTH || _loc2_.CategoryID == EquipType.ARM || _loc2_.CategoryID == EquipType.OFFHAND) {
        if (_loc2_.StrengthenLevel >= 7) {
          return true;
        }
      }
      if (_loc2_.CategoryID == EquipType.ARMLET || _loc2_.CategoryID == EquipType.RING) {
        if (int(_loc2_.Property1) >= 3) {
          return true;
        }
      }
      return false;
    }
    return false;
  }

  static isDrill(param1: InventoryItemInfo): boolean {
    if (param1 == null) {
      return false;
    }
    return param1.CategoryID == EquipType.DrillCategoryID && param1.Property1 == EquipType.DrillCategotyProperty;
  }

  static isBead(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == 11 && param1.Property1 == "31";
  }

  static isAttackBead(param1: ItemTemplateInfo): boolean {
    return EquipType.isBead(param1) && param1.Property2 == "1";
  }

  static isDefenceBead(param1: ItemTemplateInfo): boolean {
    return EquipType.isBead(param1) && param1.Property2 == "2";
  }

  static isAttributeBead(param1: ItemTemplateInfo): boolean {
    return EquipType.isBead(param1) && param1.Property2 == "3";
  }

  static isBeadFromSmelt(param1: ItemTemplateInfo): boolean {
    return EquipType.isBeadFromSmeltByID(param1.TemplateID);
  }

  static isBeadFromSmeltByID(param1: number): boolean {
    param1 |= 0;
    return BeadModel.getInstance().isBeadFromSmelt(param1);
  }

  static isAttackBeadFromSmeltByID(param1: number): boolean {
    param1 |= 0;
    return BeadModel.getInstance().isAttackBead(ItemManager.Instance.getTemplateById(param1));
  }

  static isDefenceBeadFromSmeltByID(param1: number): boolean {
    param1 |= 0;
    return BeadModel.getInstance().isDefenceBead(ItemManager.Instance.getTemplateById(param1));
  }

  static isAttributeBeadFromSmeltByID(param1: number): boolean {
    param1 |= 0;
    return BeadModel.getInstance().isAttributeBead(ItemManager.Instance.getTemplateById(param1));
  }

  static isOfferPackage(param1: ItemTemplateInfo): boolean {
    switch (param1.TemplateID) {
      case EquipType.OFFER_PACK_I:
      case EquipType.OFFER_PACK_II:
      case EquipType.OFFER_PACK_III:
      case EquipType.OFFER_PACK_IV:
      case EquipType.OFFER_PACK_V:
        return true;
      default:
        return false;
    }
  }

  static isBeadNeedOpen(param1: ItemTemplateInfo): boolean {
    if (EquipType.isBeadFromSmelt(param1)) {
      return true;
    }
    switch (param1.TemplateID) {
      case EquipType.BEAD_ATTACK:
      case EquipType.BEAD_ATTRIBUTE:
      case EquipType.BEAD_DEFENSE:
      case EquipType.MYSTICAL_CARDBOX:
        return true;
      default:
        return false;
    }
  }

  static isComposeStone(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == 11 && param1.Property1 == "1";
  }

  static isFusionFormula(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == 11 && param1.Property1 == "8";
  }

  static isCaddyCanBay(param1: ItemTemplateInfo): boolean {
    return param1.TemplateID == EquipType.CADDY;
  }

  static isTimeBox(param1: ItemTemplateInfo): boolean {
    return param1.CategoryID == 11 && param1.Property1 == "6" && param1.Property2 == "4";
  }

  static isAngel(param1: ItemTemplateInfo): boolean {
    return param1.TemplateID == EquipType.Angle || param1.TemplateID == EquipType.TrueAngle || param1.TemplateID == EquipType.ExllenceAngle || param1.TemplateID == EquipType.FlyAngle;
  }

  static isShield(param1: ItemTemplateInfo): boolean {
    return param1.TemplateID == EquipType.TrueShield || param1.TemplateID == EquipType.ExcellentShield;
  }

  static hasPropAnimation(param1: ItemTemplateInfo): string {
    switch (param1.TemplateID) {
      case EquipType.Hiding:
      case EquipType.HidingGroup:
        return "hiding";
      case EquipType.Health:
      case EquipType.HealthGroup:
        return "health";
      case EquipType.Freeze:
        return "freeze";
      default:
        return null;
    }
  }

  static isPetSpeciallFood(param1: ItemTemplateInfo): boolean {
    return param1.TemplateID == 334100;
  }

  static isExaltStone(param1: ItemTemplateInfo): boolean {
    if (param1.CategoryID != EquipType.UNFRIGHTPROP) {
      return false;
    }
    if (param1.Property1 == "2" || param1.Property1 == "45") {
      return true;
    }
    return false;
  }

}
$class(EquipType, "ddt.data.EquipType");
$statics(EquipType, ["PARTNAME"], () => {
  EquipType.PARTNAME = ["", LanguageMgr.GetTranslation("tank.data.EquipType.head"), LanguageMgr.GetTranslation("tank.data.EquipType.glass"), LanguageMgr.GetTranslation("tank.data.EquipType.hair"), LanguageMgr.GetTranslation("tank.data.EquipType.face"), LanguageMgr.GetTranslation("tank.data.EquipType.clothing"), LanguageMgr.GetTranslation("tank.data.EquipType.eye"), LanguageMgr.GetTranslation("tank.data.EquipType.weapon"), LanguageMgr.GetTranslation("tank.data.EquipType.bangle"), LanguageMgr.GetTranslation("tank.data.EquipType.finger"), LanguageMgr.GetTranslation("tank.data.EquipType.tool"), LanguageMgr.GetTranslation("tank.data.EquipType.normal"), "", LanguageMgr.GetTranslation("tank.data.EquipType.suit"), LanguageMgr.GetTranslation("tank.data.EquipType.necklace"), LanguageMgr.GetTranslation("tank.data.EquipType.decorate"), LanguageMgr.GetTranslation("tank.data.EquipType.paopao"), LanguageMgr.GetTranslation("tank.data.EquipType.offhand"), "", LanguageMgr.GetTranslation("tank.manager.ItemManager.aid"), LanguageMgr.GetTranslation("tank.data.EquipType.normal"), LanguageMgr.GetTranslation("tank.manager.ItemManager.cigaretteAsh"), "", LanguageMgr.GetTranslation("tank.data.EquipType.normal"), LanguageMgr.GetTranslation("tank.data.EquipType.normal"), LanguageMgr.GetTranslation("tank.manager.ItemManager.gift"), "", LanguageMgr.GetTranslation("tank.data.EquipType.tempweapon"), LanguageMgr.GetTranslation("tank.data.EquipType.TEMPARMLET"), LanguageMgr.GetTranslation("tank.data.EquipType.tempTEMPRING"), LanguageMgr.GetTranslation("tank.data.EquipType.prop"), LanguageMgr.GetTranslation("tank.data.EquipType.offhand"), LanguageMgr.GetTranslation("tank.data.EquipType.seed"), LanguageMgr.GetTranslation("tank.data.EquipType.manure"), LanguageMgr.GetTranslation("tank.data.EquipType.food"), LanguageMgr.GetTranslation("tank.data.EquipType.petEgg"), LanguageMgr.GetTranslation("tank.data.EquipType.vegetable"), LanguageMgr.GetTranslation("tank.data.EquipType.atacckt"), LanguageMgr.GetTranslation("tank.data.EquipType.defent"), LanguageMgr.GetTranslation("tank.data.EquipType.attribute"), LanguageMgr.GetTranslation("tank.data.EquipType.leagueBadge"), "", "", "", "", "", "", "", "", "", LanguageMgr.GetTranslation("tank.data.EquipType.petTool"), LanguageMgr.GetTranslation("tank.data.EquipType.petHead"), LanguageMgr.GetTranslation("tank.data.EquipType.petClothing"), "", "", "", "", "", "", "", "", LanguageMgr.GetTranslation("tank.data.EquipType.magicStone"), LanguageMgr.GetTranslation("tank.data.EquipType.normal")];
});
