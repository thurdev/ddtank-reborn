// Gerado de `gemstone/GemstoneManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m, XML, int, uint } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { GemstoneUpGradeInfo } from "./info/GemstoneUpGradeInfo";
import { GemstoneStaticInfo } from "./info/GemstoneStaticInfo";
import { GemstListInfo } from "./info/GemstListInfo";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { GemstonInitInfo } from "./info/GemstonInitInfo";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { SelfInfo } from "../ddt/data/player/SelfInfo";
import type { GemstoneFrame } from "./GemstoneFrame";
import type { GemstoneInfo } from "./info/GemstoneInfo";
import type { Item } from "./items/Item";
import type { GemstoneContent } from "./items/GemstoneContent";
import type { GemstoneAnalyze } from "./info/GemstoneAnalyze";
import type { ExpBar } from "./items/ExpBar";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";

export class GemstoneManager extends EventDispatcher {
  declare _gemstoneFrame: GemstoneFrame;
  declare _stoneInfoList: GemstoneInfo[];
  declare _stoneItemList: Item[];
  declare _stoneContentGroupList: any[];
  declare _stoneContentList: any[];
  declare _func: Function;
  declare _funcParams: any[];
  declare _loader: BaseLoader;
  declare _redUrl: string;
  declare _bulUrl: string;
  declare _greUrl: string;
  declare _yelUrl: string;
  declare _purpleUrl: string;
  declare _upGradeList: GemstoneUpGradeInfo[];
  declare redInfoList: GemstoneStaticInfo[];
  declare bluInfoList: GemstoneStaticInfo[];
  declare greInfoList: GemstoneStaticInfo[];
  declare yelInfoList: GemstoneStaticInfo[];
  declare purpleInfoList: GemstoneStaticInfo[];
  declare curstatiDataList: GemstoneStaticInfo[];
  declare curItem: GemstoneContent;
  declare curGemstoneUpInfo: GemstoneUpGradeInfo;
  declare _gInfoList: any;
  declare suitList: GemstListInfo[];
  declare glassList: GemstListInfo[];
  declare hariList: GemstListInfo[];
  declare faceList: GemstListInfo[];
  declare decorationList: GemstListInfo[];
  declare curMaxLevel: number;

  static _instance: GemstoneManager = null;
  static readonly SuitPLACE: number = 11;
  static readonly GlassPPLACE: number = 5;
  static readonly HariPPLACE: number = 2;
  static readonly FacePLACE: number = 3;
  static readonly DecorationPLACE: number = 13;
  static readonly ID1: number = 100001;
  static readonly ID2: number = 100002;
  static readonly ID3: number = 100003;
  static readonly ID4: number = 100004;
  static readonly ID5: number = 100005;

  constructor() {
    super();
    $init(this);
    this._upGradeList = [];
  }

  static get Instance(): GemstoneManager {
    if (GemstoneManager._instance == null) {
      GemstoneManager._instance = new GemstoneManager();
    }
    return GemstoneManager._instance;
  }

