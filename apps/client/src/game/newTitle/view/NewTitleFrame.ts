// Gerado de `newTitle/view/NewTitleFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Sprite } from "@ddt/flash/display/Sprite";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { NewTitleListView } from "./NewTitleListView";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { NewTitleManager } from "../NewTitleManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { EffortManager } from "../../ddt/manager/EffortManager";
import { NewTitleControl } from "../NewTitleControl";
import { NewTitleEvent } from "../event/NewTitleEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { NewHallEvent } from "../../hall/event/NewHallEvent";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../ddt/manager/PathManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { SelectedTextButton } from "../../com/pickgliss/ui/controls/SelectedTextButton";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { NewTitleModel } from "../model/NewTitleModel";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import type { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import type { Event } from "@ddt/flash/events/Event";
import type { EffortEvent } from "../../ddt/events/EffortEvent";
import type { FrameEvent } from "../../com/pickgliss/events/FrameEvent";

export class NewTitleFrame extends Frame {
  declare _titleBg: Bitmap;
  declare _currentTitle: Bitmap;
  declare _titleSprite: Sprite;
  declare _titleTxt: FilterFrameText;
  declare _hideBtn: SelectedCheckButton;
  declare _selectedButtonGroup: SelectedButtonGroup;
  declare _hasTitleBtn: SelectedTextButton;
  declare _allTitleBtn: SelectedTextButton;
  declare _titleList: NewTitleListView;
  declare _titleBottomBg: MutipleImage;
  declare _titleListBg: ScaleBitmapImage;
  declare _titleProBg: MutipleImage;
  declare _useBtnBg: ScaleBitmapImage;
  declare _useBtn: SimpleBitmapButton;
  declare _propertyText: FilterFrameText;
  declare _oldTitleText: FilterFrameText;
  declare _selectTitle: NewTitleModel;

  constructor() {
    super();
    this.initView();
    this.initEvent();
    this.updateTitleList();
  }

  initView(): void {
    this.titleText = LanguageMgr.GetTranslation("newTitleView.titleTxt");
    this._titleBg = ComponentFactory.Instance.creat("asset.newTitle.titleBg");
    this.addToContent(this._titleBg);
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("newTitle.currentTitleTxt");
    this._titleTxt.text = LanguageMgr.GetTranslation("newTitleView.currentTitleTxt");
    this.addToContent(this._titleTxt);
    this._titleBottomBg = ComponentFactory.Instance.creatComponentByStylename("newTitle.titleBottomBg");
    this.addToContent(this._titleBottomBg);
    this._hasTitleBtn = ComponentFactory.Instance.creatComponentByStylename("newTitle.hasTitleBtn");
    this._hasTitleBtn.text = LanguageMgr.GetTranslation("newTitleView.hasTitleTxt");
    this.addToContent(this._hasTitleBtn);
    this._allTitleBtn = ComponentFactory.Instance.creatComponentByStylename("newTitle.allTitleBtn");
    this._allTitleBtn.text = LanguageMgr.GetTranslation("newTitleView.allTitleTxt");
    this.addToContent(this._allTitleBtn);
    this._hideBtn = ComponentFactory.Instance.creatComponentByStylename("newTitle.hideBtn");
    this._hideBtn.tipData = LanguageMgr.GetTranslation("newTitleView.hideBtnTipTxt");
    this._hideBtn.selected = !NewTitleManager.instance.ShowTitle;
    this.addToContent(this._hideBtn);
    this._titleListBg = ComponentFactory.Instance.creatComponentByStylename("newTitle.titleListBg");
    this.addToContent(this._titleListBg);
    this._titleProBg = ComponentFactory.Instance.creatComponentByStylename("newTitle.titleProBg");
    this.addToContent(this._titleProBg);
    this.creatTitleSprite();
    this._titleList = new NewTitleListView();
    PositionUtils.setPos(this._titleList, "newTitle.listPos");
    this.addToContent(this._titleList);
    this._propertyText = ComponentFactory.Instance.creatComponentByStylename("newTitle.propertyText");
    this.addToContent(this._propertyText);
    this._oldTitleText = ComponentFactory.Instance.creatComponentByStylename("newTitle.titleText");
    this.loadIcon(NewTitleManager.instance.titleInfo.get(PlayerManager.Instance.Self.honorId));
    this._useBtnBg = ComponentFactory.Instance.creatComponentByStylename("newTitle.useBtnBG");
    this.addToContent(this._useBtnBg);
    this._useBtn = ComponentFactory.Instance.creatComponentByStylename("newTitle.useBtn");
    this.addToContent(this._useBtn);
    this._selectedButtonGroup = new SelectedButtonGroup();
    this._selectedButtonGroup.addSelectItem(this._hasTitleBtn);
    this._selectedButtonGroup.addSelectItem(this._allTitleBtn);
    this._selectedButtonGroup.selectIndex = 0;
  }

