// Gerado de `consortion/view/club/ClubView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ClubRecordList } from "./ClubRecordList";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ClassUtils } from "../../../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { ConsortionList } from "./ConsortionList";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { TextArea } from "../../../com/pickgliss/ui/text/TextArea";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { CreateConsortionFrame } from "./CreateConsortionFrame";

export class ClubView extends Sprite {
  declare _consortiaClubPage: number;
  declare _consortionList: ConsortionList;
  declare _recordList: ClubRecordList;
  declare _BG: MovieClip;
  declare _clubBG: Bitmap;
  declare _wordsImage: MutipleImage;
  declare _searchInput: TextInput;
  declare _searchBtn: BaseButton;
  declare _declareBG: Scale9CornerImage;
  declare _declaration: TextArea;
  declare _applyBtn: BaseButton;
  declare _randomSearchBtn: BaseButton;
  declare _recordGroup: SelectedButtonGroup;
  declare _applyRecordBtn: SelectedButton;
  declare _inviteRecordBtn: SelectedButton;
  declare _createConsortionBtn: BaseButton;

  constructor() {
    super();
    $init(this);
  }

  enterClub(): void {
    ConsortionModelControl.Instance.getConsortionList($m(ConsortionModelControl.Instance, "clubSearchConsortions"), 1, 6, "", Math.floor(Math.random() * 5 + 1), 1);
    ConsortionModelControl.Instance.getApplyRecordList($m(ConsortionModelControl.Instance, "applyListComplete"), PlayerManager.Instance.Self.ID);
    ConsortionModelControl.Instance.getInviteRecordList($m(ConsortionModelControl.Instance, "InventListComplete"));
    this.init();
    this.initEvent();
    this.__consortionListComplete(null);
  }

  init(): void {
    this._BG = $as(ClassUtils.CreatInstance("asset.consortion.BG"), MovieClip);
    PositionUtils.setPos(this._BG, "consortionClub.BG.pos");
    this._clubBG = ComponentFactory.Instance.creatBitmap("asset.club.BG");
    this._wordsImage = ComponentFactory.Instance.creatComponentByStylename("club.wordImage.mutiple");
    this._consortionList = ComponentFactory.Instance.creatComponentByStylename("club.consortionList");
    this._searchInput = ComponentFactory.Instance.creatComponentByStylename("club.searchInput");
    this._searchInput.text = LanguageMgr.GetTranslation("tank.consortia.club.searchTxt");
    this._searchBtn = ComponentFactory.Instance.creatComponentByStylename("club.searchConsortionBtn");
    this._declareBG = ComponentFactory.Instance.creatComponentByStylename("club.declareBG");
    this._declaration = ComponentFactory.Instance.creatComponentByStylename("club.declaration");
    this._applyBtn = ComponentFactory.Instance.creatComponentByStylename("club.applyBtn");
    this._randomSearchBtn = ComponentFactory.Instance.creatComponentByStylename("club.randomSearchBtn");
    this._recordGroup = new SelectedButtonGroup(false);
    this._applyRecordBtn = ComponentFactory.Instance.creatComponentByStylename("club.applyRecordBtn");
    this._inviteRecordBtn = ComponentFactory.Instance.creatComponentByStylename("club.inviteRecordBtn");
    this._recordGroup.addSelectItem(this._inviteRecordBtn);
    this._recordGroup.addSelectItem(this._applyRecordBtn);
    this._recordGroup.selectIndex = 0;
    this._recordList = ComponentFactory.Instance.creatCustomObject("club.recordList");
    this._createConsortionBtn = ComponentFactory.Instance.creatComponentByStylename("club.createConsortion");
    this.addChild(this._BG);
    this.addChild(this._clubBG);
    this.addChild(this._wordsImage);
    this.addChild(this._consortionList);
    this.addChild(this._searchInput);
    this.addChild(this._searchBtn);
    this.addChild(this._declareBG);
    this.addChild(this._declaration);
    this.addChild(this._applyBtn);
    this.addChild(this._randomSearchBtn);
    this.addChild(this._applyRecordBtn);
    this.addChild(this._inviteRecordBtn);
    this.addChild(this._recordList);
    this.addChild(this._createConsortionBtn);
    this.__recordListChange(null);
  }

  initEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._searchBtn.addEventListener(MouseEvent.CLICK, $m(this, "__sarchWithInputHandler"));
    this._applyBtn.addEventListener(MouseEvent.CLICK, $m(this, "__applyHandler"));
    this._randomSearchBtn.addEventListener(MouseEvent.CLICK, $m(this, "__randomSearchHandler"));
    this._consortionList.addEventListener(ConsortionEvent.CLUB_ITEM_SELECTED, $m(this, "__selectedOneConsortion"));
    this._applyRecordBtn.addEventListener(MouseEvent.CLICK, $m(this, "__recordBtnClickHandler"));
    this._inviteRecordBtn.addEventListener(MouseEvent.CLICK, $m(this, "__recordBtnClickHandler"));
    this._createConsortionBtn.addEventListener(MouseEvent.CLICK, $m(this, "__createConsortionHandler"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.CONSORTIONLIST_IS_CHANGE, $m(this, "__consortionListComplete"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.INVENT_LIST_IS_CHANGE, $m(this, "__recordListChange"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE, $m(this, "__recordListChange"));
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._searchInput.removeEventListener(MouseEvent.CLICK, $m(this, "__focusInHandler"));
    this._searchInput.removeEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOutHandler"));
    this._searchInput.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this._searchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__sarchWithInputHandler"));
    this._applyBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__applyHandler"));
    this._randomSearchBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__randomSearchHandler"));
    this._consortionList.removeEventListener(ConsortionEvent.CLUB_ITEM_SELECTED, $m(this, "__selectedOneConsortion"));
    this._applyRecordBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__recordBtnClickHandler"));
    this._inviteRecordBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__recordBtnClickHandler"));
    this._createConsortionBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__createConsortionHandler"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.CONSORTIONLIST_IS_CHANGE, $m(this, "__consortionListComplete"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.INVENT_LIST_IS_CHANGE, $m(this, "__recordListChange"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE, $m(this, "__recordListChange"));
  }

  __createConsortionHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: CreateConsortionFrame = ComponentFactory.Instance.creatComponentByStylename("createConsortionFrame");
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __addToStageHandler(param1: Event): void {
    this._searchInput.addEventListener(MouseEvent.CLICK, $m(this, "__focusInHandler"));
    this._searchInput.addEventListener(FocusEvent.FOCUS_OUT, $m(this, "__focusOutHandler"));
    this._searchInput.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.__sarchWithInputHandler(null);
    }
  }

  __recordBtnClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.__recordListChange(null);
  }

