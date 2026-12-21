// Gerado de `tofflist/view/TofflistThirdClassMenu.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TofflistModel } from "../TofflistModel";
import { TofflistStairMenu } from "./TofflistStairMenu";
import { TofflistTwoGradeMenu } from "./TofflistTwoGradeMenu";
import { TofflistEvent } from "../TofflistEvent";
import { Point } from "@ddt/flash/geom/Point";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";

export class TofflistThirdClassMenu extends Sprite {
  declare _resourceArr: any[];
  declare _selectedButtonGroup: SelectedButtonGroup;
  declare _styleLinkArr: any[];

  static readonly DAY: string = "day";
  static readonly TOTAL: string = "total";
  static readonly WEEK: string = "week";

  constructor() {
    super();
    $init(this);
  }

  dispose(): void {
    var _loc1_: SelectedButton = null;
    var _loc2_: number = 0;
    var _loc3_: number = uint(this._resourceArr.length);
    while (_loc2_ < _loc3_) {
      _loc1_ = this._resourceArr[_loc2_].btn;
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__selectToolBarHandler"));
      ObjectUtils.disposeObject(_loc1_);
      _loc1_ = null;
      this._resourceArr[_loc2_] = null;
      _loc2_++;
    }
    this._resourceArr = null;
    this._styleLinkArr = null;
  }

  set resourceLink(param1: string) {
    var _loc3_: SelectedButton = null;
    var _loc7_: any = null;
    var _loc2_: any[] = [TofflistThirdClassMenu.DAY, TofflistThirdClassMenu.WEEK, TofflistThirdClassMenu.TOTAL];
    this._resourceArr = [];
    this._selectedButtonGroup = new SelectedButtonGroup(false, 1);
    var _loc4_: any[] = param1.replace(/(\s*)|(\s*$)/g, "").split("|");
    var _loc5_: number = 0;
    var _loc6_: number = uint(_loc4_.length);
    while (_loc5_ < _loc6_) {
      _loc7_ = {};
      _loc7_.id = _loc4_[_loc5_].split("#")[0];
      _loc7_.className = _loc4_[_loc5_].split("#")[1];
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename(_loc7_.className);
      _loc3_.name = _loc2_[_loc5_];
      this.addChild(_loc3_);
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__selectToolBarHandler"));
      this._selectedButtonGroup.addSelectItem(_loc3_);
      _loc7_.btn = _loc3_;
      this._resourceArr.push(_loc7_);
      _loc5_++;
    }
    this._selectedButtonGroup.selectIndex = 0;
  }

  set setAllStyleXY(param1: string) {
    this._styleLinkArr = param1.replace(/(\s*)|(\s*$)/g, "").split("~");
    this.updateStyleXY();
  }

  selectType(param1: string, param2: string): void {
    switch (TofflistModel.firstMenuType) {
      case TofflistStairMenu.PERSONAL:
      case TofflistStairMenu.CROSS_SERVER_PERSONAL:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
            this._resourceArr[0].btn.enable = this._resourceArr[1].btn.enable = false;
            this._resourceArr[2].btn.enable = true;
            this._selectedButtonGroup.selectIndex = 2;
            this.type = TofflistThirdClassMenu.TOTAL;
            break;
          case TofflistTwoGradeMenu.MATCHES:
            this._resourceArr[0].btn.enable = this._resourceArr[2].btn.enable = false;
            this._selectedButtonGroup.selectIndex = 1;
            this.type = TofflistThirdClassMenu.WEEK;
            break;
          default:
            this._resourceArr[0].btn.enable = this._resourceArr[1].btn.enable = this._resourceArr[2].btn.enable = true;
            this._selectedButtonGroup.selectIndex = 1;
            this.type = TofflistThirdClassMenu.WEEK;
        }
        break;
      case TofflistStairMenu.CONSORTIA:
      case TofflistStairMenu.CROSS_SERVER_CONSORTIA:
        switch (TofflistModel.secondMenuType) {
          case TofflistTwoGradeMenu.BATTLE:
          case TofflistTwoGradeMenu.LEVEL:
            this._resourceArr[0].btn.enable = this._resourceArr[1].btn.enable = false;
            this._resourceArr[2].btn.enable = true;
            this._selectedButtonGroup.selectIndex = 2;
            this.type = TofflistThirdClassMenu.TOTAL;
            break;
          default:
            this._resourceArr[0].btn.enable = this._resourceArr[1].btn.enable = this._resourceArr[2].btn.enable = true;
            this._selectedButtonGroup.selectIndex = 1;
            this.type = TofflistThirdClassMenu.WEEK;
        }
    }
  }

  get type(): string {
    return TofflistModel.thirdMenuType;
  }

  set type(param1: string) {
    TofflistModel.thirdMenuType = param1;
    this.dispatchEvent(new TofflistEvent(TofflistEvent.TOFFLIST_TOOL_BAR_SELECT, this.type));
  }

  updateStyleXY(param1: number = 0): void {
    param1 |= 0;
    var _loc2_: SelectedButton = null;
    var _loc8_: Point = null;
    _loc2_ = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc7_: number = 0;
    _loc8_ = null;
    var _loc5_: number = uint(this._resourceArr.length);
    _loc3_ = 0;
    while (_loc3_ < _loc5_) {
      _loc2_ = this._resourceArr[_loc3_].btn;
      _loc2_.visible = false;
      _loc3_++;
    }
    var _loc6_: any[] = this._styleLinkArr[param1].split("|");
    _loc5_ = uint(_loc6_.length);
    _loc3_ = 0;
    while (_loc3_ < _loc5_) {
      _loc2_ = null;
      _loc7_ = int(_loc6_[_loc3_].split("#")[0]);
      _loc4_ = 0;
      while (_loc4_ < this._resourceArr.length) {
        if (_loc7_ == this._resourceArr[_loc4_].id) {
          _loc2_ = this._resourceArr[_loc4_].btn;
          break;
        }
        _loc4_++;
      }
      if (_loc2_) {
        _loc8_ = new Point();
        _loc8_.x = Number(_loc6_[_loc3_].split("#")[1].split(",")[0]);
        _loc8_.y = Number(_loc6_[_loc3_].split("#")[1].split(",")[1]);
        _loc2_.x = _loc8_.x;
        _loc2_.y = _loc8_.y;
        _loc2_.visible = true;
      }
      _loc3_++;
    }
  }

  __selectToolBarHandler(param1: MouseEvent): void {
    if (this.type == param1.currentTarget.name) {
      return;
    }
    SoundManager.instance.play("008");
    this.type = param1.currentTarget.name;
  }

}
$class(TofflistThirdClassMenu, "tofflist.view.TofflistThirdClassMenu", {
  implements: [Disposeable],
  fields(this: TofflistThirdClassMenu) {
    this._resourceArr ??= null;
    this._selectedButtonGroup ??= null;
    this._styleLinkArr ??= null;
  },
  describe: "a:resourceLink:String:writeonly;a:setAllStyleXY:String:writeonly;a:type:String:readwrite",
});