  creatTitleSprite(): void {
    this._titleSprite = new Sprite();
    this._titleSprite.graphics.beginFill(0, 0);
    this._titleSprite.graphics.drawRect(0, 0, this._titleProBg.width, 70);
    this._titleSprite.graphics.endFill();
    this.addToContent(this._titleSprite);
    PositionUtils.setPos(this._titleSprite, this._titleProBg);
  }

  initEvent(): void {
    this.addEventListener("response", $m(this, "__frameEventHandler"));
    this._hideBtn.addEventListener("click", $m(this, "__onHideTitleClick"));
    this._selectedButtonGroup.addEventListener("change", $m(this, "__onSelectChange"));
    this._useBtn.addEventListener("click", $m(this, "__onUseClick"));
    EffortManager.Instance.addEventListener("finish", $m(this, "__upadteTitle"));
    NewTitleControl.instance.addEventListener("titleItemClick", $m(this, "__onItemClick"));
    NewTitleManager.instance.addEventListener("setSelectTitle", $m(this, "__onSetSelectTitleForCurrent"));
  }

  updateTitleList(): void {
    this._titleList.updateOwnTitleList();
  }

  __onSetSelectTitleForCurrent(param1: NewTitleEvent): void {
    ObjectUtils.disposeObject(this._currentTitle);
    this._currentTitle = null;
    this.loadIcon(this._selectTitle);
  }

