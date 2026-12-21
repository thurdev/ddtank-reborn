// Gerado de `ddt/data/player/PlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, int } from "@ddt/flash/as3";
import { BasePlayer } from "./BasePlayer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PlayerPropertyType } from "./PlayerPropertyType";
import { PlayerManager } from "../../manager/PlayerManager";
import { NewHandGuideManager } from "../../../trainer/controller/NewHandGuideManager";
import { WebSpeedEvent } from "../../events/WebSpeedEvent";
import { Event } from "@ddt/flash/events/Event";
import { StoreEquipExperience } from "../../../store/data/StoreEquipExperience";
import type { MyGiftCellInfo } from "../../../giftSystem/data/MyGiftCellInfo";
import type { GemstonInitInfo } from "../../../gemstone/info/GemstonInitInfo";
import type { PetInfo } from "../../../pet/date/PetInfo";
import type { EquipGhostData } from "../../../store/equipGhost/data/EquipGhostData";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_BagInfo from "../BagInfo";
let BagInfo!: typeof $lazy_BagInfo.BagInfo; type BagInfo = $lazy_BagInfo.BagInfo;
$late(() => { BagInfo = $cls("ddt.data.BagInfo"); });
import type * as $lazy_EquipType from "../EquipType";
let EquipType!: typeof $lazy_EquipType.EquipType; type EquipType = $lazy_EquipType.EquipType;
$late(() => { EquipType = $cls("ddt.data.EquipType"); });
import type * as $lazy_ItemManager from "../../manager/ItemManager";
let ItemManager!: typeof $lazy_ItemManager.ItemManager; type ItemManager = $lazy_ItemManager.ItemManager;
$late(() => { ItemManager = $cls("ddt.manager.ItemManager"); });
import type * as $lazy_InventoryItemInfo from "../goods/InventoryItemInfo";
let InventoryItemInfo!: typeof $lazy_InventoryItemInfo.InventoryItemInfo; type InventoryItemInfo = $lazy_InventoryItemInfo.InventoryItemInfo;
$late(() => { InventoryItemInfo = $cls("ddt.data.goods.InventoryItemInfo"); });
import type * as $lazy_BuffInfo from "../BuffInfo";
let BuffInfo!: typeof $lazy_BuffInfo.BuffInfo; type BuffInfo = $lazy_BuffInfo.BuffInfo;
$late(() => { BuffInfo = $cls("ddt.data.BuffInfo"); });
import type * as $lazy_TimeManager from "../../manager/TimeManager";
let TimeManager!: typeof $lazy_TimeManager.TimeManager; type TimeManager = $lazy_TimeManager.TimeManager;
$late(() => { TimeManager = $cls("ddt.manager.TimeManager"); });
import type * as $lazy_AcademyManager from "../../manager/AcademyManager";
let AcademyManager!: typeof $lazy_AcademyManager.AcademyManager; type AcademyManager = $lazy_AcademyManager.AcademyManager;
$late(() => { AcademyManager = $cls("ddt.manager.AcademyManager"); });

export class PlayerInfo extends BasePlayer {
  declare _hardCurrency: number;
  declare _lastLuckNum: number;
  declare _luckyNum: number;
  declare _lastLuckyNumDate: Date;
  declare _attachtype: number;
  declare _attachvalue: number;
  declare _hide: number;
  declare _hidehat: boolean;
  declare _hideGlass: boolean;
  declare _suitesHide: boolean;
  declare _showSuits: boolean;
  declare _wingHide: boolean;
  declare _IsShowTitle: boolean;
  declare _nimbus: number;
  declare _modifyStyle: string;
  declare _style: string;
  declare _tutorialProgress: number;
  declare _colors: string;
  declare _intuitionalColor: string;
  declare _skin: string;
  declare _paopaoType: number;
  declare SuperAttack: number;
  declare Delay: number;
  declare _attack: number;
  declare _answerSite: number;
  declare _defence: number;
  declare _luck: number;
  declare _hp: number;
  declare increaHP: number;
  declare _agility: number;
  declare _dungeonFlag: any;
  declare _bag: BagInfo;
  declare _deputyWeaponID: number;
  declare _webSpeed: number;
  declare _weaponID: number;
  declare _buffInfo: DictionaryData;
  declare _pvePermission: string;
  declare _isDupSimpleTip: boolean;
  declare _fightLibMission: string;
  declare _lastSpaDate: any;
  declare _masterOrApprentices: DictionaryData;
  declare _masterID: number;
  declare _graduatesCount: number;
  declare _honourOfMaster: string;
  declare _freezesDate: Date;
  declare _myGiftData: MyGiftCellInfo[];
  declare _charmLevel: number;
  declare _charmGP: number;
  declare _cardEquipDic: DictionaryData;
  declare _cardBagDic: DictionaryData;
  declare OptionOnOff: number;
  declare _shopFinallyGottenTime: Date;
  declare _lastDate: Date;
  declare _isSameCity: boolean;
  declare _IsShowConsortia: boolean;
  declare _badLuckNumber: number;
  declare _isSelf: boolean;
  declare _pets: DictionaryData;
  declare _accumulativeLoginDays: number;
  declare _accumulativeAwardDays: number;
  declare _evolutionGrade: number;
  declare DungeonExpTotalNum: number;
  declare DungeonExpReceiveNum: number;
  declare _evolutionExp: number;
  declare _gemstoneList: GemstonInitInfo[];
  declare _totemId: number;
  declare _necklaceExp: number;
  declare _necklaceLevel: number;
  declare _necklaceExpAdd: number;
  declare _ghostDic: Dictionary;
  declare _fineSuitExp: number;
  declare _damageScores: number;

