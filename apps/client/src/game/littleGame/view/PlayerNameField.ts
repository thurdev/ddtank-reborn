// Gerado de `littleGame/view/PlayerNameField.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class PlayerNameField extends Sprite {
  declare _player: PlayerInfo;
  declare _vipIcon: VipLevelIcon;
  declare _vipNameField: GradientText;
  declare _nameField: FilterFrameText;

  constructor(player: PlayerInfo) {
    var $pre__player: PlayerInfo = null;
    $pre__player = player;
    super(...$pre(new.target, { "_player": $pre__player }, []) as []);
    $init(this);
    this.configUI();
    this.cacheAsBitmap = true;
  }

  configUI(): void {
    if (this._player.IsVIP) {}
    this._nameField = ComponentFactory.Instance.creatComponentByStylename("littleGame.LivingNameField");
    this.addChild(this._nameField);
    this._nameField.text = this._player.NickName;
    this.drawBackground();
  }

  drawBackground(): void {
    var g: Graphics = this.graphics;
    g.clear();
    g.beginFill(0, 0.6);
    g.drawRoundRect(this._nameField.width - this._nameField.textWidth - this._nameField.x >> 1, 0, this._nameField.textWidth + this._nameField.x * 2, this._nameField.textHeight + this._nameField.y * 2, 4);
    if (this._player.IsVIP) {}
    g.endFill();
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this._player = null;
    ObjectUtils.disposeObject(this._vipIcon);
    this._vipIcon = null;
    ObjectUtils.disposeObject(this._vipNameField);
    this._vipNameField = null;
    ObjectUtils.disposeObject(this._nameField);
    this._nameField = null;
  }

}
$class(PlayerNameField, "littleGame.view.PlayerNameField", {
  implements: [Disposeable],
  fields(this: PlayerNameField) {
    this._player ??= null;
    this._vipIcon ??= null;
    this._vipNameField ??= null;
    this._nameField ??= null;
  },
});
