// Gerado de `civil/view/CivilPlayerInfoList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { CivilPlayerItemFrame } from "./CivilPlayerItemFrame";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { CivilEvent } from "../CivilEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { CivilModel } from "../CivilModel";
import type { CivilPlayerInfo } from "../../ddt/data/player/CivilPlayerInfo";

export class CivilPlayerInfoList extends Sprite {
  declare _currentItem: CivilPlayerItemFrame;
  declare _items: CivilPlayerItemFrame[];
  declare _infoItems: any[];
  declare _list: VBox;
  declare _model: CivilModel;
  declare _selectedItem: CivilPlayerItemFrame;

  static readonly MAXITEM: number = 12;

  constructor() {
    super();
    $init(this);
    this.init();
    this.addEvent();
  }

  init(): void {
    this._infoItems = [];
    this._list = ComponentFactory.Instance.creatComponentByStylename("civil.memberList");
    this.addChild(this._list);
    this._items = [];
  }

  MemberList(param1: any[]): void {
    var _loc4_: CivilPlayerItemFrame = null;
    this.clearList();
    if (!param1 || param1.length == 0) {
      return;
    }
    var _loc2_: number = param1.length > CivilPlayerInfoList.MAXITEM ? int(int(CivilPlayerInfoList.MAXITEM)) : int(int(param1.length));
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = new CivilPlayerItemFrame();
      _loc4_.info = param1[_loc3_];
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__onItemClick"));
      this._list.addChild(_loc4_);
      this._items.push(_loc4_);
      if (_loc3_ == 0) {
        this.selectedItem = _loc4_;
      }
      _loc3_++;
    }
  }

  clearList(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._items.length) {
      this._items[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__onItemClick"));
      ObjectUtils.disposeObject(this._items[_loc1_]);
      this._items[_loc1_] = null;
      _loc1_++;
    }
    this._items = [];
    this._currentItem = null;
    this._infoItems = [];
  }

  upItem(param1: CivilPlayerInfo): void {
    var _loc3_: CivilPlayerItemFrame = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._items.length) {
      _loc3_ = $as(this._items[_loc2_], CivilPlayerItemFrame);
      if (_loc3_.info.info.ID == param1.info.ID) {
        _loc3_.info = param1;
        break;
      }
      _loc2_++;
    }
  }

  addEvent(): void {
  }

  removeEvent(): void {
    if (this._model) {
      if (this._model.hasEventListener(CivilEvent.CIVIL_PLAYERINFO_ARRAY_CHANGE)) {
        this._model.removeEventListener(CivilEvent.CIVIL_PLAYERINFO_ARRAY_CHANGE, $m(this, "__civilListHandle"));
      }
    }
  }

  __civilListHandle(param1: CivilEvent): void {
    var _loc4_: number = 0;
    var _loc5_: CivilPlayerItemFrame = null;
    if (this._model.civilPlayers == null) {
      return;
    }
    this.clearList();
    var _loc2_: any[] = this._model.civilPlayers;
    var _loc3_: number = _loc2_.length > CivilPlayerInfoList.MAXITEM ? int(int(CivilPlayerInfoList.MAXITEM)) : int(int(_loc2_.length));
    if (_loc3_ <= 0) {
      this.selectedItem = null;
    }
    else {
      _loc4_ = 0;
      while (_loc4_ < _loc3_) {
        _loc5_ = new CivilPlayerItemFrame();
        _loc5_.info = _loc2_[_loc4_];
        this._list.addChild(_loc5_);
        this._items.push(_loc5_);
        if (_loc4_ == 0) {
          this.selectedItem = _loc5_;
        }
        _loc5_.addEventListener(MouseEvent.CLICK, $m(this, "__onItemClick"));
        _loc4_++;
      }
    }
  }

  __onItemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: CivilPlayerItemFrame = $as(param1.currentTarget, CivilPlayerItemFrame);
    if (!_loc2_.selected) {
      this.selectedItem = _loc2_;
    }
  }

  get selectedItem(): CivilPlayerItemFrame {
    return this._selectedItem;
  }

  set selectedItem(param1: CivilPlayerItemFrame) {
    var _loc2_: CivilPlayerItemFrame = null;
    if (this._selectedItem != param1) {
      _loc2_ = this._selectedItem;
      this._selectedItem = param1;
      if (this._selectedItem) {
        this._selectedItem.selected = true;
        this._model.currentcivilItemInfo = this._selectedItem.info;
      }
      else {
        this._model.currentcivilItemInfo = null;
      }
      if (_loc2_) {
        _loc2_.selected = false;
      }
      this.dispatchEvent(new CivilEvent(CivilEvent.SELECTED_CHANGE, param1));
    }
  }

  get model(): CivilModel {
    return this._model;
  }

  set model(param1: CivilModel) {
    if (this._model != param1) {
      if (this._model) {
        this._model.removeEventListener(CivilEvent.CIVIL_PLAYERINFO_ARRAY_CHANGE, $m(this, "__civilListHandle"));
      }
      this._model = param1;
      if (this._model) {
        this._model.addEventListener(CivilEvent.CIVIL_PLAYERINFO_ARRAY_CHANGE, $m(this, "__civilListHandle"));
      }
    }
  }

  dispose(): void {
    this.removeEvent();
    this.clearList();
    if (this._list) {
      this._list.dispose();
      this._list = null;
    }
    if (this._currentItem) {
      this._currentItem.dispose();
    }
    this._currentItem = null;
    this.model = null;
    this._infoItems = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CivilPlayerInfoList, "civil.view.CivilPlayerInfoList", {
  implements: [Disposeable],
  fields(this: CivilPlayerInfoList) {
    this._currentItem ??= null;
    this._items ??= null;
    this._infoItems ??= null;
    this._list ??= null;
    this._model ??= null;
    this._selectedItem ??= null;
  },
  describe: "a:selectedItem:civil.view::CivilPlayerItemFrame:readwrite;a:model:civil::CivilModel:readwrite",
});
