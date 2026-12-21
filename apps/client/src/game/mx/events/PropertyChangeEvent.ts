// Gerado de `mx/events/PropertyChangeEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import { PropertyChangeEventKind } from "./PropertyChangeEventKind";

export class PropertyChangeEvent extends Event {
  declare kind: string;
  declare newValue: any;
  declare oldValue: any;
  declare property: any;
  declare source: any;

  static readonly VERSION: string = "4.6.0.23201";
  static readonly PROPERTY_CHANGE: string = "propertyChange";

  constructor(type: string, bubbles: boolean = false, cancelable: boolean = false, kind: string = null, property: any = null, oldValue: any = null, newValue: any = null, source: any = null) {
    super(type, bubbles, cancelable);
    $init(this);
    this.kind = kind;
    this.property = property;
    this.oldValue = oldValue;
    this.newValue = newValue;
    this.source = source;
  }

  static createUpdateEvent(source: any, property: any, oldValue: any, newValue: any): PropertyChangeEvent {
    var event: PropertyChangeEvent = new PropertyChangeEvent(PropertyChangeEvent.PROPERTY_CHANGE);
    event.kind = PropertyChangeEventKind.UPDATE;
    event.oldValue = oldValue;
    event.newValue = newValue;
    event.source = source;
    event.property = property;
    return event;
  }

  clone(): Event {
    return new PropertyChangeEvent(this.type, this.bubbles, this.cancelable, this.kind, this.property, this.oldValue, this.newValue, this.source);
  }

}
$class(PropertyChangeEvent, "mx.events.PropertyChangeEvent", {
  fields(this: PropertyChangeEvent) {
    this.kind ??= null;
    this.newValue ??= null;
    this.oldValue ??= null;
    this.property ??= null;
    this.source ??= null;
  },
  describe: "v:kind:String;v:newValue:Object;v:oldValue:Object;v:property:Object;v:source:Object",
});
