// Gerado de `trainer/view/LevelRewardItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { LevelRewardManager } from "../controller/LevelRewardManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { LevelRewardCell } from "./LevelRewardCell";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LevelRewardInfo } from "../data/LevelRewardInfo";
import type { LevelRewardList } from "./LevelRewardList";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { BaseCell } from "../../bagAndInfo/cell/BaseCell";

export class LevelRewardItem extends Sprite {
  declare _level: number;
  declare _bg: Bitmap;
  declare _txt: Bitmap;
  declare _item2: LevelRewardInfo;
  declare _item3: LevelRewardInfo;
  declare _levelRewardListII: LevelRewardList;
  declare _levelRewardListIII: LevelRewardList;

  constructor() {
    super();
    $init(this);
  }

  setStyle(param1: number): void {
    param1 |= 0;
    this._level = param1;
    this.initView();
  }

  initView(): void {
    this._item2 = LevelRewardManager.Instance.getRewardInfo(this._level, 2);
    this._item3 = LevelRewardManager.Instance.getRewardInfo(this._level, 3);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.core.levelRewardBg2");
    this.addChild(this._bg);
    this.currentLevel();
    this._txt = ComponentFactory.Instance.creatBitmap("asset.core.levelRewardTxt");
    this.addChild(this._txt);
  }

  currentLevel(): void {
    var _loc1_: number = 0;
    var _loc2_: ItemTemplateInfo = null;
    var _loc3_: BaseCell = null;
    var _loc4_: number = 0;
    var _loc5_: ItemTemplateInfo = null;
    var _loc6_: BaseCell = null;
    if (this._item2 != null) {
      if (this._item2.items.length > 0) {
        this._levelRewardListII = ComponentFactory.Instance.creatCustomObject("trainer.currentLevel.levelRewardListII");
        _loc1_ = 0;
        while (_loc1_ < this._item2.items.length) {
          _loc2_ = ItemManager.Instance.getTemplateById(int(this._item2.items[_loc1_]));
          _loc3_ = new LevelRewardCell(_loc2_);
          this._levelRewardListII.addCell(_loc3_);
          _loc1_++;
        }
        this.addChild(this._levelRewardListII);
      }
    }
    if (this._item3 != null) {
      if (this._item3.items.length > 0) {
        this._levelRewardListIII = ComponentFactory.Instance.creatCustomObject("trainer.currentLevel.levelRewardListIII");
        _loc4_ = 0;
        while (_loc4_ < this._item3.items.length) {
          _loc5_ = ItemManager.Instance.getTemplateById(int(this._item3.items[_loc4_]));
          _loc6_ = new LevelRewardCell(_loc5_);
          this._levelRewardListIII.addCell(_loc6_);
          _loc4_++;
        }
        this.addChild(this._levelRewardListIII);
      }
    }
    this.addListEvent();
  }

  addListEvent(): void {
    if (this._levelRewardListII) {
      this._levelRewardListII.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onListOver"));
    }
    if (this._levelRewardListIII) {
      this._levelRewardListIII.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onListOver"));
    }
  }

  removeListEvent(): void {
    if (this._levelRewardListII) {
      this._levelRewardListII.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onListOver"));
    }
    if (this._levelRewardListIII) {
      this._levelRewardListIII.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__onListOver"));
    }
  }

  __onListOver(param1: MouseEvent): void {
    this.addChild($as(param1.currentTarget, DisplayObject));
  }

  dispose(): void {
    this.removeListEvent();
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._bg = null;
    if (this._levelRewardListII) {
      this._levelRewardListII.disopse();
      this._levelRewardListII = null;
    }
    if (this._levelRewardListIII) {
      this._levelRewardListIII.disopse();
      this._levelRewardListIII = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LevelRewardItem, "trainer.view.LevelRewardItem", {
  fields(this: LevelRewardItem) {
    this._level ??= 0;
    this._bg ??= null;
    this._txt ??= null;
    this._item2 ??= null;
    this._item3 ??= null;
    this._levelRewardListII ??= null;
    this._levelRewardListIII ??= null;
  },
});
