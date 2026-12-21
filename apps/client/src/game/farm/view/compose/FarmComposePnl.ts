// Gerado de `farm/view/compose/FarmComposePnl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $init, $is, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComposeMoveScroll } from "./item/ComposeMoveScroll";
import { ShopItemCell } from "../../../shop/view/ShopItemCell";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { AlphaShinerAnimation } from "../../../com/pickgliss/effect/AlphaShinerAnimation";
import { EffectColorType } from "../../../com/pickgliss/effect/EffectColorType";
import { EffectManager } from "../../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../../com/pickgliss/effect/EffectTypes";
import { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { BagEvent } from "../../../ddt/events/BagEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SelectComposeItemEvent } from "./event/SelectComposeItemEvent";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { PetBagController } from "../../../petsBag/controller/PetBagController";
import { PetFarmGuildeTaskType } from "../../../petsBag/data/PetFarmGuildeTaskType";
import { ArrowType } from "../../../trainer/data/ArrowType";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { FarmComposeHouseController } from "../../control/FarmComposeHouseController";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { SimpleBitmapButton } from "../../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { ComposeItem } from "./item/ComposeItem";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { IEffect } from "../../../com/pickgliss/effect/IEffect";
import type { ConfirmComposeAlertFrame } from "./ConfirmComposeAlertFrame";
import type { ConfirmComposeFoodAlertFrame } from "./ConfirmComposeFoodAlertFrame";
import type { Point } from "@ddt/flash/geom/Point";
import type { Event } from "@ddt/flash/events/Event";
import type { FoodComposeListTemplateInfo } from "./vo/FoodComposeListTemplateInfo";

export class FarmComposePnl extends Sprite {
  declare _selectComposeBtn: BaseButton;
  declare _composeActionBtn: SimpleBitmapButton;
  declare _itemComposeVec: ComposeItem[];
  declare _composeScroll: ComposeMoveScroll;
  declare _bg1: DisplayObject;
  declare _bg2: DisplayObject;
  declare _maxCount: number;
  declare _foodID: number;
  declare _selectComposeBtnShine: IEffect;
  declare _result: ShopItemCell;
  declare _configmPnl: ConfirmComposeAlertFrame;
  declare _confirmComposeFoodAlertFrame: ConfirmComposeFoodAlertFrame;

  constructor() {
    super();
    $init(this);
    this._itemComposeVec = [];
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    var _loc5_: DisplayObject = null;
    var _loc6_: ComposeItem = null;
    this._bg1 = ComponentFactory.Instance.creat("asset.farmHouse.composebg1");
    this.addChild(this._bg1);
    this._bg2 = ComponentFactory.Instance.creat("farm.farmHouse.composebg2");
    this.addChild(this._bg2);
    this._composeScroll = new ComposeMoveScroll();
    this.addChild(this._composeScroll);
    _loc1_ = PositionUtils.creatPoint("farm.composeMoveScroll.point");
    this._composeScroll.x = _loc1_.x;
    this._composeScroll.y = _loc1_.y;
    this._selectComposeBtn = ComponentFactory.Instance.creatComponentByStylename("farmHouse.btnSelectHouseCompose");
    this.addChild(this._selectComposeBtn);
    this._composeActionBtn = ComponentFactory.Instance.creatComponentByStylename("farmHouse.btnComposeAction");
    this.addChild(this._composeActionBtn);
    var _loc2_: number = 0;
    while (_loc2_ < 4) {
      _loc5_ = ComponentFactory.Instance.creat("asset.farm.baseImage5");
      _loc6_ = ComponentFactory.Instance.creat("farmHouse.composeItem", [_loc5_]);
      PositionUtils.setPos(_loc6_, "farm.houseCompose.point" + _loc2_);
      this._itemComposeVec.push(_loc6_);
      this.addChild(_loc6_);
      _loc2_++;
    }
    var _loc3_: Sprite = new Sprite();
    _loc3_.graphics.beginFill(16777215, 0);
    _loc3_.graphics.drawRect(0, 0, 50, 50);
    _loc3_.graphics.endFill();
    this._result = new ShopItemCell(_loc3_);
    this._result.cellSize = 50;
    PositionUtils.setPos(this._result, "farm.composePnl.cellPos");
    this._selectComposeBtn.addChild(this._result);
    this._selectComposeBtn.mouseChildren = true;
    var _loc4_: any = new Object();
    $dset(_loc4_, AlphaShinerAnimation.COLOR, EffectColorType.GOLD);
    this._selectComposeBtnShine = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._selectComposeBtn, _loc4_);
    this._selectComposeBtnShine.play();
    this.upComposeBtn();
  }

  upComposeBtn(): void {
    this._composeActionBtn.enable = this._maxCount > 0;
    this.playSelectComposeBtnShine();
  }

  setCellInfo(param1: number, param2: ItemTemplateInfo, param3: number = 1): void {
    param1 |= 0; param3 |= 0;
    if (param1 < 0 || param1 > 4) {
      return;
    }
    this._itemComposeVec[param1].info = param2;
    this._itemComposeVec[param1].useCount = param3;
    if (this._maxCount == -1) {
      this._maxCount = this._itemComposeVec[param1].maxCount;
    }
    else {
      this._maxCount = this._maxCount > this._itemComposeVec[param1].maxCount ? int(int(this._itemComposeVec[param1].maxCount)) : int(int(this._maxCount));
    }
  }

  initEvent(): void {
    this._composeActionBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showComfigCompose"));
    this._selectComposeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showConfirmComposeFoodAlertFrame"));
    this._selectComposeBtn.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this._selectComposeBtn.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
    this._selectComposeBtn.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onMouseDown"));
    PlayerManager.Instance.Self.getBag(BagInfo.VEGETABLE).addEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
  }

  __bagUpdate(param1: Event): void {
    this.update();
  }

  __showComfigCompose(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._itemComposeVec[0].info != null) {
      this._configmPnl = ComponentFactory.Instance.creatComponentByStylename("farm.confirmComposeAlert.confirmCompose");
      this._configmPnl.maxCount = this._maxCount;
      LayerManager.Instance.addToLayer(this._configmPnl, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      this._configmPnl.addEventListener(SelectComposeItemEvent.COMPOSE_COUNT, $m(this, "__configmCount"));
    }
    else {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("farm.componse.selected.me"));
    }
  }

  __showConfirmComposeFoodAlertFrame(param1: MouseEvent): void {
    this.stopSelectComposeBtnShine();
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    this._confirmComposeFoodAlertFrame = ComponentFactory.Instance.creatComponentByStylename("farm.confirmComposeAlert.confirmComposeFoodAlertFrame");
    this._confirmComposeFoodAlertFrame.addEventListener(SelectComposeItemEvent.SELECT_FOOD, $m(this, "__selectFood"));
    this._confirmComposeFoodAlertFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__confirmComposeFoodAlertFrameResponse"));
    LayerManager.Instance.addToLayer(this._confirmComposeFoodAlertFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  closeConfirmComposeFoodAlertFrame(): void {
    if (this._confirmComposeFoodAlertFrame) {
      this._confirmComposeFoodAlertFrame.removeEventListener(SelectComposeItemEvent.SELECT_FOOD, $m(this, "__selectFood"));
      this._confirmComposeFoodAlertFrame.dispose();
      this._confirmComposeFoodAlertFrame = null;
    }
  }

  __confirmComposeFoodAlertFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.closeConfirmComposeFoodAlertFrame();
    }
    this.playSelectComposeBtnShine();
  }

  __selectFood(param1: SelectComposeItemEvent): void {
    this.stopSelectComposeBtnShine();
    SoundManager.instance.play("008");
    this._result.info = $as(param1.data, ItemTemplateInfo);
    this._foodID = this._result.info.TemplateID;
    if ($is(this._selectComposeBtn.backgound, MovieClip)) {
      ($as(this._selectComposeBtn.backgound, MovieClip)).gotoAndStop(4);
    }
    this._maxCount = -1;
    this.update();
    if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
      PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_PET_FOOD_FORMULA);
    }
    this.closeConfirmComposeFoodAlertFrame();
  }

  __configmCount(param1: SelectComposeItemEvent): void {
    this._configmPnl.removeEventListener(SelectComposeItemEvent.COMPOSE_COUNT, $m(this, "__configmCount"));
    var _loc2_: number = int(param1.data);
    if (this._foodID && _loc2_) {
      if (PetBagController.instance().haveTaskOrderByID(PetFarmGuildeTaskType.PET_TASK5)) {
        PetBagController.instance().clearCurrentPetFarmGuildeArrow(ArrowType.CHOOSE_COOK_NUM);
        PetBagController.instance().petModel.IsFinishTask5 = true;
      }
      SocketManager.Instance.out.sendCompose(this._foodID, _loc2_);
    }
  }

  clearInfo(): void {
    this._result.info = null;
    var _loc1_: number = 0;
    while (_loc1_ < 4) {
      this.setCellInfo(_loc1_, null, 0);
      _loc1_++;
    }
    if ($is(this._selectComposeBtn.backgound, MovieClip)) {
      ($as(this._selectComposeBtn.backgound, MovieClip)).gotoAndStop(1);
    }
    this.upComposeBtn();
  }

  stopSelectComposeBtnShine(): void {
    if (this._selectComposeBtn && $is(this._selectComposeBtn.backgound, MovieClip) && this._result.info) {
      ($as(this._selectComposeBtn.backgound, MovieClip)).gotoAndStop(4);
    }
    if (!this._result.info && !this._confirmComposeFoodAlertFrame) {
      this._selectComposeBtnShine.stop();
    }
  }

  playSelectComposeBtnShine(): void {
    if (this._selectComposeBtn && $is(this._selectComposeBtn.backgound, MovieClip) && this._result.info) {
      ($as(this._selectComposeBtn.backgound, MovieClip)).gotoAndStop(4);
    }
    if (!this._result.info && !this._confirmComposeFoodAlertFrame) {
      this._selectComposeBtnShine.play();
    }
  }

  __onMouseDown(param1: MouseEvent): void {
    if (this._selectComposeBtn && $is(this._selectComposeBtn.backgound, MovieClip) && this._result.info) {
      ($as(this._selectComposeBtn.backgound, MovieClip)).gotoAndStop(4);
    }
  }

  __onMouseRollover(param1: MouseEvent): void {
    this.stopSelectComposeBtnShine();
  }

  __onMouseRollout(param1: MouseEvent): void {
    this.playSelectComposeBtnShine();
  }

  update(): void {
    var _loc2_: FoodComposeListTemplateInfo = null;
    var _loc1_: number = 0;
    if (this._foodID != 0) {
      for (_loc2_ of $each(FarmComposeHouseController.instance().getComposeDetailByID(this._foodID))) {
        this.setCellInfo(_loc1_++, ItemManager.Instance.getTemplateById(_loc2_.VegetableID), _loc2_.NeedCount);
      }
      this.upComposeBtn();
    }
  }

  removeEvent(): void {
    this._composeActionBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showComfigCompose"));
    this._selectComposeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showConfirmComposeFoodAlertFrame"));
    this._selectComposeBtn.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseRollover"));
    this._selectComposeBtn.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseRollout"));
    this._selectComposeBtn.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__onMouseDown"));
    PlayerManager.Instance.Self.getBag(BagInfo.VEGETABLE).removeEventListener(BagEvent.UPDATE, $m(this, "__bagUpdate"));
  }

  dispose(): void {
    var _loc1_: ComposeItem = null;
    this.removeEvent();
    this._maxCount = -1;
    this.clearInfo();
    this._foodID = 0;
    for (_loc1_ of $each(this._itemComposeVec)) {
      if (_loc1_) {
        ObjectUtils.disposeObject(_loc1_);
        _loc1_ = null;
      }
    }
    this._itemComposeVec.splice(0, this._itemComposeVec.length);
    if (this._selectComposeBtn) {
      ObjectUtils.disposeObject(this._selectComposeBtn);
      this._selectComposeBtn = null;
    }
    if (this._bg2) {
      ObjectUtils.disposeObject(this._bg2);
      this._bg2 = null;
    }
    if (this._bg1) {
      ObjectUtils.disposeObject(this._bg1);
      this._bg1 = null;
    }
    if (this._composeScroll) {
      ObjectUtils.disposeObject(this._composeScroll);
      this._composeScroll = null;
    }
    if (this._composeActionBtn) {
      ObjectUtils.disposeObject(this._composeActionBtn);
      this._composeActionBtn = null;
    }
    if (this._result) {
      ObjectUtils.disposeObject(this._result);
      this._result = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._selectComposeBtnShine) {
      EffectManager.Instance.removeEffect(this._selectComposeBtnShine);
      this._selectComposeBtnShine = null;
    }
  }

}
$class(FarmComposePnl, "farm.view.compose.FarmComposePnl", {
  implements: [Disposeable],
  fields(this: FarmComposePnl) {
    this._selectComposeBtn ??= null;
    this._composeActionBtn ??= null;
    this._itemComposeVec ??= null;
    this._composeScroll ??= null;
    this._bg1 ??= null;
    this._bg2 ??= null;
    this._maxCount = -1;
    this._foodID ??= 0;
    this._selectComposeBtnShine ??= null;
    this._result ??= null;
    this._configmPnl ??= null;
    this._confirmComposeFoodAlertFrame ??= null;
  },
});