  loaderData(): void {
    this._loader = LoaderManager.Instance.creatAndStartLoad(PathManager.solveRequestPath("FightSpiritTemplateList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "loaderComplete"));
  }

  compeleteHander(param1: GemstoneAnalyze): void {
  }

  loaderComplete(param1: LoaderEvent): void {
    var _loc5_: GemstoneStaticInfo = null;
    this.redInfoList = [];
    this.bluInfoList = [];
    this.greInfoList = [];
    this.yelInfoList = [];
    this.purpleInfoList = [];
    this._gInfoList = [];
    var _loc2_: XML = new XML(param1.loader.content);
    var _loc3_: number = _loc2_.child("item").length();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new GemstoneStaticInfo();
      _loc5_.id = int(_loc2_.child("item")[_loc4_].attribute("FightSpiritID"));
      _loc5_.fightSpiritIcon = String(_loc2_.child("item")[_loc4_].attribute("FightSpiritIcon"));
      _loc5_.attack = int(_loc2_.child("item")[_loc4_].attribute("Attack"));
      _loc5_.level = int(_loc2_.child("item")[_loc4_].attribute("Level"));
      _loc5_.luck = int(_loc2_.child("item")[_loc4_].attribute("Lucky"));
      _loc5_.Exp = int(_loc2_.child("item")[_loc4_].attribute("Exp"));
      _loc5_.agility = int(_loc2_.child("item")[_loc4_].attribute("Agility"));
      _loc5_.defence = int(_loc2_.child("item")[_loc4_].attribute("Defence"));
      _loc5_.blood = int(_loc2_.child("item")[_loc4_].attribute("Blood"));
      this._gInfoList.push(_loc5_);
      if (_loc5_.id == GemstoneManager.ID1) {
        GemstoneManager.Instance.setRedUrl(_loc5_.fightSpiritIcon);
        this.redInfoList.push(_loc5_);
      }
      else if (_loc5_.id == GemstoneManager.ID2) {
        GemstoneManager.Instance.setBulUrl(_loc5_.fightSpiritIcon);
        this.bluInfoList.push(_loc5_);
      }
      else if (_loc5_.id == GemstoneManager.ID3) {
        GemstoneManager.Instance.setGreUrl(_loc5_.fightSpiritIcon);
        this.greInfoList.push(_loc5_);
      }
      else if (_loc5_.id == GemstoneManager.ID4) {
        GemstoneManager.Instance.setYelUrl(_loc5_.fightSpiritIcon);
        this.yelInfoList.push(_loc5_);
      }
      else if (_loc5_.id == GemstoneManager.ID5) {
        GemstoneManager.Instance.setPurpleUrl(_loc5_.fightSpiritIcon);
        this.purpleInfoList.push(_loc5_);
      }
      _loc4_++;
    }
    this.curMaxLevel = uint(this.bluInfoList.length - 1);
  }

  initView(): GemstoneFrame {
    this._gemstoneFrame = ComponentFactory.Instance.creatCustomObject("gemstoneFrame");
    return this._gemstoneFrame;
  }

  initFrame(param1: GemstoneFrame): void {
    this._gemstoneFrame = param1;
  }

  clearFrame(): void {
    this._gemstoneFrame = null;
  }

  upDataFitCount(): void {
    if (this._gemstoneFrame) {
      this._gemstoneFrame.upDatafitCount();
    }
  }

  get gemstoneFrame(): GemstoneFrame {
    return this._gemstoneFrame;
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.PLAYER_FIGHT_SPIRIT_UP, $m(this, "playerFigSpiritUp"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.FIGHT_SPIRIT_INIT, $m(this, "playerFigSpiritinit"));
  }

  playerFigSpiritinit(param1: CrazyTankSocketEvent): void {
    var _loc5_: GemstonInitInfo = null;
    var _loc6_: any[] = null;
    var _loc7_: GemstListInfo[] = null;
    var _loc8_: number = 0;
    var _loc9_: any[] = null;
    var _loc10_: GemstListInfo = null;
    var _loc2_: boolean = param1.pkg.readBoolean();
    var _loc3_: number = param1.pkg.readInt();
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = new GemstonInitInfo();
      _loc5_.userId = param1.pkg.readInt();
      _loc5_.figSpiritId = param1.pkg.readInt();
      _loc5_.figSpiritIdValue = param1.pkg.readUTF();
      _loc5_.equipPlace = param1.pkg.readInt();
      _loc6_ = this.rezArr(_loc5_.figSpiritIdValue);
      _loc7_ = [];
      _loc8_ = 0;
      while (_loc8_ < 3) {
        _loc9_ = _loc6_[_loc8_].split(",");
        _loc10_ = new GemstListInfo();
        _loc10_.fightSpiritId = _loc5_.figSpiritId;
        _loc10_.level = int(_loc9_[0]);
        _loc10_.exp = int(_loc9_[1]);
        _loc10_.place = int(_loc9_[2]);
        _loc7_.push(_loc10_);
        _loc8_++;
      }
      _loc5_.list = _loc7_;
      switch (_loc5_.equipPlace) {
        case GemstoneManager.SuitPLACE:
          this.suitList = _loc7_;
          break;
        case GemstoneManager.GlassPPLACE:
          this.glassList = _loc7_;
          break;
        case GemstoneManager.HariPPLACE:
          this.hariList = _loc7_;
          break;
        case GemstoneManager.FacePLACE:
          this.faceList = _loc7_;
          break;
        case GemstoneManager.DecorationPLACE:
          this.decorationList = _loc7_;
      }
      _loc4_++;
    }
  }

  rezArr(param1: string): any[] {
    var _loc2_: any[] = param1.split("|");
    return _loc2_;
  }

  playerFigSpiritUp(param1: CrazyTankSocketEvent): void {
    var _loc5_: number = 0;
    var _loc6_: GemstListInfo = null;
    var _loc2_: GemstoneUpGradeInfo = new GemstoneUpGradeInfo();
    _loc2_.isUp = param1.pkg.readBoolean();
    _loc2_.isMaxLevel = param1.pkg.readBoolean();
    _loc2_.isFall = param1.pkg.readBoolean();
    _loc2_.num = param1.pkg.readInt();
    var _loc3_: GemstListInfo[] = [];
    var _loc4_: number = param1.pkg.readInt();
    while (_loc5_ < _loc4_) {
      _loc6_ = new GemstListInfo();
      _loc6_.fightSpiritId = param1.pkg.readInt();
      _loc6_.level = param1.pkg.readInt();
      _loc6_.exp = param1.pkg.readInt();
      _loc6_.place = param1.pkg.readInt();
      _loc3_.push(_loc6_);
      _loc5_++;
    }
    _loc2_.equipPlace = param1.pkg.readInt();
    _loc2_.dir = param1.pkg.readInt();
    _loc2_.list = _loc3_;
    this.setGemstoneListInfo(_loc2_);
    if (this._gemstoneFrame) {
      this._gemstoneFrame.upDatafitCount();
      this._gemstoneFrame.gemstoneAction(_loc2_);
    }
  }

