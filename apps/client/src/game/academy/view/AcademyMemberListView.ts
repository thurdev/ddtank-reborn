// Gerado de `academy/view/AcademyMemberListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AcademyMemberItem } from "./AcademyMemberItem";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { AcademyManager } from "../../ddt/manager/AcademyManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AcademyEvent } from "../AcademyEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AcademyFrameManager } from "../../ddt/manager/AcademyFrameManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { MovieImage } from "../../com/pickgliss/ui/image/MovieImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { AcademyController } from "../AcademyController";
import type { Event } from "@ddt/flash/events/Event";
import type { AcademyPlayerInfo } from "../../ddt/data/player/AcademyPlayerInfo";

export class AcademyMemberListView extends Sprite {
  declare _rightBg: Scale9CornerImage;
  declare _rightViewBg: MovieImage;
  declare _searchBG: Bitmap;
  declare _masterTitle: Bitmap;
  declare _apprenticeTitle: Bitmap;
  declare _searchBtn: SimpleBitmapButton;
  declare _preBtn: SimpleBitmapButton;
  declare _nextBtn: SimpleBitmapButton;
  declare _takeMasterBtn: SimpleBitmapButton;
  declare _freeBtn: BaseButton;
  declare _pageTxt: FilterFrameText;
  declare _searchTxt: TextInput;
  declare _items: AcademyMemberItem[];
  declare _list: VBox;
  declare _controller: AcademyController;
  declare _currentPage: number;
  declare _selectedItem: AcademyMemberItem;
  declare _takeStudentBtn: BaseButton;
  declare _isShowSearchInfo: boolean;
  declare _timer: Timer;

  static readonly ITEM_NUM: number = 12;

  constructor(param1: AcademyController) {
    super();
    $init(this);
    this._controller = param1;
    this.init();
    this.initEvent();
  }

  init(): void {
    this._rightBg = ComponentFactory.Instance.creatComponentByStylename("asset.AcademyPlayerPanel.rightBg");
    this.addChild(this._rightBg);
    this._rightViewBg = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.ListBg");
    this.addChild(this._rightViewBg);
    this._masterTitle = ComponentFactory.Instance.creatBitmap("asset.academy.MasterTitleAsset");
    this.addChild(this._masterTitle);
    this._apprenticeTitle = ComponentFactory.Instance.creatBitmap("asset.academy.ApprenticeTitleAsset");
    this.addChild(this._apprenticeTitle);
    this._searchBG = ComponentFactory.Instance.creatBitmap("asset.academy.search_bgAsset");
    this.addChild(this._searchBG);
    this._pageTxt = ComponentFactory.Instance.creat("academy.AcademyMemberListView.page");
    this.addChild(this._pageTxt);
    this._searchBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.searchBtn");
    this.addChild(this._searchBtn);
    this._preBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.preBtn");
    this.addChild(this._preBtn);
    this._nextBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.nextBtn");
    this.addChild(this._nextBtn);
    this._takeStudentBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.takeStudentBtn");
    this.addChild(this._takeStudentBtn);
    this._takeMasterBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.takeMasterBtn");
    this.addChild(this._takeMasterBtn);
    this._freeBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.freeBtn");
    this.addChild(this._freeBtn);
    this._searchTxt = ComponentFactory.Instance.creat("academy.AcademyMemberListView.searchText");
    this._searchTxt.text = LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt");
    this.addChild(this._searchTxt);
    this._list = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyMemberListView.List");
    this.addChild(this._list);
    this.creatItems();
    this._controller.model.state = PlayerManager.Instance.Self.Grade >= AcademyManager.ACADEMY_LEVEL_MIN ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this._timer = new Timer(500, 1);
  }

