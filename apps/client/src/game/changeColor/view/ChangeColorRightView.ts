// Gerado de `changeColor/view/ChangeColorRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ColorChangeBagListView } from "./ColorChangeBagListView";
import { Event } from "@ddt/flash/events/Event";
import { ChangeColorCellEvent } from "../ChangeColorCellEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { EquipType } from "../../ddt/data/EquipType";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { BagInfo } from "../../ddt/data/BagInfo";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ChangeColorModel } from "../ChangeColorModel";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class ChangeColorRightView extends Sprite {
  declare _bag: ColorChangeBagListView;
  declare _bg: Scale9CornerImage;
  declare _text1Img: Bitmap;
  declare _textImg: Bitmap;
  declare _shineEffect: IEffect;
  declare _changeColorBtn: BaseButton;
  declare _model: ChangeColorModel;

  constructor() {
    super();
    $init(this);
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this.init();
  }

  dispose(): void {
    this._model.removeEventListener(ChangeColorCellEvent.SETCOLOR, $m(this, "__updateBtn"));
    this._changeColorBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__changeColor"));
    ObjectUtils.disposeAllChildren(this);
    this._changeColorBtn = null;
    this._bag = null;
    this._model = null;
    EffectManager.Instance.removeEffect(this._shineEffect);
    this._shineEffect = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set model(param1: ChangeColorModel) {
    this._model = param1;
    this.dataUpdate();
  }

  __alertChangeColor(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertChangeColor"));
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (PlayerManager.Instance.Self.Gift < ShopManager.Instance.getGiftShopItemByTemplateID(EquipType.COLORCARD).getItemPrice(1).giftValue) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.giftLack"));
        return;
      }
      this.sendChangeColor();
    }
  }

  __changeColor(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._model.place != -1) {
      this.sendChangeColor();
      this._model.place = -1;
    }
    else if (this.hasColorCard() != -1) {
      this._model.place = this.hasColorCard();
      this.sendChangeColor();
      this._model.place = -1;
    }
    else {
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.info"), LanguageMgr.GetTranslation("tank.view.changeColor.lackCard", ShopManager.Instance.getGiftShopItemByTemplateID(EquipType.COLORCARD).getItemPrice(1).giftValue), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertChangeColor"));
    }
    this._changeColorBtn.enable = false;
  }

  __updateBtn(param1: Event): void {
    if (!this._model.changed) {
      this._changeColorBtn.enable = false;
    }
    else {
      this._changeColorBtn.enable = true;
    }
  }

  dataUpdate(): void {
    this._model.addEventListener(ChangeColorCellEvent.SETCOLOR, $m(this, "__updateBtn"));
    this._bag.setData(this._model.colorEditableBag);
  }

  hasColorCard(): number {
    if (PlayerManager.Instance.Self.PropBag.getItemCountByTemplateId(EquipType.COLORCARD) > 0) {
      return PlayerManager.Instance.Self.PropBag.findFistItemByTemplateId(EquipType.COLORCARD).Place;
    }
    return -1;
  }

  init(): void {
    var _loc1_: Rectangle = null;
    this._bg = ComponentFactory.Instance.creatComponentByStylename("changeColor.rightViewBg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.rightViewBgRec");
    ObjectUtils.copyPropertyByRectangle(this._bg, _loc1_);
    this.addChild(this._bg);
    this._text1Img = ComponentFactory.Instance.creatBitmap("asset.changeColor.text1Img");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.text1ImgRec");
    ObjectUtils.copyPropertyByRectangle(this._text1Img, _loc1_);
    this.addChild(this._text1Img);
    this._textImg = ComponentFactory.Instance.creatBitmap("asset.changeColor.textImg");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.textImgRec");
    ObjectUtils.copyPropertyByRectangle(this._textImg, _loc1_);
    this.addChild(this._textImg);
    this._bag = new ColorChangeBagListView();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.bagListViewRec");
    ObjectUtils.copyPropertyByRectangle(this._bag, _loc1_);
    this.addChild(this._bag);
    this._changeColorBtn = ComponentFactory.Instance.creatComponentByStylename("changeColor.changeColorBtn");
    _loc1_ = ComponentFactory.Instance.creatCustomObject("changeColor.changeColorBtnRec");
    ObjectUtils.copyPropertyByRectangle(this._changeColorBtn, _loc1_);
    this._changeColorBtn.enable = false;
    this.addChild(this._changeColorBtn);
    this._changeColorBtn.addEventListener(MouseEvent.CLICK, $m(this, "__changeColor"));
  }

  __addToStage(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    var _loc2_: Rectangle = ComponentFactory.Instance.creatCustomObject("changeColor.textImgGlowRec");
    this._shineEffect = EffectManager.Instance.creatEffect(EffectTypes.ADD_MOVIE_EFFECT, this, "asset.changeColor.shine", _loc2_);
    this._shineEffect.play();
  }

  sendChangeColor(): void {
    var _loc5_: string = null;
    var _loc6_: string = null;
    var _loc1_: number = BagInfo.PROPBAG;
    var _loc2_: number = this._model.place;
    var _loc3_: number = this._model.currentItem.BagType;
    var _loc4_: number = this._model.currentItem.Place;
    _loc5_ = this._model.currentItem.Color;
    _loc6_ = this._model.currentItem.Skin;
    var _loc7_: number = EquipType.COLORCARD;
    this._model.initColor = _loc5_;
    this._model.initSkinColor = _loc6_;
    SocketManager.Instance.out.sendChangeColor(_loc1_, _loc2_, _loc3_, _loc4_, _loc5_, _loc6_, _loc7_);
    this._model.savaItemInfo();
  }

}
$class(ChangeColorRightView, "changeColor.view.ChangeColorRightView", {
  implements: [Disposeable],
  fields(this: ChangeColorRightView) {
    this._bag ??= null;
    this._bg ??= null;
    this._text1Img ??= null;
    this._textImg ??= null;
    this._shineEffect ??= null;
    this._changeColorBtn ??= null;
    this._model ??= null;
  },
  describe: "a:model:changeColor::ChangeColorModel:writeonly",
});
