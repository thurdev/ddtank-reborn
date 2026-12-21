// Gerado de `cardSystem/view/cardEquip/CardEquipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $vector } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { CardCell } from "../../elements/CardCell";
import { CardEquipDragArea } from "./CardEquipDragArea";
import { CardSelect } from "../CardSelect";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { TweenLite } from "../../../com/greensock/TweenLite";
import { Quad } from "../../../com/greensock/easing/Quad";
import { CardInfo } from "../../data/CardInfo";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { DictionaryEvent } from "../../../road7th/data/DictionaryEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { CardControl } from "../../CardControl";
import { Point } from "@ddt/flash/geom/Point";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { PlayerInfo } from "../../../ddt/data/player/PlayerInfo";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { Event } from "@ddt/flash/events/Event";

export class CardEquipView extends Sprite {
  declare _background: Bitmap;
  declare _title: Bitmap;
  declare _equipCells: CardCell[];
  declare _playerInfo: PlayerInfo;
  declare _viceCardBit: Bitmap[];
  declare _mainCardBit: Bitmap;
  declare _clickEnable: boolean;
  declare _cell3MouseSprite: Sprite;
  declare _cell4MouseSprite: Sprite;
  declare _open3Btn: BaseButton;
  declare _open4Btn: BaseButton;
  declare _dragArea: CardEquipDragArea;
  declare _collectBtn: BaseButton;
  declare _cardBtn: BaseButton;
  declare _cardList: CardSelect;
  declare _show3: boolean;
  declare _openFrame: BaseAlerFrame;
  declare _configFrame: BaseAlerFrame;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  set clickEnable(param1: boolean) {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this._clickEnable == param1) {
      return;
    }
    this._clickEnable = param1;
    if (this._clickEnable) {
      _loc2_ = 0;
      while (_loc2_ < 5) {
        if (this._equipCells[_loc2_]) {
          this._equipCells[_loc2_].addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
          this._equipCells[_loc2_].addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
        }
        _loc2_++;
      }
      if (this._equipCells[3].open) {
        this._cell3MouseSprite.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__showOpenBtn"));
        this._cell3MouseSprite.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideOpenBtn"));
      }
      if (this._equipCells[4].open) {
        this._cell4MouseSprite.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__showOpenBtn"));
        this._cell4MouseSprite.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideOpenBtn"));
      }
    }
    else {
      _loc3_ = 0;
      while (_loc3_ < 5) {
        if (this._equipCells[_loc3_]) {
          this._equipCells[_loc3_].removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
          this._equipCells[_loc3_].removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
        }
        _loc3_++;
      }
      if (!this._equipCells[3].open) {
        this._cell3MouseSprite.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__showOpenBtn"));
        this._cell3MouseSprite.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideOpenBtn"));
      }
      if (!this._equipCells[4].open) {
        this._cell4MouseSprite.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__showOpenBtn"));
        this._cell4MouseSprite.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideOpenBtn"));
      }
    }
    this._collectBtn.visible = false;
    this._cardBtn.visible = false;
  }

  initView(): void {
    var _loc3_: CardCell = null;
    this._equipCells = $vector(5, null);
    this._background = ComponentFactory.Instance.creatBitmap("asset.cardEquipView.BG");
    this._dragArea = new CardEquipDragArea(this);
    this._collectBtn = ComponentFactory.Instance.creatComponentByStylename("CardBagView.collectBtn");
    this._cardBtn = ComponentFactory.Instance.creatComponentByStylename("CardBagView.CardBtn");
    this.addChild(this._background);
    this.addChild(this._dragArea);
    this.addChild(this._collectBtn);
    this.addChild(this._cardBtn);
    this._cardList = new CardSelect();
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      if (_loc1_ == 0) {
        _loc3_ = new CardCell(ComponentFactory.Instance.creatComponentByStylename("asset.cardEquipView.mainBG"), _loc1_);
        _loc3_.setContentSize(118, 167);
        _loc3_.setStarPos(59, 154);
      }
      else {
        _loc3_ = new CardCell(ComponentFactory.Instance.creatComponentByStylename("CardEquipView.viceCardBG" + _loc1_), _loc1_);
        _loc3_.setContentSize(74, 107);
      }
      if (this._clickEnable) {
        _loc3_.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
        _loc3_.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      }
      _loc3_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_cellOverEff"));
      _loc3_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_cellOutEff"));
      DoubleClickManager.Instance.enableDoubleClick(_loc3_);
      this._equipCells[_loc1_] = _loc3_;
      this.addChild(_loc3_);
      _loc1_++;
    }
    this._viceCardBit = $vector(4, null);
    var _loc2_: number = 0;
    while (_loc2_ < 4) {
      this._viceCardBit[_loc2_] = ComponentFactory.Instance.creatBitmap("asset.cardEquipView.viceCardBG");
      this.addChild(this._viceCardBit[_loc2_]);
      _loc2_++;
    }
    this._mainCardBit = ComponentFactory.Instance.creatBitmap("asset.cardEquipView.mainCardBorder");
    this.addChild(this._mainCardBit);
    this.setCellPos();
  }

  createSprite(param1: CardCell): Sprite {
    var _loc2_: Sprite = null;
    _loc2_ = null;
    _loc2_ = new Sprite();
    _loc2_.graphics.beginFill(16777215, 0);
    _loc2_.graphics.drawRect(0, 0, param1.width, param1.height);
    _loc2_.graphics.endFill();
    _loc2_.x = param1.x;
    _loc2_.y = param1.y;
    _loc2_.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__showOpenBtn"));
    _loc2_.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideOpenBtn"));
    return _loc2_;
  }

  removeSprite(param1: Sprite, param2: BaseButton): void {
    if (param1) {
      param1.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__showOpenBtn"));
      param1.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__hideOpenBtn"));
      param2.removeEventListener(MouseEvent.CLICK, $m(this, "_openHandler"));
      ObjectUtils.disposeObject(param1);
      ObjectUtils.disposeObject(param2);
    }
    param1 = null;
    param2 = null;
  }

  __showOpenBtn(param1: MouseEvent): void {
    var _loc2_: Sprite = $as(param1.currentTarget, Sprite);
    if (_loc2_ == this._cell3MouseSprite) {
      this._show3 = true;
      TweenLite.to(this._open3Btn, 0.25, { "autoAlpha": 1, "ease": $m(Quad, "easeOut") });
    }
    else {
      this._show3 = false;
      TweenLite.to(this._open4Btn, 0.25, { "autoAlpha": 1, "ease": $m(Quad, "easeOut") });
    }
  }

  __hideOpenBtn(param1: MouseEvent): void {
    if (this._show3) {
      TweenLite.to(this._open3Btn, 0.25, { "autoAlpha": 0, "ease": $m(Quad, "easeOut") });
    }
    else {
      TweenLite.to(this._open4Btn, 0.25, { "autoAlpha": 0, "ease": $m(Quad, "easeOut") });
    }
  }

  shineMain(): void {
    this._equipCells[0].shine();
  }

  shineVice(): void {
    var _loc1_: number = 1;
    while (_loc1_ < 5) {
      if (this._equipCells[_loc1_].open) {
        this._equipCells[_loc1_].shine();
      }
      _loc1_++;
    }
  }

  stopShine(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      this._equipCells[_loc1_].stopShine();
      _loc1_++;
    }
  }

  set playerInfo(param1: PlayerInfo) {
    if (this._playerInfo == param1) {
      return;
    }
    this._playerInfo = param1;
    this.initEvent();
    this.setCellsData();
    this.checkCellIsOpen();
  }

  get playerInfo(): PlayerInfo {
    return this._playerInfo;
  }

  checkCellIsOpen(): void {
    if (this._equipCells) {
      this._equipCells[3].open = this._playerInfo.cardEquipDic.get(3) == null ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      if (this._equipCells[3].open == false) {
        if (this._cell3MouseSprite == null) {
          this._cell3MouseSprite = this.createSprite(this._equipCells[3]);
          this._open3Btn = ComponentFactory.Instance.creatComponentByStylename("CardEquipView.openBtn");
          this._open3Btn.visible = false;
          this._open3Btn.addEventListener(MouseEvent.CLICK, $m(this, "_openHandler"));
          this.addChild(this._cell3MouseSprite);
          this._cell3MouseSprite.addChild(this._open3Btn);
        }
      }
      else if (this._cell3MouseSprite) {
        this.removeSprite(this._cell3MouseSprite, this._open3Btn);
      }
      this._equipCells[4].open = this._playerInfo.cardEquipDic.get(4) == null ? Boolean(Boolean(false)) : Boolean(Boolean(true));
      if (this._equipCells[4].open == false) {
        if (this._cell4MouseSprite == null) {
          this._cell4MouseSprite = this.createSprite(this._equipCells[4]);
          this._open4Btn = ComponentFactory.Instance.creatComponentByStylename("CardEquipView.openBtn");
          this._open4Btn.visible = false;
          this._open4Btn.addEventListener(MouseEvent.CLICK, $m(this, "_openHandler"));
          this.addChild(this._cell4MouseSprite);
          this._cell4MouseSprite.addChild(this._open4Btn);
        }
      }
      else if (this._cell4MouseSprite) {
        this.removeSprite(this._cell4MouseSprite, this._open4Btn);
      }
    }
  }

  setCellsData(): void {
    var _loc1_: CardInfo = null;
    for (_loc1_ of $each(this.playerInfo.cardEquipDic)) {
      if (_loc1_.Count <= -1) {
        this._equipCells[_loc1_.Place].cardInfo = null;
      }
      else {
        this._equipCells[_loc1_.Place].cardInfo = _loc1_;
      }
    }
  }

  setCellPos(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      PositionUtils.setPos(this._equipCells[_loc1_], "CardCell.Pos" + _loc1_);
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < 4) {
      PositionUtils.setPos(this._viceCardBit[_loc2_], "CardCell.viceBorder.Pos" + _loc2_);
      _loc2_++;
    }
    PositionUtils.setPos(this._mainCardBit, "CardCell.mainBorder.Pos");
  }

  initEvent(): void {
    this.playerInfo.cardEquipDic.addEventListener(DictionaryEvent.ADD, $m(this, "__upData"));
    this.playerInfo.cardEquipDic.addEventListener(DictionaryEvent.UPDATE, $m(this, "__upData"));
    this.playerInfo.cardEquipDic.addEventListener(DictionaryEvent.REMOVE, $m(this, "__remove"));
    this._collectBtn.addEventListener(MouseEvent.CLICK, $m(this, "__collectHandler"));
    this._cardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cardHandler"));
  }

  removeEvent(): void {
    this.playerInfo.cardEquipDic.removeEventListener(DictionaryEvent.ADD, $m(this, "__upData"));
    this.playerInfo.cardEquipDic.removeEventListener(DictionaryEvent.UPDATE, $m(this, "__upData"));
    this.playerInfo.cardEquipDic.removeEventListener(DictionaryEvent.REMOVE, $m(this, "__remove"));
    this._collectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__collectHandler"));
  }

  __collectHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    CardControl.Instance.showCollectView();
  }

  __cardHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: Point = this._cardBtn.localToGlobal(new Point(0, 0));
    this._cardList.x = _loc2_.x + this._cardBtn.width;
    this._cardList.y = 332;
    this._cardList.setVisible = true;
  }

  _openHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: string = !!this._show3 ? LanguageMgr.GetTranslation("ddt.cardSystem.cardEquip.openVice3") : LanguageMgr.GetTranslation("ddt.cardSystem.cardEquip.openVice4");
    var _loc3_: string = !!this._show3 ? LanguageMgr.GetTranslation("ddt.cardSystem.cardEquip.open3") : LanguageMgr.GetTranslation("ddt.cardSystem.cardEquip.open4");
    this._openFrame = AlertManager.Instance.simpleAlert(_loc2_, _loc3_, LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, true, true, LayerManager.BLCAK_BLOCKGOUND);
    this._openFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__openFramehandler"));
  }

  __openFramehandler(param1: FrameEvent): void {
    this._openFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__openFramehandler"));
    switch (param1.responseCode) {
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.openActive();
    }
    this._openFrame.dispose();
    this._openFrame = null;
  }

  openActive(): void {
    var _loc1_: string = null;
    if (this._show3 && CardControl.Instance.model.fourIsOpen() || !this._show3 && (CardControl.Instance.model.fiveIsOpen() || CardControl.Instance.model.fiveIsOpen2())) {
      if (this._show3) {
        this._equipCells[3].open = true;
        SocketManager.Instance.out.sendOpenViceCard(3);
        this.removeSprite(this._cell3MouseSprite, this._open3Btn);
      }
      else {
        this._equipCells[4].open = true;
        SocketManager.Instance.out.sendOpenViceCard(4);
        this.removeSprite(this._cell4MouseSprite, this._open4Btn);
      }
    }
    else {
      _loc1_ = !!this._show3 ? LanguageMgr.GetTranslation("ddt.cardSystem.cardEquip.cannotOpen3") : LanguageMgr.GetTranslation("ddt.cardSystem.cardEquip.cannotOpen4");
      this._configFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), _loc1_, LanguageMgr.GetTranslation("ok"), "", false, false, true, LayerManager.BLCAK_BLOCKGOUND);
      this._configFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__configResponseHandler"));
    }
  }

  __configResponseHandler(param1: FrameEvent): void {
    this._configFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__configResponseHandler"));
    this._configFrame.dispose();
    this._configFrame = null;
  }

  __remove(param1: DictionaryEvent): void {
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    if (this._equipCells[_loc2_.Place]) {
      this._equipCells[_loc2_.Place].cardInfo = null;
    }
  }

  __upData(param1: DictionaryEvent): void {
    var _loc2_: CardInfo = $as(param1.data, CardInfo);
    if (_loc2_ && this._equipCells[_loc2_.Place]) {
      if (_loc2_.Count <= -1) {
        this._equipCells[_loc2_.Place].cardInfo = null;
      }
      else {
        this._equipCells[_loc2_.Place].cardInfo = _loc2_;
      }
      this.checkCellIsOpen();
    }
  }

  dispose(): void {
    TweenLite.killTweensOf(this._open3Btn);
    TweenLite.killTweensOf(this._open4Btn);
    this.removeEvent();
    this.removeSprite(this._cell3MouseSprite, this._open3Btn);
    this.removeSprite(this._cell4MouseSprite, this._open4Btn);
    this._cell3MouseSprite = null;
    this._cell3MouseSprite = null;
    this._open3Btn = null;
    this._open4Btn = null;
    this._playerInfo = null;
    if (this._dragArea) {
      this._dragArea.dispose();
    }
    this._dragArea = null;
    if (this._background) {
      ObjectUtils.disposeObject(this._background);
    }
    this._background = null;
    if (this._title) {
      ObjectUtils.disposeObject(this._title);
    }
    this._title = null;
    if (this._mainCardBit) {
      ObjectUtils.disposeObject(this._mainCardBit);
    }
    this._mainCardBit = null;
    if (this._collectBtn) {
      ObjectUtils.disposeObject(this._collectBtn);
    }
    this._collectBtn = null;
    if (this._cardBtn) {
      ObjectUtils.disposeObject(this._cardBtn);
    }
    this._cardBtn = null;
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      if (this._equipCells[_loc1_]) {
        this._equipCells[_loc1_].dispose();
        this._equipCells[_loc1_].removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
        this._equipCells[_loc1_].removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
        this._equipCells[_loc1_].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "_cellOverEff"));
        this._equipCells[_loc1_].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "_cellOutEff"));
        this._equipCells[_loc1_] = null;
      }
      _loc1_++;
    }
    this._equipCells = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._viceCardBit.length) {
      if (this._viceCardBit[_loc2_]) {
        ObjectUtils.disposeObject(this._viceCardBit[_loc2_]);
      }
      this._viceCardBit[_loc2_] = null;
      _loc2_++;
    }
    this._viceCardBit = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  __clickHandler(param1: Event): void {
    var _loc3_: ItemTemplateInfo = null;
    param1.stopImmediatePropagation();
    var _loc2_: CardCell = $as(param1.currentTarget, CardCell);
    if (_loc2_) {
      _loc3_ = $as(_loc2_.info, ItemTemplateInfo);
    }
    if (_loc3_ == null) {
      return;
    }
    if (!_loc2_.locked) {
      SoundManager.instance.play("008");
      _loc2_.dragStart();
    }
  }

  __doubleClickHandler(param1: Event): void {
    SoundManager.instance.play("008");
    var _loc2_: CardCell = $as(param1.currentTarget, CardCell);
    if (_loc2_.cardInfo) {
      param1.stopImmediatePropagation();
      if (_loc2_ && !_loc2_.locked) {
        SocketManager.Instance.out.sendMoveCards(_loc2_.cardInfo.Place, _loc2_.cardInfo.Place);
      }
    }
  }

  _cellOverEff(param1: MouseEvent): void {
  }

  _cellOutEff(param1: MouseEvent): void {
  }

}
$class(CardEquipView, "cardSystem.view.cardEquip.CardEquipView", {
  implements: [Disposeable],
  fields(this: CardEquipView) {
    this._background ??= null;
    this._title ??= null;
    this._equipCells ??= null;
    this._playerInfo ??= null;
    this._viceCardBit ??= null;
    this._mainCardBit ??= null;
    this._clickEnable = true;
    this._cell3MouseSprite ??= null;
    this._cell4MouseSprite ??= null;
    this._open3Btn ??= null;
    this._open4Btn ??= null;
    this._dragArea ??= null;
    this._collectBtn ??= null;
    this._cardBtn ??= null;
    this._cardList ??= null;
    this._show3 ??= false;
    this._openFrame ??= null;
    this._configFrame ??= null;
  },
  describe: "v:_equipCells:__AS3__.vec::Vector.<cardSystem.elements::CardCell>;a:clickEnable:Boolean:writeonly;a:playerInfo:ddt.data.player::PlayerInfo:readwrite",
});
