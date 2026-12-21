// Gerado de `consortion/view/selfConsortia/ConsortionSkillItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is, $m, $vector } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ConsortionSkillCell } from "./ConsortionSkillCell";
import { ConsortionSkillItenBtn } from "./ConsortionSkillItenBtn";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { ConsortionModel } from "../../ConsortionModel";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ConsortionSkillInfo } from "../../data/ConsortionSkillInfo";
import type { ConsortionOpenSkillFrame } from "./ConsortionOpenSkillFrame";

export class ConsortionSkillItem extends Sprite {
  declare _bg: Bitmap;
  declare _sign: Bitmap;
  declare _level: number;
  declare _open: boolean;
  declare _isMetal: boolean;
  declare _cells: ConsortionSkillCell[];
  declare _btns: ConsortionSkillItenBtn[];
  declare _currentInfo: ConsortionSkillInfo;

  constructor(param1: number, param2: boolean, param3: boolean = false) {
    param1 |= 0;
    super();
    $init(this);
    this._level = param1;
    this._open = param2;
    this._isMetal = param3;
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.skilItem.bg1");
    this._sign = ComponentFactory.Instance.creatBitmap("asset.consortion.skilItem.level" + this._level);
    if (this._level == 10) {
      PositionUtils.setPos(this._sign, "consortion.killItem.levelPos10");
    }
    else {
      PositionUtils.setPos(this._sign, "consortion.killItem.levelPos");
    }
    this.addChild(this._bg);
    this.addChild(this._sign);
    if (!this._open) {
      this.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this.filters = null;
    }
    this._cells = $vector(2, null);
    this._btns = $vector(2, null);
  }

  initEvent(): void {
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    if (this._open) {
      _loc1_ = 0;
      while (_loc1_ < this._cells.length) {
        if (this._cells[_loc1_]) {
          this._cells[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
        }
        if (this._btns[_loc1_]) {
          this._btns[_loc1_].removeEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
        }
        _loc1_++;
      }
    }
  }

  set data(param1: ConsortionSkillInfo[]) {
    var _loc3_: ConsortionSkillCell = null;
    var _loc4_: ConsortionSkillItenBtn = null;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = new ConsortionSkillCell();
      _loc3_.tipData = param1[_loc2_];
      _loc3_.contentRect(54, 54);
      this.addChild(_loc3_);
      PositionUtils.setPos(_loc3_, "consortion.killItem.cellPos" + _loc2_);
      _loc4_ = new ConsortionSkillItenBtn();
      this.addChild(_loc4_);
      PositionUtils.setPos(_loc4_, "consortion.killItem.btnPos" + _loc2_);
      if (param1[_loc2_].type == 1) {
        _loc4_.setValue(LanguageMgr.GetTranslation("ddt.consortion.skillItem.oneDay"), param1[_loc2_].riches + LanguageMgr.GetTranslation("consortia.Money"));
      }
      else if (this._isMetal) {
        _loc4_.setValue(LanguageMgr.GetTranslation("ddt.consortion.skillItem.oneDay"), param1[_loc2_].metal + LanguageMgr.GetTranslation("medal"));
      }
      else {
        _loc4_.setValue(LanguageMgr.GetTranslation("ddt.consortion.skillItem.oneDay"), param1[_loc2_].riches + LanguageMgr.GetTranslation("ddt.consortion.skillCell.btnPersonal.rich"));
      }
      _loc3_.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      _loc4_.addEventListener(MouseEvent.CLICK, $m(this, "__clickHandler"));
      this._cells[_loc2_] = _loc3_;
      this._btns[_loc2_] = _loc4_;
      _loc2_++;
    }
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if ($is(param1.currentTarget, ConsortionSkillCell)) {
      this._currentInfo = ($as(param1.currentTarget, ConsortionSkillCell)).info;
    }
    else {
      this._currentInfo = this._cells[this._btns.indexOf($as(param1.currentTarget, ConsortionSkillItenBtn))].info;
    }
    if (this._currentInfo.type == ConsortionModel.CONSORTION_SKILL && PlayerManager.Instance.Self.DutyLevel > 2) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.SkillFrame.info"));
      return;
    }
    if (!this._open) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.consortion.skillItem.click.open"));
      return;
    }
    var _loc2_: ConsortionOpenSkillFrame = ComponentFactory.Instance.creatComponentByStylename("consortionOpenSkillFrame");
    _loc2_.isMetal = this._isMetal;
    _loc2_.info = this._currentInfo;
    LayerManager.Instance.addToLayer(_loc2_, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __confirmResponseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        SocketManager.Instance.out.sendConsortionSkill(false, this._currentInfo.id, 0);
    }
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__confirmResponseHandler"));
    _loc2_.dispose();
    _loc2_ = null;
  }

  get height(): number {
    return this._bg.height;
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    var _loc1_: number = 0;
    while (_loc1_ < 2) {
      this._cells[_loc1_] = null;
      this._btns[_loc1_] = null;
      _loc1_++;
    }
    this._bg = null;
    this._sign = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set height(value: any) { super.height = value; }
}
$class(ConsortionSkillItem, "consortion.view.selfConsortia.ConsortionSkillItem", {
  implements: [Disposeable],
  fields(this: ConsortionSkillItem) {
    this._bg ??= null;
    this._sign ??= null;
    this._level ??= 0;
    this._open ??= false;
    this._isMetal ??= false;
    this._cells ??= null;
    this._btns ??= null;
    this._currentInfo ??= null;
  },
  describe: "a:data:__AS3__.vec::Vector.<consortion.data::ConsortionSkillInfo>:writeonly;a:height:Number:readonly",
});
