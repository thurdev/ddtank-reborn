// Gerado de `noviceactivity/NoviceActivityRightAwardItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { BagCell } from "../bagAndInfo/cell/BagCell";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ItemManager } from "../ddt/manager/ItemManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { NoviceActivityManager } from "./NoviceActivityManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";
import type { NoviceActivityInfo } from "./NoviceActivityInfo";
import type { NoviceActivityRightAwardInfo } from "./NoviceActivityRightAwardInfo";

export class NoviceActivityRightAwardItem extends Sprite {
  declare _bg: Bitmap;
  declare _conditionTxt: FilterFrameText;
  declare _getBtn: SimpleBitmapButton;
  declare _alreadyGet: Bitmap;
  declare _getShine: MovieClip;
  declare _condition: number;
  declare _selfCondition: number;
  declare _index: number;
  declare _record: number;
  declare _awards: any[];
  declare _subType: number;
  declare _type: number;

  constructor() {
    super();
    $init(this);
  }

  get getIndex(): number {
    return this._index;
  }

  initView(): void {
    var _loc1_: Point = null;
    var _loc4_: BagCell = null;
    _loc1_ = null;
    _loc4_ = null;
    _loc1_ = null;
    var _loc3_: InventoryItemInfo = null;
    _loc4_ = null;
    try {
      this._bg = ComponentFactory.Instance.creatBitmap("asset.novice.rightview.awarditem.bg");
      this.addChild(this._bg);
      this._conditionTxt = ComponentFactory.Instance.creatComponentByStylename("noviceactiviy.rightawarditem.conditionTxt");
      this.addChild(this._conditionTxt);
      this._conditionTxt.text = LanguageMgr.GetTranslation("noviceactivity.rightView.conditionTxt" + this._type, this._condition);
      if (this._type == 2) {
        this._conditionTxt.y = 5;
      }
      this._getShine = ClassUtils.CreatInstance("asset.novice.rightview.awarditem.getbtn.shine");
      PositionUtils.setPos(this._getShine, "noviceactivity.rightItem.getshine.pos");
      this.addChild(this._getShine);
      this._getShine.visible = false;
      this._getBtn = ComponentFactory.Instance.creatComponentByStylename("noviceactiviy.rightawarditem.getBtn");
      this.addChild(this._getBtn);
      this._alreadyGet = ComponentFactory.Instance.creatBitmap("asset.novice.rightview.awarditem.alreadygetbtn");
      this.addChild(this._alreadyGet);
      this._alreadyGet.visible = false;
      this._getBtn.visible = false;
      this._getBtn.addEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
      _loc1_ = PositionUtils.creatPoint("noviceactivity.rightItem.awardcells.pos");
      var _loc2_: number = 0;
      while (_loc2_ < this._awards.length) {
        _loc3_ = new InventoryItemInfo();
        _loc3_.TemplateID = int(this._awards[_loc2_].TemplateID);
        _loc3_.Count = int(this._awards[_loc2_].Count);
        _loc3_.StrengthenLevel = int(this._awards[_loc2_].StrengthLevel);
        _loc3_.AttackCompose = int(this._awards[_loc2_].AttackCompose);
        _loc3_.DefendCompose = int(this._awards[_loc2_].DefendCompose);
        _loc3_.LuckCompose = int(this._awards[_loc2_].LuckCompose);
        _loc3_.AgilityCompose = int(this._awards[_loc2_].AgilityCompose);
        _loc3_.IsBinds = this._awards[_loc2_].IsBind;
        _loc3_.ValidDate = Number(this._awards[_loc2_].ValidDate);
        ItemManager.fill(_loc3_);
        _loc4_ = new BagCell(0, _loc3_, false, ComponentFactory.Instance.creatBitmap("asset.novice.rightview.awarditem.cell.bg"), false);
        _loc4_.setContentSize(41, 41);
        _loc4_.setCount(_loc3_.Count);
        _loc4_.x = _loc1_.x + 45 * _loc2_;
        _loc4_.y = _loc1_.y;
        this.addChild(_loc4_);
        _loc2_++;
      }
      this.refreshBtn();
    } catch (e: any) {
      SocketManager.Instance.out.sendErrorMsg("err:" + e);
    }
  }

  refreshBtn(): void {
    if (this._selfCondition >= this._condition) {
      if (NoviceActivityManager.instance.canGetAward(this._record, this._index)) {
        this._getShine.visible = true;
        this._getShine.gotoAndPlay(1);
        this._getBtn.visible = true;
        this._getBtn.enable = true;
        this._alreadyGet.visible = false;
      }
      else {
        this._getBtn.visible = false;
        this._alreadyGet.visible = true;
      }
    }
    else {
      this._getShine.visible = false;
      this._getBtn.visible = true;
      this._getBtn.enable = false;
      this._alreadyGet.visible = false;
    }
  }

  setInfo(param1: number, param2: number, param3: NoviceActivityInfo, param4: NoviceActivityRightAwardInfo): void {
    param1 |= 0; param2 |= 0;
    this._index = param1;
    this._type = param2;
    this._selfCondition = param3.conditions;
    this._record = param3.awardGot;
    this._condition = param4.condition;
    this._subType = param4.subActivityType;
    this._awards = param4.awardList;
    this.initView();
  }

  __getAward(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    GameInSocketOut.sendNoviceActivityGetAward(this._type, this._subType);
  }

  removeEvent(): void {
    if (this._getBtn) {
      this._getBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._conditionTxt) {
      ObjectUtils.disposeObject(this._conditionTxt);
    }
    this._conditionTxt = null;
    if (this._getBtn) {
      ObjectUtils.disposeObject(this._getBtn);
    }
    this._getBtn = null;
    if (this._alreadyGet) {
      ObjectUtils.disposeObject(this._alreadyGet);
    }
    this._alreadyGet = null;
    if (this._getShine) {
      ObjectUtils.disposeObject(this._getShine);
    }
    this._getShine = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(NoviceActivityRightAwardItem, "noviceactivity.NoviceActivityRightAwardItem", {
  implements: [Disposeable],
  fields(this: NoviceActivityRightAwardItem) {
    this._bg ??= null;
    this._conditionTxt ??= null;
    this._getBtn ??= null;
    this._alreadyGet ??= null;
    this._getShine ??= null;
    this._condition ??= 0;
    this._selfCondition ??= 0;
    this._index ??= 0;
    this._record ??= 0;
    this._awards ??= null;
    this._subType ??= 0;
    this._type ??= 0;
  },
  describe: "a:getIndex:int:readonly",
});
