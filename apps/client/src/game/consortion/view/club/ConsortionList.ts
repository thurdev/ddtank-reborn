// Gerado de `consortion/view/club/ConsortionList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $vector } from "@ddt/flash/as3";
import { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import { ConsortionListItem } from "./ConsortionListItem";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { ConsortiaApplyInfo } from "../../data/ConsortiaApplyInfo";
import type { ConsortiaInfo } from "../../../ddt/data/ConsortiaInfo";

export class ConsortionList extends VBox {
  declare _currentItem: ConsortionListItem;
  declare items: ConsortionListItem[];
  declare _selfApplyList: ConsortiaApplyInfo[];

  constructor() {
    super();
    this.__applyListChange(null);
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE, $m(this, "__applyListChange"));
  }

  __applyListChange(param1: ConsortionEvent): void {
    this._selfApplyList = ConsortionModelControl.Instance.model.myApplyList;
  }

  init(): void {
    var _loc1_: number = 0;
    _loc1_ = 0;
    super.init();
    this.items = $vector(6, null);
    _loc1_ = 0;
    while (_loc1_ < 6) {
      this.items[_loc1_] = new ConsortionListItem();
      this.items[_loc1_].buttonMode = true;
      this.addChild(this.items[_loc1_]);
      this.items[_loc1_].addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      this.items[_loc1_].addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
      this.items[_loc1_].addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
      _loc1_++;
    }
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: number = 0;
    while (_loc2_ < 6) {
      if (this.items[_loc2_] == $as(param1.currentTarget, ConsortionListItem)) {
        this.items[_loc2_].selected = true;
        this._currentItem = this.items[_loc2_];
      }
      else {
        this.items[_loc2_].selected = false;
      }
      _loc2_++;
    }
    this.dispatchEvent(new ConsortionEvent(ConsortionEvent.CLUB_ITEM_SELECTED));
  }

  get currentItem(): ConsortionListItem {
    return this._currentItem;
  }

  __overHandler(param1: MouseEvent): void {
    ($as(param1.currentTarget, ConsortionListItem)).light = true;
  }

  __outHandler(param1: MouseEvent): void {
    ($as(param1.currentTarget, ConsortionListItem)).light = false;
  }

  setListData(param1: ConsortiaInfo[]): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (param1 != null) {
      _loc2_ = param1.length;
      _loc3_ = 0;
      while (_loc3_ < 6) {
        if (_loc3_ < _loc2_) {
          this.items[_loc3_].info = param1[_loc3_];
          this.items[_loc3_].visible = true;
          this.items[_loc3_].isApply = false;
        }
        else {
          this.items[_loc3_].visible = false;
        }
        _loc3_++;
      }
      this.setStatus();
      if (this._currentItem) {
        this._currentItem.selected = false;
      }
    }
  }

  setStatus(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this._selfApplyList != null) {
      _loc1_ = 0;
      while (_loc1_ < 6) {
        _loc2_ = this._selfApplyList.length;
        if (this.items[_loc1_].visible) {
          _loc3_ = 0;
          while (_loc3_ < _loc2_) {
            if (this.items[_loc1_].info.ConsortiaID == this._selfApplyList[_loc3_].ConsortiaID) {
              this.items[_loc1_].isApply = true;
            }
            _loc3_++;
          }
        }
        _loc1_++;
      }
    }
  }

  dispose(): void {
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.MY_APPLY_LIST_IS_CHANGE, $m(this, "__applyListChange"));
    var _loc1_: number = 0;
    while (_loc1_ < 6) {
      this.items[_loc1_].dispose();
      this.items[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      this.items[_loc1_].removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__overHandler"));
      this.items[_loc1_].removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__outHandler"));
      this.items[_loc1_] = null;
      _loc1_++;
    }
    this._currentItem = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionList, "consortion.view.club.ConsortionList", {
  fields(this: ConsortionList) {
    this._currentItem ??= null;
    this.items ??= null;
    this._selfApplyList ??= null;
  },
  describe: "a:currentItem:consortion.view.club::ConsortionListItem:readonly",
});
