// Gerado de `cardSystem/data/CardInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { CardControl } from "../CardControl";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { DictionaryData } from "../../road7th/data/DictionaryData";

export class CardInfo extends EventDispatcher {
  declare CardID: number;
  declare UserID: number;
  declare TemplateID: number;
  declare Place: number;
  declare Count: number;
  declare Attack: number;
  declare Defence: number;
  declare Agility: number;
  declare Luck: number;
  declare Guard: number;
  declare Damage: number;
  declare Level: number;
  declare CardGP: number;
  declare isFirstGet: boolean;

  static readonly WEAPON_CARDS: number = 1;
  static readonly MONSTER_CARDS: number = 2;
  declare static cardsType: any[];
  declare static cardsMain: any[];
  static readonly MAX_EQUIP_CARDS: number = 4;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  get templateInfo(): ItemTemplateInfo {
    return ItemManager.Instance.getTemplateById(this.TemplateID);
  }

  get realAttack(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.Level != 0) {
      _loc1_ = 0;
      _loc2_ = 1;
      while (_loc2_ <= this.Level) {
        _loc1_ = int(_loc1_ + CardControl.Instance.model.propIncreaseDic.get(this.TemplateID)[_loc2_].Attack);
        _loc2_++;
      }
      return this.templateInfo.Attack + _loc1_;
    }
    return this.templateInfo.Attack;
  }

  get realDefence(): number {
    var _loc1_: number = 0;
    var _loc2_: DictionaryData = null;
    var _loc3_: number = 0;
    if (this.Level != 0) {
      _loc1_ = 0;
      _loc2_ = CardControl.Instance.model.propIncreaseDic.get(this.TemplateID);
      _loc3_ = 1;
      while (_loc3_ <= this.Level) {
        _loc1_ = int(_loc1_ + _loc2_.get(_loc3_).Defend);
        _loc3_++;
      }
      return this.templateInfo.Defence + _loc1_;
    }
    return this.templateInfo.Defence;
  }

  get realAgility(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.Level != 0) {
      _loc1_ = 0;
      _loc2_ = 1;
      while (_loc2_ <= this.Level) {
        _loc1_ = int(_loc1_ + CardControl.Instance.model.propIncreaseDic.get(this.TemplateID)[_loc2_].Agility);
        _loc2_++;
      }
      return this.templateInfo.Agility + _loc1_;
    }
    return this.templateInfo.Agility;
  }

  get realLuck(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.Level != 0) {
      _loc1_ = 0;
      _loc2_ = 1;
      while (_loc2_ <= this.Level) {
        _loc1_ = int(_loc1_ + CardControl.Instance.model.propIncreaseDic.get(this.TemplateID)[_loc2_].Lucky);
        _loc2_++;
      }
      return this.templateInfo.Luck + _loc1_;
    }
    return this.templateInfo.Luck;
  }

  get realDamage(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.Level != 0) {
      _loc1_ = 0;
      _loc2_ = 1;
      while (_loc2_ <= this.Level) {
        _loc1_ = int(_loc1_ + CardControl.Instance.model.propIncreaseDic.get(this.TemplateID)[_loc2_].Damage);
        _loc2_++;
      }
      return int(this.templateInfo.Property4) + _loc1_;
    }
    return int(this.templateInfo.Property4);
  }

  get realGuard(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (this.Level != 0) {
      _loc1_ = 0;
      _loc2_ = 1;
      while (_loc2_ <= this.Level) {
        _loc1_ = int(_loc1_ + CardControl.Instance.model.propIncreaseDic.get(this.TemplateID)[_loc2_].Guard);
        _loc2_++;
      }
      return int(this.templateInfo.Property5) + _loc1_;
    }
    return int(this.templateInfo.Property5);
  }

}
$class(CardInfo, "cardSystem.data.CardInfo", {
  fields(this: CardInfo) {
    this.CardID ??= 0;
    this.UserID ??= 0;
    this.TemplateID ??= 0;
    this.Place ??= 0;
    this.Count ??= 0;
    this.Attack ??= 0;
    this.Defence ??= 0;
    this.Agility ??= 0;
    this.Luck ??= 0;
    this.Guard ??= 0;
    this.Damage ??= 0;
    this.Level ??= 0;
    this.CardGP ??= 0;
    this.isFirstGet = true;
  },
  describe: "v:CardID:int;v:UserID:int;v:TemplateID:int;v:Place:int;v:Count:int;v:Attack:int;v:Defence:int;v:Agility:int;v:Luck:int;v:Guard:int;v:Damage:int;v:Level:int;v:CardGP:int;v:isFirstGet:Boolean;a:templateInfo:ddt.data.goods::ItemTemplateInfo:readonly;a:realAttack:int:readonly;a:realDefence:int:readonly;a:realAgility:int:readonly;a:realLuck:int:readonly;a:realDamage:int:readonly;a:realGuard:int:readonly",
});
$statics(CardInfo, ["cardsType","cardsMain"], () => {
  CardInfo.cardsType = [LanguageMgr.GetTranslation("BrowseLeftMenuView.equipCard"), LanguageMgr.GetTranslation("BrowseLeftMenuView.freakCard")];
  CardInfo.cardsMain = [LanguageMgr.GetTranslation("ddt.cardSystem.CardsTipPanel.vice"), LanguageMgr.GetTranslation("ddt.cardSystem.CardsTipPanel.main")];
});