  static readonly SEX: string = "Sex";
  static readonly STYLE: string = "Style";
  static readonly HIDE: string = "Hide";
  static readonly SKIN: string = "Skin";
  static readonly COLORS: string = "Colors";
  static readonly NIMBUS: string = "Nimbus";
  static readonly GOLD: string = "Gold";
  static readonly MONEY: string = "Money";
  static readonly GIFT: string = "Gift";
  static readonly PETSCORE: string = "PetScore";
  static readonly MEDAL: string = "medal";
  static readonly ARM: string = "WeaponID";
  static readonly UPDATE_SHOP_FINALLY_TIME: string = "shopFinallyGottenTime";
  static readonly CHARM_LEVEL_NEED_EXP: any[] = [0, 10, 50, 120, 210, 320, 450, 600, 770, 960, 1170, 1410, 1680, 1980, 2310, 2670, 3060, 3480, 3930, 4410, 4920, 5470, 6060, 6690, 7360, 8070, 8820, 9610, 10440, 11310, 12220, 13190, 14220, 15310, 16460, 17670, 18940, 20270, 21660, 23110, 25110, 27660, 30760, 34410, 38610, 43360, 48660, 54510, 60910, 67860, 75360, 83460, 92160, 101460, 111360, 121860, 132960, 144660, 156960, 169860, 183360, 197460, 212160, 227460, 243360, 259860, 276960, 294660, 312960, 331860, 351360, 371460, 392160, 413460, 435360, 457860, 480960, 504660, 528960, 553860, 579360, 605460, 632160, 659460, 687360, 715860, 744960, 774660, 804960, 835860, 867360, 899460, 932160, 965460, 999360, 1033860, 1068960, 1104660, 1140960, 1177860];
  static readonly CHARM_LEVEL_ALL_EXP: any[] = [0, 10, 60, 180, 390, 710, 1160, 1760, 2530, 3490, 4660, 6070, 7750, 9730, 12040, 14710, 17770, 21250, 25180, 29590, 34510, 39980, 46040, 52730, 60090, 68160, 76980, 86590, 97030, 108340, 120560, 133750, 147970, 163280, 179740, 197410, 216350, 236620, 258280, 281390, 306500, 334160, 364920, 399330, 437940, 481300, 529960, 584470, 645380, 713240, 788600, 872060, 964220, 1065680, 1177040, 1298900, 1431860, 1576520, 1733480, 1903340, 2086700, 2284160, 2496320, 2723780, 2967140, 3227000, 3503960, 3798620, 4111580, 4443440, 4794800, 5166260, 5558420, 5971880, 6407240, 6865100, 7346060, 7850720, 8379680, 8933540, 9512900, 10118360, 10750520, 11409980, 12097340, 12813200, 13558160, 14332820, 15137780, 15973640, 16841000, 17740460, 18672620, 19638080, 20637440, 21671300, 22740260, 23844920, 24985880, 26163740];
  static readonly MAX_CHARM_LEVEL: number = 100;

  constructor() {
    super();
  }

  set IsShowNewTitle(param1: boolean) {
    this._IsShowTitle = param1;
  }

  get IsShowNewTitle(): boolean {
    return this._IsShowTitle;
  }

  get hardCurrency(): number {
    return this._hardCurrency;
  }

  set hardCurrency(param1: number) {
    param1 |= 0;
    if (this._hardCurrency == param1) {
      return;
    }
    this._hardCurrency = param1;
    this.onPropertiesChanged("hardCurrency");
  }

  updateProperties(): void {
    if (this._changedPropeties.get(PlayerInfo.ARM) || this._changedPropeties.get(PlayerInfo.SEX) || this._changedPropeties.get(PlayerInfo.STYLE) || this._changedPropeties.get(PlayerInfo.HIDE) || this._changedPropeties.get(PlayerInfo.SKIN) || this._changedPropeties.get(PlayerInfo.COLORS) || this._changedPropeties.get(PlayerInfo.NIMBUS)) {
      this.parseHide();
      this.parseStyle();
      this.parseColos();
      this._showSuits = this._modifyStyle.split(",")[7].split("|")[0] != "13101" && this._modifyStyle.split(",")[7].split("|")[0] != "13201";
      this._changedPropeties.set(PlayerInfo.STYLE, true);
    }
    super.updateProperties();
  }

  parseHide(): void {
    this._hidehat = String(this._hide).charAt(8) == "2";
    this._hideGlass = String(this._hide).charAt(7) == "2";
    this._suitesHide = String(this._hide).charAt(6) == "2";
    this._wingHide = String(this._hide).charAt(5) == "2";
  }