  initEvent(): void {
    this._takeMasterBtn.addEventListener(MouseEvent.CLICK, $m(this, "__takeMasterClick"));
    this._takeStudentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__takeStudentClick"));
    this._searchBtn.addEventListener(MouseEvent.CLICK, $m(this, "__searchBtnClick"));
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._freeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__freeBtnClick"));
    this._controller.addEventListener(AcademyEvent.ACADEMY_UPDATE_LIST, $m(this, "__updateList"));
    this._searchTxt.addEventListener(MouseEvent.CLICK, $m(this, "__searchTxtClick"));
    AcademyManager.Instance.addEventListener(AcademyManager.SELF_DESCRIBE, $m(this, "__selfDescribe"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__register"));
  }

  removeEvent(): void {
    this._takeMasterBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__takeMasterClick"));
    this._takeStudentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__takeStudentClick"));
    this._searchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__searchBtnClick"));
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._freeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__freeBtnClick"));
    this._controller.removeEventListener(AcademyEvent.ACADEMY_UPDATE_LIST, $m(this, "__updateList"));
    this._searchTxt.removeEventListener(MouseEvent.CLICK, $m(this, "__searchTxtClick"));
    AcademyManager.Instance.removeEventListener(AcademyManager.SELF_DESCRIBE, $m(this, "__selfDescribe"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__register"));
  }

  __selfDescribe(param1: Event): void {
    if (this._takeMasterBtn.visible && !AcademyManager.Instance.selfIsRegister) {
      this._takeMasterBtn.visible = false;
      this._takeStudentBtn.visible = true;
    }
  }

  __searchTxtClick(param1: MouseEvent): void {
    if (this._searchTxt.text == LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt")) {
      this._searchTxt.text = "";
    }
    else {
      this._searchTxt.textField.setSelection(0, this._searchTxt.text.length);
    }
  }

  creatItems(): void {
    var _loc2_: AcademyMemberItem = null;
    this._items = [];
    var _loc1_: number = 0;
    while (_loc1_ < AcademyMemberListView.ITEM_NUM) {
      _loc2_ = new AcademyMemberItem();
      _loc2_.visible = false;
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._list.addChild(_loc2_);
      this._items.push(_loc2_);
      _loc1_++;
    }
  }

  cleanItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      ($as(this._items[_loc1_], AcademyMemberItem)).removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._items[_loc1_].dispose();
      _loc1_++;
    }
    this._list.disposeAllChildren();
    this._items = null;
  }

  __updateList(param1: AcademyEvent): void {
    var _loc2_: AcademyPlayerInfo[] = null;
    _loc2_ = null;
    _loc2_ = this._controller.model.list;
    if (_loc2_.length == 0 && this._isShowSearchInfo) {
      this._isShowSearchInfo = false;
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.registerInfoIII"));
      return;
    }
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      this._items[_loc3_].visible = true;
      this._items[_loc3_].info = _loc2_[_loc3_];
      _loc3_++;
    }
    var _loc4_: number = _loc2_.length;
    while (_loc4_ < AcademyMemberListView.ITEM_NUM) {
      this._items[_loc4_].visible = false;
      _loc4_++;
    }
    if (this._selectedItem) {
      this._selectedItem.isSelect = false;
      this._selectedItem = this._items[0];
      this._selectedItem.isSelect = true;
    }
    else {
      this._selectedItem = this._items[0];
      this._selectedItem.isSelect = true;
    }
    this.updateLeafBtn();
    this.updateListBG();
    this.updateRegisterBtn();
  }

  __takeMasterClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._selectedItem == null) {
      return;
    }
    if (AcademyManager.Instance.compareState(this._selectedItem.info.info, PlayerManager.Instance.Self)) {
      AcademyFrameManager.Instance.showAcademyRequestMasterFrame(this._selectedItem.info.info);
    }
  }

  __takeStudentClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._selectedItem == null) {
      return;
    }
    if (PlayerManager.Instance.Self.apprenticeshipState != AcademyManager.APPRENTICE_STATE && AcademyManager.Instance.compareState(this._selectedItem.info.info, PlayerManager.Instance.Self)) {
      AcademyFrameManager.Instance.showAcademyRequestApprenticeFrame(this._selectedItem.info.info);
    }
  }

  __freeBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    AcademyFrameManager.Instance.showAcademyPreviewFrame();
  }

  __leafBtnClick(param1: MouseEvent): void {
    this._timer.reset();
    this._timer.start();
    SoundManager.instance.play("008");
    switch (param1.currentTarget) {
      case this._preBtn:
        --this._currentPage;
        if (this._currentPage <= 1) {
          this._currentPage = 1;
        }
        break;
      case this._nextBtn:
        ++this._currentPage;
    }
    this.updateLeafBtn();
  }

  __register(param1: TimerEvent): void {
    if (this._searchTxt.text == LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt")) {
      this._controller.loadAcademyMemberList(true, this._controller.model.state, this._currentPage);
    }
    else {
      this._controller.loadAcademyMemberList(true, this._controller.model.state, this._currentPage, this._searchTxt.text);
    }
  }

  updateLeafBtn(): void {
    if (this._controller.model.totalPage <= 0) {
      this._takeStudentBtn.enable = false;
      this._takeMasterBtn.enable = false;
    }
    else {
      this._takeStudentBtn.enable = true;
      this._takeMasterBtn.enable = true;
    }
    if (this._controller.model.totalPage <= 1) {
      this.setButtonState(false, false);
    }
    else if (this._currentPage == 1) {
      this.setButtonState(false, true);
    }
    else if (this._currentPage == this._controller.model.totalPage && this._currentPage != 0) {
      this.setButtonState(true, false);
    }
    else {
      this.setButtonState(true, true);
    }
    if (this._controller.model.totalPage == 0) {
      this._pageTxt.text = String(1) + " / " + String(1);
    }
    else {
      this._pageTxt.text = String(this._currentPage) + " / " + String(this._controller.model.totalPage);
    }
  }

  updateListBG(): void {
    if (this._controller.model.state) {
      this._masterTitle.visible = false;
      this._apprenticeTitle.visible = true;
    }
    else {
      this._masterTitle.visible = true;
      this._apprenticeTitle.visible = false;
    }
  }

  updateRegisterBtn(): void {
    if (PlayerManager.Instance.Self.Grade <= 16) {
      this._takeMasterBtn.visible = true;
      this._takeStudentBtn.visible = false;
    }
    else if (PlayerManager.Instance.Self.Grade >= 20) {
      this._takeMasterBtn.visible = false;
      this._takeStudentBtn.visible = true;
    }
  }

  setButtonState(param1: boolean, param2: boolean): void {
    this._preBtn.mouseChildren = param1;
    this._preBtn.enable = param1;
    this._nextBtn.mouseChildren = param2;
    this._nextBtn.enable = param2;
  }

  __searchBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._searchTxt.text == "" || this._searchTxt.text == LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("civil.view.CivilRightView.info"));
    }
    else {
      this._currentPage = 1;
      this._controller.loadAcademyMemberList(true, this._controller.model.state, this._currentPage, this._searchTxt.text);
      this._isShowSearchInfo = true;
    }
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._selectedItem) {
      this._selectedItem = $as(param1.currentTarget, AcademyMemberItem);
    }
    if (this._selectedItem != $as(param1.currentTarget, AcademyMemberItem)) {
      this._selectedItem.isSelect = false;
    }
    this._selectedItem = $as(param1.currentTarget, AcademyMemberItem);
    this._selectedItem.isSelect = true;
    this._controller.currentAcademyInfo = this._selectedItem.info;
  }

  dispose(): void {
    this.removeEvent();
    this.cleanItem();
    if (this._list) {
      this._list.dispose();
      this._list = null;
    }
    if (this._rightViewBg) {
      ObjectUtils.disposeObject(this._rightViewBg);
      this._rightViewBg = null;
    }
    if (this._searchBG) {
      ObjectUtils.disposeObject(this._searchBG);
      this._searchBG = null;
    }
    if (this._pageTxt) {
      ObjectUtils.disposeObject(this._pageTxt);
      this._pageTxt = null;
    }
    if (this._searchBtn) {
      this._searchBtn.dispose();
      this._searchBtn = null;
    }
    if (this._preBtn) {
      this._preBtn.dispose();
      this._preBtn = null;
    }
    if (this._nextBtn) {
      this._nextBtn.dispose();
      this._nextBtn = null;
    }
    if (this._takeMasterBtn) {
      this._takeMasterBtn.dispose();
      this._takeMasterBtn = null;
    }
    if (this._searchTxt) {
      this._searchTxt.dispose();
      this._searchTxt = null;
    }
    if (this._freeBtn) {
      this._freeBtn.dispose();
      this._freeBtn = null;
    }
    if (this._selectedItem) {
      this._selectedItem.dispose();
      this._selectedItem = null;
    }
    if (this._rightBg) {
      this._rightBg.dispose();
    }
    if (this._masterTitle) {
      ObjectUtils.disposeObject(this._masterTitle);
      this._masterTitle = null;
    }
    if (this._apprenticeTitle) {
      ObjectUtils.disposeObject(this._apprenticeTitle);
      this._apprenticeTitle = null;
    }
    if (this._takeStudentBtn) {
      this._takeStudentBtn.dispose();
      this._takeStudentBtn = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AcademyMemberListView, "academy.view.AcademyMemberListView", {
  implements: [Disposeable],
  fields(this: AcademyMemberListView) {
    this._rightBg ??= null;
    this._rightViewBg ??= null;
    this._searchBG ??= null;
    this._masterTitle ??= null;
    this._apprenticeTitle ??= null;
    this._searchBtn ??= null;
    this._preBtn ??= null;
    this._nextBtn ??= null;
    this._takeMasterBtn ??= null;
    this._freeBtn ??= null;
    this._pageTxt ??= null;
    this._searchTxt ??= null;
    this._items ??= null;
    this._list ??= null;
    this._controller ??= null;
    this._currentPage = 1;
    this._selectedItem ??= null;
    this._takeStudentBtn ??= null;
    this._isShowSearchInfo = false;
    this._timer ??= null;
  },
});
