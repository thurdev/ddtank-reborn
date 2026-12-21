// Gerado de `game/view/prop/SoulPropBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { FightPropBar } from "./FightPropBar";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LivingEvent } from "../../../ddt/events/LivingEvent";
import { PropCell } from "./PropCell";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { Step } from "../../../trainer/data/Step";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { SoulPropCell } from "./SoulPropCell";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { UsePropErrorCode } from "../../../ddt/data/UsePropErrorCode";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { PropInfo } from "../../../ddt/data/PropInfo";
import { ItemManager } from "../../../ddt/manager/ItemManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { LocalPlayer } from "../../model/LocalPlayer";

export class SoulPropBar extends FightPropBar {
  declare _propDatas: any[];
  declare _back: DisplayObject;
  declare _msgShape: DisplayObject;
  declare _lockScreen: DisplayObject;

  constructor(param1: LocalPlayer) {
    super(param1);
  }

  configUI(): void {
    this._back = ComponentFactory.Instance.creatBitmap("asset.game.prop.SoulBack");
    this.addChild(this._back);
    this._lockScreen = ComponentFactory.Instance.creatBitmap("asset.game.PsychicBar.LockScreen");
    this.addChild(this._lockScreen);
    super.configUI();
  }

  addEvent(): void {
    this._self.addEventListener(LivingEvent.PSYCHIC_CHANGED, $m(this, "__psychicChanged"));
  }

  removeEvent(): void {
    var _loc1_: PropCell = null;
    this._self.addEventListener(LivingEvent.PSYCHIC_CHANGED, $m(this, "__psychicChanged"));
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClicked"));
    }
  }

  enter(): void {
    this.setProps();
    this.updatePropByPsychic();
    super.enter();
  }

  __psychicChanged(param1: LivingEvent): void {
    if (this._enabled) {
      this.updatePropByPsychic();
    }
  }

  showHelpMsg(): void {
    if (PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GHOST_FIRST) && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.GHOSTPROP_FIRST)) {
      if (this._msgShape == null) {
        this._msgShape = ComponentFactory.Instance.creatBitmap("asset.game.ghost.msg2");
        this._msgShape.y = -this._msgShape.height;
        this.addChild(this._msgShape);
      }
      SocketManager.Instance.out.syncWeakStep(Step.GHOSTPROP_FIRST);
    }
  }

  updatePropByPsychic(): void {
    var _loc1_: PropCell = null;
    for (_loc1_ of $each(this._cells)) {
      if (_loc1_.info != null && this._self.psychic >= _loc1_.info.needPsychic) {
        _loc1_.enabled = true;
        this.showHelpMsg();
      }
      else {
        _loc1_.enabled = false;
      }
    }
  }

  drawCells(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc5_: SoulPropCell = null;
    var _loc1_: number = 0;
    var _loc4_: Point = new Point(4, 4);
    while (_loc1_ < 20) {
      _loc5_ = new SoulPropCell();
      _loc5_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClicked"));
      _loc2_ = int(_loc1_ % 10 * (_loc5_.width + 1));
      if (_loc1_ >= 10) {
        _loc3_ = int(_loc5_.height + 2);
      }
      _loc5_.setPossiton(_loc2_ + _loc4_.x, _loc3_ + _loc4_.y);
      this.addChild(_loc5_);
      this._cells.push(_loc5_);
      _loc1_++;
    }
  }

  __itemClicked(param1: MouseEvent): void {
    var _loc2_: PropCell = null;
    var _loc3_: string = null;
    if (this._enabled) {
      if (this._msgShape) {
        ObjectUtils.disposeObject(this._msgShape);
        this._msgShape = null;
      }
      _loc2_ = $as(param1.currentTarget, PropCell);
      SoundManager.instance.play("008");
      _loc3_ = this._self.useProp(_loc2_.info, 1);
      if (_loc3_ != UsePropErrorCode.Done && _loc3_ != UsePropErrorCode.None) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.game.prop." + _loc3_));
      }
      super.__itemClicked(param1);
    }
  }

  setProps(): void {
    var _loc2_: PropInfo = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._propDatas.length) {
      _loc2_ = new PropInfo(ItemManager.Instance.getTemplateById(this._propDatas[_loc1_]));
      _loc2_.Place = -1;
      this._cells[_loc1_].info = _loc2_;
      _loc1_++;
    }
  }

  set props(param1: string) {
    this._propDatas = param1.split(",");
  }

  dispose(): void {
    super.dispose();
    ObjectUtils.disposeObject(this._back);
    this._back = null;
    ObjectUtils.disposeObject(this._lockScreen);
    this._lockScreen = null;
  }

}
$class(SoulPropBar, "game.view.prop.SoulPropBar", {
  fields(this: SoulPropBar) {
    this._propDatas ??= null;
    this._back ??= null;
    this._msgShape ??= null;
    this._lockScreen ??= null;
  },
  describe: "a:props:String:writeonly",
});