  loadGemstoneModule(param1: Function = null, param2: any[] = null): void {
    this._funcParams = param2;
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, param1);
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "onUimoduleLoadProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.GEMSTONE_SYS);
  }

  get expBar(): ExpBar {
    return this._gemstoneFrame.expBar;
  }

  getRedUrl(): string {
    return this._redUrl;
  }

  getYelUrl(): string {
    return this._yelUrl;
  }

  getPurpleUrl(): string {
    return this._purpleUrl;
  }

  getBulUrl(): string {
    return this._bulUrl;
  }

  getGreUrl(): string {
    return this._greUrl;
  }

  setRedUrl(param1: string): void {
    this._redUrl = param1;
  }

  setYelUrl(param1: string): void {
    this._yelUrl = param1;
  }

  setBulUrl(param1: string): void {
    this._bulUrl = param1;
  }

  setGreUrl(param1: string): void {
    this._greUrl = param1;
  }

  setPurpleUrl(param1: string): void {
    this._purpleUrl = param1;
  }

  onUimoduleLoadProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.GEMSTONE_SYS) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  getSelfList(param1: number): GemstListInfo[] {
    param1 |= 0;
    if (param1 == GemstoneManager.DecorationPLACE) {
      return this.decorationList;
    }
    if (param1 == GemstoneManager.FacePLACE) {
      return this.faceList;
    }
    if (param1 == GemstoneManager.GlassPPLACE) {
      return this.glassList;
    }
    if (param1 == GemstoneManager.HariPPLACE) {
      return this.hariList;
    }
    if (param1 == GemstoneManager.SuitPLACE) {
      return this.suitList;
    }
    return null;
  }

  getByPlayerInfoList(param1: number, param2: number): GemstListInfo[] {
    param1 |= 0; param2 |= 0;
    var _loc4_: GemstonInitInfo[] = null;
    var _loc3_: PlayerInfo = PlayerManager.Instance.findPlayer(param2);
    if ($is(_loc3_, SelfInfo)) {
      return this.getSelfList(param1);
    }
    _loc4_ = _loc3_.gemstoneList;
    if (this.getPlaceByGemstonInitInfo(param1, _loc4_)) {
      return this.getPlaceByGemstonInitInfo(param1, _loc4_).list;
    }
    return null;
  }

  setGemstoneListInfo(param1: GemstoneUpGradeInfo): void {
    if (param1.equipPlace == GemstoneManager.FacePLACE) {
      this.faceList = param1.list;
    }
    else if (param1.equipPlace == GemstoneManager.SuitPLACE) {
      this.suitList = param1.list;
    }
    else if (param1.equipPlace == GemstoneManager.GlassPPLACE) {
      this.glassList = param1.list;
    }
    else if (param1.equipPlace == GemstoneManager.DecorationPLACE) {
      this.decorationList = param1.list;
    }
    else if (param1.equipPlace == GemstoneManager.HariPPLACE) {
      this.hariList = param1.list;
    }
  }

  getPlaceByGemstonInitInfo(param1: number, param2: GemstonInitInfo[]): GemstonInitInfo {
    param1 |= 0;
    if (!param2 || param2.length <= 0) {
      return null;
    }
    var _loc3_: number = 0;
    while (_loc3_ < param2.length) {
      if (param2[_loc3_].equipPlace == param1) {
        return param2[_loc3_];
      }
      _loc3_++;
    }
    return null;
  }

}
$class(GemstoneManager, "gemstone.GemstoneManager", {
  fields(this: GemstoneManager) {
    this._gemstoneFrame ??= null;
    this._stoneInfoList ??= null;
    this._stoneItemList ??= null;
    this._stoneContentGroupList ??= null;
    this._stoneContentList ??= null;
    this._func ??= null;
    this._funcParams ??= null;
    this._loader ??= null;
    this._redUrl ??= null;
    this._bulUrl ??= null;
    this._greUrl ??= null;
    this._yelUrl ??= null;
    this._purpleUrl ??= null;
    this._upGradeList ??= null;
    this.redInfoList ??= null;
    this.bluInfoList ??= null;
    this.greInfoList ??= null;
    this.yelInfoList ??= null;
    this.purpleInfoList ??= null;
    this.curstatiDataList ??= null;
    this.curItem ??= null;
    this.curGemstoneUpInfo ??= null;
    this._gInfoList ??= null;
    this.suitList ??= null;
    this.glassList ??= null;
    this.hariList ??= null;
    this.faceList ??= null;
    this.decorationList ??= null;
    this.curMaxLevel ??= 0;
    this.suitList = [];
    this.glassList = [];
    this.hariList = [];
    this.faceList = [];
    this.decorationList = [];
  },
  describe: "v:redInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:bluInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:greInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:yelInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:purpleInfoList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:curstatiDataList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:curItem:gemstone.items::GemstoneContent;v:curGemstoneUpInfo:gemstone.info::GemstoneUpGradeInfo;v:suitList:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>;v:glassList:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>;v:hariList:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>;v:faceList:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>;v:decorationList:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>;v:curMaxLevel:uint;a:gemstoneFrame:gemstone::GemstoneFrame:readonly;a:expBar:gemstone.items::ExpBar:readonly",
});