  __recordListChange(param1: ConsortionEvent): void {
    switch (this._recordGroup.selectIndex) {
      case 0:
        this._recordList.setData(ConsortionModelControl.Instance.model.inventList, ClubRecordList.INVITE);
        break;
      case 1:
        this._recordList.setData(ConsortionModelControl.Instance.model.myApplyList, ClubRecordList.APPLY);
    }
  }

  __applyHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.Grade < 7) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.playerTip.notInvite"));
      return;
    }
    if (!this._consortionList.currentItem.info.OpenApply) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.ConsortiaClubView.applyJoinClickHandler"));
      return;
    }
    this._consortionList.currentItem.isApply = true;
    this._applyBtn.enable = false;
    this._recordGroup.selectIndex = 1;
    SocketManager.Instance.out.sendConsortiaTryIn(this._consortionList.currentItem.info.ConsortiaID);
  }

  __randomSearchHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ++this._consortiaClubPage;
    var _loc2_: number = ConsortionModelControl.Instance.model.consortionsListTotalCount;
    if (_loc2_ != 0) {
      if (this._consortiaClubPage > _loc2_) {
        this._consortiaClubPage = 1;
      }
    }
    else {
      this._consortiaClubPage = 1;
    }
    ConsortionModelControl.Instance.getConsortionList($m(ConsortionModelControl.Instance, "clubSearchConsortions"), this._consortiaClubPage, 6);
  }

  __selectedOneConsortion(param1: ConsortionEvent): void {
    this._declaration.text = this._consortionList.currentItem.info.Description;
    if (this._declaration.text == "") {
      this._declaration.text = LanguageMgr.GetTranslation("tank.consortia.club.text");
    }
    this._applyBtn.enable = true;
  }

  __consortionListComplete(param1: ConsortionEvent): void {
    this._consortionList.setListData(ConsortionModelControl.Instance.model.consortionList);
    this._declaration.text = "";
    this._applyBtn.enable = false;
  }

  __focusInHandler(param1: MouseEvent): void {
    if (this._searchInput.text == LanguageMgr.GetTranslation("tank.consortia.club.searchTxt")) {
      this._searchInput.text = "";
    }
  }

  __focusOutHandler(param1: FocusEvent): void {
    if (this._searchInput.text == "") {
      this._searchInput.text = LanguageMgr.GetTranslation("tank.consortia.club.searchTxt");
    }
  }

  __sarchWithInputHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ++this._consortiaClubPage;
    var _loc2_: number = ConsortionModelControl.Instance.model.consortionsListTotalCount;
    if (_loc2_ != 0) {
      if (this._consortiaClubPage > _loc2_) {
        this._consortiaClubPage = 1;
      }
    }
    if (this._searchInput.text == "" || this._searchInput.text == LanguageMgr.GetTranslation("tank.consortia.club.searchTxt")) {
      ConsortionModelControl.Instance.getConsortionList($m(ConsortionModelControl.Instance, "clubSearchConsortions"), this._consortiaClubPage, 6);
    }
    else {
      ConsortionModelControl.Instance.getConsortionList($m(ConsortionModelControl.Instance, "clubSearchConsortions"), this._consortiaClubPage, 6, this._searchInput.text);
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._consortionList = null;
    this._recordList = null;
    this._BG = null;
    this._clubBG = null;
    this._wordsImage = null;
    this._searchInput = null;
    this._searchBtn = null;
    this._declareBG = null;
    this._declaration = null;
    this._applyBtn = null;
    this._randomSearchBtn = null;
    this._recordGroup = null;
    this._applyRecordBtn = null;
    this._inviteRecordBtn = null;
    this._createConsortionBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ClubView, "consortion.view.club.ClubView", {
  implements: [Disposeable],
  fields(this: ClubView) {
    this._consortiaClubPage = 1;
    this._consortionList ??= null;
    this._recordList ??= null;
    this._BG ??= null;
    this._clubBG ??= null;
    this._wordsImage ??= null;
    this._searchInput ??= null;
    this._searchBtn ??= null;
    this._declareBG ??= null;
    this._declaration ??= null;
    this._applyBtn ??= null;
    this._randomSearchBtn ??= null;
    this._recordGroup ??= null;
    this._applyRecordBtn ??= null;
    this._inviteRecordBtn ??= null;
    this._createConsortionBtn ??= null;
  },
});