  __onUseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._selectTitle) {
      ObjectUtils.disposeAllChildren(this._titleSprite);
      this.loadIcon(this._selectTitle);
      NewTitleManager.instance.dispatchEvent(new NewTitleEvent("selectTitle", [this._selectTitle.Name]));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("newTitleView.selectTitleTxt"));
    }
  }

  __onHideTitleClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    NewTitleManager.instance.ShowTitle = !this._hideBtn.selected;
    SocketManager.Instance.out.showHideTitleState(this._hideBtn.selected);
    if (this._hideBtn.selected) {
      PlayerManager.Instance.Self.IsShowNewTitle = false;
    }
    else {
      PlayerManager.Instance.Self.IsShowNewTitle = true;
    }
    SocketManager.Instance.dispatchEvent(new NewHallEvent("newhallupdatetitle"));
  }

  __onItemClick(param1: NewTitleEvent): void {
    SoundManager.instance.play("008");
    if (this._selectedButtonGroup.selectIndex == 0) {
      this._selectTitle = EffortManager.Instance.getHonorArray()[param1.data[0]];
      this._useBtn.enable = true;
    }
    else {
      this._selectTitle = NewTitleManager.instance.titleArray[param1.data[0]];
      this._useBtn.enable = this.isOwnTitle(this._selectTitle.Name);
    }
    this.setPropertyText();
    ObjectUtils.disposeAllChildren(this._titleSprite);
    this.loadIcon(this._selectTitle);
  }

  setPropertyText(): void {
    var _loc1_: string = "";
    this._propertyText.text = LanguageMgr.GetTranslation("newTitleView.propertyTxt", this._selectTitle.Att, this._selectTitle.Def, this._selectTitle.Agi, this._selectTitle.Luck, this._selectTitle.Valid, this._selectTitle.Desc);
    if (this._selectTitle.Valid <= 0) {
      _loc1_ = LanguageMgr.GetTranslation("newTitleView.hasnoTitleTxt");
    }
    else if (this._selectTitle.Valid > 1825) {
      _loc1_ = LanguageMgr.GetTranslation("tank.view.bagII.GoodsTipPanel.use");
    }
    if (_loc1_.length > 0) {
      this._propertyText.text = this._propertyText.text.replace(this._selectTitle.Valid + LanguageMgr.GetTranslation("day"), _loc1_);
    }
  }

  isOwnTitle(param1: string): boolean {
    var _loc4_: number = 0;
    var _loc2_: boolean = false;
    var _loc3_: any[] = EffortManager.Instance.getHonorArray();
    _loc4_ = 0;
    while (_loc4_ < _loc3_.length) {
      if (param1 == _loc3_[_loc4_].Name) {
        _loc2_ = true;
        break;
      }
      _loc4_++;
    }
    return _loc2_;
  }

  loadIcon(param1: NewTitleModel): void {
    var _loc2_: any = null;
    if (param1 && param1.Pic && param1.Pic != "0") {
      _loc2_ = LoaderManager.Instance.creatLoader(PathManager.solvePath("image/title/" + param1.Pic + "/icon.png"), 0);
      _loc2_.addEventListener("complete", $m(this, "__onComplete"));
      LoaderManager.Instance.startLoad(_loc2_, true);
    }
    else if (param1) {
      this._oldTitleText.text = param1.Name;
      this._oldTitleText.x = (this._titleSprite.width - this._oldTitleText.width) / 2;
      this._oldTitleText.y = (this._titleSprite.height - this._oldTitleText.height) / 2;
      this._titleSprite.addChild(this._oldTitleText);
    }
  }

  __onComplete(param1: LoaderEvent): void {
    var _loc2_: Bitmap = null;
    var _loc3_: BaseLoader = param1.loader;
    _loc3_.removeEventListener("complete", $m(this, "__onComplete"));
    _loc2_ = _loc3_.content;
    if (_loc2_) {
      if (!this._currentTitle && PlayerManager.Instance.Self.honorId >= NewTitleManager.FIRST_TITLEID) {
        this._currentTitle = new Bitmap(_loc2_.bitmapData.clone());
        this._currentTitle.x = this._titleBg.x + (this._titleBg.width - this._currentTitle.width) / 2;
        this._currentTitle.y = this._titleBg.y + (this._titleBg.height - this._currentTitle.height) / 2;
        this.addToContent(this._currentTitle);
      }
      else {
        _loc2_.x = (this._titleSprite.width - _loc2_.width) / 2;
        _loc2_.y = (this._titleSprite.height - _loc2_.height) / 2;
        this._titleSprite.addChild(_loc2_);
      }
    }
  }

  __onSelectChange(param1: Event): void {
    SoundManager.instance.play("008");
    switch (int(this._selectedButtonGroup.selectIndex)) {
      case 0:
        this._titleList.updateOwnTitleList();
        break;
      case 1:
        this._titleList.updateAllTitleList();
    }
  }

  __upadteTitle(param1: EffortEvent): void {
    if (this._selectedButtonGroup.selectIndex == 0) {
      this._titleList.updateOwnTitleList();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, 2, true, 1);
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (int(param1.responseCode)) {
      case 0:
      case 1:
        NewTitleControl.instance.hide();
    }
  }

  removeEvent(): void {
    this.removeEventListener("response", $m(this, "__frameEventHandler"));
    this._hideBtn.removeEventListener("click", $m(this, "__onHideTitleClick"));
    this._selectedButtonGroup.removeEventListener("change", $m(this, "__onSelectChange"));
    this._useBtn.removeEventListener("click", $m(this, "__onUseClick"));
    NewTitleControl.instance.removeEventListener("titleItemClick", $m(this, "__onItemClick"));
    NewTitleManager.instance.removeEventListener("setSelectTitle", $m(this, "__onSetSelectTitleForCurrent"));
    EffortManager.Instance.removeEventListener("finish", $m(this, "__upadteTitle"));
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    ObjectUtils.disposeObject(this._titleBg);
    this._titleBg = null;
    ObjectUtils.disposeAllChildren(this._titleSprite);
    this._titleSprite = null;
    ObjectUtils.disposeObject(this._titleTxt);
    this._titleTxt = null;
    ObjectUtils.disposeObject(this._titleBottomBg);
    this._titleBottomBg = null;
    ObjectUtils.disposeObject(this._titleListBg);
    this._titleListBg = null;
    ObjectUtils.disposeObject(this._titleProBg);
    this._titleProBg = null;
    ObjectUtils.disposeObject(this._hideBtn);
    this._hideBtn = null;
    ObjectUtils.disposeObject(this._useBtnBg);
    this._useBtnBg = null;
    ObjectUtils.disposeObject(this._useBtn);
    this._useBtn = null;
    ObjectUtils.disposeObject(this._hasTitleBtn);
    this._hasTitleBtn = null;
    ObjectUtils.disposeObject(this._propertyText);
    this._propertyText = null;
    ObjectUtils.disposeObject(this._oldTitleText);
    this._oldTitleText = null;
    ObjectUtils.disposeObject(this._allTitleBtn);
    this._allTitleBtn = null;
    ObjectUtils.disposeObject(this._titleList);
    this._titleList = null;
    ObjectUtils.disposeObject(this._currentTitle);
    this._currentTitle = null;
  }

}
$class(NewTitleFrame, "newTitle.view.NewTitleFrame", {
  fields(this: NewTitleFrame) {
    this._titleBg ??= null;
    this._currentTitle ??= null;
    this._titleSprite ??= null;
    this._titleTxt ??= null;
    this._hideBtn ??= null;
    this._selectedButtonGroup ??= null;
    this._hasTitleBtn ??= null;
    this._allTitleBtn ??= null;
    this._titleList ??= null;
    this._titleBottomBg ??= null;
    this._titleListBg ??= null;
    this._titleProBg ??= null;
    this._useBtnBg ??= null;
    this._useBtn ??= null;
    this._propertyText ??= null;
    this._oldTitleText ??= null;
    this._selectTitle ??= null;
  },
});
