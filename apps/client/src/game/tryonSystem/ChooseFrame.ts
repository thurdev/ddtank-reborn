// Gerado de `tryonSystem/ChooseFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { SimpleTileList } from "../com/pickgliss/ui/controls/container/SimpleTileList";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { AnimationControl } from "../equipretrieve/effect/AnimationControl";
import { QuestRewardCell } from "../quest/QuestRewardCell";
import { GlowFilterAnimation } from "../equipretrieve/effect/GlowFilterAnimation";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { TaskMainFrame } from "../quest/TaskMainFrame";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { TryonSystemController } from "./TryonSystemController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import type { MovieImage } from "../com/pickgliss/ui/image/MovieImage";

export class ChooseFrame extends BaseAlerFrame {
  declare _control: TryonSystemController;
  declare _bg: Bitmap;
  declare _cells: any[];
  declare _list: SimpleTileList;

  constructor() {
    super();
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.tryonSystem.title"), "", "", true, false);
    _loc1_.submitLabel = LanguageMgr.GetTranslation("ok");
    _loc1_.moveEnable = false;
    this.info = _loc1_;
  }

  set controller(param1: TryonSystemController) {
    this._control = param1;
    this.initView();
  }

  initView(): void {
    var _loc1_: AnimationControl = null;
    var _loc3_: QuestRewardCell = null;
    _loc1_ = null;
    var _loc2_: InventoryItemInfo = null;
    _loc3_ = null;
    var _loc4_: MovieImage = null;
    var _loc5_: GlowFilterAnimation = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.tryon.chooseItemBgAsset");
    this.addToContent(this._bg);
    this._list = new SimpleTileList(2);
    this._list.hSpace = 6;
    this._list.vSpace = -5;
    this._list.x = 14;
    this._list.y = 20;
    this.addToContent(this._list);
    this._cells = [];
    _loc1_ = new AnimationControl();
    _loc1_.addEventListener(Event.COMPLETE, $m(this, "_cellLightComplete"));
    for (_loc2_ of $each(this._control.model.items)) {
      _loc3_ = new QuestRewardCell();
      _loc3_.opitional = true;
      _loc3_.taskType = TaskMainFrame.NORMAL;
      _loc3_.info = _loc2_;
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__onclick"));
      _loc3_.buttonMode = true;
      this._cells.push(_loc3_);
      this._list.addChild(_loc3_);
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("asset.core.itemShinelight");
      _loc4_.movie.play();
      _loc3_.addChildAt(_loc4_, 1);
      _loc5_ = new GlowFilterAnimation();
      _loc5_.start(_loc4_, false, 16763955, 0, 0);
      _loc5_.addMovie(0, 0, 19, 0);
      _loc1_.addMovies(_loc5_);
    }
    _loc1_.startMovie();
  }

  _cellLightComplete(param1: Event): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    param1.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "_cellLightComplete"));
    if (this._cells) {
      _loc2_ = this._cells.length;
      _loc3_ = 0;
      while (_loc3_ < _loc2_) {
        this._cells[_loc3_].removeChildAt(1);
        _loc3_++;
      }
    }
  }

  __onclick(param1: MouseEvent): void {
    var _loc2_: QuestRewardCell = null;
    SoundManager.instance.play("008");
    for (_loc2_ of $each(this._cells)) {
      _loc2_.selected = false;
    }
    this._control.model.selectedItem = (param1.currentTarget as QuestRewardCell).info;
    (param1.currentTarget as QuestRewardCell).selected = true;
  }

  dispose(): void {
    var _loc1_: QuestRewardCell = null;
    this._control = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__onclick"));
      _loc1_.removeChildAt(1);
      _loc1_.dispose();
    }
    this._cells = null;
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    super.dispose();
  }

}
$class(ChooseFrame, "tryonSystem.ChooseFrame", {
  fields(this: ChooseFrame) {
    this._control ??= null;
    this._bg ??= null;
    this._cells ??= null;
    this._list ??= null;
  },
  describe: "a:controller:tryonSystem::TryonSystemController:writeonly",
});
