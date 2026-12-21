// Gerado de `totem/view/TotemLeftWindowView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { TotemLeftWindowTotemCell } from "./TotemLeftWindowTotemCell";
import { Shape } from "@ddt/flash/display/Shape";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { TotemLeftWindowOpenCartoonView } from "./TotemLeftWindowOpenCartoonView";
import { TotemLeftWindowPropertyTxtView } from "./TotemLeftWindowPropertyTxtView";
import { TotemPointTipView } from "./TotemPointTipView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BitmapFilterQuality } from "@ddt/flash/filters/BitmapFilterQuality";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { TotemManager } from "../TotemManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { TotemSignTxtCell } from "./TotemSignTxtCell";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { TotemActProConfirmFrame } from "./TotemActProConfirmFrame";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { Point } from "@ddt/flash/geom/Point";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { TotemLeftWindowChapterIcon } from "./TotemLeftWindowChapterIcon";
import type { TotemDataVo } from "../data/TotemDataVo";

export class TotemLeftWindowView extends Sprite {
  declare _bg: Bitmap;
  declare _bgList: Bitmap[];
  declare _totemPointBgList: BitmapData[];
  declare _totemPointIconList: BitmapData[];
  declare _totemPointSprite: Sprite;
  declare _totemPointList: TotemLeftWindowTotemCell[];
  declare _curCanClickPointLocation: number;
  declare _totemPointLocationList: any[];
  declare _windowBorder: Bitmap;
  declare _lineShape: Shape;
  declare _lightGlowFilter: GlowFilter;
  declare _grayGlowFilter: ColorMatrixFilter;
  declare _openCartoonSprite: TotemLeftWindowOpenCartoonView;
  declare _propertyTxtSprite: TotemLeftWindowPropertyTxtView;
  declare _tipView: TotemPointTipView;
  declare _chapterIcon: TotemLeftWindowChapterIcon;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    var _loc1_: number = 0;
    this._windowBorder = ComponentFactory.Instance.creatBitmap("asset.totem.leftView.windowBorder");
    this._windowBorder.smoothing = true;
    this.addChild(this._windowBorder);
    this._bgList = [];
    _loc1_ = 1;
    while (_loc1_ <= 5) {
      this._bgList.push(ComponentFactory.Instance.creatBitmap("asset.totem.leftView.windowBg" + _loc1_));
      _loc1_++;
    }
    this._totemPointBgList = [];
    _loc1_ = 1;
    while (_loc1_ <= 5) {
      this._totemPointBgList.push(ComponentFactory.Instance.creatBitmapData("asset.totem.totemPointBg" + _loc1_));
      _loc1_++;
    }
    this._totemPointIconList = [];
    _loc1_ = 1;
    while (_loc1_ <= 7) {
      this._totemPointIconList.push(ComponentFactory.Instance.creatBitmapData("asset.totem.totemPointIcon" + _loc1_));
      _loc1_++;
    }
    this._openCartoonSprite = new TotemLeftWindowOpenCartoonView(this._totemPointLocationList, $m(this, "refreshGlowFilter"), $m(this, "refreshTotemPoint"));
    this._propertyTxtSprite = new TotemLeftWindowPropertyTxtView();
    this._lineShape = new Shape();
    this.addChild(this._lineShape);
    this._lightGlowFilter = new GlowFilter(52479, 1, 20, 20, 2, BitmapFilterQuality.MEDIUM);
    this._grayGlowFilter = new ColorMatrixFilter([0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0.3, 0.59, 0.11, 0, 0, 0, 0, 0, 1, 0]);
    this._tipView = new TotemPointTipView();
    this._tipView.visible = false;
    LayerManager.Instance.addToLayer(this._tipView, LayerManager.GAME_TOP_LAYER);
    this._chapterIcon = ComponentFactory.Instance.creatCustomObject("totem.totemChapterIcon");
  }

  refreshView(param1: TotemDataVo, param2: Function = null): void {
    this._openCartoonSprite.refreshView(param1, param2);
  }

  openFailHandler(param1: TotemDataVo): void {
    this._openCartoonSprite.failRefreshView(param1, $m(this, "enableCurCanClickBtn"));
  }

  enableCurCanClickBtn(): void {
    if (this._curCanClickPointLocation != 0 && this._totemPointList) {
      this._totemPointList[this._curCanClickPointLocation - 1].mouseChildren = true;
      this._totemPointList[this._curCanClickPointLocation - 1].mouseEnabled = true;
    }
  }

  disenableCurCanClickBtn(): void {
    if (this._curCanClickPointLocation != 0 && this._totemPointList) {
      this._totemPointList[this._curCanClickPointLocation - 1].mouseChildren = false;
      this._totemPointList[this._curCanClickPointLocation - 1].mouseEnabled = false;
    }
  }

  show(param1: number, param2: TotemDataVo, param3: boolean): void {
    param1 |= 0;
    if (param1 == 0) {
      param1 = 1;
    }
    if (this._bg) {
      this.removeChild(this._bg);
    }
    this._bg = this._bgList[param1 - 1];
    this.addChildAt(this._bg, 0);
    this.drawLine(param1, param2, param3);
    this.addTotemPoint(this._totemPointLocationList[param1 - 1], param1, param2, param3);
    this.addChild(this._openCartoonSprite);
    this.addChild(this._propertyTxtSprite);
    this.addChild(this._chapterIcon);
    this._chapterIcon.show(param1);
  }

  addTotemPoint(param1: any[], param2: number, param3: TotemDataVo, param4: boolean): void {
    param2 |= 0;
    var _loc6_: number = 0;
    var _loc5_: TotemLeftWindowTotemCell = null;
    _loc6_ = 0;
    _loc5_ = null;
    _loc6_ = 0;
    var _loc7_: TotemLeftWindowTotemCell = null;
    var _loc8_: Bitmap = null;
    var _loc9_: Bitmap = null;
    _loc5_ = null;
    if (this._totemPointSprite) {
      if (this._curCanClickPointLocation != 0 && this._totemPointList) {
        this._totemPointList[this._curCanClickPointLocation - 1].useHandCursor = false;
        this._totemPointList[this._curCanClickPointLocation - 1].removeEventListener(MouseEvent.CLICK, $m(this, "openTotem"));
        this._totemPointList[this._curCanClickPointLocation - 1].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "showTip"));
        this._totemPointList[this._curCanClickPointLocation - 1].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "hideTip"));
        this._curCanClickPointLocation = 0;
      }
      if (this._totemPointSprite.parent) {
        this._totemPointSprite.parent.removeChild(this._totemPointSprite);
      }
      this._totemPointSprite = null;
    }
    if (this._totemPointList) {
      for (_loc7_ of $each(this._totemPointList)) {
        _loc7_.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "showTip"));
        _loc7_.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "hideTip"));
        ObjectUtils.disposeObject(_loc7_);
      }
      this._totemPointList = null;
    }
    this._totemPointSprite = new Sprite();
    this._totemPointList = [];
    var _loc10_: BitmapData = this._totemPointBgList[param2 - 1];
    var _loc11_: number = param1.length;
    _loc6_ = 0;
    while (_loc6_ < _loc11_) {
      _loc8_ = new Bitmap(_loc10_, "auto", true);
      _loc9_ = new Bitmap(this._totemPointIconList[_loc6_], "auto", true);
      _loc5_ = new TotemLeftWindowTotemCell(_loc8_, _loc9_);
      _loc5_.x = param1[_loc6_].x - 46;
      _loc5_.y = param1[_loc6_].y - 53;
      _loc5_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "showTip"), false, 0, true);
      _loc5_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "hideTip"), false, 0, true);
      _loc5_.index = _loc6_ + 1;
      _loc5_.isCurCanClick = false;
      this._totemPointSprite.addChild(_loc5_);
      this._totemPointList.push(_loc5_);
      _loc6_++;
    }
    this._propertyTxtSprite.show(param1);
    this.refreshTotemPoint(param2, param3, param4);
    this.addChild(this._totemPointSprite);
  }

  refreshGlowFilter(param1: number, param2: TotemDataVo): void {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = this._totemPointList.length;
    _loc3_ = 0;
    while (_loc3_ < _loc4_) {
      if (!param2 || param1 < param2.Page || _loc3_ + 1 < param2.Location) {
        this._totemPointList[_loc3_].setBgIconSpriteFilter([this._lightGlowFilter]);
        this._totemPointList[_loc3_].isHasLighted = true;
      }
      else {
        this._totemPointList[_loc3_].setBgIconSpriteFilter([this._grayGlowFilter]);
        this._totemPointList[_loc3_].isHasLighted = false;
      }
      _loc3_++;
    }
  }

  refreshTotemPoint(param1: number, param2: TotemDataVo, param3: boolean): void {
    param1 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    _loc4_ = 0;
    _loc5_ = 0;
    this.drawLine(param1, param2, param3);
    this.refreshGlowFilter(param1, param2);
    if (this._curCanClickPointLocation != 0) {
      _loc4_ = this._curCanClickPointLocation - 1;
      this._totemPointList[_loc4_].dimOutHalo();
      this._totemPointList[_loc4_].hideLigthCross();
      this._totemPointList[_loc4_].removeEventListener(MouseEvent.CLICK, $m(this, "openTotem"));
      this._totemPointList[_loc4_].useHandCursor = false;
      this._totemPointList[_loc4_].buttonMode = false;
      this._totemPointList[_loc4_].mouseChildren = true;
      this._totemPointList[_loc4_].mouseEnabled = true;
      this._totemPointList[_loc4_].isCurCanClick = false;
      this._curCanClickPointLocation = 0;
    }
    if (param3 && param2 && param1 == param2.Page) {
      _loc5_ = param2.Location - 1;
      this._totemPointList[_loc5_].brightenHalo();
      this._totemPointList[_loc5_].showLigthCross();
      this._totemPointList[_loc5_].useHandCursor = true;
      this._totemPointList[_loc5_].buttonMode = true;
      this._totemPointList[_loc5_].mouseChildren = true;
      this._totemPointList[_loc5_].mouseEnabled = true;
      this._totemPointList[_loc5_].addEventListener(MouseEvent.CLICK, $m(this, "openTotem"), false, 0, true);
      this._totemPointList[_loc5_].isCurCanClick = true;
      this._curCanClickPointLocation = param2.Location;
    }
    if (!param2 || param1 < param2.Page) {
      _loc6_ = param1 * 10;
    }
    else {
      _loc6_ = (param1 - 1) * 10 + param2.Layers;
    }
    this._propertyTxtSprite.refreshLayer(_loc6_);
    var _loc7_: number = this._totemPointList.length;
    var _loc8_: number = 0;
    while (_loc8_ < _loc7_) {
      this._totemPointList[_loc8_].level = _loc6_;
      _loc8_++;
    }
  }

  scalePropertyTxtSprite(param1: number): void {
    param1 = +param1;
    if (this._propertyTxtSprite) {
      this._propertyTxtSprite.scaleTxt(param1);
    }
  }

  openTotem(param1: MouseEvent): void {
    var _loc2_: number = NaN;
    var _loc3_: number = NaN;
    var _loc4_: BaseAlerFrame = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc5_: TotemDataVo = TotemManager.instance.getNextInfoById(PlayerManager.Instance.Self.totemId);
    var _loc6_: number = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(TotemSignTxtCell.TOTEM_SIGN, true);
    _loc3_ = Math.round(_loc5_.ConsumeExp * (ServerConfigManager.instance.totemSignDiscount / 100));
    if (_loc6_ > _loc3_) {
      _loc6_ = int(_loc3_);
    }
    if (PlayerManager.Instance.Self.myHonor < _loc5_.ConsumeHonor || PlayerManager.Instance.Self.Money + _loc6_ < _loc5_.ConsumeExp) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.totem.honorOrExpUnenough"));
      return;
    }
    if (TotemManager.instance.isSelectedActPro) {
      if (TotemManager.instance.isDonotPromptActPro) {
        if (_loc5_.Random < 100 && TotemManager.instance.isBindInNoPrompt && PlayerManager.Instance.Self.Gift < 1000) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortiaBattle.buy.noEnoughBindMoneyTxt"));
          TotemManager.instance.isDonotPromptActPro = false;
        }
        else {
          if (!(_loc5_.Random < 100 && !TotemManager.instance.isBindInNoPrompt && PlayerManager.Instance.Self.Money < 1000)) {
            this.doOpenOneTotem(TotemManager.instance.isBindInNoPrompt);
            return;
          }
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortiaBattle.buy.noEnoughMoneyTxt"));
          TotemManager.instance.isDonotPromptActPro = false;
        }
      }
      _loc4_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("ddt.totem.activateProtectTipTxt2"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.BLCAK_BLOCKGOUND, null, "TotemActProConfirmFrame", 30, true);
      _loc4_.moveEnable = false;
      _loc4_.addEventListener(FrameEvent.RESPONSE, $m(this, "__openOneTotemConfirm"), false, 0, true);
    }
    else {
      this.doOpenOneTotem(false);
    }
  }

  __openOneTotemConfirm(param1: FrameEvent): void {
    var _loc2_: TotemDataVo = null;
    SoundManager.instance.play("008");
    var _loc3_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc3_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__openOneTotemConfirm"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      _loc2_ = TotemManager.instance.getNextInfoById(PlayerManager.Instance.Self.totemId);
      if (_loc2_.Random < 100 && _loc3_.isBand && PlayerManager.Instance.Self.Gift < 1000) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortiaBattle.buy.noEnoughBindMoneyTxt"));
        return;
      }
      if (_loc2_.Random < 100 && !_loc3_.isBand && PlayerManager.Instance.Self.Money < 1000) {
        LeavePageManager.showFillFrame();
        return;
      }
      if (($as(_loc3_, TotemActProConfirmFrame)).isNoPrompt) {
        TotemManager.instance.isDonotPromptActPro = true;
        TotemManager.instance.isBindInNoPrompt = _loc3_.isBand;
      }
      this.doOpenOneTotem(_loc3_.isBand);
    }
  }

  doOpenOneTotem(param1: boolean): void {
    this.disenableCurCanClickBtn();
    SocketManager.Instance.out.sendOpenOneTotem(TotemManager.instance.isSelectedActPro, param1);
  }

  showTip(param1: MouseEvent): void {
    var _loc2_: TotemLeftWindowTotemCell = null;
    var _loc3_: Point = null;
    _loc2_ = $as(param1.currentTarget, TotemLeftWindowTotemCell);
    _loc3_ = this.localToGlobal(new Point(_loc2_.x + _loc2_.bgIconWidth + 10, _loc2_.y));
    this._tipView.x = _loc3_.x;
    this._tipView.y = _loc3_.y;
    var _loc4_: TotemDataVo = TotemManager.instance.getCurInfoByLevel((_loc2_.level - 1) * 7 + _loc2_.index);
    this._tipView.show(_loc4_, _loc2_.isCurCanClick, _loc2_.isHasLighted);
    this._tipView.visible = true;
  }

  hideTip(param1: MouseEvent): void {
    this._tipView.visible = false;
  }

  drawTestPoint(): void {
    var _loc1_: number = 0;
    var _loc2_: Shape = new Shape();
    var _loc3_: number = 1;
    while (_loc3_ <= 7) {
      _loc1_ = 1;
      while (_loc1_ <= 10) {
        _loc2_.graphics.beginFill(16711680, 0.6);
        _loc2_.graphics.drawCircle(_loc1_ * 50, _loc3_ * 50, 10);
        _loc2_.graphics.endFill();
        _loc1_++;
      }
      _loc3_++;
    }
    this.addChild(_loc2_);
  }

  drawLine(param1: number, param2: TotemDataVo, param3: boolean): void {
    param1 |= 0;
    this._lineShape.graphics.clear();
    var _loc4_: any[] = this._totemPointLocationList[param1 - 1];
    var _loc5_: number = 0;
    if (!param2 || param1 < param2.Page) {
      _loc5_ = _loc4_.length;
    }
    else if (param3) {
      _loc5_ = param2.Location;
    }
    else {
      _loc5_ = param2.Location;
    }
    this._lineShape.graphics.lineStyle(2.7, 4321279, 0.2);
    this._lineShape.graphics.moveTo(_loc4_[0].x, _loc4_[0].y);
    var _loc6_: number = 1;
    while (_loc6_ < _loc5_) {
      this._lineShape.graphics.lineTo(_loc4_[_loc6_].x, _loc4_[_loc6_].y);
      _loc6_++;
    }
    this._lineShape.filters = [new GlowFilter(65532, 1, 8, 8)];
  }

  dispose(): void {
    var _loc1_: BitmapData = null;
    var _loc2_: BitmapData = null;
    var _loc3_: TotemLeftWindowTotemCell = null;
    ObjectUtils.disposeAllChildren(this);
    for (_loc1_ of $each(this._totemPointBgList)) {
      _loc1_.dispose();
    }
    this._totemPointBgList = null;
    for (_loc2_ of $each(this._totemPointIconList)) {
      _loc2_.dispose();
    }
    this._totemPointIconList = null;
    this._totemPointSprite = null;
    if (this._curCanClickPointLocation != 0 && this._totemPointList) {
      this._totemPointList[this._curCanClickPointLocation - 1].useHandCursor = false;
      this._totemPointList[this._curCanClickPointLocation - 1].removeEventListener(MouseEvent.CLICK, $m(this, "openTotem"));
      this._curCanClickPointLocation = 0;
    }
    if (this._totemPointList) {
      for (_loc3_ of $each(this._totemPointList)) {
        _loc3_.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "showTip"));
        _loc3_.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "hideTip"));
        ObjectUtils.disposeObject(_loc3_);
      }
    }
    this._totemPointList = null;
    this._lineShape = null;
    this._lightGlowFilter = null;
    this._grayGlowFilter = null;
    this._bg = null;
    this._bgList = null;
    this._windowBorder = null;
    this._propertyTxtSprite = null;
    ObjectUtils.disposeObject(this._tipView);
    this._tipView = null;
    ObjectUtils.disposeObject(this._openCartoonSprite);
    this._openCartoonSprite = null;
    ObjectUtils.disposeObject(this._chapterIcon);
    this._chapterIcon = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemLeftWindowView, "totem.view.TotemLeftWindowView", {
  implements: [Disposeable],
  fields(this: TotemLeftWindowView) {
    this._bg ??= null;
    this._bgList ??= null;
    this._totemPointBgList ??= null;
    this._totemPointIconList ??= null;
    this._totemPointSprite ??= null;
    this._totemPointList ??= null;
    this._curCanClickPointLocation ??= 0;
    this._totemPointLocationList ??= null;
    this._windowBorder ??= null;
    this._lineShape ??= null;
    this._lightGlowFilter ??= null;
    this._grayGlowFilter ??= null;
    this._openCartoonSprite ??= null;
    this._propertyTxtSprite ??= null;
    this._tipView ??= null;
    this._chapterIcon ??= null;
    this._totemPointLocationList = [[{ "x": 300, "y": 300 }, { "x": 100, "y": 300 }, { "x": 100, "y": 100 }, { "x": 200, "y": 200 }, { "x": 300, "y": 100 }, { "x": 450, "y": 150 }, { "x": 450, "y": 300 }], [{ "x": 100, "y": 100 }, { "x": 100, "y": 300 }, { "x": 200, "y": 200 }, { "x": 300, "y": 300 }, { "x": 450, "y": 300 }, { "x": 450, "y": 150 }, { "x": 300, "y": 100 }], [{ "x": 100, "y": 200 }, { "x": 150, "y": 100 }, { "x": 250, "y": 200 }, { "x": 150, "y": 300 }, { "x": 350, "y": 300 }, { "x": 450, "y": 200 }, { "x": 350, "y": 100 }], [{ "x": 100, "y": 300 }, { "x": 100, "y": 100 }, { "x": 250, "y": 150 }, { "x": 250, "y": 300 }, { "x": 400, "y": 300 }, { "x": 450, "y": 200 }, { "x": 350, "y": 100 }], [{ "x": 300, "y": 300 }, { "x": 200, "y": 200 }, { "x": 100, "y": 300 }, { "x": 100, "y": 100 }, { "x": 300, "y": 100 }, { "x": 450, "y": 300 }, { "x": 450, "y": 150 }]];
  },
});
