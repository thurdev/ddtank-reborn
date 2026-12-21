// Gerado de `effortView/EffortViewTextAnalyz.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EffortViewTextAnalyz {
  constructor() {
    $init(this);
  }

  static start(param1: string): string {
    var _loc2_: string = param1;
    var _loc3_: any[] = new Array(/cr>|cg>|cb>/gi, /<cr/gi, /<cg/gi, /<cb/gi, /【/gi, /】/gi);
    var _loc4_: any[] = new Array("</font><font>", "</font><font COLOR=\'#FF0000\'>", "</font><font COLOR=\'#00FF00\'>", "</font><font COLOR=\'#0000FF\'>", "</font><a href=\'http://blog.163.com/redirect.html\'><font COLOR=\'#00FF00\'><u>", "</u></font></a><font>");
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_.length) {
      _loc2_ = _loc2_.replace(_loc3_[_loc5_], _loc4_[_loc5_]);
      _loc5_++;
    }
    return "<font>" + _loc2_ + "</font>";
  }

}
$class(EffortViewTextAnalyz, "effortView.EffortViewTextAnalyz");
