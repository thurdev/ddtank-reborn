// Gerado de `ddt/data/goods/QualityType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { LanguageMgr } from "../../manager/LanguageMgr";

export class QualityType {
  declare static QUALITY_STRING: any[];
  static readonly QUALITY_COLOR: any[] = [0, 14803425, 2031360, 28893, 10696174, 16744448, 16711833, 15060096];

  constructor() {
    $init(this);
  }

}
$class(QualityType, "ddt.data.goods.QualityType");
$statics(QualityType, ["QUALITY_STRING"], () => {
  QualityType.QUALITY_STRING = ["", LanguageMgr.GetTranslation("tank.data.QualityType.cucao"), LanguageMgr.GetTranslation("tank.data.QualityType.putong"), LanguageMgr.GetTranslation("tank.data.QualityType.youxiu"), LanguageMgr.GetTranslation("tank.data.QualityType.jingliang"), LanguageMgr.GetTranslation("tank.data.QualityType.zhuoyue"), LanguageMgr.GetTranslation("tank.data.QualityType.chuanshuo"), LanguageMgr.GetTranslation("tank.data.QualityType.shenqi")];
});
