// Gerado de `luckStar/view/LuckStarAwardView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $vector, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LuckStarManager } from "../manager/LuckStarManager";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class LuckStarAwardView extends Sprite {
  declare bg: Bitmap;
  declare _closeBtn: BaseButton;
  declare _list: BaseCell[];
  declare _countList: FilterFrameText[];

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._countList = [];
    this.bg = ComponentFactory.Instance.creat("luckyStar.view.AwardListBG");
    this._closeBtn = ComponentFactory.Instance.creat("luckyStar.view.RankBtn");
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onClose"));
    this.addChild(this.bg);
    this.addChild(this._closeBtn);
    this.updateView();
  }

  updateView(): void {
    var _loc2_: InventoryItemInfo[] = null;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: FilterFrameText = null;
    var _loc1_: any[] = [11, 12, 13, 14, 15, 16];
    _loc2_ = LuckStarManager.Instance.model.reward;
    var _loc3_: number = _loc2_.length;
    var _loc4_: number = 0;
    this._list = $vector(_loc3_, null);
    while (_loc1_.length) {
      _loc5_ = int(_loc1_.shift());
      _loc4_ = 0;
      _loc6_ = 0;
      while (_loc6_ < _loc3_) {
        if (_loc2_[_loc6_].Quality == _loc5_) {
          this._list[_loc6_] = new BaseCell(ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.awardcellBg"));
          this._list[_loc6_].info = _loc2_[_loc6_];
          this._list[_loc6_].info.Quality = ItemManager.Instance.getTemplateById(_loc2_[_loc6_].TemplateID).Quality;
          PositionUtils.setPos(this._list[_loc6_], "luckyStar.view.awardPos" + _loc5_ + _loc4_);
          this.addChild(this._list[_loc6_]);
          if (_loc2_[_loc6_].Count > 1) {
            _loc7_ = ComponentFactory.Instance.creat("luckyStar.view.cellCount");
            _loc7_.text = _loc2_[_loc6_].Count.toString();
            _loc7_.x = this._list[_loc6_].x - 12;
            _loc7_.y = this._list[_loc6_].y + 25;
            this.addChild(_loc7_);
            this._countList.push(_loc7_);
          }
          _loc4_++;
        }
        _loc6_++;
      }
    }
  }

  __onClose(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.parent.removeChild(this);
  }

  dispose(): void {
    ObjectUtils.disposeObject(this.bg);
    this.bg = null;
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClose"));
    ObjectUtils.disposeObject(this._closeBtn);
    this._closeBtn = null;
    while (this._list.length) {
      ObjectUtils.disposeObject(this._list.pop());
    }
    this._list = null;
    while (this._countList.length) {
      ObjectUtils.disposeObject(this._countList.pop());
    }
    this._countList = null;
  }

}
$class(LuckStarAwardView, "luckStar.view.LuckStarAwardView", {
  implements: [Disposeable],
  fields(this: LuckStarAwardView) {
    this.bg ??= null;
    this._closeBtn ??= null;
    this._list ??= null;
    this._countList ??= null;
  },
});
