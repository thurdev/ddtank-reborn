// Gerado de `gemstone/views/GemstoneCriView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { GemstoneContent } from "../items/GemstoneContent";
import { Point } from "@ddt/flash/geom/Point";
import { Item } from "../items/Item";
import { GemstListInfo } from "../info/GemstListInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { GemstoneUpView } from "./GemstoneUpView";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { GemstoneManager } from "../GemstoneManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { Event } from "@ddt/flash/events/Event";
import { TweenLite } from "../../com/greensock/TweenLite";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { GemstonInitInfo } from "../info/GemstonInitInfo";
import type { GemstoneStaticInfo } from "../info/GemstoneStaticInfo";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { GemstoneUpGradeInfo } from "../info/GemstoneUpGradeInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class GemstoneCriView extends Sprite {
  declare maxLevel: number;
  declare data: GemstonInitInfo;
  declare staticDataList: GemstoneStaticInfo[];
  declare place: number;
  declare _contArray: GemstoneContent[];
  declare _centerP: Point;
  declare _item: Item;
  declare _point1: Point;
  declare _point2: Point;
  declare _point3: Point;
  declare _pointArray: any[];
  declare _startPointArr: any[];
  declare _funArray: any[];
  declare _func1: Function;
  declare _func2: Function;
  declare _func3: Function;
  declare _lightning: MovieClip;
  declare _bombo: MovieClip;
  declare _groudMc: MovieClip;
  declare _upGradeMc: MovieClip;
  declare _isLeft: boolean;
  declare _index: number;
  declare _minGemstone: any[];
  declare _midGemstone: any[];
  declare _maxGemstone: any[];
  declare _curItem: GemstoneContent;
  declare curIndex: number;
  declare curInfo: GemstListInfo;
  declare curList: GemstListInfo[];
  declare _info: GemstoneUpGradeInfo;
  declare _isAction: boolean;
  declare curInfoList: GemstListInfo[];
  declare PRICE: number;

  static readonly ANGLE_P1: number = 90;
  static readonly ANGLE_P2: number = 210;
  static readonly ANGLE_P3: number = 330;
  static readonly RADIUS: number = 38;

  constructor() {
    var _loc2_: GemstoneContent = null;
    var _loc3_: Point = null;
    super();
    $init(this);
    this._pointArray = [];
    this._startPointArr = [];
    this._funArray = [];
    this._contArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 3) {
      _loc2_ = new GemstoneContent(_loc1_, this._centerP);
      _loc2_.id = _loc1_ + 1;
      this.addChild(_loc2_);
      this._contArray.push(_loc2_);
      _loc3_ = new Point(_loc2_.x, _loc2_.y);
      this._startPointArr.push(_loc3_);
      _loc1_++;
    }
    this._item = new Item();
    this._item.x = -105;
    this._item.y = -105;
    this.addChild(this._item);
    this._func1 = $m(this, "completedHander1");
    this._func2 = $m(this, "completedHander2");
    this._func3 = $m(this, "completedHander3");
    this._funArray.push(this._func1);
    this._funArray.push(this._func2);
    this._funArray.push(this._func3);
    this._point1 = new Point();
    this._point1.x = Math.round(this._centerP.x + Math.cos(GemstoneCriView.ANGLE_P1 * (Math.PI / 180)) * GemstoneCriView.RADIUS);
    this._point1.y = Math.round(this._centerP.y - Math.sin(GemstoneCriView.ANGLE_P1 * (Math.PI / 180)) * GemstoneCriView.RADIUS);
    this._pointArray.push(this._point1);
    this._point2 = new Point();
    this._point2.x = Math.round(this._centerP.x + Math.cos(GemstoneCriView.ANGLE_P2 * (Math.PI / 180)) * GemstoneCriView.RADIUS);
    this._point2.y = Math.round(this._centerP.y - Math.sin(GemstoneCriView.ANGLE_P2 * (Math.PI / 180)) * GemstoneCriView.RADIUS);
    this._pointArray.push(this._point2);
    this._point3 = new Point();
    this._point3.x = Math.round(this._centerP.x + Math.cos(GemstoneCriView.ANGLE_P3 * (Math.PI / 180)) * GemstoneCriView.RADIUS);
    this._point3.y = Math.round(this._centerP.y - Math.sin(GemstoneCriView.ANGLE_P3 * (Math.PI / 180)) * GemstoneCriView.RADIUS);
    this._pointArray.push(this._point3);
    this._lightning = ComponentFactory.Instance.creat("gemstone.shandian");
    this._lightning.x = -44;
    this._lightning.y = -38;
    this._lightning.gotoAndStop(this._lightning.totalFrames);
    this._lightning.visible = false;
    this.addChild(this._lightning);
    this._bombo = ComponentFactory.Instance.creat("gemstone.bombo");
    this._bombo.x = -76;
    this._bombo.y = -78;
    this._bombo.gotoAndStop(this._bombo.totalFrames);
    this._bombo.visible = false;
    this.addChild(this._bombo);
    this._groudMc = ComponentFactory.Instance.creat("gemstone.groudMC");
    this._groudMc.x = -39;
    this._groudMc.y = -32;
    this._groudMc.gotoAndStop(this._groudMc.totalFrames);
    this._groudMc.visible = false;
    this.addChild(this._groudMc);
    this._upGradeMc = ComponentFactory.Instance.creat("gemstone.upGradeMc");
    this._upGradeMc.gotoAndStop(this._upGradeMc.totalFrames);
    this._upGradeMc.x = -76;
    this._upGradeMc.y = 23;
    this._upGradeMc.visible = false;
    this.addChild(this._upGradeMc);
  }

  upDataIcon(param1: ItemTemplateInfo): void {
    this._item.upDataIcon(param1);
  }

  initFigSkin(param1: string): void {
    this._contArray[0].loadSikn(param1);
    this._contArray[1].loadSikn(param1);
    this._contArray[2].loadSikn(param1);
    this._contArray[0].selAlphe(0.4);
    this._contArray[1].selAlphe(0.4);
    this._contArray[2].selAlphe(0.4);
  }

  resetGemstoneList(param1: GemstListInfo[]): void {
    var _loc3_: number = 0;
    var _loc6_: number = 0;
    var _loc2_: number = param1.length;
    _loc3_ = 0;
    while (_loc3_ < _loc2_) {
      this._contArray[_loc3_].x = Number(this._startPointArr[_loc3_].x);
      this._contArray[_loc3_].y = Number(this._startPointArr[_loc3_].y);
      _loc3_++;
    }
    var _loc4_: number = 0;
    while (_loc4_ < 3) {
      if (param1[_loc4_].place == 0) {
        this._contArray[0].info = param1[_loc4_];
        if (param1[_loc4_].level > 0) {
          this._contArray[0].selAlphe(1);
        }
        else {
          this._contArray[0].selAlphe(0.4);
        }
        this._contArray[0].upDataLevel();
      }
      else if (param1[_loc4_].place == 1) {
        this._contArray[1].info = param1[_loc4_];
        if (param1[_loc4_].level > 0) {
          this._contArray[1].selAlphe(1);
        }
        else {
          this._contArray[1].selAlphe(0.4);
        }
        this._contArray[1].upDataLevel();
      }
      else if (param1[_loc4_].place == 2) {
        this._contArray[2].info = param1[_loc4_];
        if (param1[_loc4_].level > 0) {
          this._contArray[2].selAlphe(1);
        }
        else {
          this._contArray[2].selAlphe(0.4);
        }
        this._contArray[2].upDataLevel();
        this.curInfo = param1[_loc4_];
        this._curItem = this._contArray[2];
      }
      _loc4_++;
    }
    this._item.updataInfo(param1);
    this.curIndex = this.curInfo.place;
    var _loc5_: number = this.curInfo.level;
    this.setCurInfo(param1[0].fightSpiritId, _loc5_);
    if (_loc5_ >= this.maxLevel) {
      _loc5_ = this.maxLevel;
      _loc6_ = this.staticDataList[_loc5_].Exp - this.staticDataList[_loc5_ - 1].Exp;
      (this.parent as GemstoneUpView).expBar.initBar(_loc6_, _loc6_, true);
      return;
    }
    _loc5_++;
    _loc6_ = this.staticDataList[_loc5_].Exp - this.staticDataList[_loc5_ - 1].Exp;
    (this.parent as GemstoneUpView).expBar.initBar(this.curInfo.exp, _loc6_);
  }

  setCurInfo(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc3_: any = new Object();
    _loc3_.curLve = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt1") + param2;
    _loc3_.levHe = int(this._contArray[0].info.level) + int(this._contArray[1].info.level) + int(this._contArray[2].info.level);
    if (param1 == GemstoneManager.ID1) {
      _loc4_ = this.staticDataList[this._contArray[0].info.level].attack;
      _loc5_ = this.staticDataList[this._contArray[1].info.level].attack;
      _loc6_ = this.staticDataList[this._contArray[2].info.level].attack;
      if (param2 >= this.maxLevel) {
        param2 = this.maxLevel;
      }
      _loc3_.upGrdPro = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt3") + this.staticDataList[param2].attack;
    }
    else if (param1 == GemstoneManager.ID2) {
      _loc4_ = this.staticDataList[this._contArray[0].info.level].defence;
      _loc5_ = this.staticDataList[this._contArray[1].info.level].defence;
      _loc6_ = this.staticDataList[this._contArray[2].info.level].defence;
      if (param2 >= this.maxLevel) {
        param2 = this.maxLevel;
      }
      _loc3_.upGrdPro = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt3") + this.staticDataList[param2].defence;
    }
    else if (param1 == GemstoneManager.ID3) {
      _loc4_ = this.staticDataList[this._contArray[0].info.level].agility;
      _loc5_ = this.staticDataList[this._contArray[1].info.level].agility;
      _loc6_ = this.staticDataList[this._contArray[2].info.level].agility;
      if (param2 >= this.maxLevel) {
        param2 = this.maxLevel;
      }
      _loc3_.upGrdPro = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt3") + this.staticDataList[param2].agility;
    }
    else if (param1 == GemstoneManager.ID4) {
      _loc4_ = this.staticDataList[this._contArray[0].info.level].luck;
      _loc5_ = this.staticDataList[this._contArray[1].info.level].luck;
      _loc6_ = this.staticDataList[this._contArray[2].info.level].luck;
      if (param2 >= this.maxLevel) {
        param2 = this.maxLevel;
      }
      _loc3_.upGrdPro = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt3") + this.staticDataList[param2].luck;
    }
    else if (param1 == GemstoneManager.ID5) {
      _loc4_ = this.staticDataList[this._contArray[0].info.level].blood;
      _loc5_ = this.staticDataList[this._contArray[1].info.level].blood;
      _loc6_ = this.staticDataList[this._contArray[2].info.level].blood;
      if (param2 >= this.maxLevel) {
        param2 = this.maxLevel;
      }
      _loc3_.upGrdPro = LanguageMgr.GetTranslation("ddt.gemstone.curInfo.pdescriptTxt3") + this.staticDataList[param2].blood;
    }
    _loc3_.proHe = _loc4_ + _loc5_ + _loc6_;
    ($as(this.parent, GemstoneUpView)).upDataCur(_loc3_);
  }

  upGradeAction(param1: GemstoneUpGradeInfo): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    if (param1.list.length == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.gemstone.curInfo.notEquip"));
      GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = false;
      KeyboardManager.getInstance().isStopDispatching = false;
      return;
    }
    this._info = param1;
    if (this._info.isMaxLevel) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.gemstone.curInfo.maxLevel"));
      GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = false;
      return;
    }
    if (this.curInfo == null) {
      _loc2_ = 0;
    }
    else {
      _loc2_ = this.curInfo.level;
    }
    if (!param1.isUp) {
      if (!param1.isFall) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.gemstone.curInfo.notfit"));
        GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = false;
        return;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.gemstone.curInfo.upgradeExp", param1.num * this.PRICE));
      _loc5_ = 0;
      while (_loc5_ < 3) {
        if (param1.list[_loc5_].place == 2) {
          if (this.curInfo) {
            GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = false;
            this.curInfo = param1.list[_loc5_];
          }
          else {
            this.curInfo = new GemstListInfo();
            this.curInfo = param1.list[_loc5_];
          }
          break;
        }
        _loc5_++;
      }
      _loc2_++;
      if (_loc2_ >= this.maxLevel) {
        _loc2_ = this.maxLevel;
      }
      _loc6_ = this.staticDataList[_loc2_].Exp - this.staticDataList[_loc2_ - 1].Exp;
      GemstoneManager.Instance.expBar.initBar(this.curInfo.exp, _loc6_);
      return;
    }
    this._isLeft = true;
    this._isAction = true;
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.gemstone.curInfo.succe"));
    this._curItem.info.level++;
    _loc2_ = this._curItem.info.level;
    this._curItem.upDataLevel();
    this._upGradeMc.visible = true;
    this._upGradeMc.gotoAndPlay(1);
    var _loc4_: number = this.staticDataList[_loc2_].Exp - this.staticDataList[_loc2_ - 1].Exp;
    GemstoneManager.Instance.expBar.initBar(_loc4_, _loc4_);
    this.addEventListener(Event.ENTER_FRAME, $m(this, "enterframeHander"));
  }

  init(): void {
    var _loc1_: any[] = new Array();
    var _loc2_: number = 0;
    while (_loc2_ < 3) {
      this._contArray[_loc2_].x = Number(this._startPointArr[_loc2_].x);
      this._contArray[_loc2_].y = Number(this._startPointArr[_loc2_].y);
      _loc2_++;
    }
    var _loc3_: number = 0;
    while (_loc3_ < 3) {
      if (this._info.list[_loc3_].place == 0) {
        this._contArray[0].info = this._info.list[_loc3_];
        if (this._info.list[_loc3_].level > 0) {
          this._contArray[0].selAlphe(1);
        }
        else {
          this._contArray[0].selAlphe(0.4);
        }
        this._contArray[0].upDataLevel();
      }
      else if (this._info.list[_loc3_].place == 1) {
        this._contArray[1].info = this._info.list[_loc3_];
        if (this._info.list[_loc3_].level > 0) {
          this._contArray[1].selAlphe(1);
        }
        else {
          this._contArray[1].selAlphe(0.4);
        }
        this._contArray[1].upDataLevel();
      }
      else if (this._info.list[_loc3_].place == 2) {
        this._contArray[2].info = this._info.list[_loc3_];
        if (this._info.list[_loc3_].level > 0) {
          this._contArray[2].selAlphe(1);
        }
        else {
          this._contArray[2].selAlphe(0.4);
        }
        this._contArray[2].upDataLevel();
        this.curInfo = this._info.list[_loc3_];
      }
      _loc3_++;
    }
    this.curInfoList = this._info.list;
    var _loc4_: number = this.curInfo.level;
    this.setCurInfo(this.curInfo.fightSpiritId, _loc4_);
    this._item.updataInfo(this.curInfoList);
    _loc4_++;
    if (_loc4_ >= this.maxLevel) {
      _loc4_ = this.maxLevel;
    }
    var _loc5_: number = this.staticDataList[_loc4_].Exp - this.staticDataList[_loc4_ - 1].Exp;
    GemstoneManager.Instance.expBar.initBar(this.curInfo.exp, _loc5_);
    GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = false;
  }

  gemstoAction(): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    var _loc1_: number = 0;
    var _loc2_: number = this._contArray.length;
    if (!this._isLeft) {
      if (this._contArray[0].x == this._startPointArr[2].x) {
        _loc3_ = 0;
        while (_loc3_ < 3) {
          if (_loc3_ == 0) {
            _loc1_ = 1;
          }
          else if (_loc3_ == 1) {
            _loc1_ = 2;
          }
          else if (_loc3_ == 2) {
            _loc1_ = 0;
          }
          TweenLite.to(this._contArray[_loc3_], 0.5, { "x": this._pointArray[_loc1_].x, "y": this._pointArray[_loc1_].y, "onComplete": this._funArray[_loc3_] });
          _loc3_++;
        }
      }
      else if (this._contArray[0].x == this._startPointArr[1].x) {
        _loc4_ = 0;
        while (_loc4_ < 3) {
          _loc1_ = _loc4_;
          TweenLite.to(this._contArray[_loc4_], 0.5, { "x": this._pointArray[_loc1_].x, "y": this._pointArray[_loc1_].y, "onComplete": this._funArray[_loc4_] });
          _loc4_++;
        }
      }
      else if (this._contArray[0].x == this._startPointArr[0].x) {
        _loc5_ = 0;
        while (_loc5_ < 3) {
          if (_loc5_ == 0) {
            _loc1_ = 2;
          }
          else if (_loc5_ == 1) {
            _loc1_ = 0;
          }
          else if (_loc5_ == 2) {
            _loc1_ = 1;
          }
          TweenLite.to(this._contArray[_loc5_], 0.5, { "x": this._pointArray[_loc1_].x, "y": this._pointArray[_loc1_].y, "onComplete": this._funArray[_loc5_] });
          _loc5_++;
        }
      }
      return;
    }
    if (this._contArray[0].x == this._startPointArr[0].x) {
      _loc6_ = 0;
      while (_loc6_ < 3) {
        _loc1_ = _loc6_;
        TweenLite.to(this._contArray[_loc6_], 0.5, { "x": this._pointArray[_loc1_].x, "y": this._pointArray[_loc1_].y, "onComplete": this._funArray[_loc6_] });
        _loc6_++;
      }
    }
    else if (this._contArray[0].x == this._startPointArr[1].x) {
      _loc7_ = 0;
      while (_loc7_ < 3) {
        _loc1_ = _loc7_ + 1;
        if (_loc1_ > 2) {
          _loc1_ = 0;
        }
        TweenLite.to(this._contArray[_loc7_], 0.5, { "x": this._pointArray[_loc1_].x, "y": this._pointArray[_loc1_].y, "onComplete": this._funArray[_loc7_] });
        _loc7_++;
      }
    }
    else if (this._contArray[0].x == this._startPointArr[2].x) {
      _loc8_ = 0;
      while (_loc8_ < 3) {
        if (_loc8_ == 0) {
          _loc1_ = 2;
        }
        else {
          _loc1_ = _loc8_ - 1;
        }
        TweenLite.to(this._contArray[_loc8_], 0.5, { "x": this._pointArray[_loc1_].x, "y": this._pointArray[_loc1_].y, "onComplete": this._funArray[_loc8_] });
        _loc8_++;
      }
    }
  }

  completedHander1(): void {
    if (!this._isLeft) {
      if (this._contArray[0].x == this._pointArray[0].x) {
        TweenLite.to(this._contArray[0], 0.5, { "x": this._startPointArr[0].x, "y": this._startPointArr[0].y, "onComplete": $m(this, "lightningPlay") });
      }
      else if (this._contArray[0].x == this._pointArray[2].x) {
        TweenLite.to(this._contArray[0], 0.5, { "x": this._startPointArr[2].x, "y": this._startPointArr[2].y, "onComplete": $m(this, "lightningPlay") });
      }
      else if (this._contArray[0].x == this._pointArray[1].x) {
        TweenLite.to(this._contArray[0], 0.5, { "x": this._startPointArr[1].x, "y": this._startPointArr[1].y, "onComplete": $m(this, "lightningPlay") });
      }
      return;
    }
    if (this._contArray[0].x == this._pointArray[0].x) {
      TweenLite.to(this._contArray[0], 0.5, { "x": this._startPointArr[1].x, "y": this._startPointArr[1].y, "onComplete": $m(this, "lightningPlay") });
    }
    else if (this._contArray[0].x == this._pointArray[1].x) {
      TweenLite.to(this._contArray[0], 0.5, { "x": this._startPointArr[2].x, "y": this._startPointArr[2].y, "onComplete": $m(this, "lightningPlay") });
    }
    else if (this._contArray[0].x == this._pointArray[2].x) {
      TweenLite.to(this._contArray[0], 0.5, { "x": this._startPointArr[0].x, "y": this._startPointArr[0].y, "onComplete": $m(this, "lightningPlay") });
    }
  }

  lightningPlay(): void {
    if (!this._lightning) {
      return;
    }
    this._lightning.visible = true;
    this._lightning.gotoAndPlay(1);
    SoundManager.instance.stop("169");
    SoundManager.instance.stop("170");
    SoundManager.instance.play("168");
  }

  enterframeHander(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    if (this._upGradeMc.currentFrame == this._upGradeMc.totalFrames - 1) {
      this._upGradeMc.visible = false;
      this._upGradeMc.gotoAndStop(this._upGradeMc.totalFrames);
      SoundManager.instance.stop("170");
      SoundManager.instance.play("169");
      _loc3_ = this._contArray.length;
      _loc4_ = 0;
      while (_loc4_ < _loc3_) {
        if (this._contArray[_loc4_].info.level > 0) {
          this._contArray[_loc4_].selAlphe(1);
          this._contArray[_loc4_].upDataLevel();
        }
        _loc4_++;
      }
      if (this._isAction) {
        this.gemstoAction();
      }
      else {
        _loc5_ = this.curInfo.level;
        if (_loc5_ >= this.maxLevel) {
          _loc5_ = this.maxLevel;
          _loc2_ = this.staticDataList[_loc5_].Exp - this.staticDataList[_loc5_ - 1].Exp;
          GemstoneManager.Instance.expBar.initBar(_loc2_, _loc2_, true);
          GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = false;
          return;
        }
        this.setCurInfo(this.curInfo.fightSpiritId, _loc5_);
        _loc5_++;
        _loc2_ = this.staticDataList[_loc5_].Exp - this.staticDataList[_loc5_ - 1].Exp;
        GemstoneManager.Instance.expBar.initBar(0, _loc2_);
        GemstoneManager.Instance.gemstoneFrame.getMaskMc().visible = false;
      }
    }
    if (this._lightning.currentFrame == this._lightning.totalFrames - 1) {
      this._lightning.visible = false;
      this._lightning.gotoAndStop(this._lightning.totalFrames);
      this._bombo.visible = true;
      this._bombo.gotoAndPlay(1);
      this._groudMc.visible = true;
      this._groudMc.gotoAndPlay(1);
    }
    if (this._groudMc.currentFrame == this._groudMc.totalFrames - 1) {
      this._groudMc.visible = false;
      this._groudMc.gotoAndStop(this._groudMc.totalFrames);
      this.init();
      this.removeEventListener(Event.ENTER_FRAME, $m(this, "enterframeHander"));
    }
    if (this._bombo.currentFrame == this._bombo.totalFrames - 1) {
      this._bombo.visible = false;
      this._bombo.gotoAndStop(this._bombo.totalFrames);
    }
  }

  completedHander2(): void {
    if (!this._isLeft) {
      if (this._contArray[0].x == this._pointArray[0].x) {
        TweenLite.to(this._contArray[1], 0.5, { "x": this._startPointArr[1].x, "y": this._startPointArr[1].y });
      }
      else if (this._contArray[0].x == this._pointArray[2].x) {
        TweenLite.to(this._contArray[1], 0.5, { "x": this._startPointArr[0].x, "y": this._startPointArr[0].y });
      }
      else if (this._contArray[0].x == this._pointArray[1].x) {
        TweenLite.to(this._contArray[1], 0.5, { "x": this._startPointArr[2].x, "y": this._startPointArr[2].y });
      }
      return;
    }
    if (this._contArray[0].x == this._pointArray[0].x) {
      TweenLite.to(this._contArray[1], 0.5, { "x": this._startPointArr[2].x, "y": this._startPointArr[2].y });
    }
    else if (this._contArray[0].x == this._pointArray[1].x) {
      TweenLite.to(this._contArray[1], 0.5, { "x": this._startPointArr[0].x, "y": this._startPointArr[0].y });
    }
    else if (this._contArray[0].x == this._pointArray[2].x) {
      TweenLite.to(this._contArray[1], 0.5, { "x": this._startPointArr[1].x, "y": this._startPointArr[1].y });
    }
  }

  completedHander3(): void {
    if (!this._isLeft) {
      if (this._contArray[0].x == this._pointArray[0].x) {
        TweenLite.to(this._contArray[2], 0.5, { "x": this._startPointArr[2].x, "y": this._startPointArr[2].y });
      }
      else if (this._contArray[0].x == this._pointArray[2].x) {
        TweenLite.to(this._contArray[2], 0.5, { "x": this._startPointArr[1].x, "y": this._startPointArr[1].y });
      }
      else if (this._contArray[0].x == this._pointArray[1].x) {
        TweenLite.to(this._contArray[2], 0.5, { "x": this._startPointArr[0].x, "y": this._startPointArr[0].y });
      }
      return;
    }
    if (this._contArray[0].x == this._pointArray[0].x) {
      TweenLite.to(this._contArray[2], 0.5, { "x": this._startPointArr[0].x, "y": this._startPointArr[0].y });
    }
    else if (this._contArray[0].x == this._pointArray[1].x) {
      TweenLite.to(this._contArray[2], 0.5, { "x": this._startPointArr[1].x, "y": this._startPointArr[1].y });
    }
    else if (this._contArray[0].x == this._pointArray[2].x) {
      TweenLite.to(this._contArray[2], 0.5, { "x": this._startPointArr[2].x, "y": this._startPointArr[2].y });
    }
  }

  dispose(): void {
    var _loc1_: GemstoneContent = null;
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "enterframeHander"));
    if (this._lightning) {
      this._lightning.gotoAndStop(this._lightning.totalFrames);
    }
    ObjectUtils.disposeObject(this._lightning);
    this._lightning = null;
    if (this._bombo) {
      this._bombo.gotoAndStop(this._bombo.totalFrames);
    }
    ObjectUtils.disposeObject(this._bombo);
    this._bombo = null;
    if (this._groudMc) {
      this._groudMc.gotoAndStop(this._groudMc.totalFrames);
    }
    ObjectUtils.disposeObject(this._groudMc);
    this._groudMc = null;
    if (this._upGradeMc) {
      this._upGradeMc.gotoAndStop(this._upGradeMc.totalFrames);
    }
    ObjectUtils.disposeObject(this._upGradeMc);
    this._upGradeMc = null;
    for (_loc1_ of $each(this._contArray)) {
      if (_loc1_) {
        TweenLite.killTweensOf(_loc1_, true);
      }
      ObjectUtils.disposeObject(_loc1_);
    }
    this._contArray = null;
    this.staticDataList = null;
    this.curInfoList = null;
    this._info = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GemstoneCriView, "gemstone.views.GemstoneCriView", {
  implements: [Disposeable],
  fields(this: GemstoneCriView) {
    this.maxLevel ??= 0;
    this.data ??= null;
    this.staticDataList ??= null;
    this.place ??= 0;
    this._contArray ??= null;
    this._centerP ??= null;
    this._item ??= null;
    this._point1 ??= null;
    this._point2 ??= null;
    this._point3 ??= null;
    this._pointArray ??= null;
    this._startPointArr ??= null;
    this._funArray ??= null;
    this._func1 ??= null;
    this._func2 ??= null;
    this._func3 ??= null;
    this._lightning ??= null;
    this._bombo ??= null;
    this._groudMc ??= null;
    this._upGradeMc ??= null;
    this._isLeft = false;
    this._index ??= 0;
    this._minGemstone ??= null;
    this._midGemstone ??= null;
    this._maxGemstone ??= null;
    this._curItem ??= null;
    this.curIndex ??= 0;
    this.curInfo ??= null;
    this.curList ??= null;
    this._info ??= null;
    this._isAction ??= false;
    this.curInfoList ??= null;
    this.PRICE = 10;
    this.maxLevel = GemstoneManager.Instance.curMaxLevel;
    this._centerP = new Point(0, 0);
  },
  describe: "v:data:gemstone.info::GemstonInitInfo;v:staticDataList:__AS3__.vec::Vector.<gemstone.info::GemstoneStaticInfo>;v:place:int;v:curIndex:int;v:curInfo:gemstone.info::GemstListInfo;v:curList:__AS3__.vec::Vector.<gemstone.info::GemstListInfo>",
});
