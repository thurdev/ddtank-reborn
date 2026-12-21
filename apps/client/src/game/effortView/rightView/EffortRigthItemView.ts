// Gerado de `effortView/rightView/EffortRigthItemView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IListCell } from "../../com/pickgliss/ui/controls/cell/IListCell";
import { EffortScaleStrip } from "./EffortScaleStrip";
import { EffortIconView } from "./EffortIconView";
import { AchievementPointView } from "./AchievementPointView";
import { EffortCompleteIconView } from "../completeIcon/EffortCompleteIconView";
import { Point } from "@ddt/flash/geom/Point";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { ChatFormats } from "../../ddt/view/chat/ChatFormats";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { CaddyEvent } from "../../ddt/view/caddyII/CaddyEvent";
import { EffortRightHonorView } from "./EffortRightHonorView";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ChatData } from "../../ddt/view/chat/ChatData";
import { EffortRewardInfo } from "../../ddt/data/effort/EffortRewardInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { Helpers } from "../../ddt/utils/Helpers";
import type { EffortInfo } from "../../ddt/data/effort/EffortInfo";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextField } from "@ddt/flash/text/TextField";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { EffortQualificationInfo } from "../../ddt/data/effort/EffortQualificationInfo";
import type { Event } from "@ddt/flash/events/Event";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { List } from "../../com/pickgliss/ui/controls/list/List";
import type { DictionaryData } from "../../road7th/data/DictionaryData";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class EffortRigthItemView extends Sprite {
  declare _info: EffortInfo;
  declare _completeNextEffortArray: any[];
  declare _isSelect: boolean;
  declare _scaleStrip: EffortScaleStrip;
  declare _bg_01: ScaleBitmapImage;
  declare _bg_02: ScaleBitmapImage;
  declare _bg_03: ScaleBitmapImage;
  declare _effortIcon: EffortIconView;
  declare _maxHeight: number;
  declare _minHeight: number;
  declare _achievementPointView: AchievementPointView;
  declare _title: FilterFrameText;
  declare _titleII: FilterFrameText;
  declare _detail: FilterFrameText;
  declare _detailII: FilterFrameText;
  declare _honor: TextField;
  declare _honorII: TextField;
  declare _date: FilterFrameText;
  declare _iconContent: HBox;
  declare _iconArray: any[];

  static readonly EFFORT_ICON_POS: number = 5;
  static readonly SCALESTRIP_POS_OFSET: number = 10;
  static readonly MAX_HEIGHT: number = 110;
  static readonly MIN_HEIGHT: number = 90;
  static readonly BG03_MAX_HEIGHT_OFSET: number = 3;
  static readonly HONOR_POS_OFSET: number = 3;

  constructor() {
    super();
    $init(this);
    this.init();
    this.initText();
    this.initEvent();
  }

  init(): void {
    var _loc3_: EffortCompleteIconView = null;
    var _loc1_: Point = null;
    _loc3_ = null;
    this._bg_01 = ComponentFactory.Instance.creat("effortView.EffortRigthItemView.rightItemBg_01");
    this.addChild(this._bg_01);
    this._effortIcon = new EffortIconView();
    this._effortIcon.x = EffortRigthItemView.EFFORT_ICON_POS;
    this._effortIcon.y = EffortRigthItemView.EFFORT_ICON_POS;
    this.addChild(this._effortIcon);
    this._achievementPointView = new AchievementPointView();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("effortView.EffortRigthItemView.achievementPointViewPos");
    this._achievementPointView.x = _loc1_.x;
    this._achievementPointView.y = _loc1_.y;
    this.addChild(this._achievementPointView);
    this._bg_02 = ComponentFactory.Instance.creat("effortView.EffortRigthItemView.rightItemBg_02");
    this.addChild(this._bg_02);
    this._bg_03 = ComponentFactory.Instance.creat("effortView.EffortRigthItemView.rightItemBg_03");
    this.addChild(this._bg_03);
    this._scaleStrip = new EffortScaleStrip(0);
    this._scaleStrip.setButtonMode(false);
    this._scaleStrip.x = this._bg_01.width / 2 - this._scaleStrip.width / 2 + EffortRigthItemView.SCALESTRIP_POS_OFSET;
    this._scaleStrip.y = this._bg_01.height - this._scaleStrip.height + EffortRigthItemView.SCALESTRIP_POS_OFSET + 6;
    this._scaleStrip.visible = false;
    this.addChild(this._scaleStrip);
    this.buttonMode = true;
    this._iconContent = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortCompleteIconView.iconHBox");
    this.addChild(this._iconContent);
    this._iconArray = [];
    var _loc2_: number = 0;
    while (_loc2_ < 5) {
      _loc3_ = new EffortCompleteIconView();
      _loc3_.visible = false;
      this._iconArray.push(_loc3_);
      this._iconContent.addChild(_loc3_);
      _loc2_++;
    }
  }

  updateScaleStrip(): void {
    var _loc2_: EffortQualificationInfo = null;
    if (!this._info.CanHide || this._info.CompleteStateInfo || !EffortManager.Instance.isSelf) {
      this._scaleStrip.visible = false;
      return;
    }
    if (this._info.EffortQualificationList.length > 1) {
      return;
    }
    var _loc1_: number = 0;
    for (_loc2_ of $each(this._info.EffortQualificationList)) {
      _loc1_ = _loc2_.Condiction_Para2;
    }
    this._scaleStrip.setInfo(_loc1_);
    this._scaleStrip.currentVlaue = this.getQualificationValue(this._info.EffortQualificationList);
  }

  initMaxHeight(): void {
    if (EffortManager.Instance.isSelf) {
      if (this._info && this._info.CompleteStateInfo && this._info.IsOther) {
        this._info.maxHeight = EffortRigthItemView.MAX_HEIGHT;
      }
      else if (this._info) {
        this._info.maxHeight = EffortRigthItemView.MIN_HEIGHT;
      }
    }
    else if (this._info && EffortManager.Instance.tempEffortIsComplete(this._info.ID) && this._info.IsOther) {
      this._info.maxHeight = EffortRigthItemView.MAX_HEIGHT;
    }
    else if (this._info) {
      this._info.maxHeight = EffortRigthItemView.MIN_HEIGHT;
    }
  }

  initText(): void {
    this._title = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortRigthItemView.EffortRigthItemText_01");
    this.addChild(this._title);
    this._titleII = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortRigthItemView.EffortRigthItemText_02");
    this.addChild(this._titleII);
    this._detail = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortRigthItemView.EffortRigthItemText_03");
    this.addChild(this._detail);
    this._detailII = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortRigthItemView.EffortRigthItemText_04");
    this.addChild(this._detailII);
    this._honor = ComponentFactory.Instance.creatCustomObject("EffortRigthItemView.EffortRigthItemText_05I");
    this._honor.defaultTextFormat = ComponentFactory.Instance.model.getSet("EffortRightItemTextTF_01");
    this.addChild(this._honor);
    this._honorII = ComponentFactory.Instance.creatCustomObject("EffortRigthItemView.EffortRigthItemText_06I");
    this._honorII.defaultTextFormat = ComponentFactory.Instance.model.getSet("EffortRightItemTextTF_02");
    this.addChild(this._honorII);
    this._honor.styleSheet = this._honorII.styleSheet = ChatFormats.styleSheet;
    this._honor.filters = this._honorII.filters = [ComponentFactory.Instance.model.getSet("GF_7")];
    this._honor.selectable = this._honorII.selectable = false;
    this._date = ComponentFactory.Instance.creatComponentByStylename("effortView.EffortRigthItemView.EffortRigthItemText_07");
    this.addChild(this._date);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__rigthItemOver"));
    this.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__rigthItemOut"));
    this._honor.addEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
    this._honorII.addEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
  }

  __rigthItemOut(param1: Event): void {
    if (!this._info.isSelect) {
      this.setSelectState(true);
      this._bg_03.visible = false;
    }
  }

  __rigthItemOver(param1: Event): void {
    this.setSelectState(false);
    this._bg_03.visible = true;
  }

  __onTextClicked(param1: TextEvent): void {
    var _loc4_: Point = null;
    var _loc6_: any[] = null;
    var _loc7_: ItemTemplateInfo = null;
    SoundManager.instance.play("008");
    var _loc2_: any = {};
    var _loc3_: any[] = param1.text.split("|");
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_.length) {
      if (_loc3_[_loc5_].indexOf(":")) {
        _loc6_ = _loc3_[_loc5_].split(":");
        $dset(_loc2_, _loc6_[0], _loc6_[1]);
      }
      _loc5_++;
    }
    if (int(_loc2_.clicktype) == ChatFormats.CLICK_GOODS) {
      _loc4_ = this._honor.localToGlobal(new Point(this._honor.mouseX, this._honor.mouseY));
      _loc7_ = ItemManager.Instance.getTemplateById(_loc2_.templeteIDorItemID);
      _loc7_.BindType = _loc2_.isBind == "true" ? int(int(0)) : int(int(1));
      this._showLinkGoodsInfo(_loc7_, _loc4_);
    }
  }

  _showLinkGoodsInfo(param1: ItemTemplateInfo, param2: Point): void {
    var _loc3_: CaddyEvent = new CaddyEvent(EffortRightHonorView.GOODSCLICK);
    _loc3_.itemTemplateInfo = param1;
    _loc3_.point = param2;
    this.dispatchEvent(_loc3_);
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__rigthItemOver"));
    this.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__rigthItemOut"));
    this._honor.removeEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
    this._honorII.removeEventListener(TextEvent.LINK, $m(this, "__onTextClicked"));
    if (this._scaleStrip) {
      this._scaleStrip.dispose();
    }
    this._scaleStrip = null;
    if (this._bg_01) {
      this._bg_01.dispose();
    }
    this._bg_01 = null;
    if (this._bg_02) {
      this._bg_02.dispose();
    }
    this._bg_02 = null;
    if (this._bg_03) {
      this._bg_03.dispose();
    }
    this._bg_03 = null;
    if (this._effortIcon) {
      this._effortIcon.dispose();
    }
    this._effortIcon = null;
    if (this._achievementPointView) {
      this._achievementPointView.dispose();
    }
    this._achievementPointView = null;
    if (this._title) {
      this._title.dispose();
    }
    this._title = null;
    if (this._titleII) {
      this._titleII.dispose();
    }
    this._titleII = null;
    if (this._detail) {
      this._detail.dispose();
    }
    this._detail = null;
    if (this._detailII) {
      this._detailII.dispose();
    }
    this._detailII = null;
    if (this._honor) {
      ObjectUtils.disposeObject(this._honor);
    }
    this._honor = null;
    if (this._honorII) {
      ObjectUtils.disposeObject(this._honorII);
    }
    this._honorII = null;
    if (this._date) {
      this._date.dispose();
    }
    this._date = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

  updateSize(): void {
    if (this._info.isSelect) {
      this._bg_01.height = this._info.maxHeight;
      this._bg_02.height = this._info.maxHeight;
      this._bg_03.height = this._info.maxHeight - EffortRigthItemView.BG03_MAX_HEIGHT_OFSET;
    }
    else {
      this._bg_01.height = this._info.minHeight;
      this._bg_02.height = this._info.minHeight;
      this._bg_03.height = this._info.minHeight - EffortRigthItemView.BG03_MAX_HEIGHT_OFSET;
    }
    this.updateDisplayObjectPos();
  }

  update(): void {
    this.initMaxHeight();
    this.updateSelectState();
    this.updateComponent();
    this.updateDisplayObjectPos();
    this.updateCompleteNextEffortIcon();
  }

  updateCompleteNextEffortIcon(): void {
    if (EffortManager.Instance.isSelf) {
      this.updateSelfCompleteNextEffortIcon();
    }
    else {
      this.updateOtherCompleteNextEffortIcon();
    }
    this._iconContent.y = this._bg_01.x + this._bg_01.height - this._iconContent.height - 8;
  }

  updateSelfCompleteNextEffortIcon(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this._info.isSelect) {
      _loc1_ = 0;
      while (_loc1_ < 5) {
        ($as(this._iconArray[_loc1_], EffortCompleteIconView)).visible = false;
        _loc1_++;
      }
      if (!this._info.IsOther) {
        return;
      }
      this._completeNextEffortArray = [];
      this._completeNextEffortArray = EffortManager.Instance.getCompleteNextEffort(EffortManager.Instance.getTopEffort(this._info));
      if (!this._completeNextEffortArray[0]) {
        return;
      }
      _loc2_ = 0;
      while (_loc2_ < this._completeNextEffortArray.length) {
        ($as(this._iconArray[_loc2_], EffortCompleteIconView)).setInfo(this._completeNextEffortArray[_loc2_]);
        ($as(this._iconArray[_loc2_], EffortCompleteIconView)).visible = true;
        _loc2_++;
      }
    }
    else {
      _loc3_ = 0;
      while (_loc3_ < 5) {
        ($as(this._iconArray[_loc3_], EffortCompleteIconView)).visible = false;
        _loc3_++;
      }
    }
  }

  updateOtherCompleteNextEffortIcon(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this._info.isSelect) {
      _loc1_ = 0;
      while (_loc1_ < 5) {
        ($as(this._iconArray[_loc1_], EffortCompleteIconView)).visible = false;
        _loc1_++;
      }
      if (!this._info.IsOther) {
        return;
      }
      this._completeNextEffortArray = [];
      this._completeNextEffortArray = EffortManager.Instance.getTempCompleteNextEffort(EffortManager.Instance.getTempTopEffort(this._info));
      if (!this._completeNextEffortArray[0]) {
        return;
      }
      _loc2_ = 0;
      while (_loc2_ < this._completeNextEffortArray.length) {
        ($as(this._iconArray[_loc2_], EffortCompleteIconView)).setInfo(this._completeNextEffortArray[_loc2_]);
        ($as(this._iconArray[_loc2_], EffortCompleteIconView)).visible = true;
        _loc2_++;
      }
    }
    else {
      _loc3_ = 0;
      while (_loc3_ < 5) {
        ($as(this._iconArray[_loc3_], EffortCompleteIconView)).visible = false;
        _loc3_++;
      }
    }
  }

  updateComponent(): void {
    this._title.text = this._titleII.text = EffortManager.Instance.splitTitle(this._info.Title);
    this._detail.text = this._detailII.text = this._info.Detail;
    var _loc1_: Date = new Date();
    if (this._info.CompleteStateInfo) {
      _loc1_ = this._info.CompleteStateInfo.CompletedDate;
    }
    if (this._info.CompleteStateInfo && EffortManager.Instance.isSelf) {
      this._date.text = String(_loc1_.fullYear) + "/" + String(_loc1_.month + 1) + "/" + String(_loc1_.date);
    }
    else {
      this._date.text = "";
    }
    this._effortIcon.iconUrl = String(this._info.picId);
    this._achievementPointView.value = this._info.AchievementPoint;
    this.updateScaleStrip();
  }

  updateSelectState(): void {
    if (this._info.isSelect) {
      this.setSelectState(false);
      this._bg_01.height = this._info.maxHeight;
      this._bg_02.height = this._info.maxHeight;
      this._bg_03.height = this._info.maxHeight - EffortRigthItemView.BG03_MAX_HEIGHT_OFSET;
      if (this._scaleStrip && this._info.CanHide && !this._info.CompleteStateInfo && EffortManager.Instance.isSelf) {
        this._scaleStrip.visible = true;
      }
      this._bg_03.visible = true;
    }
    else {
      this.setSelectState(true);
      this._bg_01.height = this._info.minHeight;
      this._bg_02.height = this._info.minHeight;
      this._bg_03.height = this._info.minHeight - EffortRigthItemView.BG03_MAX_HEIGHT_OFSET;
      if (this._scaleStrip && this._info.CanHide && EffortManager.Instance.isSelf) {
        this._scaleStrip.visible = false;
      }
      this._bg_03.visible = false;
    }
  }

  updateDisplayObjectPos(): void {
    if (this._scaleStrip) {
      if (this._honor.text == "") {
        this._scaleStrip.y = this._bg_01.height - this._scaleStrip.height + EffortRigthItemView.HONOR_POS_OFSET;
      }
      else {
        this._scaleStrip.y = this._bg_01.height - this._scaleStrip.height - this._honor.height + EffortRigthItemView.SCALESTRIP_POS_OFSET + 6;
        this._honor.y = this._bg_01.height - this._honor.height - EffortRigthItemView.HONOR_POS_OFSET;
        this._honorII.y = this._honor.y;
      }
    }
  }

  honorName(): void {
    var _loc1_: ChatData = null;
    var _loc2_: number = 0;
    var _loc3_: string = null;
    var _loc4_: number = 0;
    var _loc5_: ItemTemplateInfo = null;
    var _loc6_: string = null;
    if (this._info && this._info.effortRewardArray) {
      _loc1_ = new ChatData();
      _loc2_ = 0;
      while (_loc2_ < this._info.effortRewardArray.length) {
        if (($as(this._info.effortRewardArray[_loc2_], EffortRewardInfo)).RewardType == 1) {
          _loc1_.htmlMessage = LanguageMgr.GetTranslation("tank.view.effort.EffortRigthItemView.honorName") + EffortManager.Instance.splitTitle(($as(this._info.effortRewardArray[_loc2_], EffortRewardInfo)).RewardPara) + LanguageMgr.GetTranslation("tank.view.effort.EffortRigthItemView.honorNameII");
        }
        else if (($as(this._info.effortRewardArray[_loc2_], EffortRewardInfo)).RewardType == 3) {
          _loc1_.htmlMessage += LanguageMgr.GetTranslation("tank.view.effort.EffortRigthItemView.honorNameIII");
          _loc4_ = int(EffortManager.Instance.splitTitle(($as(this._info.effortRewardArray[_loc2_], EffortRewardInfo)).RewardPara));
          _loc5_ = ItemManager.Instance.getTemplateById(_loc4_);
          _loc6_ = ChatFormats.creatGoodTag("[" + _loc5_.Name + "]", ChatFormats.CLICK_GOODS, _loc5_.TemplateID, _loc5_.Quality, true, _loc1_);
          _loc1_.htmlMessage += _loc6_;
        }
        _loc2_++;
      }
      _loc3_ = "";
      _loc3_ += Helpers.deCodeString(_loc1_.htmlMessage);
      this._honor.htmlText = "<a>" + _loc3_ + "</a>";
      this._honorII.htmlText = "<a>" + _loc3_ + "</a>";
    }
    else {
      this._honor.text = "";
      this._honorII.text = "";
      this._honor.visible = true;
      this._honor.visible = true;
    }
  }

  getQualificationValue(param1: DictionaryData): number {
    var _loc2_: EffortQualificationInfo = null;
    var _loc3_: number = 0;
    var _loc4_: any = param1;
    for (_loc2_ of $each(_loc4_)) {
      if (_loc2_.Condiction_Para2 > _loc2_.para2_currentValue) {
        return _loc2_.para2_currentValue;
      }
      return _loc2_.Condiction_Para2;
    }
    return 0;
  }

  setSelectState(param1: boolean): void {
    if (EffortManager.Instance.isSelf) {
      if (param1) {
        if (!this._info.CompleteStateInfo) {
          this.setTextVisible(false);
          this._bg_02.visible = true;
        }
        else {
          this.setTextVisible(true);
          this._bg_02.visible = false;
        }
      }
      else if (!this._info.CompleteStateInfo) {
        this.setTextVisible(false);
        this._bg_02.visible = true;
      }
      else {
        this.setTextVisible(true);
        this._bg_02.visible = false;
      }
    }
    else if (param1) {
      if (!EffortManager.Instance.tempEffortIsComplete(this._info.ID)) {
        this.setTextVisible(false);
        this._bg_02.visible = true;
      }
      else {
        this.setTextVisible(true);
        this._bg_02.visible = false;
      }
    }
    else if (!EffortManager.Instance.tempEffortIsComplete(this._info.ID)) {
      this.setTextVisible(false);
      this._bg_02.visible = true;
    }
    else {
      this.setTextVisible(true);
      this._bg_02.visible = false;
    }
  }

  setTextVisible(param1: boolean): void {
    this._title.visible = param1;
    this._detail.visible = param1;
    this._honor.visible = param1;
    this._titleII.visible = !param1;
    this._detailII.visible = !param1;
    this._honorII.visible = !param1;
    if (this._honor.htmlText == "") {
      this._honor.visible = false;
    }
    if (this._honorII.htmlText == "") {
      this._honorII.visible = false;
    }
  }

  getCellValue(): any {
    return this._info;
  }

  setCellValue(param1: any): void {
    this._info = param1;
    this.update();
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

}
$class(EffortRigthItemView, "effortView.rightView.EffortRigthItemView", {
  implements: [Disposeable, IListCell],
  fields(this: EffortRigthItemView) {
    this._info ??= null;
    this._completeNextEffortArray ??= null;
    this._isSelect ??= false;
    this._scaleStrip ??= null;
    this._bg_01 ??= null;
    this._bg_02 ??= null;
    this._bg_03 ??= null;
    this._effortIcon ??= null;
    this._maxHeight ??= 0;
    this._minHeight ??= 0;
    this._achievementPointView ??= null;
    this._title ??= null;
    this._titleII ??= null;
    this._detail ??= null;
    this._detailII ??= null;
    this._honor ??= null;
    this._honorII ??= null;
    this._date ??= null;
    this._iconContent ??= null;
    this._iconArray ??= null;
  },
});
