// Gerado de `bagAndInfo/bag/KeySetFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $keys, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { KeyDefaultSetPanel } from "./KeyDefaultSetPanel";
import { KeySetItem } from "./KeySetItem";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../../ddt/manager/SharedManager";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ItemEvent } from "../../ddt/events/ItemEvent";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { PropItemView } from "../../ddt/view/PropItemView";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { HBox } from "../../com/pickgliss/ui/controls/container/HBox";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class KeySetFrame extends BaseAlerFrame {
  declare _list: HBox;
  declare _defaultSetPalel: KeyDefaultSetPanel;
  declare _currentSet: KeySetItem;
  declare _tempSets: Dictionary;
  declare numberAccect: Bitmap;
  declare autocheck: SelectedCheckButton;
  declare _submit: TextButton;
  declare _cancel: TextButton;
  declare _imageRectString: string;
  declare _visible: boolean;
  declare _prevFocus: InteractiveObject;

  constructor() {
    super();
    this.titleText = LanguageMgr.GetTranslation("tank.view.bagII.KeySetFrame.titleText");
    this.initContent();
    this.escEnable = true;
  }

  initContent(): void {
    var _loc1_: any = null;
    this.numberAccect = ComponentFactory.Instance.creatBitmap("bagAndInfo.bag.keySetNumAsset");
    this._list = ComponentFactory.Instance.creatComponentByStylename("keySetHBox");
    this._tempSets = new Dictionary();
    for (_loc1_ of $keys(SharedManager.Instance.GameKeySets)) {
      this._tempSets.set(_loc1_, SharedManager.Instance.GameKeySets[_loc1_]);
    }
    this._submit = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.KeySet.SubmitButton");
    this._submit.text = LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm");
    this.addToContent(this._submit);
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.bag.KeySet.CancelButton");
    this._cancel.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.cancel");
    this.addToContent(this._cancel);
    this.creatCell();
    this.addToContent(this._list);
    this.addToContent(this.numberAccect);
    this._defaultSetPalel = new KeyDefaultSetPanel();
    this._defaultSetPalel.visible = false;
    this._defaultSetPalel.addEventListener(Event.SELECT, $m(this, "onItemSelected"));
    this._defaultSetPalel.addEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__ondefaultSetRemove"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    if (this._imageRectString != null) {
      (this._backgound as MutipleImage).imageRectString = this._imageRectString;
    }
  }

  addEvent(): void {
    this._submit.addEventListener(MouseEvent.CLICK, $m(this, "__onSubmit"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__onCancel"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
  }

  removeEvent(): void {
    this._submit.removeEventListener(MouseEvent.CLICK, $m(this, "__onSubmit"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__onCancel"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onSubmit(param1: MouseEvent): void {
    this.dispatchEvent(new FrameEvent(FrameEvent.ENTER_CLICK));
  }

  __onCancel(param1: MouseEvent): void {
    this.dispatchEvent(new FrameEvent(FrameEvent.ESC_CLICK));
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.cancelClick();
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.okClick();
    }
  }

  hide(): void {
    this.close();
  }

  okClick(): void {
    var _loc1_: any = null;
    for (_loc1_ of $keys(this._tempSets)) {
      $dset(SharedManager.Instance.GameKeySets, _loc1_, this._tempSets.get(_loc1_));
    }
    SharedManager.Instance.save();
    this.close();
  }

  onItemClick(param1: ItemEvent): void {
    param1.stopImmediatePropagation();
    SoundManager.instance.play("008");
    this._currentSet = $as(param1.currentTarget, KeySetItem);
    if (this._defaultSetPalel.parent) {
      this.removeChild(this._defaultSetPalel);
    }
    this._defaultSetPalel.visible = true;
    this._currentSet.glow = true;
    this._defaultSetPalel.x = Number(param1.currentTarget.x + 2);
    this._defaultSetPalel.y = this._list.y - this._defaultSetPalel.height;
    this.addChild(this._defaultSetPalel);
  }

  cancelClick(): void {
    var _loc1_: any = null;
    this.close();
    this._tempSets = new Dictionary();
    for (_loc1_ of $keys(SharedManager.Instance.GameKeySets)) {
      this._tempSets.set(_loc1_, SharedManager.Instance.GameKeySets[_loc1_]);
    }
    this.creatCell();
  }

  __ondefaultSetRemove(param1: Event): void {
    if (this._currentSet) {
      this._currentSet.glow = false;
    }
  }

  creatCell(): void {
    var _loc1_: any = null;
    var _loc2_: ItemTemplateInfo = null;
    var _loc3_: KeySetItem = null;
    this.clearItemList();
    for (_loc1_ of $keys(this._tempSets)) {
      _loc2_ = ItemManager.Instance.getTemplateById(this._tempSets.get(_loc1_));
      if (_loc1_ == "9") {
        return;
      }
      if (_loc2_) {
        _loc3_ = new KeySetItem(int(_loc1_), int(_loc1_), this._tempSets.get(_loc1_), PropItemView.createView(_loc2_.Pic, 40, 40));
        _loc3_.addEventListener(ItemEvent.ITEM_CLICK, $m(this, "onItemClick"));
        _loc3_.setClick(true, false, true);
        this._list.addChild(_loc3_);
      }
    }
  }

  show(): void {
    this.visible = true;
    this.addEvent();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    StageReferance.stage.focus = this;
  }

  clearItemList(param1: boolean = false): void {
    var _loc2_: number = 0;
    var _loc3_: KeySetItem = null;
    if (this._list) {
      _loc2_ = 0;
      while (_loc2_ < this._list.numChildren) {
        _loc3_ = (this._list.getChildAt(_loc2_) as KeySetItem);
        _loc3_.removeEventListener(ItemEvent.ITEM_CLICK, $m(this, "onItemClick"));
        _loc3_.dispose();
        _loc3_ = null;
        _loc2_++;
      }
      ObjectUtils.disposeAllChildren(this._list);
      if (param1) {
        if (this._list.parent) {
          this._list.parent.removeChild(this._list);
        }
        this._list = null;
      }
    }
  }

  close(): void {
    this.visible = false;
    this._defaultSetPalel.hide();
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  onItemSelected(param1: Event): void {
    if (this.stage) {
      this.stage.focus = this;
    }
    var _loc2_: ItemTemplateInfo = ItemManager.Instance.getTemplateById(this._defaultSetPalel.selectedItemID);
    this._currentSet.setItem(PropItemView.createView(_loc2_.Pic, 40, 40), false);
    this._currentSet.propID = this._defaultSetPalel.selectedItemID;
    this._tempSets.set(this._currentSet.index, this._defaultSetPalel.selectedItemID);
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this.clearItemList(true);
    this._defaultSetPalel.removeEventListener(Event.SELECT, $m(this, "onItemSelected"));
    this._defaultSetPalel.removeEventListener(Event.REMOVED_FROM_STAGE, $m(this, "__ondefaultSetRemove"));
    this._defaultSetPalel.dispose();
    this._defaultSetPalel = null;
    if (this._currentSet) {
      this._currentSet.removeEventListener(ItemEvent.ITEM_CLICK, $m(this, "onItemClick"));
      this._currentSet = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    ObjectUtils.disposeObject(this._list);
    this._list = null;
    super.dispose();
  }

  set imageRectString(param1: string) {
    this._imageRectString = param1;
    if (this._backgound) {
      (this._backgound as MutipleImage).imageRectString = this._imageRectString;
    }
  }

  get imageRectString(): string {
    return this._imageRectString;
  }

  get visible(): boolean {
    return this._visible;
  }

  set visible(param1: boolean) {
    this._visible = param1;
  }

  get prevFocus(): InteractiveObject {
    return this._prevFocus;
  }

  set prevFocus(param1: InteractiveObject) {
    this._prevFocus = param1;
  }

}
$class(KeySetFrame, "bagAndInfo.bag.KeySetFrame", {
  fields(this: KeySetFrame) {
    this._list ??= null;
    this._defaultSetPalel ??= null;
    this._currentSet ??= null;
    this._tempSets ??= null;
    this.numberAccect ??= null;
    this.autocheck ??= null;
    this._submit ??= null;
    this._cancel ??= null;
    this._imageRectString ??= null;
    this._visible = false;
    this._prevFocus ??= null;
  },
  describe: "a:imageRectString:String:readwrite;a:visible:Boolean:readwrite;a:prevFocus:flash.display::InteractiveObject:readwrite",
});
