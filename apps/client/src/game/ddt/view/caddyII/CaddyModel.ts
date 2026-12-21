// Gerado de `ddt/view/caddyII/CaddyModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $sort, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import { AwardsInfo } from "./reader/AwardsInfo";
import { BossBoxManager } from "../../manager/BossBoxManager";
import { EquipType } from "../../data/EquipType";
import { CaddyAwardModel } from "./CaddyAwardModel";
import { ItemManager } from "../../manager/ItemManager";
import { Event } from "@ddt/flash/events/Event";
import { PlayerManager } from "../../manager/PlayerManager";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import type { BagInfo } from "../../data/BagInfo";
import type { DictionaryData } from "../../../road7th/data/DictionaryData";
import type { BoxGoodsTempInfo } from "../../data/box/BoxGoodsTempInfo";
import type { RightView } from "./RightView";
import type { CaddyUpdate } from "./reader/CaddyUpdate";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class CaddyModel extends EventDispatcher {
  declare _type: number;
  declare _bagInfo: BagInfo;
  declare _beadType: number;
  declare _offerType: number;
  declare _boxName: any[];
  declare _caddyTempId: any[];
  declare _caddyBoxList: InventoryItemInfo[];
  declare _attackList: InventoryItemInfo[];
  declare _defenseList: InventoryItemInfo[];
  declare _attributeList: InventoryItemInfo[];
  declare awardsList: AwardsInfo[];
  declare exploitList: any[];

  static _instance: CaddyModel = null;
  static readonly Gold_Caddy: number = 4;
  static readonly Silver_Caddy: number = 5;
  static readonly CADDY_TYPE: number = 1;
  static readonly BEAD_TYPE: number = 2;
  static readonly OFFER_PACKET: number = 3;
  static readonly CARD_TYPE: number = 6;
  static readonly MYSTICAL_CARDBOX: number = 8;
  static readonly MY_CARDBOX: number = 9;
  static readonly CARD_CARTON: number = 7;
  static readonly AWARDS_NUMBER: number = 10;
  static readonly BEADTYPE_CHANGE: string = "beadType_change";
  static readonly AWARDS_CHANGE: string = "awards_change";
  static readonly Bead_Attack: number = 0;
  static readonly Bead_Defense: number = 1;
  static readonly Bead_Attribute: number = 2;
  static readonly PACK_I: number = 0;
  static readonly PACK_II: number = 1;
  static readonly PACK_III: number = 2;
  static readonly PACK_IV: number = 3;
  static readonly PACK_V: number = 4;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  static get instance(): CaddyModel {
    if (CaddyModel._instance == null) {
      CaddyModel._instance = new CaddyModel();
    }
    return CaddyModel._instance;
  }

  init(): void {
    this.awardsList = [];
    this._caddyBoxList = [];
    this._attackList = [];
    this._defenseList = [];
    this._attributeList = [];
    this.initExploitList();
    this.createData();
  }

  initExploitList(): void {
    this.exploitList = new Array();
    this.exploitList.push([]);
    this.exploitList.push([]);
    this.exploitList.push([]);
    this.exploitList.push([]);
    this.exploitList.push([]);
  }

  setup(param1: number): void {
    param1 |= 0;
    this._type = param1;
  }

  createData(): void {
    this.createBeadData(BossBoxManager.instance.beadTempInfoList.get(EquipType.BEAD_ATTACK), this._attackList);
    this.createBeadData(BossBoxManager.instance.beadTempInfoList.get(EquipType.BEAD_DEFENSE), this._defenseList);
    this.createBeadData(BossBoxManager.instance.beadTempInfoList.get(EquipType.BEAD_ATTRIBUTE), this._attributeList);
    this.createBeadData(BossBoxManager.instance.exploitTemplateIDs.get(EquipType.OFFER_PACK_I), this.exploitList[0]);
    this.createBeadData(BossBoxManager.instance.exploitTemplateIDs.get(EquipType.OFFER_PACK_II), this.exploitList[1]);
    this.createBeadData(BossBoxManager.instance.exploitTemplateIDs.get(EquipType.OFFER_PACK_III), this.exploitList[2]);
    this.createBeadData(BossBoxManager.instance.exploitTemplateIDs.get(EquipType.OFFER_PACK_IV), this.exploitList[3]);
    this.createBeadData(BossBoxManager.instance.exploitTemplateIDs.get(EquipType.OFFER_PACK_V), this.exploitList[4]);
    this.sortBeadData();
  }

  createCaddyBoxData(): void {
    var _loc1_: DictionaryData = BossBoxManager.instance.boxTempIDList;
    var _loc2_: any[] = CaddyAwardModel.getInstance().getAwards();
    var _loc3_: number = _loc2_.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      this._caddyBoxList.push(this.createInfo(_loc1_.get(_loc2_[_loc4_])));
      _loc4_++;
    }
  }

  createBeadData(param1: BoxGoodsTempInfo[], param2: InventoryItemInfo[]): void {
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      param2.push(this.createInfo(param1[_loc3_]));
      _loc3_++;
    }
  }

  createInfo(param1: BoxGoodsTempInfo): InventoryItemInfo {
    var _loc2_: InventoryItemInfo = $as(this.getTemplateInfo(param1.TemplateId), InventoryItemInfo);
    _loc2_.StrengthenLevel = param1.StrengthenLevel;
    _loc2_.AttackCompose = param1.AttackCompose;
    _loc2_.DefendCompose = param1.DefendCompose;
    _loc2_.LuckCompose = param1.LuckCompose;
    _loc2_.AgilityCompose = param1.AgilityCompose;
    _loc2_.IsBinds = param1.IsBind;
    _loc2_.ValidDate = param1.ItemValid;
    _loc2_.Count = param1.ItemCount;
    _loc2_.IsJudge = true;
    return _loc2_;
  }

  getTemplateInfo(param1: number): InventoryItemInfo {
    param1 |= 0;
    var _loc2_: InventoryItemInfo = new InventoryItemInfo();
    _loc2_.TemplateID = param1;
    ItemManager.fill(_loc2_);
    return _loc2_;
  }

  sortBeadData(): void {
    $sort(this._attackList, $m(this, "compareBeadDataFun"));
    $sort(this._defenseList, $m(this, "compareBeadDataFun"));
    $sort(this._attributeList, $m(this, "compareBeadDataFun"));
  }

  compareFun(param1: BoxGoodsTempInfo, param2: BoxGoodsTempInfo): number {
    if (param1.IsTips >= param2.IsTips) {
      return -1;
    }
    return 1;
  }

  compareBeadDataFun(param1: InventoryItemInfo, param2: InventoryItemInfo): number {
    if (param1.TemplateID >= param2.TemplateID) {
      return -1;
    }
    return 1;
  }

  _addAwardsInfo(param1: string, param2: number, param3: boolean = false, param4: string = "", param5: number = 0): void {
    param2 |= 0; param5 |= 0;
    var _loc6_: AwardsInfo = new AwardsInfo();
    _loc6_.name = param1;
    _loc6_.TemplateId = param2;
    _loc6_.isLong = param3;
    _loc6_.zone = param4;
    _loc6_.zoneID = param5;
    this.awardsList.unshift(_loc6_);
    if (this.awardsList.length > CaddyModel.AWARDS_NUMBER) {
      this.awardsList.pop();
    }
  }

  get tempid(): any[] {
    return this._caddyTempId;
  }

  set tempid(param1: any[]) {
    this._caddyTempId = param1;
  }

  fillListFromAward(param1: any[]): InventoryItemInfo[] {
    var _loc2_: InventoryItemInfo[] = [];
    var _loc3_: DictionaryData = BossBoxManager.instance.boxTempIDList;
    var _loc4_: number = param1.length;
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc2_.push(this.createInfo(_loc3_.get(param1[_loc5_])));
      _loc5_++;
    }
    return _loc2_;
  }

  getCaddyTrophy(param1: number): InventoryItemInfo[] {
    param1 |= 0;
    if (param1 == EquipType.Gold_Caddy) {
      return this.fillListFromAward(CaddyAwardModel.getInstance().getGoldAwards());
    }
    if (param1 == EquipType.Silver_Caddy) {
      return this.fillListFromAward(CaddyAwardModel.getInstance().getSilverAwards());
    }
    return this.fillListFromAward(CaddyAwardModel.getInstance().getAwards());
  }

  getOfferPacketThrophy(param1: number): InventoryItemInfo[] {
    param1 |= 0;
    switch (param1) {
      case EquipType.OFFER_PACK_I:
        return this.exploitList[CaddyModel.PACK_I];
      case EquipType.OFFER_PACK_II:
        return this.exploitList[CaddyModel.PACK_II];
      case EquipType.OFFER_PACK_III:
        return this.exploitList[CaddyModel.PACK_III];
      case EquipType.OFFER_PACK_IV:
        return this.exploitList[CaddyModel.PACK_IV];
      case EquipType.OFFER_PACK_V:
        return this.exploitList[CaddyModel.PACK_V];
      default:
        return null;
    }
  }

  getTrophyData(): InventoryItemInfo[] {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return this._caddyBoxList;
      case CaddyModel.BEAD_TYPE:
        if (this.beadType == 0) {
          return this._attackList;
        }
        if (this.beadType == 1) {
          return this._defenseList;
        }
        return this._attributeList;
        break;
      case CaddyModel.OFFER_PACKET:
        return this.exploitList[this._offerType];
      default:
        return this._caddyBoxList;
    }
  }

  appendAwardsInfo(param1: string, param2: number, param3: boolean = false, param4: string = "", param5: number = 0, param6: number = 0): void {
    param2 |= 0; param5 |= 0; param6 |= 0;
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        if (param6 == 3) {
          this._addAwardsInfo(param1, param2, param3, param4, param5);
          this.dispatchEvent(new Event(CaddyModel.AWARDS_CHANGE));
        }
        break;
      case CaddyModel.BEAD_TYPE:
        if (param6 == 4) {
          this._addAwardsInfo(param1, param2, param3, param4, param5);
          this.dispatchEvent(new Event(CaddyModel.AWARDS_CHANGE));
        }
        break;
      case CaddyModel.OFFER_PACKET:
        if (param6 == 5) {
          this._addAwardsInfo(param1, param2, param3, param4, param5);
          this.dispatchEvent(new Event(CaddyModel.AWARDS_CHANGE));
        }
    }
  }

  addAwardsInfoByArr(param1: AwardsInfo[]): void {
    var _loc2_: number = param1.length > CaddyModel.AWARDS_NUMBER ? int(int(CaddyModel.AWARDS_NUMBER)) : int(int(param1.length));
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      this._addAwardsInfo(param1[_loc3_].name, param1[_loc3_].TemplateId, param1[_loc3_].isLong, param1[_loc3_].zone, param1[_loc3_].zoneID);
      _loc3_++;
    }
    this.dispatchEvent(new Event(CaddyModel.AWARDS_CHANGE));
  }

  clearAwardsList(): void {
    this.awardsList.splice(0, this.awardsList.length);
    this.awardsList = [];
  }

  get bagInfo(): BagInfo {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return PlayerManager.Instance.Self.CaddyBag;
      case CaddyModel.BEAD_TYPE:
        return PlayerManager.Instance.Self.CaddyBag;
      default:
        return PlayerManager.Instance.Self.CaddyBag;
    }
  }

  get rightView(): RightView {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return ComponentFactory.Instance.creatCustomObject("caddy.CaddyViewII");
      case CaddyModel.BEAD_TYPE:
      case CaddyModel.MYSTICAL_CARDBOX:
        return ComponentFactory.Instance.creatCustomObject("bead.BeadViewII");
      case CaddyModel.OFFER_PACKET:
        return ComponentFactory.Instance.creatCustomObject("offer.OfferPackViewII");
      case CaddyModel.MY_CARDBOX:
        return ComponentFactory.Instance.creatCustomObject("bead.BeadViewII");
      case CaddyModel.CARD_CARTON:
        return ComponentFactory.Instance.creatCustomObject("bead.BeadViewII");
      default:
        return ComponentFactory.Instance.creatCustomObject("offer.OfferPackViewII");
    }
  }

  get readView(): CaddyUpdate {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return ComponentFactory.Instance.creatCustomObject("caddy.BadLuckView");
      case CaddyModel.BEAD_TYPE:
        return ComponentFactory.Instance.creatCustomObject("caddy.ReadAwardsView");
      case CaddyModel.OFFER_PACKET:
        return ComponentFactory.Instance.creatCustomObject("caddy.ReadAwardsView");
      default:
        return ComponentFactory.Instance.creatCustomObject("caddy.ReadAwardsView");
    }
  }

  get moveSprite(): Sprite {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return ComponentFactory.Instance.creatCustomObject("caddy.moveSprite");
      case CaddyModel.BEAD_TYPE:
        return ComponentFactory.Instance.creatCustomObject("bead.moveSprite");
      case CaddyModel.OFFER_PACKET:
        return ComponentFactory.Instance.creatCustomObject("bead.moveSprite");
      default:
        return ComponentFactory.Instance.creatCustomObject("caddy.moveSprite");
    }
  }

  get beadType(): number {
    return this._beadType;
  }

  set beadType(param1: number) {
    param1 |= 0;
    switch (param1) {
      case EquipType.BEAD_ATTACK:
        this._beadType = CaddyModel.Bead_Attack;
        break;
      case EquipType.BEAD_DEFENSE:
        this._beadType = CaddyModel.Bead_Defense;
        break;
      case EquipType.BEAD_ATTRIBUTE:
        this._beadType = CaddyModel.Bead_Attribute;
        break;
      default:
        this._beadType = param1;
    }
    this.dispatchEvent(new Event(CaddyModel.BEADTYPE_CHANGE));
  }

  set offerType(param1: number) {
    param1 |= 0;
    switch (param1) {
      case EquipType.OFFER_PACK_I:
        this._offerType = CaddyModel.PACK_I;
        break;
      case EquipType.OFFER_PACK_II:
        this._offerType = CaddyModel.PACK_II;
        break;
      case EquipType.OFFER_PACK_III:
        this._offerType = CaddyModel.PACK_III;
        break;
      case EquipType.OFFER_PACK_IV:
        this._offerType = CaddyModel.PACK_IV;
        break;
      case EquipType.OFFER_PACK_V:
        this._offerType = CaddyModel.PACK_V;
        break;
      default:
        this._offerType = 0;
    }
  }

  get offerType(): number {
    return this._offerType;
  }

  get CaddyFrameTitle(): string {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return LanguageMgr.GetTranslation("tank.view.caddy.title");
      case CaddyModel.BEAD_TYPE:
        return LanguageMgr.GetTranslation("tank.view.bead.title");
      case CaddyModel.OFFER_PACKET:
        return LanguageMgr.GetTranslation("tank.game.GameView.GiftBattle");
      case CaddyModel.MYSTICAL_CARDBOX:
        return LanguageMgr.GetTranslation("tank.game.GameView.cardBoxBattle");
      case CaddyModel.CARD_TYPE:
        return LanguageMgr.GetTranslation("tank.view.card.title");
      case CaddyModel.MY_CARDBOX:
        return LanguageMgr.GetTranslation("tank.game.GameView.cardBoxBattle1");
      case CaddyModel.CARD_CARTON:
        return LanguageMgr.GetTranslation("tank.game.GameView.cardBoxBattle2");
      default:
        return null;
    }
  }

  get dontClose(): string {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return LanguageMgr.GetTranslation("tank.view.caddy.dontClose");
      case CaddyModel.BEAD_TYPE:
        return LanguageMgr.GetTranslation("tank.view.bead.dontClose");
      case CaddyModel.OFFER_PACKET:
        return LanguageMgr.GetTranslation("tank.view.offer.dontClose");
      case CaddyModel.MYSTICAL_CARDBOX:
        return LanguageMgr.GetTranslation("tank.view.caddy.cardBoxDontClose");
      case CaddyModel.CARD_TYPE:
        return LanguageMgr.GetTranslation("tank.view.card.dontClose");
      case CaddyModel.MY_CARDBOX:
        return LanguageMgr.GetTranslation("tank.view.caddy.cardBoxDontClose");
      case CaddyModel.CARD_CARTON:
        return LanguageMgr.GetTranslation("tank.view.caddy.cardCartonDontClose");
      default:
        return null;
    }
  }

  get AwardsBuff(): string {
    switch (this._type) {
      case CaddyModel.CADDY_TYPE:
        return LanguageMgr.GetTranslation("tank.view.caddy.openCaddy");
      case CaddyModel.BEAD_TYPE:
      case CaddyModel.OFFER_PACKET:
        return LanguageMgr.GetTranslation("tank.view.offer.opendGetAwards");
      case CaddyModel.MYSTICAL_CARDBOX:
        return LanguageMgr.GetTranslation("tank.view.caddy.openCardBox");
      case CaddyModel.MY_CARDBOX:
        return LanguageMgr.GetTranslation("tank.view.caddy.openCardBox");
      case CaddyModel.CARD_CARTON:
        return LanguageMgr.GetTranslation("tank.view.caddy.openCardCarton");
      default:
        LanguageMgr.GetTranslation("tank.view.caddy.openCardBox");
        return null;
    }
  }

  get type(): number {
    return this._type;
  }

}
$class(CaddyModel, "ddt.view.caddyII.CaddyModel", {
  fields(this: CaddyModel) {
    this._type ??= 0;
    this._bagInfo ??= null;
    this._beadType ??= 0;
    this._offerType ??= 0;
    this._boxName ??= null;
    this._caddyTempId ??= null;
    this._caddyBoxList ??= null;
    this._attackList ??= null;
    this._defenseList ??= null;
    this._attributeList ??= null;
    this.awardsList ??= null;
    this.exploitList ??= null;
    this._boxName = [LanguageMgr.GetTranslation("tank.view.caddy.boxNameCaddy"), LanguageMgr.GetTranslation("tank.view.caddy.boxNameBead"), LanguageMgr.GetTranslation("tank.view.caddy.boxNameGift")];
  },
  describe: "v:_caddyBoxList:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>;v:_attackList:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>;v:_defenseList:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>;v:_attributeList:__AS3__.vec::Vector.<ddt.data.goods::InventoryItemInfo>;v:awardsList:__AS3__.vec::Vector.<ddt.view.caddyII.reader::AwardsInfo>;v:exploitList:Array;a:tempid:Array:readwrite;a:bagInfo:ddt.data::BagInfo:readonly;a:rightView:ddt.view.caddyII::RightView:readonly;a:readView:ddt.view.caddyII.reader::CaddyUpdate:readonly;a:moveSprite:flash.display::Sprite:readonly;a:beadType:int:readwrite;a:offerType:int:readwrite;a:CaddyFrameTitle:String:readonly;a:dontClose:String:readonly;a:AwardsBuff:String:readonly;a:type:int:readonly",
});
