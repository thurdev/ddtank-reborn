// Gerado de `com/pickgliss/ui/ComponentSetting.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics } from "@ddt/flash/as3";
import { Sine } from "../../greensock/easing/Sine";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";

export class ComponentSetting {
  static BUTTON_PRESS_START_TIME: number = 500;
  static BUTTON_PRESS_STEP_TIME: number = 100;
  declare static COMBOBOX_HIDE_EASE_FUNCTION: Function;
  static COMBOBOX_HIDE_TIME: number = 0;
  declare static COMBOBOX_SHOW_EASE_FUNCTION: Function;
  static COMBOBOX_SHOW_TIME: number = 0.5;
  static BITMAPDATA_TAG_NAME: string = "bitmapData";
  static BITMAP_TAG_NAME: string = "bitmap";
  static SIMPLE_ALERT_STYLE: string = "SimpleAlert";
  static SIMPLE_BITMAP_BUTTON_FILTER: string = "null,lightFilter,null,grayFilter";
  static ALERT_BUTTON_GAPE: number = 30;
  static COMBOX_LIST_LAYER: DisplayObjectContainer = null;
  static SCROLL_UINT_INCREMENT: number = 15;
  static SCROLL_BLOCK_INCREMENT: number = 20;
  static DISPLACEMENT_OFFSET: number = 1;
  static LANGUAGE: string = null;
  static USEMD5: boolean = false;
  static ResloveConfigXMLPathCall: Function = null;
  static ResloveConfigZipPathCall: Function = null;
  static ResloveConfigUISourcePathCall: Function = null;
  static PLAY_SOUND_FUNC: Function = null;
  static SEND_USELOG_ID: Function = null;
  static readonly ALPHA_LAYER_FILTER: string = "alphaLayerGilter";
  static readonly CORE_MODULE_NAME: string = "core.xml";
  static readonly DEFAULT_ICON_WIDTH: number = 78;
  static readonly DEFAULT_ICON_HEIGHT: number = 78;
  static FLASHSITE: string = "";
  static BACKUP_FLASHSITE: string = "";
  static readonly MD5_OBJECT: any[] = [".swf", ".png"];
  declare static md5Dic: any;
  static swf_head: string = "road7";
  static ISGUEST: boolean = false;

  constructor() {
    $init(this);
  }

  static getUIConfigXMLPath(module: string): string {
    if (ComponentSetting.ResloveConfigXMLPathCall == null) {
      return "ui/" + ComponentSetting.LANGUAGE + "/xml/" + module + ".xml";
    }
    return ComponentSetting.ResloveConfigXMLPathCall(module);
  }

  static getUIConfigZIPPath(): string {
    if (ComponentSetting.ResloveConfigZipPathCall == null) {
      return "ui/" + ComponentSetting.LANGUAGE + "/xml/xml.png";
    }
    return ComponentSetting.ResloveConfigZipPathCall();
  }

  static getUISourcePath(module: string): string {
    if (ComponentSetting.ResloveConfigUISourcePathCall == null) {
      return "ui/" + ComponentSetting.LANGUAGE + "/swf/" + module + ".swf";
    }
    return ComponentSetting.ResloveConfigUISourcePathCall(module);
  }

}
$class(ComponentSetting, "com.pickgliss.ui.ComponentSetting");
$statics(ComponentSetting, ["COMBOBOX_HIDE_EASE_FUNCTION","COMBOBOX_SHOW_EASE_FUNCTION","md5Dic"], () => {
  ComponentSetting.COMBOBOX_HIDE_EASE_FUNCTION = $m(Sine, "easeIn");
  ComponentSetting.COMBOBOX_SHOW_EASE_FUNCTION = $m(Sine, "easeInOut");
  ComponentSetting.md5Dic = new Object();
});
