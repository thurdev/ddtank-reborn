// Gerado de `auctionHouse/view/VerticalMenu.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { IMenuItem } from "./IMenuItem";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class VerticalMenu extends Sprite {
  declare tabWidth: number;
  declare l1Width: number;
  declare l2Width: number;
  declare subMenus: any[];
  declare rootMenu: any[];
  declare currentItem: IMenuItem;
  declare isseach: boolean;
  declare _height: number;

  static readonly MENU_CLICKED: string = "menuClicked";
  static readonly MENU_REFRESH: string = "menuRefresh";

  constructor(param1: number, param2: number, param3: number) {
    param1 = +param1; param2 = +param2; param3 = +param3;
    super();
    $init(this);
    this.tabWidth = param1;
    this.l1Width = param2;
    this.l2Width = param3;
    this.rootMenu = [];
    this.subMenus = [];
  }

  addItemAt(param1: IMenuItem, param2: number = -1): void {
    param2 |= 0;
    var _loc3_: number = 0;
    if (param2 == -1) {
      this.rootMenu.push(param1);
      param1.addEventListener(MouseEvent.CLICK, $m(this, "rootMenuClickHandler"));
    }
    else {
      if (!this.subMenus[param2]) {
        _loc3_ = 0;
        while (_loc3_ <= param2) {
          if (!this.subMenus[_loc3_]) {
            this.subMenus[_loc3_] = [];
          }
          _loc3_++;
        }
      }
      param1.x = this.tabWidth;
      param1.addEventListener(MouseEvent.CLICK, $m(this, "subMenuClickHandler"));
      this.subMenus[param2].push(param1);
    }
    this.addChild($as(param1, DisplayObject));
    this.closeAll();
  }

  closeAll(): void {
    var _loc3_: number = 0;
    var _loc1_: number = 0;
    while (_loc1_ < this.rootMenu.length) {
      this.rootMenu[_loc1_].y = _loc1_ * this.l1Width;
      this.rootMenu[_loc1_].isOpen = false;
      this.rootMenu[_loc1_].enable = true;
      _loc1_++;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this.subMenus.length) {
      _loc3_ = 0;
      while (_loc3_ < this.subMenus[_loc2_].length) {
        this.subMenus[_loc2_][_loc3_].visible = false;
        this.subMenus[_loc2_][_loc3_].y = 0;
        _loc3_++;
      }
      _loc2_++;
    }
    this._height = int(this.rootMenu.length * this.l1Width);
  }

  get $height(): number {
    return this._height;
  }

  rootMenuClickHandler(param1: MouseEvent): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    SoundManager.instance.play("008");
    if (this.currentItem != null) {
      this.currentItem.enable = true;
    }
    this.currentItem = $as(param1.currentTarget, IMenuItem);
    var _loc2_: number = this.rootMenu.indexOf(this.currentItem);
    if (this.currentItem.isOpen) {
      this.closeAll();
      this.currentItem.enable = false;
      _loc3_ = 0;
      while (_loc3_ < this.subMenus.length) {
        _loc4_ = 0;
        while (_loc4_ < this.subMenus[_loc3_].length) {
          this.subMenus[_loc3_][_loc4_].enable = true;
          _loc4_++;
        }
        _loc3_++;
      }
    }
    else {
      this.closeAll();
      this.openItemByIndex(_loc2_);
      this.isseach = false;
      this.currentItem.enable = false;
    }
    this.dispatchEvent(new Event(VerticalMenu.MENU_REFRESH));
  }

  closeItems(): void {
  }

  openItemByIndex(param1: number): void {
    param1 >>>= 0;
    var _loc4_: number = 0;
    if (!this.subMenus[param1]) {
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this.rootMenu.length) {
      if (_loc2_ <= param1) {
        this.rootMenu[_loc2_].y = _loc2_ * this.l1Width;
      }
      else {
        this.rootMenu[_loc2_].y = _loc2_ * this.l1Width + this.subMenus[param1].length * this.l2Width;
      }
      _loc2_++;
    }
    var _loc3_: number = 0;
    while (_loc3_ < this.subMenus.length) {
      _loc4_ = 0;
      while (_loc4_ < this.subMenus[_loc3_].length) {
        if (_loc3_ == param1) {
          this.subMenus[_loc3_][_loc4_].visible = true;
          this.subMenus[_loc3_][_loc4_].enable = true;
          this.subMenus[_loc3_][_loc4_].y = (param1 + 1) * this.l1Width + _loc4_ * this.l2Width;
        }
        else {
          this.subMenus[_loc3_][_loc4_].visible = false;
        }
        _loc4_++;
      }
      _loc3_++;
    }
    this._height = int(this.rootMenu.length * this.l1Width + this.subMenus[param1].length * this.l2Width);
    this.rootMenu[param1].isOpen = true;
  }

  dispose(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    if (this.rootMenu) {
      _loc1_ = 0;
      while (_loc1_ < this.rootMenu.length) {
        this.rootMenu[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "rootMenuClickHandler"));
        ObjectUtils.disposeObject(this.rootMenu[_loc1_]);
        this.rootMenu[_loc1_] = null;
        _loc1_++;
      }
    }
    this.rootMenu = null;
    if (this.subMenus) {
      _loc2_ = 0;
      while (_loc2_ < this.subMenus.length) {
        _loc3_ = 0;
        while (_loc3_ < this.subMenus[_loc2_].length) {
          this.subMenus[_loc2_][_loc3_].removeEventListener(MouseEvent.CLICK, $m(this, "subMenuClickHandler"));
          ObjectUtils.disposeObject(this.subMenus[_loc2_][_loc3_]);
          $dset(this.subMenus[_loc2_], _loc3_, null);
          _loc3_++;
        }
        _loc2_++;
      }
    }
    this.subMenus = null;
    this.currentItem = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  subMenuClickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.isseach = true;
    if (this.currentItem) {
      this.currentItem.enable = true;
    }
    this.currentItem = $as(param1.currentTarget, IMenuItem);
    this.currentItem.enable = false;
    this.dispatchEvent(new Event(VerticalMenu.MENU_CLICKED));
  }

}
$class(VerticalMenu, "auctionHouse.view.VerticalMenu", {
  implements: [Disposeable],
  fields(this: VerticalMenu) {
    this.tabWidth ??= NaN;
    this.l1Width ??= NaN;
    this.l2Width ??= NaN;
    this.subMenus ??= null;
    this.rootMenu ??= null;
    this.currentItem ??= null;
    this.isseach ??= false;
    this._height ??= 0;
  },
  describe: "v:currentItem:auctionHouse.view::IMenuItem;v:isseach:Boolean;a:$height:Number:readonly",
});
