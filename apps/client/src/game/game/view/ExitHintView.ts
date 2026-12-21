// Gerado de `game/view/ExitHintView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { TextField } from "@ddt/flash/text/TextField";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";

export class ExitHintView extends Frame {
  constructor(param1: string, param2: string, param3: boolean = true, param4: Function = null, param5: Function = null, param6: string = null, param7: string = null, param8: number = 0) {
    param8 = +param8;
    super();
  }

  static show(param1: string, param2: string, param3: boolean = true, param4: Function = null, param5: Function = null, param6: boolean = true, param7: string = null, param8: string = null, param9: number = 0, param10: boolean = true): Frame {
    param9 = +param9;
    var _loc12_: TextField = null;
    _loc12_ = null;
    var _loc11_: TextFormat = new TextFormat("Arial", 12, 16711680);
    _loc12_ = new TextField();
    _loc12_.defaultTextFormat = _loc11_;
    _loc12_.text = LanguageMgr.GetTranslation("tank.view.ExitHint.hint.text");
    _loc12_.autoSize = TextFieldAutoSize.LEFT;
    _loc12_.x = 48;
    _loc12_.y = 83;
    var _loc13_: Frame = new ExitHintView(param1, param2, param3, param4, param5, param7, param8, param9);
    LayerManager.Instance.addToLayer(_loc13_, LayerManager.GAME_DYNAMIC_LAYER);
    _loc13_.addChild(_loc12_);
    return _loc13_;
  }

}
$class(ExitHintView, "game.view.ExitHintView");
