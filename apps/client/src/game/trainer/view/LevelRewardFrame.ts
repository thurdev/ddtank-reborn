// Gerado de `trainer/view/LevelRewardFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ShowCharacter } from "../../ddt/view/character/ShowCharacter";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { CharactoryFactory } from "../../ddt/view/character/CharactoryFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { WeakGuildManager } from "../controller/WeakGuildManager";
import { TaskManager } from "../../ddt/manager/TaskManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LevelRewardItem } from "./LevelRewardItem";
import type { SelfInfo } from "../../ddt/data/player/SelfInfo";
import type { Point } from "@ddt/flash/geom/Point";

export class LevelRewardFrame extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _playerView: ShowCharacter;
  declare _up: Bitmap;
  declare _item1: LevelRewardItem;

  constructor() {
    super();
    this.initView();
    this.info = new AlertInfo();
    this.info.frameCenter = true;
    this.info.bottomGap = 16;
  }

  initView(): void {
    var _loc1_: SelfInfo = null;
    var _loc2_: Point = null;
    _loc1_ = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.core.levelRewardBg1");
    this.addToContent(this._bg);
    _loc1_ = PlayerManager.Instance.Self;
    _loc2_ = ComponentFactory.Instance.creatCustomObject("core.levelReward.posPlayer");
    this._playerView = $as(CharactoryFactory.createCharacter(_loc1_, CharactoryFactory.SHOW, true), ShowCharacter);
    this._playerView.doAction(ShowCharacter.WIN);
    this._playerView.show(true, 1, true);
    this._playerView.x = _loc2_.x;
    this._playerView.y = _loc2_.y;
    if (!_loc1_.getSuitesHide() && _loc1_.getSuitsType() == 1) {
      this._playerView.scaleX = this._playerView.scaleY = 1.3;
    }
    else {
      this._playerView.scaleX = this._playerView.scaleY = 1.4;
    }
    this.addToContent(this._playerView);
    this._up = ComponentFactory.Instance.creatBitmap("asset.core.levelRewardUp");
    this.addToContent(this._up);
  }

  showLv(param1: number): void {
    param1 |= 0;
    var _loc6_: Bitmap = null;
    _loc6_ = null;
    var _loc2_: any[] = param1.toString().split("");
    var _loc3_: number = int(this._up.x + (_loc2_.length > 1 ? 274 : 316));
    var _loc4_: number = int(this._up.y - 7);
    var _loc5_: number = 0;
    while (_loc5_ < _loc2_.length) {
      _loc6_ = ComponentFactory.Instance.creatBitmap("asset.core.levelRewardRed_" + _loc2_[_loc5_]);
      if (_loc2_.length <= 1) {
        _loc6_.x = 381;
      }
      else {
        _loc6_.x = 370 + _loc5_ * 25;
      }
      _loc6_.y = _loc4_;
      this.addToContent(_loc6_);
      _loc5_++;
    }
  }

  show(param1: number): void {
    param1 |= 0;
    if (param1 > 15) {
      return;
    }
    this.level = param1;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  hide(): void {
    this.dispose();
    if (WeakGuildManager.Instance.newTask) {
      TaskManager.showGetNewQuest();
      WeakGuildManager.Instance.newTask = false;
    }
  }

  set level(param1: number) {
    param1 |= 0;
    if (param1 > 15) {
      return;
    }
    this._item1 = ComponentFactory.Instance.creatCustomObject("core.levelRewardItem1");
    this._item1.setStyle(param1);
    this.addToContent(this._item1);
    this.showLv(param1);
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._playerView = null;
    this._up = null;
    if (this._item1) {
      this._item1.dispose();
      this._item1 = null;
    }
    super.dispose();
  }

}
$class(LevelRewardFrame, "trainer.view.LevelRewardFrame", {
  fields(this: LevelRewardFrame) {
    this._bg ??= null;
    this._playerView ??= null;
    this._up ??= null;
    this._item1 ??= null;
  },
  describe: "a:level:int:writeonly",
});
