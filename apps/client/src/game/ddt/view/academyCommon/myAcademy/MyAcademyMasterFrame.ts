// Gerado de `ddt/view/academyCommon/myAcademy/MyAcademyMasterFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { MyAcademyApprenticeItem } from "./myAcademyItem/MyAcademyApprenticeItem";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { MyAcademyMasterItem } from "./myAcademyItem/MyAcademyMasterItem";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../manager/PlayerManager";
import { AcademyManager } from "../../../manager/AcademyManager";
import { PositionUtils } from "../../../utils/PositionUtils";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DictionaryEvent } from "../../../../road7th/data/DictionaryEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { AcademyFrameManager } from "../../../manager/AcademyFrameManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MovieImage } from "../../../../com/pickgliss/ui/image/MovieImage";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { DictionaryData } from "../../../../road7th/data/DictionaryData";
import type { GradientText } from "../../../../com/pickgliss/ui/text/GradientText";

export class MyAcademyMasterFrame extends BaseAlerFrame {
  declare _myAcademyTitle: Bitmap;
  declare _myAcademyIcon: Bitmap;
  declare _itemBG: MovieImage;
  declare _titleBtn: BaseButton;
  declare _myApprentice: DictionaryData;
  declare _items: MyAcademyApprenticeItem[];
  declare _alertInfo: AlertInfo;
  declare _currentItem: MyAcademyMasterItem;
  declare _gradueteNumText: GradientText;
  declare _masterHonorText: GradientText;
  declare _masterHonorBG: Bitmap;

  static readonly ITEM_NUM: number = 3;
  static readonly BOTTOM_GAP: number = 27;

  constructor() {
    super();
    this.initContent();
    this.initEvent();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initContent(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.bottomGap = MyAcademyMasterFrame.BOTTOM_GAP;
    this.info = this._alertInfo;
    this._myAcademyTitle = ComponentFactory.Instance.creatBitmap("asset.academyCommon.myAcademy.myAcademyTitle");
    this.addToContent(this._myAcademyTitle);
    this._titleBtn = ComponentFactory.Instance.creatComponentByStylename("academyCommon.myAcademy.MyAcademyMasterFrame.titleBtn");
    this.addToContent(this._titleBtn);
    this._masterHonorBG = ComponentFactory.Instance.creatBitmap("asset.academyCommon.myAcademy.gradueteNumBG");
    this.addToContent(this._masterHonorBG);
    this._gradueteNumText = ComponentFactory.Instance.creatComponentByStylename("view.common.MyAcademyMasterFrame.gradueteNumText");
    this._gradueteNumText.text = String(PlayerManager.Instance.Self.graduatesCount);
    this.addToContent(this._gradueteNumText);
    this._masterHonorText = ComponentFactory.Instance.creatComponentByStylename("view.common.MyAcademyMasterFrame.masterHonorText");
    this._masterHonorText.text = PlayerManager.Instance.Self.honourOfMaster;
    this.addToContent(this._masterHonorText);
    this._myApprentice = AcademyManager.Instance.myAcademyPlayers;
    this.initItem();
  }

  initItem(): void {
    this._myAcademyIcon = ComponentFactory.Instance.creatBitmap("asset.academyCommon.myAcademy.MyAcademyApprenticeIcon");
    this.addToContent(this._myAcademyIcon);
    this._itemBG = ComponentFactory.Instance.creatComponentByStylename("asset.academyCommon.myAcademy.myAcademyApprenticeBG");
    this.addToContent(this._itemBG);
    this._items = [];
    var _loc1_: MyAcademyApprenticeItem = new MyAcademyApprenticeItem();
    PositionUtils.setPos(_loc1_, "academyCommon.myAcademy.MyAcademyMasterFrame.Apprentice");
    this.addToContent(_loc1_);
    this._items.push(_loc1_);
    var _loc2_: MyAcademyApprenticeItem = new MyAcademyApprenticeItem();
    PositionUtils.setPos(_loc2_, "academyCommon.myAcademy.MyAcademyMasterFrame.ApprenticeII");
    this.addToContent(_loc2_);
    this._items.push(_loc2_);
    var _loc3_: MyAcademyApprenticeItem = new MyAcademyApprenticeItem();
    PositionUtils.setPos(_loc3_, "academyCommon.myAcademy.MyAcademyMasterFrame.ApprenticeIII");
    this.addToContent(_loc3_);
    this._items.push(_loc3_);
    this._masterHonorBG.visible = true;
    this.updateItem();
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._titleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__titleBtnClick"));
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      _loc1_++;
    }
    AcademyManager.Instance.myAcademyPlayers.addEventListener(DictionaryEvent.REMOVE, $m(this, "__removeItem"));
    AcademyManager.Instance.myAcademyPlayers.addEventListener(DictionaryEvent.CLEAR, $m(this, "__clearItem"));
  }

