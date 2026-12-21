// Gerado de `civil/view/CivilRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CivilEvent } from "../CivilEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { IMController } from "../../im/IMController";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { CivilPlayerInfoList } from "./CivilPlayerInfoList";
import type { CivilController } from "../CivilController";
import type { CivilModel } from "../CivilModel";
import type { TextInput } from "../../com/pickgliss/ui/controls/TextInput";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { Point } from "@ddt/flash/geom/Point";

export class CivilRightView extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _rightViewBg: Bitmap;
  declare _nameTitle: Bitmap;
  declare _levelTitle: Bitmap;
  declare _stateTitle: Bitmap;
  declare _searchBG: Bitmap;
  declare _civilGenderContainer: HBox;
  declare _civilGenderGroup: SelectedButtonGroup;
  declare _maleBtn: SelectedButton;
  declare _femaleBtn: SelectedButton;
  declare _searchBtn: SimpleBitmapButton;
  declare _preBtn: SimpleBitmapButton;
  declare _nextBtn: SimpleBitmapButton;
  declare _registerBtn: SimpleBitmapButton;
  declare _addBigBtn: SimpleBitmapButton;
  declare _menberList: CivilPlayerInfoList;
  declare _controller: CivilController;
  declare _currentPage: number;
  declare _model: CivilModel;
  declare _sex: boolean;
  declare _searchTxt: TextInput;
  declare _pageTxt: FilterFrameText;
  declare _loadMember: boolean;
  declare _registerEffect: IEffect;
  declare _seachKey: string;
  declare _isBusy: boolean;

  constructor(param1: CivilController, param2: CivilModel) {
    var $pre__model: CivilModel = null;
    $pre__model = param2;
    var $pre__controller: CivilController = null;
    $pre__controller = param1;
    super(...$pre(new.target, { "_model": $pre__model, "_controller": $pre__controller }, []) as []);
    $init(this);
    this.init();
    this.initButton();
    this.initEvnet();
    this._menberList.MemberList(this._model.civilPlayers);
    if (PlayerManager.Instance.Self.MarryInfoID <= 0 || !PlayerManager.Instance.Self.MarryInfoID) {
      SocketManager.Instance.out.sendRegisterInfo(PlayerManager.Instance.Self.ID, true, LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.text"));
    }
    if (this._model.IsFirst) {
      this._registerEffect.play();
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._registerEffect) {
      EffectManager.Instance.removeEffect(this._registerEffect);
      this._registerEffect = null;
    }
    if (this._civilGenderContainer) {
      ObjectUtils.disposeObject(this._civilGenderContainer);
      this._civilGenderContainer = null;
    }
    if (this._preBtn) {
      this._preBtn.dispose();
    }
    this._preBtn = null;
    if (this._preBtn) {
      this._preBtn.dispose();
    }
    this._preBtn = null;
    if (this._nextBtn) {
      this._nextBtn.dispose();
    }
    this._nextBtn = null;
    if (this._registerBtn) {
      this._registerBtn.dispose();
    }
    this._registerBtn = null;
    if (this._addBigBtn) {
      this._addBigBtn.dispose();
    }
    this._addBigBtn = null;
    if (this._searchBtn) {
      this._searchBtn.dispose();
    }
    this._searchBtn = null;
    if (this._femaleBtn) {
      this._femaleBtn.dispose();
    }
    this._femaleBtn = null;
    if (this._maleBtn) {
      this._maleBtn.dispose();
    }
    this._maleBtn = null;
    if (this._rightViewBg) {
      ObjectUtils.disposeObject(this._rightViewBg);
      this._rightViewBg = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
      this._bg = null;
    }
    if (this._nameTitle) {
      ObjectUtils.disposeObject(this._nameTitle);
      this._nameTitle = null;
    }
    if (this._levelTitle) {
      ObjectUtils.disposeObject(this._levelTitle);
      this._levelTitle = null;
    }
    if (this._stateTitle) {
      ObjectUtils.disposeObject(this._stateTitle);
      this._stateTitle = null;
    }
    if (this._searchBG) {
      ObjectUtils.disposeObject(this._searchBG);
      this._searchBG = null;
    }
    if (this._searchTxt) {
      ObjectUtils.disposeObject(this._searchTxt);
      this._searchTxt = null;
    }
    if (this._pageTxt) {
      ObjectUtils.disposeObject(this._pageTxt);
      this._pageTxt = null;
    }
    if (this._menberList) {
      ObjectUtils.disposeObject(this._menberList);
      this._menberList = null;
    }
  }

  init(): void {
    this._bg = ComponentFactory.Instance.creatComponentByStylename("asset.civil.RightViewFirstBG");
    this.addChild(this._bg);
    this._rightViewBg = ComponentFactory.Instance.creatBitmap("asset.civil.rightViewBgAsset");
    this.addChild(this._rightViewBg);
    this._nameTitle = ComponentFactory.Instance.creatBitmap("asset.civil.name2Title");
    this.addChild(this._nameTitle);
    this._levelTitle = ComponentFactory.Instance.creatBitmap("asset.civil.levelTitle");
    this.addChild(this._levelTitle);
    this._stateTitle = ComponentFactory.Instance.creatBitmap("asset.civil.stateTitle");
    this.addChild(this._stateTitle);
    this._searchBG = ComponentFactory.Instance.creatBitmap("asset.civil.search_bgAsset");
    this.addChild(this._searchBG);
    this._searchTxt = ComponentFactory.Instance.creat("civil.searchText");
    this._searchTxt.text = LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt");
    this.addChild(this._searchTxt);
    this._pageTxt = ComponentFactory.Instance.creat("civil.page");
    this.addChild(this._pageTxt);
    this._menberList = ComponentFactory.Instance.creatCustomObject("civil.view.CivilPlayerInfoList");
    this._menberList.model = this._model;
    this.addChild(this._menberList);
  }

  initButton(): void {
    this._civilGenderGroup = new SelectedButtonGroup();
    this._searchBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.searchBtn");
    this.addChild(this._searchBtn);
    this._preBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.preBtn");
    this.addChild(this._preBtn);
    this._nextBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.nextBtn");
    this.addChild(this._nextBtn);
    this._registerBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.registerBtn");
    this.addChild(this._registerBtn);
    this._addBigBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.addBigBtn");
    this.addChild(this._addBigBtn);
    this._civilGenderContainer = ComponentFactory.Instance.creatComponentByStylename("civil.GenderBtnContainer");
    this._maleBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.maleButton");
    this._femaleBtn = ComponentFactory.Instance.creatComponentByStylename("asset.civil.femaleButton");
    this._civilGenderContainer.addChild(this._maleBtn);
    this._civilGenderContainer.addChild(this._femaleBtn);
    this._civilGenderGroup.addSelectItem(this._maleBtn);
    this._civilGenderGroup.addSelectItem(this._femaleBtn);
    this.addChild(this._civilGenderContainer);
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("civil.register.RegisterPos");
    this._registerEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this._registerBtn, "asset.civil.registerGlowAsset", _loc1_);
  }

  initEvnet(): void {
    this._preBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._nextBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._searchBtn.addEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._maleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__sexBtnClick"));
    this._femaleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__sexBtnClick"));
    this._registerBtn.addEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
    this._addBigBtn.addEventListener(MouseEvent.CLICK, $m(this, "__addBtnClick"));
    this._searchTxt.addEventListener(MouseEvent.CLICK, $m(this, "__searchTxtClick"));
    this._menberList.addEventListener(CivilEvent.SELECTED_CHANGE, $m(this, "__memberSelectedChange"));
    this._model.addEventListener(CivilEvent.CIVIL_PLAYERINFO_ARRAY_CHANGE, $m(this, "__updateView"));
    this._model.addEventListener(CivilEvent.REGISTER_CHANGE, $m(this, "__onRegisterChange"));
  }

  removeEvent(): void {
    this._preBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._nextBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._searchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__leafBtnClick"));
    this._maleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__sexBtnClick"));
    this._femaleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__sexBtnClick"));
    this._searchTxt.removeEventListener(MouseEvent.CLICK, $m(this, "__searchTxtClick"));
    this._menberList.removeEventListener(CivilEvent.SELECTED_CHANGE, $m(this, "__memberSelectedChange"));
    this._registerBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__btnClick"));
    this._addBigBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__addBtnClick"));
    this._model.removeEventListener(CivilEvent.CIVIL_PLAYERINFO_ARRAY_CHANGE, $m(this, "__updateView"));
    this._model.removeEventListener(CivilEvent.REGISTER_CHANGE, $m(this, "__onRegisterChange"));
  }

  __onRegisterChange(param1: CivilEvent): void {
    if (!this._model.registed) {
      this._registerEffect.play();
    }
    else {
      this._registerEffect.stop();
    }
  }

  __btnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._controller.Register();
  }

  __addBtnClick(param1: MouseEvent): void {
    if (this._controller.currentcivilInfo && this._controller.currentcivilInfo.info) {
      SoundManager.instance.play("008");
      IMController.Instance.addFriend(this._controller.currentcivilInfo.info.NickName);
    }
  }

  __sexBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._currentPage = 1;
    if (param1.currentTarget == this._femaleBtn) {
      this._sex = false;
      if (this._sex == this._model.sex) {
        return;
      }
      this._model.sex = false;
    }
    else {
      this._sex = true;
      if (this._sex == this._model.sex) {
        return;
      }
      this._model.sex = true;
    }
    this._sex = this._model.sex;
    this._controller.loadCivilMemberList(this._currentPage, this._model.sex);
    if (this._searchTxt.text != LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt")) {
      this._searchTxt.text = "";
    }
    else {
      this._searchTxt.text = LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt");
    }
    this._seachKey = "";
  }

  __leafBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._loadMember) {
      return;
    }
    if (this._isBusy) {
      return;
    }
    switch (param1.currentTarget) {
      case this._preBtn:
        this._currentPage = --this._currentPage;
        break;
      case this._nextBtn:
        this._currentPage = ++this._currentPage;
        break;
      case this._searchBtn:
        if (this._searchTxt.text == "" || this._searchTxt.text == LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt")) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("civil.view.CivilRightView.info"));
        }
        else {
          this._seachKey = this._searchTxt.text;
          this._currentPage = 1;
          this._controller.loadCivilMemberList(this._currentPage, this._sex, this._seachKey);
          this._loadMember = true;
        }
        return;
    }
    this._isBusy = true;
    this._controller.loadCivilMemberList(this._currentPage, this._sex, this._seachKey);
  }

  __searchTxtClick(param1: MouseEvent): void {
    if (this._searchTxt.text == LanguageMgr.GetTranslation("academy.view.AcademyMemberListView.searchTxt")) {
      this._searchTxt.text = "";
    }
  }

  __memberSelectedChange(param1: CivilEvent): void {
    if (param1.data) {
      this._addBigBtn.enable = this._menberList.selectedItem.info.UserId == PlayerManager.Instance.Self.ID ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    }
  }

  updateButton(): void {
    if (this._model.TotalPage == 1) {
      this.setButtonState(false, false);
    }
    else if (this._model.TotalPage == 0) {
      this.setButtonState(false, false);
    }
    else if (this._currentPage == 1) {
      this.setButtonState(false, true);
    }
    else if (this._currentPage == this._model.TotalPage && this._currentPage != 0) {
      this.setButtonState(true, false);
    }
    else {
      this.setButtonState(true, true);
    }
    if (!this._model.TotalPage) {
      this._pageTxt.text = String(1) + " / " + String(1);
    }
    else {
      this._pageTxt.text = String(this._currentPage) + " / " + String(this._model.TotalPage);
    }
    this._addBigBtn.enable = this._addBigBtn.enable && this._model.civilPlayers.length > 0 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this.updateSex();
  }

  updateSex(): void {
    if (this._model.sex) {
      this._civilGenderGroup.selectIndex = 0;
    }
    else {
      this._civilGenderGroup.selectIndex = 1;
    }
    this._sex = this._model.sex;
  }

  __updateRegisterGlow(param1: CivilEvent): void {
  }

  setButtonState(param1: boolean, param2: boolean): void {
    this._preBtn.mouseChildren = param1;
    this._preBtn.enable = param1;
    this._nextBtn.mouseChildren = param2;
    this._nextBtn.enable = param2;
  }

  __updateView(param1: CivilEvent): void {
    this._isBusy = false;
    this.updateButton();
    this._loadMember = false;
  }

}
$class(CivilRightView, "civil.view.CivilRightView", {
  implements: [Disposeable],
  fields(this: CivilRightView) {
    this._bg ??= null;
    this._rightViewBg ??= null;
    this._nameTitle ??= null;
    this._levelTitle ??= null;
    this._stateTitle ??= null;
    this._searchBG ??= null;
    this._civilGenderContainer ??= null;
    this._civilGenderGroup ??= null;
    this._maleBtn ??= null;
    this._femaleBtn ??= null;
    this._searchBtn ??= null;
    this._preBtn ??= null;
    this._nextBtn ??= null;
    this._registerBtn ??= null;
    this._addBigBtn ??= null;
    this._menberList ??= null;
    this._controller ??= null;
    this._currentPage = 1;
    this._model ??= null;
    this._sex ??= false;
    this._searchTxt ??= null;
    this._pageTxt ??= null;
    this._loadMember = false;
    this._registerEffect ??= null;
    this._seachKey = "";
    this._isBusy ??= false;
  },
});
