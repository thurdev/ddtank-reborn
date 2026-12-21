// Gerado de `lightRoad/info/LightCartoonInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { Point } from "@ddt/flash/geom/Point";

export class LightCartoonInfo {
  declare _MC: MovieClip;
  declare _point: Point;
  declare _type: string;

  constructor(param1: string) {
    $init(this);
    this._type = param1;
    switch (this._type) {
      case "5":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.1234light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos5");
        break;
      case "6":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.1234light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos6");
        break;
      case "8":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.56light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos8");
        break;
      case "11":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.1234light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos11");
        break;
      case "12":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.1234light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos12");
        break;
      case "14":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.1234light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos14");
        break;
      case "16":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.1234light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos16");
        break;
      case "17":
        this._MC = ComponentFactory.Instance.creat("asset.lightroad.swf.17light.mc");
        this._point = PositionUtils.creatPoint("light.getCartoonPos17");
    }
    this._MC.x = this._point.x;
    this._MC.y = this._point.y;
  }

  get MC(): MovieClip {
    return this._MC;
  }

  get type(): string {
    return this._type;
  }

  dispose(): void {
    if (this._MC) {
      ObjectUtils.disposeObject(this._MC);
      this._MC = null;
    }
  }

}
$class(LightCartoonInfo, "lightRoad.info.LightCartoonInfo", {
  fields(this: LightCartoonInfo) {
    this._MC ??= null;
    this._point ??= null;
    this._type = "";
  },
  describe: "a:MC:flash.display::MovieClip:readonly;a:type:String:readonly",
});
