// Gerado de `ddt/view/academyCommon/recommend/AcademyApprenticeMainFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { RecommendPlayerCellView } from "./RecommendPlayerCellView";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../../../manager/SharedManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { AcademyManager } from "../../../manager/AcademyManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { StateManager } from "../../../manager/StateManager";
import { StateType } from "../../../states/StateType";
import { AcademyFrameManager } from "../../../manager/AcademyFrameManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { HBox } from "../../../../com/pickgliss/ui/controls/container/HBox";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { AcademyPlayerInfo } from "../../../data/player/AcademyPlayerInfo";
import type { Scale9CornerImage } from "../../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { SelectedCheckButton } from "../../../../com/pickgliss/ui/controls/SelectedCheckButton";

export class AcademyApprenticeMainFrame extends BaseAlerFrame {
  declare _recommendTitle: Bitmap;
  declare _playerContainer: HBox;
  declare _titleBtn: BaseButton;
  declare _alertInfo: AlertInfo;
  declare _items: any[];
  declare _players: AcademyPlayerInfo[];
  declare _tree9CornerImage: Scale9CornerImage;
  declare _currentItem: RecommendPlayerCellView;
  declare _checkBoxBtn: SelectedCheckButton;

  static readonly MAX_ITEM: number = 3;
  static readonly BOTTOM_GAP: number = 11;

  constructor() {
    super();
    this.initContent();
    this.initPlayerContainer();
    this.initEvent();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initContent(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.bottomGap = AcademyApprenticeMainFrame.BOTTOM_GAP;
    this.info = this._alertInfo;
    this.info.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.recommend.AcademyApprenticeMainFrame.title");
    this._tree9CornerImage = ComponentFactory.Instance.creatComponentByStylename("AcademyApprenticeMainFrame.scale9cornerImageTree");
    this.addToContent(this._tree9CornerImage);
    this._recommendTitle = ComponentFactory.Instance.creatBitmap("asset.academy.recommendTitleAsset");
    this.addToContent(this._recommendTitle);
    this._titleBtn = ComponentFactory.Instance.creatComponentByStylename("academyCommon.AcademyApprenticeMainFrame.titleBtn");
    this.addToContent(this._titleBtn);
    this._playerContainer = ComponentFactory.Instance.creatComponentByStylename("academyCommon.AcademyApprenticeMainFrame.playerContainer");
    this.addToContent(this._playerContainer);
    this._checkBoxBtn = ComponentFactory.Instance.creatComponentByStylename("ddt.view.academyCommon.recommend.AcademyApprenticeMainFrame.checkBoxBtn");
    this._checkBoxBtn.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.recommend.AcademyApprenticeMainFrame.checkBoxBtnInfo");
    if (!SharedManager.Instance.isRecommend) {
      this.addToContent(this._checkBoxBtn);
    }
  }

  initPlayerContainer(): void {
    var _loc2_: RecommendPlayerCellView = null;
    this._items = [];
    var _loc1_: number = 0;
    while (_loc1_ < AcademyApprenticeMainFrame.MAX_ITEM) {
      _loc2_ = new RecommendPlayerCellView();
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._playerContainer.addChild(_loc2_);
      this._items.push(_loc2_);
      _loc1_++;
    }
    this._players = AcademyManager.Instance.recommendPlayers;
    this.updateItem();
  }

  initEvent(): void {
    this._titleBtn.addEventListener(MouseEvent.CLICK, $m(this, "__titleBtnClick"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this._checkBoxBtn.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxBtnClick"));
  }

  __checkBoxBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    SharedManager.Instance.isRecommend = this._checkBoxBtn.selected;
    SharedManager.Instance.save();
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (!this._currentItem) {
      this._currentItem = $as(param1.currentTarget, RecommendPlayerCellView);
    }
    if (this._currentItem != $as(param1.currentTarget, RecommendPlayerCellView)) {
      this._currentItem.isSelect = false;
    }
    this._currentItem = $as(param1.currentTarget, RecommendPlayerCellView);
    this._currentItem.isSelect = true;
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (StateManager.currentStateType == StateType.ACADEMY_REGISTRATION) {}
        AcademyManager.Instance.gotoAcademyState();
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
    }
  }

  __titleBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    AcademyFrameManager.Instance.showRecommendAcademyPreviewFrame();
  }

  updateItem(): void {
    var _loc1_: number = 0;
    while (_loc1_ < AcademyApprenticeMainFrame.MAX_ITEM) {
      this._items[_loc1_].info = this._players[_loc1_];
      _loc1_++;
    }
  }

  cleanItem(): void {
    if (!this._items) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      this._items[_loc1_].dispose();
      this._items[_loc1_] = null;
      _loc1_++;
    }
    this._playerContainer.disposeAllChildren();
    this._items = null;
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this._currentItem = null;
    this.cleanItem();
    if (this._recommendTitle) {
      ObjectUtils.disposeObject(this._recommendTitle);
      this._recommendTitle = null;
    }
    if (this._playerContainer) {
      ObjectUtils.disposeObject(this._playerContainer);
      this._playerContainer = null;
    }
    if (this._checkBoxBtn) {
      this._checkBoxBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxBtnClick"));
      this._checkBoxBtn.dispose();
      this._checkBoxBtn = null;
    }
    if (this._titleBtn) {
      this._titleBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__titleBtnClick"));
      ObjectUtils.disposeObject(this._titleBtn);
      this._titleBtn = null;
    }
    if (this._tree9CornerImage) {
      ObjectUtils.disposeObject(this._tree9CornerImage);
      this._tree9CornerImage = null;
    }
    super.dispose();
  }

}
$class(AcademyApprenticeMainFrame, "ddt.view.academyCommon.recommend.AcademyApprenticeMainFrame", {
  implements: [Disposeable],
  fields(this: AcademyApprenticeMainFrame) {
    this._recommendTitle ??= null;
    this._playerContainer ??= null;
    this._titleBtn ??= null;
    this._alertInfo ??= null;
    this._items ??= null;
    this._players ??= null;
    this._tree9CornerImage ??= null;
    this._currentItem ??= null;
    this._checkBoxBtn ??= null;
  },
});