  parseStyle(): void {
    var _loc3_: string = null;
    if (this._style == "") {
      this._style = ",,,,,,,,,";
    }
    var _loc1_: any[] = this._style.split(",");
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_.length) {
      _loc3_ = this.getTID(_loc1_[_loc2_]);
      if ((_loc3_ == "" || _loc3_ == "0" || _loc3_ == "-1") && _loc2_ + 1 != EquipType.ARM && _loc2_ < 7) {
        _loc1_[_loc2_] = this.replaceTID(_loc1_[_loc2_], String(_loc2_ + 1) + (!!this.Sex ? "1" : "2") + "01");
      }
      else if ((_loc3_ == "" || _loc3_ == "0" || _loc3_ == "-1") && _loc2_ + 1 == EquipType.ARM) {
        _loc1_[_loc2_] = this.replaceTID(_loc1_[_loc2_], "700" + (!!this.Sex ? "1" : "2"), false);
      }
      if ((_loc3_ == "" || _loc3_ == "0" || _loc3_ == "-1") && _loc2_ == 7) {
        _loc1_[_loc2_] = this.replaceTID(_loc1_[_loc2_], "13" + (!!this.Sex ? "1" : "2") + "01");
      }
      if ((_loc3_ == "" || _loc3_ == "0" || _loc3_ == "-1") && _loc2_ == 8) {
        _loc1_[_loc2_] = this.replaceTID(_loc1_[_loc2_], "15001");
      }
      if ((_loc3_ == "" || _loc3_ == "0" || _loc3_ == "-1") && _loc2_ == 9) {
        _loc1_[_loc2_] = this.replaceTID(_loc1_[_loc2_], "16000");
      }
      _loc2_++;
    }
    if (this._hidehat || this._hideGlass || this._suitesHide) {
      if (this._hidehat) {
        _loc1_[0] = this.replaceTID(_loc1_[0], "1" + (!!this.Sex ? "1" : "2") + "01");
      }
      if (this._hideGlass) {
        _loc1_[1] = this.replaceTID(_loc1_[1], "2" + (!!this.Sex ? "1" : "2") + "01");
      }
      if (this._suitesHide) {
        _loc1_[7] = this.replaceTID(_loc1_[7], "13" + (!!this.Sex ? "1" : "2") + "01");
      }
    }
    this._modifyStyle = _loc1_.join(",");
  }

  get lastLuckNum(): number {
    return this._lastLuckNum;
  }

  set lastLuckNum(param1: number) {
    param1 |= 0;
    if (this._lastLuckNum == param1) {
      return;
    }
    this._lastLuckNum = param1;
    this.onPropertiesChanged(PlayerPropertyType.LastLuckyNum);
  }

  get luckyNum(): number {
    return this._luckyNum;
  }

  set luckyNum(param1: number) {
    param1 |= 0;
    if (this._luckyNum == param1) {
      return;
    }
    this._luckyNum = param1;
  }

  get lastLuckyNumDate(): Date {
    return this._lastLuckyNumDate;
  }

  set lastLuckyNumDate(param1: Date) {
    if (this._lastLuckyNumDate == param1) {
      return;
    }
    this._lastLuckyNumDate = param1;
  }

  get attachtype(): number {
    return this._attachtype;
  }

  get attachvalue(): number {
    return this._attachvalue;
  }

  parseColos(): void {
    var _loc1_: any[] = this._colors.split(",");
    var _loc2_: any[] = _loc1_[EquipType.CategeryIdToPlace(EquipType.FACE)[0]].split("|");
    _loc1_[EquipType.CategeryIdToPlace(EquipType.FACE)[0]] = _loc2_[0] + "|" + this._skin + "|" + (_loc2_[2] == undefined ? "" : _loc2_[2]);
    _loc2_ = _loc1_[EquipType.CategeryIdToPlace(EquipType.CLOTH)[0]].split("|");
    _loc1_[EquipType.CategeryIdToPlace(EquipType.CLOTH)[0]] = _loc2_[0] + "|" + this._skin + "|" + (_loc2_[2] == undefined ? "" : _loc2_[2]);
    this._colors = _loc1_.join(",");
  }

  get Hide(): number {
    return this._hide;
  }

  set Hide(param1: number) {
    param1 |= 0;
    if (this._hide == param1) {
      return;
    }
    this._hide = param1;
    this.onPropertiesChanged("Hide");
  }

  getHatHide(): boolean {
    return this._hidehat;
  }

  setHatHide(param1: boolean): void {
    this.Hide = int(String(this._hide).slice(0, 8) + (!!param1 ? "2" : "1") + String(this._hide).slice(9));
  }

  getGlassHide(): boolean {
    return this._hideGlass;
  }

  setGlassHide(param1: boolean): void {
    this.Hide = int(String(this._hide).slice(0, 7) + (!!param1 ? "2" : "1") + String(this._hide).slice(8, 9));
  }

  getSuitesHide(): boolean {
    return this._suitesHide;
  }

  setSuiteHide(param1: boolean): void {
    this.Hide = int(String(this._hide).slice(0, 6) + (!!param1 ? "2" : "1") + String(this._hide).slice(7, 9));
  }

  getShowSuits(): boolean {
    return this._showSuits;
  }

  get wingHide(): boolean {
    return this._wingHide;
  }

  set wingHide(param1: boolean) {
    this.Hide = int(String(this._hide).slice(0, 5) + (!!param1 ? "2" : "1") + String(this._hide).slice(6, 9));
  }

  set Nimbus(param1: number) {
    param1 |= 0;
    if (this._nimbus == param1) {
      return;
    }
    this._nimbus = param1;
    this.onPropertiesChanged("Nimbus");
  }

  get Nimbus(): number {
    return this._nimbus;
  }

  getHaveLight(): boolean {
    if (this.Nimbus < 100) {
      return false;
    }
    if (this.Nimbus > 999) {
      return String(this.Nimbus).charAt(0) != "0" || String(this.Nimbus).charAt(1) != "0";
    }
    return String(this.Nimbus).charAt(0) != "0";
  }

  getHaveCircle(): boolean {
    if (this.Nimbus == 0) {
      return false;
    }
    if (this.Nimbus > 999) {
      return String(this.Nimbus).charAt(2) != "0" || String(this.Nimbus).charAt(3) != "0";
    }
    if (this.Nimbus > 99) {
      return String(this.Nimbus).charAt(1) != "0" || String(this.Nimbus).charAt(2) != "0";
    }
    return String(this.Nimbus).charAt(0) != "0";
  }

  get Style(): string {
    if (this._style == null) {
      return null;
    }
    return this._modifyStyle;
  }

  set Style(param1: string) {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (this._style == param1) {
      return;
    }
    if (param1 == null) {
      return;
    }
    var _loc2_: any[] = param1.split(",");
    if (_loc2_.length < 10) {
      _loc4_ = 10 - _loc2_.length;
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        _loc2_.push("|");
        _loc5_++;
      }
      param1 = _loc2_.join(",");
    }
    var _loc3_: number = 0;
    while (_loc3_ < 10) {
      _loc3_++;
    }
    this._style = param1;
    this.onPropertiesChanged("Style");
  }

  getHairType(): number {
    return int(ItemManager.Instance.getTemplateById(int(this._modifyStyle.split(",")[EquipType.CategeryIdToPlace(EquipType.HEAD)[0]].split("|")[0])).Property1);
  }

  getSuitsType(): number {
    var _loc1_: number = int(ItemManager.Instance.getTemplateById(int(this._modifyStyle.split(",")[7].split("|")[0])).Property1);
    if (_loc1_) {
      return _loc1_;
    }
    return 2;
  }

  getPrivateStyle(): string {
    return this._style;
  }

  get TutorialProgress(): number {
    return this._tutorialProgress;
  }

  set TutorialProgress(param1: number) {
    param1 |= 0;
    if (this._tutorialProgress == param1) {
      return;
    }
    this._tutorialProgress = param1;
    this.onPropertiesChanged("TutorialProgress");
  }

  setPartStyle(param1: number, param2: number, param3: number = -1, param4: string = "", param5: boolean = true): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    if (this.Style == null) {
      return;
    }
    var _loc6_: any[] = this._style.split(",");
    if (param1 == EquipType.ARM) {
      _loc6_[EquipType.CategeryIdToPlace(param1)[0]] = this.replaceTID(_loc6_[EquipType.CategeryIdToPlace(param1)[0]], param3 == -1 || param3 == 0 ? "700" + String(!!PlayerManager.Instance.Self.Sex ? "1" : "2") : String(param3), false);
    }
    else if (param1 == EquipType.SUITS) {
      _loc6_[7] = this.replaceTID(_loc6_[7], param3 == -1 || param3 == 0 ? String(param1) + "101" : String(param3));
    }
    else if (param1 == EquipType.WING) {
      _loc6_[8] = this.replaceTID(_loc6_[8], param3 == -1 || param3 == 0 ? "15001" : String(param3));
    }
    else {
      _loc6_[EquipType.CategeryIdToPlace(param1)[0]] = this.replaceTID(_loc6_[EquipType.CategeryIdToPlace(param1)[0]], param3 == -1 || param3 == 0 ? String(param1) + String(param2) + "01" : String(param3));
    }
    this._style = _loc6_.join(",");
    this.onPropertiesChanged("Style");
    this.setPartColor(param1, param4);
  }

  jionPic(param1: string, param2: string): string {
    return param1 + "|" + param2;
  }

  getTID(param1: string): string {
    return param1.split("|")[0];
  }

  replaceTID(param1: string, param2: string, param3: boolean = true): string {
    return param2 + "|" + (!!param3 ? ItemManager.Instance.getTemplateById(int(param2)).Pic : param1.split("|")[1]);
  }

  getPartStyle(param1: number): number {
    param1 |= 0;
    return int(this.Style.split(",")[param1 - 1].split("|")[0]);
  }

  get Colors(): string {
    return this._colors;
  }

  set Colors(param1: string) {
    if (this._intuitionalColor == param1) {
      return;
    }
    this._intuitionalColor = param1;
    if (this.colorEqual(this._colors, param1)) {
      return;
    }
    this._colors = param1;
    this.onPropertiesChanged("Colors");
  }

  colorEqual(param1: string, param2: string): boolean {
    if (param1 == param2) {
      return true;
    }
    var _loc3_: any[] = param1.split(",");
    var _loc4_: any[] = param2.split(",");
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_.length) {
      if (_loc5_ == 4) {
        if (_loc3_[_loc5_].split("|").length > 2) {
          _loc3_[_loc5_] = _loc3_[_loc5_].split("|")[0] + "||" + _loc3_[_loc5_].split("|")[2];
        }
      }
      if (_loc3_[_loc5_] != _loc4_[_loc5_]) {
        if (!((_loc3_[_loc5_] == "|" || _loc3_[_loc5_] == "||" || _loc3_[_loc5_] == "") && (_loc4_[_loc5_] == "|" || _loc4_[_loc5_] == "||" || _loc4_[_loc5_] == ""))) {
          return false;
        }
      }
      _loc5_++;
    }
    return true;
  }

  setPartColor(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: any[] = this._colors.split(",");
    if (param1 != EquipType.SUITS) {
      _loc3_[EquipType.CategeryIdToPlace(param1)[0]] = param2;
    }
    this.Colors = _loc3_.join(",");
    this.onPropertiesChanged(PlayerInfo.COLORS);
  }

  getPartColor(param1: number): string {
    param1 |= 0;
    var _loc2_: any[] = this.Colors.split(",");
    return _loc2_[param1 - 1];
  }

  setSkinColor(param1: string): void {
    this.Skin = param1;
  }

  set Skin(param1: string) {
    if (this._skin == param1) {
      return;
    }
    this._skin = param1;
    this.onPropertiesChanged("Colors");
  }

  get Skin(): string {
    return this.getSkinColor();
  }

  getSkinColor(): string {
    var _loc1_: any[] = this.Colors.split(",");
    if (_loc1_[EquipType.CategeryIdToPlace(EquipType.FACE)[0]] == undefined) {
      return "";
    }
    var _loc2_: string = _loc1_[EquipType.CategeryIdToPlace(EquipType.FACE)[0]].split("|")[1];
    return _loc2_ == null ? "" : _loc2_;
  }

  clearColors(): void {
    this.Colors = ",,,,,,,,";
  }

  updateStyle(param1: boolean, param2: number, param3: string, param4: string, param5: string): void {
    param2 |= 0;
    this.beginChanges();
    this.Sex = param1;
    this.Hide = param2;
    this.Style = param3;
    this.Colors = param4;
    this.Skin = param5;
    this.commitChanges();
  }

  get paopaoType(): number {
    var _loc1_: string = this._style.split(",")[9].split("|")[0];
    _loc1_.slice(4);
    if (_loc1_ == null || _loc1_ == "" || _loc1_ == "0" || _loc1_ == "-1") {
      return 0;
    }
    return int(_loc1_.slice(3));
  }

  get Attack(): number {
    return this._attack;
  }

  set Attack(param1: number) {
    param1 |= 0;
    if (this._attack == param1) {
      return;
    }
    this._attack = param1;
    this.onPropertiesChanged("Attack");
  }

  set userGuildProgress(param1: number) {
    param1 |= 0;
    this._answerSite = param1;
    this.TutorialProgress = param1;
    NewHandGuideManager.Instance.progress = param1;
  }

  get userGuildProgress(): number {
    return this._answerSite;
  }

  get Defence(): number {
    return this._defence;
  }

  set Defence(param1: number) {
    param1 |= 0;
    if (this._defence == param1) {
      return;
    }
    this._defence = param1;
    this.onPropertiesChanged("Defence");
  }

  get Luck(): number {
    return this._luck;
  }

  set Luck(param1: number) {
    param1 |= 0;
    if (this._luck == param1) {
      return;
    }
    this._luck = param1;
    this.onPropertiesChanged("Luck");
  }

  get hp(): number {
    return this._hp;
  }

  set hp(param1: number) {
    param1 |= 0;
    if (this._hp != param1) {
      this.increaHP = param1 - this._hp;
    }
    this._hp = param1;
  }

  get Agility(): number {
    return this._agility;
  }

  set Agility(param1: number) {
    param1 |= 0;
    if (this._agility == param1) {
      return;
    }
    this._agility = param1;
    this.onPropertiesChanged("Agility");
  }

  setAttackDefenseValues(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    this.Attack = param1;
    this.Defence = param2;
    this.Agility = param3;
    this.Luck = param4;
    this.onPropertiesChanged("setAttackDefenseValues");
  }

  get dungeonFlag(): any {
    if (this._dungeonFlag == null) {
      this._dungeonFlag = new Object();
    }
    return this._dungeonFlag;
  }

  set dungeonFlag(param1: any) {
    if (this._dungeonFlag == param1) {
      return;
    }
    this._dungeonFlag = param1;
  }

  get Bag(): BagInfo {
    if (this._bag == null) {
      this._bag = new BagInfo(BagInfo.EQUIPBAG, 46);
    }
    return this._bag;
  }

  get DeputyWeapon(): InventoryItemInfo {
    var _loc1_: any[] = this.Bag.findBodyThingByCategory(EquipType.OFFHAND).concat(this.Bag.findBodyThingByCategory(EquipType.TEMP_OFFHAND));
    if (_loc1_.length > 0) {
      return $as(_loc1_[0], InventoryItemInfo);
    }
    return null;
  }

  set DeputyWeaponID(param1: number) {
    param1 |= 0;
    if (this._deputyWeaponID == param1) {
      return;
    }
    this._deputyWeaponID = param1;
    this.onPropertiesChanged("DeputyWeaponID");
  }

  get DeputyWeaponID(): number {
    return this._deputyWeaponID;
  }

  get webSpeed(): number {
    return this._webSpeed;
  }

  set webSpeed(param1: number) {
    param1 |= 0;
    this._webSpeed = param1;
    this.dispatchEvent(new WebSpeedEvent(WebSpeedEvent.STATE_CHANE));
  }

  get WeaponID(): number {
    return this._weaponID;
  }

  set WeaponID(param1: number) {
    param1 |= 0;
    if (this._weaponID == param1) {
      return;
    }
    this._weaponID = param1;
    this.onPropertiesChanged("WeaponID");
  }

  set paopaoType(param1: number) {
    param1 |= 0;
    this._paopaoType = param1;
    this.onPropertiesChanged("paopaoType");
  }

  get buffInfo(): DictionaryData {
    return this._buffInfo;
  }

  set buffInfo(param1: DictionaryData) {
    this._buffInfo = param1;
    this.onPropertiesChanged("buffInfo");
  }

  addBuff(param1: BuffInfo): void {
    this._buffInfo.add(param1.Type, param1);
  }

  clearBuff(): void {
    this._buffInfo.clear();
  }

  hasBuff(param1: number): boolean {
    param1 |= 0;
    if (param1 == BuffInfo.FREE) {
      return true;
    }
    var _loc2_: BuffInfo = this.getBuff(param1);
    return _loc2_ != null && _loc2_.IsExist;
  }

  getBuff(param1: number): BuffInfo {
    param1 |= 0;
    return this._buffInfo.get(param1);
  }

  get PvePermission(): string {
    return this._pvePermission;
  }

  set PvePermission(param1: string) {
    if (this._pvePermission == param1) {
      return;
    }
    if (param1 == "") {
      this._pvePermission = "11111111111111111111111111111111111111111111111111";
    }
    else {
      if (this._pvePermission != null) {
        if (this._pvePermission.substr(0, 1) == "1" && param1.substr(0, 1) == "3") {
          this._isDupSimpleTip = true;
        }
      }
      this._pvePermission = param1;
    }
    this.onPropertiesChanged("PvePermission");
  }

  get fightLibMission(): string {
    return this._fightLibMission == null || this._fightLibMission == "" ? "0000000000" : this._fightLibMission;
  }

  set fightLibMission(param1: string) {
    this._fightLibMission = param1;
    this.onPropertiesChanged("fightLibMission");
  }

  get LastSpaDate(): any {
    return this._lastSpaDate;
  }

  set LastSpaDate(param1: any) {
    this._lastSpaDate = param1;
  }

  setMasterOrApprentices(param1: string): void {
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    var _loc4_: any[] = null;
    if (!this._masterOrApprentices) {
      this._masterOrApprentices = new DictionaryData();
    }
    this._masterOrApprentices.clear();
    if (param1 != "") {
      _loc2_ = param1.split(",");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length) {
        _loc4_ = _loc2_[_loc3_].split("|");
        this._masterOrApprentices.add(int(_loc4_[0]), _loc4_[1]);
        _loc3_++;
      }
    }
    this.onPropertiesChanged("masterOrApprentices");
  }

  getMasterOrApprentices(): DictionaryData {
    if (!this._masterOrApprentices) {
      this._masterOrApprentices = new DictionaryData();
    }
    return this._masterOrApprentices;
  }

  set masterID(param1: number) {
    param1 |= 0;
    this._masterID = param1;
  }

  get masterID(): number {
    return this._masterID;
  }

  isMyMaster(param1: number): boolean {
    param1 |= 0;
    return param1 == this._masterID;
  }

  isMyApprent(param1: number): boolean {
    param1 |= 0;
    return this._masterOrApprentices.get(param1);
  }

  set graduatesCount(param1: number) {
    param1 |= 0;
    this._graduatesCount = param1;
  }

  get graduatesCount(): number {
    return this._graduatesCount;
  }

  set honourOfMaster(param1: string) {
    this._honourOfMaster = param1;
  }

  get honourOfMaster(): string {
    return this._honourOfMaster;
  }

  set freezesDate(param1: Date) {
    this._freezesDate = param1;
  }

  get freezesDate(): Date {
    return this._freezesDate;
  }

  set myGiftData(param1: MyGiftCellInfo[]) {
    this._myGiftData = param1;
    this.onPropertiesChanged("myGiftData");
  }

  get myGiftData(): MyGiftCellInfo[] {
    if (this._myGiftData == null) {
      this._myGiftData = [];
    }
    return this._myGiftData;
  }

  get giftSum(): number {
    var _loc2_: MyGiftCellInfo = null;
    var _loc1_: number = 0;
    for (_loc2_ of $each(this.myGiftData)) {
      _loc1_ += _loc2_.amount;
    }
    return _loc1_;
  }

  set charmLevel(param1: number) {
    param1 |= 0;
    this._charmLevel = param1;
    this.onPropertiesChanged("GiftLevel");
  }

  get charmLevel(): number {
    if (this.charmGP <= 0) {
      return 1;
    }
    return this._charmLevel;
  }

  set charmGP(param1: number) {
    param1 |= 0;
    this._charmGP = param1;
    this.charmLevel = this.getCharLevel(param1);
    this.onPropertiesChanged("GiftGp");
  }

  getCharLevel(param1: number): number {
    param1 |= 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (_loc3_ < PlayerInfo.CHARM_LEVEL_ALL_EXP.length) {
      if (param1 >= PlayerInfo.CHARM_LEVEL_ALL_EXP[PlayerInfo.MAX_CHARM_LEVEL - 1]) {
        _loc2_ = PlayerInfo.MAX_CHARM_LEVEL;
        break;
      }
      if (param1 < PlayerInfo.CHARM_LEVEL_ALL_EXP[_loc3_]) {
        _loc2_ = _loc3_;
        break;
      }
      if (param1 <= 0) {
        _loc2_ = 1;
        break;
      }
      _loc3_++;
    }
    return _loc2_;
  }

  get charmGP(): number {
    return this._charmGP;
  }

  get cardEquipDic(): DictionaryData {
    if (this._cardEquipDic == null) {
      this._cardEquipDic = new DictionaryData();
    }
    return this._cardEquipDic;
  }

  set cardEquipDic(param1: DictionaryData) {
    if (this._cardEquipDic == param1) {
      return;
    }
    this._cardEquipDic = param1;
    this.onPropertiesChanged("cardEquipDic");
  }

  get cardBagDic(): DictionaryData {
    if (this._cardBagDic == null) {
      this._cardBagDic = new DictionaryData();
    }
    return this._cardBagDic;
  }

  set cardBagDic(param1: DictionaryData) {
    if (this._cardBagDic == param1) {
      return;
    }
    this._cardBagDic = param1;
    this.onPropertiesChanged("cardBagDic");
  }

  getOptionState(param1: number): boolean {
    param1 |= 0;
    return (this.OptionOnOff & param1) == param1;
  }

  get shopFinallyGottenTime(): Date {
    return this._shopFinallyGottenTime;
  }

  set shopFinallyGottenTime(param1: Date) {
    if (this._shopFinallyGottenTime == param1) {
      return;
    }
    this._shopFinallyGottenTime = param1;
    this.dispatchEvent(new Event(PlayerInfo.UPDATE_SHOP_FINALLY_TIME));
  }

  getLastDate(): number {
    var _loc1_: number = 0;
    var _loc2_: Date = TimeManager.Instance.Now();
    var _loc3_: number = int((_loc2_.valueOf() - this._lastDate.valueOf()) / 3600000);
    return int(_loc3_ < 1 ? int(int(1)) : int(int(_loc3_)));
  }

  set lastDate(param1: Date) {
    this._lastDate = param1;
  }

  get lastDate(): Date {
    return this._lastDate;
  }

  get isSameCity(): boolean {
    return this._isSameCity;
  }

  set isSameCity(param1: boolean) {
    this._isSameCity = param1;
  }

  set IsShowConsortia(param1: boolean) {
    this._IsShowConsortia = param1;
  }

  get IsShowConsortia(): boolean {
    return this._IsShowConsortia;
  }

  get showDesignation(): string {
    var _loc1_: string = !!this.IsShowConsortia ? this.ConsortiaName : this.honor;
    if (!_loc1_) {
      _loc1_ = this.ConsortiaName;
    }
    if (!_loc1_) {
      _loc1_ = this.honor;
    }
    return _loc1_;
  }

  get badLuckNumber(): number {
    return this._badLuckNumber;
  }

  set badLuckNumber(param1: number) {
    param1 |= 0;
    if (this._badLuckNumber != param1) {
      this._badLuckNumber = param1;
      this.onPropertiesChanged("BadLuckNumber");
    }
  }

  set damageScores(param1: number) {
    param1 |= 0;
    this._damageScores = param1;
  }

  get damageScores(): number {
    return this._damageScores;
  }

  shouldShowAcademyIcon(): boolean {
    if (this.apprenticeshipState == AcademyManager.NONE_STATE && (this.Grade < AcademyManager.TARGET_PLAYER_MIN_LEVEL || AcademyManager.Instance.isOpenSpace(this))) {
      return false;
    }
    return true;
  }

  get isSelf(): boolean {
    return this._isSelf;
  }

  get pets(): DictionaryData {
    if (this._pets == null) {
      this._pets = new DictionaryData();
    }
    return this._pets;
  }

  get currentPet(): PetInfo {
    var _loc2_: PetInfo = null;
    var _loc1_: PetInfo = null;
    for (_loc2_ of $each(this._pets)) {
      if (_loc2_.IsEquip) {
        _loc1_ = _loc2_;
      }
    }
    return _loc1_;
  }

  get evolutionGrade(): number {
    return this._evolutionGrade;
  }

  set evolutionGrade(param1: number) {
    param1 |= 0;
    this._evolutionGrade = param1;
  }

  get accumulativeLoginDays(): number {
    return this._accumulativeLoginDays;
  }

  set accumulativeLoginDays(param1: number) {
    param1 |= 0;
    this._accumulativeLoginDays = param1;
  }

  get accumulativeAwardDays(): number {
    return this._accumulativeAwardDays;
  }

  set accumulativeAwardDays(param1: number) {
    param1 |= 0;
    this._accumulativeAwardDays = param1;
  }

  get evolutionExp(): number {
    return this._evolutionExp;
  }

  set evolutionExp(param1: number) {
    param1 |= 0;
    this._evolutionExp = param1;
  }

  set gemstoneList(param1: GemstonInitInfo[]) {
    this._gemstoneList = param1;
  }

  get gemstoneList(): GemstonInitInfo[] {
    return this._gemstoneList;
  }

  get totemId(): number {
    return this._totemId;
  }

  set totemId(param1: number) {
    param1 |= 0;
    this._totemId = param1;
  }

  get necklaceExp(): number {
    return this._necklaceExp;
  }

  set necklaceExp(param1: number) {
    param1 |= 0;
    this._necklaceExp = param1;
    this.necklaceLevel = StoreEquipExperience.getNecklaceLevelByGP(this._necklaceExp);
    this.onPropertiesChanged("necklaceExp");
  }

  get necklaceLevel(): number {
    return this._necklaceLevel;
  }

  set necklaceLevel(param1: number) {
    param1 |= 0;
    this._necklaceLevel = param1;
    this.onPropertiesChanged("necklaceLevel");
  }

  get necklaceExpAdd(): number {
    return this._necklaceExpAdd;
  }

  set necklaceExpAdd(param1: number) {
    param1 |= 0;
    this._necklaceExpAdd = param1;
    this.onPropertiesChanged("necklaceExpAdd");
  }

  addGhostData(param1: EquipGhostData): void {
    if (this._ghostDic == null) {
      this._ghostDic = new Dictionary(true);
    }
    this._ghostDic.set(param1.categoryID, param1);
  }

  getGhostData(param1: number, param2: number): EquipGhostData {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = BagInfo.parseCategoryID(param1, param2);
    return this.getGhostDataByCategoryID(_loc3_);
  }

  getGhostDataByCategoryID(param1: number): EquipGhostData {
    param1 |= 0;
    if (this._ghostDic == null) {
      return null;
    }
    if (param1 == 27) {
      param1 = 7;
    }
    return this._ghostDic.get(param1);
  }

  get fineSuitExp(): number {
    return this._fineSuitExp;
  }

  set fineSuitExp(param1: number) {
    param1 |= 0;
    if (this._fineSuitExp == param1) {
      return;
    }
    this._fineSuitExp = param1;
  }

}
$class(PlayerInfo, "ddt.data.player.PlayerInfo", {
  fields(this: PlayerInfo) {
    this._hardCurrency ??= 0;
    this._lastLuckNum ??= 0;
    this._luckyNum ??= 0;
    this._lastLuckyNumDate ??= null;
    this._attachtype = -1;
    this._attachvalue ??= 0;
    this._hide ??= 0;
    this._hidehat ??= false;
    this._hideGlass = false;
    this._suitesHide = false;
    this._showSuits = true;
    this._wingHide = false;
    this._IsShowTitle = true;
    this._nimbus ??= 0;
    this._modifyStyle ??= null;
    this._style ??= null;
    this._tutorialProgress ??= 0;
    this._colors = "|,|,,,,||,,,,";
    this._intuitionalColor ??= null;
    this._skin ??= null;
    this._paopaoType = 0;
    this.SuperAttack ??= 0;
    this.Delay ??= 0;
    this._attack ??= 0;
    this._answerSite ??= 0;
    this._defence ??= 0;
    this._luck ??= 0;
    this._hp ??= 0;
    this.increaHP ??= 0;
    this._agility ??= 0;
    this._dungeonFlag ??= null;
    this._bag ??= null;
    this._deputyWeaponID = 0;
    this._webSpeed ??= 0;
    this._weaponID ??= 0;
    this._buffInfo ??= null;
    this._pvePermission ??= null;
    this._isDupSimpleTip = false;
    this._fightLibMission ??= null;
    this._lastSpaDate ??= null;
    this._masterOrApprentices ??= null;
    this._masterID ??= 0;
    this._graduatesCount ??= 0;
    this._honourOfMaster = "";
    this._freezesDate ??= null;
    this._myGiftData ??= null;
    this._charmLevel ??= 0;
    this._charmGP ??= 0;
    this._cardEquipDic ??= null;
    this._cardBagDic ??= null;
    this.OptionOnOff ??= 0;
    this._shopFinallyGottenTime ??= null;
    this._lastDate ??= null;
    this._isSameCity ??= false;
    this._IsShowConsortia ??= false;
    this._badLuckNumber ??= 0;
    this._isSelf = false;
    this._pets ??= null;
    this._accumulativeLoginDays ??= 0;
    this._accumulativeAwardDays ??= 0;
    this._evolutionGrade ??= 0;
    this.DungeonExpTotalNum ??= 0;
    this.DungeonExpReceiveNum ??= 0;
    this._evolutionExp ??= 0;
    this._gemstoneList ??= null;
    this._totemId ??= 0;
    this._necklaceExp ??= 0;
    this._necklaceLevel ??= 0;
    this._necklaceExpAdd ??= 0;
    this._ghostDic = null;
    this._fineSuitExp ??= 0;
    this._damageScores = 0;
    this._buffInfo = new DictionaryData();
  },
  describe: "v:_IsShowTitle:Boolean;v:SuperAttack:int;v:Delay:int;v:increaHP:int;v:_isDupSimpleTip:Boolean;v:_freezesDate:Date;v:OptionOnOff:int;v:_IsShowConsortia:Boolean;v:DungeonExpTotalNum:int;v:DungeonExpReceiveNum:int;a:IsShowNewTitle:Boolean:readwrite;a:hardCurrency:int:readwrite;a:lastLuckNum:int:readwrite;a:luckyNum:int:readwrite;a:lastLuckyNumDate:Date:readwrite;a:attachtype:int:readonly;a:attachvalue:int:readonly;a:Hide:int:readwrite;a:wingHide:Boolean:readwrite;a:Nimbus:int:readwrite;a:Style:String:readwrite;a:TutorialProgress:int:readwrite;a:Colors:String:readwrite;a:Skin:String:readwrite;a:paopaoType:int:readwrite;a:Attack:int:readwrite;a:userGuildProgress:int:readwrite;a:Defence:int:readwrite;a:Luck:int:readwrite;a:hp:int:readwrite;a:Agility:int:readwrite;a:dungeonFlag:Object:readwrite;a:Bag:ddt.data::BagInfo:readonly;a:DeputyWeapon:ddt.data.goods::InventoryItemInfo:readonly;a:DeputyWeaponID:int:readwrite;a:webSpeed:int:readwrite;a:WeaponID:int:readwrite;a:buffInfo:road7th.data::DictionaryData:readwrite;a:PvePermission:String:readwrite;a:fightLibMission:String:readwrite;a:LastSpaDate:Object:readwrite;a:masterID:int:readwrite;a:graduatesCount:int:readwrite;a:honourOfMaster:String:readwrite;a:freezesDate:Date:readwrite;a:myGiftData:__AS3__.vec::Vector.<giftSystem.data::MyGiftCellInfo>:readwrite;a:giftSum:int:readonly;a:charmLevel:int:readwrite;a:charmGP:int:readwrite;a:cardEquipDic:road7th.data::DictionaryData:readwrite;a:cardBagDic:road7th.data::DictionaryData:readwrite;a:shopFinallyGottenTime:Date:readwrite;a:lastDate:Date:readwrite;a:isSameCity:Boolean:readwrite;a:IsShowConsortia:Boolean:readwrite;a:showDesignation:String:readonly;a:badLuckNumber:int:readwrite;a:damageScores:int:readwrite;a:isSelf:Boolean:readonly;a:pets:road7th.data::DictionaryData:readonly;a:currentPet:pet.date::PetInfo:readonly;a:evolutionGrade:int:readwrite;a:accumulativeLoginDays:int:readwrite;a:accumulativeAwardDays:int:readwrite;a:evolutionExp:int:readwrite;a:gemstoneList:__AS3__.vec::Vector.<gemstone.info::GemstonInitInfo>:readwrite;a:totemId:int:readwrite;a:necklaceExp:int:readwrite;a:necklaceLevel:int:readwrite;a:necklaceExpAdd:int:readwrite;a:fineSuitExp:int:readwrite",
});