  __titleBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    AcademyFrameManager.Instance.showAcademyPreviewFrame();
  }

  __clearItem(param1: DictionaryEvent): void {
    this.updateItem();
  }

  __removeItem(param1: DictionaryEvent): void {
    this.updateItem();
  }

  updateItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._myApprentice.list.length) {
      this._items[_loc1_].info = this._myApprentice.list[_loc1_];
      _loc1_++;
    }
    var _loc2_: number = this._myApprentice.list.length;
    while (_loc2_ < MyAcademyMasterFrame.ITEM_NUM) {
      this._items[_loc2_].visible = false;
      _loc2_++;
    }
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        AcademyManager.Instance.gotoAcademyState();
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
    }
  }

  clearItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      if (this._items[_loc1_]) {
        this._items[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
        this._items[_loc1_].dispose();
        this._items[_loc1_] = null;
      }
      _loc1_++;
    }
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._currentItem) {
      this._currentItem = $as(param1.currentTarget, MyAcademyMasterItem);
    }
    if (this._currentItem != $as(param1.currentTarget, MyAcademyMasterItem)) {
      this._currentItem.isSelect = false;
    }
    this._currentItem = $as(param1.currentTarget, MyAcademyMasterItem);
    this._currentItem.isSelect = true;
  }

  dispose(): void {
    this.clearItem();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    AcademyManager.Instance.myAcademyPlayers.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__removeItem"));
    AcademyManager.Instance.myAcademyPlayers.removeEventListener(DictionaryEvent.CLEAR, $m(this, "__clearItem"));
    if (this._itemBG) {
      ObjectUtils.disposeObject(this._itemBG);
      this._itemBG = null;
    }
    if (this._myAcademyIcon) {
      ObjectUtils.disposeObject(this._myAcademyIcon);
      this._myAcademyIcon = null;
    }
    if (this._myAcademyTitle) {
      ObjectUtils.disposeObject(this._myAcademyTitle);
      this._myAcademyTitle = null;
    }
    if (this._masterHonorBG) {
      ObjectUtils.disposeObject(this._masterHonorBG);
      this._masterHonorBG = null;
    }
    if (this._gradueteNumText) {
      this._gradueteNumText.dispose();
      this._gradueteNumText = null;
    }
    if (this._masterHonorText) {
      this._masterHonorText.dispose();
      this._masterHonorText = null;
    }
    if (this._titleBtn) {
      this._titleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__titleBtnClick"));
      ObjectUtils.disposeObject(this._titleBtn);
      this._titleBtn = null;
    }
    if (this._currentItem) {
      this._currentItem.dispose();
      this._currentItem = null;
    }
    super.dispose();
  }

}
$class(MyAcademyMasterFrame, "ddt.view.academyCommon.myAcademy.MyAcademyMasterFrame", {
  implements: [Disposeable],
  fields(this: MyAcademyMasterFrame) {
    this._myAcademyTitle ??= null;
    this._myAcademyIcon ??= null;
    this._itemBG ??= null;
    this._titleBtn ??= null;
    this._myApprentice ??= null;
    this._items ??= null;
    this._alertInfo ??= null;
    this._currentItem ??= null;
    this._gradueteNumText ??= null;
    this._masterHonorText ??= null;
    this._masterHonorBG ??= null;
  },
});
