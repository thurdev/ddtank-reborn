// Gerado de `quest/InfoCollectViewPhone.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset } from "@ddt/flash/as3";
import { InfoCollectView } from "./InfoCollectView";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class InfoCollectViewPhone extends InfoCollectView {
  constructor() {
    super();
    this.Type = 2;
  }

  addLabel(): void {
    this._dataLabel = ComponentFactory.Instance.creat("core.quest.infoCollect.Label");
    this._dataLabel.text = LanguageMgr.GetTranslation("ddt.quest.collectInfo.phone");
  }

  fillArgs(param1: URLVariables): URLVariables {
    $dset(param1, "phone", param1["input"]);
    return param1;
  }

  updateHelper(param1: string): string {
    return "";
  }

}
$class(InfoCollectViewPhone, "quest.InfoCollectViewPhone");
