// Gerado de `times/data/TimesPicInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TimesPicInfo {
  declare editor: string;
  declare path: string;
  declare thumbnailPath: string;
  declare category: number;
  declare page: number;
  declare targetCategory: number;
  declare targetPage: number;
  declare url: string;
  declare eventType: string;
  declare type: string;
  declare templateID: number;

  static readonly SMALL: string = "small";
  static readonly BIG: string = "big";
  static readonly CONTENT: string = "content";

  constructor() {
    $init(this);
  }

  get fileType(): string {
    if (this.path) {
      return this.path.substr(this.path.lastIndexOf("."));
    }
    return "";
  }

}
$class(TimesPicInfo, "times.data.TimesPicInfo", {
  fields(this: TimesPicInfo) {
    this.editor ??= null;
    this.path ??= null;
    this.thumbnailPath = "thumbnail.png";
    this.category ??= 0;
    this.page ??= 0;
    this.targetCategory ??= 0;
    this.targetPage ??= 0;
    this.url ??= null;
    this.eventType ??= null;
    this.type ??= null;
    this.templateID ??= 0;
  },
  describe: "v:editor:String;v:path:String;v:thumbnailPath:String;v:category:int;v:page:int;v:targetCategory:int;v:targetPage:int;v:url:String;v:eventType:String;v:type:String;v:templateID:int;a:fileType:String:readonly",
});
